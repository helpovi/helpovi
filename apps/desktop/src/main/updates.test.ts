import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { test } from "node:test";

import type { AppUpdater } from "electron-updater";

import type { UpdateStatus } from "../shared/channels.ts";
import { AppUpdates, nextStatus, updateOffered, type UpdaterEvent } from "./updates.ts";

const idle: UpdateStatus = {
  version: "0.0.1",
  supported: true,
  phase: "idle",
  next: null,
  percent: null,
  checkedAt: null,
  installed: true,
  local: null,
  installing: false,
};

const run = (events: UpdaterEvent[], from = idle) =>
  events.reduce((status, event, index) => nextStatus(status, event, index + 1), from);

test("a version found downloads, then waits for the click through later checks, failed ones too", () => {
  const ready = run([
    { type: "checking" },
    { type: "available", version: "0.0.2" },
    { type: "progress", percent: 41.6 },
  ]);
  assert.deepEqual([ready.phase, ready.next, ready.percent], ["downloading", "0.0.2", 42]);
  const downloaded = run([{ type: "downloaded", version: "0.0.2" }], ready);
  assert.equal(downloaded.phase, "ready");
  assert.ok(updateOffered(downloaded));
  const later = run(
    [{ type: "checking" }, { type: "available", version: "0.0.2" }, { type: "error" }],
    downloaded,
  );
  assert.deepEqual([later.phase, later.next], ["ready", "0.0.2"]);
});

test("a check that fails or finds nothing offers nothing", () => {
  const failed = run([{ type: "checking" }, { type: "error" }]);
  assert.deepEqual([failed.phase, failed.checkedAt], ["failed", 2]);
  const latest = run([{ type: "checking" }, { type: "none" }], failed);
  assert.deepEqual([latest.phase, latest.next], ["idle", null]);
  assert.equal(updateOffered(latest), false);
});

/** Enough of electron-updater's updater for the class: its events and the calls the class makes. */
function fakeUpdater() {
  const emitter = new EventEmitter();
  const installs: [boolean | undefined, boolean | undefined][] = [];
  const updater = Object.assign(emitter, {
    autoDownload: false,
    autoInstallOnAppQuit: true,
    allowPrerelease: true,
    checkForUpdates: () => Promise.resolve(null),
    quitAndInstall: (silent?: boolean, runAfter?: boolean) =>
      void installs.push([silent, runAfter]),
  });
  return { updater: updater as unknown as AppUpdater, emitter, installs };
}

test("the one click restarts into a downloaded version, else updates this computer's Helpovi", async () => {
  const { updater, emitter, installs } = fakeUpdater();
  let local: { from: string; to: string } | null = null;
  const told: UpdateStatus[] = [];
  const prepared = Promise.withResolvers<void>();
  let automatic = false;
  let away = false;
  const updates = new AppUpdates(updater, {
    version: "0.0.1",
    installed: () => true,
    local: () => local,
    prepare: () => prepared.promise,
    automatic: () => automatic,
    away: () => away,
    changed: (status) => void told.push(status),
  });
  assert.equal(updater.autoInstallOnAppQuit, false, "the owner turned it off");
  assert.deepEqual(updates.action(true), { app: false, local: false });

  local = { from: "0.0.1", to: "0.0.2" };
  updates.refreshLocal();
  assert.deepEqual(updates.action(true), { app: false, local: true });
  assert.deepEqual(updates.action(false), { app: false, local: false }, "a company elsewhere");

  emitter.emit("update-downloaded", { version: "0.0.3" });
  emitter.emit("error", new Error("offline"));
  const waiting = updates.read();
  assert.deepEqual([waiting.phase, waiting.next, waiting.percent], ["downloading", "0.0.3", null]);
  assert.equal(updates.action(true).app, false, "this computer's Helpovi is not ready for it yet");
  prepared.reject(new Error("no room"));
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(updates.read().phase, "ready", "the app updates also when the server could not");
  assert.deepEqual(updates.action(true), { app: true, local: true });
  assert.deepEqual(updates.action(false), { app: true, local: false }, "only the app");
  away = true;
  assert.equal(updates.due(), false, "nothing installs without the click");
  automatic = true;
  assert.equal(updates.due(), true);
  emitter.emit("checking-for-update");
  assert.equal(updater.autoInstallOnAppQuit, true);
  away = false;
  assert.equal(updates.due(), false, "the person is at the computer");
  updates.quitAndInstall();
  assert.deepEqual(installs, [[true, true]]);
  assert.equal(told.at(-1)?.next, "0.0.3");

  const development = new AppUpdates(null, {
    version: "0.0.1",
    installed: () => false,
    local: () => null,
    prepare: () => Promise.resolve(),
    automatic: () => true,
    away: () => true,
    changed: () => undefined,
  });
  assert.equal(development.read().supported, false);
  assert.deepEqual(development.action(true), { app: false, local: false });
});
