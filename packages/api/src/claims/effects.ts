import type { ToolArgs } from "@novogent/hermes";

import { mayReachOutside } from "../carry-on/reach";
import type { ClaimKind } from "../schemas/claims";

// What a recorded call could have done outside the conversation, read from its tool's name and the
// short summary of its arguments.

/** A call as the record keeps it. */
export interface CallRow {
  id: string;
  tool: string;
  outcome: "ok" | "error" | "blocked";
  summary: string;
}

export interface Effect {
  id: string;
  ok: boolean;
  /**
   * `service`: the tool names its effect and answers for it. `script`: a command, a program or a page,
   * where a call that ran says nothing of what the service did. `helper`: a helper did the work, whose
   * calls are not among these. `local`: a file or a note of the Bot's own.
   */
  via: "service" | "script" | "helper" | "local";
  /** What it does by its name; empty where the name does not say. */
  kinds: ReadonlySet<ClaimKind>;
  /** The call in one line, for the model that compares it with a sentence. */
  line: string;
}

/** The arguments a summary names, as `summarize` in hermes-plugin/actions.py writes them. */
function argsOf(summary: string): ToolArgs {
  const args: Record<string, string> = {};
  for (const [, name, value] of summary.matchAll(/(?:^|; )([\w-]+): ([\s\S]*?)(?=; [\w-]+: |$)/g))
    if (name) args[name] = value ?? "";
  return args;
}

const LOCAL =
  /^(?:write_file|patch|edit_file|str_replace|memory(?:_\w+)?|keep_notes|skill_\w+|todo\w*|update_directory|report_metric)$/;
const SCRIPT = /^(?:terminal|shell|execute_code|process\w*|computer_use|browser\w*)$/;

/** Hermes's and Novogent's own tools that do something beyond the conversation. */
const OWN: Readonly<Record<string, readonly ClaimKind[]>> = {
  assign_work: ["handed", "scheduled"],
  kanban_create: ["handed", "scheduled", "changed"],
  ask_teammate: ["sent", "handed"],
  message_agent: ["sent", "handed"],
  a2a_call: ["sent", "handed"],
  a2a_orchestrate: ["sent", "handed"],
  escalate: ["sent", "handed"],
  ask_review: ["sent", "handed"],
  raise_card: ["sent", "changed"],
  publish_report: ["published", "sent"],
  set_up_bot: ["changed", "scheduled"],
  cronjob_manage: ["scheduled", "changed"],
  manage_connections: ["changed"],
};

const READS =
  /(?:^|_)(?:get|list|search|read|fetch|find|query|view|show|look|lookup|describe|check|count|status|download|state|history|overview)(?:_|$)/;

const VERBS: readonly [RegExp, readonly ClaimKind[]][] = [
  [
    /(?:^|_)(?:send|sends|resend|broadcast|reply|forward|invite|email|sms|dm|notify)(?:_|$)/,
    ["sent"],
  ],
  [/(?:^|_)(?:post|publish|tweet|retweet|repost|share)(?:_|$)/, ["published", "sent"]],
  [/(?:^|_)(?:pay|charge|refund|order|buy|purchase|checkout)(?:_|$)/, ["paid"]],
  [
    /(?:^|_)(?:book|reserve|reservation|booking|event|calendar|meeting|appointment)(?:_|$)/,
    ["booked", "scheduled", "changed"],
  ],
  [/(?:^|_)(?:schedule|reschedule|reminder)(?:_|$)/, ["scheduled", "changed"]],
  [/(?:^|_)(?:assign|delegate|handoff)(?:_|$)/, ["handed", "changed"]],
  [
    /(?:^|_)(?:create|add|insert|new|make|write|append|update|edit|set|upload|delete|remove|cancel|move|rename|merge|close|archive|label|mark|submit|save)(?:_|$)/,
    ["changed"],
  ],
];

/** The words of a name as one line of small letters: `createEvent` and `create-event` read alike. */
const wordsOf = (name: string) =>
  (name.split("__").slice(2).join("_") || name)
    .replace(/([a-z\d])([A-Z])/g, "$1_$2")
    .toLowerCase()
    .replace(/[^a-z\d]+/g, "_");

/** A draft reaches nobody, whatever else its name says. */
const kindsOf = (words: string): ClaimKind[] =>
  /(?:^|_)drafts?(?:_|$)/.test(words) && !/(?:^|_)send(?:_|$)/.test(words)
    ? ["changed"]
    : VERBS.flatMap(([verb, kinds]) => (verb.test(words) ? kinds : []));

/** The areas of Novogent's own actions whose changes are more than a setting. */
const ACTION_KINDS: readonly [RegExp, readonly ClaimKind[]][] = [
  [/^(?:routines|waits|reminders|later)_/, ["scheduled", "changed"]],
  [/^(?:board|work_plans)_/, ["handed", "scheduled", "changed"]],
  [/^colleagues_/, ["sent", "handed"]],
];

/** Whether a step's record has to be on hand before anything is said to have no call behind it. */
export const leavesRecord = (tool: string): boolean => {
  // Which action it runs is known from the record only.
  if (tool === "run_novogent_action") return true;
  const effect = effectOf({ id: "", tool, outcome: "ok", summary: "" });
  return effect !== null && effect.via !== "local";
};

/** What the call could have done outside the conversation; null when it only reads. */
export function effectOf(call: CallRow): Effect | null {
  const { id, tool, outcome, summary } = call;
  const args = argsOf(summary);
  const effect = (via: Effect["via"], kinds: Iterable<ClaimKind> = []): Effect => ({
    id,
    ok: outcome === "ok",
    via,
    kinds: new Set(kinds),
    line: `${tool}${summary ? ` (${summary})` : ""}: ${
      outcome === "ok" ? "ran" : outcome === "blocked" ? "was refused and did not run" : "failed"
    }`,
  });
  if (tool === "delegate_task") return effect("helper");
  if (LOCAL.test(tool)) return effect("local", ["changed"]);
  if (SCRIPT.test(tool)) return mayReachOutside({ tool, args }) ? effect("script") : null;
  if (tool === "run_novogent_action") {
    const action = wordsOf(typeof args.action === "string" ? args.action : "");
    if (!action || READS.test(action)) return null;
    const area = ACTION_KINDS.find(([name]) => name.test(action))?.[1] ?? ["changed"];
    return effect("service", [...area, ...kindsOf(action)]);
  }
  const own = OWN[tool];
  if (own) return args.action === "list" ? null : effect("service", own);
  if (!mayReachOutside({ tool, args })) return null;
  return effect("service", kindsOf(wordsOf(tool)));
}
