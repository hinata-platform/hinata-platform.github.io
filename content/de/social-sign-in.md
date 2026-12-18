---
title: Anmeldung mit Apple und Google
description: Anmeldung, Registrierung und Verknüpfen mit Apple und Google in der Hinata-App, wie Administratoren sie einschalten und was dabei mit welchen Daten geschieht.
---
# Anmeldung über Social Sign-In (Apple, Google)

User melden sich in der Hinata-App mit ihrem Apple-Account oder ihrem Google-Konto an. Beim ersten Mal entsteht ein Hinata-Konto, danach führt die Anmeldung in dieses Konto. Das funktioniert auf iOS, iPadOS, macOS, Android, Windows, Linux und im Web.

- Der Server bietet es nur an, wenn die Administration es einschaltet. **Ab Werk ist es aus.**
- Der Server braucht dafür [hinata Connect](/de/connect-gateway.html): Er muss dort eingeschrieben und seine Domain bestätigt sein. Die Schlüssel für Apple und Google liegen nur bei Connect, nie auf deinem Server und nie in der App.
- Google gibt es nur zusammen mit Apple. Apple allein geht.

Für Single Sign-on über deinen eigenen Identity Provider (Keycloak, Entra ID, Google Workspace als OIDC-Anbieter und andere) siehe [Single Sign-on](/de/sso.html). Das ist ein anderer Weg mit eigenen Einstellungen.

## Einschalten

Unter **Admin → Plattform** steht die Karte **Anmeldung mit Social Sign-In** mit zwei Schaltern:

- **Mit Apple anmelden** zeigt den Apple-Button auf der Anmeldeseite, bei der Registrierung, beim Annehmen einer Einladung und im Konto.
- **Mit Google anmelden** zeigt zusätzlich den Google-Button. Schaltest du Google ein, während Apple aus ist, schaltet der Server Apple mit ein und sagt das. Solange Google an ist, bleibt Apple an. Das verlangt Apple: Eine App, die Google anbietet, muss auch „Mit Apple anmelden“ anbieten.

Ist der Server nicht bei Connect eingeschrieben oder seine Domain nicht bestätigt, sind beide Schalter gesperrt, und die Karte führt dich zu Connect.

### Wer hereinkommt

Für die erste Anmeldung gilt dieselbe Freigabe wie für Registrierung und SSO:

- **Freigabe durch Admin erforderlich** ist an: Jede erste Anmeldung mit Apple oder Google wartet, bis eine Administratorin oder ein Administrator das Konto freigibt. Die Karte sagt das.
- Die Freigabe ist aus und du trägst **Domains ohne Freigabe** ein: Google-Konten einer Organisation mit einer dieser Domains kommen gleich herein, alle anderen warten. Die Domain zählt nur, wenn Google sie als Organisation des Kontos meldet. Eine private Gmail-Adresse passt nie, Apple-Adressen auch nicht.
- Die Freigabe ist aus und das Feld ist leer: Jede Person mit einem Apple- oder Google-Konto kann sich ein Konto anlegen. Ein Hinweis unter den Schaltern und auf der Seite Moderation sagt das, wie bei offener Registrierung.

## Anmelden

Auf der Anmeldeseite stehen die Buttons unter dem Formular, nach dem Trenner **oder**: zuerst Apple, dann Google, dann die SSO-Anbieter deines Servers.

| Plattform         | Apple               | Google                   |
| ----------------- | ------------------- | ------------------------ |
| iPhone, iPad, Mac | Fenster des Systems | Fenster von Google       |
| Android           | Browser             | Kontoauswahl von Android |
| Windows, Linux    | Browser             | Browser                  |
| Web               | gleicher Tab        | gleicher Tab             |

Im Browser zeigt Connect zuerst eine kurze Seite mit der Adresse deines Servers, etwa „Du meldest dich bei hinata.example.org an“. Erst mit **Weiter** geht es zu Apple oder Google. Danach kehrst du in die App zurück und bist angemeldet.

