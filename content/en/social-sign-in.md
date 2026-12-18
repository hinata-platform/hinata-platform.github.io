---
title: Sign in with Apple and Google
description: Signing in, signing up and linking with Apple and Google in the Hinata app, how administrators switch it on, and which data goes where.
---
# Sign in with Social Sign-In (Apple and Google)

User sign in to the Hinata app with their Apple Account or their Google account. The first sign-in creates a Hinata account, and every later one leads into that account. It works on iOS, iPadOS, macOS, Android, Windows, Linux and the web.

- The server offers it only when its administrators switch it on. **It is off by default.**
- The server needs [hinata Connect](/en/connect-gateway.html) for it: it has to be enrolled there, with its domain verified. The keys for Apple and Google live only at Connect, never on your server and never in the app.
- Google comes only together with Apple. Apple on its own is fine.

For single sign-on through your own identity provider (Keycloak, Entra ID, Google Workspace as an OIDC provider and others), see [Single sign-on](/en/sso.html). That is a separate way in, with its own settings.

## Switching it on

**Admin → Platform** has the card **Social sign-in** with two switches:

- **Sign in with Apple** shows the Apple button on the sign-in page, on sign-up, when accepting an invitation, and in the account.
- **Sign in with Google** adds the Google button. If you switch Google on while Apple is off, the server switches Apple on as well and says so. Apple stays on as long as Google is on. Apple requires this: an app that offers Google sign-in must also offer Sign in with Apple.

If the server is not enrolled in Connect, or its domain is not verified, both switches are locked and the card takes you to Connect.

### Who gets in

The first sign-in follows the same approval as sign-up and SSO:

- **Require admin approval** is on: every first sign-in with Apple or Google waits until an administrator approves the account. The card says so.
- Approval is off and you fill in **Domains without approval**: Google accounts of an organization with one of these domains get in straight away, everyone else waits. A domain counts only when Google reports it as the account's organization. A private Gmail address never matches, and neither do Apple addresses.
- Approval is off and the field is empty: anyone with an Apple or Google account can create an account. A note under the switches and on the Moderation page says so, just as for open sign-up.

## Signing in

On the sign-in page the buttons sit below the form, after the **or** divider: Apple first, then Google, then your server's SSO providers.

| Platform          | Apple        | Google                   |
| ----------------- | ------------ | ------------------------ |
| iPhone, iPad, Mac | system sheet | Google's sheet           |
| Android           | browser      | Android's account picker |
| Windows, Linux    | browser      | browser                  |
| Web               | same tab     | same tab                 |

In the browser, Connect first shows a short page naming your server, such as "You are signing in to hinata.example.org". Only **Continue** goes on to Apple or Google. Afterwards you return to the app, signed in.

- If your account has [two-factor authentication](/en/guide-account.html#two-factor-authentication), the app asks for the code here too.
- If you cancel at Apple or Google, nothing happens and the app shows no error.

### The first time

The new account gets the address and the name Apple or Google send. For Google, only an address Google reports as verified counts.

Apple sends the name only with the very first sign-in. Without it, Hinata uses the part of the address before the @. You can change it in your account at any time.

### If you hide your address from Apple

Apple offers to hide your own address. The account then gets a relay address such as `abc123@privaterelay.appleid.com`. Apple forwards mail sent there to your inbox, but only from senders registered with Apple. If your server cannot deliver there, you get notifications in the app and as push, but no email. Under **Account → Email & security** you can enter another address. The change asks for your password or the code from your authenticator app. If your account has neither, the email for setting a password does not arrive either. In that case set up two-factor authentication under **Account → Email & security**, sign out and sign in again with Apple. You then confirm the change with the code.

### If there already is an account with your address

Hinata never connects a sign-in with Apple or Google to an existing account by its email address alone. Your account would then be only as safe as the account at Apple or Google, and your two-factor authentication would be skipped.

Instead, the app asks:

1. "There is already an account with this address. Sign in once with your password to link Google." You choose **Sign in and link** or **Cancel**.
2. You sign in as usual with your username or address and your password. With two-factor authentication, the code follows.
3. Only then does the server link Apple or Google to your account. You get a security notification, and from now on Apple or Google gets you in too.

The offer counts for ten minutes and only once. If you sign in to a different account, nothing is linked. **Sign in without linking** below the note signs you in without linking.

Accounts from your organization's single sign-on (OIDC, SAML, LDAP) cannot be linked. If your account has no password yet, sign in as before and set one under **Account → Email & security**. You can then link Apple or Google there.

## Linking and unlinking in your account

**Account → Email & security** shows Apple and Google with their state, such as "Linked since Dec 3".

- **Link**: the app first asks for your password. If your account has none, it asks for the code from your authenticator app or a recovery code. This only works if two-factor authentication was set up before you signed in; otherwise sign out and in once. Without a password and without two-factor authentication, set a password first. Then Apple or Google opens.
- **Unlink**: you can no longer sign in with that provider afterwards. Unlinking is refused when it is your only way into the account, that is without a password and without the other provider. Set a password first.

On one server, an Apple or Google account always belongs to a single Hinata account. Every link and unlink is recorded in the audit log and sends you a security notification.

## Deleting your account

When you delete your Hinata account, the server also revokes the sign-in with Apple through Connect. Hinata then no longer appears in the list of apps that use your Apple Account. For Google, Hinata stores nothing that would need revoking.

## Which data goes where

- **Apple and Google** learn that you sign in to the Hinata app. They send Hinata an identifier, your address and, the first time, your name.
- **hinata Connect** checks the answer from Apple or Google and passes it to your server. Connect keeps this data only briefly: a sign-in lives there for ten minutes at most.
- **Your server** stores the identifier with the account. It is not the one from Apple or Google itself but one derived for your server only, so two servers cannot match up the same person through it. For a later revocation, the server keeps an encrypted key for Apple accounts that only Connect can read.

More in the [privacy policy](/en/privacy-policy.html).

## Troubleshooting

- **The buttons are missing.** The server does not offer Apple or Google, or the app is a build of your own. On iPhone, iPad and Mac, signing in works only in the app from the App Store; on other platforms your own builds use the browser.
- **"There is already an account with this email address …"**: older app versions do not know linking from the sign-in yet. Update the app, or sign in with your password and link under **Account → Email & security**.
- **"This sign-in is not allowed here."** The way back did not arrive in the browser the sign-in started in. Start it again in the app. If that does not help, your server is not cleared with Connect at the moment; ask your administrators.
- **"The answer came from a different server."** The app switched servers while you were at Apple or Google. Start the sign-in again.
- **The account waits for approval.** Admin approval is on. An administrator approves the account under **Admin → Users**.

## What's next

- [Authentication](/en/authentication.html): passwords, two-factor, sessions
- [Single sign-on](/en/sso.html): your own identity provider
- [hinata Connect](/en/connect-gateway.html): enrolling and verifying the domain
