import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";

import { hostedAccount } from "@novogent/db/schema/waiting";
import { createTestDatabase } from "@novogent/db/testing";
import { HermesHub } from "@novogent/hermes";
import { call, ORPCError } from "@orpc/server";

import { testGrant, testPerson } from "../access/access.fixtures";
import { appRouter } from "../routers";
import { activeBinding } from "./bindings";
import { botIdOf } from "./identity";
import { bindTestProfiles } from "./identity.fixtures";

type Raw = { connection_id: string; alias: string | null; status: string; label: string };

/** Ada's computer has the office's mailbox; Deniz manages Ada, Mert only gives her work. */
async function company(t: TestContext) {
  const store = createTestDatabase();
  const hub = new HermesHub({ install: { home: "unused", bin: "unused", agentDir: "unused" } });
  t.after(async () => {
    await hub.close();
    store.close();
  });
  await bindTestProfiles(store.db, hub, ["default", "ada"]);
  const ada = botIdOf(hub, "ada");
  const owner = await testPerson(store.db, "owner", { owner: true, on: [ada] });
  const deniz = await testPerson(store.db, "deniz");
  await testGrant(store.db, "deniz", ada, "manage", "assign");
  const mert = await testPerson(store.db, "mert");
  await testGrant(store.db, "mert", ada, "assign");
  const { installationId } = await activeBinding(store.db, ada);
  await store.db.insert(hostedAccount).values({
    installationId,
    id: "office",
    app: "gmail",
    state: "ok",
    since: new Date(),
    signedInBy: "owner",
  });

  const raw = (id: string, alias: string, status: string): Raw => ({
    connection_id: id,
    alias,
    status,
    label: `${alias}@example.test`,
  });
  const accounts = [raw("office", "office", "active")];
  const sent: string[] = [];
  let stands = "initiated";
  const operation = () => ({
    op_id: "op-1",
    targets: [
      {
        name: "gmail",
        state: stands,
        connect_url: "https://connect.example.test/x",
        connection_id: "mine",
      },
    ],
  });
  const answer = (method: string, params: { alias?: string; connection_id?: string }) => {
    switch (method) {
      case "connectors.catalog":
        return { connectors: [] };
      case "connectors.accounts":
        return {
          accounts: accounts.map((each) => ({ ...each, connector: "gmail", created_at: "" })),
        };
      case "connectors.accounts.remove":
        accounts.splice(
          accounts.findIndex((each) => each.connection_id === params.connection_id),
          1,
        );
        return { status: "removed" };
      case "connection.respond":
        return { status: "ok" };
      case "connectors.connect":
        if (params.alias) accounts.push(raw("mine", params.alias, "pending"));
        return operation();
      default:
        return operation();
    }
  };
  const callHermes = async (
    method: string,
    params: { alias?: string; connection_id?: string },
    schema: { parse(value: unknown): unknown },
  ) => {
    sent.push(method);
    return schema.parse(answer(method, params));
  };
  Object.assign(hub.bot("ada"), { call: callHermes });
  Object.assign(hub.bot("default"), { call: callHermes });
  hub.api.request = async (_method, path, { schema }) => {
    if (path !== "/api/profiles") throw new Error("not in this test");
    return schema.parse({ profiles: [{ name: "default", is_default: true, path: "/unused" }] });
  };
  const shared = { db: store.db, trustedOrigins: [], hermes: async () => hub };
  return {
    db: store.db,
    ada,
    owner,
    deniz,
    mert,
    sent,
    finish: () => {
      stands = "connected";
      for (const each of accounts) each.status = "active";
    },
    as: (session: typeof owner) => ({ context: { session, ...shared } }),
    signedInBy: async (id: string) =>
      (await store.db.select().from(hostedAccount)).find((row) => row.id === id)?.signedInBy,
  };
}

const refusedWith = (code: string) => (error: unknown) =>
  error instanceof ORPCError && error.code === code;

const { connections, style } = appRouter;

