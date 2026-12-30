import { BOT_CHAT, readConversationsWith } from "@helpovi/auth/conversations";

import { accessFor } from "../access/access";
import { RETURN_MAX_MS } from "../schemas/waits";
import { TooManyReturns, TooManyWaits, WaitTimeRefused } from "../waits/desk";
import { waitDesk } from "../waits/start";
import type { RaiseCardArgs } from "./cards";
import type { CompanySource } from "./installations";
import { lookActsFor } from "./looks";
import { inChat } from "./shared";
import { quoted } from "./turn";

// What a look found goes to the same Bot in the person's own chat (ADR-024). The run that read
// strangers' mail stays fenced, and the turn it starts settles the matter with the person's rights.

const LABEL_MAX = 120;

/** What the turn is told of the finding; every word of it came out of mail or a calendar. */
const findingText = ({ title, body, why, sources, due_at: due }: RaiseCardArgs): string =>
  [
    `What it is: ${quoted(title)}`,
    ...(body ? [`What was read: ${quoted(body)}`] : []),
    ...(why ? [`Why it matters: ${quoted(why)}`] : []),
    ...(due ? [`Due: ${due}`] : []),
    ...(sources.length > 0 ? [`Where it stands: ${JSON.stringify(sources)}`] : []),
  ].join("\n");

/**
 * Has the Bot take up in the person's chat what its look for them found, now or at the time the
 * finding names. False where it cannot, and the finding then stays a card.
 */
export async function takeUpFinding(
  source: CompanySource,
  botId: string,
  userId: string,
  finding: RaiseCardArgs,
  now = Date.now(),
): Promise<boolean> {
  const { db } = source;
  if (!(await lookActsFor(db, userId))) return false;
  const { main } = await readConversationsWith(db, userId, botId);
  const place = { botId, topic: main === BOT_CHAT ? null : main, userId };
  if (!(await inChat(db, await accessFor(source, userId), place))) return false;
  const at = finding.show_at ? Date.parse(finding.show_at) : now;
  if (at - now > RETURN_MAX_MS) return false;
  try {
    await waitDesk(source).set(place, {
      condition: { kind: "time", found: true },
      label: finding.title.slice(0, LABEL_MAX),
      next: findingText(finding),
      until: Math.max(at, now + 1000),
    });
    return true;
  } catch (error) {
    if (
      error instanceof TooManyWaits ||
      error instanceof TooManyReturns ||
      error instanceof WaitTimeRefused
    )
      return false;
    throw error;
  }
}
