import { replyEnd, type HermesHub } from "@helpovi/hermes";
import { z } from "zod";

import { DONE_LINES_MAX, untilDoneArgs } from "../schemas/carry-on";

/** A text up to this long may be only an announcement; a longer one says something by itself. */
export const SHORT_MAX = 600;
const OPEN_MAX = 50;

const text = z.string().min(1).max(replyEnd.REPLY_END_MAX);

/** Whether a Bot stopped at the announcement of its next step, asked on the Bot's own computer. */
export const replyEndAction = z.discriminatedUnion("op", [
  z.strictObject({
    op: z.literal("chat"),
    /** Null for the Bot Chat. */
    topic: z.string().max(256).nullable(),
    text,
    open: z.array(z.string().max(500)).max(OPEN_MAX),
  }),
  /** A routine's run, whose plan is read from its own session. */
  z.strictObject({ op: z.literal("run"), run: z.string().max(256), text, short: z.boolean() }),
  /** A chat's reply against what its Bot stated as done; `met` holds the lines met before. */
  z.strictObject({
    op: z.literal("done"),
    topic: z.string().max(256).nullable(),
    text,
    work: untilDoneArgs.shape.work,
    lines: untilDoneArgs.shape.done,
    met: z.array(z.number().int().positive()).max(DONE_LINES_MAX),
  }),
]);
export type ReplyEndAction = z.infer<typeof replyEndAction>;

const endedResult = z.strictObject({
  /** Null when no model gave a clear answer. */
  goesOn: z.boolean().nullable(),
  /** The open steps of the Bot's plan. */
  open: z.array(z.string()),
});
const doneResult = z.strictObject({
  /** The lines the reply shows as done, by their number from 1; null when no model said clearly. */
  met: z.array(z.number().int().positive()).max(DONE_LINES_MAX).nullable(),
  moved: z.boolean(),
  person: z.boolean(),
});
export const replyEndResult = z.union([endedResult, doneResult]);
export type ReplyEndResult = z.infer<typeof replyEndResult>;

export async function executeReplyEnd(
  hub: Pick<HermesHub, "api" | "bot">,
  profile: string,
  action: ReplyEndAction,
): Promise<ReplyEndResult> {
  if (action.op === "run")
    return replyEnd.replyEnded(hub.api, profile, {
      text: action.text,
      open: null,
      short: action.short,
      sessions: [action.run],
    });
  const bot = hub.bot(profile);
  // A command the turn left running starts the Bot's next turn when it ends.
  const runs = (await bot.runningProcesses(action.topic)).length > 0;
  if (action.op === "done") {
    if (runs) return { met: null, moved: false, person: false };
    const { topic: _topic, op: _op, ...question } = action;
    const chat = await bot.open(action.topic);
    const sessions = [chat.storedSessionId ?? chat.sessionId];
    const found = await replyEnd.replyChecked(hub.api, profile, { ...question, sessions });
    return found ?? { met: null, moved: false, person: false };
  }
  if (runs) return { goesOn: false, open: action.open };
  const chat = await bot.open(action.topic);
  return replyEnd.replyEnded(hub.api, profile, {
    text: action.text,
    open: action.open,
    short: action.text.length <= SHORT_MAX,
    sessions: [chat.storedSessionId ?? chat.sessionId],
  });
}

export const openForCheck = (open: readonly string[]): string[] =>
  open.slice(0, OPEN_MAX).map((step) => step.slice(0, 500));
