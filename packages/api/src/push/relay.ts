import { z } from "zod";

import type { AlarmService } from "../schemas/server-alarm";

// The one push service that also keeps a note for later: Novogent's relay for iPhones (apps/relay).
// Its addresses hold the whole phone sealed, which no browser maker's address looks like.

const ADDRESS = /^\/push\/([\w-]{200,})$/;
const healthSchema = z.object({ alarm: z.literal(1) });

/** A note encrypted for one device, that a relay can send later. */
export interface ReadyNote {
  endpoint: string;
  body: Buffer;
}

/** Where the relay that gave out `endpoint` keeps the phone's alarm; null for any other service. */
export function relayOf(endpoint: string): { origin: string; alarm: string } | null {
  if (!URL.canParse(endpoint)) return null;
  const { origin, pathname } = new URL(endpoint);
  const address = ADDRESS.exec(pathname)?.[1];
  return address ? { origin, alarm: `${origin}/alarm/${address}` } : null;
}

/** Whether the relay takes alarms, as its health says; one from before them says nothing of it. */
export async function alarmServiceAt(origin: string, signal: AbortSignal): Promise<AlarmService> {
  try {
    const response = await fetch(`${origin}/health`, { redirect: "error", signal });
    if (!response.ok) {
      await response.body?.cancel();
      return "unreachable";
    }
    const said: unknown = await response.json().catch(() => null);
    return healthSchema.safeParse(said).success ? "ready" : "missing";
  } catch {
    return "unreachable";
  }
}

/** The relay's answer, 0 without one: it keeps the note in place of the phone's earlier one. */
export const leaveAlarm = (
  alarm: string,
  note: ReadyNote,
  afterMs: number,
  authorization: string,
  signal: AbortSignal,
): Promise<number> =>
  ask(alarm, signal, {
    method: "PUT",
    headers: {
      authorization,
      "content-encoding": "aes128gcm",
      "content-type": "application/octet-stream",
      "alarm-after": String(Math.round(afterMs / 1000)),
    },
    body: new Uint8Array(note.body),
  });

/** The relay's answer, 0 without one: it forgets the phone's note. */
export const takeAlarmBack = (
  alarm: string,
  authorization: string,
  signal: AbortSignal,
): Promise<number> => ask(alarm, signal, { method: "DELETE", headers: { authorization } });

async function ask(alarm: string, signal: AbortSignal, init: RequestInit): Promise<number> {
  try {
    const response = await fetch(alarm, { ...init, redirect: "error", signal });
    await response.body?.cancel();
    return response.status;
  } catch {
    return 0;
  }
}
