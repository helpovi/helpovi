import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";

import { writeReachIn } from "@novogent/auth/bot-reach";
import { createTestDatabase, type TestDatabase } from "@novogent/db/testing";
import { HermesHub } from "@novogent/hermes";

import { testGrant, testPerson } from "../access/access.fixtures";
import { computerResult, executeComputer } from "./computer-actions";
import { botIdOf } from "./identity";
import { bindTestProfiles } from "./identity.fixtures";
import { OpenBrowserDesk } from "./open-browsers";

const LATER = 11 * 60_000;

let store: TestDatabase;
let hub: HermesHub;
let ada: string;
let bora: string;
let now: number;
let asked: string[];
let open: Record<string, boolean | null>;
let desk: OpenBrowserDesk;

beforeEach(async () => {
  store = createTestDatabase();
  hub = new HermesHub({ install: { home: "/unused", agentDir: "unused", bin: "unused" } });
  await bindTestProfiles(store.db, hub, ["default", "ada", "bora"]);
  [ada, bora] = [botIdOf(hub, "ada"), botIdOf(hub, "bora")];
  now = Date.now();
  asked = [];
  open = { [ada]: true, [bora]: false };
  desk = new OpenBrowserDesk(
    store.db,
    async (botId) => {
      asked.push(botId);
      return open[botId] ?? null;
    },
    () => now,
  );
  await testPerson(store.db, "owner", { owner: true, on: [ada, bora] });
});
afterEach(() => store.close());

const look = async () => {
  now += LATER;
  await desk.look();
  return (await desk.list()).map(({ botId, people }) => [botId, ...people]);
};

test("owners are told once while people use such a Bot, and anew after it had ended", async () => {
  assert.deepEqual(await look(), []);
  assert.deepEqual(asked, [], "a company of owners asks Hermes nothing");

  await testPerson(store.db, "deniz");
  await testGrant(store.db, "deniz", ada, "assign");
  await testGrant(store.db, "deniz", bora, "assign");
  let heard = 0;
  desk.subscribe(() => (heard += 1));
  assert.deepEqual(await look(), [[ada, "deniz"]]);
  const [first] = await desk.list();

  open[ada] = null;
  assert.deepEqual(await look(), [[ada, "deniz"]], "a Hermes that is away ends nothing");
  open[ada] = true;
  await look();
  assert.deepEqual(await desk.list(), [first]);
  assert.equal(heard, 1);

  open[ada] = false;
  assert.deepEqual(await look(), []);
  open[ada] = true;
  await look();
  const [second] = await desk.list();
  assert.ok(first && second && second.since > first.since);
});

test("a Bot people only manage, or only talk with while its computer is off, is not named", async () => {
  await testPerson(store.db, "deniz");
  await testGrant(store.db, "deniz", ada, "manage");
  assert.deepEqual(await look(), []);

  await testGrant(store.db, "deniz", ada, "message");
  assert.deepEqual(await look(), [[ada, "deniz"]]);
  await store.db.transaction((tx) =>
    writeReachIn(tx, { kind: "system", id: null }, ada, {
      computer: false,
      accounts: true,
      files: true,
    }),
  );
  assert.deepEqual(await desk.list(), [], "it ends at once, before the next look");
  assert.deepEqual(await look(), []);
  await testGrant(store.db, "deniz", ada, "message", "assign");
  assert.deepEqual(await look(), [[ada, "deniz"]], "a card or routine keeps its computer");
});

test("Hermes is asked again before its time only after a change", async () => {
  await testPerson(store.db, "deniz", { on: [ada] });
  await look();
  await desk.look();
  assert.deepEqual(asked, [ada]);
  desk.again();
  await desk.look();
  assert.deepEqual(asked, [ada, ada]);
});

test("only a Bot that has both the browser and commands away from the server counts", async () => {
  const state = { place: "docker", browser: true, terminal: true, runs: true };
  hub.api.request = async (_method, path, { schema }) => {
    if (path === "/api/tools/terminal/backends")
      return schema.parse({
        active: state.place,
        backends: [],
      });
    if (path === "/api/tools/toolsets")
      return schema.parse(
        [
          { name: "browser", enabled: state.browser, tools: ["browser_exec", "browser_cdp"] },
          { name: "terminal", enabled: state.terminal, tools: ["terminal"] },
        ].map((row) => ({ ...row, label: row.name, description: "", configured: true })),
      );
    return schema.parse({ runs: { browser: true, terminal: state.runs }, why: null });
  };
  const reads = async (change: Partial<typeof state> = {}) => {
    Object.assign(state, { place: "docker", browser: true, terminal: true, runs: true }, change);
    const result = computerResult.parse(await executeComputer(hub, "ada", { op: "openBrowser" }));
    assert.ok(result.op === "openBrowser");
    return result.open;
  };
  assert.equal(await reads(), true);
  assert.equal(await reads({ place: "local" }), false);
  assert.equal(await reads({ browser: false }), false);
  assert.equal(await reads({ terminal: false }), false);
  assert.equal(await reads({ runs: false }), null, "a container that is away decides nothing");
});
