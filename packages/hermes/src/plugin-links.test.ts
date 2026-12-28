import assert from "node:assert/strict";
import { mkdir, mkdtemp, readlink, realpath, rm, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import { relinkPlugins } from "./plugin-links.ts";

async function installation() {
  const base = await realpath(await mkdtemp(join(tmpdir(), "helpovi-plugin-links-")));
  const home = join(base, "hermes");
  const versions = [join(base, "v1", "hermes-plugin"), join(base, "v2", "hermes-plugin")];
  for (const version of versions) await mkdir(join(version, "memory"), { recursive: true });
  await mkdir(join(home, "plugins"), { recursive: true });
  await symlink(join(base, "current"), join(home, "plugins", "helpovi"));
  await symlink(versions[0]!, join(base, "current"));
  return { base, home, versions };
}

test("a Bot linked to an earlier version follows the main link to the next one", async () => {
  const { base, home, versions } = await installation();
  try {
    const plugins = join(home, "profiles", "ada", "plugins");
    await mkdir(plugins, { recursive: true });
    await symlink(versions[0]!, join(plugins, "helpovi"));
    await symlink(join(versions[0]!, "memory"), join(plugins, "helpovi-memory"));

    assert.equal(await relinkPlugins({ home }, "ada"), true);
    await rm(join(base, "current"));
    await symlink(versions[1]!, join(base, "current"));

    assert.equal(await realpath(join(plugins, "helpovi")), versions[1]);
    assert.equal(await realpath(join(plugins, "helpovi-memory")), join(versions[1]!, "memory"));
  } finally {
    await rm(base, { recursive: true, force: true });
  }
});

test("the main profile's link and a Bot without the plugin stay as they are", async () => {
  const { base, home } = await installation();
  try {
    await mkdir(join(home, "profiles", "bora"), { recursive: true });

    assert.equal(await relinkPlugins({ home }, "default"), true);
    assert.equal(await readlink(join(home, "plugins", "helpovi")), join(base, "current"));
    assert.equal(await relinkPlugins({ home }, "bora"), false);
  } finally {
    await rm(base, { recursive: true, force: true });
  }
});
