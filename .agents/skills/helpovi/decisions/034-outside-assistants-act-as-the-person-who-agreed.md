# ADR-034: Outside assistants act through MCP as the person who agreed

> Status: Accepted
> Date: 2026-12-30
> Basis: A person who works in an AI assistant outside Helpovi should be able to run their workspace from it: hand work to Bots, follow it and post what matters back. Every client uses one API ([ADR-010](010-one-orpc-api-for-every-client.md)), each person's reach is decided per Bot ([ADR-029](029-access-to-each-bot-per-person.md)), and sign-in belongs to better-auth ([ADR-012](012-better-auth-sessions-with-passkeys.md)).
> Evidence: Source review of better-auth 1.7.22 with its `@better-auth/mcp`, `@better-auth/oauth-provider` and `@better-auth/cimd` packages and of `@modelcontextprotocol/server` 2.6.0, and a test that drives the real server with the official MCP client over HTTP. No run against a hosted assistant has been observed

## Context

Assistants such as ChatGPT, Claude, Cursor and Codex connect to a remote service through the Model Context Protocol (MCP). The hosted ones need a public https address, Streamable HTTP and OAuth 2.1 with PKCE. They take no pasted key, find the authorization server from the resource's metadata, name themselves by a client ID metadata document (CIMD) or register themselves, and ask for a token for one `resource`.

Helpovi already describes every procedure to Bots as a catalog of actions ([bot-calls.ts](../../../../packages/api/src/bot-calls.ts)). The same catalog can serve an assistant, which differs from a Bot in two ways: it acts as one signed-in person with no Bot between, and it holds no place on the server.

Included: the endpoint, authorization, consent, what an assistant reaches, the record of what it changed and the place a person ends it. Excluded: an assistant that acts as the company without a person, sharing one grant between people, and screens on iOS and Android.

## Decision

### One endpoint per address, authorized by better-auth

The server answers MCP at `/mcp` on every sign-in address that is https, and on this computer's own loopback names, where an assistant app on the same machine needs no TLS ([origins.ts](../../../../packages/auth/src/origins.ts), `assistantOriginsFor`). A plain http address on the local network offers none, because the token would cross it in the clear. Each workspace has its own addresses, so its own endpoint and grants.

better-auth is the authorization server ([assistants.ts](../../../../packages/auth/src/assistants.ts)): authorization code with PKCE S256, rotating refresh tokens under `offline_access`, clients named by CIMD or registered by themselves as public clients. Nothing here is hand-written OAuth. Each address describes its own resource at `/.well-known/oauth-protected-resource`, so an assistant given the tunnel's address never learns the local one, and a refused call names that document in `WWW-Authenticate`. The issuer is the address the request came to. On an installed server the package's own rule limits registration to five a minute for each caller. CIMD documents are fetched with the package's Node fetcher, which resolves the name once, refuses an address that is not public and follows no redirect.

A new client always meets the consent page (`/assistant` in the web app). It shows the name the client gave itself, the site the person returns to, and that the assistant will be able to do everything the person can. A signed-out person signs in there first. The Allow button takes no press in the first second the window is in front, as on the page that approves the desktop app.

### A token is read at the endpoint and nowhere else

A token is a JWT for one address's `/mcp`. `assistantGate` verifies it in process against the server's own keys, for the issuer and audience of the address the call came to, and honours DPoP. No bearer plugin is installed and the OAuth endpoints no assistant needs are disabled, so the token is no session at `/rpc`, a file route, a socket or `/api/auth`.

### Every call runs as the person, checked against their present account

The gate reads the grant on every call ([assistant-grants.ts](../../../../packages/auth/src/assistant-grants.ts), `standingGrant`): the consent still stands, the account is open and the client was not turned off. Disconnecting an assistant deletes its consent and tokens, so its next call is refused whatever its token's lifetime. Signing out of all other devices, by itself or with a new password, ends every grant of the person the same way ([sign-out-assistants.ts](../../../../packages/auth/src/sign-out-assistants.ts)), because whoever could sign in as them could also have connected an assistant that outlives the session. The call then goes through `enforceAccess` like any other, which reads the person's rights at that moment. There is one scope, `helpovi`, and no second permission system, approval step or reduced default: an owner's assistant has an owner's reach, a member's has theirs.