- Hat dein Konto [Zwei-Faktor-Authentifizierung](/de/guide-account.html#zwei-faktor-authentifizierung), fragt die App danach auch hier nach dem Code.
- Brichst du bei Apple oder Google ab, passiert nichts, und die App zeigt keinen Fehler.

### Beim ersten Mal

Das neue Konto bekommt die Adresse und den Namen, die Apple oder Google senden. Bei Google zählt nur eine Adresse, die Google als bestätigt meldet.

Apple sendet den Namen nur bei der allerersten Anmeldung. Fehlt er, nimmt Hinata den Teil der Adresse vor dem @. Du kannst ihn jederzeit im Konto ändern.

### Wenn du deine Adresse bei Apple verbirgst

Apple bietet an, die eigene Adresse zu verbergen. Das Konto bekommt dann eine Weiterleitungsadresse wie `abc123@privaterelay.appleid.com`. Apple leitet Mails dorthin an dein Postfach weiter, aber nur von Absendern, die bei Apple registriert sind. Kann dein Server dorthin nicht zustellen, bekommst du Benachrichtigungen in der App und per Push, aber keine Mails. Unter **Konto → E-Mail & Sicherheit** kannst du eine andere Adresse eintragen. Der Wechsel fragt dein Passwort oder den Code aus deiner Authenticator-App. Hat dein Konto beides nicht, kommt auch die Mail zum Festlegen eines Passworts nicht an. Richte dann unter **Konto → E-Mail & Sicherheit** die Zwei-Faktor-Authentifizierung ein, melde dich ab und mit Apple wieder an. Danach bestätigst du den Wechsel mit dem Code.

### Wenn es schon ein Konto mit deiner Adresse gibt

Hinata verbindet eine Anmeldung mit Apple oder Google nie allein über die E-Mail-Adresse mit einem bestehenden Konto. Sonst wäre dein Konto nur so sicher wie das Konto bei Apple oder Google, und deine Zwei-Faktor-Authentifizierung würde übersprungen.

Stattdessen fragt die App:

1. „Es gibt schon ein Konto mit dieser Adresse. Melde dich einmal mit deinem Passwort an, um Google zu verknüpfen.“ Du wählst **Anmelden und verknüpfen** oder **Abbrechen**.
2. Du meldest dich wie gewohnt mit Benutzername oder Adresse und Passwort an. Mit Zwei-Faktor-Authentifizierung folgt danach der Code.
3. Erst dann verknüpft der Server Apple oder Google mit deinem Konto. Du bekommst eine Sicherheitsmitteilung, und ab jetzt kommst du auch mit Apple oder Google hinein.

Das Angebot gilt zehn Minuten und nur einmal. Meldest du dich mit einem anderen Konto an, wird nichts verknüpft. Mit **Ohne Verknüpfen anmelden** unter dem Hinweis meldest du dich an, ohne zu verknüpfen.

Konten aus dem Single Sign-on deiner Organisation (OIDC, SAML, LDAP) lassen sich nicht verknüpfen. Hat dein Konto noch kein Passwort, melde dich an wie bisher und lege unter **Konto → E-Mail & Sicherheit** eines fest. Danach kannst du Apple oder Google dort verknüpfen.

## Im Konto verknüpfen und trennen

Unter **Konto → E-Mail & Sicherheit** siehst du Apple und Google mit ihrem Zustand, etwa „Verknüpft seit 3. Dez.“.

- **Verknüpfen**: Die App fragt zuerst dein Passwort. Hat dein Konto keins, fragt sie den Code aus deiner Authenticator-App oder einen Wiederherstellungscode. Das geht nur, wenn die Zwei-Faktor-Authentifizierung schon vor deiner Anmeldung eingerichtet war; sonst melde dich einmal ab und wieder an. Ohne Passwort und ohne Zwei-Faktor-Authentifizierung lege zuerst ein Passwort fest. Danach öffnet sich Apple oder Google.
- **Trennen**: Du kannst dich danach nicht mehr mit diesem Anbieter anmelden. Trennen geht nicht, wenn es dein einziger Weg ins Konto ist, also ohne Passwort und ohne den anderen Anbieter. Lege dann zuerst ein Passwort fest.

Ein Apple- oder Google-Konto gehört auf einem Server immer nur zu einem Hinata-Konto. Jedes Verknüpfen und Trennen steht im Audit-Protokoll und schickt dir eine Sicherheitsmitteilung.

## Konto löschen

Löschst du dein Hinata-Konto, widerruft der Server über Connect auch die Anmeldung mit Apple. Danach steht Hinata nicht mehr in der Liste der Apps, die deinen Apple-Account nutzen. Bei Google speichert Hinata nichts, was widerrufen werden müsste.

## Welche Daten wohin gehen

- **Apple und Google** erfahren, dass du dich bei der Hinata-App anmeldest. Sie senden Hinata eine Kennung, deine Adresse und beim ersten Mal deinen Namen.
- **hinata Connect** prüft die Antwort von Apple oder Google und gibt sie an deinen Server weiter. Connect speichert diese Daten nur vorübergehend: Ein Anmeldevorgang lebt dort höchstens zehn Minuten.
- **Dein Server** speichert die Kennung beim Konto, und zwar nicht die von Apple oder Google selbst, sondern eine nur für deinen Server abgeleitete. Zwei Server können dieselbe Person darüber nicht zusammenführen. Für den späteren Widerruf legt der Server bei Apple-Konten einen verschlüsselten Schlüssel ab, den nur Connect lesen kann.

Mehr dazu in der [Datenschutzerklärung](/de/privacy-policy.html).

## Fehlerbehebung

- **Die Buttons fehlen.** Der Server bietet Apple oder Google nicht an, oder die App ist ein selbst gebauter Build. Auf iPhone, iPad und Mac funktioniert die Anmeldung nur in der App aus dem App Store; auf anderen Plattformen nutzen eigene Builds den Browser.
- **„Für diese E-Mail-Adresse gibt es schon ein Konto …“**: Ältere App-Versionen kennen das Verknüpfen aus der Anmeldung noch nicht. Aktualisiere die App, oder melde dich mit Passwort an und verknüpfe unter **Konto → E-Mail & Sicherheit**.
- **„Diese Anmeldung ist hier nicht erlaubt.“** Der Rückweg kam nicht im selben Browser an, in dem die Anmeldung begann. Starte sie noch einmal in der App. Hilft das nicht, ist dein Server bei Connect gerade nicht freigeschaltet; dann hilft die Administration.
- **„Die Antwort kam von einem anderen Server.“** Die App hat den Server gewechselt, während du bei Apple oder Google warst. Starte die Anmeldung noch einmal.
- **Das Konto wartet auf Freigabe.** Die Freigabe durch Admin ist an. Eine Administratorin oder ein Administrator gibt das Konto unter **Admin → Benutzer** frei.

## Wie geht es weiter

- [Authentifizierung](/de/authentication.html): Passwörter, Zwei-Faktor, Sitzungen
- [Single Sign-on](/de/sso.html): eigener Identity Provider
- [hinata Connect](/de/connect-gateway.html): Einschreiben und Domain bestätigen
