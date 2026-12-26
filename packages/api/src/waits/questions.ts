import { randomBytes } from "node:crypto";

import type { Database } from "@novogent/db";
import { chatWait, openQuestion, type KeptQuestion } from "@novogent/db/schema/chat-waits";
import { and, desc, eq, gt, inArray, isNull, lt, or, sql } from "drizzle-orm";

import { quoted } from "../company/turn";
import { foldText } from "../schemas/fold-text";
import { QUESTION_OPEN_MS } from "../schemas/open-questions";
import type { WaitPlace } from "./desk";

/** How long a person can take back that they let a question go. */
const BACK_MS = 86_400_000;
/** The most of a question the line about its answer names. */
const LABEL_MAX = 300;

/** The first line of the side question about a chat's open questions. */
export const OPEN_QUESTIONS_HEADER = "[Novogent open questions]";

export type OpenQuestionRow = typeof openQuestion.$inferSelect;

export interface OpenQuestionSources {
  db: Database;
  now(): number;
  /** Asks the chat's own agent beside the chat; null when it gave no answer. */
  ask(place: WaitPlace, text: string): Promise<string | null>;
  changed(): void;
  /** An answer waits to start its turn. */
  hurry(): void;
}

const inChat = ({ botId, topic }: WaitPlace) =>
  and(
    eq(openQuestion.botId, botId),
    topic === null ? isNull(openQuestion.topic) : eq(openQuestion.topic, topic),
  );

const folded = (text: string) => foldText(text).folded.replace(/\s+/g, " ").trim();

const oneLine = (text: string) => {
  const line = text.replace(/\s+/g, " ").trim();
  return line.length > LABEL_MAX ? `${line.slice(0, LABEL_MAX - 1)}…` : line;
};

/** The question of the chat's agent: which of the open questions `news` settles. */
export function settledPrompt(news: string, open: readonly KeptQuestion[][]): string {
  const listed = open
    .map((questions, index) => {
      const words = questions.map(({ text, choices }) =>
        choices.length
          ? `${quoted(text)} (choices: ${choices.map(quoted).join(", ")})`
          : quoted(text),
      );
      return `${index + 1}. ${words.join(" and ")}`;
    })
    .join("\n");
  return `${OPEN_QUESTIONS_HEADER}
You asked the person in this chat the questions below. Nobody answered in time, so Novogent still shows them as open. ${news}
Do nothing about it here. Answer only with the numbers of the questions this settles, separated by commas: those it answers, takes back or asks anew. Answer none when it is about something else or you are not sure.

${listed}`;
}

/** The places in the list an answer names; anything but numbers settles nothing. */
export function readSettled(answer: string | null, count: number): number[] {
  const line = answer?.trim().replace(/\.$/, "") ?? "";
  if (!/^\d+(?:\s*,\s*\d+)*$/.test(line)) return [];
  return line
    .split(",")
    .map((each) => Number(each) - 1)
    .filter((at) => at >= 0 && at < count);
}

/**
 * The questions Bots asked in their chats that nobody answered while the Bot waited. Each stays open
 * for the person it was put to until they answer, let it go or write about it, until a newer one
 * takes its place, or for fourteen days. An answer becomes a wait that is over, which `WaitDesk`
 * goes on with.
 */
export class OpenQuestions {
  constructor(private readonly sources: OpenQuestionSources) {}

  private open(...more: Parameters<typeof and>) {
    return and(
      isNull(openQuestion.dismissedAt),
      gt(openQuestion.until, new Date(this.sources.now())),
      ...more,
    );
  }

  private async drop(ids: readonly string[]): Promise<void> {
    if (ids.length === 0) return;
    const gone = await this.sources.db
      .delete(openQuestion)
      .where(and(inArray(openQuestion.id, [...ids]), isNull(openQuestion.dismissedAt)))
      .returning({ id: openQuestion.id });
    if (gone.length > 0) this.sources.changed();
  }

  private in(place: WaitPlace, userId: string): Promise<OpenQuestionRow[]> {
    return this.sources.db
      .select()
      .from(openQuestion)
      .where(this.open(inChat(place), eq(openQuestion.userId, userId)));
  }

  /** Keeps what nobody answered; an earlier question on the same matter makes room for it. */
  async keep(turn: WaitPlace & { userId: string }, questions: KeptQuestion[]): Promise<string> {
    const { db, now, changed } = this.sources;
    const { botId, topic, userId } = turn;
    const before = await this.in(turn, userId);
    const id = randomBytes(12).toString("base64url");
    const askedAt = new Date(now());
    await db.insert(openQuestion).values({
      id,
      botId,
      topic,
      userId,
      questions,
      askedAt,
      until: new Date(askedAt.getTime() + QUESTION_OPEN_MS),
    });
    changed();
    // The Bot waits for the id alone.
    void this.replaced(turn, questions, before).catch(() => undefined);
    return id;
  }

  /** The person answered a question the Bot still waited on, so an open one on that matter is over. */
  async answeredInTime(
    turn: WaitPlace & { userId: string },
    questions: readonly KeptQuestion[],
  ): Promise<void> {
    await this.replaced(turn, questions, await this.in(turn, turn.userId));
  }

  private async replaced(
    place: WaitPlace,
    questions: readonly KeptQuestion[],
    before: readonly OpenQuestionRow[],
  ): Promise<void> {
    const texts = new Set(questions.map(({ text }) => folded(text)));
    const same = before.filter((row) => row.questions.every(({ text }) => texts.has(folded(text))));
    await this.drop(same.map(({ id }) => id));
    const others = before.filter((row) => !same.includes(row));
    const asked = questions.map(({ text }) => quoted(text)).join(" and ");
    await this.settle(place, others, `You have now asked the person this: ${asked}`);
  }

