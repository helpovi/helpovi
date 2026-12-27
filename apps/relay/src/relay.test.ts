import assert from "node:assert/strict";
import { createECDH, generateKeyPairSync, randomBytes } from "node:crypto";
import { createServer, type ServerHttp2Stream } from "node:http2";
import { type AddressInfo, connect, createServer as createTcpServer, type Socket } from "node:net";
import { test } from "node:test";

import { encryptPayload, generateVapidKeys, vapidHeader } from "@novogent/api/push/web-push";

import { Addresses } from "./address.ts";
import { Alarms } from "./alarms.ts";
import { Apple, type AppleAnswer, type AppleNote } from "./apple.ts";
import { createRelay } from "./relay.ts";

const ORIGIN = "https://push.example.com";
const TOKEN = "ab".repeat(32);

const MINUTE = 60_000;

function setUp(answer: AppleAnswer = { status: 200 }) {
  const sent: AppleNote[] = [];
  const clock = { now: Date.now(), reached: true };
  const now = () => clock.now;
  const send = async (note: AppleNote) => {
    sent.push(note);
    return answer;
  };
  const alarms = new Alarms({ send, now, reachable: async () => clock.reached });
  const app = createRelay({
    origin: ORIGIN,
    addresses: new Addresses("a secret"),
    alarms,
    send,
    now,
  });
  const keys = generateVapidKeys();
  const subscribe = async () => {
    const response = await app.request("/subscribe", {
      method: "POST",
      body: JSON.stringify({ token: TOKEN, environment: "development", sender: keys.publicKey }),
    });
    return ((await response.json()) as { endpoint: string }).endpoint;
  };
  const push = (endpoint: string, body: Buffer, signer = keys) =>
    app.request(new URL(endpoint).pathname, {
      method: "POST",
      headers: {
        authorization: vapidHeader(endpoint, signer, "https://company.example.com"),
        "content-encoding": "aes128gcm",
        ttl: "60",
        urgency: "high",
      },
      body: new Uint8Array(body),
    });
  const alarm = (method: "PUT" | "DELETE", endpoint: string, body = "x", signer = keys) =>
    app.request(new URL(endpoint).pathname.replace("/push/", "/alarm/"), {
      method,
      headers: {
        authorization: vapidHeader(endpoint, signer, "https://company.example.com", clock.now),
        "content-encoding": "aes128gcm",
        "alarm-after": String(17 * 60),
      },
      ...(method === "PUT" ? { body } : {}),
    });
  /** Lets minutes pass, with the relay's look at each of them. */
  const pass = async (minutes: number) => {
    for (let minute = 0; minute < minutes; minute += 1) {
      clock.now += MINUTE;
      await alarms.ring();
    }
  };
  return { app, sent, subscribe, push, alarm, alarms, clock, pass };
}

const noteOf = (sent: AppleNote | undefined) =>
  Buffer.from((JSON.parse(sent?.payload ?? "{}") as { note: string }).note, "base64").toString();

test("a note goes to Apple as the server encrypted it, with a general text around it", async () => {
  const { sent, subscribe, push } = setUp();
  const endpoint = await subscribe();
  assert.equal(await subscribe(), endpoint, "a phone keeps its address");
  assert.ok(!endpoint.includes(TOKEN));
  const phone = createECDH("prime256v1");
  phone.generateKeys();
  const body = encryptPayload(
    {
      endpoint,
      keys: {
        p256dh: phone.getPublicKey("base64url"),
        auth: randomBytes(16).toString("base64url"),
      },
    },
    Buffer.from(JSON.stringify({ title: "Ada", body: "The harbour list is ready" })),
  );
  assert.equal((await push(endpoint, body)).status, 201);
  const [note] = sent;
  assert.equal(note?.phone.token, TOKEN);
  const payload = JSON.parse(note?.payload ?? "") as { aps: object; note: string };
  assert.ok(Buffer.from(payload.note, "base64").equals(body));
  assert.ok(!note?.payload.includes("harbour"));
  assert.deepEqual(payload.aps, {
    alert: { title: "Novogent", "loc-key": "You have news. Open Novogent to see it." },
    "mutable-content": 1,
  });
});

