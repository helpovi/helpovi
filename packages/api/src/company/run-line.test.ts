import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";

import { decision } from "@helpovi/db/schema/company";
import { orgMember } from "@helpovi/db/schema/organization";

import { testGrant, testPerson } from "../access/access.fixtures";
import { recordAuthority } from "../access/authority";
import { FROM_NOW_ON } from "../schemas/company";
import { setAutonomy } from "./autonomy";
import type { Run } from "./callbacks";
import { executePlugin } from "./channel";
import { createCompanyCard } from "./company-board";
import { reviewBoard } from "./review-board.fixtures";
import { holdRoutine } from "./routines.fixtures";

// What the plugin's `run_note` answers a run with, through the entry both of its transports use.

async function workspace(t: TestContext) {
  const board = await reviewBoard(t);
  const { db, source, ada, bora } = board;
  await testPerson(db, "mert", { on: [ada, bora] });
  await db.insert(orgMember).values({ id: "person:mert", title: "Head of\nsales" });
  const note = async (botId: string, run: Run): Promise<string> => {
    const answer = await executePlugin(
      {
        server: { ...source, trustedOrigins: [] },
        markdown: () => assert.fail("Unexpected reply"),
        viewNamed: () => assert.fail("Unexpected view"),
      },
      botId,
      {
        signal: AbortSignal.timeout(10_000),
        proof: async () => null,
        files: () => assert.fail("No files"),
      },
      { route: { kind: "tool", name: "run_note" }, args: {}, run },
    );
    assert.ok(answer.ok);
    const { result } = answer.body as { result: { text: string } };
    return result.text;
  };
  const card = (more: { checkedBy?: string; handling?: "prepare" } = {}) =>
    createCompanyCard(
      source,
      { botId: ada, title: "Totals", body: "Add them up", goalMode: false, ...more },
      "mert",
    );
  return { ...board, note, card };
}

test("a card's run reads first who asked, what was allowed from now on and what stays with a person", async (t) => {
  const { db, ada, note, card, work } = await workspace(t);
  await testPerson(db, "boss", { owner: true, on: [ada] });
  const now = new Date();
  await db.insert(decision).values({
    id: "allowed",
    kind: "escalation",
    actorKind: "bot",
    actorId: ada,
    botId: ada,
    title: "Refund?",
    status: "settled",
    choice: FROM_NOW_ON,
    settledByKind: "person",
    settledBy: "boss",
    settledAt: now,
    createdAt: now,
    data: { lasting: { covers: "Small refunds", actions: [], each: null, days: 30 } },
  });
  const { id } = await card();
  work.start(id);
  const text = await note(ada, { kind: "card", id });
  assert.match(
    text,
    /^This card is for "mert", a member of this workspace with the title "Head of sales"\. .*\d{4}-/,
  );
  assert.match(text, /the yes to all the work takes/);
  assert.match(text, /"Small refunds", without spending, until .*\(under: allowed\)/);
  assert.match(text, /goes to a person: spending above \$50\.00 on one decision; /);
  assert.doesNotMatch(text, /@example\.test/, "no address of anyone");
});

test("a card to prepare gives no yes to its last step, and a person without the right gives none", async (t) => {
  const { db, ada, note, card, work } = await workspace(t);
  const { id } = await card({ handling: "prepare" });
  work.start(id);
  const text = await note(ada, { kind: "card", id });
  assert.match(text, /the yes to prepare all of it/);
  assert.doesNotMatch(text, /somebody outside you send/);
  await testGrant(db, "mert", ada);
  assert.equal(await note(ada, { kind: "card", id }), "");
});

test("a routine's run reads who set it, and one a webhook starts takes no yes from its words", async (t) => {
  const { db, source, ada, note } = await workspace(t);
  const run: Run = { kind: "routine", id: "abc123" };
  const hub = await source.hermes();
  holdRoutine(hub, { profile: "ada", id: run.id });
  assert.equal(await note(ada, run), "", "nobody is on record");
  await recordAuthority(db, { kind: "routine", botId: ada, routineId: run.id }, "mert");
  const text = await note(ada, run);
  assert.match(
    text,
    /^This routine runs for "mert", .* last set or turned on in their name at \d{4}-/,
  );
  assert.match(text, /the yes to all its instruction takes/);
  holdRoutine(hub, { profile: "ada", id: run.id }, "on");
  const outside = await note(ada, run);
  assert.match(outside, /nobody's yes/);
  assert.doesNotMatch(outside, /the yes to all its instruction takes/);
  assert.match(outside, /waits as a draft/);
  await setAutonomy(db, { kind: "person", id: "boss" }, { botId: ada, team: null }, "full");
  const decided = await note(ada, run);
  assert.match(decided, /the yes to all its instruction takes/);
  assert.doesNotMatch(decided, /waits as a draft/);
});
