import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { setTimeout as pause } from "node:timers/promises";

import { user } from "@helpovi/db/schema/auth";
import { wentOn, type CarryAim } from "@helpovi/db/schema/carry-on";
import { createTestDatabase, type TestDatabase } from "@helpovi/db/testing";

import { readCarryMark } from "../company/decision-mark";
import { streamFrom } from "../live/stream";
import type { ChatEvent } from "../schemas/chat";
import { AIM_ROUNDS, CarryOnDesk, type AimCheck } from "./desk";
import type { Ending } from "./ending";
import { waitsFor } from "./waits";

// A reply that stopped halfway, through the desk the sends and the chat's events drive: when it
// waits, when the Bot goes on with it by itself, and what ends that.

const HOUR = 60 * 60_000;
const chat = { botId: "ada", topic: null };

let store: TestDatabase;
let at: number;
let may: "go" | "held" | "gone";
let ending: Ending;
let sent: { userId: string; text: string }[];
let listeners: Set<(event: ChatEvent) => void>;
/** What the model says of a turn that ended, the replies it was asked about and the starts counted. */
let goesOn: boolean | Promise<boolean>;
let asked: { text: string; open: string[] }[];
let admits: boolean;
let starts: string[];
/** What each check of a reply against its lines finds, in turn, and what it was asked. */
let checks: (AimCheck | null)[];
let judgedOf: { text: string; aim: CarryAim }[];
let desk: CarryOnDesk;

const open = () =>
  new CarryOnDesk({
    db: store.db,
    follow: (_chat, signal) =>
      streamFrom<ChatEvent>(
        (listener) => {
          listeners.add(listener);
          return () => void listeners.delete(listener);
        },
        signal,
        [{ type: "sync", running: false }],
      ),
    may: async () => may,
    ending: async () => ending,
    send: async ({ userId }, text) => void sent.push({ userId, text }),
    announced: async (_turn, reply) => {
      asked.push(reply);
      return goesOn;
    },
    judged: async (_turn, reply) => {
      judgedOf.push(reply);
      return checks.shift() ?? null;
    },
    admit: async (_botId, start) => {
      starts.push(start);
      return admits;
    },
    now: () => at,
  });

beforeEach(async () => {
  store = createTestDatabase();
  await store.db.insert(user).values({ id: "user-1", name: "Deniz", email: "deniz@example.test" });
  at = Date.UTC(2026, 11, 2, 9, 0);
  may = "go";
  ending = { kind: "ended" };
  sent = [];
  listeners = new Set();
  goesOn = false;
  asked = [];
  admits = true;
  starts = [];
  checks = [];
  judgedOf = [];
  desk = open();
  await desk.start();
});
afterEach(() => {
  desk.stop();
  store.close();
});

const say = (event: ChatEvent) => {
  for (const listener of listeners) listener(event);
};

async function until(holds: () => boolean): Promise<void> {
  for (let tries = 0; !holds(); tries += 1) {
    assert.ok(tries < 400, "it did not come to that");
    await pause(5);
  }
}

const begins = () => say({ type: "turn.start", at, by: { id: "person:user-1", name: "Deniz" } });
const endsAtLimit = (resetsAt: number) =>
  say({
    type: "turn.end",
    status: "error",
    text: "",
    failure: { layer: "provider", code: "rate_limit", resetsAt },
  });
const state = () => desk.current(chat)?.state;

/** A person's message whose reply a limit stops until `resetsAt`. */
async function stoppedUntil(resetsAt: number): Promise<void> {
  await desk.wrote(chat);
  begins();
  endsAtLimit(resetsAt);
  await until(() => state() !== undefined);
}

/** The server starts again, `later` ms on. */
async function restarted(later: number): Promise<void> {
  desk.stop();
  at += later;
  desk = open();
  await desk.start();
}

test("a reply a limit stopped goes on by itself once the limit ended, in the person's name", async () => {
  await stoppedUntil(at + HOUR);
  const carry = desk.current(chat);
  assert.equal(carry?.state, "waiting");
  assert.equal(carry?.by, "person:user-1");
  assert.ok((carry?.until ?? 0) > at + HOUR, "it starts a little after the limit");
  assert.equal(waitsFor(store.db, "user-1").get("ada"), carry?.until);

  await restarted(HOUR + 2 * 60_000);
  await until(() => sent.length === 1);
  assert.equal(sent[0]?.userId, "user-1");
  assert.equal(readCarryMark(sent[0]?.text ?? ""), "limit");
  assert.equal(state(), "running");
  assert.equal(waitsFor(store.db, "user-1").size, 0);
  begins();
  say({ type: "turn.end", status: "complete", text: "Done." });
  await until(() => state() === undefined);
  await restarted(HOUR);
  assert.equal(desk.current(chat), null);
  assert.equal(sent.length, 1);
});

