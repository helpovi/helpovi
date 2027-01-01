import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { test } from "node:test";

import { createSignIn } from "@helpovi/auth";
import { session } from "@helpovi/db/schema/auth";
import { createTestDatabase } from "@helpovi/db/testing";
import { z } from "zod";

import { env } from "../auth-window.fixtures";
import { networkOf, ownComputer, SELF_HEADER } from "./this-computer";

// Somebody who uses the server's computer through its outside address moves to localhost.

const HOME = "http://localhost:5831";
const OUTSIDE = "https://helpovi.example.test";
const VISITOR = "203.0.113.9";
const SYSTEM = { darwin: "Macintosh", win32: "Windows NT 10.0", linux: "X11; Linux x86_64" };
const BROWSER = `Mozilla/5.0 (${SYSTEM[process.platform as keyof typeof SYSTEM]})`;

test("a visitor counts as on this computer by its network and its system", async () => {
  let asked = 0;
  const computer = ownComputer("/home", {
    addresses: () => ({ local: HOME, url: OUTSIDE }),
    learn: async (_url, family, key) => {
      asked++;
      const address = family === 4 ? "203.0.113.9" : "2001:db8:1:2::5";
      computer.asked(new Headers({ [SELF_HEADER]: key }), address);
    },
  });
  computer.asked(new Headers({ [SELF_HEADER]: "a guess" }), "198.51.100.7");
  assert.equal(await computer.holds("203.0.113.9", BROWSER), true);
  assert.equal(await computer.holds("2001:db8:1:2:aaaa::1", BROWSER), true);
  assert.equal(await computer.holds("198.51.100.7", BROWSER), false);
  assert.equal(await computer.holds("203.0.113.9", "Mozilla/5.0 (iPhone)"), false);
  assert.equal(asked, 2, "one question for each kind of address");
  assert.equal(networkOf("2001:db8::1"), "2001:db8:0:0");
});

test("the code signs a new tab in once, on this computer only, and no more recently than before", async () => {
  const store = createTestDatabase();
  try {
    const served = { ...env, TRUSTED_ORIGINS: `${HOME},${OUTSIDE}` };
    const live = createSignIn(served, store.db, {
      origin: () => HOME,
      holds: async (address) => address === VISITOR,
    });
    const call = async (
      origin: string,
      path: string,
      address: string,
      body?: unknown,
      more = {},
    ) => {
      const answer = await live.handler(
        new Request(`${origin}/api/auth${path}`, {
          method: body === undefined ? "GET" : "POST",
          headers: {
            host: new URL(origin).host,
            origin,
            "content-type": "application/json",
            ...more,
          },
          body: body === undefined ? undefined : JSON.stringify(body),
        }),
        address,
      );
      const cookie = answer.headers
        .getSetCookie()
        .map((line) => line.split(";")[0])
        .join("; ");
      const json = z
        .record(z.string(), z.unknown())
        .parse(JSON.parse((await answer.text()) || "{}"));
      return { status: answer.status, json, cookie };
    };
    const { cookie } = await call(OUTSIDE, "/sign-up/email", VISITOR, {
      name: "Owner",
      email: "owner@example.test",
      password: randomBytes(18).toString("base64url"),
    });
    const signedInAt = new Date("2026-12-28T10:00:00.000Z");
    await store.db.update(session).set({ createdAt: signedInAt });

    const where = (address: string) =>
      call(OUTSIDE, "/this-computer", address, undefined, { cookie });
    assert.deepEqual((await where(VISITOR)).json, { origin: HOME });
    assert.deepEqual((await where("198.51.100.7")).json, { origin: null });
    assert.equal((await call(OUTSIDE, "/this-computer", VISITOR)).status, 401);

    const made = await call(OUTSIDE, "/this-computer/code", VISITOR, {}, { cookie });
    const code = z.string().parse(made.json.code);
    const arrive = (origin: string, address: string, more = {}) =>
      call(origin, "/this-computer/arrive", address, { code }, more);
    assert.equal((await arrive(OUTSIDE, VISITOR)).status, 400, "through the tunnel");
    assert.equal((await arrive(HOME, VISITOR)).status, 400, "from another computer");
    const relayed = { "cf-connecting-ip": VISITOR };
    assert.equal((await arrive(HOME, "127.0.0.1", relayed)).status, 400, "relayed by a proxy");

    const arrived = await arrive(HOME, "127.0.0.1");
    assert.deepEqual(arrived.json, { from: OUTSIDE }, "no token in the body");
    const opened = await live.getSession(
      new Headers({ host: "localhost:5831", cookie: arrived.cookie }),
    );
    assert.equal(opened?.user.email, "owner@example.test");
    assert.deepEqual(opened?.session.createdAt, signedInAt);
    assert.equal((await store.db.select().from(session)).length, 2, "closable on its own");
    assert.equal((await arrive(HOME, "127.0.0.1")).status, 400, "works once");
  } finally {
    store.close();
  }
});
