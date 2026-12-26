import assert from "node:assert/strict";
import { test } from "node:test";

import type { z } from "zod";

import type { HermesApi } from "./api";
import { failedCards } from "./card-failures";

const WALL = "pid 7 exited rate-limited (quota wall) — requeued without counting a failure";

/** A Hermes with one card of ada's, whose newest attempt ran in the session `worker`. */
const hermes = (events: { kind: string; payload?: object }[], last: object) =>
  ({
    request: <T>(_method: string, path: string, { schema }: { schema: z.ZodType<T> }) => {
      const task = {
        id: "t_1",
        title: "Offer",
        assignee: "ada",
        status: "ready",
        last_failure_error: WALL,
      };
      const answers: Record<string, object> = {
        "/api/plugins/kanban/board": { columns: [{ name: "ready", tasks: [task] }] },
        "/api/plugins/kanban/tasks/t_1": {
          task,
          comments: [],
          events: events.map((event, id) => ({ id, created_at: 100 + id, ...event })),
          links: { parents: [], children: [] },
          link_tasks: [],
        },
        "/api/sessions/worker/messages": { messages: [{ role: "assistant", ...last }] },
      };
      return Promise.resolve(schema.parse(answers[path]));
    },
  }) as unknown as HermesApi;

const attempt = [
  { kind: "claimed" },
  { kind: "owner_admitted", payload: { session_id: "worker" } },
  { kind: "rate_limited" },
  { kind: "respawn_guarded", payload: { reason: "rate_limit_cooldown" } },
];
const refused = {
  content: "This turn did not complete.",
  display_kind: "failed_turn",
  display_metadata: {
    error_surface: { layer: "billing", code: "billing", provider: "openai", model: "m" },
  },
};

test("a card that ran into an empty account says so, where the board only names a limit", async () => {
  const [found, ...more] = await failedCards(hermes(attempt, refused), "ada");
  assert.deepEqual(more, []);
  assert.deepEqual(found, {
    card: "t_1",
    at: 102_000,
    failure: { layer: "billing", code: "billing", provider: "openai", model: "m" },
    reason: WALL,
  });
  assert.deepEqual(await failedCards(hermes(attempt, refused), "bora"), []);
});

test("a card that asked something after an earlier failure did not fail", async () => {
  const asked = [...attempt, { kind: "claimed" }, { kind: "blocked", payload: { reason: "Who?" } }];
  assert.deepEqual(await failedCards(hermes(asked, refused), "ada"), []);
});

test("a failure whose session names no cause is told without one", async () => {
  const [found] = await failedCards(hermes(attempt, { content: "I will start." }), "ada");
  assert.equal(found?.failure, null);
});
