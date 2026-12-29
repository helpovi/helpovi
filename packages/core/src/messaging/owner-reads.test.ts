import assert from "node:assert/strict";
import { test } from "node:test";

import type { ReadableChat } from "@helpovi/api/schemas/owner-reads";

import { filterReads, readEntries } from "./owner-reads.ts";

const mert = { id: "mert", name: "Mert" };
const chat = (session: string, at: number, people: ReadableChat["people"]): ReadableChat => ({
  session,
  kind: "topic",
  title: `About ${session}`,
  line: null,
  at,
  archived: false,
  people,
});

test("chats and groups come as one list, narrowed by person, Bot and words", () => {
  const all = readEntries(
    [
      { botId: "ada", chats: [chat("pay", 1, [mert]), chat("old", 3, [])] },
      { botId: "bora", chats: [chat("plan", 4, [mert])] },
    ],
    [{ id: "g-1", name: "Launch", at: 2, botIds: ["ada", "bora"], people: [mert] }],
  );
  const keys = (filter: Partial<Parameters<typeof filterReads>[1]>) =>
    filterReads(all, { person: null, bot: null, words: "", ...filter }).map(({ key }) => key);
  assert.deepEqual(keys({}), ["bora/plan", "ada/old", "group/g-1", "ada/pay"]);
  assert.deepEqual(keys({ person: "mert", bot: "ada" }), ["group/g-1", "ada/pay"]);
  assert.deepEqual(keys({ words: "MERT" }), ["bora/plan", "group/g-1", "ada/pay"]);
  assert.deepEqual(keys({ words: "old" }), ["ada/old"]);
});
