import { z } from "zod";

/**
 * Whether the notification service of the person's iPhones takes the alarm: `missing`, it runs a
 * version without it; `unreachable`, it does not answer.
 */
export const alarmServiceSchema = z.enum(["ready", "missing", "unreachable"]);
export type AlarmService = z.infer<typeof alarmServiceSchema>;

/** An owner's alarm for a server that is off: their choice, and what it still lacks. */
export const serverAlarmSchema = z.object({
  on: z.boolean(),
  /** The person's iPhones and iPads that get notes through the notification service. */
  phones: z.number().int().nonnegative(),
  /** Null while none of their phones uses such a service. */
  service: alarmServiceSchema.nullable(),
  /** The server's computer may fall asleep, which would raise the alarm every night. */
  sleeps: z.boolean(),
  /** The service holds a note for one of their phones now. */
  armed: z.boolean(),
});
export type ServerAlarm = z.infer<typeof serverAlarmSchema>;

export const setServerAlarmInputSchema = z.object({ on: z.boolean() });

/**
 * A time in which the alarm went out or would have: `off`, the server did not run; `cut`, it ran
 * and did not reach the notification service.
 */
export const serverOutageSchema = z.object({
  id: z.string(),
  kind: z.enum(["off", "cut"]),
  from: z.number(),
  to: z.number(),
});
export type ServerOutage = z.infer<typeof serverOutageSchema>;

export const closeOutageInputSchema = z.object({ id: z.string().min(1).max(64) });
