import { conversationPlace } from "@novogent/api/schemas/conversation";
import type { Reminder } from "@novogent/api/schemas/reminders";
import { useRemind, useRoutineWords } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { AlarmClock } from "lucide-react-native";

import { useBotOf } from "@/components/connections/bot-subpage";
import { useShell } from "@/components/shell/shell-context";
import { go, type Path } from "@/lib/go";

import { LaterMenu } from "./later-menu";
import { FoldedRow, FoldedRows, OwnCard } from "./notice-card";

/** Where a message stands, in words: the Bot's name or the group's. */
export function usePlaceName(chat: string): string {
  const { t } = useTranslation();
  const place = conversationPlace(chat);
  const { groups } = useShell();
  const bot = useBotOf(place?.kind === "chat" ? place.botId : "");
  if (place?.kind !== "group") return bot.name;
  return groups.groups.find(({ id }) => id === place.groupId)?.name ?? t("chat.remind.group");
}

/** The address of a message; in a group, whose messages have no place of their own, of its end. */
function messagePath(chat: string, rowId: number | null): Path | null {
  const place = conversationPlace(chat);
  if (!place) return null;
  if (place.kind === "group") return `/groups/${encodeURIComponent(place.groupId)}`;
  const search = [
    place.topic === null ? null : `topic=${encodeURIComponent(place.topic)}`,
    rowId === null ? null : `row=${rowId}`,
  ].filter(Boolean);
  return `/bots/${place.botId}${search.length > 0 ? `?${search.join("&")}` : ""}`;
}

/** The way back to the message. */
export function ShowInChat({ chat, rowId }: { chat: string; rowId: number | null }) {
  const { t } = useTranslation();
  const path = messagePath(chat, rowId);
  if (!path) return null;
  return (
    <Button testID="show-in-chat" variant="primary" onPress={() => go(path)}>
      {t("chat.pins.show")}
    </Button>
  );
}

/**
 * The messages the person asked to be reminded of whose time came, one card each with its first
 * words, the way back, Later and Done. Nobody else sees them.
 */
export function DueReminders({ reminders }: { reminders: readonly Reminder[] }) {
  return reminders.map((reminder) => <DueReminder key={reminder.id} reminder={reminder} />);
}

function DueReminder({ reminder }: { reminder: Reminder }) {
  const { t } = useTranslation();
  const { moment } = useRoutineWords();
  const remind = useRemind();
  const name = usePlaceName(reminder.chat);
  const busy = remind.busy === reminder.id;
  return (
    <OwnCard
      testID={`reminder-${reminder.id}`}
      icon={AlarmClock}
      title={reminder.text}
      line={t("chat.remind.asked", { name, when: moment(reminder.remindAt) })}
      actions={
        <>
          <Button testID="reminder-done" busy={busy} onPress={() => remind.done(reminder.id)}>
            {t("company.cards.done")}
          </Button>
          <LaterMenu disabled={busy} onPick={(until) => remind.later({ id: reminder.id, until })} />
          <ShowInChat chat={reminder.chat} rowId={reminder.rowId} />
        </>
      }
    />
  );
}

/** The reminders still to come, folded to how many and when the next one is. */
export function RemindersAhead({ reminders }: { reminders: readonly Reminder[] }) {
  const { t } = useTranslation();
  const { moment } = useRoutineWords();
  const [next] = reminders;
  if (!next) return null;
  return (
    <FoldedRows
      testID="reminders-ahead"
      label={t("chat.remind.ahead", { count: reminders.length, when: moment(next.remindAt) })}
    >
      {reminders.map((reminder) => (
        <AheadRow key={reminder.id} reminder={reminder} />
      ))}
    </FoldedRows>
  );
}

function AheadRow({ reminder }: { reminder: Reminder }) {
  const { t } = useTranslation();
  const { moment } = useRoutineWords();
  const remind = useRemind();
  const name = usePlaceName(reminder.chat);
  return (
    <FoldedRow
      title={reminder.text}
      line={t("chat.remind.comes", { name, when: moment(reminder.remindAt) })}
      end={
        <Button
          testID="reminder-drop"
          size="sm"
          accessibilityLabel={t("chat.remind.dropNamed", { text: reminder.text })}
          busy={remind.busy === reminder.id}
          onPress={() => remind.done(reminder.id)}
        >
          {t("chat.remind.drop")}
        </Button>
      }
    />
  );
}
