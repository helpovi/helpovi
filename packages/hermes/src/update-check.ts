import { z } from "zod";

import type { HermesHub } from "./hub";
import { failureOf, heldCalls } from "./routine-trials";
import {
  cronJobSchema,
  HermesRoutines,
  runFailure,
  RUN_MESSAGES,
  TRIAL_MARK,
  trialOf,
  type CronRun,
  type RunFailure,
} from "./routines";
import { isFailureNotice } from "./turn-failure";

// After an update of Hermes one short message and one routine are tried on a Bot. The routine goes
// through Hermes's own scheduler, because a Hermes may answer in a chat and refuse scheduled work.

/** What the trial's job is marked as a trial of, in place of a routine's id. */
const CHECK = "hermes-update";
const CHAT_WORDS =
  "Novogent checks that messages work after an update. Reply with the word OK and do nothing else.";
const ROUTINE_WORDS =
  "Novogent checks that routines work after an update. Reply with the word OK, use no tool and do nothing else.";
/** Far enough ahead for the scheduler to find the job before its time. */
const AHEAD_MS = 60_000;
/** Hermes's placeholder for the text of a turn that a plugin's hook stopped before the model. */
const WITHHELD = "[Message withheld:";

export type CheckPart = "chat" | "routine";
export interface CheckOutcome {
  state: "running" | "works" | "failed";
  /** Why it failed, in Hermes's words; empty when it gave none. */
  reason: string;
  failure: RunFailure | null;
}

const text = z.string().nullish();
const messagesSchema = z.object({
  messages: z.array(
    z.object({
      role: z.string(),
      content: z.unknown().optional(),
      tool_call_id: text,
      tool_calls: z.unknown().optional(),
      display_kind: text,
      display_metadata: z.record(z.string(), z.unknown()).nullish(),
    }),
  ),
});
type Message = z.infer<typeof messagesSchema>["messages"][number];

const works: CheckOutcome = { state: "works", reason: "", failure: null };
const running: CheckOutcome = { state: "running", reason: "", failure: null };
const failed = (reason: string, failure: RunFailure | null = null): CheckOutcome => ({
  state: "failed",
  reason,
  failure,
});

const wordsOf = ({ content }: Message) => (typeof content === "string" ? content.trim() : "");

/** How a turn that was sent one prompt went, by its transcript. */
export function outcomeOf(messages: readonly Message[]): CheckOutcome {
  const reply = messages.findLast(({ role }) => role === "assistant");
  if (!reply) return running;
  const words = wordsOf(reply);
  if (reply.display_kind === "failed_turn") {
    const { error, error_surface: surface } = reply.display_metadata ?? {};
    return failed(typeof error === "string" && error ? error : words, runFailure(surface));
  }
  if (isFailureNotice(words)) return failed(words);
  // Hermes keeps a hook's refusal as an ordinary reply; only the prompt before it tells.
  const stopped = messages.some(
    (message) =>
      message.role === "user" &&
      (wordsOf(message).includes(WITHHELD) || message.display_metadata?.withheld_prompt != null),
  );
  if (stopped) return failed(words);
  return words ? works : running;
}

const readMessages = async (hub: HermesHub, profile: string, session: string) =>
  (
    await hub.api.request("GET", `/api/sessions/${encodeURIComponent(session)}/messages`, {
      profile,
      query: { order: "latest", limit: RUN_MESSAGES },
      schema: messagesSchema,
    })
  ).messages;

/** Sends the short message in a session of its own, and answers with that session. */
export const startChat = (hub: HermesHub, profile: string): Promise<string> =>
  hub.bot(profile).tryTurn(CHAT_WORDS);

export const readChat = async (
  hub: HermesHub,
  profile: string,
  session: string,
): Promise<CheckOutcome> => outcomeOf(await readMessages(hub, profile, session));

/** Books the routine that runs once in a minute and sends nothing; answers with its job. */
export async function startRoutine(
  hub: HermesHub,
  profile: string,
  now = Date.now(),
): Promise<string> {
  await endRoutine(hub, profile);
  const job = await hub.api.request("POST", "/api/cron/jobs", {
    profile,
    body: {
      name: `${TRIAL_MARK}${CHECK}] Check after an update`,
      prompt: ROUTINE_WORDS,
      schedule: new Date(now + AHEAD_MS).toISOString().replace(/\.\d{3}Z$/, "+00:00"),
      deliver: "local",
      catch_up: false,
    },
    schema: cronJobSchema,
  });
  return job.id;
}

/** Why a time passed without a chat: Hermes refused the run before it began, or missed it. */
const refusedFire = ({ summary, output }: CronRun): string =>
  (output !== null && /^(?:FAILED|CANCELLED|MISSED) · ([\s\S]+)$/.exec(summary ?? "")?.[1]) || "";

export async function readRoutine(
  hub: HermesHub,
  profile: string,
  id: string,
): Promise<CheckOutcome> {
  const [run] = await new HermesRoutines(hub.api).recentRuns({ id, profile }, 1);
  if (!run || run.running || run.endedAt === null) return running;
  if (run.usedTools === null) return failed(refusedFire(run));
  const messages = await readMessages(hub, profile, run.id);
  const reason = failureOf(run, heldCalls(messages).length > 0);
  if (reason !== null) return failed(reason || run.error || "", run.failure);
  const outcome = outcomeOf(messages);
  // A run that ended without a word did not do what it was asked.
  return outcome.state === "running" ? failed("") : outcome;
}

/** Deletes the trial's routine, and stops its run if one is under way. */
export async function endRoutine(hub: HermesHub, profile: string): Promise<void> {
  const routines = new HermesRoutines(hub.api);
  for (const job of await routines.everyJob(profile)) {
    if (trialOf(job) !== CHECK) continue;
    await routines.cancelRun(profile, job.id).catch(() => false);
    await hub.api.request("DELETE", `/api/cron/jobs/${encodeURIComponent(job.id)}`, {
      profile,
      schema: z.unknown(),
    });
  }
}