test("a person's own message replaces the wait, and no second turn follows it", async () => {
  await stoppedUntil(at + HOUR);
  await desk.wrote(chat);
  assert.equal(desk.current(chat), null);
  begins();
  say({ type: "turn.end", status: "complete", text: "Done." });
  await restarted(2 * HOUR);
  await pause(20);
  assert.equal(sent.length, 0);
});

test("a paused workspace starts nothing, and the reply waits for a person", async () => {
  await stoppedUntil(at + HOUR);
  may = "held";
  await restarted(2 * HOUR);
  await until(() => state() === "offered");
  assert.equal(sent.length, 0);
  const id = desk.current(chat)?.id ?? "";
  assert.equal(await desk.goOn(chat, id), false);
  may = "go";
  assert.equal(await desk.goOn(chat, id), true);
  assert.equal(sent.length, 1);
});

test("a limit more than a day long waits for a person, who can have it go on when it renews", async () => {
  await stoppedUntil(at + 48 * HOUR);
  const carry = desk.current(chat);
  assert.equal(carry?.state, "offered");
  assert.equal(await desk.goOn(chat, "another"), false);
  assert.equal(await desk.goOn(chat, carry?.id ?? ""), true);
  assert.equal(state(), "waiting");
  // The same press on another device starts nothing before the limit ends.
  assert.equal(await desk.goOn(chat, carry?.id ?? ""), true);
  assert.equal(state(), "waiting");
  assert.equal(sent.length, 0);
  assert.equal(await desk.end(chat, carry?.id ?? ""), true);
  assert.equal(desk.current(chat), null);
});

test("the third attempt that meets the limit again is the last", async () => {
  await stoppedUntil(at + HOUR);
  for (const attempt of [1, 2, 3]) {
    await restarted(2 * HOUR);
    await until(() => sent.length === attempt);
    begins();
    endsAtLimit(at + HOUR);
    await until(() => state() !== "running");
  }
  assert.equal(state(), "gaveUp");
});

test("a failure with no end named, and a call, leave nothing to go on with", async () => {
  await desk.wrote(chat);
  begins();
  say({
    type: "turn.end",
    status: "error",
    text: "",
    failure: { layer: "provider", code: "rate_limit" },
  });
  await pause(20);
  assert.equal(desk.current(chat), null);
  await desk.wrote(chat, { call: true });
  begins();
  endsAtLimit(at + HOUR);
  await pause(20);
  assert.equal(desk.current(chat), null);
});

test("a call that cuts into a reply that goes on takes its place, and the chat stops saying so", async () => {
  await stoppedUntil(at + HOUR);
  await restarted(2 * HOUR);
  await until(() => sent.length === 1);
  begins();
  await pause(20);
  assert.equal(state(), "running");
  await desk.wrote(chat, { call: true });
  say({ type: "turn.end", status: "interrupted", text: "" });
  begins();
  await until(() => state() === undefined);
  endsAtLimit(at + HOUR);
  await pause(20);
  assert.equal(desk.current(chat), null);
});

test("a turn the server starts by itself waits out a limit, and a send that fails loses no reply", async () => {
  await desk.expects(chat);
  begins();
  endsAtLimit(at + HOUR);
  await until(() => state() === "waiting");
  const owed = desk.current(chat)?.id;
  // The turn announced here never comes.
  await desk.expects(chat);
  assert.equal(desk.current(chat)?.id, owed);
  await restarted(2 * HOUR);
  await until(() => sent.length === 1);
});

test("a wait in a chat that was deleted ends, and no roster names it", async () => {
  await stoppedUntil(at + HOUR);
  await desk.removed(chat);
  assert.equal(desk.current(chat), null);
  assert.equal(waitsFor(store.db, "user-1").size, 0);
  await restarted(2 * HOUR);
  await pause(20);
  assert.equal(sent.length, 0);
});

const ANNOUNCED = "Şimdi raporu hazırlıyorum.";
const says = (text: string) => say({ type: "turn.end", status: "complete", text });

