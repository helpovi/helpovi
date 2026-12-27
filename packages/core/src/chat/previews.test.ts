import assert from "node:assert/strict";
import { test } from "node:test";

import { handedOverIn } from "./previews.ts";
import type { TimelineEntry } from "./timeline.ts";

const held = (count: number) => ({
  id: "3f0d5b0e-6f5c-4f0e-9d1b-0d6a3c9b7a11",
  count,
  others: 0,
});

const reply = (rowId: number, count: number): TimelineEntry => ({
  kind: "turn",
  id: `row-${rowId}`,
  live: false,
  plan: null,
  links: [],
  status: null,
  startedAt: rowId,
  endedAt: rowId,
  groups: [
    {
      kind: "text",
      id: `text-${rowId}`,
      text: "Done",
      rowId,
      streaming: false,
      files: [
        {
          kind: "file",
          name: "plan.html",
          path: "/work/plan.html",
          folderPath: "bots/ada/plan.html",
          size: 10,
          versions: held(count),
        },
      ],
    },
  ],
});

test("an open file names the newest reply that handed it over, and another file names none", () => {
  const entries = [reply(1, 1), reply(2, 2)];
  assert.deepEqual(handedOverIn(entries, { kind: "folder", path: "bots/ada/plan.html" }), {
    versions: held(2),
    rowId: 2,
  });
  assert.equal(handedOverIn(entries, { kind: "chat", path: "/work/plan.html" })?.rowId, 2);
  assert.equal(handedOverIn(entries, { kind: "folder", path: "bots/ada/other.html" }), null);
});
