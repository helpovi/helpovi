/**
 * A person's answer to a Bot's ask is kept in the audit table under its own subject, apart from
 * the change log's: who answered what, so For you lists today's answers and one can be taken back.
 * It stands alone, because the change log reads it as it loads and `answers.ts` leads back there.
 */
export const ANSWER_SUBJECT = "answer";
