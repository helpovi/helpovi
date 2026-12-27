import { readFileSync } from "node:fs";

import { serve } from "@hono/node-server";
import { z } from "zod";

import { Addresses } from "./address.ts";
import { Alarms, RING_EVERY_MS } from "./alarms.ts";
import { Apple, type AppleNote } from "./apple.ts";
import { createRelay } from "./relay.ts";

const env = z
  .object({
    /** The public https origin phones and servers reach the relay at, without a path. */
    RELAY_ORIGIN: z.url().refine((value) => new URL(value).origin === value),
    /** The path of Apple's `.p8` push key, outside the repository and readable by its owner alone. */
    APNS_KEY_FILE: z.string().min(1),
    APNS_KEY_ID: z.string().regex(/^[A-Z0-9]{10}$/),
    APNS_TEAM_ID: z.string().regex(/^[A-Z0-9]{10}$/),
    APNS_TOPIC: z.string().default("com.novogent.bot"),
    PORT: z.coerce.number().int().default(5760),
    HOST: z.string().default("127.0.0.1"),
  })
  .parse(process.env);

const key = readFileSync(env.APNS_KEY_FILE, "utf8");
const apple = new Apple({
  key,
  keyId: env.APNS_KEY_ID,
  teamId: env.APNS_TEAM_ID,
  topic: env.APNS_TOPIC,
});
const send = (note: AppleNote) => apple.send(note);
const log = (line: string) => console.error(line);
const alarms = new Alarms({
  send,
  log,
  reachable: async () => {
    const answer = await fetch(`${env.RELAY_ORIGIN}/health`, {
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
    });
    await answer.body?.cancel();
    return answer.ok;
  },
});
const app = createRelay({
  origin: env.RELAY_ORIGIN,
  // Addresses are sealed with a key derived from Apple's, so there is one secret to keep.
  addresses: new Addresses(key),
  alarms,
  send,
  log,
});

const server = serve({ fetch: app.fetch, port: env.PORT, hostname: env.HOST }, ({ port }) => {
  console.log(`The relay is listening on ${env.HOST}:${port}`);
  void alarms.ring();
});
const ringing = setInterval(() => void alarms.ring(), RING_EVERY_MS);
for (const signal of ["SIGINT", "SIGTERM"] as const)
  process.once(signal, () => {
    clearInterval(ringing);
    apple.close();
    server.close(() => process.exit(0));
  });
