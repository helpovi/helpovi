# ADR-031: Bots work only on the workspace's computers

> Status: Accepted
> Date: 2026-12-30
> Basis: A Bot works for several people, in routines and on cards as much as in a chat, so the computers it works on are the ones the workspace runs. A workspace must also be able to forbid every computer but one ([ADR-004](004-minimum-verification-with-audit-and-undo.md), [ADR-007](007-server-only-connection-through-the-installed-gateway-client.md), [ADR-029](029-access-to-each-bot-per-person.md)).
> Evidence: Source review of Hermes 1.1.1 and the working tree. `work-place.test.ts`, `test_work_place.py` and `connection.test.ts` pass. The smoke spec `work-place.spec.ts` has not run with the rule in two values. "Implementation and evidence" names the tests and what nobody has observed

## Context

Hermes can run a Bot's `terminal`, `read_file`, `write_file`, `patch`, `search_files` and `computer_use` calls on the computer of a connected client (`device="user"`), once that client declares one (`client.capabilities`). Its own desktop app serves one person per connection. Helpovi's server is one client for many people, and most of a Bot's turns have no person at a computer: routines, cards, helpers, a message from a phone.

Some workspaces need less than every computer. Services can link accounts by network address, device or browser, and one command, download or page opened from a second computer can do harm that no undo repairs. Most workspaces do not need this, so it is a choice.

Included: which computers a Bot works on, what it may do there, why a person's own device is none of them, and the workspace rule that keeps Bots on one computer. Excluded: the browser a person opens for themselves ([ADR-032](032-the-browser-runs-where-the-person-chose.md)) and the screen a person takes over on a Bot's computer ([ADR-004](004-minimum-verification-with-audit-and-undo.md)).

Facts below are marked **[source]** (read in code), **[observed]** (run) or **[inferred]**. Hermes paths are relative to its checkout.

## Decision

### The computers Bots work on

Bots work on the workspace's computers: the computer of the primary Hermes installation, each paired machine with a Hermes of its own ([ADR-005](005-self-hosted-installation-per-company.md)), the places an owner chose for a Bot's commands and the SSH machines saved for Bots. Hermes and Helpovi are installed on them, an owner added each one, and every turn of a Bot finds them, whoever or whatever started it.

There a Bot has full use: the terminal, files, programs, the browser and the screen. Helpovi's default approval mode is `off`, so Hermes lets through everything but its own refusals, which stay as Hermes ships them: its list of catastrophic commands and a sudo password piped into a command (`approval/gate.py`) **[source]**. A Bot's screen tools get the Bot's own screen, which the plugin's `own_screen` hook starts whatever `bot_desktop.auto_start` says, and when that screen cannot start the call works on the machine's desktop ([computer.py](../../../../hermes-plugin/computer.py)). What a company forbids its Bots is a rule of its operating policy ([ADR-024](024-company-layer-on-hermes.md)), not a limit of the computer.

### A person's own device

A person's phone, browser and desktop app send messages and show results. Nothing runs there for a Bot.

- **No device is declared.** Helpovi never calls `client.capabilities`, so Hermes offers no chat a person's computer and no tool mentions one. The shared connection answers every server request it does not serve with `-32601`, `device.*` included (`onRequest` in [connection.ts](../../../../packages/hermes/src/connection.ts)) **[source]**.
- **The plugin refuses the call.** `work_place.py` refuses a built-in tool call that names `device="user"` in `pre_tool_call`, whatever the rule below says, with one text that tells the Bot to do it on its own computer. Nothing turns this off.
- **The desktop app has no executor.** Its main process runs the installer for the Helpovi on its own computer and nothing a workspace sends. No procedure takes a computer or a mark of one, and a page gets no channel for it.

Why it is left out:

- Hermes routes a device request by profile, session and device, and names no person, turn or message (`gateway/user_device_bridge.py`) **[source]**. One server for many people would need a gateway connection for each conversation with a computer, a mark on each message, a yes for each Bot on each computer and a check of every request on the server and again on the computer, on three operating systems.
- A person's computer is there only while that person sits at it with the app open. A routine, a card, a helper that outlives its turn and a message from a phone find none, so work that began there stops in the middle.
- A command on a person's computer runs as that person, with their files and sign-ins, and no undo restores them. Safety there needs a question before a Bot's first command, where [ADR-004](004-minimum-verification-with-audit-and-undo.md) relies on a record and an undo.
- A person who wants Bots on the machine they sit at installs Helpovi there, which the desktop app does without a terminal, or an owner pairs it. It is then a computer of the workspace, with a Hermes that every turn reaches.

