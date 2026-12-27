import { ORPCError } from "@orpc/server";
import { z } from "zod";

import { NotKeptApart, requireApart } from "../company/apart";
import { recordAnswer } from "../company/answers";
import { inChat } from "../company/shared";
import { signedInProcedure } from "../index";
import {
  answerOpenQuestionSchema,
  dismissOpenQuestionSchema,
  openQuestionSchema,
} from "../schemas/open-questions";
import type { OpenQuestionRow } from "../waits/questions";
import { waitDesk } from "../waits/start";

/** What Bots asked the person and nobody answered in time. Only their own devices answer it. */
export const openQuestionsRouter = {
  /** The person's open questions of every chat they still take part in, the newest first. */
  list: signedInProcedure
    .output(z.object({ questions: z.array(openQuestionSchema) }))
    .handler(async ({ context }) => {
      const { access, db } = context;
      const userId = context.session.user.id;
      const rows = await waitDesk(context).questions.of(userId);
      const theirs = await Promise.all(
        rows.map(({ botId, topic }) => inChat(db, access, { botId, topic, userId })),
      );
      return { questions: rows.filter((_, index) => theirs[index]).map(toOpenQuestion) };
    }),

  /**
   * Gives the Bot the late answer, which starts one turn in the chat it asked in. `answered` is
   * false once the question is over; `answer` is the kept record, as with `bots.respond`.
   */
  answer: signedInProcedure
    .input(answerOpenQuestionSchema)
    .output(z.object({ answered: z.boolean(), answer: z.string().nullable() }))
    .errors({ NOT_KEPT_APART: { status: 409 } })
    .handler(async ({ context, input, errors }) => {
      const { access, db } = context;
      const userId = context.session.user.id;
      const { questions } = waitDesk(context);
      const row = await questions.one(userId, input.id);
      if (!row) return { answered: false, answer: null };
      const { id, botId, topic } = row;
      if (!(await inChat(db, access, { botId, topic, userId }))) throw new ORPCError("NOT_FOUND");
      const answers = Object.fromEntries(
        row.questions.flatMap((question) => {
          const said = input.answers[question.id]?.trim();
          return said ? [[question.id, said]] : [];
        }),
      );
      if (Object.keys(answers).length === 0)
        throw new ORPCError("BAD_REQUEST", { message: "Give an answer." });
      try {
        await requireApart(context, botId, { asker: userId });
      } catch (error) {
        if (error instanceof NotKeptApart) throw errors.NOT_KEPT_APART();
        throw error;
      }
      const kept = await recordAnswer(db, userId, {
        botId,
        topic,
        ask: { kind: "question", id, sessionId: topic ?? "", questions: row.questions },
        answer: { kind: "question", answers },
        askedAt: row.askedAt.getTime(),
      });
      let answered = false;
      try {
        answered = await questions.answer(row, answers);
        return { answered, answer: answered ? kept.id : null };
      } finally {
        if (!answered) await kept.forget();
      }
    }),

  /** Lets a question go without an answer, or takes that back within a day. */
  dismiss: signedInProcedure
    .input(dismissOpenQuestionSchema)
    .output(z.object({ ok: z.boolean() }))
    .handler(async ({ context, input }) => ({
      ok: await waitDesk(context).questions.dismiss(
        context.session.user.id,
        input.id,
        input.dismissed,
      ),
    })),
};

function toOpenQuestion({ id, botId, topic, questions, askedAt, until }: OpenQuestionRow) {
  return { id, botId, topic, questions, askedAt: askedAt.getTime(), until: until.getTime() };
}
