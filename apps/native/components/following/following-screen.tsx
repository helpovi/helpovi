import type { Matter } from "@novogent/api/schemas/following";
import {
  useFollowing,
  useMatterActions,
  useMatterHistory,
  useMatterWords,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Icon } from "@novogent/ui-native/components/icon";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { EmptyState, ListSkeleton, LoadError, Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { ChevronDown, ChevronUp, Info, Pause, Play, X } from "lucide-react-native";
import { type ReactNode, useState } from "react";
import { View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { BotSubpage, useBotOf } from "@/components/connections/bot-subpage";
import { go, type Path } from "@/lib/go";

type Words = ReturnType<typeof useMatterWords>;

/** What a Bot looks after between chats, one card for each matter, and what ended lately. */
export function FollowingScreen({
  botId,
  matter,
}: {
  botId: string;
  /** The one that is open at first. */
  matter: string | undefined;
}) {
  const { t } = useTranslation();
  const { name } = useBotOf(botId);
  const { query, open, over, partial } = useFollowing(botId);
  const words = useMatterWords(name);
  const list = (matters: readonly Matter[]) =>
    matters.map((each) => (
      <MatterCard
        key={each.key}
        botId={botId}
        name={name}
        matter={each}
        words={words}
        start={each.key === matter}
      />
    ));
  return (
    <BotSubpage botId={botId} title={t("following.title")} intro={t("following.intro", { name })}>
      {query.isPending ? (
        <ListSkeleton rows={4} />
      ) : query.isError && open.length + over.length === 0 ? (
        <LoadError
          art={<BotFace botId={botId} size={64} state="offline" />}
          message={t("following.loadFailed", { name })}
          onRetry={() => void query.refetch()}
        />
      ) : (
        <View testID="following" className="gap-6">
          {partial ? <Notice icon={Info}>{t("following.partial", { name })}</Notice> : null}
          {open.length > 0 ? (
            <Section title={t("following.now")}>{list(open)}</Section>
          ) : (
            <EmptyState title={t("following.empty", { name })} />
          )}
          {over.length > 0 ? <Section title={t("following.over")}>{list(over)}</Section> : null}
        </View>
      )}
    </BotSubpage>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View className="gap-2">
      <Text size="footnote" tone="ink-2" strong accessibilityRole="header" className="px-1">
        {title}
      </Text>
      {children}
    </View>
  );
}

/** One matter: its newest word, and opened, what it waits for and what changed, by date. */
function MatterCard({
  botId,
  name,
  matter,
  words,
  start,
}: {
  botId: string;
  name: string;
  matter: Matter;
  words: Words;
  start: boolean;
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(start);
  const [ending, setEnding] = useState(false);
  const act = useMatterActions(botId, matter);
  const title = words.title(matter);
  const { end } = act;
  const ends = end && matter.over !== "done" ? end : null;
  const lines = [...words.notes(matter), ...words.looks(matter)];
  return (
    <View testID={`matter-${matter.key}`} className="rounded-3xl bg-elevated shadow-card">
      <Pressable
        testID="open-matter"
        accessibilityState={{ expanded: open }}
        accessibilityLabel={[title, words.state(matter), ...lines, words.at(matter)].join(", ")}
        onPress={() => setOpen((was) => !was)}
        className="min-h-14 flex-row items-start gap-2 px-4 py-3"
      >
        <View className="flex-1 gap-0.5">
          <Text strong>{title}</Text>
          <Text size="footnote" tone="ink-2" numberOfLines={open ? undefined : 2}>
            {words.state(matter)}
          </Text>
          {lines.map((line) => (
            <Text key={line} size="footnote" tone="ink-2">
              {line}
            </Text>
          ))}
          <Text size="caption" tone="ink-3" className="tabular-nums">
            {words.at(matter)}
          </Text>
        </View>
        <Icon icon={open ? ChevronUp : ChevronDown} size={16} tone="ink-3" />
      </Pressable>
      {act.pause || act.resume || ends ? (
        <View className="flex-row justify-end gap-1 px-2 pb-2">
          {act.pause ? (
            <IconButton
              testID="pause-matter"
              icon={Pause}
              label={t("following.pause", { title })}
              disabled={act.busy}
              onPress={act.pause}
            />
          ) : act.resume ? (
            <IconButton
              testID="resume-matter"
              icon={Play}
              label={t("following.resume", { title })}
              disabled={act.busy}
              onPress={act.resume}
            />
          ) : null}
          {ends ? (
            <IconButton
              testID="end-matter"
              icon={X}
              label={t("following.end", { title })}
              disabled={act.busy}
              onPress={() => (ends.asks ? setEnding(true) : ends.run())}
            />
          ) : null}
        </View>
      ) : null}
      {open ? <MatterBody botId={botId} matter={matter} words={words} /> : null}
      <Sheet
        open={ending}
        onClose={() => setEnding(false)}
        title={t("following.endTitle", { title })}
      >
        <View className="gap-3 px-5 pb-2">
          <Text size="subhead" tone="ink-2">
            {t("following.endBody", { name })}
          </Text>
          <Button
            testID="confirm-end"
            variant="danger"
            size="lg"
            busy={act.busy}
            onPress={() => {
              setEnding(false);
              end?.run();
            }}
          >
            {t("following.endConfirm")}
          </Button>
          <Button size="lg" onPress={() => setEnding(false)}>
            {t("following.endCancel")}
          </Button>
        </View>
      </Sheet>
    </View>
  );
}

function Heading({ children }: { children: string }) {
  return (
    <Text size="footnote" tone="ink-2" strong accessibilityRole="header">
      {children}
    </Text>
  );
}

function MatterBody({ botId, matter, words }: { botId: string; matter: Matter; words: Words }) {
  const { t } = useTranslation();
  const { query, entries } = useMatterHistory(botId, matter, true);
  const waits = words.waitsFor(matter);
  return (
    <View className="gap-4 px-4 pb-3.5">
      {waits.length > 0 ? (
        <View testID="waits-for" className="gap-1">
          <Heading>{t("following.waitsFor")}</Heading>
          {waits.map((line) => (
            <Text key={line} size="subhead">
              {line}
            </Text>
          ))}
        </View>
      ) : null}
      <View className="gap-1">
        <Heading>{t("following.history")}</Heading>
        {query.isPending ? (
          <Text size="footnote" tone="ink-2">
            {t("common.loading")}
          </Text>
        ) : query.isError && entries.length === 0 ? (
          <View className="flex-row flex-wrap items-center gap-3">
            <Text size="footnote" tone="ink-2" accessibilityRole="alert" className="shrink">
              {t("following.historyFailed")}
            </Text>
            <Button size="sm" onPress={() => void query.refetch()}>
              {t("common.retry")}
            </Button>
          </View>
        ) : entries.length === 0 ? (
          <Text size="footnote" tone="ink-2">
            {t("following.historyEmpty")}
          </Text>
        ) : (
          <View className="gap-2">
            {entries.map(({ key, kind, time, text }) => (
              <View key={key} testID={`entry-${kind}`} accessible>
                <Text size="caption" tone="ink-3" className="tabular-nums">
                  {time}
                </Text>
                <Text size="subhead" numberOfLines={4}>
                  {text}
                </Text>
              </View>
            ))}
          </View>
        )}
      </View>
      <View className="items-start">
        {matter.cards.map(({ id, title }) => (
          <Source key={id} to={`/board/${encodeURIComponent(id)}`}>
            {t("following.openTask", { title })}
          </Source>
        ))}
        {matter.routines.map((routine) => (
          <Source key={routine.id} to={`/bots/${botId}/routines/${encodeURIComponent(routine.id)}`}>
            {t("following.openRoutine", { title: words.routineName(routine) })}
          </Source>
        ))}
        {matter.waits.map(({ id, topic }) => (
          <Source
            key={id}
            to={`/bots/${botId}${topic === null ? "" : `?topic=${encodeURIComponent(topic)}`}`}
          >
            {t("following.openChat")}
          </Source>
        ))}
      </View>
    </View>
  );
}

/** A way to what a matter is made of. */
function Source({ to, children }: { to: Path; children: string }) {
  return (
    <Pressable accessibilityRole="link" onPress={() => go(to)} className="min-h-11 justify-center">
      <Text size="footnote" tone="ink-2" className="underline">
        {children}
      </Text>
    </Pressable>
  );
}