### Where Bots may work

The rule has a row of its own, `work_place`, owned by [work-place.ts](../../../../packages/api/src/company/work-place.ts), and a value in words, so a further value needs no rewrite. It is no field of the operating policy: `company.setPolicy`, templates and plans therefore cannot carry it.

| Value                 | On screen                          | Meaning                                                           |
| --------------------- | ---------------------------------- | ----------------------------------------------------------------- |
| `workspace` (default) | On every computer of the workspace | No rule, no row and no file. Every computer named above.          |
| `one`                 | Only on their own computer         | Only the computer of the workspace's primary Hermes installation. |

- **Who changes it.** Only an owner, signed in, on their own device. `company.setWorkPlace` is a procedure of its own, guarded by `onOwnDevice("/company/policy")`, so a Bot can neither call it nor ask a person to allow the call ([own-device.ts](../../../../packages/api/src/access/own-device.ts)). `company.undo` refuses a Bot for it as well.
- **What Bots read.** The plugin tells each chat once that the rule stands, and once that it was lifted, from the same file its check reads (`tell` in `work_place.py`). The operating policy's prompt section stays as it is, so the note and the check cannot disagree.
- **Place on screen.** The choice of two is in the Safety group of the operating policy page (`/company/policy`) and saves by itself, `one` only after the preview. Settings, Server and each Bot's Computer page state the rule in force and link to it.
- **The record.** The change log holds who changed it, both values and what the owner was shown. Undoing a change that turned the rule on turns it off. Turning it on always goes through the preview, so a change that turned it off has no undo.

### Turning the rule on

`company.workPlaceEffect` reads what the rule will stop, and a sheet shows it before the owner turns it on. The answer carries a digest, which `company.setWorkPlace` requires. If the list changed meanwhile, the change is refused and the sheet shows the new list. It names:

- Bots whose commands run in a refused place, with the place;
- Bots on paired machines, with their active routines and open cards, or that the machine did not answer;
- Bots whose browser is a cloud service or an outside browser;
- SSH machines saved for Bots;
- Bots without Helpovi's plugin, whose commands and browser the rule cannot stop;
- Bots whose place or browser could not be checked;
- a proxy, which is shown and never blocked.

The rule reaches Hermes before the database records it: the server writes the file, then the row and the change log entry, and puts the earlier file back when the record fails. A Hermes that cannot take the file leaves the rule as it was. Ending the rule records it first; while Hermes cannot take that, its Bots go on refusing, and the page says so. The server writes its own part of the file again whenever it takes the plugin's channel.

Several installations can use one Hermes, each with its own database. The file is `{"value": ..., "by": {...}}`: `by` holds each installation that has the rule on, under the ID its database gave the primary Hermes (`hermes_installation.id`), and `value` is `one` while there is one, which the plugin obeys. A server adds or takes out only itself, so neither its start nor its owner's switch ends another installation's rule. A file that names nobody or cannot be read counts as somebody else's rule and stays. While such a rule holds, the policy page, Settings, Server and each Bot's Computer page say so, also when the workspace's own switch is off, and an owner can remove it on the policy page. The change log records that, and an installation still in use there sets its rule again when it next takes the channel.

The switch never reads as kept while Hermes does not have the rule. `company.workPlace` compares the database with the file in both directions, and the same pages warn when the rule is on here and missing there, when it is off here and still there, or when Hermes cannot be read. The server that holds the channel also compares them at its regular check of the channel, a few seconds apart, and puts its own part right (`keepWorkPlace`); no read writes. That covers a lost file and one changed by hand.

Putting the rule back does not undo what another installation's owner just removed. Only the server that holds the channel can remove or put back a rule, so while the remover's server holds it the removal stands. Once this server takes the channel it runs these Bots, and its own owners' rule applies; the remover's page said so before the removal. The alternative, a mark in the file that keeps the rule off, would let an owner of one workspace end a strict rule of another for good. Until then the page here says that the rule is on but not held, and what to do: stop the other Helpovi, or turn the rule on there.

Nothing is moved: a Bot whose commands ran in a sandbox is stopped with the reason and is not placed on the server, where it would reach the server's files. Its owner moves it on its Computer page. Turning the rule off starts nothing by itself.

### What "one computer" covers