The context carries the assistant once (`Context.assistant`). `callerOf` puts its name on the person's actor as `through`, which the audit log stores and the change log shows as "name (through assistant)"; `signature` adds it where Hermes keeps a name of its own. No procedure does this for itself.

### Everything a person can do, through one catalog

[action-catalog.ts](../../../../packages/api/src/action-catalog.ts) owns the catalog both channels read. The Bots' channel keeps its own wording and refusals; the assistants' ([mcp/actions.ts](../../../../packages/api/src/mcp/actions.ts)) differs where an assistant differs:

- The procedures only a signed-in person may call are included, with a session that names the grant.
- A file goes in as base64 or by an upload link, up to what the procedure itself takes. A file in a result is base64 up to 5 MB and a download link above it.
- A stream that ends is read to its end. One that never ends (`bots.events`, `groups.events`, `live.watch`) is followed for 10 s and answers what came.
- A field marked secret is accepted as input and shown in a result, the backups' recovery key and a messaging app's code included, because the caller acts as the person who may read it.
- Two actions stay out, `notifications.register` and `notifications.setProgress` (`NOT_FOR_ASSISTANTS`): they sign up the device that calls, with keys its system made. A test fails when any other procedure is refused.

The tools are `find_helpovi_action`, `read_helpovi_action` (marked read-only) and `run_helpovi_action`, plus a few for the daily loop, each a thin call to existing procedures: `list_bots`, `message_bot`, `read_bot_reply`, `create_task`, `list_tasks`, `read_task`, `list_waiting` and `post_note`. Which actions only read comes from an owned list ([mcp/reads.ts](../../../../packages/api/src/mcp/reads.ts)); an action not on it counts as a write. A call answers within 45 s and a wait for a Bot's reply within 40 s, because clients give up after about a minute. No action is cut off by that. The server's instructions explain Helpovi's words and say that work goes straight to the Bot responsible for it.

### What a call cannot hold goes on beside it

- **Long work.** An action that takes longer than 45 s goes on in the server and answers a run ([mcp/runs.ts](../../../../packages/api/src/mcp/runs.ts)). `read_helpovi_run` waits for its end, shows its progress and can stop it. A result over 60,000 characters is read on in parts the same way. Runs are kept in memory for the grant that started them, 30 minutes after they end, and a restart of the server loses them.
- **Files by a link.** `link_helpovi_file` gives a file of the working folder, several entries as one zip, or a backup, which the apps load outside the API, and takes a file to use in any action ([mcp/links.ts](../../../../packages/api/src/mcp/links.ts), served at `/assistant-files/<token>`). The token is 256 random bits and holds 15 minutes. Each use checks that the grant stands, and a folder or backup link also reads the person's rights again.
- **The person's own account.** `helpovi_account` reads the name, devices and passkeys, and changes the name, the password with the current one, devices, passkeys and the authenticator app's codes ([assistant-account.ts](../../../../packages/auth/src/assistant-account.ts)). better-auth makes each change under a session that lives for that one call, is never shown and is as old as the person's agreement, so what needs a recent sign-in needs a recent agreement.

An assistant makes no new way for the person to sign in: no passkey, no first password, no approval of a new device or phone. Such a sign-in would outlive Disconnect, which the consent page promises ends the assistant's reach.

### An assistant works by the same skills as the Bots

An assistant that knows only the action names sets a routine without its check or gives a Bot a task it cannot understand. So it reads what the Bots read: the guide with its references and the skills for kinds of work, from the one folder the Hermes plugin ships ([mcp/skills.ts](../../../../packages/api/src/mcp/skills.ts), `HELPOVI_PLUGIN_DIR`). No text is copied.

