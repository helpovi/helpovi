import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { once } from "node:events";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { createServer, request } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { layoutOf } from "@helpovi/installer";
import {
  Client,
  discoverAuthorizationServerMetadata,
  exchangeAuthorization,
  startAuthorization,
  StreamableHTTPClientTransport,
  UnauthorizedError,
  type OAuthClientProvider,
} from "@modelcontextprotocol/client";
import { z } from "zod";

import { startWorkspaceServer } from "./workspace-server";

async function freePort() {
  const probe = createServer().listen(0, "127.0.0.1");
  await once(probe, "listening");
  const info = probe.address();
  assert.ok(info && typeof info === "object");
  probe.close();
  await once(probe, "close");
  return info.port;
}

const REDIRECT = "http://localhost:53999/callback";

/** An MCP client's OAuth state, kept in memory as an assistant's own service would keep it. */
class Assistant implements OAuthClientProvider {
  client?: Parameters<NonNullable<OAuthClientProvider["saveClientInformation"]>>[0];
  held?: Parameters<OAuthClientProvider["saveTokens"]>[0];
  /** Where the client sent its person to agree. */
  asked: URL | null = null;
  private verifier = "";
  private discovered?: Parameters<NonNullable<OAuthClientProvider["saveDiscoveryState"]>>[0];
  constructor(readonly name: string) {}
  saveDiscoveryState(state: NonNullable<Assistant["discovered"]>) {
    this.discovered = state;
  }
  discoveryState() {
    return this.discovered;
  }
  get redirectUrl() {
    return REDIRECT;
  }
  get clientMetadata() {
    return {
      client_name: this.name,
      redirect_uris: [REDIRECT],
      grant_types: ["authorization_code", "refresh_token"],
      response_types: ["code"],
      token_endpoint_auth_method: "none",
    };
  }
  clientInformation() {
    return this.client;
  }
  saveClientInformation(client: NonNullable<Assistant["client"]>) {
    this.client = client;
  }
  tokens() {
    return this.held;
  }
  saveTokens(tokens: NonNullable<Assistant["held"]>) {
    this.held = tokens;
  }
  redirectToAuthorization(url: URL) {
    this.asked = url;
  }
  saveCodeVerifier(verifier: string) {
    this.verifier = verifier;
  }
  codeVerifier() {
    return this.verifier;
  }
}

/** Opens an address as a browser's address bar does, which `fetch` cannot say it is. */
function navigate(address: URL, cookie: string) {
  const answer = Promise.withResolvers<{ status: number; location: string }>();
  const asked = request(
    address,
    { headers: { accept: "text/html", "sec-fetch-mode": "navigate", cookie } },
    (response) => {
      response.resume();
      answer.resolve({
        status: response.statusCode ?? 0,
        location: response.headers.location ?? "",
      });
    },
  );
  asked.on("error", answer.reject);
  asked.end();
  return answer.promise;
}

const textOf = (result: unknown): string => {
  const parsed = z
    .object({ content: z.array(z.object({ type: z.string(), text: z.string().optional() })) })
    .parse(result);
  return parsed.content[0]?.text ?? "";
};

