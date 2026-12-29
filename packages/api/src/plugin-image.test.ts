import assert from "node:assert/strict";
import { test } from "node:test";

import { HermesHub } from "@helpovi/hermes";

import type { Access } from "./access/access";
import { servePluginImage } from "./plugin-image";

const SAFE = "https://raw.githubusercontent.com/acme/notes/abc/a.png";
const person = { person: { id: "one" } } as unknown as Access;

/** A Hermes whose command prints a catalog of one plugin with one picture. */
async function hermes(t: { after: (fn: () => void) => void }): Promise<HermesHub> {
  const { mkdtemp, rm, writeFile } = await import("node:fs/promises");
  const { tmpdir } = await import("node:os");
  const { join } = await import("node:path");
  const home = await mkdtemp(join(tmpdir(), "plugin-image-"));
  const bin = join(home, "hermes");
  const results = JSON.stringify({ results: [{ name: "notes", image: SAFE }] });
  await writeFile(bin, `#!/bin/sh\nprintf '%s' '${results}'\n`, { mode: 0o755 });
  const hub = new HermesHub({ install: { bin, agentDir: home, home } });
  t.after(() => {
    hub.close();
    void rm(home, { recursive: true, force: true });
  });
  return hub;
}

const png = () => new Response("png", { headers: { "content-type": "image/png" } });

test("a catalog picture is fetched for a signed-in person, and only for them", async (t) => {
  const hub = await hermes(t);
  const asked: string[] = [];
  const ask = (access: Access | null, index = "0") =>
    servePluginImage(new Request("http://localhost/"), {
      access,
      hermes: async () => hub,
      plugin: "notes",
      index,
      fetch: async (url) => {
        asked.push(String(url));
        return png();
      },
    });
  const answer = await ask(person);
  assert.equal(answer.status, 200);
  assert.equal(answer.headers.get("content-type"), "image/png");
  assert.match(answer.headers.get("content-security-policy") ?? "", /sandbox/);
  assert.equal((await ask(null)).status, 401);
  assert.equal((await ask(person, "1")).status, 404);
  assert.deepEqual(asked, [SAFE]);
});

test("a redirect away from GitHub and an answer that is no picture are refused", async (t) => {
  const hub = await hermes(t);
  const ask = (read: typeof fetch) =>
    servePluginImage(new Request("http://localhost/"), {
      access: person,
      hermes: async () => hub,
      plugin: "notes",
      index: "0",
      fetch: read,
    });
  const asked: string[] = [];
  const away = await ask(async (url) => {
    asked.push(String(url));
    return new Response(null, { status: 302, headers: { location: "http://127.0.0.1:9119/" } });
  });
  assert.equal(away.status, 404);
  assert.deepEqual(asked, [SAFE]);
  const page = await ask(
    async () => new Response("<p>", { headers: { "content-type": "text/html" } }),
  );
  assert.equal(page.status, 404);
});
