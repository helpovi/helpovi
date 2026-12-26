import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";

import { workClaim } from "@novogent/db/schema/claims";
import { createTestDatabase, type TestDatabase } from "@novogent/db/testing";

import { recordAuthority } from "../access/authority";
import { recordActions } from "../company/actions";
import type { CardView } from "../schemas/board";
import type { ChatEvent, HistoryItem } from "../schemas/chat";
import type { RoutineRun } from "../schemas/routines";
import { ClaimsDesk, type ClaimsSources } from "./desk";
import { claimSentences } from "./find";
import { claimsNote } from "./note";
import { attachClaims, cardClaims, withClaims } from "./show";

let store: TestDatabase;
let answers: Awaited<ReturnType<ClaimsSources["ask"]>>;
let asked: string[][];
let run: RoutineRun;
let card: CardView;
let desk: ClaimsDesk;
beforeEach(() => {
  store = createTestDatabase();
  answers = null;
  asked = [];
  desk = new ClaimsDesk({
    db: store.db,
    ask: async (_bot, { sentences }) => {
      asked.push(sentences);
      return answers;
    },
    runs: async () => [run],
    card: async () => card,
    recordsSince: 0,
    recordsAfter: [0],
  });
});
afterEach(() => store.close());

const NOW = Date.now();
type Call = Partial<Parameters<typeof recordActions>[2]["actions"][number]> & { tool: string };
const record = (call: Call, cards?: ReadonlyMap<string, string>) =>
  recordActions(
    store.db,
    "ada",
    {
      actions: [
        {
          outcome: "ok",
          summary: "",
          reason: null,
          duration_ms: 1,
          at: NOW - 1000,
          session: "chat",
          call: null,
          unattended: false,
          repeat: null,
          ...call,
        },
      ],
    },
    NOW,
    cards,
  );

let row = 0;
/** What the history shows beside a reply whose turn made `call`. */
async function reply(text: string, call?: Call) {
  row += 1;
  const id = `call-${row}`;
  if (call) await record({ ...call, call: id, session: `chat-${row}` });
  const steps = new Map(call ? [[id, call.tool]] : []);
  await desk.lookAtReply("ada", "chat", { rowId: row, text, startedAt: NOW - 2000, steps });
  const item: HistoryItem = {
    kind: "message",
    id: String(row),
    rowId: row,
    role: "assistant",
    text,
    at: NOW,
  };
  const [read] = await attachClaims(store.db, "ada", [item]);
  return read?.kind === "message" ? read.claims : undefined;
}

const MAIL = "mcp__gmail__send_email";

test("a mail said to be sent is confirmed by the send that went through, in both languages", async () => {
  for (const text of ["I sent the mail to Ada.", "Maili Ada'ya gönderdim."]) {
    const [refused] = (await reply(text, { tool: MAIL, outcome: "blocked" })) ?? [];
    assert.deepEqual([refused?.kind, refused?.state, refused?.call], ["sent", "unconfirmed", null]);
    const proof = "https://mail.example.com/m/18c2";
    const [sent] = (await reply(text, { tool: MAIL, summary: "to: ada", proof })) ?? [];
    assert.equal(sent?.state, "proven");
    assert.deepEqual(sent?.call, { tool: MAIL, about: "to: ada", link: proof, number: null });
  }
  assert.deepEqual(asked, [], "the tool's own name settles it");
});

test("words that claim nothing are not marked and ask no model", async () => {
  assert.equal(await reply("Mail is sent through a server, which queues it."), undefined);
  assert.equal(await reply("Shall I send it? I have not sent the mail yet."), undefined);
  assert.equal(await reply("Maili henüz göndermedim, istersen gönderirim."), undefined);
  assert.equal(await reply("I saved the list.", { tool: "write_file" }), undefined);
  assert.deepEqual(asked, []);
  assert.deepEqual(claimSentences("```\nI sent the mail.\n```\n> I sent the mail."), []);
});

test("a sentence no tool name settles is compared by the model, whose silence marks nothing", async () => {
  const command = { tool: "terminal", summary: "command: curl https://api.example.com/book" };
  assert.equal(await reply("I booked the table.", command), undefined);
  answers = [{ n: 1, done: true, call: 1 }];
  assert.equal((await reply("I booked the table.", command))?.[0]?.state, "script");
  answers = [{ n: 1, done: true, call: 0 }];
  assert.equal((await reply("I paid the bill."))?.[0]?.state, "unconfirmed");
  answers = [{ n: 1, done: false, call: 0 }];
  assert.equal(await reply("I paid the bill."), undefined);
});

