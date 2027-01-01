# ADR-013: No terminal; remote access only through the apps

> Status: Accepted
> Date: 2026-12-20
> Basis: People reach their company remotely only through the apps, a routine can start from a webhook, and no person gets a terminal.
> Evidence: Source review; local runtime against the development Hermes for routine webhooks (`pnpm smoke routines`)

## Context

Owners are often not technical and reach their company from a phone on mobile data. A shell or SSH access would hand a person the whole machine and bypass Helpovi's records, while opening an inbound port on a home or office network is hard to do safely. Bots already run work on the server.

## Decision

- The product never exposes a shell, SSH or terminal to a person. Work on the server is asked of a Bot in chat; the Bot does it and writes the result to the chat.
- People reach Helpovi only through the phone, desktop and web apps. An outside assistant a person connected is a program that acts for them at `/mcp`, over the same address ([ADR-034](034-outside-assistants-act-as-the-person-who-agreed.md)).
- Enrolling a host never exposes a gateway, plugin listener, or shell. Only the authenticated company channel carries host operations. Bind each callback to the original company, installation, Bot, request, and authorized person where applicable. Resolve a webhook's Bot ID before forwarding the unmodified signed request to the owning home. Refuse mismatched or revoked targets.
- The installation sets up its own outside connection:
  - **Same network:** the app connects to the server directly at its address on the local network, which the pairing code gave it.
  - **From outside, default: Cloudflare Tunnel.** The server opens the connection outward and opens no inbound port; the company gets a fixed address on its own domain. The installer sets it up; the person only signs in to Cloudflare in the browser and picks the domain.
  - **Private network option:** the server is never on the internet; phones and desktops connect while Tailscale is on (companies use a paid plan).
  - **Trial:** Cloudflare's account-free temporary tunnel only for a first try; its address changes on every start.
- The pairing QR carries both the local and the outside address; the app uses the local one on the same network and the outside one elsewhere.
- The phone app uses plain HTTP only to a private or loopback address, where a company's server has no certificate. Every other address needs HTTPS, and the app refuses one without it before it sends anything.
- Without a session, only the paths the [security architecture](../references/security/architecture.md) lists under "What answers without a session" are reachable: sign-in and pairing, what tells a client or an assistant where to sign in, the version, the apps' own published code, and the few addresses that carry a key or a signature of their own, such as a routine's webhook.
- A routine's webhook is Hermes's: the server passes a call on `/hooks/<bot>/<route>` to Hermes's webhook listener, which Helpovi binds to loopback (127.0.0.1:5835 on an installation, 5735 in development) unless the company set its own host and port. Hermes starts the routine only for a call signed with the webhook's secret (32 random bytes, or the secret the calling service made), answers an unsigned call as it answers an unknown route, allows 30 calls a minute per route and drops repeats. An owner may name conditions a call has to meet, which are Hermes's route filters, and the most runs an hour, which the server counts. The server lists the newest 50 calls with their outcome and never what they said. A routine has no webhook until an owner sets one up; it can be turned off, and a secret made by Helpovi is shown once.
- Changing remote access on an installation needs the owner's explicit authorization, given on the server's own computer: in Settings there, opened at the computer's own (loopback) address, in the desktop app's menu for the Helpovi on its own computer, or with `helpovi connect`. The server refuses the change from any other device, whoever is signed in, because a change can cut off the connection it was asked over and nobody away from the computer could put it back. Every other device shows the way of access read only and says why.

## Alternatives and consequences

| Option                                  | Benefit                                                                                   | Cost or reason not selected                                                                          |
| --------------------------------------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Apps plus Cloudflare Tunnel (selected)  | No inbound port; free and allowed for commercial use; WebSocket support; a fixed address. | Depends on an outside service not under Helpovi's control.                                           |
| Port forwarding with TLS                | No outside service.                                                                       | Router setup and an exposed port on every company network.                                           |
| A Helpovi-run relay                     | Full control.                                                                             | Helpovi would operate infrastructure and see traffic.                                                |
| A terminal or SSH for advanced users    | Flexible.                                                                                 | Bypasses records and undo; contradicts the product's purpose.                                        |
| Hermes's webhook listener on the tunnel | No forwarding code.                                                                       | A second inbound path beside the server; Hermes binds every interface on 8644 unless told otherwise. |

## Implementation and evidence

- **Outside paths.** The installer sets up every one (Cloudflare Tunnel with a browser sign-in or a dashboard token, Tailscale, an own reverse proxy, the local network), and the owner changes it later in Settings, Remote access on the server's own computer, without a terminal ([operations architecture](../references/operations/architecture.md#remote-access)). The server listens on loopback unless the local network or a proxy on another machine is chosen (`HOST`). No app offers a terminal.
- **Addresses on the phone.** The pairing code and `/phone/addresses` name the addresses a phone can reach. The phone asks both; an answer from outside waits 600 ms for the home address, which is used only after the server there proved that it knows the phone's sign-in ([address.ts](../../../../apps/native/lib/address.ts), [phone.ts](../../../../packages/auth/src/phone.ts)). It does not search the network for a server.
- **Before the owner exists.** Never expose a server without an owner code before its first account exists, because whoever reaches it first becomes the owner; an installed server always has a code ([ADR-023](023-invite-only-accounts-with-a-first-superadmin.md)). Sign-in has better-auth's default rate limit, counted per visitor address.
- **Routine webhooks.** [hook-route.ts](../../../../packages/api/src/routines/hook-route.ts) forwards the call to one local listener with a 1 MB body limit, and [routine-hooks.ts](../../../../packages/hermes/src/routine-hooks.ts) pins the listener, writes the subscription with `hermes webhook subscribe --route-profile <bot> --cron-job <routine>` and toggles it through Hermes's HTTP API.
- **Not proven.** No record shows Cloudflare's current terms being checked, or a person who is not technical finishing the browser sign-in setup.

## Verification

Send two same-named hooks through different bindings. Only the correctly signed call may start its intended job. Replaying a callback after revocation must fail.

After installation, a phone on mobile data connects through the outside address and the person used no terminal. From outside, every path the security architecture does not list refuses without a session, and the server's port does not answer directly. A routine's webhook answers an unsigned call with 404 and a signed call to an off webhook with 403 (`pnpm smoke routines`).

## Revisit conditions

Revisit if Cloudflare's terms for the free tunnel change, or if the browser sign-in setup proves unworkable for owners who are not technical.
