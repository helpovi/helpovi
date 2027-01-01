import assert from "node:assert/strict";
import { test } from "node:test";

import { parsePluginsSearch, pluginFilterOf } from "./plugins-search.ts";

test("the address of the plugins page reads the same on the web and on a phone", () => {
  const web = parsePluginsSearch({ q: "mail", reviewed: true, plugin: "mail-tools" });
  assert.deepEqual(web, parsePluginsSearch({ q: "mail", reviewed: "true", plugin: "mail-tools" }));
  assert.deepEqual(pluginFilterOf(web), { query: "mail", category: undefined, reviewed: true });
});

test("a value the page does not know is left out", () => {
  const read = parsePluginsSearch({ view: "other", reviewed: "no", plugin: "../etc" });
  assert.deepEqual([read.view, read.reviewed, read.plugin], [undefined, undefined, undefined]);
});
