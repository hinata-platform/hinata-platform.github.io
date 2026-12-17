---
title: Your account
description: Profile, sign-in, 2FA, sessions, language and your data on the settings screen.
---

# Your account

Open **Settings** at the bottom of the navigation rail, or click your avatar in
the top-right corner. That menu also has **Edit profile** and **Sign out**. On a
phone, the settings icon sits next to the bell.

![The Hinata settings screen](/assets/img/shot-settings.png)
*Settings on a desktop.*

!!! tip "On a phone it is a list"
    Each card becomes a row that opens as its own page. Which rows you see
    depends on your account. The back arrow goes to the list first, then back.

![Settings on a phone as a list of sections](/assets/img/shot-mobile-settings-index.png)
*Settings on a phone.*

## Your profile

The banner at the top shows how others see you: picture, display name,
`@username`, job title, roles and the month you joined.

![The Edit profile dialog](/assets/img/shot-account-edit-profile.png)
*"Edit profile" with "Username" greyed out.*

- **Display name**: shown on cards, in comments and in assignee pickers. Change
  it any time.
- **Job title**: free text, such as "Maintainer".
- **Username**: cannot be changed, because `@`-mentions and old comments point
  to it.

### Your picture

Click the camera badge on your avatar and choose **Upload a photo**. JPEG, PNG,
GIF and BMP up to 12 MB are accepted. The server stores the image as a JPEG of at
most 512 pixels on the long edge.

**Remove photo** brings back your coloured initials.

## Your sign-in address

The **E-mail & security** card shows your sign-in address as **Verified** or
**Unverified**.

![The Change email dialog](/assets/img/shot-account-change-email.png)
*The dialog behind "Change".*

1. Click **Change** and enter the new address.
2. Click the link in the mail. Until then the card shows *Pending confirmation
   for …*, and the old address still applies.
3. Once you confirm, every device is signed out. A security alert lands in your
   bell and inbox.

!!! note "With single sign-on"
    If you sign in through an identity provider, the card says *Email and
    password are managed by your identity provider*, and the change and reset
    buttons are gone. See [Single sign-on](/en/sso.html).

## Your password

**Reset** on the Password row mails you a one-time link. It expires in 30
minutes. There is no change-password form.

![The Reset password dialog](/assets/img/shot-account-password-reset.png)
*The dialog with "Email reset link".*

- New passwords need at least **10 characters**. Symbols and digits are not
  required. Four ordinary words beat `P@ssw0rd!`.
- Afterwards you are signed out everywhere, including the current device.

## Two-factor authentication

With 2FA on, signing in also takes a six-digit code from an app on your phone.
The row shows **Enable** or *On · 10 recovery codes left*.

### Turning it on

Press **Enable**. The wizard takes about a minute.

1. Scan the QR code with an app such as Google Authenticator, 1Password or
   Authy. On that same phone, copy the "Manual entry key" instead.
2. Enter the six-digit code. "Verify & enable" becomes clickable once all six
   boxes are filled.
3. **Save your recovery codes**: you get ten codes. Each one replaces the app
   code exactly once. **Copy all** puts them on your clipboard.

![Step 1 with the QR code and manual entry key](/assets/img/shot-2fa-scan.png)
*Step 1, with the QR code and key pixelated.*

![Step 2 with five of six boxes filled](/assets/img/shot-2fa-verify.png)
*Step 2, with the last digit still missing.*

!!! warning "You see the codes only once"
    Hinata only keeps hashes. Store the codes where you can reach them without
    your phone, such as a password manager or a printout.

### Living with it

- **Signing in** asks for the code after your password. It changes every 30
  seconds. A code that just expired still works for a moment.
- **Codes** issues ten new recovery codes and invalidates the old ones. You need
  a current code for this, so do it before you replace your phone.
- **Disable** turns 2FA off. This also needs a current code or a recovery code.

## Active sessions

Every signed-in device is listed here, most recent first: browser or Hinata app,
operating system, masked IP address and last activity. Your device is marked
**This device**.

- The arrow on a row signs out that device.
- **Sign out others** immediately ends every other session.

### What ends a session without you pressing anything

Every device is signed out when you finish a password reset, confirm an e-mail
change or delete your account. The same happens when an administrator
deactivates your account. Closing the app, restarting or losing the network does
not end a session.

!!! tip "Lost a device or see an unknown entry?"
    Press **Sign out others** first, then **Reset** your password. That way
    nobody is signed in when the new password takes effect.

The **Security alerts** notification tells you about sign-ins you did not make,
in your bell and inbox. See [Staying informed](/en/guide-notifications.html).

## Language and appearance

The **Appearance & app** card contains:

