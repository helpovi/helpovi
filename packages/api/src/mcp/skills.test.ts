import assert from "node:assert/strict";
import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import { READ_FIRST } from "../bot-action-lines";
import { appRouter } from "../routers";
import { assistantActions, findAssistantActions } from "./actions";
import { ENTRY_SKILL, GUIDE_SKILL, skillLibrary } from "./skills";

const PLUGIN = join(import.meta.dirname, "../../../../hermes-plugin");
const warnings: string[] = [];
const library = await skillLibrary(PLUGIN, (problem) => warnings.push(problem));
const catalog = assistantActions(appRouter);

test("an assistant is offered its own guide first and every skill the Bots have", () => {
  const folders = readdirSync(join(PLUGIN, "skills"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name }) => name);
  assert.equal(library.entries[0]?.name, ENTRY_SKILL);
  assert.deepEqual(
    library.entries.map(({ name }) => name).toSorted(),
    [ENTRY_SKILL, ...folders].toSorted(),
  );
  assert.deepEqual(warnings, []);
});

test("what the assistants' guide names is there for an assistant", async () => {
  const text = (await library.read(ENTRY_SKILL)) ?? "";
  const actions = [...text.matchAll(/`([a-z]\w*(?:\.[a-z]\w*)+)`/g)]
    .map(([, name = ""]) => name)
    .filter((name) => name.split(".")[0]! in appRouter);
  assert.ok(actions.length > 5);
  assert.deepEqual(
    actions.filter((name) => !("action" in (catalog.get(name) ?? {}))),
    [],
  );
  const named = [...text.matchAll(/`(references\/[\w-]+\.md)`/g)].map(([, file = ""]) => file);
  assert.ok(named.length > 10);
  for (const file of [...named, ...Object.values(READ_FIRST)])
    assert.ok(await library.read(GUIDE_SKILL, file), `${file} of the guide`);
});

test("a skill gives its own files and nothing beside them", async () => {
  assert.match((await library.read("messages")) ?? "", /^---\nname: messages\n/);
  for (const file of ["../messages/SKILL.md", "../../plugin.yaml", "/etc/hosts", "references"])
    assert.equal(await library.read(GUIDE_SKILL, file), null, file);
  assert.equal(await library.read("..", "plugin.yaml"), null);
});

test("an action whose input cannot say enough names the file to open", () => {
  const found = JSON.stringify(findAssistantActions("publish an app"));
  assert.match(found, /"read":\{"skill":"guide","file":"references\/apps\.md"\}/);
});

test("a plugin folder without skills offers none", async () => {
  const empty = mkdtempSync(join(tmpdir(), "helpovi-skills-"));
  try {
    assert.deepEqual((await skillLibrary(empty)).entries, []);
  } finally {
    rmSync(empty, { recursive: true, force: true });
  }
});
