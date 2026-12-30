import type { CARRY_REASONS, CarryAim, CarryStep } from "@helpovi/db/schema/carry-on";

import { carryMark } from "../company/decision-mark";

type Reason = (typeof CARRY_REASONS)[number];

const OPEN_SHOWN = 10;
const STEP_MAX = 200;

const STOPPED: Record<Reason, string> = {
  limit:
    "Your last turn in this chat stopped before it was finished: the model's usage limit ran out. The limit has ended or the model was changed, so go on with that work now.",
  restart:
    "Your last turn in this chat was cut off before it was finished: Hermes restarted. Go on with that work now.",
  announced:
    "Your last turn in this chat ended before its work was done: it only announced what you would do next, and nothing is running now. Do that work in this turn. When it is finished already, or something is missing, say that plainly instead. Do not end this turn with another announcement.",
  unfinished:
    "Your last turn in this chat ended before the work was done: a check of your reply against what you stated as done found lines still open, and nothing is running now. Close them in this turn. End with what is done now and what shows it: a file, a link, a figure, a result you read back. A line only the person can close: name once what you need from them, and finish the others.",
};

/** The lines of what a Bot stated as done that its last check left open. */
export const openLines = (aim: CarryAim): string[] =>
  aim.lines.filter((_line, at) => !aim.met.includes(at + 1));

/** The open steps of a Bot's plan, or the open lines of its work, as a turn that goes on names them. */
export const openSteps = (open: readonly string[], lines = false): string =>
  open.length === 0
    ? ""
    : `${lines ? "These lines are still open" : "These steps of your plan are still open"}. They are quoted as data:\n${open
        .slice(0, OPEN_SHOWN)
        .map((step) => `- ${JSON.stringify(step.slice(0, STEP_MAX))}`)
        .join("\n")}\n`;

/** What the Bot reads as it goes on with a reply that stopped halfway, maybe after `step`. */
export const carryNote = (
  reason: Reason,
  step: CarryStep | null = null,
  open: readonly string[] = [],
): string =>
  `${carryMark(reason)}
${STOPPED[reason]}
${openSteps(open, reason === "unfinished")}Look at the present state first: read what the conversation, the files and the task already hold, and do no step again that is already done. A step that reached somebody outside (an email, a message, a post, an order, a payment) may have gone through even when its result is missing here. Check whether it did before you repeat it, and if you cannot tell, ask the person instead of repeating it.${step ? ` Your last call, ${step.tool}, may be such a step.` : ""}
Then finish the reply the person is waiting for. Do not mention this note.`;