- **Language**: one of [nine](/en/features.html#languages) (English, German,
  French, Spanish, Russian, Chinese, Japanese, Hindi, Arabic). It applies to the
  interface at once and to the server's e-mails and error messages. Arabic runs
  the layout right to left. Hinata also uses your language region (or your
  time zone) to work out which
  [working days for your notification times](/en/guide-notifications.html#when-things-reach-you) are
  preset.
- **Customize**: your colour for the whole app, the way you tint your phone.
  The row shows what is set, for example "Tinted · Green · Automatic". A
  click opens the Customize panel, from the bottom on a phone. Two tiles
  show the app in **Standard** (honey and navy) and **Tinted**. With Tinted,
  two sliders appear: the upper one picks the hue, the lower one sets how
  strong it is. At the far left the glass of the bars stays clear and the
  colour pale; at the far right everything is tinted in your colour. The
  choice applies at once and on every device you are signed in on, because
  it lives on your account. Status colours such as "In progress" or "Done"
  and your projects' colours stay as they are. Below them **Light**,
  **Dark** and **Automatic**; Automatic follows your operating system and
  applies to this device only. The **Standard** tile takes you back to the
  house colours.
- **Connected server**, with **Manage servers** next to it if you use several.
  See [On your phone](/en/guide-mobile.html#several-servers-one-app).
- **Privacy policy**: your operator's privacy notice plus the app and server
  versions.

!!! note "Name and logo come from the server"
    An administrator changes the organisation name and logo in the top-left for
    everyone. See [Admin area](/en/admin-area.html).

## Pages open the way you left them

When you choose how a page looks, Hinata keeps that choice on your account.
The next time you open the page, on any device you are signed in on, it looks
the same. You do not save anything; picking the view is enough.

| Page | What is remembered |
| --- | --- |
| Board | Group by, Board or Timeline, the Scrum tab (once, for every board) |
| Issues | Group by, the sort order and the columns of the table |
| Issue | The order of the comments (newest or oldest first) |
| Timeline (Gantt) | Week or month, and which links are drawn |
| Time | The page the **Time** entry opens on, week or month in the calendar, whether subscribed calendars are drawn |
| Time reports | The tab (the **Reports** entry opens on it), the grouping, the chart, the order of the summary's groups; the billing report and its grouping; the grouping of the absence report |
| Team absences | Month or quarter, and whether only people who are away are listed |
| Shifts | The page the **Shifts** entry opens on, week or month in the calendar |
| User management | The sort order |

A link still opens what it names. A link to a day in the time calendar shows
that day's week, even if you last looked at the month. Filters and searches are
not remembered; they belong to the question you were asking at the time.

The choices are part of your [data export](#export-a-copy-art-15).

## Teams and projects you can reach

The **Access** card is read-only. Under **Teams** and **Projects** you see what
you are a member of, with member count and your role. If a project is missing,
someone has to add you to the right team. See
[Projects & teams](/en/guide-projects.html).

## Organization

If you are an organization admin, your settings also have an **Organization**
row. It leads to the page with time tracking, absences, holidays, billing and
the deadline default for the whole organization. See
[Organization](/en/organization.html).

## Access tokens

If your operator has enabled it, the **Access tokens** card creates personal
access tokens for AI assistants and scripts. They can only do what you allow.
The secret is shown once, at creation. No card means the feature is off. See
[MCP server](/en/mcp.html).

## Blocked people

**Blocked people** lists whom you have blocked and since when, newest first. **Unblock** lifts a block at once, without asking. What blocking does is explained under [Comments & attachments](/en/guide-collaboration.html#block-someone). If the entry is missing, your server does not support blocking yet.

## Trusted senders

**Trusted senders** lists the domains whose mail shows its images without asking, newest first. You add a sender by choosing **Always load from …** above the blocked images of an issue made from an e-mail. It's there when the e-mail's signature confirms its sender. Only trust a domain if nobody else can put content into its mail. **Remove** takes it back, and Hinata asks again for that sender's images. The list is yours alone. More on this under [E-mail to ticket](/en/email-to-ticket.html#external-images).

## Help and contact

**Help and contact** gathers what you need when something is wrong:

- **Moderation of …**: the email address of whoever moderates your server.
- **House rules**: the rules in full, with the version you agreed to and when.
- **Report something else …**: for what has no menu of its own, such as a project's name, a board or a team. Say where it is and why. Moderation sees that you reported it, nobody else does.
- **Imprint of …**: the operator's imprint, when your server names one.
- **About the app**: who provides the app, its terms of service and its privacy policy.

On a server without moderation, only **About the app** is there.

## When a text is not saved

Your server checks texts when they are saved. When a comment, an issue, a page or your profile contains something the house rules do not allow, it does not save it. You see which word it was right where you were writing. Your draft stays, so you can change it and save again. **Read the house rules** opens your server's rules.

## Your data

Your GDPR rights are available here as buttons.

### Export a copy (Art. 15)

**Data & privacy → Request**. Within 24 hours you get an e-mail with a secure
download link that stays valid for three days. You need no reason, and nobody is
notified.

### Delete your account (Art. 17)

**Danger zone → Delete account**. To confirm, type exactly DELETE into the
field.

![The delete-account dialog with an empty field](/assets/img/shot-account-delete-confirm.png)
*The confirmation, with DELETE not yet typed.*

!!! warning "This cannot be undone"
    Your profile, credentials and sessions are removed permanently. You are
    signed out everywhere at once, and a confirmation is mailed to you. Your
    issues, comments and history stay, but **anonymised**. There is no grace
    period and no recovery.

    If you only want to leave a project, ask the project lead or a Team-Admin
    to remove your access.

As the **last active administrator** you cannot delete your account. Make
someone else an administrator first.

## Next steps

- [Staying informed](/en/guide-notifications.html): set up notifications and notification times
- [Getting started](/en/guide-start.html): signing in and your first day
- [On your phone](/en/guide-mobile.html): the mobile layout and several servers
- [Authentication](/en/authentication.html): passwords and 2FA from the operator's side
- [Sign in with Apple and Google](/en/social-sign-in.html): link Apple or Google to your account and unlink it again
