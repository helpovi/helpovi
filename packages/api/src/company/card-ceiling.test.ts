import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";

import { cardCeiling } from "@novogent/db/schema/card-runs";
import { workUsage } from "@novogent/db/schema/work-usage";

import { testPerson } from "../access/access.fixtures";
import { ceilingNote, setLifted } from "./card-ceiling";
import {
  CARDS_TO_LEARN,
  CEILING_DEFAULT,
  CEILING_FLOOR,
  ceilingFor,
  followCeilings,
} from "./card-ceiling-looks";
import { companyCard, createCompanyCard } from "./company-board";
import { botIdOf } from "./identity";
import { reviewBoard } from "./review-board.fixtures";

const MINUTE = 60_000;

async function setup(t: TestContext) {
  const board = await reviewBoard(t);
  const { source, db, ada, bora, detail, work } = board;
  const main = botIdOf(await source.hermes(), "default");
  await testPerson(db, "ece", { owner: true, on: [ada, bora, main] });
  const logged: string[] = [];
  const look = followCeilings(source, (line) => logged.push(line));
  let looks = 0;
  /** A card on which its Bot begins to work. */
  const begin = async (title: string) => {
    const card = { botId: ada, title, body: "", goalMode: false };
    const { id } = await createCompanyCard(source, card, "ece");
    work.start(id);
    return id;
  };
  /** What a session of the attempt under way used. */
  const use = (cardId: string, tokens: number, botId = ada, helper = false) => {
    const startedAt = new Date((detail(cardId).task.current_run_started_at ?? 0) * 1000);
    return db.insert(workUsage).values({
      botId,
      sessionId: `${cardId}-${botId}-${helper}`,
      kind: "card",
      workId: cardId,
      root: cardId,
      helper,
      startedAt,
      activeAt: startedAt,
      model: "big",
      service: "openrouter",
      cost: 0,
      calls: 1,
      inputTokens: tokens,
      outputTokens: 0,
      cacheReadTokens: 900_000_000,
      cacheWriteTokens: 0,
      reasoningTokens: 0,
      included: true,
      unpriced: false,
    });
  };
  return {
    ...board,
    main,
    logged,
    begin,
    use,
    look: () => look(Date.now() + ++looks * 5 * MINUTE),
  };
}

test("the ceiling is far above the usual, never below the floor, and fixed until ten cards are finished", () => {
  const cards = (count: number, tokens: number) => Array.from({ length: count }, () => tokens);
  assert.deepEqual(ceilingFor(cards(CARDS_TO_LEARN - 1, 50_000)), {
    usual: null,
    ceiling: CEILING_DEFAULT,
  });
  assert.deepEqual(ceilingFor(cards(CARDS_TO_LEARN, 50_000)), {
    usual: 50_000,
    ceiling: CEILING_FLOOR,
  });
  assert.deepEqual(ceilingFor([...cards(CARDS_TO_LEARN, 300_000), 4_000_000]), {
    usual: 300_000,
    ceiling: 8_000_000,
  });
});

test("an attempt at many times the usual use stops once and the card goes to the Bot above", async (t) => {
  const s = await setup(t);
  const id = await s.begin("Compare the suppliers");
  await s.use(id, 9_000_000);
  await s.use(id, 3_000_000, s.ada, true);
  await s.look();
  assert.deepEqual(s.logged, []);
  const card = await companyCard(s.source, id);
  assert.deepEqual([card.status, card.botId], ["ready", s.main]);
  assert.deepEqual(
    [card.ceiling?.stopped?.used, card.ceiling?.stopped?.usual, card.ceiling?.stopped?.toBotId],
    [12_000_000, null, s.main],
  );
  const note = (reader: string, checking = false) => ceilingNote(s.db, id, { reader, checking });
  assert.match(await note(s.main), /12,000,000 tokens[\s\S]*you answer for it/);
  assert.equal(await note(s.bora, true), "", "the Bot that checks the work did not get it");

  s.work.start(id);
  await s.use(id, 90_000_000, s.main);
  await s.look();
  assert.equal((await companyCard(s.source, id)).status, "running", "one card is stopped once");
});

test("a large but normal card and one a person lifted go on", async (t) => {
  const s = await setup(t);
  for (let at = 0; at < CARDS_TO_LEARN; at++) {
    const id = await s.begin(`Month ${at}`);
    await s.use(id, 2_000_000);
    s.work.finish(id, "Done.");
  }
  const large = await s.begin("The whole year");
  await s.use(large, 15_000_000);
  const lifted = await s.begin("Every year");
  await setLifted(s.db, lifted, true, "ece");
  await s.use(lifted, 80_000_000);
  await s.look();
  for (const id of [large, lifted])
    assert.equal((await companyCard(s.source, id)).status, "running");
  assert.equal((await companyCard(s.source, lifted)).ceiling?.lifted, true);
  assert.equal(await ceilingNote(s.db, lifted, { reader: s.ada, checking: false }), "");
  assert.deepEqual(s.logged, []);
});

test("a card that finished while Hermes's answer was lost stays with its Bot", async (t) => {
  const s = await setup(t);
  const id = await s.begin("Compare the suppliers");
  await s.use(id, 12_000_000);
  const { api } = await s.source.hermes();
  const answer = api.request;
  api.request = async (method, path, input) => {
    if (!path.endsWith("/reclaim")) return answer(method, path, input);
    s.work.finish(id, "Done.");
    throw new Error("The connection closed.");
  };
  await s.look();
  const card = await companyCard(s.source, id);
  assert.deepEqual([card.status, card.botId, card.ceiling], ["done", s.ada, undefined]);
  assert.deepEqual(s.logged, []);
});

test("an attempt Hermes does not end is not recorded as stopped", async (t) => {
  const s = await setup(t);
  const id = await s.begin("Compare the suppliers");
  await s.use(id, 12_000_000);
  s.unstoppable.add(id);
  await s.look();
  const card = await companyCard(s.source, id);
  assert.deepEqual([card.status, card.botId, card.ceiling], ["running", s.ada, undefined]);
  assert.equal((await s.db.select().from(cardCeiling))[0]?.stoppedAt, null);
});