test("a call whose record never came leaves the reply unmarked", async () => {
  row += 1;
  answers = [{ n: 1, done: true, call: 0 }];
  const heard: number[] = [];
  desk.subscribe("ada", "chat", (rowId) => heard.push(rowId));
  const steps = new Map([["lost", MAIL]]);
  const text = "I sent the mail.";
  await desk.lookAtReply("ada", "chat", { rowId: row, text, startedAt: NOW, steps });
  assert.deepEqual(heard, []);

  await record({ tool: MAIL, call: "kept" });
  const events: ChatEvent[] = [
    { type: "turn.start", at: NOW - 2000 },
    { type: "step.start", id: "kept", tool: MAIL, at: NOW },
    { type: "turn.end", status: "complete", text, assistantRowId: row + 1 },
  ];
  row += 1;
  const streams = [desk.observeTurn("ada", "chat"), desk.observeTurn("ada", "chat")];
  for (const event of events) for (const stream of streams) stream(event);
  await new Promise((resolve) => setTimeout(resolve, 100));
  assert.deepEqual(heard, [row], "every open stream tells of the same end");
});

test("a routine's unconfirmed result is told to its next run once", async () => {
  await record({ tool: MAIL, outcome: "error", session: "run-1", unattended: true });
  run = {
    id: "run-1",
    startedAt: NOW - 5000,
    endedAt: NOW,
    outcome: "ok",
    output: "I sent the report to the team.",
    reason: null,
    decisions: [],
  };
  const routine = { botId: "ada", id: "job1", running: false };
  const lastRun = { at: NOW, outcome: "ok" as const };
  await desk.lookAtRun({ ...routine, lastRun }, NOW);
  assert.deepEqual(await withClaims(store.db, [run]), [run], "its last records may still arrive");
  await desk.lookAtRun({ ...routine, lastRun }, NOW + 60_000);
  const [shown] = await withClaims(store.db, [run]);
  assert.equal(shown?.claims?.[0]?.state, "unconfirmed");

  const next = { kind: "routine", botId: "ada", id: "job1" } as const;
  assert.match(await claimsNote(store.db, { ...next, session: "run-2" }), /I sent the report/);
  assert.match(await claimsNote(store.db, { ...next, session: "run-2" }), /I sent the report/);
  assert.equal(await claimsNote(store.db, { ...next, session: "run-3" }), "");
  assert.equal(await claimsNote(store.db, { ...next, id: "job2", session: "run-4" }), "");
});

test("a finished card is told of in its Bot's next card for the same person only", async () => {
  const cards = new Map([["t_1", "c-1"]]);
  const made = { session: "s-1", unattended: true, card: "t_1" };
  await record({ ...made, tool: MAIL, outcome: "blocked" }, cards);
  await record({ ...made, tool: "kanban_complete" }, cards);
  card = {
    id: "c-1",
    botId: "ada",
    status: "done",
    createdAt: NOW - 9000,
    summary: "I sent the offer to the customer.",
    result: null,
  } as unknown as CardView;
  await desk.lookAtCard("c-1");
  assert.equal((await cardClaims(store.db, "c-1"))?.[0]?.state, "unconfirmed");
  assert.equal((await store.db.select().from(workClaim)).length, 1);

  await recordAuthority(store.db, { kind: "card", cardId: "c-1" }, "ece");
  await recordAuthority(store.db, { kind: "card", cardId: "c-2" }, "bo");
  await recordAuthority(store.db, { kind: "card", cardId: "c-3" }, "ece");
  const told = (id: string) =>
    claimsNote(store.db, { kind: "card", botId: "ada", id, session: `s-${id}` });
  assert.equal(await told("c-2"), "", "another person's card hears nothing of it");
  assert.match(await told("c-3"), /board\.comment \(id c-1\)/);
  assert.equal(await told("c-1"), "");

  card = { ...card, summary: "The offer is a draft in the folder." };
  await desk.lookAtCard("c-1");
  assert.equal(await cardClaims(store.db, "c-1"), null, "a new result drops the old mark");
});