test("an outside assistant connects through OAuth and acts as the person who agreed", async (t) => {
  const home = mkdtempSync(join(tmpdir(), "helpovi-assistant-"));
  const layout = layoutOf(home);
  const port = await freePort();
  const host = "localhost:" + port;
  const root = "http://" + host;
  const other = "http://127.0.0.1:" + port;
  const mcp = root + "/mcp";
  const issuer = root + "/api/auth";
  const bin = join(home, "hermes.mjs");
  mkdirSync(join(home, "data"));
  mkdirSync(join(home, "workspace"));
  mkdirSync(layout.hermesHome);
  mkdirSync(join(layout.current, "hermes-plugin"), { recursive: true });
  // This fixture never starts a gateway. Only the two home provisioning commands may succeed.
  writeFileSync(
    bin,
    `#!/usr/bin/env node
if (!["profile list","plugins enable helpovi"].includes(process.argv.slice(2).join(" "))) process.exit(1);
`,
    { mode: 0o700 },
  );
  const ownerCode = randomBytes(10).toString("hex");
  const server = await startWorkspaceServer({
    NODE_ENV: "production",
    PORT: port,
    BETTER_AUTH_URL: root,
    CORS_ORIGIN: root,
    TRUSTED_ORIGINS: other,
    BETTER_AUTH_SECRET: randomBytes(32).toString("hex"),
    HELPOVI_OWNER_CODE: ownerCode,
    DATABASE_URL: "file:" + layout.database,
    HERMES_BIN: bin,
    HERMES_AGENT_DIR: home,
    HERMES_HOME: layout.hermesHome,
    HERMES_GATEWAY_LOCK_DIR: layout.hermesLocks,
    HELPOVI_WORKSPACE: join(home, "workspace"),
    HELPOVI_HOME: home,
    HELPOVI_MIGRATIONS_DIR: fileURLToPath(
      new URL("../../../packages/db/src/migrations/", import.meta.url),
    ),
  });
  t.after(async () => {
    await server.close();
    rmSync(home, { recursive: true, force: true });
  });
  /** A person's own app: a JSON call from the server's page with their cookie. */
  const fromApp = async (path: string, cookie: string, body: unknown = {}, bearer = "") => {
    const answer = await fetch(root + path, {
      method: "POST",
      headers: {
        origin: root,
        "content-type": "application/json",
        ...(cookie ? { cookie } : {}),
        ...(bearer ? { authorization: "Bearer " + bearer } : {}),
      },
      body: JSON.stringify(body),
    });
    const text = await answer.text();
    const cookies = answer.headers.getSetCookie().map((one) => one.split(";")[0]);
    return {
      status: answer.status,
      cookie: cookies.join("; "),
      body: text && answer.headers.get("content-type")?.includes("json") ? JSON.parse(text) : null,
    };
  };
  const signUp = (name: string, more: Record<string, string>) =>
    fromApp("/api/auth/sign-up/email", "", {
      email: `${name.toLowerCase().replaceAll(" ", ".")}@example.test`,
      name,
      password: randomBytes(20).toString("hex"),
      ...more,
    });
  /** A bare MCP request, as a client without the SDK would send it. */
  const bare = (token = "") =>
    fetch(mcp, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json, text/event-stream",
        ...(token ? { authorization: "Bearer " + token } : {}),
      },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
    });

  /** What the person's browser does at the address the client sent them to: sign in, then agree. */
  const agree = async (authorize: URL, cookie: string): Promise<URL> => {
    const signedOut = await navigate(authorize, "");
    assert.equal(signedOut.status, 302);
    assert.equal(new URL(signedOut.location, root).pathname, "/assistant");
    const asked = await navigate(authorize, cookie);
    assert.equal(asked.status, 302);
    const page = new URL(asked.location, root);
    assert.equal(
      page.pathname,
      "/assistant",
      "a signed-in person is asked before any code is made",
    );
    const named = await fetch(
      `${issuer}/oauth2/public-client?client_id=${encodeURIComponent(page.searchParams.get("client_id") ?? "")}`,
      { headers: { cookie } },
    );
    assert.equal(named.status, 200);
    const agreed = await fromApp("/api/auth/oauth2/consent", cookie, {
      accept: true,
      oauth_query: page.search.slice(1),
    });
    assert.equal(agreed.status, 200);
    return new URL(z.object({ url: z.string() }).parse(agreed.body).url);
  };

  const connect = async (assistant: Assistant, cookie: string): Promise<Client> => {
    const first = new StreamableHTTPClientTransport(new URL(mcp), { authProvider: assistant });
    await assert.rejects(
      new Client({ name: assistant.name, version: "1.0.0" }).connect(first),
      (error) => error instanceof UnauthorizedError,
    );
    assert.ok(assistant.asked, "the client registered itself and sent its person to agree");
    assert.equal(assistant.asked.searchParams.get("resource"), mcp);
    assert.equal(assistant.asked.searchParams.get("code_challenge_method"), "S256");
    const back = await agree(assistant.asked, cookie);
    assert.equal(back.origin + back.pathname, REDIRECT);
    await first.finishAuth(back.searchParams);
    const client = new Client({ name: assistant.name, version: "1.0.0" });
    await client.connect(
      new StreamableHTTPClientTransport(new URL(mcp), { authProvider: assistant }),
    );
    t.after(() => client.close());
    return client;
  };

  const refused = await bare();
  assert.equal(refused.status, 401);
  const challenge = refused.headers.get("www-authenticate") ?? "";
  assert.match(challenge, /resource_metadata="[^"]+\/\.well-known\/oauth-protected-resource/);
  const described = z
    .object({ resource: z.string(), authorization_servers: z.array(z.string()) })
    .parse(await (await fetch(root + "/.well-known/oauth-protected-resource/mcp")).json());
  assert.deepEqual(described, { resource: mcp, authorization_servers: [issuer] });
  const metadata = await discoverAuthorizationServerMetadata(issuer);
  assert.ok(metadata);
  assert.ok(metadata.code_challenge_methods_supported?.includes("S256"));
  assert.ok(metadata.registration_endpoint);
  assert.ok(metadata.scopes_supported?.includes("offline_access"));

  const ownerPassword = randomBytes(20).toString("hex");
  const owner = await signUp("Test owner", { ownerCode, password: ownerPassword });
  assert.equal(owner.status, 200);
  const ownerId = z.object({ user: z.object({ id: z.string() }) }).parse(owner.body).user.id;
  const ownersAssistant = new Assistant("Test assistant");
  const asOwner = await connect(ownersAssistant, owner.cookie);
  const token = ownersAssistant.held?.access_token ?? "";
  const claims = z
    .object({ aud: z.union([z.string(), z.array(z.string())]), sub: z.string() })
    .parse(JSON.parse(Buffer.from(token.split(".")[1] ?? "", "base64url").toString()));
  assert.deepEqual([claims.aud].flat(), [mcp], "the token is for this endpoint and no other");
  assert.equal(claims.sub, ownerId);
  assert.ok(ownersAssistant.held?.refresh_token, "the client can renew without its person");

  const tools = (await asOwner.listTools()).tools;
  const reading = tools.find((tool) => tool.name === "read_helpovi_action");
  assert.equal(reading?.annotations?.readOnlyHint, true);
  const running = tools.find((tool) => tool.name === "run_helpovi_action");
  assert.equal(running?.annotations?.readOnlyHint, false);
  assert.equal(running?.annotations?.destructiveHint, true);
  for (const name of [
    "list_bots",
    "message_bot",
    "read_bot_reply",
    "create_task",
    "list_waiting",
    "read_helpovi_run",
  ])
    assert.ok(
      tools.some((tool) => tool.name === name),
      `${name} is offered`,
    );
  assert.match(asOwner.getInstructions() ?? "", /Start with open_helpovi_skill/);

  const call = (client: Client, name: string, args: Record<string, unknown>) =>
    client.callTool({ name, arguments: args });

  // It learns how to work here from the skills the Bots have, by the tool or as MCP resources.
  const opened = await call(asOwner, "open_helpovi_skill", {});
  assert.ok(!opened.isError, textOf(opened));
  assert.match(textOf(opened), /^---\nname: manage-helpovi\n/);
  assert.match(JSON.stringify(opened.content), /references\/routines\.md[\s\S]*working rules/);
  const reference = { skill: "guide", file: "references/routines.md" };
  const routines = textOf(await call(asOwner, "open_helpovi_skill", reference));
  assert.match(routines, /^# Work that starts by itself/);
  const missing = await call(asOwner, "open_helpovi_skill", { skill: "guide", file: "../x.md" });
  assert.ok(missing.isError, "a path outside the skill opens nothing");
  assert.ok(asOwner.getServerCapabilities()?.resources, "the skills are resources too");
  const resource = await asOwner.readResource({
    uri: "skill://helpovi/guide/references/routines.md",
  });
  assert.deepEqual(
    resource.contents.map((each) => "text" in each && each.text),
    [routines],
  );

  const read = await call(asOwner, "read_helpovi_action", { name: "people.list" });
  assert.ok(!read.isError, textOf(read));
  assert.match(textOf(read), /Test owner/);
  const viaRead = await call(asOwner, "read_helpovi_action", {
    name: "goals.save",
    input: { title: "Customers", target: 100, unit: "customers", sourceFile: null },
  });
  assert.ok(viaRead.isError, "the read tool changes nothing");
  const saved = await call(asOwner, "run_helpovi_action", {
    name: "goals.save",
    input: { title: "Customers", target: 100, unit: "customers", sourceFile: null },
  });
  assert.ok(!saved.isError, textOf(saved));
  const log = await call(asOwner, "read_helpovi_action", {
    name: "company.audit",
    input: { subjects: ["goal"] },
  });
  const [change] = z
    .object({ entries: z.array(z.object({ actor: z.record(z.string(), z.unknown()) })) })
    .parse(JSON.parse(textOf(log))).entries;
  assert.deepEqual(
    change?.actor,
    { kind: "person", id: ownerId, name: "Test owner", through: "Test assistant" },
    "the change names the person and the assistant it came through",
  );

  // What only the apps showed before answers too: here the recovery key's own check, not a refusal.
  const made = await call(asOwner, "run_helpovi_action", { name: "backups.newKey" });
  assert.match(textOf(made), /PRECONDITION_FAILED: This server keeps no backups/);

  // A file goes in by a link, which needs no sign-in and ends with the grant.
  const linked = async (args: Record<string, unknown>) =>
    z
      .object({ url: z.string(), upload: z.string().optional() })
      .parse(JSON.parse(textOf(await call(asOwner, "link_helpovi_file", args))));
  const upload = await linked({});
  assert.equal((await fetch(upload.url, { method: "PUT", body: "the price list" })).status, 200);
  assert.equal((await fetch(upload.url, { method: "PUT", body: "another" })).status, 409);
  const attached = await call(asOwner, "run_helpovi_action", {
    name: "later.attach",
    input: { file: { name: "prices.txt", type: "text/plain", upload: upload.upload } },
  });
  assert.ok(!attached.isError, textOf(attached));
  const backup = await linked({ backup: "none" });
  assert.equal(await (await fetch(backup.url)).text(), "This server keeps no backups.");
  assert.equal((await fetch(root + "/assistant-files/" + "x".repeat(43))).status, 404);

  // It changes the person's account by the rules of their own sign-in, and leaves no session.
  const account = async (change?: Record<string, unknown>) =>
    call(asOwner, "helpovi_account", change ? { change } : {});
  const renamed = await account({ do: "setName", name: "Test owner Two" });
  assert.ok(!renamed.isError, textOf(renamed));
  const wrong = await account({
    do: "changePassword",
    currentPassword: "not the password",
    newPassword: randomBytes(20).toString("hex"),
  });
  assert.match(textOf(wrong), /INVALID_PASSWORD/);
  const codes = await account({ do: "startCodes", password: ownerPassword });
  assert.match(textOf(codes), /"totpURI":"otpauth:.*"backupCodes"/);
  const seen = textOf(await account());
  assert.match(seen, /"name":"Test owner Two"/);
  assert.equal(
    z.object({ devices: z.array(z.unknown()) }).parse(JSON.parse(seen)).devices.length,
    1,
    "the person's own browser and no session of the assistant's",
  );
  const sessions = await fetch(issuer + "/list-sessions", { headers: { cookie: owner.cookie } });
  assert.equal(z.array(z.unknown()).parse(await sessions.json()).length, 1);

  // The token opens nothing but the MCP endpoint: no procedure, and no session.
  for (const path of ["/rpc/people/list", "/api-reference/people/list"])
    assert.equal((await fromApp(path, "", {}, token)).status, 401);
  const session = await fetch(issuer + "/get-session", {
    headers: { authorization: "Bearer " + token },
  });
  assert.equal(await session.json(), null);

  // A token made for another address of the same server is refused at this one.
  assert.ok(ownersAssistant.client);
  const elsewhere = await startAuthorization(issuer, {
    metadata,
    clientInformation: ownersAssistant.client,
    redirectUrl: REDIRECT,
    scope: "helpovi",
    resource: other + "/mcp",
  });
  const back = await agree(elsewhere.authorizationUrl, owner.cookie);
  const others = await exchangeAuthorization(issuer, {
    metadata,
    clientInformation: ownersAssistant.client,
    authorizationCode: back.searchParams.get("code") ?? "",
    iss: back.searchParams.get("iss") ?? undefined,
    codeVerifier: elsewhere.codeVerifier,
    redirectUri: REDIRECT,
    resource: other + "/mcp",
  });
  assert.equal((await bare(others.access_token)).status, 401);
  assert.equal((await bare(token)).status, 200);

  // A person who is no owner gets no owner's reach through their assistant.
  const invited = await fromApp("/api-reference/invitations/create", owner.cookie, {});
  assert.equal(invited.status, 200);
  const member = await signUp("Test member", {
    invitation: z.object({ token: z.string() }).parse(invited.body).token,
  });
  assert.equal(member.status, 200);
  const membersAssistant = new Assistant("Member assistant");
  const asMember = await connect(membersAssistant, member.cookie);
  const beyond = await call(asMember, "read_helpovi_action", { name: "people.list" });
  assert.ok(beyond.isError);
  assert.match(textOf(beyond), /^people\.list: FORBIDDEN/);

  // The person sees the assistant in Settings and ends it there, which the next call meets.
  const listed = z
    .object({
      addresses: z.array(z.string()),
      assistants: z.array(
        z.object({ clientId: z.string(), name: z.string(), lastUsedAt: z.number().nullable() }),
      ),
    })
    .parse((await fromApp("/api-reference/assistants/list", owner.cookie)).body);
  assert.deepEqual(listed.addresses, [mcp, other + "/mcp"]);
  assert.deepEqual(
    listed.assistants.map((each) => each.name),
    ["Test assistant"],
  );
  assert.equal(typeof listed.assistants[0]?.lastUsedAt, "number");
  const ended = await fromApp("/api-reference/assistants/disconnect", owner.cookie, {
    clientId: listed.assistants[0]?.clientId,
  });
  assert.deepEqual(ended.body, { disconnected: true });
  assert.equal((await bare(token)).status, 401, "its token ends with the grant, not at its expiry");
  assert.equal(
    await (await fetch(backup.url)).text(),
    "This link no longer works.",
    "and so does a link it made",
  );
  assert.equal((await bare(membersAssistant.held?.access_token)).status, 200);

  // Signing out everywhere else ends a person's assistants, and nobody else's.
  const second = new Assistant("Second assistant");
  await connect(second, owner.cookie);
  const again = second.held?.access_token;
  assert.equal((await bare(again)).status, 200);
  assert.equal(
    (await fromApp("/api/auth/revoke-other-sessions", member.cookie)).status,
    200,
    "the member signs out everywhere else",
  );
  assert.equal((await bare(membersAssistant.held?.access_token)).status, 401);
  assert.equal((await bare(again)).status, 200);
  // So does a new password, once it took: a wrong current one ends nothing.
  const newPassword = (currentPassword: string) =>
    fromApp("/api/auth/change-password", owner.cookie, {
      currentPassword,
      newPassword: randomBytes(20).toString("hex"),
      revokeOtherSessions: true,
    });
  assert.equal((await newPassword("not the password")).status, 400);
  assert.equal((await bare(again)).status, 200);
  assert.equal((await newPassword(ownerPassword)).status, 200);
  assert.equal((await bare(again)).status, 401);
});