test("a reply that only announced its next step goes on by itself, twice at most", async () => {
  goesOn = true;
  await desk.wrote(chat);
  begins();
  const plan = [
    { id: "1", text: "Read the numbers", status: "completed" as const },
    { id: "2", text: "Write the report", status: "pending" as const },
  ];
  say({ type: "plan", items: plan, revision: 1 });
  for (const time of [1, 2]) {
    says(ANNOUNCED);
    await until(() => state() === "waiting");
    assert.equal(desk.current(chat)?.reason, "announced");
    assert.equal(sent.length, time - 1);
    await restarted(10_000);
    await until(() => sent.length === time);
    assert.equal(readCarryMark(sent.at(-1)?.text ?? ""), "announced");
    begins();
  }
  assert.deepEqual(asked[0], { text: ANNOUNCED, open: ["Write the report"] });
  says(ANNOUNCED);
  await until(() => state() === "gaveUp");
  assert.equal(sent.length, 2);
  assert.equal(new Set(starts).size, 2, "each counts as a start of its own");
  assert.equal((await store.db.select().from(wentOn)).length, 2);

  // A person who says go on gets both tries back.
  assert.equal(await desk.goOn(chat, desk.current(chat)?.id ?? ""), true);
  begins();
  says(ANNOUNCED);
  await until(() => state() === "waiting");
  goesOn = false;
  await restarted(10_000);
  await until(() => sent.length === 4);
  begins();
  says("The report is ready.");
  await until(() => state() === undefined);
});

test("a finished reply, work handed over and helpers still out start nothing", async () => {
  await desk.wrote(chat);
  begins();
  says("The report is ready.");
  await until(() => asked.length === 1);
  goesOn = true;
  begins();
  say({ type: "step.start", id: "s1", tool: "assign_work", at });
  say({ type: "step.end", id: "s1", ok: true });
  says("Bora is writing it now.");
  begins();
  say({ type: "helper", id: "h1", goal: "Read", index: 0, count: 1, status: "running" });
  says(ANNOUNCED);
  await pause(20);
  assert.equal(asked.length, 1);
  assert.equal(desk.current(chat), null);
  assert.equal(sent.length, 0);
});

test("a message a person sends while the end is looked at takes the place of going on", async () => {
  const answer = Promise.withResolvers<boolean>();
  goesOn = answer.promise;
  await desk.wrote(chat);
  begins();
  says(ANNOUNCED);
  await until(() => asked.length === 1);
  await desk.wrote(chat);
  answer.resolve(true);
  await pause(20);
  assert.equal(desk.current(chat), null);
});

test("at the owners' limit an announced step waits for a person", async () => {
  goesOn = true;
  admits = false;
  await desk.wrote(chat);
  begins();
  says(ANNOUNCED);
  await until(() => state() === "waiting");
  await restarted(10_000);
  await until(() => state() === "offered");
  assert.equal(sent.length, 0);
  assert.equal(await desk.goOn(chat, desk.current(chat)?.id ?? ""), true);
  assert.equal(sent.length, 1);
});

/** Hermes restarted under the running reply;`later`: ms until it was back and closed it. */
function cut(id: string, later = 0): void {
  at += later;
  ending = { kind: "cut", id, at, restarted: true, step: null };
  say({ type: "turn.end", status: later ? "complete" : "interrupted", text: "" });
}

test("a reply a restart cut off goes on by itself, twice at most", async () => {
  await desk.wrote(chat);
  begins();
  for (const attempt of [1, 2]) {
    cut(`row-${attempt}`);
    await until(() => state() === "waiting");
    assert.equal(desk.current(chat)?.reason, "restart");
    await restarted(60_000);
    await until(() => sent.length === attempt);
    begins();
  }
  cut("row-3");
  await until(() => state() === "gaveUp");
  assert.equal(sent.length, 2);
});

test("after a step that may have reached somebody outside only a person has it go on", async () => {
  await desk.wrote(chat);
  begins();
  say({ type: "step.start", id: "s1", tool: "gmail_send_email", at });
  cut("row-1");
  await until(() => state() === "uncertain");
  assert.equal(desk.current(chat)?.step?.tool, "gmail_send_email");
  await restarted(60_000);
  await pause(20);
  assert.equal(sent.length, 0);
  assert.equal(await desk.goOn(chat, desk.current(chat)?.id ?? ""), true);
  assert.match(sent[0]?.text ?? "", /gmail_send_email/);
});

