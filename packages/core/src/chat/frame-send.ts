import { PREVIEW_PROMPT_MAX } from "@helpovi/api/schemas/chat";

import type { FrameAck } from "./frame.ts";

/** Hermes lets a widget send one prompt a second. */
const SEND_GAP_MS = 1000;

/** Hands a page's prompt to its Bot as a turn with no message of the person shown. */
export type FrameSend = (prompt: string) => Promise<void>;

/** Asks the Bot for a page again that shows its reader nothing. */
export const blankPagePrompt = (title: string): string =>
  `The page "${title}" in your reply is blank on my screen. Find out why, correct it, look at it with check_reply and send it again.`;

/**
 * Hands on a prompt a page in a frame sent and answers the page how it went. Without `onSend`, or
 * without a press inside the frame just before it, the prompt answers undelivered.
 */
export async function deliverPrompt(
  prompt: string,
  {
    onSend,
    pressed,
    lastSend,
    reply,
  }: {
    onSend: FrameSend | null;
    /** Whether the person pressed inside the frame just now. */
    pressed: () => Promise<boolean | undefined>;
    /** When the frame's last prompt went out, kept by the frame. */
    lastSend: { current: number };
    reply: (ack: FrameAck) => void;
  },
): Promise<void> {
  if (!onSend || !(await pressed())) return reply({ ok: false, error: "undelivered" });
  if (!prompt) return reply({ ok: false, error: "invalid" });
  if (prompt.length > PREVIEW_PROMPT_MAX)
    return reply({ ok: false, error: "too_long", maxLength: PREVIEW_PROMPT_MAX });
  const wait = lastSend.current + SEND_GAP_MS - Date.now();
  if (wait > 0) return reply({ ok: false, error: "throttled", retryAfterMs: wait });
  lastSend.current = Date.now();
  onSend(prompt).then(
    () => reply({ ok: true }),
    () => reply({ ok: false, error: "undelivered" }),
  );
}
