import type { BoardCard } from "@helpovi/api/schemas/board";
import type { Bot } from "@helpovi/api/schemas/bots";
import { MANY_MOVES } from "@helpovi/api/schemas/many-cards";
import type { ManyCards } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { hueForBot } from "@helpovi/tokens";
import { Button, buttonVariants, iconButtonVariants } from "@helpovi/ui/components/button";
import { Archive, ArrowRight, Ellipsis, ListChecks, ListTree } from "lucide-react";

import { BotFace } from "@/components/bot-face";
import { SelectionToolbar } from "@/components/selection-toolbar";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/shell/menu";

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
  return (
    <Menu>
      <MenuTrigger
        data-action="board-menu"
        aria-label={t("board.more")}
        title={t("board.more")}
        className={iconButtonVariants({ variant: "raised", size: "lg" })}
      >
        <Ellipsis aria-hidden strokeWidth={2.2} />
      </MenuTrigger>
      <MenuContent align="end">
        {onSelect ? (
          <MenuItem data-action="select-cards" icon={<ListChecks aria-hidden />} onClick={onSelect}>
            {t("board.many.select")}
          </MenuItem>
        ) : null}
        <MenuItem data-action="open-kinds" icon={<ListTree aria-hidden />} onClick={onKinds}>
          {t("work.kinds.title")}
        </MenuItem>
        <MenuItem data-action="open-archive" icon={<Archive aria-hidden />} onClick={onArchive}>
          {t("board.archive.title")}
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

/** In place of the board's filter while tasks are picked: what is done to all of them, with one Undo. */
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
  const idle = many.picked.length === 0 || many.pending;
  // A search may hide some of the picked tasks, which stay picked.
  const inView = new Set(shown.map(({ id }) => id));
  return (
    <SelectionToolbar
      label={t("board.many.label")}
      allLabel={t("board.many.all")}
      clearLabel={t("board.many.stop")}
      count={many.picked.filter(({ id }) => inView.has(id)).length}
      total={shown.length}
      words={t("board.many.count", { count: many.picked.length })}
      onAll={(all) => many.all(all ? shown : [])}
      onClear={many.stop}
    >
      <Menu>
        <MenuTrigger
          data-action="move-picked"
          disabled={idle}
          className={buttonVariants({ variant: "accent" })}
        >
          {t("board.card.moveTo")}
        </MenuTrigger>
        <MenuContent align="end">
          {MANY_MOVES.filter((to) => to !== "archived").map((to) => (
            <MenuItem
              key={to}
              data-move={to}
              icon={<ArrowRight aria-hidden />}
              onClick={() => many.move(to)}
            >
              {t(`board.columns.${to}`)}
            </MenuItem>
          ))}
        </MenuContent>
      </Menu>
      <Menu>
        <MenuTrigger
          data-action="give-picked"
          disabled={idle}
          className={buttonVariants({ variant: "accent" })}
        >
          {t("board.many.give")}
        </MenuTrigger>
        <MenuContent align="end">
          {bots.map((bot) => (
            <MenuItem
              key={bot.id}
              data-give={bot.id}
              icon={<BotFace botId={bot.id} hue={hueForBot(bot)} size={20} />}
              onClick={() => many.give(bot.id)}
            >
              {bot.name}
            </MenuItem>
          ))}
          <MenuItem data-give="" onClick={() => many.give(null)}>
            {t("board.newCard.nobody")}
          </MenuItem>
        </MenuContent>
      </Menu>
      <Button
        variant="accent"
        data-action="archive-picked"
        disabled={idle}
        icon={<Archive aria-hidden strokeWidth={2} />}
        onClick={() => many.move("archived")}
      >
        {t("board.card.archive")}
      </Button>
    </SelectionToolbar>
  );
}