The computer is the one of the primary installation. A module of Helpovi's Hermes plugin, [work_place.py](../../../../hermes-plugin/work_place.py), checks each tool call in `pre_tool_call`, which Hermes runs before it chooses a device (`tools/calls.py`) **[source]**. It reads `helpovi/work-place.json`, which the server writes. Hermes runs the check only for a profile that has the plugin on. No file, or `workspace` in it, means no rule. A file that cannot be read, or a place that cannot be determined, means refused.

| Way out                                                               | Exists today **[source]**                                                                               | With `one`                                                                                                                                         |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| SSH, Modal, Daytona, Vercel or a plugin's place for commands          | `computer.setCommandPlace`; a Bot may only move into a container                                        | Not selectable; the plugin refuses command and file tools when the resolved place is not `local` or `docker`                                       |
| A container                                                           | Same procedure                                                                                          | Allowed when its daemon answers on a local socket; a daemon over `ssh://` or `tcp://` is refused, and so is Podman's virtual machine outside Linux |
| Saved SSH machines (`device="<id>"`, `tools/user_device/machines.py`) | Nothing in Helpovi stops them                                                                           | Refused by the plugin for every value but `agent`                                                                                                  |
| Cloud browser (`browser/session_cloud.py`)                            | Hermes picks one by itself when it finds a key, and with a Browser Use key even when no provider is set | Refused at the call when a provider or such a key resolves                                                                                         |
| An outside browser (`browser.cdp_url`)                                | A Bot cannot set it through Helpovi                                                                     | Refused, a loopback address too, since it may be a tunnel                                                                                          |
| Paired machines, and work handed to one                               | The owner can disconnect; plugin and server check the company's authority on every turn and tool call   | The server gives them no authority. Their Bots take no turn, card, routine or message, and no new machine is paired                                |
| Agents outside the workspace (`a2a_*`, peer gateways)                 | Messages to a peer are refused (ADR-029)                                                                | `a2a_*` refused as well                                                                                                                            |
| `web_extract`                                                         | Every extract provider is a service or server of its own                                                | Refused; the Bot opens the page in its own browser                                                                                                 |
| `web_search`, `x_search` and a model's own search                     | No block                                                                                                | Allowed. **Not covered:** the service may open pages from its servers                                                                              |
| Connections (MCP) and messaging services                              | On or off per Bot                                                                                       | Allowed. **Not covered:** the service acts from its own servers                                                                                    |
| An outbound proxy or VPN                                              | `*_PROXY` reaches Hermes from the server's environment                                                  | Shown when set, never blocked: it can be the network the workspace needs. **Not covered:** which address a service sees                            |
| A command that itself opens SSH, a proxy or a remote browser          | No block                                                                                                | **Not covered:** a command can do whatever its user can                                                                                            |

A paired machine counts as another computer even if it is the same one, because a forwarded connection looks local. A paired home without a valid authority already stops itself, also while it cannot reach the server (`hermes-plugin/authority.py`). A command already running there is stopped only while the machine is connected.

`process_manage` may still list and end what an earlier command left running in a refused place.

With the rule off, two of these ways out stay open by Hermes's own design and Helpovi does not change them: a key alone turns the cloud browser on, and every Bot can use a saved SSH machine.

The plugin check is a guard, not a sandbox. A Bot that runs commands as the server's user can edit the file or Hermes's settings.

The page therefore promises this and no more: "Helpovi gives Bots no other computer, no remote sandbox and no cloud browser. Search services, connected services and a proxy use their own addresses, and a command can still connect elsewhere." Beside a container it says: "Uses this computer's internet address, but has its own browser and looks like another device." A Bot's browser on the server also has its own profile, not the person's.

### Out of scope

- A person's local files and programs. A person uploads a file, or installs Helpovi on that computer.
- A picture the person takes with "Show the screen", sees and sends in a message is an attachment and gives a Bot no access.
- A real boundary under `one`. The plugin's check is a guard, and a command can open its own connection.

## Threats

| Attacker                                    | Path and effect                                           | What stops it                                                                            | What remains                                                           |
| ------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Text the Bot reads (prompt injection)       | The Bot runs a harmful command on a workspace computer    | Hermes's own refusals, the company's "never" rules, the change log                       | **High.** A Bot can do what the server's user can; approvals are off   |
| Text the Bot reads                          | The Bot calls a tool with `device="user"`                 | No device is declared, the plugin refuses the call, the shared connection refuses it too | None known                                                             |
| A compromised server                        | Sends commands to a person's desktop app                  | The app has no executor and no channel that takes one                                    | It serves the pages the app shows, as it does for a browser            |
| The web page, a company app or a Bot's page | Tries to run something on the computer of the desktop app | The preload exposes nothing that runs a command; frames get no preload                   | What a page can do in any browser                                      |
| A Bot under `one`                           | Gets work done elsewhere                                  | Server and plugin refuse                                                                 | A command can open its own connection; the plugin's file can be edited |
| The model provider                          | Learns about the workspace's computer                     | Nothing                                                                                  | It receives commands and output, as for any step                       |