test("only the server a phone signed up with sends to it", async () => {
  const { app, sent, subscribe, push } = setUp();
  const endpoint = await subscribe();
  assert.equal((await push(endpoint, Buffer.from("x"), generateVapidKeys())).status, 403);
  assert.equal((await push(`${ORIGIN}/push/${"A".repeat(80)}`, Buffer.from("x"))).status, 410);
  const unsigned = await app.request(new URL(endpoint).pathname, { method: "POST", body: "x" });
  assert.equal(unsigned.status, 403);
  assert.equal(sent.length, 0);
});

test("an address Apple calls dead is gone, and a fault of the relay's own key is not", async () => {
  const dead = setUp({ status: 410, reason: "Unregistered" });
  assert.equal((await dead.push(await dead.subscribe(), Buffer.from("x"))).status, 410);
  const refused = setUp({ status: 403, reason: "InvalidProviderToken" });
  assert.equal((await refused.push(await refused.subscribe(), Buffer.from("x"))).status, 502);
});

test("a note that Apple could not carry is refused here", async () => {
  const { sent, subscribe, push } = setUp();
  assert.equal((await push(await subscribe(), randomBytes(3000))).status, 413);
  assert.equal(
    (await push(await subscribe(), randomBytes(2900))).status,
    201,
    "the longest note a server sends",
  );
  assert.ok(Buffer.byteLength(sent[0]?.payload ?? "") <= 4096);
});

test("a note left for silence goes out once, and not while the server renews it", async () => {
  const { app, sent, subscribe, alarm, alarms, pass } = setUp();
  const endpoint = await subscribe();
  assert.deepEqual(await (await app.request("/health")).json(), { ok: true });
  assert.equal((await alarm("PUT", endpoint)).status, 503, "not before the relay reached itself");
  await alarms.ring();
  assert.deepEqual(await (await app.request("/health")).json(), { ok: true, alarm: 1 });
  for (const text of ["first", "second", "third"]) {
    assert.equal((await alarm("PUT", endpoint, text)).status, 204);
    await pass(10);
  }
  assert.equal(sent.length, 0);
  await pass(10);
  assert.equal(sent.length, 1, "one note for one silence");
  assert.equal(noteOf(sent[0]), "third");
  assert.equal(sent[0]?.phone.token, TOKEN);
});

test("a note is left and taken back by its own server alone", async () => {
  const { sent, subscribe, alarm, alarms, pass } = setUp();
  await alarms.ring();
  const endpoint = await subscribe();
  assert.equal((await alarm("PUT", endpoint, "x", generateVapidKeys())).status, 403);
  assert.equal((await alarm("PUT", `${ORIGIN}/push/${"A".repeat(80)}`)).status, 410);
  assert.equal((await alarm("PUT", endpoint)).status, 204);
  assert.equal((await alarm("DELETE", endpoint, "", generateVapidKeys())).status, 403);
  assert.equal((await alarm("DELETE", endpoint)).status, 204);
  await pass(30);
  assert.equal(sent.length, 0);
});

test("while the relay itself is cut off it calls no server silent", async () => {
  const { sent, subscribe, alarm, alarms, clock, pass } = setUp();
  await alarms.ring();
  const endpoint = await subscribe();
  await alarm("PUT", endpoint);
  clock.reached = false;
  await pass(40);
  clock.reached = true;
  await pass(10);
  assert.equal(sent.length, 0, "every server gets time to renew its note");
  await pass(10);
  assert.equal(sent.length, 1);
});

