# Workspace

The pnpm workspace globs are `apps/*`, `packages/*` and `tooling/*` ([pnpm-workspace.yaml](../../pnpm-workspace.yaml)); Turborepo runs the per-package tasks ([turbo.json](../../turbo.json)). `pnpm ctx unit <package>` prints a package's current exports, scripts, dependencies and dependents. The [system map](../../.agents/skills/helpovi/references/architecture/system-map.md) explains how they connect.

## Apps

| Path                               | Package        | Role                                                                                                                                                                                                                                               |
| ---------------------------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [apps/server](../../apps/server)   | `server`       | Hono on Node: better-auth, the oRPC API at `/rpc` with its reference at `/api-reference` (development only), the installed web app's files, one application for each workspace, and the Hermes hub.                                                |
| [apps/web](../../apps/web)         | `web`          | React, TanStack Router file routes, Vite, Tailwind, PWA. Every screen of the product: sign-in and the welcome, Bots and their chats, groups, the company pages, board, routines, files, company apps and Settings.                                 |
| [apps/native](../../apps/native)   | `native`       | Expo and React Native with Uniwind for iOS, iPadOS and Android: the pages of the web app at the same addresses, over the same API and shared queries.                                                                                              |
| [apps/desktop](../../apps/desktop) | `desktop`      | Electron shell around the company's Helpovi web app: address page, tray with what waits, badge, notes, quick chat, `helpovi://` links, its own updates, the installer for the Helpovi on this computer, and a Bot's work on the person's computer. |
| [apps/relay](../../apps/relay)     | `relay`        | The publisher's service that carries encrypted notes to closed iPhones: a Web Push service in front of Apple's, with nothing stored (ADR-018). No installation runs it; [its README](../../apps/relay/README.md) says how it runs.                 |
| [apps/cli](../../apps/cli)         | `@helpovi/cli` | The `helpovi` command: runs the installer (`packages/installer`) in a terminal and the server (`serve`); `pnpm helpovi:pack` builds the `helpovi` package.                                                                                         |

## Packages

| Path                                           | Package               | Role                                                                                                                                                                               |
| ---------------------------------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [packages/api](../../packages/api)             | `@helpovi/api`        | oRPC routers and zod schemas: the one API every client uses, and the tools outside assistants reach it through over MCP.                                                           |
| [packages/auth](../../packages/auth)           | `@helpovi/auth`       | better-auth configuration, the invite-only sign-up rules, the invitation records and the OAuth grants of outside assistants.                                                       |
| [packages/db](../../packages/db)               | `@helpovi/db`         | Drizzle schema and migrations on SQLite through libSQL; `@helpovi/db/testing` gives package tests a fresh database.                                                                |
| [packages/hermes](../../packages/hermes)       | `@helpovi/hermes`     | The server's Hermes connection: loads the installed Hermes's gateway client at runtime; `BotConnection`, `HermesHub`. Server only.                                                 |
| [packages/core](../../packages/core)           | `@helpovi/core`       | Client logic shared by web, native and desktop: the chat reducer and `useBotChat`, the roster, onboarding, palette, notifications, settings and voice logic. No platform imports.  |
| [packages/i18n](../../packages/i18n)           | `@helpovi/i18n`       | i18next setup, the language list and the catalogs.                                                                                                                                 |
| [packages/tokens](../../packages/tokens)       | `@helpovi/tokens`     | Design tokens as `--ng-*` custom properties and TypeScript values, including the Bot hues and the two densities.                                                                   |
| [packages/memory](../../packages/memory)       | `@helpovi/memory`     | Memory on Honcho (ADR-026): its own Honcho client, memory naming, recall in a token budget, memory writes. Server only.                                                            |
| [packages/installer](../../packages/installer) | `@helpovi/installer`  | The installer: machine, Hermes and Node checks, `onboard`, the user service, remote access, update, rollback and removal, behind a `Ui` the command and the desktop app implement. |
| [packages/avatar](../../packages/avatar)       | `@helpovi/avatar`     | The Bot avatars: the look a Bot wears, its still drawing and the engine that animates it.                                                                                          |
| [packages/ui](../../packages/ui)               | `@helpovi/ui`         | Web components on the tokens.                                                                                                                                                      |
| [packages/ui-native](../../packages/ui-native) | `@helpovi/ui-native`  | React Native components on the tokens, and the phone app's fonts.                                                                                                                  |
| [packages/config](../../packages/config)       | `@helpovi/config`     | Shared TypeScript configuration.                                                                                                                                                   |
| [hermes-plugin](../../hermes-plugin)           | none (Python)         | Helpovi's Hermes plugin: routes under `/api/plugins/helpovi/` on the Hermes API host and their tests; `pnpm hermes:plugin`.                                                        |
| [templates](../../templates)                   | none (JSON, Markdown) | The ready-made companies, Bots and views, read by `packages/api` and packaged with the server ([how to write one](../../templates/README.md)).                                     |

## Tooling

| Path                                       | Package             | Role                                                                                                   |
| ------------------------------------------ | ------------------- | ------------------------------------------------------------------------------------------------------ |
| [tooling/scripts](../../tooling/scripts)   | `@helpovi/scripts`  | Claude Code hooks, `heavy-lock`, repository checks, the work engine, evals and the `pnpm run ci` gate. |
| [tooling/validate](../../tooling/validate) | `@helpovi/validate` | The architecture validator behind `pnpm validate`.                                                     |
| [tooling/context](../../tooling/context)   | `@helpovi/context`  | The knowledge index behind `pnpm ctx` and its MCP server.                                              |
| [tooling/e2e](../../tooling/e2e)           | `@helpovi/e2e`      | Browser smoke specs and performance budgets behind `pnpm smoke` and `pnpm perf`.                       |
| [scripts/](../../scripts)                  | none                | The development helpers in `scripts/dev/` and the data of demo companies in `scripts/dev/demo/`.       |
| [turbo/generators](../../turbo/generators) | none                | `pnpm gen` templates for new workspace packages.                                                       |
