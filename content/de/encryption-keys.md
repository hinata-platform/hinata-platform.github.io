---
title: Verschlüsselungsschlüssel
description: Wo Hinatas Hauptschlüssel liegt, wie er mit Docker Compose oder Helm in OpenBao kommt, wie du ohne Ausfall wechselst, ihn rotierst und im Notfall wiederherstellst.
---

# Verschlüsselungsschlüssel

Hinata verschlüsselt die Geheimnisse, die es in MongoDB speichert, bevor sie die
Datenbank erreichen: 2FA-Geheimnisse, Passwörter für SMTP, IMAP, SSO, LDAP und
Git-Anbieter, Postfach-Passwörter und das Geheimnis des Push-Gateways. Jeder Wert wird
mit einem Datenschlüssel verschlüsselt (AES-256-GCM), und die Datenschlüssel liegen
eingepackt unter einem **Hauptschlüssel**. Um diesen Hauptschlüssel geht es hier.

Ohne Hauptschlüssel startet der Server nicht.

## Drei Wege zum Hauptschlüssel

| Weg | So geht's | Passt für |
| --- | --- | --- |
| Schlüssel in der Umgebung | `HINATA_DATA_SECRET` | Ausprobieren, kleine Installationen |
| Mitgeliefertes OpenBao | `./deploy/openbao/setup.sh` (Compose) oder `kms.openbao.enabled=true` (Helm) | Die meisten Installationen |
| Eigenes OpenBao oder Vault-kompatibles Transit | `HINATA_KMS_*` (Compose) oder `kms.external.*` (Helm) | Betreiber mit eigenem Schlüsseldienst |

**Wir empfehlen einen Schlüsseldienst.** Mit `HINATA_DATA_SECRET` steht der
Hauptschlüssel in der Umgebung des Servers. Wer die Umgebung des Containers oder die
`.env` lesen kann, kann jeden Datenschlüssel auspacken. Mit OpenBao verlässt der
Hauptschlüssel OpenBao nie: Hinata bittet OpenBao nur über TLS, Datenschlüssel ein-
und auszupacken, mit einer Richtlinie, die sonst nichts erlaubt. OpenBao schreibt
außerdem jede Anfrage in ein Audit-Log.

## Schlüssel in der Umgebung

Erzeuge den Schlüssel einmal und bewahre ihn bei deinen Sicherungen auf:

```bash
openssl rand -base64 32
```

```properties
HINATA_DATA_SECRET=<der Wert>
```

