import assert from "node:assert/strict";
import { test } from "node:test";

import { defaultHome } from "@helpovi/installer";

import { appName, localHome, quickChatShortcut, showScreenShortcut } from "./identity.ts";

test("a development run is an app of its own beside the installed one", () => {
  assert.equal(localHome(true, {}), defaultHome({}));
  assert.equal(localHome(false, {}), `${defaultHome({})}-dev`);
  assert.notEqual(appName(false), appName(true));
  const keys = [quickChatShortcut, showScreenShortcut].flatMap((of) => [of(false), of(true)]);
  assert.equal(new Set(keys).size, 4);
});

test("HELPOVI_HOME names the installation for either run", () => {
  assert.equal(localHome(false, { HELPOVI_HOME: "/srv/company" }), "/srv/company");
});