  /** The person wrote in the chat, which ends the open questions their message is about. */
  async wrote(turn: WaitPlace & { userId: string }, text: string): Promise<void> {
    const said = folded(text);
    if (!said) return;
    const open = await this.in(turn, turn.userId);
    // One of the choices in the person's own hand needs no model, while only one question has choices
    // it could be of: a "yes" that fits two, or one part of a form, does not settle the rest.
    const [lone, other] = open;
    const [question, more] = lone?.questions ?? [];
    if (lone && !other && !more && question?.choices.some((choice) => folded(choice) === said))
      return this.drop([lone.id]);
    await this.settle(turn, open, `The person has now written this in the chat: ${quoted(text)}`);
  }

  private async settle(
    place: WaitPlace,
    open: readonly OpenQuestionRow[],
    news: string,
  ): Promise<void> {
    if (open.length === 0) return;
    const prompt = settledPrompt(
      news,
      open.map(({ questions }) => questions),
    );
    const settled = readSettled(await this.sources.ask(place, prompt), open.length);
    await this.drop(settled.flatMap((at) => open[at]?.id ?? []));
  }

  /** What is still open for the person, the newest first. */
  of(userId: string): Promise<OpenQuestionRow[]> {
    return this.sources.db
      .select()
      .from(openQuestion)
      .where(this.open(eq(openQuestion.userId, userId)))
      .orderBy(desc(openQuestion.askedAt));
  }

  /** The person's open question by its id; null once it is over. */
  async one(userId: string, id: string): Promise<OpenQuestionRow | null> {
    const [row] = await this.sources.db
      .select()
      .from(openQuestion)
      .where(this.open(eq(openQuestion.id, id), eq(openQuestion.userId, userId)));
    return row ?? null;
  }

  /** Ends the question with the person's answer; false when it was over already. */
  async answer(row: OpenQuestionRow, answers: Record<string, string>): Promise<boolean> {
    const { db, now, changed, hurry } = this.sources;
    const { id, botId, topic, userId, questions } = row;
    const from = { questions, askedAt: row.askedAt.getTime(), until: row.until.getTime() };
    const asked = questions.map((question) => ({
      question: question.text,
      answer: answers[question.id]?.trim() || null,
    }));
    const at = new Date(now());
    const taken = await db.transaction(
      async (tx) => {
        const gone = await tx
          .delete(openQuestion)
          .where(this.open(eq(openQuestion.id, id)))
          .returning({ id: openQuestion.id });
        if (gone.length === 0) return false;
        await tx.insert(chatWait).values({
          id,
          botId,
          topic,
          userId,
          condition: { kind: "question", asked, from },
          label: oneLine(asked.map((each) => `${each.question} ${each.answer ?? ""}`).join(" · ")),
          next: "",
          until: at,
          due: "met",
          createdAt: at,
        });
        return true;
      },
      { behavior: "immediate" },
    );
    if (!taken) return false;
    changed();
    hurry();
    return true;
  }

  /**
   * Takes back an answer the Bot has not heard yet, so the question stands open again; false once
   * its turn is on its way.
   */
  async takeBack(userId: string, id: string): Promise<boolean> {
    const taken = await this.sources.db.transaction(
      async (tx) => {
        const [wait] = await tx
          .delete(chatWait)
          .where(
            and(
              eq(chatWait.id, id),
              eq(chatWait.userId, userId),
              eq(chatWait.attempts, 0),
              isNull(chatWait.endedAt),
              sql`json_extract(${chatWait.condition}, '$.kind') = 'question'`,
            ),
          )
          .returning();
        const from = wait?.condition.kind === "question" ? wait.condition.from : undefined;
        if (!wait || !from) return false;
        const { questions, askedAt, until } = from;
        await tx.insert(openQuestion).values({
          id,
          botId: wait.botId,
          topic: wait.topic,
          userId,
          questions,
          askedAt: new Date(askedAt),
          until: new Date(until),
        });
        return true;
      },
      { behavior: "immediate" },
    );
    if (taken) this.sources.changed();
    return taken;
  }

  /** Ends an answer that was tried and may not have arrived, once the Bot was told to drop it. */
  async withdraw(userId: string, id: string): Promise<void> {
    const ended = await this.sources.db
      .update(chatWait)
      .set({
        end: "canceled",
        endedAt: new Date(this.sources.now()),
        endedBy: userId,
        condition: { kind: "question", asked: [] },
      })
      .where(and(eq(chatWait.id, id), eq(chatWait.userId, userId), isNull(chatWait.endedAt)))
      .returning({ id: chatWait.id });
    if (ended.length > 0) this.sources.changed();
  }

  /** Lets the question go, or takes that back; false when it is over. */
  async dismiss(userId: string, id: string, dismissed: boolean): Promise<boolean> {
    const now = new Date(this.sources.now());
    const changed = await this.sources.db
      .update(openQuestion)
      .set({ dismissedAt: dismissed ? now : null })
      .where(
        and(eq(openQuestion.id, id), eq(openQuestion.userId, userId), gt(openQuestion.until, now)),
      )
      .returning({ id: openQuestion.id });
    if (changed.length > 0) this.sources.changed();
    return changed.length > 0;
  }

  /** Forgets those whose fourteen days are over, and what was let go a day ago. */
  async expire(): Promise<void> {
    const now = this.sources.now();
    const gone = await this.sources.db
      .delete(openQuestion)
      .where(
        or(
          lt(openQuestion.until, new Date(now)),
          lt(openQuestion.dismissedAt, new Date(now - BACK_MS)),
        ),
      )
      .returning({ dismissedAt: openQuestion.dismissedAt });
    if (gone.some(({ dismissedAt }) => dismissedAt === null)) this.sources.changed();
  }
}
