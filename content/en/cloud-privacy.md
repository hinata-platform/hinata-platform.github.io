---
title: Privacy policy for hinata Cloud
description: Privacy policy for the hinata Cloud test instance under GDPR Art. 13, covering the controller, data, recipients, retention and your rights.
---
# Privacy policy for hinata Cloud

*Last updated: 21 December 2026*

In accordance with Art. 13 of the General Data Protection Regulation (GDPR), this policy informs you about how your data is processed when you use the server instance **hinata Cloud**. This means the instance at `app.hinata.ahmadre.com` and `api.hinata.ahmadre.com`, whether you open it in the browser or with the Hinata app. The German version of this policy is authoritative.

**hinata Cloud is a test instance.** It is there so you can try every feature of Hinata before an organization decides on an instance of its own. It is not meant for productive use. Please do not store confidential business data, health data (for example real sick notes) or any other special categories of personal data under Art. 9 GDPR there, and do not enter data about other people who have not agreed to it.

For the app itself, that is what it stores on your device and how push notifications and sign-in with Apple or Google through Hinata Connect work, the [app's privacy policy](/en/privacy-policy/) applies. This policy adds to it for everything that happens on the hinata Cloud instance.

## 1. Controller

The controller within the meaning of Art. 4(7) GDPR for hinata Cloud is:

Rebar Ahmad\
Germany\
Email: hinata@ahmadre.com

A data protection officer is not required by law and has not been appointed.

## 2. What hinata Cloud is and what that means for your data

- **One shared instance for all test accounts.** Everyone who tries hinata Cloud uses the same instance. Other signed-in people on hinata Cloud see your username, your display name, your profile picture and, if you enter them, your job title and pronouns in the people directory, in search and in mentions. They do not see your email address there. The content of a project is visible to the members of that project.
- **Access only after approval.** Registration is open, but an account can only be used once you have confirmed your email address and the controller has approved the account.
- **No guarantee that data is kept.** The controller may reset or shut down hinata Cloud at any time. All accounts and content are deleted when that happens. If you want to keep your data, export it yourself beforehand (Section 12).
- **Servers in Germany.** hinata Cloud runs on the controller's own hardware in Germany. No hosting provider is involved. Data is encrypted in transit and encrypted at rest.

## 3. Opening the web app and the API

When you open the web app or the app talks to hinata Cloud, the server processes, as technically necessary:

- your IP address,
- date and time, the address requested, the server's response and technical details of the encrypted connection.

These details are written to the web server's logs. They are used for operation, troubleshooting and defence against attacks. The legal basis is Art. 6(1)(f) GDPR; our legitimate interest is secure and working operation. The logs are overwritten continuously and deleted after 14 days at the latest.

The web app loads every part of itself, fonts included, only from hinata Cloud. It embeds no content, fonts or scripts from third parties and uses no cookies or similar techniques for analytics or advertising. To keep you signed in, it stores your sign-in tokens and settings in your browser's storage. This is technically necessary (Section 25(2) No. 2 TDDDG).

## 4. Protection against attacks

To protect hinata Cloud against attacks, we analyse the logs from Section 3 automatically. If the system detects a typical attack pattern, such as a large number of failed sign-ins or probing for known vulnerabilities, it blocks the IP address temporarily.

For this we use the service of an attack detection provider based in France (EU). It receives the IP address an attack came from, the type of attack and the time. In return we receive a list of known attacking IP addresses, which are blocked from the start. The controller receives a notice about blocks by email; these notices are cleaned up once a month and so deleted after 13 months at the latest.

The legal basis is Art. 6(1)(f) GDPR. Our legitimate interest is protecting the instance and the data of all users. A block only affects access from that IP address and ends by itself. Beyond that there is no solely automated decision within the meaning of Art. 22 GDPR.

## 5. Account and sign-in

At registration and in your profile we process:

- username, display name and email address,
- your password, stored only as a secure hash,
- optional details such as profile picture, job title, pronouns, language, time zone and working hours,
- the key needed for two-factor sign-in if you turn it on.

To keep your account safe we also store:

- **Failed sign-in attempts** with the sign-in name and IP address, to slow down password guessing. They are deleted after two days.
- **Your signed-in devices** with a shortened IP address and the type of device, so you can see in the app where you are signed in and end those sessions. They are deleted when you sign out, end a session or delete your account.
- **A log of security-relevant events** such as sign-ins, changes to permissions and account deletions, with a shortened IP address and the type of device. It is deleted after 365 days.

The legal basis for the account is Art. 6(1)(b) GDPR (the use of hinata Cloud you start by registering), and for the security data Art. 6(1)(f) GDPR (protecting accounts). Without a username, email address and password, or a sign-in with Apple or Google, you cannot create an account; everything else is optional.

## 6. Sign in with Apple or Google

hinata Cloud offers sign-in with Apple or Google. It runs through Hinata Connect; what happens there is described in Section 5a of the [app's privacy policy](/en/privacy-policy/). On hinata Cloud we then store with your account an identifier derived only for this instance, the email address and name that Apple or Google sent, and for Apple an encrypted key used to revoke the sign-in when you delete your account. The legal basis is Art. 6(1)(b) GDPR.

## 7. Content you create

hinata Cloud stores what you and other members create there: projects, issues, boards, comments, mentions, attachments, voice messages, knowledge articles, time tracking, absences and shifts. This content is visible to the members of the project or team concerned, to the instance's administrators and to you. The legal basis is Art. 6(1)(b) GDPR.

Some areas have their own retention periods after which entries are deleted automatically: details of sick days after twelve months, leave requests after 36 months, shift assignments after twelve months, moderation cases after six months. All other content stays until you or an administrator delete it, your account is deleted or hinata Cloud is reset.

Reports, blocks and moderation decisions are handled by the controller as the operator of hinata Cloud under the instance's house rules, which you accept after signing in.

## 8. Email

hinata Cloud sends the emails that come with using it, such as confirming your address, resetting your password, approving your account and, depending on your settings, notifications and digests. For sending we use a mailbox at IONOS SE, Elgendorfer Str. 57, 56410 Montabaur, Germany, as a processor under Art. 28 GDPR. IONOS processes your email address and the content of the message. Under its contract terms, IONOS may anonymise this data and use the anonymised data to improve its products. Anonymised data can no longer be linked to a person.

If you reply to a notification by email or send an email to a project address a project has set up, hinata Cloud turns it into a comment or issue. Your sender address, your name and the content of the email are processed. Images embedded in such an email that come from other servers are fetched by hinata Cloud itself, so your IP address does not go to those servers when you read it.

The legal basis is Art. 6(1)(b) GDPR. You can turn off email notifications in the settings.

## 9. Push notifications

If you allow push notifications in the app, hinata Cloud stores your device's push token with your account. For each notification, hinata Cloud sends this token together with the notification's title and text through Hinata Connect to your device's push service: Firebase Cloud Messaging of Google Ireland Limited, the Apple Push Notification service of Apple Distribution International Ltd. or the Windows Push Notification Services of Microsoft Ireland Operations Ltd. Title and text may contain content from hinata Cloud, for example the title of an issue or the beginning of a comment.

The legal basis is your consent under Art. 6(1)(a) GDPR, which you give by allowing notifications. You can withdraw it at any time in your device's or the app's settings; the push token is then deleted.

## 10. Connections you set up yourself

Some features exchange data with services that you or a project connect. Without that connection no data goes there.

- **Git integration:** If a project connects GitHub, GitLab or Bitbucket, hinata Cloud fetches data about commits, branches and pull requests from there and receives messages from those services.
- **Calendars:** If you subscribe to a calendar from hinata Cloud or add a calendar by its address, events are exchanged between hinata Cloud and that calendar.
- **AI assistants and other programs (MCP, access tokens):** If you connect an AI assistant or another program to your account, that program reads and changes data on your behalf, within your permissions. What the provider of that program does with the data is governed by its own terms and is your responsibility.

The legal basis is Art. 6(1)(b) GDPR.

## 11. Recipients and third countries

Personal data from hinata Cloud is only received by:

- other users of hinata Cloud as described in Sections 2 and 7,
- IONOS SE as a processor for sending email (Section 8),
- the attack detection provider as described in Section 4,
- Hinata Connect and the push services of Google, Apple and Microsoft for push notifications (Section 9),
- Apple and Google when you sign in with Apple or Google (Section 6),
- services you connect yourself (Section 10).

We do not sell data and do not use it for advertising or tracking.

For push notifications and sign-in with Apple or Google, Google LLC, Apple Inc. and Microsoft Corporation may also process data in the United States. These companies are certified under the EU-U.S. Data Privacy Framework; in addition, the European Commission's standard contractual clauses apply (Art. 46(2)(c) GDPR). Beyond that we do not transfer data to third countries.

## 12. Retention and deleting your account

You can delete your account yourself at any time in the app under Account. Deletion takes effect immediately: your profile, sign-in data, devices, notifications and push tokens are deleted, and you are removed from assignments and watcher lists. Contributions in shared projects, such as comments or logged time, stay for the other members but are no longer linked to your account.

After that, only the following remain:

- an entry about the deletion, with your email address, in the security log, as evidence and to clear up misuse, for up to 365 days (Art. 6(1)(f) GDPR),
- encrypted backups of the instance, made monthly and deleted after six months. We restore the whole instance from a backup only in an emergency, and delete deleted accounts again when we do.

Before deleting, you can request a report about your data in the app and export your data in a machine-readable format and as a PDF.

Inactive accounts are not deleted automatically. When hinata Cloud is reset or shut down (Section 2), all accounts and content are deleted; the backups then expire as described above.

## 13. Your rights

You have the right of access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20) and to object to processing based on Art. 6(1)(f) GDPR (Art. 21). You can withdraw consent at any time with effect for the future (Art. 7(3)).

You handle access, export and deletion directly in the app. For anything else, write to hinata@ahmadre.com.

You also have the right to lodge a complaint with a supervisory authority (Art. 77 GDPR).

## 14. Minors

hinata Cloud is aimed at organizations and at people aged 16 and over.

## 15. Changes

We update this policy when hinata Cloud or the law changes. The date at the top gives the status of the current version.

## 16. Contact

Send questions about data protection on hinata Cloud to hinata@ahmadre.com.
