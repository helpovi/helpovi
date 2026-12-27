import { REMOVED_UNTIL, returnsAt } from "@novogent/api/schemas/put-off";
import type { Standing } from "@novogent/core";
import { standingOf, usePutOff, useRoutineWords, type Waits } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Text } from "@novogent/ui-native/components/text";
import type { ReactNode } from "react";
import { View } from "react-native";

import { LaterMenu } from "./later-menu";
import { FoldedRow, FoldedRows } from "./notice-card";

/** When what is away is back, or that the person removed it. */
function useAwayLine() {
  const { t } = useTranslation();
  const { moment } = useRoutineWords();
  return (until: number) =>
    until === REMOVED_UNTIL
      ? t("shell.forYou.later.removedLine")
      : t("shell.forYou.later.until", { when: moment(until) });
}

/**
 * What the person put off or removed, folded to how many and when the next is back; opened, each
 * with when it is back and Bring back now. Nothing while nothing is away.
 */
export function PutOffList<T>({
  items,
  children,
}: {
  items: readonly { key: string; until: number; item: T }[];
  /** One item's title, what a press on it opens, and its way back. */
  children: (item: T) => { title: ReactNode; back: ReactNode; onPress?: () => void };
}) {
  const { t } = useTranslation();
  const { moment } = useRoutineWords();
  const away = useAwayLine();
  const timed = items.filter(({ until }) => until !== REMOVED_UNTIL);
  const removed = items.length - timed.length;
  const next = timed[0];
  if (items.length === 0) return null;
  return (
    <FoldedRows
      testID="put-off"
      label={[
        next
          ? t("shell.forYou.later.count", { count: timed.length, when: moment(next.until) })
          : null,
        removed > 0 ? t("shell.forYou.later.removedCount", { count: removed }) : null,
      ]
        .filter((part) => part !== null)
        .join(" · ")}
    >
      {items.map(({ key, until, item }) => {
        const { title, back, onPress } = children(item);
        return (
          <FoldedRow key={key} title={title} line={away(until)} onPress={onPress} end={back} />
        );
      })}
    </FoldedRows>
  );
}

/** Takes something that waits off this person's list, with Undo. */
export function RemoveItem({
  standing,
  size,
}: {
  standing: Pick<Standing, "key" | "mark">;
  size?: "sm";
}) {
  const { t } = useTranslation();
  const later = usePutOff(standing);
  return (
    <Button
      testID="remove-item"
      variant="quiet"
      size={size}
      busy={later.busy}
      onPress={later.removeItem}
    >
      {t("shell.forYou.later.remove")}
    </Button>
  );
}

/** Brings back now what the person put off or removed. */
export function BringBack({ standing }: { standing: Pick<Standing, "key" | "mark"> }) {
  const { t } = useTranslation();
  const later = usePutOff(standing);
  return (
    <Button testID="bring-back" size="sm" busy={later.busy} onPress={later.bringBack}>
      {t("shell.forYou.later.back")}
    </Button>
  );
}

/**
 * Under an open item: Remove and Later, or for one that is away, when it is back and the way to
 * bring it back. An item already answered has neither.
 */
export function ItemLater({ item, until }: { item: Waits; until: number | null }) {
  const standing = standingOf(item);
  const later = usePutOff(standing);
  const away = useAwayLine();
  if (!item.open) return null;
  return (
    <View testID="item-later" className="flex-row flex-wrap items-center justify-end gap-3 px-1">
      {until === null ? (
        <>
          <RemoveItem standing={standing} />
          <LaterMenu
            disabled={later.busy}
            closes={standing.deadline}
            onPick={(at) =>
              later.putOff(at, returnsAt({ until: at, since: Date.now() }, standing.deadline))
            }
          />
        </>
      ) : (
        <>
          <Text size="footnote" tone="ink-2" className="min-w-40 flex-1">
            {away(until)}
          </Text>
          <BringBack standing={standing} />
        </>
      )}
    </View>
  );
}
