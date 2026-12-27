import { type Context, Hono } from "hono";
import { bodyLimit } from "hono/body-limit";

import { type Addresses, parsePhone, type Phone } from "./address.ts";
import type { Alarms } from "./alarms.ts";
import type { AppleAnswer, AppleNote } from "./apple.ts";
import { carrying, isGone } from "./note.ts";
import { signedBy } from "./vapid.ts";

/** Apple takes 4096 bytes, of which the text around the note needs up to 200. */
const LARGEST_NOTE = Math.floor(((4096 - 200) * 3) / 4);
/** A note left for later is kept in memory, and one short sentence is all it says. */
const LARGEST_ALARM = 2048;
const LONGEST_SECONDS = 30 * 24 * 60 * 60;
/** How long a server may be silent before its note goes out, in seconds. */
const SOONEST_ALARM = 10 * 60;
const LATEST_ALARM = 24 * 60 * 60;
/** Notes one phone gets in a minute; a server sends far fewer to a person. */
const PER_MINUTE = 60;
const MINUTE = 60_000;

export interface RelayOptions {
  /** The relay's own public origin, which its addresses begin with and every sender signs for. */
  origin: string;
  addresses: Addresses;
  alarms: Alarms;
  send: (note: AppleNote) => Promise<AppleAnswer>;
  now?: () => number;
  /** Hears of Apple's refusals; it never gets an address or a note. */
  log?: (line: string) => void;
}

/**
 * A Web Push service (RFC 8030) whose devices are iPhones. A server sends to it as it sends to a
 * browser's: encrypted for the phone alone and signed with the key the phone signed up with. The
 * relay cannot read a note. It keeps none but the one a server leaves for the case that it falls
 * silent (`Alarms`), in memory, until it is replaced, taken back or sent.
 */
export function createRelay({
  origin,
  addresses,
  alarms,
  send,
  now = Date.now,
  log,
}: RelayOptions): Hono {
  const app = new Hono();
  let minute = { at: 0, counts: new Map<string, number>() };

  const tooMany = (address: string): boolean => {
    const at = Math.floor(now() / MINUTE);
    if (minute.at !== at) minute = { at, counts: new Map() };
    const count = (minute.counts.get(address) ?? 0) + 1;
    minute.counts.set(address, count);
    return count > PER_MINUTE;
  };

  /** The phone behind an address, when the server it signed up with is asking; else the refusal. */
  const phoneFor = (c: Context, address: string): Phone | 403 | 410 => {
    const phone = addresses.open(address);
    if (!phone) return 410;
    return signedBy(c.req.header("authorization"), phone.sender, origin, now()) ? phone : 403;
  };

  // `alarm` tells a server that this relay takes notes for later and can send them.
  app.get("/health", (c) => c.json(alarms.ready ? { ok: true, alarm: 1 } : { ok: true }));

  app.post("/subscribe", bodyLimit({ maxSize: 1024 }), async (c) => {
    const phone = parsePhone(await c.req.json().catch(() => null));
    if (!phone) return c.json({ error: "bad phone" }, 400);
    return c.json({ endpoint: `${origin}/push/${addresses.seal(phone)}` });
  });

  app.post("/push/:address", bodyLimit({ maxSize: LARGEST_NOTE }), async (c) => {
    const address = c.req.param("address");
    const phone = phoneFor(c, address);
    if (typeof phone === "number") return c.body(null, phone);
    if (c.req.header("content-encoding") !== "aes128gcm") return c.body(null, 415);
    if (tooMany(address)) return c.body(null, 429);
    const note = Buffer.from(await c.req.arrayBuffer());
    if (note.length === 0) return c.body(null, 400);
    const ttl = Math.min(Math.max(Number(c.req.header("ttl")) || 0, 0), LONGEST_SECONDS);
    const answer = await send(
      carrying(phone, note, {
        expires: ttl === 0 ? 0 : Math.floor(now() / 1000) + Math.floor(ttl),
        urgent: c.req.header("urgency") === "high",
      }),
    );
    if (answer.status === 200) return c.body(null, 201);
    if (isGone(answer.reason)) return c.body(null, 410);
    log?.(`apple answered ${answer.status} ${answer.reason ?? ""}`.trim());
    // Never Apple's own 403: a server takes that for a refusal of its key and forgets the phone.
    return c.body(null, answer.status === 429 ? 429 : 502);
  });

  app.put("/alarm/:address", bodyLimit({ maxSize: LARGEST_ALARM }), async (c) => {
    const phone = phoneFor(c, c.req.param("address"));
    if (typeof phone === "number") return c.body(null, phone);
    if (c.req.header("content-encoding") !== "aes128gcm") return c.body(null, 415);
    // One address can be spelled in several ways; the sealed one is the key, so a phone has one note.
    const address = addresses.seal(phone);
    if (tooMany(address)) return c.body(null, 429);
    const after = Number(c.req.header("alarm-after"));
    const note = Buffer.from(await c.req.arrayBuffer());
    if (note.length === 0 || !(after >= SOONEST_ALARM && after <= LATEST_ALARM))
      return c.body(null, 400);
    return c.body(null, alarms.leave(address, phone, note, after * 1000) ? 204 : 503);
  });

  app.delete("/alarm/:address", (c) => {
    const phone = phoneFor(c, c.req.param("address"));
    if (typeof phone === "number") return c.body(null, phone);
    alarms.takeBack(addresses.seal(phone));
    return c.body(null, 204);
  });

  return app;
}