## Alternatives and consequences

| Option                                                            | Benefit                                                                     | Cost or reason not selected                                                                                                            |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Only the workspace's computers, with full use there (selected)    | Every turn finds the same computers; no question before a command; one gate | A person's local files and programs are out of reach until they upload them or install Helpovi there                                   |
| A person's computer through the desktop app, allowed once per Bot | Reaches local files and programs                                            | A connection per conversation, a mark per message, checks on both ends, an executor on three systems; only in turns that person starts |
| A Bot profile per person                                          | Hermes's own device rule would be enough                                    | Splits one Bot's memory, chats and settings ([ADR-008](008-a-bot-is-a-profile-with-one-bot-chat.md))                                   |
| Limits on what a Bot may do on the workspace's computers          | Less harm from a wrong command                                              | Bots stop in the middle of work and ask; the company's "never" rules already name what it forbids                                      |
| Two separate switches in place of `work_place`                    | Smaller names                                                               | Allows combinations that contradict each other                                                                                         |

No user data flows from a person's device to the server beyond what the person sends in a message, and remote access reaches only the workspace's computers.

## Implementation and evidence

| Part                               | Owned paths                                                                                                                                                                                                                                              | Tests and proof                                                                                                                                                                                                                                                        |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The rule, on or off                | `packages/api/src/company/work-place.ts`, `work-place-change.ts`, `schemas/work-place.ts`, `routers/company.ts`, `routers/computer.ts`, `packages/db/src/schema/company.ts`, `packages/core/src/queries/work-place.ts`, the policy page, `packages/i18n` | `work-place.test.ts`: a Bot cannot change or undo the rule, a stale digest is refused, a paired machine, a new pairing and another place are refused, a second server on the same Hermes ends no rule but its own, and a removed or lost rule is reported and put back |
| The gate in Hermes                 | `hermes-plugin/work_place.py`, `dashboard/work_place_routes.py`                                                                                                                                                                                          | `test_work_place.py`: `device="user"` is refused under every rule, without one and with a file that cannot be read; without the rule every other place passes, a helper's background command too; each row of "What one computer covers" that says refused             |
| No device on the connection        | `packages/hermes/src/connection.ts`                                                                                                                                                                                                                      | `connection.test.ts`: a request to act on a person's device is refused, and nobody is asked                                                                                                                                                                            |
| The Bot's own screen               | `hermes-plugin/computer.py`                                                                                                                                                                                                                              | `test_computer.py`                                                                                                                                                                                                                                                     |
| The rule on the development Hermes | `tooling/e2e/specs/smoke/work-place.spec.ts`                                                                                                                                                                                                             | A cloud browser key, an SSH machine and an SSH place are each refused under `one`, and a call for `device="user"` without the rule                                                                                                                                     |

Not verified: the smoke spec with the rule in two values, Podman's own answer on where its containers run, and a call for `device="user"` through a real model, which Hermes offers no chat while no device is declared **[inferred]**.

## Verification

Success: with the rule off, a Bot's command runs on its own computer, in another place for commands and on a saved machine, and a call that names `device="user"` returns the plugin's refusal. With `one`, each refused row of the table returns its reason and the Bot's own computer still works. Failure cases: a stale digest, a Bot that calls `company.setWorkPlace`, a rule file that cannot be read, and a second installation's rule on the same Hermes. The smoke spec needs the development Hermes; unit tests alone do not close it.

`pnpm skills:check` validates this record. `pnpm --filter @helpovi/api test`, `pnpm --filter @helpovi/hermes test`, `pnpm hermes:plugin` and the named smoke run cover the parts.

## Revisit conditions

- Hermes names the person or the turn in `device.*`, or gives a device an owner that ends with the turn.
- Work that only a person's own computer can do becomes common enough that installing Helpovi there does not answer it.
- Hermes changes its own refusals or its default approval mode.
- A workspace needs a real boundary under `one`; that means an operating-system sandbox or network rules, not another tool check.