!!! danger
    Ändere oder entferne `HINATA_DATA_SECRET` nicht, sobald Daten damit gespeichert
    sind. Ohne ihn lassen sich die gespeicherten Geheimnisse nicht mehr lesen. Wenn du
    davon wegwillst, wechsle zu einem Schlüsseldienst (siehe
    [Wechsel ohne Ausfall](#wechsel-ohne-ausfall)).

## Mitgeliefertes OpenBao mit Docker Compose

Das Server-Repository bringt OpenBao als Compose-Profil `kms` mit. Führe die
Einrichtung einmal aus, im Verzeichnis mit `docker-compose.yml` und `.env`:

```bash
./deploy/openbao/setup.sh
docker compose up -d
```

Das Skript:

- erzeugt OpenBaos Entsperrschlüssel und ein TLS-Zertifikat in `deploy/openbao/secrets/`
- startet OpenBao mit Raft-Speicher, TLS und einem Audit-Log im Container-Log
- richtet Transit mit dem Schlüssel `hinata` ein, dazu eine Richtlinie, die damit nur
  Ein- und Auspacken erlaubt, und eine AppRole für den Server
- widerruft das Root-Token und zeigt einmal einen **Recovery-Schlüssel**
- trägt die Einstellungen `HINATA_KMS_*` in die `.env` ein und schaltet das Profil
  `kms` ein

Ein zweiter Lauf ändert nichts, was schon da ist. `./deploy/openbao/smoke-test.sh`
spielt die ganze Einrichtung in einer Wegwerf-Kopie des Stacks durch und prüft sie.

!!! warning "Recovery-Schlüssel offline aufbewahren"
    Den Recovery-Schlüssel brauchst du nur, um OpenBao später umzustellen
    (`bao operator generate-root`). Bewahre ihn getrennt vom Server auf.

## Mitgeliefertes OpenBao mit Helm

```yaml
kms:
  openbao:
    enabled: true
```

Das Chart betreibt OpenBao neben dem Server. Der Server meldet sich mit seinem
ServiceAccount an (Kubernetes-Auth, Token-Audience `openbao`). OpenBao zeigt den
Recovery-Schlüssel einmal im Log seines Containers `init`:

```bash
kubectl -n hinata logs hinata-openbao-0 -c init
```

Mit Argo CD oder Flux bringst du OpenBaos Zertifikat und Entsperrschlüssel als eigene
Secrets mit (`kms.openbao.tls.existingSecret`, `kms.openbao.seal.existingSecret`).
Einzelheiten stehen in der
[Chart-README](https://github.com/hinata-platform/helm-charts/tree/main/charts/hinata#key-service-openbao).

## Eigenes OpenBao

Richte Transit in deinem OpenBao (oder einem Vault-kompatiblen Server) ein:

```bash
bao secrets enable transit
bao write -f transit/keys/hinata
bao policy write hinata-server - <<'EOF'
path "transit/encrypt/hinata" { capabilities = ["update"] }
path "transit/decrypt/hinata" { capabilities = ["update"] }
path "transit/keys/hinata"    { capabilities = ["read"] }
EOF
```

Gib dem Server dann eine Anmeldung und setze:

| Variable | Bedeutung | Standard |
| --- | --- | --- |
| `HINATA_KMS_PROVIDER` | `openbao` packt neue Datenschlüssel in OpenBao ein, `local` mit `HINATA_DATA_SECRET` | `local` |
| `HINATA_KMS_ADDRESS` | Adresse von OpenBao, nur `https://` | |
| `HINATA_KMS_CA_CERT` | CA-Zertifikat (PEM), wenn OpenBaos Zertifikat nicht öffentlich signiert ist | |
| `HINATA_KMS_TRANSIT_MOUNT` | Transit-Mount | `transit` |
| `HINATA_KMS_KEY_NAME` | Transit-Schlüssel | `hinata` |
| `HINATA_KMS_AUTH` | `approle`, `kubernetes` oder `token` | `approle` (Compose), sonst `kubernetes` |
| `HINATA_KMS_ROLE_ID`, `HINATA_KMS_SECRET_ID_FILE` | Anmeldung per AppRole | |
| `HINATA_KMS_ROLE` | Kubernetes-Rolle | `hinata-server` |
| `HINATA_KMS_TOKEN_FILE` | Datei mit einem Token, für `token` | |

Bei jedem Start packt der Server einmal einen Testschlüssel ein und aus. Eine falsche
Adresse, eine fehlende Berechtigung oder ein versiegeltes OpenBao halten den Start an,
mit einer Meldung, die die Ursache nennt.

## Wechsel ohne Ausfall

Solange `HINATA_DATA_SECRET` und ein Schlüsseldienst beide eingestellt sind, liest der
Server Datenschlüssel aus beiden. `HINATA_KMS_PROVIDER` bestimmt, wohin neue gehen.

1. Lass `HINATA_DATA_SECRET` stehen und füge den Schlüsseldienst mit
   `HINATA_KMS_PROVIDER=openbao` hinzu.
2. Starte den Server neu. Beim Start packt er jeden vorhandenen Datenschlüssel neu mit
   OpenBao ein; die Logzeile `data keys wrapped again: <n>` zeigt, wie viele.
3. Entferne `HINATA_DATA_SECRET` und starte neu.

Zurück geht es mit `HINATA_KMS_PROVIDER=local`, solange noch beides eingestellt ist,
und einem Neustart.

## Rotation

Um den Hauptschlüssel in OpenBao zu rotieren, führe mit einem Token aus, das das darf
(die Richtlinie des Servers darf es nicht):

```bash
bao write -f transit/keys/hinata/rotate
```

Alte Datenschlüssel bleiben lesbar. Beim nächsten Start packt der Server jeden
Datenschlüssel mit der neuesten Schlüsselversion neu ein. `HINATA_DATA_SECRET` lässt
sich nicht rotieren; wechsle dafür zu einem Schlüsseldienst.

## Wenn etwas schiefgeht

| Was ist passiert | Was tun |
| --- | --- |
| Der Server startet nicht: OpenBao ist versiegelt | OpenBao hat seinen Entsperrschlüssel nicht gefunden. Stelle `deploy/openbao/secrets/unseal-1.key` (Compose) oder das Secret `<release>-openbao-seal` (Helm) wieder her und starte OpenBao neu. |
| Der Server startet nicht: permission denied | Secret-ID der AppRole, ServiceAccount oder Richtlinie passen nicht mehr. Erzeuge mit dem Recovery-Schlüssel ein Root-Token (`bao operator generate-root`) und führe die Einrichtung erneut aus. |
| OpenBaos Volume ist verloren | Stelle das Volume aus der Sicherung wieder her, **zusammen mit** dem Entsperrschlüssel. Ohne beides lassen sich die gespeicherten Geheimnisse nicht mehr lesen: Alle richten 2FA neu ein, und Admins tragen die Passwörter der Integrationen neu ein. Alle anderen Daten bleiben unberührt. |

!!! warning "Was das statische Entsperren schützt und was nicht"
    Das mitgelieferte OpenBao entsperrt sich mit einem Schlüssel, der neben ihm liegt,
    und ist so nach einem Neustart von selbst wieder da. Damit bleibt der
    Hauptschlüssel aus Hinatas Umgebung und aus Datenbank-Dumps heraus. Es schützt
    nicht vor jemandem, der den Entsperrschlüssel und OpenBaos Volume zugleich hat,
    zum Beispiel Root auf dem Host. Sichere beides getrennt. Für mehr Schutz betreibe
    OpenBao mit einem Entsperren über ein HSM oder ein Cloud-KMS, oder mit manuellem
    Entsperren nach jedem Neustart.
