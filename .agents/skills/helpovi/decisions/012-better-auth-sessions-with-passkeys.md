# ADR-012: better-auth sessions with passkey sign-in

> Status: Accepted
> Date: 2026-11-28
> Basis: The server stack signs people in with better-auth, and one sign-in guards the whole company.
> Evidence: Source review

## Context

People reach Helpovi from phones, browsers and a desktop app, often over the internet through the company's tunnel. The session is the only gate in front of every Bot: there is no re-verification step by design ([ADR-004](004-minimum-verification-with-audit-and-undo.md)), so the sign-in method, device control and phone lock carry the safety.

## Decision

- Identity and sessions are owned by better-auth in `packages/auth`, stored in Helpovi's SQLite through its Drizzle adapter, and checked by the server on every request.
- Passkeys are the sign-in method: WebAuthn in a browser on every platform. A password is only a fallback.
- A person may add an authenticator app to their password: a password sign-in then also asks for the app's code or a backup code. It is optional, and a passkey never asks for it, because it already proves a device the person holds.
- The desktop and phone apps sign in through the person's own browser with the device code flow, and get a session of their own. The phone opens the system's browser sheet for it. The app holds no passkey itself, because iOS accepts one only for a domain listed in the signed app and one build cannot list every company's domain.
- Sessions are listed per device; a person can close one device. A closed device's next contact clears its local chat list.
- On the phone, the app opens with Face ID or a fingerprint. This is the phone's own lock, not an approval step. The session key lives in the Keychain or the Android Keystore.
- A phone pairs by QR code from a device that is signed in.
- Accounts: a workspace's first account is an owner, and every later account comes through an invitation ([ADR-023](023-invite-only-accounts-with-a-first-superadmin.md)). An account is an owner or a member; what a member may do beyond that is given person by person ([ADR-029](029-access-to-each-bot-per-person.md)).
- A person's data is reachable only with a session, or with the grant of an outside assistant that person connected ([ADR-034](034-outside-assistants-act-as-the-person-who-agreed.md)). The [security architecture](../references/security/architecture.md) lists every path that answers without a session. Sign-in and pairing are rate limited; an audit record of pairing or of a refused sign-in is not built.

## Alternatives and consequences

| Option                               | Benefit                                                                                            | Cost or reason not selected                                     |
| ------------------------------------ | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| better-auth with passkeys (selected) | Phishing-resistant sign-in; sessions in the company's own database; plugins for Expo and passkeys. | The phone app signs in through a browser sheet.                 |
| System passkeys inside the phone app | No browser sheet.                                                                                  | The signed app must list each company's domain; it cannot.      |
| Passwords only                       | Simplest.                                                                                          | Weak for a single gate in front of every Bot.                   |
| An outside identity provider         | Mature features.                                                                                   | Company identity leaves the machine; another account to manage. |

## Implementation and evidence

[packages/auth](../../../../packages/auth/src/index.ts) configures better-auth with passkeys ([passkeys.ts](../../../../packages/auth/src/passkeys.ts)), email and password as the fallback, the authenticator app's codes ([two-factor.ts](../../../../packages/auth/src/two-factor.ts)), the Expo plugin and secure cookies. [schema/auth.ts](../../../../packages/db/src/schema/auth.ts) holds the generated tables, the [server](../../../../apps/server/src/application.ts) mounts `/api/auth/*`, and [createContext](../../../../apps/server/src/context.ts) reads the session per request. The [security architecture](../references/security/architecture.md) describes each mechanism.

- **Web.** It uses better-auth's React client. A person creates an account with a passkey (the first account or through an invitation) and signs in with one. better-auth registers a passkey before the account exists through a ticket the server issues. Settings > Sign-in and security lists passkeys, the password, the authenticator app and signed-in devices, and closes one device or all others; a closed device's next request is refused and its notifications stop.
- **One domain for each passkey.** The relying party is the trusted address the person opened Helpovi at, so each address in `BETTER_AUTH_URL`, `CORS_ORIGIN` and `TRUSTED_ORIGINS` keeps its own passkeys. An installation reached by IP address uses the password there.
- **Desktop.** It signs in through the person's browser with better-auth's device-code flow, so a passkey is its main way in too and the password the fallback.
- **Phone.** It asks the same endpoints itself, because it keeps a session for each workspace. It signs in through the phone's browser, with a password or with a pairing code from a signed-in device, and has an app lock with Face ID, a fingerprint or the phone's passcode. iOS and macOS system passkeys need the domain listed in the signed app's associated-domains entitlement and served in an `apple-app-site-association` file, which a single app build cannot list for every company's own domain.
- **Rate limits.** better-auth's production default covers sign-in. The codes of the desktop and phone apps and the registration of outside assistants have limits of their own.

## Verification

Sign-in with a passkey, through the browser on the phone, reaches the Bot roster on web, iOS and Android; a request without a session is refused; closing a device refuses its next request; a sign-up without an invitation after the first account is refused ([ADR-023](023-invite-only-accounts-with-a-first-superadmin.md)). Each is proven through the real client, with device evidence for the native parts.

## Revisit conditions

Revisit if iOS and Android let an app use passkeys for domains it does not list at build time, which would remove the browser sheet but not change the session owner.
