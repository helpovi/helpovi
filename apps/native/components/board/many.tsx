import type { BoardCard } from "@helpovi/api/schemas/board";
import type { Bot } from "@helpovi/api/schemas/bots";
import { MANY_MOVES } from "@helpovi/api/schemas/many-cards";
import type { ManyCards } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button, IconButton } from "@helpovi/ui-native/components/button";
import { Icon } from "@helpovi/ui-native/components/icon";
import { Menu, Select } from "@helpovi/ui-native/components/select";
import { Text } from "@helpovi/ui-native/components/text";
import {
  Archive,
  ArrowRight,
  Check,
  CheckCheck,
  Ellipsis,
  ListChecks,
  ListTree,
  X,
} from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useBotOptions } from "@/components/bot-options";
import { useShell } from "@/components/shell/shell-context";
import { TAB_ROOM } from "@/components/shell/tab-bar";

/** What the board does beside its tasks: picking several at once, kinds of work, and the ones put away. */
export function BoardMenu({
  onSelect,
  onArchive,
  onKinds,
}: {
  /** Left out while the board has nothing to pick. */
  onSelect?: () => void;
  onArchive: () => void;
  onKinds: () => void;
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  return (
    <>
      <IconButton
        testID="board-menu"
        icon={Ellipsis}
        variant="raised"
        label={t("board.more")}
        onPress={() => setOpen(true)}
      />
      <Menu
        open={open}
        onClose={() => setOpen(false)}
        title={t("board.more")}
        actions={[
          ...(onSelect
            ? [{ label: t("board.many.select"), icon: ListChecks, onPress: onSelect }]
            : []),
          { label: t("work.kinds.title"), icon: ListTree, onPress: onKinds },
          { label: t("board.archive.title"), icon: Archive, onPress: onArchive },
        ]}
      />
    </>
  );
}

/** Whether a card is picked, in place of its menu; the whole card is what is pressed. */
export function PickedMark({ on }: { on: boolean }) {
  return (
    <View
      className={`size-6 items-center justify-center rounded-full ${
        on ? "bg-accent" : "border-[1.5px] border-line-strong bg-elevated"
      }`}
    >
      {on ? <Icon icon={Check} size={14} tone="accent-ink" /> : null}
    </View>
  );
}

/** The room the bar takes at the foot of the board, which the page keeps free under its cards. */
export const MANY_ROOM = 120;

/** Over the foot of the board while tasks are picked: what is done to all of them, with one Undo. */
export function ManyBar({
  many,
  shown,
  bots,
}: {
  many: ManyCards;
  /** The tasks on screen, which "all" picks. */
  shown: readonly BoardCard[];
  bots: readonly Bot[];
}) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { wide } = useShell();
  const [moving, setMoving] = useState(false);
  const botOptions = useBotOptions(bots);
  const idle = many.picked.length === 0 || many.pending;
  return (
    <View
      testID="selection-bar"
      accessibilityRole="toolbar"
      accessibilityLabel={t("board.many.label")}
      style={{ bottom: insets.bottom + (wide ? 12 : TAB_ROOM) }}
      className="absolute inset-x-4 max-w-xl gap-1 self-center rounded-3xl bg-elevated p-2 shadow-float"
    >
      <View className="flex-row flex-wrap items-center">
        <IconButton
          testID="clear-picked"
          icon={X}
          label={t("board.many.stop")}
          onPress={many.stop}
        />
        <Text
          size="subhead"
          strong
          accessibilityLiveRegion="polite"
          className="min-w-32 flex-1 px-1 tabular-nums"
        >
          {t("board.many.count", { count: many.picked.length })}
        </Text>
        {many.picked.length < shown.length ? (
          <Button
            testID="pick-all"
            size="sm"
            variant="quiet"
            icon={CheckCheck}
            onPress={() => many.all(shown)}
          >
            {t("board.many.all")}
          </Button>
        ) : null}
      </View>
      <View className="flex-row flex-wrap items-center gap-2">
        <Button testID="move-picked" disabled={idle} onPress={() => setMoving(true)}>
          {t("board.card.moveTo")}
        </Button>
        <Select
          label={t("board.many.give")}
          value={null}
          options={[...botOptions, { value: "", label: t("board.newCard.nobody") }]}
          onChange={(id) => many.give(id || null)}
          trigger={(open) => (
            <Button testID="give-picked" disabled={idle} onPress={open}>
              {t("board.many.give")}
            </Button>
          )}
        />
        <Button
          testID="archive-picked"
          icon={Archive}
          disabled={idle}
          onPress={() => many.move("archived")}
        >
          {t("board.card.archive")}
        </Button>
      </View>
      <Menu
        open={moving}
        onClose={() => setMoving(false)}
        title={t("board.card.moveTo")}
        actions={MANY_MOVES.flatMap((to) =>
          to === "archived"
            ? []
            : [
                {
                  label: t(`board.columns.${to}`),
                  icon: ArrowRight,
                  onPress: () => many.move(to),
                },
              ],
        )}
      />
    </View>
  );
}
