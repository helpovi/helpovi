import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import { HermesHub } from "./hub";
import { installRefusal, pluginInstallState, startPluginInstall } from "./plugins";

test("only the Bot that started a plugin install can follow the job", (t) => {
  const hub = () => {
    const home = join(tmpdir(), randomUUID());
    const instance = new HermesHub({
      install: { bin: join(home, "missing"), agentDir: home, home },
    });
    t.after(() => instance.close());
    return instance;
  };
  const first = hub();
  const second = hub();
  // Read before the missing executable reports failure. No real CLI runs.
  const id = startPluginInstall(first, "ada", "example");
  assert.equal(pluginInstallState(first.bot("ada"), id).state, "running");
  assert.equal(startPluginInstall(first, "ada", "example"), id, "a second press follows the first");
  assert.notEqual(startPluginInstall(first, "ada", "other"), id);
  assert.equal(pluginInstallState(second.bot("ada"), id).state, "failed");
  first.retire("ada");
  assert.equal(pluginInstallState(first.bot("ada"), id).state, "failed");
});

test("a refused install says why in Hermes's words, without the terminal's colours", () => {
  assert.equal(
    installRefusal("Cloning...\n\u001b[31mBlocked:\u001b[0m it reads\n  your keys.\n"),
    "it reads your keys.",
  );
  assert.equal(installRefusal("Cloning...\nfatal: no network"), null);
});
