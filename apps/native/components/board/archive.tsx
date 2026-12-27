import type { CardView } from "@novogent/api/schemas/board";
import {
  useArchivedCards,
  useCardNote,
  useKeepCard,
  useMoveCard,
  useWhen,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { hueForBot } from "@novogent/tokens";
import { Button } from "@novogent/ui-native/components/button";
import { Row, Tile } from "@novogent/ui-native/components/list";
import { SearchField } from "@novogent/ui-native/components/search-field";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { EmptyState, ListSkeleton, LoadError, Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { Archive, Clock } from "lucide-react-native";
import { useRef, useState } from "react";
import { View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { go } from "@/lib/go";

import { PutOffSheet } from "./card-plan";
import { useBoardBots } from "./live";

/** The tasks put away, searched by their words; each opens its page, where it is brought back. */
export function ArchiveSheet({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation();
  const [words, setWords] = useState("");
  const [open, setOpen] = useState(true);
  const chosen = useRef<string | null>(null);
  const archive = useArchivedCards(words);
  const { bots } = useBoardBots();
  const when = useWhen();
  const cards = archive.data?.cards ?? [];
  const more = (archive.data?.total ?? 0) - cards.length;
  return (
    <Sheet
      open={open}
      onClose={() => setOpen(false)}
      onGone={() => {
        onClose();
        if (chosen.current) go(`/board/${chosen.current}`);
      }}
      title={t("board.archive.title")}
    >
      <View testID="board-archive" className="min-h-40 gap-3">
        <Text size="subhead" tone="ink-2" className="px-5">
          {t("board.archive.hint")}
        </Text>
        <View className="px-5">
          <SearchField
            testID="archive-search"
            label={t("board.archive.search")}
            value={words}
            onChange={setWords}
          />
        </View>
        {archive.isPending ? (
          <ListSkeleton rows={3} />
        ) : archive.isError ? (
          <LoadError
            message={t("board.archive.loadError")}
            onRetry={() => void archive.refetch()}
          />
        ) : cards.length === 0 && words.trim() === "" ? (
          <EmptyState title={t("board.archive.empty")} />
        ) : cards.length === 0 ? (
          <Text
            size="subhead"
            tone="ink-2"
            accessibilityLiveRegion="polite"
            className="px-5 py-6 text-center"
          >
            {t("board.search.noMatch", { query: words.trim() })}
          </Text>
        ) : (
          <View className="px-1">
            {cards.map((card) => {
              const bot = bots.find(({ id }) => id === (card.maker ?? card.botId));
              return (
                <Row
                  key={card.id}
                  testID={`archived-${card.id}`}
                  title={card.title}
                  subtitle={
                    card.completedAt
                      ? t("board.finishedAt", { time: when.day(card.completedAt) })
                      : t("board.archive.unfinished")
                  }
                  leading={
                    bot ? (
                      <BotFace botId={bot.id} hue={hueForBot(bot)} size={32} />
                    ) : (
                      <Tile icon={Archive} />
                    )
                  }
                  opens
                  onPress={() => {
                    chosen.current = card.id;
                    setOpen(false);
                  }}
                />
              );
            })}
          </View>
        )}
        {more > 0 ? (
          <Text size="footnote" tone="ink-2" className="px-5">
            {t("board.archive.more", { count: more })}
          </Text>
        ) : null}
      </View>
    </Sheet>
  );
}

/** A task up next that nobody touched for weeks: it stays, waits for a day or goes away. */
export function Untouched({ card }: { card: CardView }) {
  const { t } = useTranslation();
  const line = useCardNote()(card);
  const kept = useKeepCard(card);
  const { move, pending } = useMoveCard();
  const [putting, setPutting] = useState(false);
  const busy = pending || kept.pending;
  return (
    <View testID="card-untouched">
      <Notice
        icon={Clock}
        action={
          <View className="flex-row flex-wrap gap-2">
            <Button
              testID="keep-card"
              variant="primary"
              size="sm"
              busy={kept.pending}
              disabled={busy}
              onPress={kept.keep}
            >
              {t("board.untouched.keep")}
            </Button>
            <Button
              testID="put-off-untouched"
              size="sm"
              disabled={busy}
              onPress={() => setPutting(true)}
            >
              {t("board.putOff.set")}
            </Button>
            <Button
              testID="archive-untouched"
              size="sm"
              disabled={busy}
              onPress={() => move(card, "archived")}
            >
              {t("board.card.archive")}
            </Button>
          </View>
        }
      >
        {line ?? ""}
      </Notice>
      {putting ? (
        <PutOffSheet
          until={null}
          onClose={() => setPutting(false)}
          onPick={(until) => {
            setPutting(false);
            move(card, "scheduled", { until });
          }}
        />
      ) : null}
    </View>
  );
}
