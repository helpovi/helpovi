import { type BotCard, CARD_NOTE_MAX, CARD_REASONS } from "@novogent/api/schemas/cards";
import { HUB_CARD_FOLD, useHubCard, useHubCards } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { DEFAULT_BOT_HUE, hueForBot } from "@novogent/tokens";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Card } from "@novogent/ui-native/components/list";
import { EmptyState, ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { Check, ThumbsDown, ThumbsUp } from "lucide-react-native";
import { useState } from "react";
import { Pressable, View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { Markdown } from "@/components/chat/markdown";
import { CompanyCardLink } from "@/components/company/card-link";
import { LaterMenu } from "@/components/for-you/later-menu";
import { PutOffList } from "@/components/for-you/put-off";
import { useShell } from "@/components/shell/shell-context";
import { go } from "@/lib/go";

import { CardReplies, CardWhy } from "./card-reply";
import { LeftOut } from "./left-out";
import { useBotNames } from "./rule-change";

/**
 * For you: the cards Bots raised (the morning brief, follow-ups and deadlines), each rated helpful
 * or not (and why not), postponed for the person alone or marked done, with Undo for the last two;
 * those they postponed fold under the list, and one that is back leads it. With `hideWhenQuiet` it
 * shows no list while no card is there. What the brief and the person's own look left out folds
 * under it.
 */
export function HubCards({ hideWhenQuiet = false }: { hideWhenQuiet?: boolean }) {
  const { t } = useTranslation();
  const botName = useBotNames();
  const cards = useHubCards();
  const list = cards.data?.cards ?? [];
  const away = cards.data?.putOff ?? [];
  const held = (cards.data?.later ?? 0) - away.length;
  if (hideWhenQuiet && cards.data && list.length === 0 && cards.data.later === 0)
    return <LeftOut />;

  return (
    <View testID="hub-cards" className="gap-3">
      <Text size="title" accessibilityRole="header" className="px-1">
        {t("company.cards.title")}
      </Text>
      {cards.isError ? (
        <LoadError message={t("company.cards.loadError")} onRetry={() => void cards.refetch()} />
      ) : cards.isPending ? (
        <ListSkeleton rows={2} />
      ) : list.length === 0 ? (
        <EmptyState title={t("company.cards.quiet")} />
      ) : (
        list.map((card) => <CardItem key={card.id} card={card} author={botName(card.botId)} />)
      )}
      <PutOffList
        items={away.map((card) => ({ key: `raised:${card.id}`, until: card.showAt, item: card }))}
      >
        {(card) => ({ title: card.title, back: <CardBack card={card} /> })}
      </PutOffList>
      {held > 0 ? (
        <Text size="footnote" tone="ink-2" className="px-1">
          {t("company.cards.later", { count: held })}
        </Text>
      ) : null}
      <LeftOut />
    </View>
  );
}

function CardBack({ card }: { card: BotCard }) {
  const { t } = useTranslation();
  const { bringBack } = useHubCard(card);
  return (
    <Button testID="bring-back" size="sm" onPress={bringBack}>
      {t("shell.forYou.later.back")}
    </Button>
  );
}

function CardItem({ card, author }: { card: BotCard; author: string }) {
  const { t } = useTranslation();
  const { roster } = useShell();
  const act = useHubCard(card);
  const { busy, due } = act;
  const [open, setOpen] = useState(false);
  const row = roster.rows.find(({ id }) => id === card.botId);
  const long = card.body.length > HUB_CARD_FOLD;
  const rated = (rating: "helpful" | "not_helpful") => card.rating === rating;

  return (
    <Card className="gap-2 px-4 py-3">
      <View testID={`hub-card-${card.id}`} className="flex-row flex-wrap items-center gap-x-2">
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={author}
          onPress={() => go(`/bots/${card.botId}`)}
          className="min-h-11 shrink flex-row items-center gap-2"
        >
          <BotFace botId={card.botId} hue={row ? hueForBot(row.bot) : DEFAULT_BOT_HUE} size={24} />
          <Text size="footnote" strong className="shrink">
            {author}
          </Text>
        </Pressable>
        <Text size="footnote" tone="ink-2" className="shrink">
          {[
            "",
            t(`company.cards.kind.${card.kind}`),
            ...(card.returned ? [t("shell.forYou.later.returned")] : []),
          ].join(" · ")}
        </Text>
      </View>
      <View className="gap-0.5">
        <Text size="subhead" strong accessibilityRole="header">
          {card.title}
        </Text>
        {due ? (
          <Text
            size="footnote"
            strong
            tone={due.state === "overdue" ? "danger" : due.state === "soon" ? "ink" : "ink-2"}
            className="tabular-nums"
          >
            {due.text}
          </Text>
        ) : null}
      </View>
      <CardWhy card={card} />
      {card.body ? (
        <View className={long && !open ? "max-h-36 overflow-hidden" : ""}>
          <Markdown text={card.body} />
        </View>
      ) : null}
      {long ? (
        <View className="-ms-3 items-start">
          <Button
            variant="quiet"
            size="sm"
            accessibilityState={{ expanded: open }}
            onPress={() => setOpen((was) => !was)}
          >
            {open ? t("company.cards.less") : t("company.cards.more")}
          </Button>
        </View>
      ) : null}
      {card.taskId ? <CompanyCardLink cardId={card.taskId} /> : null}
      {row?.can.message ? <CardReplies card={card} author={author} /> : null}
      <View className="flex-row flex-wrap items-center gap-2 pt-1">
        <IconButton
          testID="card-helpful"
          icon={ThumbsUp}
          variant={rated("helpful") ? "primary" : "filled"}
          label={t("company.cards.helpful")}
          accessibilityState={{ selected: rated("helpful"), disabled: busy }}
          disabled={busy}
          onPress={() => act.rate("helpful")}
        />
        <IconButton
          testID="card-not-helpful"
          icon={ThumbsDown}
          variant={rated("not_helpful") ? "primary" : "filled"}
          label={t("company.cards.notHelpful")}
          accessibilityState={{ selected: rated("not_helpful"), disabled: busy }}
          disabled={busy}
          onPress={() => act.rate("not_helpful")}
        />
        <View className="flex-1" />
        <LaterMenu
          disabled={busy}
          closes={card.kind === "deadline" ? card.dueAt : null}
          onPick={act.postpone}
        />
        <Button
          testID="card-done"
          variant="primary"
          icon={Check}
          disabled={busy}
          onPress={act.done}
        >
          {t("company.cards.done")}
        </Button>
      </View>
      {rated("not_helpful") ? <CardReason card={card} act={act} /> : null}
      {card.quieter ? (
        <Text testID="quieter" size="footnote" tone="ink-2">
          {t("company.cards.quieter", { bot: author })}
        </Text>
      ) : null}
    </Card>
  );
}

/** What was wrong with a card that did not help: three reasons, a sentence, and never again. */
function CardReason({ card, act }: { card: BotCard; act: ReturnType<typeof useHubCard> }) {
  const { t } = useTranslation();
  const { busy, never } = act;
  const [note, setNote] = useState(card.note ?? "");
  const changed = note.trim() !== (card.note ?? "");
  const save = () => {
    if (changed && !busy) act.explain(note);
  };
  return (
    <View testID="card-reason" className="gap-3 rounded-xl bg-fill-1 p-3">
      <Text size="footnote" tone="ink-2" strong>
        {t("company.cards.reason.title")}
      </Text>
      <View className="flex-row flex-wrap gap-x-2 gap-y-3">
        {CARD_REASONS.map((reason) => {
          const on = card.reason === reason;
          return (
            <Button
              key={reason}
              testID={`reason-${reason}`}
              size="sm"
              variant={on ? "primary" : "secondary"}
              accessibilityState={{ selected: on, disabled: busy }}
              disabled={busy}
              onPress={() => act.because(reason)}
            >
              {t(`company.cards.reason.${reason}`)}
            </Button>
          );
        })}
      </View>
      <Field
        testID="card-note"
        label={t("company.cards.reason.note")}
        value={note}
        maxLength={CARD_NOTE_MAX}
        autoComplete="off"
        returnKeyType="done"
        onChangeText={setNote}
        onSubmitEditing={save}
      />
      <View className="flex-row flex-wrap gap-2">
        {changed ? (
          <Button testID="save-note" disabled={busy} onPress={save}>
            {t("company.cards.reason.save")}
          </Button>
        ) : null}
        <Button
          testID="never-raise"
          variant="quiet"
          busy={never.busy}
          disabled={never.kept}
          onPress={never.save}
        >
          {t("company.cards.never.press")}
        </Button>
      </View>
    </View>
  );
}