test("a note Apple does not take is tried again, and one for a dead phone is not", async () => {
  const busy = setUp({ status: 503, reason: "ServiceUnavailable" });
  await busy.alarms.ring();
  await busy.alarm("PUT", await busy.subscribe());
  await busy.pass(20);
  assert.equal(busy.sent.length, 4);
  const dead = setUp({ status: 410, reason: "Unregistered" });
  await dead.alarms.ring();
  await dead.alarm("PUT", await dead.subscribe());
  await dead.pass(20);
  assert.equal(dead.sent.length, 1);
});

test("a note after a quiet time goes out though the network dropped the connection", async () => {
  const apns = createServer((_, response) => response.end());
  await new Promise<void>((resolve) => apns.listen(0, "127.0.0.1", resolve));
  const between: Socket[] = [];
  const network = createTcpServer((near) => {
    const far = connect((apns.address() as AddressInfo).port, "127.0.0.1");
    for (const socket of [near, far]) socket.on("error", () => undefined);
    near.pipe(far).pipe(near);
    between.push(near, far);
  });
  await new Promise<void>((resolve) => network.listen(0, "127.0.0.1", resolve));
  const host = `http://127.0.0.1:${(network.address() as AddressInfo).port}`;
  const { privateKey } = generateKeyPairSync("ec", { namedCurve: "prime256v1" });
  const key = privateKey.export({ type: "pkcs8", format: "pem" }).toString();
  const apple = new Apple(
    { key, keyId: "KEY1234567", teamId: "TEAM123456", topic: "com.novogent.bot" },
    { development: host, production: host },
    0,
  );
  const note: AppleNote = {
    phone: { token: "live", environment: "development", sender: "" },
    payload: "{}",
    expires: 5,
    urgent: true,
  };
  assert.deepEqual(await apple.send(note), { status: 200 });
  assert.deepEqual(await apple.send(note), { status: 200 });
  assert.equal(between.length, 2, "one connection while it answers");
  // Neither end hears that nothing passes any more.
  for (const socket of between) socket.unpipe();
  assert.deepEqual(await apple.send(note), { status: 200 });
  assert.equal(between.length, 4);
  apple.close();
  for (const socket of between) socket.destroy();
  network.close();
  apns.close();
});

test("Apple gets the phone's address, the app and a signed token over one connection", async () => {
  const seen: Record<string, unknown>[] = [];
  let connections = 0;
  const server = createServer();
  server.on("session", () => (connections += 1));
  server.on("stream", (stream: ServerHttp2Stream, headers) => {
    seen.push(headers);
    const dead = String(headers[":path"]).endsWith("dead");
    stream.respond({ ":status": dead ? 410 : 200 });
    stream.end(dead ? JSON.stringify({ reason: "Unregistered" }) : "");
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const host = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const { privateKey } = generateKeyPairSync("ec", { namedCurve: "prime256v1" });
  const apple = new Apple(
    {
      key: privateKey.export({ type: "pkcs8", format: "pem" }).toString(),
      keyId: "KEY1234567",
      teamId: "TEAM123456",
      topic: "com.novogent.bot",
    },
    { development: host, production: host },
  );
  const note = (token: string): AppleNote => ({
    phone: { token, environment: "development", sender: "" },
    payload: "{}",
    expires: 5,
    urgent: true,
  });
  assert.deepEqual(await apple.send(note("live")), { status: 200 });
  assert.deepEqual(await apple.send(note("dead")), { status: 410, reason: "Unregistered" });
  assert.equal(connections, 1);
  assert.equal(seen[0]?.[":path"], "/3/device/live");
  assert.equal(seen[0]?.["apns-topic"], "com.novogent.bot");
  assert.match(String(seen[0]?.authorization), /^bearer [\w-]+\.[\w-]+\.[\w-]+$/);
  apple.close();
  server.close();
  assert.deepEqual(
    await new Apple(
      {
        key: privateKey.export({ type: "pkcs8", format: "pem" }).toString(),
        keyId: "KEY1234567",
        teamId: "TEAM123456",
        topic: "com.novogent.bot",
      },
      { development: "http://127.0.0.1:9", production: host },
    ).send(note("live")),
    { status: 0 },
  );
});
