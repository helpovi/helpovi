# Helpovi operations

## Scope

Use when planning or changing how Helpovi is installed, run, exposed, updated and released on a company's machine: the installer in packages/installer that apps/cli and the desktop app run (onboard, connect, update, the user service), the `helpovi` package, the deploy/ containers (Docker, Coolify), Cloudflare Tunnel or private-network setup, installing or updating Hermes there, the Helpovi-to-Hermes compatibility table, backups, release packaging, the license, commercial licensing and notices, or telemetry defaults. Remote access trust is [security](security.md); the development Hermes is [hermes](hermes.md).

Inputs are the operation (install, update, remote access, backup, release, license, telemetry), the target operating systems, the decision that defines it, and the authority the operation needs. Output is a bounded operational change or a read-only plan with its proof requirements. The installer, the desktop releases and the signed release package exist, and publication on npm is planned: read the [operations architecture](operations/architecture.md) for what exists today. The root contract's lifecycle, publishing and security boundaries apply to every step.

## Procedure

1. Identify the operation and the decision that owns it: installation, updates and release ([ADR-022](../decisions/022-distribution-through-the-installer.md)), remote access ([ADR-013](../decisions/013-remote-access-through-the-apps.md)), data, backups and telemetry ([ADR-005](../decisions/005-self-hosted-installation-per-company.md)), license ([ADR-021](../decisions/021-noncommercial-license.md)). Separate what exists, what a decision settles and what the architecture lists as open or unverified.
2. For the installer (`packages/installer`, run by `apps/cli`), keep these steps: check the operating system; settle the Node the server runs on, Hermes's own first; install Hermes through Hermes's own installer or check its version; install the Helpovi server as a user service (systemd on Linux, launchd on macOS, Task Scheduler on Windows); enable Helpovi's Hermes plugin; leave the model account sign-in to the person; open the browser; set up outside access; show the address as a QR code. Each step is idempotent, resumable and reports what it did; every question has a Turkish and English text in the `installer` catalog group and an option for unattended runs. The person never needs a terminal after the one install command. Test an installer change with `pnpm helpovi:pack` and a run of the built `bin/helpovi.mjs` against a scratch `--home` and a separate Hermes home, never the person's own `~/.hermes`.
3. For remote access, the default is Cloudflare Tunnel set up by the installer with a browser sign-in; the private option is Tailscale; the account-free quick tunnel is only for a first try. A change to remote access on an installation needs the owner's authorization and a review in [security](security.md).
4. For Hermes on a company machine, install and update through Hermes's own path, restart the gateway only after running turns finish (Hermes's update from Settings does; the installer's does not yet), and keep the Hermes range each Helpovi version carries true (`HERMES_MIN_VERSION` and `HERMES_TESTED_VERSION` in `packages/hermes/src/install.ts`, [Hermes versions](operations/architecture.md#hermes-versions)). Never run turns, updates or restarts against a company's Hermes from this repository; development uses the development Hermes ([hermes](hermes.md)).
5. For release, follow [ADR-022](../decisions/022-distribution-through-the-installer.md): the server through the `helpovi` npm package (not published yet), the phone apps through the stores (TestFlight and signed APKs during development), the desktop app as an installer with automatic updates. Every package must ship its dependencies' license texts; no release does yet. Installed servers update themselves from a signed manifest ([signed updates](operations/updates.md)). Sign only a release whose publication is authorized, pass the private key by its path, never make, print, read or copy one, and never add a way to install that skips the signature. Publishing anything, reserving the npm name, or a store submission needs explicit authorization for that action and target.
6. Keep the license consistent ([ADR-021](../decisions/021-noncommercial-license.md)): `LICENSE.md`, the root, `apps/cli` and `apps/desktop` manifests, the README, the About line in Settings and `hermes-plugin/` carry PolyForm-Noncommercial-1.0.0, and the PolyForm text stays byte-identical.
7. Keep telemetry off by default; crash reports only with the person's consent; no new outbound flow of user data without authorization ([ADR-005](../decisions/005-self-hosted-installation-per-company.md)).
8. Report configured, observed and unverified outcomes separately. The installer's acceptance is a one-command install on a clean Linux, macOS and Windows machine with the first Bot working within 15 minutes; a system without that run is a named gap.

## References

- Read [signed updates](operations/updates.md) when the work touches how a release is found, got ready, installed or announced, on the server or in the desktop app.
- Read the [operations architecture](operations/architecture.md) for the current run and build path, the installer, remote access, the compatibility table and release.
- Read [backups](operations/backups.md) when the work touches how an installation is backed up or restored, its recovery key, or who hears that backups fail.
- Read [LICENSE.md](../../../../LICENSE.md) for the license text and [ADR-021](../decisions/021-noncommercial-license.md) for what is free and what needs a commercial license.
- Use [security](security.md) for the trust analysis of remote access and secrets, [hermes](hermes.md) for Hermes compatibility checks, and [desktop](desktop.md) and [mobile](mobile.md) for their packaging.

## Failure handling

- If a step needs the maintainer's accounts (Cloudflare, Apple, Google, Expo, npm, signing certificates), stop at that boundary and name the action needed; an agent never creates or enters them.
- If an operation would touch a real installation or a production Hermes, stop; reproduce it in a disposable environment or report it as unverified.
- If a question the architecture lists as open touches the work, design around it as an explicit open choice; do not present a guess as the installer's behavior.
- If a license, telemetry or retention choice is in no decision or record, report the decision needed instead of choosing one.
- If a deployment, release or package serves a business other than Helpovi, follow AGENTS.md "Commercial use needs a commercial license".

## Completion

The changed operation is observed in its target environment, or its proof requirement is stated with the environment it needs. Authorizations taken or still needed are named. License files, manifests and README agree, and every unbuilt piece the change depends on is named.

## Decisions

- [ADR-021: PolyForm Noncommercial license with commercial licenses](../decisions/021-noncommercial-license.md), Accepted.
- [ADR-022: Distribution through the installer, with the npm name reserved before publication](../decisions/022-distribution-through-the-installer.md), Accepted.
