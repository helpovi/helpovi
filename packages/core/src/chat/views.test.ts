import assert from "node:assert/strict";
import { test } from "node:test";

import { markdownReport, parseMarkdown, plainText } from "./markdown.ts";
import { viewVersionAt } from "./views.ts";

test("a view fence carries its data to the tree and the report, and a broken one says why", () => {
  const source =
    'Clicks this week.\n\n```view ad-results\n{"clicks": 1830}\n```\n\n```view Ad_Results\n{}\n```\n\n```view funnel\n{clicks\n```';
  const tree = parseMarkdown(source);
  const views = tree.filter((block) => block.t === "view");
  assert.deepEqual(views[0], {
    t: "view",
    name: "ad-results",
    data: { clicks: 1830 },
    problem: null,
  });
  assert.match(views[1]?.problem ?? "", /names no view/);
  assert.match(views[2]?.problem ?? "", /holds no JSON/);
  assert.equal(markdownReport(source).views.length, 3);
  assert.equal(plainText(tree.slice(0, 2)), "Clicks this week.\n\nclicks: 1830");
});

test("a view fence the Bot is still writing has no problem until it is closed or the reply ends", () => {
  const started = 'Clicks.\n\n```view ad-results\n{"clicks": 18';
  const block = (source: string, writing: boolean) =>
    parseMarkdown(source, writing).find((each) => each.t === "view");
  assert.deepEqual(block(started, true), {
    t: "view",
    name: "ad-results",
    data: null,
    problem: null,
    writing: true,
  });
  assert.match(block(started, false)?.problem ?? "", /holds no JSON/);
  assert.deepEqual(block(`${started}30}\n\`\`\``, true)?.data, { clicks: 1830 });
  assert.match(block(`${started}\n\`\`\``, true)?.problem ?? "", /holds no JSON/);
});

test("a reply draws with the version live when it was written, and with none after a removal", () => {
  const history = [
    { id: "v1", at: 100, removed: false },
    { id: "v2", at: 200, removed: false },
    { id: "v3", at: 300, removed: true },
  ];
  assert.equal(viewVersionAt(history, 150), "v1");
  assert.equal(viewVersionAt(history, 250), "v2");
  assert.equal(viewVersionAt(history, 350), null);
  // A clock behind the server's stamps a reply before the view it draws with.
  assert.equal(viewVersionAt(history, 50), "v1");
  assert.equal(viewVersionAt([], 50), null);
});
