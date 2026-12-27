import { laterChoices } from "@novogent/core";
import { useTranslation } from "@novogent/i18n";
import type { MenuAction } from "@novogent/ui-native/components/select";
import { CalendarClock, Clock } from "lucide-react-native";

import { PickMoment } from "@/components/for-you/later-menu";

/** The part of a message box's send menu that keeps the message for a time. */
export function useSendLaterItems({
  onSend,
  onPick,
}: {
  onSend: (at: number) => void;
  /** Opens the choice of a time of one's own (`PickSendTime`). */
  onPick: () => void;
}): () => MenuAction[] {
  const { t } = useTranslation();
  // Each choice names what it does: a phone's menu has no heading over a part of it.
  const named = (when: string) => `${t("chat.later.label")}: ${when}`;
  return () => [
    ...laterChoices(Date.now()).map(({ choice, at }) => ({
      label: named(t(`chat.remind.at.${choice}`)),
      icon: Clock,
      onPress: () => onSend(at),
    })),
    { label: named(t("shell.forYou.later.pick")), icon: CalendarClock, onPress: onPick },
  ];
}

/** A day and time for a message, within a month. */
export function PickSendTime({
  onClose,
  onPick,
}: {
  onClose: () => void;
  onPick: (at: number) => void;
}) {
  const { t } = useTranslation();
  return (
    <PickMoment
      words={{
        title: t("chat.later.pickTitle"),
        save: t("chat.later.save"),
        hint: t("chat.later.hint"),
      }}
      onClose={onClose}
      onPick={onPick}
    />
  );
}
