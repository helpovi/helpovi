import { replyEnd } from "@novogent/hermes";

// What rules out, without a model, that a turn only announced its next step: it ends in a question,
// or it gave the work to somebody, put it before a person or set a time for it.

const HANDS_OVER =
  /^(?:assign_work|kanban_create|message_agent|a2a_orchestrate|cronjob_manage|escalate|ask_review|request_secret|request_scan|offer_settings|ask_to_take_over|raise_card)$/;
/** Novogent's own actions that start or plan work elsewhere. */
const ACTION_HANDS_OVER = /^(?:board|plans|workPlans|routines|waits|later|reminders|colleagues)\./;
const ACTION_READS =
  /\.(?:get|list|search|read|find|show|overview|runs|recent|options|choices|history|check|state|comment)/i;

/** Whether a call leaves the work with somebody else or for later. */
export const handsOver = (tool: string, action?: unknown): boolean =>
  HANDS_OVER.test(tool) ||
  (tool === "run_novogent_action" &&
    typeof action === "string" &&
    ACTION_HANDS_OVER.test(action) &&
    !ACTION_READS.test(action));

/** Whether a text ends in a question, by the question marks of any script. */
export const putsQuestion = (text: string): boolean => /[?？؟\u037E][^\p{L}\p{N}]*$/u.test(text);

/** The end of a text, where a next step is announced, as long as the check takes. */
export const lastWords = (text: string): string => text.trim().slice(-replyEnd.REPLY_END_MAX);
