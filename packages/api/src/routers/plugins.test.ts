import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import { createTestDatabase } from "@helpovi/db/testing";
import { HermesHub } from "@helpovi/hermes";
import { call } from "@orpc/server";

import { testPerson } from "../access/access.fixtures";
import { botIdOf } from "../company/identity";
import { bindTestProfiles } from "../company/identity.fixtures";
import type { Context } from "../context";
import { pluginsRouter as router } from "./plugins";

const entry = (name: string, category: string, tier = "community") => ({
  name,
  category,
  tier,
  sha: "0123456789abcdef",
  image: `https://raw.githubusercontent.com/acme/${name}/a.png`,
});
const CATALOG = [
  entry("notes", "tools"),
  entry("notes-plus", "tools", "verified"),
  entry("notes-voice", "voice"),
  entry("theme", "desktop"),
];

async function open(t: { after: (fn: () => Promise<void>) => void }) {
  const home = await mkdtemp(join(tmpdir(), "plugins-router-"));
  const bin = join(home, "hermes");
  await writeFile(bin, `#!/bin/sh\nprintf '%s' '${JSON.stringify({ results: CATALOG })}'\n`, {
    mode: 0o755,
  });
  const store = createTestDatabase();
  const hub = new HermesHub({ install: { bin, agentDir: home, home } });
  t.after(async () => {
    hub.close();
    store.close();
    await rm(home, { recursive: true, force: true });
  });
  await bindTestProfiles(store.db, hub, ["default", "ada", "bora"]);
  const as = async (id: string, options: Parameters<typeof testPerson>[2]) => {
    const session = await testPerson(store.db, id, options);
    return {
      context: { db: store.db, trustedOrigins: [], hermes: async () => hub, session } as Context,
    };
  };
  return { hub, as };
}

test("the catalog comes a page at a time, narrowed by words, kind and who checked it", async (t) => {
  const { as } = await open(t);
  const someone = await as("someone", {});
  const first = await call(router.catalog, { limit: 2 }, someone);
  assert.deepEqual([first.total, first.next], [3, 2]);
  assert.equal(first.plugins[0]?.name, "notes-plus", "what Hermes checked comes first");
  assert.equal(first.plugins[0]?.image, "/plugin-images/notes-plus/0?v=0123456789ab");
  const rest = await call(router.catalog, { limit: 2, offset: 2 }, someone);
  assert.deepEqual([rest.plugins.length, rest.next], [1, null]);

  const voice = await call(router.catalog, { query: "notes", category: "voice" }, someone);
  assert.deepEqual(
    voice.plugins.map(({ name }) => name),
    ["notes-voice"],
  );
  assert.deepEqual(voice.categories, [
    { name: "tools", count: 2 },
    { name: "voice", count: 1 },
  ]);
  assert.equal((await call(router.catalog, { reviewed: true }, someone)).total, 1);
  await assert.rejects(call(router.entry, { name: "theme" }, someone), { code: "NOT_FOUND" });
});

test("what is installed covers the caller's own Bots, and one out of reach says so", async (t) => {
  const { hub, as } = await open(t);
  Object.assign(hub.bot("ada"), {
    call: async (
      _method: string,
      _params: unknown,
      schema: { parse: (value: unknown) => unknown },
    ) =>
      schema.parse({
        plugins: [
          { name: "notes_plus", source: "user", status: "enabled", catalog_name: "notes-plus" },
          { name: "gone", source: "user", status: "disabled", catalog_name: "gone" },
          { name: "helpovi", source: "user", status: "enabled" },
        ],
      }),
  });
  Object.assign(hub.bot("bora"), {
    call: async () => {
      throw new Error("offline");
    },
  });
  const [ada, bora] = [botIdOf(hub, "ada"), botIdOf(hub, "bora")];
  const mine = await call(router.installed, undefined, await as("one", { on: [ada] }));
  assert.deepEqual(
    mine.map(({ botId, plugins }) => [
      botId,
      plugins?.map(({ name, catalogName, on, removed }) => [name, catalogName, on, removed]),
    ]),
    [
      [
        ada,
        [
          ["notes_plus", "notes-plus", true, false],
          ["gone", "gone", false, true],
        ],
      ],
    ],
  );
  const both = await call(router.installed, undefined, await as("two", { on: [ada, bora] }));
  assert.equal(both.find(({ botId }) => botId === bora)?.plugins, null);
});
