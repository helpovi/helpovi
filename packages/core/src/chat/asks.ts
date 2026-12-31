import type { Ask, AskQuestion } from "@helpovi/api/schemas/chat";

/** The key of an approval card's title: what the step would touch, said in plain words. */
export function approvalTitle(
  ask: Extract<Ask, { kind: "approval" }>,
):
  | "asks.approval.command"
  | "asks.approval.folder"
  | "asks.approval.folderWrite"
  | "asks.approval.site"
  | "asks.approval.screen"
  | "asks.approval.schedule"
  | "asks.approval.scheduleEdit" {
  if (ask.target === "schedule") return "asks.approval.schedule";
  if (ask.target === "schedule_edit") return "asks.approval.scheduleEdit";
  if (ask.target === "screen") return "asks.approval.screen";
  if (ask.target === "access")
    return ask.readWrite ? "asks.approval.folderWrite" : "asks.approval.folder";
  if (ask.target === "network") return "asks.approval.site";
  return "asks.approval.command";
}

const aboutRoutine = (ask: Extract<Ask, { kind: "approval" }>) =>
  ask.target === "schedule" || ask.target === "schedule_edit";

/** Why the Bot asks; a routine's description is what the card shows instead of a command. */
export const approvalReason = (ask: Extract<Ask, { kind: "approval" }>): string | undefined =>
  aboutRoutine(ask) || ask.description === undefined ? undefined : unescaped(ask.description);

/** A company's own rule can hand over text whose line breaks and quotes are still escaped. */
const unescaped = (text: string) =>
  text.includes("\n") ? text : text.replace(/\\n/g, "\n").replace(/\\(["'])/g, "$1");

/** The most characters of a reason a card shows folded. */
const REASON_MAX = 360;

/** The start of a long reason, which "Show more" opens; null for one short enough to show whole. */
export function foldedReason(reason: string): string | null {
  const lines = reason.split("\n").slice(0, PREVIEW_LINES).join("\n");
  const start = lines.length > REASON_MAX ? lines.slice(0, REASON_MAX) : lines;
  return start.length < reason.length ? `${start.trimEnd()}…` : null;
}

/** The command, path or routine an approval shows, made readable: one command per line, home as "~". */
export function approvalPreview(ask: Extract<Ask, { kind: "approval" }>): string | undefined {
  if (ask.target === "access") return ask.path?.replace(/^\/(home|Users)\/[^/]+/, "~");
  if (ask.target === "network") return ask.host;
  if (ask.target === "screen") return ask.command?.trim() || undefined;
  if (aboutRoutine(ask)) return ask.description?.trim() || undefined;
  const command = ask.command?.trim();
  if (!command) return undefined;
  return command.replace(/\s+(&&|\|\||;)\s+/g, " $1\n");
}

/** The longest preview shown folded; a longer one opens with "Show more". */
export const PREVIEW_LINES = 6;

/** An answer to every question, or the reason the form cannot be sent yet. */
export function questionsReady(questions: AskQuestion[], answers: Record<string, string>): boolean {
  return questions.every((question) => (answers[question.id] ?? "").trim().length > 0);
}

/**
 * The one question of a card whose choices a person can answer by number from the message box; null
 * where a number could mean something else: several questions, none to pick, or choices with figures.
 */
export function numberedQuestion(ask: Ask): AskQuestion | null {
  const [question, another] = ask.kind === "question" ? ask.questions : [];
  if (!question || another || question.choices.length === 0) return null;
  return question.choices.some((choice) => /\p{N}/u.test(choice)) ? null : question;
}

/** The answer a message such as "2", or "1, 3" where several may be picked, gives the open question. */
export function numberedAnswer(
  asks: readonly Ask[],
  message: string,
): { ask: Ask; question: AskQuestion; answer: string } | null {
  const [ask, another] = asks.filter(({ kind }) => kind === "question");
  const question = ask && !another ? numberedQuestion(ask) : null;
  if (!ask || !question || !/^\d+(?:[\s,]+\d+)*$/.test(message.trim())) return null;
  const picked = new Set((message.match(/\d+/g) ?? []).map((digits) => Number(digits) - 1));
  if (picked.size > 1 && !question.multiple) return null;
  if ([...picked].some((index) => question.choices[index] === undefined)) return null;
  return {
    ask,
    question,
    answer: question.choices.filter((_, index) => picked.has(index)).join(", "),
  };
}

/** Toggles one choice of a multiple-choice question; the answer is the picked choices in order. */
export function toggleChoice(question: AskQuestion, answer: string, choice: string): string {
  const picked = new Set(answer ? answer.split(", ") : []);
  if (picked.has(choice)) picked.delete(choice);
  else picked.add(choice);
  return question.choices.filter((each) => picked.has(each)).join(", ");
}
