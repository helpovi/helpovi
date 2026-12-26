import type { Database } from "@novogent/db";
import { user } from "@novogent/db/schema/auth";
import { chatWait, openQuestion } from "@novogent/db/schema/chat-waits";
import { and, eq, gt, isNull, type AnyColumn } from "drizzle-orm";

import { accessFor } from "../access/access";
import { runReplyEndAction } from "../company/ability-dispatch";
import { runChat } from "../company/chat-dispatch";
import { requireApart } from "../company/apart";
import { budgetDesk } from "../company/budget";
import { companyBot } from "../company/identity";
import type { CompanySource } from "../company/installations";
import { locateProfile } from "../company/profile-dispatch";
import { inChat } from "../company/shared";
import { workLimitDesk } from "../company/work-limits";
import { connectionLive } from "../live/bot-live";
import { streamFrom } from "../live/stream";
import { sendToChat } from "../live/submit";
import type { ChatEvent } from "../schemas/chat";
import { personId } from "../schemas/person";
import { openForCheck, SHORT_MAX } from "./actions";
import { lastWords, putsQuestion } from "./announced";
import { CarryOnDesk, type ChatPlace, type OwedTurn } from "./desk";
import { endingOf, type Ending } from "./ending";

/** The newest rows of a chat that tell how its last turn ended and what its last step was. */
const TAIL = 20;

async function* follow(
  source: CompanySource,
  { botId, topic }: ChatPlace,
  signal: AbortSignal,
): AsyncGenerator<ChatEvent> {
  const target = await locateProfile(source, botId);
  if (target.kind === "remote") {
    yield* target.home.followChat(target.bot, topic, signal);
    return;
  }
  const bot = companyBot(target.hub, botId);
  const live = connectionLive(target.hub, bot, topic);
  await live.start();
  yield* streamFrom<ChatEvent>(
    (listener) => live.observe(listener),
    AbortSignal.any([signal, bot.retired]),
    live.snapshot(),
  );
}

/** The rights of the person now, not those they had when they wrote the message. */
export async function mayGoOn(
  source: CompanySource,
  turn: OwedTurn,
): Promise<"go" | "held" | "gone"> {
  const { botId, topic, userId } = turn;
  const access = await accessFor(source, userId);
  if (!access.person || !(await inChat(source.db, access, turn))) return "gone";
  if (await budgetDesk(source).isHeld(botId)) return "held";
  await requireApart(source, botId, { asker: userId });
  const target = await locateProfile(source, botId);
  // Asks Hermes something, so a gateway that is still away is found out before anything is sent.
  if (target.kind === "local") await companyBot(target.hub, botId).queueState(topic);
  return "go";
}

async function ending(source: CompanySource, { botId, topic }: ChatPlace): Promise<Ending> {
  const action = { op: "history", topic, limit: TAIL } as const;
  const reply = await runChat(source, botId, { kind: "history", action });
  return reply.kind === "history" && reply.result.op === "history"
    ? endingOf(reply.result.items)
    : { kind: "open" };
}

/** Starts a turn in the chat with the server's words, in the person's name and with their rights. */
async function sendFor(source: CompanySource, turn: OwedTurn, text: string): Promise<void> {
  const { botId, topic, userId } = turn;
  const [person] = await source.db
    .select({ name: user.name })
    .from(user)
    .where(eq(user.id, userId));
  if (!person) throw new Error("The person of this turn has no account");
  const author = { id: personId(userId), name: person.name };
  const target = await locateProfile(source, botId);
  if (target.kind === "remote") {
    await target.home.submit(target.bot, author, text, topic, { answer: true });
    return;
  }
  const live = connectionLive(target.hub, companyBot(target.hub, botId), topic);
  const idle = !live.running;
  if (idle) live.expectTurn(author);
  try {
    await sendToChat(target.hub, { botId, topic }, text, { onBehalfOf: author });
  } catch (error) {
    if (idle) live.expectTurn(null);
    throw error;
  }
}

/** Whether the Bot still waits for something in the chat, or a question of its own is open there. */
async function waitsThere(db: Database, { botId, topic }: ChatPlace): Promise<boolean> {
  const here = (column: AnyColumn) => (topic === null ? isNull(column) : eq(column, topic));
  const [waits, asked] = await Promise.all([
    db
      .select({ id: chatWait.id })
      .from(chatWait)
      .where(and(eq(chatWait.botId, botId), here(chatWait.topic), isNull(chatWait.endedAt)))
      .limit(1),
    db
      .select({ id: openQuestion.id })
      .from(openQuestion)
      .where(
        and(
          eq(openQuestion.botId, botId),
          here(openQuestion.topic),
          isNull(openQuestion.dismissedAt),
          gt(openQuestion.until, new Date()),
        ),
      )
      .limit(1),
  ]);
  return waits.length + asked.length > 0;
}

/** Whether a reply stopped at the announcement of its next step. A model that does not say: no. */
async function announced(
  source: CompanySource,
  turn: OwedTurn,
  { text, open }: { text: string; open: string[] },
): Promise<boolean> {
  const { botId, topic } = turn;
  if (putsQuestion(text) || (open.length === 0 && text.length > SHORT_MAX)) return false;
  if (await waitsThere(source.db, turn)) return false;
  if (!(await budgetDesk(source).canStart(botId))) return false;
  const action = { op: "chat", topic, text: lastWords(text), open: openForCheck(open) } as const;
  return (await runReplyEndAction(source, botId, action)).goesOn === true;
}

const desks = new WeakMap<Database, CarryOnDesk>();

/** The company's one desk; it keeps no turn until the server starts it. */
export function carryOnDesk(source: CompanySource): CarryOnDesk {
  let desk = desks.get(source.db);
  if (!desk) {
    const { db, hermes, installations } = source;
    const server: CompanySource = { db, hermes, installations };
    desk = new CarryOnDesk({
      db,
      follow: (chat, signal) => follow(server, chat, signal),
      may: (turn) => mayGoOn(server, turn),
      ending: (chat) => ending(server, chat),
      send: (turn, text) => sendFor(server, turn, text),
      announced: (turn, reply) => announced(server, turn, reply),
      admit: async (botId, start) =>
        (await workLimitDesk(server).admit(botId, {
          turn: `carry:${start}`,
          kind: "carry",
          workId: start,
        })) === null,
    });
    desks.set(db, desk);
  }
  return desk;
}

/**
 * Starts a turn of its own in the chat, as `sendFor` does. One that a usage limit stops or a
 * restart cuts off goes on by itself later, as the answer to a person's message does.
 */
export async function startFor(source: CompanySource, turn: OwedTurn, text: string): Promise<void> {
  await carryOnDesk(source).expects(turn);
  await sendFor(source, turn, text);
}
