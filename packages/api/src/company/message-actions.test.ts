import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test, type TestContext } from "node:test";

import { ChatBusy, HermesHub, type TranscriptRow } from "@helpovi/hermes";
import { ORPCError } from "@orpc/server";

import { connectionLive } from "../live/bot-live";
import type { ChatEvent } from "../schemas/chat";
import { executeMessage } from "./message-actions";

const deniz = { id: "person:u1", name: "Deniz" };

/** One Bot's chat whose stored rows and running turn the test sets; it records what was asked. */
function chat(t: TestContext, rows: TranscriptRow[], running: string | null = null) {
  const hub = new HermesHub({ install: { home: "unused", bin: "unused", agentDir: "unused" } });
  t.after(() => hub.close());
  const bot = hub.bot("ada");
  const did: string[] = [];
  const heard = new Set<(event: unknown) => void>();
  Object.assign(bot, {
    subscribe: (listener: (event: unknown) => void) => {
      heard.add(listener);
      return () => heard.delete(listener);
    },
    belongsTo: () => true,
    open: async () => ({ sessionId: "s1", pending: { queued: [], started: [], lost: [] } }),
    openAsks: () => [],
    chatInfo: async () => ({}),
    queueState: async () => ({ running: false, queued: [], started: [], lost: [] }),
    readControl: async () => ({ goal: null, loop: null }),
    runningSubmission: async () => running,
    history: async () => ({ rows, nextCursor: null }),
    send: async () => {
      did.push("send");
      return { queued: false, admissionId: null };
    },
    control: async (what: string, how: string) => did.push(`${what} ${how}`),
    interrupt: async () => did.push("interrupt"),
    runningHelpers: async () => ["h1"],
    interruptHelper: async (id: string) => did.push(`interrupt ${id}`),
    runningProcesses: async () => [{ session_id: "job", status: "running" }],
    killProcess: async (id: string) => did.push(`kill ${id}`),
  });
  // Hermes continues none of them later.
  Object.assign(hub.api, { request: async () => ({ helpers: [] }) });
  return { hub, did, tell: (event: unknown) => heard.forEach((listener) => listener(event)) };
}

const said = (rowId: number, by: string): TranscriptRow => ({
  role: "user",
  row_id: rowId,
  display_metadata: { submission_id: `${by}/${rowId}` },
});

test("a person edits their own message, never one that another person's words follow", async (t) => {
  const resend = (hub: HermesHub, rowId: number) =>
    executeMessage(
      hub,
      "ada",
      { op: "resend", topic: "t1", author: deniz, text: "Again", rowId },
      randomUUID(),
    );
  const { hub, did } = chat(t, [said(1, "person:u1"), said(2, "person:u2"), said(3, "person:u1")]);
  const forbidden = (error: unknown) => error instanceof ORPCError && error.code === "FORBIDDEN";
  await assert.rejects(resend(hub, 1), forbidden);
  await assert.rejects(resend(hub, 2), forbidden);
  assert.deepEqual(did, []);
  assert.deepEqual(await resend(hub, 3), { op: "resend", accepted: true });
  assert.deepEqual(did, ["send"]);
});

test("a message that failed goes when the person sends it again, and one that went goes once", async (t) => {
  const { hub, did } = chat(t, []);
  const bot = hub.bot("ada");
  const { send } = bot;
  Object.assign(bot, { send: async () => Promise.reject(new Error("Hermes is away.")) });
  const operation = randomUUID();
  const input = { topic: "t1", author: deniz, text: "Hello", clientId: "m1" };
  const again = () =>
    executeMessage(hub, "ada", { op: "send", input, body: input.text }, operation);
  await assert.rejects(again(), /away/);
  Object.assign(bot, { send });
  assert.deepEqual(await again(), { op: "send", sent: { mode: "sent" } });
  await again();
  assert.deepEqual(did, ["send"]);
});

test("a lost conversation of one's own stops whole; a shared one only for its own turn", async (t) => {
  const withdraw = (hub: HermesHub, own: boolean) =>
    executeMessage(
      hub,
      "ada",
      { op: "withdraw", topic: "t1", author: deniz.id, own },
      randomUUID(),
    );
  const mine = chat(t, []);
  await withdraw(mine.hub, true);
  assert.deepEqual(mine.did, ["loop clear", "goal clear", "interrupt", "kill job"]);

  const theirs = chat(t, [], "person:u2/a");
  await withdraw(theirs.hub, false);
  assert.deepEqual(theirs.did, []);
  const shared = chat(t, [], "person:u1/a");
  await withdraw(shared.hub, false);
  assert.deepEqual(shared.did, ["interrupt"]);
});

test("a chat started afresh is empty in every app, and one at work stands as it is", async (t) => {
  const { hub } = chat(t, []);
  const bot = hub.bot("ada");
  const heard: ChatEvent[] = [];
  connectionLive(hub, bot, "t1").subscribe((event) => heard.push(event));
  const start = () => executeMessage(hub, "ada", { op: "startFresh", topic: "t1" }, randomUUID());
  bot.startFresh = async () => undefined;
  assert.deepEqual(await start(), { op: "startFresh", started: true });
  assert.ok(heard.some((event) => event.type === "info" && event.contextPercent === 0));
  assert.ok(heard.some((event) => event.type === "control" && event.goal === null));
  assert.equal(heard.at(-1)?.type, "refresh");
  heard.length = 0;
  bot.startFresh = async () => Promise.reject(new ChatBusy("t1"));
  assert.deepEqual(await start(), { op: "startFresh", started: false });
  assert.ok(!heard.some((event) => event.type === "refresh"));
});

test("a stop ends the reply being written, and the helpers still out once no reply is", async (t) => {
  const { hub, did, tell } = chat(t, []);
  const stop = () => executeMessage(hub, "ada", { op: "stop", topic: "t1" }, randomUUID());
  await stop();
  const helper = { type: "helper", goal: "Read", index: 0, count: 2 };
  tell({ type: "turn.start" });
  tell({ ...helper, id: "h1", phase: "start" });
  tell({ ...helper, id: "h2", phase: "complete", status: "completed" });
  did.length = 0;
  await stop();
  assert.deepEqual(did, ["interrupt"]);
  tell({ type: "turn.complete", status: "complete", text: "Sent" });
  did.length = 0;
  // A call stops only the reply it talks over, even one that just ended; its jobs go on.
  const turnOnly = { op: "stop", topic: "t1", turnOnly: true } as const;
  await executeMessage(hub, "ada", turnOnly, randomUUID());
  assert.deepEqual(did, ["interrupt"]);
  did.length = 0;
  await stop();
  assert.deepEqual(did, ["interrupt", "interrupt h1"]);
  // Hermes wakes the Bot with what the stopped helpers had; it does not start over.
  did.length = 0;
  tell({ type: "turn.start", origin: "async_delegation_complete" });
  assert.deepEqual(did, ["interrupt"]);
  tell({ type: "turn.complete", status: "interrupted", text: "" });
  tell({ type: "turn.start", origin: "goal" });
  assert.deepEqual(did, ["interrupt"], "a turn of another kind goes on");
});