test("a reply cut off long ago waits for a person, and one a person stopped does not go on", async () => {
  await desk.wrote(chat);
  begins();
  // The start is kept before the clock moves on.
  await pause(20);
  cut("row-1", HOUR);
  await until(() => state() === "offered");
  await desk.wrote(chat);
  assert.equal(desk.current(chat), null);
  begins();
  ending = { kind: "ended" };
  say({ type: "turn.end", status: "interrupted", text: "" });
  await restarted(60_000);
  await pause(20);
  assert.equal(desk.current(chat), null);
  assert.equal(sent.length, 0);
});

const LINES = [
  "The price list is a file in the working folder",
  "Each of the 40 products has a price",
];
const states = () => desk.aims(chat, "user-1", { work: "Price list", lines: LINES });
/** A person's message whose Bot states what done means, and the reply it ends its turn with. */
async function statedThenSays(text: string, found: AimCheck | null): Promise<void> {
  await desk.wrote(chat);
  begins();
  await until(() => state() === undefined && desk.current(chat) === null);
  await pause(20);
  assert.equal(await states(), true);
  checks.push(found);
  says(text);
}

test("work whose Bot stated what done means goes on until a check finds every line met", async () => {
  assert.equal(await states(), false, "no turn of a person runs yet");
  await statedThenSays("The file is written.", { met: [1], moved: true, person: false });
  assert.equal(await desk.aims(chat, "user-2", { work: "Other", lines: ["x"] }), false);
  await until(() => state() === "waiting");
  assert.equal(desk.current(chat)?.reason, "unfinished");
  await restarted(10_000);
  await until(() => sent.length === 1);
  assert.equal(sent[0]?.userId, "user-1");
  assert.equal(readCarryMark(sent[0]?.text ?? ""), "unfinished");
  assert.ok(sent[0]?.text.includes(JSON.stringify(LINES[1])), "the open line is named");
  assert.ok(!sent[0]?.text.includes(LINES[0] ?? ""), "the met one is not");
  begins();
  await pause(20);
  // Lines stated again while it already goes on change nothing.
  assert.equal(await desk.aims(chat, "user-1", { work: "Price list", lines: ["Anything"] }), true);
  checks.push({ met: [1, 2], moved: true, person: false });
  says("All 40 products have a price now.");
  await until(() => judgedOf.length === 2);
  assert.deepEqual(judgedOf[1]?.aim, { work: "Price list", lines: LINES, met: [1], rounds: 1 });
  await until(() => desk.current(chat) === null);
  assert.equal(sent.length, 1);
  assert.deepEqual(asked, [], "the check of the lines takes the place of the other one");
});

test("a turn that brings the work no closer ends it, and so do the person's part and Stop", async () => {
  await statedThenSays("Started.", { met: [], moved: true, person: false });
  await until(() => state() === "waiting");
  await restarted(10_000);
  await until(() => sent.length === 1);
  begins();
  checks.push({ met: [], moved: false, person: false });
  says("Still at it.");
  await until(() => state() === "gaveUp");
  assert.equal(desk.current(chat)?.reason, "unfinished");
  await restarted(60_000);
  await pause(20);
  assert.equal(sent.length, 1, "nothing more starts by itself");

  // What only the person can give, and a check that says nothing clear, leave the reply as the answer.
  for (const found of [{ met: [1], moved: true, person: true }, null]) {
    await statedThenSays("I need your sign-in for the shop.", found);
    await until(() => judgedOf.length > 0 && desk.current(chat) === null);
    judgedOf = [];
  }

  await statedThenSays("Started.", { met: [], moved: true, person: false });
  await until(() => state() === "waiting");
  await restarted(10_000);
  await until(() => sent.length === 2);
  begins();
  say({ type: "turn.end", status: "interrupted", text: "" });
  await until(() => desk.current(chat) === null);
  await restarted(60_000);
  await pause(20);
  assert.equal(sent.length, 2, "a turn the person stopped does not go on");
});

test("it goes on a set number of times at most, each a start counted against the owners' limit", async () => {
  await statedThenSays("Started.", { met: [], moved: true, person: false });
  for (let round = 1; round <= AIM_ROUNDS; round += 1) {
    await until(() => state() === "waiting");
    await restarted(10_000);
    await until(() => sent.length === round);
    begins();
    checks.push({ met: [], moved: true, person: false });
    says("A little further.");
  }
  await until(() => state() === "gaveUp");
  assert.equal(sent.length, AIM_ROUNDS);
  assert.equal(new Set(starts).size, AIM_ROUNDS);

  admits = false;
  await statedThenSays("Started.", { met: [], moved: true, person: false });
  await until(() => state() === "waiting");
  await restarted(10_000);
  await until(() => state() === "offered");
  assert.equal(sent.length, AIM_ROUNDS);
});
