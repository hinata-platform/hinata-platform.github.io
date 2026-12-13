---
title: Kubernetes und Helm
description: Hinata mit dem offiziellen Helm-Chart auf Kubernetes betreiben, mit MongoDB über TLS und X.509, SeaweedFS und Ingress.
---

# Kubernetes und Helm

Für Kubernetes gibt es ein offizielles Helm-Chart. Es richtet alles ein, was die
[Compose-Anleitung](/de/deployment.html) von Hand erledigt: Geheimnisse, die
Zertifikate für MongoDB, das Replica Set, den X.509-Nutzer des Servers und den
Bucket für Dateien. Du gibst nur die Adressen an, unter denen Hinata erreichbar
sein soll.

Das Chart liegt im Repository
[hinata-platform/helm-charts](https://github.com/hinata-platform/helm-charts).

## Was installiert wird

| Teil | Image | Aufgabe |
| --- | --- | --- |
| **Server** | `ghcr.io/hinata-platform/hinata-server` | Die API. Ein Init-Container baut aus den Zertifikaten die Schlüsselspeicher für Java und wartet, bis MongoDB antwortet. |
| **Web-App** | `ghcr.io/hinata-platform/hinata-app` | Der Web-Client. Abschaltbar mit `app.enabled=false`. |
| **MongoDB** | `mongo:8.0` | Ein Replica Set, das nur TLS annimmt. Der Server meldet sich mit einem Client-Zertifikat an. |
| **SeaweedFS** | `chrislusf/seaweedfs` | S3-Speicher für Anhänge und Avatare, verschlüsselt abgelegt. |

MongoDB und SeaweedFS kannst du durch eigene Dienste ersetzen, siehe unten.

## Voraussetzungen

- Kubernetes 1.27 oder neuer und Helm 3.8 oder neuer
- eine Standard-StorageClass für die Volumes von MongoDB und SeaweedFS
- ein Ingress-Controller und Zertifikate, zum Beispiel mit cert-manager
- zwei DNS-Namen, zum Beispiel `api.example.com` für den Server und
  `hinata.example.com` für die Web-App

## Installieren

Lege eine Datei `hinata-values.yaml` an:

```yaml
serverUrl: https://api.example.com
appUrl: https://hinata.example.com

ingress:
  enabled: true
  className: nginx
  annotations:
    cert-manager.io/cluster-issuer: letsencrypt

server:
  # Pod-Netz deines Clusters, damit Rate Limits die echte Client-Adresse sehen
  trustedProxies: 10.42.0.0/16
  mail:
    host: smtp.example.com
    port: 587
    username: hinata@example.com
    from: Hinata <hinata@example.com>
```

Dann installierst du das Chart. Das SMTP-Passwort gibst du dabei direkt mit,
damit es nicht in der Datei steht:

```bash
helm repo add hinata https://hinata.ahmadre.com/helm-charts
helm repo update

helm install hinata hinata/hinata \
  --namespace hinata --create-namespace \
  -f hinata-values.yaml \
  --set secrets.smtpPassword='dein-smtp-passwort'
```

Das Chart gibt es auch als OCI-Artefakt:

```bash
helm install hinata oci://ghcr.io/hinata-platform/charts/hinata \
  --namespace hinata --create-namespace -f hinata-values.yaml
```

Der erste Start dauert ein paar Minuten. MongoDB richtet sein Replica Set ein,
SeaweedFS legt den Bucket an und danach verbindet sich der Server. Wenn alle Pods
bereit sind, prüfst du die Installation:

```bash
kubectl -n hinata get pods
helm test hinata -n hinata
```

`helm test` prüft, ob der Server bereit ist und seine Datenbank erreicht und ob die
Web-App antwortet.

Danach öffnest du die Web-App oder eine der Hinata-Apps und verbindest dich mit
deiner `serverUrl`. Der [Einrichtungsassistent](/de/setup-wizard.html) legt deine
Organisation und den ersten Administrator an.

!!! info "Ohne Ingress ausprobieren"
    Ohne `ingress.enabled` legt das Chart nur Services an. Zum Ausprobieren reicht
    `kubectl -n hinata port-forward svc/hinata-server 8080:80`. Trag dann
    `http://localhost:8080` als Server in der App ein.

## Geheimnisse sichern

Das Chart erzeugt alle Schlüssel beim ersten Install und liest sie bei jedem
Upgrade wieder aus dem Cluster. Sie liegen in zwei Secrets:

- `hinata` mit dem Schlüssel für Anmelde-Tokens, dem Kalenderschlüssel und den
  Zugängen für SeaweedFS
- `hinata-mongodb-tls` mit der Zertifizierungsstelle, den Zertifikaten, dem
  Replica-Set-Schlüssel und dem Passwort des MongoDB-Administrators `root`

`helm uninstall` lässt beide Secrets und die Volumes stehen, damit eine neue
Installation die Daten wieder lesen kann. Leg trotzdem eine Kopie außerhalb des
Clusters ab:

```bash
kubectl -n hinata get secret hinata hinata-mongodb-tls -o yaml > hinata-secrets.yaml
```

!!! warning "Ohne seaweedfs-sse-kek sind die Dateien verloren"
    SeaweedFS verschlüsselt jede Datei mit dem Schlüssel `seaweedfs-sse-kek`.
    Geht er verloren, kann niemand die gespeicherten Dateien wieder lesen. Bewahre
    die Kopie getrennt von den Backups der Volumes auf.

Für die Daten selbst sicherst du die Volumes, zum Beispiel mit Velero. Alternativ
nimmst du `mongodump` und eine Kopie des Buckets. Mehr dazu unter
[Backups](/de/backups.html).

## Argo CD und Flux

Argo CD und Flux rendern das Chart ohne Zugriff auf den Cluster. Das Chart kann
dann die vorhandenen Schlüssel nicht lesen und würde bei jedem Abgleich neue
erzeugen. Leg die beiden Secrets in diesem Fall selbst an, zum Beispiel mit Sealed
Secrets oder External Secrets, und gib ihre Namen an:

```yaml
secrets:
  existingSecret: hinata-secrets
mongodb:
  tls:
    existingSecret: hinata-mongodb-tls
```

Welche Schlüssel die Secrets enthalten müssen, steht in der
[README des Charts](https://github.com/hinata-platform/helm-charts/tree/main/charts/hinata#gitops-argo-cd-flux).

## Eigene Datenbank oder eigener Speicher

Eine vorhandene MongoDB nutzt du so. Sie muss ein Replica Set sein, weil Hinata
Transaktionen verwendet:

```yaml
mongodb:
  enabled: false
  external:
    uri: mongodb://db1:27017,db2:27017/hinata?replicaSet=rs0&tls=true&authMechanism=MONGODB-X509&authSource=$external
    tls:
      existingSecret: meine-mongodb-zertifikate   # ca.crt, client.crt, client.key
```

Statt SeaweedFS nimmst du einen S3-Dienst wie AWS S3, Cloudflare R2 oder MinIO:

```yaml
seaweedfs:
  enabled: false
storage:
  s3:
    endpoint: https://s3.eu-central-1.amazonaws.com
    bucket: mein-hinata-bucket
    region: eu-central-1
    addressingStyle: virtual
    sse: AES256
```

Die Zugangsdaten gibst du mit `--set secrets.s3AccessKey=…` und
`--set secrets.s3SecretKey=…` an. Für Azure Blob Storage setzt du
`storage.provider=azure` und `secrets.azureConnectionString`. Die Optionen der
Anbieter erklärt die Seite [Objektspeicher](/de/storage.html).

## Weitere Einstellungen

Alles aus der [Konfigurationsreferenz](/de/configuration.html) setzt du unter
`server.env`:

```yaml
server:
  env:
    HINATA_ICS_ALLOWED_HOSTS: calendar.example.com
    HINATA_APP_MIN_VERSION: "1.2.0"
```

Die wichtigsten Werte des Charts:

| Wert | Bedeutung |
| --- | --- |
| `serverUrl` | Öffentliche Adresse des Servers. Pflicht. |
| `appUrl` | Öffentliche Adresse der Web-App. |
| `server.trustedProxies` | Adressbereich deines Ingress-Controllers als CIDR. |
| `server.mail.*` | SMTP-Server. Ohne `host` verschickt Hinata keine Mails. |
| `server.setup.*` | Organisation und ersten Administrator beim ersten Start anlegen, ohne Assistent. |
| `mongodb.persistence.size` | Größe des MongoDB-Volumes, Standard 20 Gi. |
| `seaweedfs.persistence.size` | Größe des Datei-Volumes, Standard 50 Gi. |
| `kms.openbao.enabled` | Hauptschlüssel in OpenBao im Cluster halten (empfohlen), siehe [Verschlüsselungsschlüssel](/de/encryption-keys.html). |
| `kms.external.*` | Stattdessen dein eigenes OpenBao oder Vault-kompatibles Transit nutzen. |
| `networkPolicy.enabled` | Nur der Server darf MongoDB, SeaweedFS und OpenBao erreichen. |

Alle Werte stehen in der
[values.yaml](https://github.com/hinata-platform/helm-charts/blob/main/charts/hinata/values.yaml).

## Updates

Standardmäßig folgen Server und Web-App dem Tag `latest` und holen das Image bei
jedem Pod-Start neu. Ein neuer Stand kommt mit:

```bash
helm repo update
helm upgrade hinata hinata/hinata -n hinata -f hinata-values.yaml
kubectl -n hinata rollout restart deployment/hinata-server deployment/hinata-app
```

Willst du genau festlegen, welcher Build läuft, setz `server.image.digest` und
`app.image.digest` auf den Digest des Images.
