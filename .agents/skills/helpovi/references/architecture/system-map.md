# System map

Helpovi separates the engine, the server and the clients. Hermes Agent owns capabilities: Bots, their chats, memory, routines, groups and tools. The Helpovi server owns identity, the one API every client uses, Helpovi's own records and the only connection to Hermes. Clients compose screens over that API and share their logic through `packages/core`.

## Map

```text
Company owner, team members                                       Bots
        |                                                           |
  web and PWA      iPhone, iPad, Android     desktop (Electron)     |
  apps/web         apps/native               apps/desktop           |
        \______________ oRPC over HTTP(S), /rpc ______/             |
                               |                                    |
                               |<-- outside assistants, MCP, /mcp   |
                               |                                    |
            Helpovi server: apps/server (Hono on Node)              |
   better-auth (packages/auth)    oRPC routers (packages/api)       |
   SQLite via Drizzle (packages/db)    Hermes hub (packages/hermes) |
                               |                                    |
               127.0.0.1 only: hermes gateway attach, WebSocket     |
                               v                                    |
            Hermes Agent on the same machine  <---------------------+
   gateway: profiles, sessions, prompts, cron, groups, Kanban
   API host (hermes serve), catalog plugins, helpovi plugin (/api/plugins/helpovi)
                               |
            the company's working folder (HELPOVI_WORKSPACE)
```

This is a logical map. The diagram shows the initial local home. A server hosts one or more workspaces. Each can enroll several homes with independent gateways. Only the server authenticates and routes to them ([ADR-005](../../decisions/005-self-hosted-installation-per-company.md)); a person reaches it only through the apps ([ADR-013](../../decisions/013-remote-access-through-the-apps.md)), and an outside assistant they connected calls it as them ([ADR-034](../../decisions/034-outside-assistants-act-as-the-person-who-agreed.md)). Every client shares `packages/core`, `packages/i18n` and `packages/tokens`; web primitives live in `packages/ui`, native primitives in `packages/ui-native`.

## Domain architecture references

| Reference | Responsibility |
| --- | --- |
| [Runtime composition](runtime-composition.md) | Workspace, package graph, processes, server startup and generated files |
| [Hermes connection](../hermes/architecture.md) | Install discovery, gateway attach and tickets, Bot Chat, events, the development Hermes |
| [API](../api/architecture.md) | oRPC procedures, zod schemas, event streams, the server mount and typed clients |
| [Data](../data/architecture.md) | SQLite through libSQL and Drizzle, better-auth tables, migrations, the company records |
| [Security](../security/architecture.md) | Trust boundaries, sessions, secrets, tickets, Bot authority on the host, remote access |
| [Web interface](../web-ui/architecture.md) | Web composition, routes, tokens, the Bot face, translations, packages/ui and the PWA |
| [Native apps](../mobile/architecture.md) | The Expo app, Uniwind, native transport and session storage, push |
| [Desktop](../desktop/architecture.md) | The Electron shell around the web app |
| [Operations](../operations/architecture.md) | The installer, updates, signed releases and remote access setup; the Hermes versions Helpovi works with; license |

## Owners

| Path | Owner | Notes |
| --- | --- | --- |
| `apps/server` | [api](../api.md), [hermes](../hermes.md) |  |
| `apps/web` | [web-ui](../web-ui.md) |  |
| `apps/native` | [mobile](../mobile.md) |  |
| `apps/desktop` | [desktop](../desktop.md) | Verified on Linux and macOS |
| `apps/relay` | [mobile](../mobile.md), [ADR-018](../../decisions/018-push-through-expo-with-encrypted-payloads.md) | Run by the publisher, not by installations |
| `apps/cli`, `packages/installer` | [operations](../operations.md) | Verified on Linux and macOS |
| `packages/api` | [api](../api.md) |  |
| `packages/auth` | [security](../security.md) |  |
| `packages/db` | [data](../data.md) |  |
| `packages/hermes` | [hermes](../hermes.md) |  |
| `packages/memory` | [hermes](../hermes.md), [ADR-026](../../decisions/026-memory-on-honcho.md) |  |
| `packages/core` | [api](../api.md) for its contract use, [web-ui](../web-ui.md) and [mobile](../mobile.md) for its consumers |  |
| `packages/i18n`, `packages/tokens`, `packages/ui`, `packages/avatar` | [web-ui](../web-ui.md) |  |
| `packages/ui-native` | [mobile](../mobile.md) |  |
| `packages/config` | [architecture](../architecture.md) |  |
| `hermes-plugin/` | [hermes](../hermes.md) | Python |
| `templates/` | [its README](../../../../../templates/README.md), [ADR-027](../../decisions/027-templates-as-files-adapted-by-the-main-bot.md) | Ready-made companies, Bots and views |

The [workspace reference](../../../../../docs/reference/workspace.md) lists each package with its manifest. `helpovi` is not published on npm, so `npx helpovi onboard` does not work yet ([ADR-022](../../decisions/022-distribution-through-the-installer.md)).

## Ownership rules and current behavior

[AGENTS.md](../../../../../AGENTS.md) and the accepted [architecture decisions](../../../../README.md#architecture-decisions) govern changes. Each area's `architecture.md` explains current connections and links implementation sources; the area reference above it owns the construction, diagnosis and verification procedure.

Capabilities come from Hermes first ([ADR-006](../../decisions/006-hermes-first-for-capabilities.md)). A screen that shows a Hermes capability still belongs to Helpovi ([ADR-001](../../decisions/001-helpovi-is-the-only-interface.md)). The `hermes-server-only` validator refuses `@helpovi/hermes` outside the server, `packages/api`, `packages/installer` and `apps/cli`, the `core-platform-free` validator keeps platform imports out of `packages/core`, and the `client-bundle-purity` validator keeps server-only imports out of clients.

## Reading implementation evidence

Each domain architecture reference names the limits that change its explanation. A record may be Accepted while its implementation is partial or missing: the decision catalog owns the status and each record's Implementation section owns the gap. The [verification reference](../../../../../docs/reference/verification.md) names the available checks and what they do not prove.
