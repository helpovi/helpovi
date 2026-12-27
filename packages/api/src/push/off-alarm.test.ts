import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { createServer } from "node:http";
import { afterEach, test } from "node:test";

import { session, user } from "@novogent/db/schema/auth";
import { notificationSetting } from "@novogent/db/schema/notifications";
import { serverBeat } from "@novogent/db/schema/server";
import { createTestDatabase } from "@novogent/db/testing";

import { Notifier } from "./notifier";
import { ALARM_AFTER_MS, OffAlarm, OffAlarmError, PLANNED_AFTER_MS } from "./off-alarm";
import { readVapid, testBrowser } from "./testing";

// The alarm on a fresh database, with a relay on this machine that keeps what it is asked to keep.

const MINUTE = 60_000;
const cleanups: (() => unknown)[] = [];
afterEach(async () => {
  for (const cleanup of cleanups.splice(0).toReversed()) await cleanup();
});

interface Kept {
  after: number;
  body: Buffer;
}

async function relay() {
  const kept = new Map<string, Kept>();
  /** Status 0 gives no answer, as while the server has no network. */
  const state = { status: 204, health: { ok: true, alarm: 1 } as object, signers: new Set() };
  const server = createServer((request, response) => {
    const chunks: Buffer[] = [];
    request.on("data", (chunk: Buffer) => chunks.push(chunk));
    request.on("end", () => {
      if (request.url === "/health") return response.end(JSON.stringify(state.health));
      if (state.status === 0) return request.socket.destroy();
      state.signers.add(readVapid(String(request.headers.authorization)).claims.aud);
      const address = request.url?.replace("/alarm/", "") ?? "";
      if (state.status === 204) {
        if (request.method === "DELETE") kept.delete(address);
        else
          kept.set(address, {
            after: Number(request.headers["alarm-after"]),
            body: Buffer.concat(chunks),
          });
      }
      return response.writeHead(state.status).end();
    });
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  cleanups.push(() => new Promise((resolve) => server.close(resolve)));
  const address = server.address();
  assert.ok(address && typeof address === "object");
  return { url: `http://127.0.0.1:${address.port}`, kept, state };
}

async function setup() {
  const store = createTestDatabase();
  cleanups.push(() => store.close());
  const { db } = store;
  const service = await relay();
  const clock = { now: Date.UTC(2026, 11, 1, 2, 10) };
  const now = () => clock.now;
  const notifier = new Notifier({
    db,
    hermes: () => Promise.reject(new Error("The watcher is a stand-in here")),
    compose: (fact) => ({
      title: fact.kind,
      body: fact.kind === "serverOff" ? `${fact.since} ${fact.zone}` : "",
    }),
    subject: "https://novogent.test",
    allowLoopback: true,
    now,
    watch: async () => ({ stop() {} }),
  });
  cleanups.push(() => notifier.stop());
  const sleeping = { now: false };
  const start = () => {
    const alarm = new OffAlarm({ db, notifier, now, sleeps: async () => sleeping.now });
    cleanups.push(() => alarm.park());
    return alarm;
  };

  async function person(name: string, superadmin: boolean) {
    await db.insert(user).values({ id: name, name, email: `${name}@example.test`, superadmin });
    return name;
  }
  async function phone(userId: string, endpoint?: string) {
    const id = randomBytes(8).toString("hex");
    await db.insert(session).values({
      id,
      token: id,
      userId,
      expiresAt: new Date(clock.now + 30 * 24 * 60 * MINUTE),
      updatedAt: new Date(clock.now),
    });
    const browser = testBrowser();
    const address = randomBytes(230).toString("base64url");
    const device = await notifier.register(userId, id, {
      subscription: browser.subscription(endpoint ?? `${service.url}/push/${address}`),
      language: "en",
      label: "iPhone",
    });
    return { address, browser, device };
  }
  return { db, service, clock, notifier, sleeping, start, person, phone };
}

test("while it runs the server leaves a note that only the owner's iPhone can read", async () => {
  const s = await setup();
  const owner = await s.person("owner", true);
  const { address, browser } = await s.phone(owner);
  await s.phone(owner, "https://fcm.googleapis.com/fcm/send/android");
  const alarm = s.start();
  await alarm.beat();
  assert.equal(s.service.kept.size, 0, "nothing leaves before the owner turns it on");
  assert.deepEqual(await alarm.status(owner), {
    on: false,
    phones: 1,
    service: "ready",
    sleeps: false,
    armed: false,
  });

  assert.equal((await alarm.set(owner, true)).armed, true);
  s.clock.now += 5 * MINUTE;
  await alarm.beat();
  const note = s.service.kept.get(address);
  assert.equal(note?.after, ALARM_AFTER_MS / 1000);
  const payload = JSON.parse(browser.read(note?.body ?? Buffer.alloc(0))) as {
    body: string;
    href: string;
  };
  assert.ok(payload.body.startsWith(String(s.clock.now)), "it names the last beat");
  assert.equal(payload.href, "/company");
  assert.deepEqual([...s.service.state.signers], [s.service.url]);

  await alarm.set(owner, false);
  assert.equal(s.service.kept.size, 0, "off takes the note back");
});

test("turning every Bot's notes off does not hold back the alarm the owner turned on", async () => {
  const s = await setup();
  const owner = await s.person("owner", true);
  const { address } = await s.phone(owner);
  await s.notifier.setBotDefault(owner, "off");
  const alarm = s.start();
  assert.equal((await alarm.status(owner)).phones, 1);
  await alarm.set(owner, true);
  assert.ok(s.service.kept.has(address));
});

test("it is not turned on where the service lacks it, the computer sleeps or no iPhone is there", async () => {
  const s = await setup();
  const owner = await s.person("owner", true);
  const alarm = s.start();
  await assert.rejects(alarm.set(owner, true), OffAlarmError);
  await s.phone(owner);
  s.service.state.health = { ok: true };
  assert.equal((await alarm.status(owner)).service, "missing");
  await assert.rejects(alarm.set(owner, true), OffAlarmError);
  s.service.state.health = { ok: true, alarm: 1 };
  s.sleeping.now = true;
  await assert.rejects(alarm.set(owner, true), OffAlarmError);
  s.sleeping.now = false;
  await alarm.set(owner, true);
  assert.equal(s.service.kept.size, 1);
  s.sleeping.now = true;
  await alarm.beat();
  assert.equal(s.service.kept.size, 0, "a computer that may sleep from now on raises nothing");
});

test("a planned stop leaves a later note, and a removed phone or a former owner none", async () => {
  const s = await setup();
  const owner = await s.person("owner", true);
  const member = await s.person("member", false);
  const kept = await s.phone(owner);
  const lost = await s.phone(owner);
  await s.phone(member);
  await s.db.insert(notificationSetting).values({ userId: member, serverOff: true });
  const alarm = s.start();
  await alarm.set(owner, true);
  assert.equal(s.service.kept.size, 2);
  await s.notifier.remove(owner, lost.device);
  await alarm.beat();
  assert.deepEqual([...s.service.kept.keys()], [kept.address]);
  await alarm.park();
  assert.equal(s.service.kept.get(kept.address)?.after, PLANNED_AFTER_MS / 1000);
});

test("back again, the owner reads from when to when the server was off, until they close it", async () => {
  const s = await setup();
  const owner = await s.person("owner", true);
  await s.phone(owner);
  const alarm = s.start();
  await alarm.set(owner, true);
  const from = s.clock.now;
  s.clock.now += 10 * MINUTE;
  await alarm.beat();
  assert.equal(await alarm.outage(owner), null, "two missed beats are no outage");
  const last = s.clock.now;
  s.clock.now += 4 * 60 * MINUTE;
  await alarm.beat();
  const outage = await alarm.outage(owner);
  assert.ok(outage && last > from);
  assert.deepEqual([outage.kind, outage.from, outage.to], ["off", last, s.clock.now]);
  await alarm.close(owner, outage.id);
  assert.equal(await alarm.outage(owner), null);
});

test("a network that comes up after the server is no second outage", async () => {
  const s = await setup();
  const owner = await s.person("owner", true);
  await s.phone(owner);
  const alarm = s.start();
  await alarm.set(owner, true);
  s.clock.now += 4 * 60 * MINUTE;
  const back = s.clock.now;
  s.service.state.status = 0;
  await alarm.beat();
  s.service.state.status = 204;
  s.clock.now += MINUTE;
  await alarm.beat();
  const outage = await alarm.outage(owner);
  assert.deepEqual([outage?.kind, outage?.to], ["off", back]);
});

test("a server that ran without reaching the service was cut off, not off", async () => {
  const s = await setup();
  const owner = await s.person("owner", true);
  await s.phone(owner);
  const alarm = s.start();
  await alarm.set(owner, true);
  s.service.state.status = 503;
  for (let beat = 0; beat < 5; beat += 1) {
    s.clock.now += 5 * MINUTE;
    await alarm.beat();
  }
  s.service.state.status = 204;
  await alarm.beat();
  assert.equal(await alarm.outage(owner), null, "the service's own failure cuts no server off");
  const reached = s.clock.now;
  s.service.state.status = 0;
  for (let beat = 0; beat < 5; beat += 1) {
    s.clock.now += 5 * MINUTE;
    await alarm.beat();
  }
  assert.equal(await alarm.outage(owner), null);
  s.service.state.status = 204;
  s.clock.now += MINUTE;
  await alarm.beat();
  const outage = await alarm.outage(owner);
  assert.deepEqual([outage?.kind, outage?.from], ["cut", reached]);
  await alarm.set(owner, false);
  assert.equal((await s.db.select().from(serverBeat)).length, 0, "off keeps no sign of life");
});