test("a manager connects their own mailbox, learns from it and takes it off without the Bot", async (t) => {
  const w = await company(t);
  const { ada, deniz, as } = w;
  const wish = { botId: ada, app: "gmail", name: "deniz", knowsShared: true as const };
  const began = await call(connections.connectApp, wish, as(deniz));
  assert.ok(began.state === "waiting");
  w.finish();
  const { operationId, accountId } = began;
  const open = { botId: ada, app: "gmail", operationId, accountId };
  assert.deepEqual(await call(connections.appSignIn, open, as(deniz)), { state: "connected" });
  assert.equal(await w.signedInBy("mine"), "deniz");
  // Their page asks once more after the end was seen, and the account stays theirs.
  await call(connections.appSignIn, open, as(deniz));
  assert.equal(await w.signedInBy("mine"), "deniz");

  const { mailboxes, connectOn } = await call(style.mailboxes, undefined, as(deniz));
  assert.deepEqual(connectOn, [ada]);
  assert.deepEqual(
    mailboxes.map(({ accountId: id, stands, label }) => [id, stands, label]),
    [
      ["office", "notOwn", ""],
      ["mine", "own", "deniz@example.test"],
    ],
  );

  await testGrant(w.db, "deniz", ada, "message");
  const mine = await call(connections.ownMailboxes, undefined, as(deniz));
  assert.deepEqual([mine.unread, mine.mailboxes.map(({ id }) => id)], [false, ["mine"]]);
  await call(connections.removeOwnMailbox, { accountId: "mine" }, as(deniz));
  assert.equal(await w.signedInBy("mine"), undefined);
});

test("whoever is no owner connects nothing else, and nothing before they read who reaches it", async (t) => {
  const { ada, deniz, mert, owner, as, sent, signedInBy } = await company(t);
  const wish = { botId: ada, app: "gmail", name: "deniz", knowsShared: true as const };
  const refuses = (input: Parameters<typeof start>[0], code: string, who = deniz) =>
    assert.rejects(start(input, who), refusedWith(code));
  const start = (
    input: Partial<typeof wish> & { botId: string; app: string; accountId?: string },
    who: typeof deniz,
  ) => call(connections.connectApp, input, as(who));

  await refuses(wish, "FORBIDDEN", mert);
  await refuses({ ...wish, app: "slack" }, "FORBIDDEN");
  await refuses({ botId: ada, app: "gmail", name: "deniz" }, "BAD_REQUEST");
  await refuses({ botId: ada, app: "gmail", knowsShared: true }, "BAD_REQUEST");
  await refuses({ botId: ada, app: "gmail", accountId: "office", knowsShared: true }, "FORBIDDEN");
  assert.deepEqual(await start({ ...wish, name: "office" }, deniz), {
    state: "refused",
    reason: "name_taken",
  });
  assert.equal(sent.includes("connectors.connect"), false);

  // While an owner signs in, the open sign-in is theirs alone to read, stop and end.
  await start({ botId: ada, app: "gmail", name: "second" }, owner);
  assert.deepEqual(await start(wish, deniz), { state: "refused", reason: "busy" });
  const theirs = { botId: ada, app: "gmail", operationId: "op-1" };
  assert.deepEqual(
    await call(connections.appSignIn, { ...theirs, accountId: "office" }, as(deniz)),
    { state: "unknown" },
  );
  assert.deepEqual(await call(connections.cancelAppSignIn, theirs, as(deniz)), {
    cancelled: false,
  });
  assert.equal(sent.includes("connection.respond"), false);
  assert.equal(await signedInBy("office"), "owner");

  await assert.rejects(
    call(connections.removeOwnMailbox, { accountId: "office" }, as(deniz)),
    refusedWith("NOT_FOUND"),
  );
  await assert.rejects(
    call(connections.removeApp, { botId: ada, accountId: "office" }, as(deniz)),
    refusedWith("FORBIDDEN"),
  );
});
