# Development Hermes, contract check and Hermes updates

## The development Hermes

[setup-hermes.mjs](../../../../../scripts/dev/setup-hermes.mjs) (`pnpm dev:setup-hermes`) creates `.dev/hermes` and `.dev/workspace` (a link to a folder outside every git repository, so Hermes does not give development Bots this repository as their project), writes a `config.yaml` whose model provider `helpovi-fake` points at `http://127.0.0.1:<FAKE_MODEL_PORT or 5734>/v1`, and creates the profiles `ada` and `bora` with `hermes profile create <bot> --clone --no-alias`. It runs Hermes only with `HERMES_HOME` set to the development home, keeps an existing config and existing profiles, and never writes wrapper scripts to `PATH`.

[fake-model.mjs](../../../../../scripts/dev/fake-model.mjs) (`pnpm dev:fake-model`) is an OpenAI-compatible server: `GET .../models` and `POST .../chat/completions`, streamed or not, answering `Fake reply: <last user text>`. It never calls a real model. It is a long-running process: starting it on the maintainer's port 5734 is service lifecycle and needs a request; `pnpm smoke` starts its own.

The development gateway is started on demand by `attach --start` under the development home and exits when idle. The [development Hermes reference](../../../../../docs/reference/development-hermes.md) lists the setup steps.

The Hermes installation itself (the `hermes` executable and `~/.hermes/hermes-agent`) is shared with any other Hermes home on the machine, including one that runs a real company. Only `HERMES_HOME` separates them, which is why every command below sets it: the root `hermes:contract` script sets it to `.dev/hermes`, and [the contract script](../../../../../packages/hermes/scripts/contract.ts) exits with status 2 for any other home.

For the two-home fixture follow [ADR-009](../../decisions/009-development-against-the-development-hermes.md). Keep the original contract restricted to its primary home and never pass it a second company's data. Create the other root with `pnpm dev:setup-hermes --second`. Run `pnpm hermes:contract:multi` to compare discovery, local API and CLI, plugin, workspace and Bot Chat on both. The [binding contract](../../../../../packages/api/scripts/binding-contract.ts) then reopens both gateways and a disposable company database. Both same-named Bots must keep their IDs and Bot Chats, and the wrong home must be refused.

## Contract check

```sh
pnpm hermes:contract [profile]
```

It needs the fake model running and takes the `smoke` lock. The profile defaults to `ada`. The script prints one line per part and stops at the first failure with `contract: FAIL`. It checks, against the running Hermes:

- **Version.** The installed version is `HERMES_TESTED_VERSION`, the release commit and script hashes are `HERMES_TESTED_INSTALL`'s, Hermes serves every call `HERMES_CALLS` lists, and Hermes's own readers of commands, references and a sender's rights agree with Helpovi's ([readers.ts](../../../../../packages/hermes/scripts/readers.ts)).
- **Turns.** A reply completes; a running turn takes a steer, a queued message and its cancel, a redirect and an interrupt; `prompt.replace_queued` still refuses a person's message with `unsupported_control`; a background request answers; a loop is set, paused, resumed and stopped; `display.busy_input_mode` reads back.
- **Chats.** The same stored Bot Chat after a reconnect, one Bot Chat and one private chat for two clients that open at once, topics (own id, titles, archive, delete, branch, fresh start, folder), the history, search, exports and file snapshots.
- **Bots.** A profile is made, renamed and deleted, its approval mode and learning switches read back, a teammate's question is answered, a shared skill is written, changed and undone, and a group keeps a file and changes members.
- **API host and plugin.** Audio and voice sockets, logs, setup summary, terminal backends, messaging rules, settings, plugins and their catalog, the everyday apps, Helpovi's plugin health, capabilities and `reload-plugins`, and an app's server part.
- **Work.** Kanban cards, the working folder as the Files screen uses it, costs (which need the fake model's price), a budget stop, a routine's cancel and its result in the Bot Chat.

Not covered: whether a steer reaches the model (the composer smoke spec's `work` scenario proves it), the API layer and its event filtering, server requests, gateway restarts and the reconnects after them, a Bot's screen, the vault, and the chat methods `image.attach_bytes`, `session.info`, `commands.catalog`, `config.get` and `config.set` for `yolo`, `approval.respond`, `clarify.respond`, `subagent.interrupt`, `subagent.list` and `message.react`. The chat smoke specs (`tooling/e2e/specs/smoke/chat*.spec.ts`) exercise those chat methods through the fake model's scenarios, with a server of their own.

## Hermes update procedure

Updating the Hermes installation is the maintainer's action on the machine, because the installation serves every Hermes home there. After an update:

1. Read the installed version's docs for changes to the methods, events and Bot Mode rules Helpovi relies on: the served-method table in [gateway methods and events](gateway-methods.md), the attach section of `developer-guide/gateway-internals.md`, `user-guide/bot-mode.md`.
2. A development gateway started before the update keeps the old code until it exits; it exits when idle. Never restart a gateway that serves another home.
3. Run the contract check above, then `pnpm --filter @helpovi/hermes check-types` and the consumers' checks (`@helpovi/api`, `server`).
4. Review the settings rules. `hermesSettings.set` changes every setting Hermes's config schema lists except the ones `SETTING_RULES` in `packages/api/src/company/setting-actions.ts` guards or gives to another action, so a setting the new Hermes adds is open to an owner's own session until a rule covers it. It is closed to every Bot until `BOT_SETTINGS` in the same file lists it. Compare the new version's `GET /api/config/schema` with the previous one and look for three kinds of new setting. Guard one that changes Hermes's approval rules, which Hermes asks a person about before its own agent changes them (its `hermes config set` approval-policy pattern in `approval/detection/`), or that lets the Bot's commands out of the container they run in, or that the Helpovi server runs on (the API host), or that spends model requests on something no Helpovi screen shows (`display.prompt_suggestions`, which the company start and a Bot's `join` step keep off, with `cron.proactive`). Give one an action already owns to that action. Leave every other setting open to an owner. Add one to `BOT_SETTINGS` only when no value of it runs a program, names an address or a path, lets anyone in or loosens what holds a Bot. Then set `HERMES_TESTED_VERSION` in `packages/hermes/src/install.ts` to the new version, and in the same change `HERMES_TESTED_INSTALL` beside it to the commit of that release's tag (`git -C ~/.hermes/hermes-agent rev-parse v<version>^{commit}`, a commit on Hermes's `main`) and the SHA-256 of `scripts/install.sh` and `scripts/install.ps1` at that commit (`git show <commit>:scripts/<file> | shasum -a 256`), after reading what changed in both scripts: a computer without Hermes runs them. Raise the image tags under `deploy/` with it. The contract check fails on any other version, commit or hash until then, and it fails when Hermes no longer serves a call listed in `HERMES_CALLS` (`packages/hermes/src/compatibility.ts`). Raise `HERMES_MIN_VERSION` beside it only when Helpovi needs something an older Hermes lacks.
5. If something breaks, fix it at its owner in `packages/hermes`, or open a fix task with the failing step and version.
6. Record the Hermes version that passed in the commit message. Installations see the new version as an ordinary update only once a Helpovi release carries the raised `HERMES_TESTED_VERSION`; [operations](../operations/architecture.md) describes what they see until then.

On a company's installation, updating Hermes and restarting its gateway without cutting turns (`drain`) is installer work and is never run from this repository.
