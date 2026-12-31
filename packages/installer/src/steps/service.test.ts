import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import { layoutOf } from "../layout.ts";
import { servicesFor } from "./service.ts";

test("the systemd unit runs the command with its paths quoted", () => {
  const systemd = servicesFor("systemd");
  assert.ok(systemd);
  const unit = systemd.render({
    part: "server",
    command: ["/usr/bin/node", "/home/ada/My Apps/.helpovi/current/bin/helpovi.mjs", "serve"],
    layout: layoutOf("/home/ada/My Apps/.helpovi"),
  });
  assert.match(
    unit,
    /^ExecStart=\/usr\/bin\/node "\/home\/ada\/My Apps\/\.helpovi\/current\/bin\/helpovi\.mjs" serve$/m,
  );
  // Hermes's gateway, started by the server's Hermes client, outlives a restart of the server.
  assert.match(unit, /^KillMode=process$/m);
});

test("a tunnel ended from outside starts again, and a server that ended well does not", () => {
  const spec = { command: ["/usr/bin/program"], layout: layoutOf("/home/ada/.helpovi") };
  const [systemd, launchd] = [servicesFor("systemd"), servicesFor("launchd")];
  assert.match(systemd!.render({ ...spec, part: "tunnel" }), /^Restart=always$/m);
  assert.match(systemd!.render({ ...spec, part: "server" }), /^Restart=on-failure$/m);
  assert.match(launchd!.render({ ...spec, part: "tunnel" }), /<key>KeepAlive<\/key><true\/>/);
  assert.match(launchd!.render({ ...spec, part: "server" }), /<key>SuccessfulExit<\/key><false\/>/);
});

test("a log file's last lines are read whole, the newest last, and none before it exists", async () => {
  const launchd = servicesFor("launchd");
  assert.ok(launchd);
  const home = mkdtempSync(join(tmpdir(), "helpovi-log-"));
  try {
    const layout = layoutOf(home);
    assert.deepEqual(await launchd.recent("server", layout), []);
    mkdirSync(layout.logs, { recursive: true });
    const lines = Array.from({ length: 6000 }, (_, at) => `line ${at} ${"x".repeat(60)}`);
    writeFileSync(join(layout.logs, "server.log"), `${lines.join("\n")}\n`);
    const recent = await launchd.recent("server", layout);
    assert.equal(recent.length, 500);
    assert.equal(recent.at(-1), lines.at(-1));
    assert.ok(
      recent.every((line) => /^line \d+ x{60}$/.test(line)),
      "no line read in part",
    );
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});

test("a machine without a service manager gets none", () => {
  assert.equal(servicesFor("none"), null);
});
