import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { actionsOf } from "./bot-calls";
import { DIRECT_ACTIONS, directActions, directActionsFile } from "./bot-direct";
import { appRouter } from "./routers";

const FILE = new URL("../../../hermes-plugin/direct_actions.json", import.meta.url);

test("the plugin's file of actions named with their input is what the router gives now", () => {
  assert.equal(
    readFileSync(FILE, "utf8"),
    directActionsFile(),
    "Run `pnpm --filter @helpovi/api bot-tools` and commit hermes-plugin/direct_actions.json.",
  );
});

test("each of them is one any turn may ask for, with no secret and no file to read first", () => {
  const catalog = actionsOf(appRouter);
  assert.equal(new Set(DIRECT_ACTIONS).size, DIRECT_ACTIONS.length);
  for (const { action, does, input } of directActions(catalog)) {
    const entry = catalog.get(action);
    assert.ok(entry && "action" in entry, action);
    assert.equal(entry.action.access, "anyone", action);
    assert.equal(entry.action.secrets, undefined, action);
    assert.ok(does.length > 0 && /^\{.*\}$/.test(input), action);
  }
  // A field the input may leave out is marked, and one it needs is not.
  assert.equal(
    directActions(catalog).find(({ action }) => action === "files.search")?.input,
    "{query: string, inside?: boolean, under?: string}",
  );
});

test("an owner's action or one that is gone cannot be named that way", () => {
  const catalog = actionsOf(appRouter);
  const without = new Map([...catalog].filter(([name]) => name !== "bots.list"));
  assert.throws(() => directActions(without), /bots\.list is no action a Bot runs/);
  const entry = catalog.get("bots.list");
  assert.ok(entry && "action" in entry);
  const owners = new Map(catalog);
  owners.set("bots.list", { ...entry, action: { ...entry.action, access: "owner" } });
  assert.throws(() => directActions(owners), /bots\.list needs more than its name and input/);
});
