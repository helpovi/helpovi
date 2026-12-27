import type { Phone } from "./address.ts";
import type { AppleNote } from "./apple.ts";

/**
 * What the phone shows when its extension could not read the note. Its text is also the key of the
 * app's own translation (`phonePermissions.news` in packages/i18n), which the phone puts in its place.
 */
const GENERAL = "You have news. Open Novogent to see it.";

const GONE = new Set(["Unregistered", "ExpiredToken", "BadDeviceToken", "DeviceTokenNotForTopic"]);

/** Whether Apple will never deliver to the address again, by the reason it gave. */
export const isGone = (reason: string | undefined): boolean =>
  reason !== undefined && GONE.has(reason);

/** The message to Apple that carries a server's encrypted note under a general text. */
export function carrying(
  phone: Phone,
  note: Buffer,
  { expires, urgent }: Pick<AppleNote, "expires" | "urgent">,
): AppleNote {
  return {
    phone,
    payload: JSON.stringify({
      aps: { alert: { title: "Novogent", "loc-key": GENERAL }, "mutable-content": 1 },
      note: note.toString("base64"),
    }),
    expires,
    urgent,
  };
}