- **An entry guide of its own.** [manage-helpovi](../../../../hermes-plugin/assistants/manage-helpovi/SKILL.md) says how an assistant works in Helpovi, which file fits which work, and what stands in for a tool only a Bot has. It lies outside the plugin's `skills/`, so no Bot is told of it.
- **One tool, `open_helpovi_skill`.** Every client has tools, and few read resources. Without input it answers the entry guide, the list of all skills with their files, and the working rules that hold for the person (`rules.list`). With a name it answers one text. With `botId` it reads that Bot's own know-how through `abilities.skills`, `abilities.skill` and `abilities.skillFile`, with the person's rights.
- **The same files as resources.** The MCP Skills extension (`skills/list`, `skills/get`, `skill://helpovi/<skill>/<file>`) comes from the SDK. Hermes's own front matter is left out there, because the extension refuses nested values.
- **Led to, never held back.** The server's instructions and the tool's description send an assistant there first, and an action whose input cannot say enough names its file in `read`. No call is refused because a file was not read: a client cannot be made to load a text, and a refusal would stop work that is right.

The skills hold nothing about the company, so any connected person reads them. What is the company's own goes through procedures and their policies.

### Where a person sees and ends it

Settings, AI assistants gives the address to copy, short steps, and the connected assistants with their last use and a Disconnect that acts at once (`assistants.list`, `assistants.disconnect`). Without an https address the page says so and leads an owner to remote access.

## Alternatives and consequences

| Alternative                                | Why not                                                                                                     |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| A key the person pastes into the assistant | Hosted assistants take no static key, and a key in a chat is a secret in a transcript.                      |
| OAuth written in Helpovi                   | better-auth's packages cover the protocol, and sign-in already belongs to it.                               |
| Scopes that narrow an assistant's reach    | A second permission system beside ADR-029. A person who wants less reach is given less reach.               |
| One tool per procedure                     | About 800 tools exceed what an assistant can hold; find, read and run cover them with one description each. |
| A second set of texts for assistants       | Two texts for one behavior drift apart. Only what differs for an assistant is written for it.               |
| An approval step for each write            | Against [ADR-004](004-minimum-verification-with-audit-and-undo.md): the record and undo are the safety.     |

An assistant with an owner's grant can do what the owner can, including what no undo restores. The keys and codes it reads stand in its conversation, at the service that runs it, and disconnecting does not take them back: a key it read is replaced where it was made. The consent page says that it can do everything the person can, and the grant ends with one press.

## Implementation and evidence

- Authorization, gate and grants: [packages/auth/src/assistants.ts](../../../../packages/auth/src/assistants.ts), [assistant-grants.ts](../../../../packages/auth/src/assistant-grants.ts); tables in [packages/db/src/schema/auth.ts](../../../../packages/db/src/schema/auth.ts) and [assistants.ts](../../../../packages/db/src/schema/assistants.ts).
- Endpoint and tools: [packages/api/src/mcp/](../../../../packages/api/src/mcp/), mounted in [application.ts](../../../../apps/server/src/application.ts).
- Screens: [assistant.tsx](../../../../apps/web/src/routes/assistant.tsx), [settings/assistants.tsx](../../../../apps/web/src/routes/_auth/settings/assistants.tsx).
- [assistant.test.ts](../../../../apps/server/src/assistant.test.ts) drives the server with the official MCP client: the refusal with discovery, registration, consent, a token for the address, the tools, the guide and a reference by the tool and as a resource, a read, a write recorded under the person and the assistant, a file by a link, a change of the person's account that leaves no session, and the refusals below. [runs.test.ts](../../../../packages/api/src/mcp/runs.test.ts) covers long work and long results.

Not built: moving the pointer and typing on a Bot's screen and speaking in a live call, which run over sockets beside the API (an assistant can take the screen over and give it back), screens on iOS and Android, pruning of registered clients nobody agreed to, and an audit entry for a disconnect. A restored backup keeps the grants it held.

Not verified: whether a hosted assistant's model opens the skills by itself, and its own flow (its redirect, its CIMD document, its protocol version), which needs an account there and a public address.

## Verification

`pnpm --filter server test` runs the test above. The failures that expose a broken contract are a member's token reaching an owner's action, a disconnected assistant still answered, a token accepted at `/rpc` or as a session, and a token for another address accepted. `pnpm --filter @helpovi/api test` holds the catalog's coverage, the Bots' channel unchanged, and every action and file the entry guide names to what an assistant reaches.

## Revisit conditions

A hosted assistant that needs a flow these packages lack, a requirement for an assistant with less reach than its person, or an MCP version that changes how a server is authorized.
