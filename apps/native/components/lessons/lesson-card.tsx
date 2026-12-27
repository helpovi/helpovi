import type { Lesson } from "@novogent/api/schemas/lessons";
import {
  differenceParts,
  lessonItemTitle,
  useBotOf,
  useLesson,
  useLessonDifference,
  useSourceWords,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Icon } from "@novogent/ui-native/components/icon";
import { Card } from "@novogent/ui-native/components/list";
import { Segmented } from "@novogent/ui-native/components/segmented";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { ListSkeleton, Loaded, LoadError } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { Check, GraduationCap, Lightbulb, type LucideIcon, NotebookPen } from "lucide-react-native";
import { Fragment, type ReactNode, useState } from "react";
import { Pressable, View } from "react-native";

import { go } from "@/lib/go";

type Item = Lesson["items"][number];

const ICONS: Record<Item["kind"], LucideIcon> = {
  skill: GraduationCap,
  fact: Lightbulb,
  rule: NotebookPen,
};

/**
 * What a Bot took from what it was handed: each skill and fact with its source and an undo, the
 * rules that wait for a tick beside the sentence they come from, what it left out, and its
 * questions. `fallback` stands in where the lesson is somebody else's.
 */
export function LessonCard({
  id,
  botId,
  fallback,
}: {
  id: string;
  botId: string;
  fallback: ReactNode;
}) {
  const { t } = useTranslation();
  const { name } = useBotOf(botId);
  const words = useSourceWords();
  const { lesson, foreign, undo, undoing, rules } = useLesson(id, botId);
  if (lesson.isPending) return <ListSkeleton rows={2} />;
  if (foreign) return fallback;
  if (!lesson.data)
    return <LoadError message={t("lessons.card.failed")} onRetry={() => void lesson.refetch()} />;
  const { items, sources, leftOut, questions, recording } = lesson.data;
  const kept = items.filter(({ state }) => state !== "waits");
  const waiting = items.filter(({ state }) => state === "waits");
  // With one source its name stands above; with several each thing names its own.
  const placeOf = ({ source, place }: Item) => {
    const from = sources.length > 1 ? sources[source] : undefined;
    return [from ? words([from]) : null, place].filter(Boolean).join(", ");
  };
  return (
    <View testID={`lesson-${id}`}>
      <Card className="gap-4 p-4">
        <View className="gap-0.5">
          <Text strong accessibilityRole="header">
            {t("lessons.card.title", { name })}
          </Text>
          <Text size="footnote" tone="ink-2">
            {t("lessons.card.from", { sources: words(sources) })}
          </Text>
        </View>
        {items.length === 0 ? (
          <Text size="subhead" tone="ink-2">
            {t("lessons.card.nothing")}
          </Text>
        ) : null}
        {kept.map((item) => (
          <KeptItem
            key={item.id}
            item={item}
            botId={botId}
            place={placeOf(item)}
            busy={undoing === item.id}
            disabled={undoing !== null}
            onUndo={() => undo(item.id)}
          />
        ))}
        {waiting.length > 0 ? (
          <View className="gap-3">
            <View>
              <Text size="subhead" strong accessibilityRole="header">
                {t("lessons.card.rules")}
              </Text>
              <Text size="footnote" tone="ink-2">
                {t("lessons.card.rulesNote")}
              </Text>
            </View>
            {waiting.map((item) => (
              <WaitingRule
                key={item.id}
                item={item}
                place={placeOf(item)}
                on={rules.ticked.has(item.id)}
                onTick={(on) => rules.tick(item.id, on)}
              />
            ))}
            <Segmented
              legend={t("rules.scope.label")}
              value={rules.scope}
              options={rules.scopes.map((value) => ({
                value,
                label:
                  value === "bot" ? t("lessons.card.onlyBot", { name }) : t(`rules.scope.${value}`),
              }))}
              onChange={rules.setScope}
            />
            <Button
              testID="accept-rules"
              variant="primary"
              busy={rules.accepting}
              disabled={rules.picked === 0}
              onPress={rules.accept}
            >
              {t("lessons.card.accept", { count: rules.picked })}
            </Button>
          </View>
        ) : null}
        {leftOut.length > 0 ? (
          <Lines
            title={t("lessons.card.left")}
            lines={leftOut.map(({ what, why }) => `${what} ${t(`lessons.card.leftWhy.${why}`)}`)}
          />
        ) : null}
        {questions.length > 0 ? (
          <Lines
            title={t("lessons.card.questions", { name })}
            lines={questions}
            footer={t("lessons.card.questionsNote")}
          />
        ) : null}
        {recording ? (
          <Text testID={`recording-${recording}`} size="footnote" tone="ink-2">
            {t(`lessons.card.recording.${recording}`)}
          </Text>
        ) : null}
      </Card>
    </View>
  );
}

function Lines({
  title,
  lines,
  footer,
}: {
  title: string;
  lines: readonly string[];
  footer?: string;
}) {
  return (
    <View className="gap-1">
      <Text size="subhead" strong accessibilityRole="header">
        {title}
      </Text>
      {lines.map((line) => (
        <View key={line} className="flex-row gap-2.5 ps-1">
          <View className="mt-2 size-1.5 rounded-full bg-ink-2" />
          <Text size="subhead" className="flex-1">
            {line}
          </Text>
        </View>
      ))}
      {footer ? (
        <Text size="footnote" tone="ink-2">
          {footer}
        </Text>
      ) : null}
    </View>
  );
}

/** The sentence of the source, and where in it that stands. */
function Quote({ item, place }: { item: Item; place: string }) {
  if (!item.quote) return null;
  return (
    <View className="mt-1 border-s-2 border-line-strong ps-3">
      <Text size="footnote" tone="ink-2">
        {item.quote}
      </Text>
      {place ? (
        <Text size="footnote" tone="ink-2">
          {place}
        </Text>
      ) : null}
    </View>
  );
}

function KeptItem({
  item,
  botId,
  place,
  busy,
  disabled,
  onUndo,
}: {
  item: Item;
  botId: string;
  place: string;
  busy: boolean;
  disabled: boolean;
  onUndo: () => void;
}) {
  const { t } = useTranslation();
  const [comparing, setComparing] = useState(false);
  const undone = item.state === "undone";
  const title = lessonItemTitle(item) ?? t("lessons.card.factGone");
  const about = [
    t(`lessons.card.${item.kind}`),
    ...(undone ? [t("lessons.card.undone")] : item.changed ? [t("lessons.card.changed")] : []),
    // The quote names the place itself.
    ...(place && !item.quote ? [place] : []),
  ].join(" · ");
  const skill = item.kind === "skill" ? item.title : null;
  return (
    <View testID={`learned-${item.kind}-${item.state}`} className="flex-row items-start gap-3">
      <View className="size-8 items-center justify-center rounded-md bg-fill-1">
        <Icon icon={ICONS[item.kind]} size={16} />
      </View>
      <View className="flex-1">
        <Text
          size="subhead"
          strong
          tone={undone ? "ink-2" : "ink"}
          className={undone ? "line-through" : ""}
        >
          {title}
        </Text>
        <Text size="footnote" tone="ink-2">
          {about}
        </Text>
        <Quote item={item} place={place} />
        {undone ? null : (
          <View className="mt-2 flex-row flex-wrap gap-2">
            {skill ? (
              <Button
                size="sm"
                onPress={() => go(`/bots/${botId}/abilities?skill=${encodeURIComponent(skill)}`)}
              >
                {t("lessons.card.see")}
              </Button>
            ) : null}
            {item.changed ? (
              <Button testID="lesson-difference" size="sm" onPress={() => setComparing(true)}>
                {t("lessons.card.difference")}
              </Button>
            ) : null}
            <Button
              testID="lesson-undo"
              size="sm"
              variant="quiet"
              busy={busy}
              disabled={disabled}
              accessibilityLabel={t("lessons.card.undoLabel", { title })}
              onPress={onUndo}
            >
              {t("lessons.card.undo")}
            </Button>
          </View>
        )}
      </View>
      {item.changed ? (
        <Sheet
          open={comparing}
          onClose={() => setComparing(false)}
          title={t("lessons.difference.title")}
        >
          <View className="gap-3 px-5 pb-2">
            <Text size="subhead" tone="ink-2">
              {title}
            </Text>
            <Difference item={item.id} open={comparing} />
          </View>
        </Sheet>
      ) : null}
    </View>
  );
}

function WaitingRule({
  item,
  place,
  on,
  onTick,
}: {
  item: Item;
  place: string;
  on: boolean;
  onTick: (on: boolean) => void;
}) {
  const { t } = useTranslation();
  return (
    <View testID="learned-rule-waits" className="flex-row items-start gap-1">
      <Pressable
        testID="lesson-tick"
        accessibilityRole="checkbox"
        accessibilityLabel={t("lessons.card.tick", { title: item.title ?? "" })}
        accessibilityState={{ checked: on }}
        onPress={() => onTick(!on)}
        className="-ms-2 size-11 items-center justify-center"
      >
        <View
          className={`size-6 items-center justify-center rounded-full ${
            on ? "bg-accent" : "border-2 border-line-strong"
          }`}
        >
          {on ? <Icon icon={Check} size={16} tone="accent-ink" /> : null}
        </View>
      </Pressable>
      <View className="flex-1 py-2.5">
        <Text size="subhead" strong>
          {item.title}
        </Text>
        {item.readWhen ? (
          <Text size="footnote" tone="ink-2">
            {item.readWhen}
          </Text>
        ) : null}
        <Text size="subhead" className="mt-0.5">
          {item.text}
        </Text>
        <Quote item={item} place={place} />
      </View>
    </View>
  );
}

const SHADES = { added: "bg-success-soft", removed: "bg-danger-soft", same: "" } as const;
const SIGNS = { added: "+", removed: "\u2212", same: "" } as const;

function Difference({ item, open }: { item: string; open: boolean }) {
  const { t } = useTranslation();
  const difference = useLessonDifference(item, open);
  return (
    <Loaded query={difference} failed={t("lessons.difference.failed")} rows={4}>
      {({ lines, files }) => (
        <Fragment>
          {/* A Bot's own text, shown as text and never as markup. */}
          <View testID="lesson-lines" className="overflow-hidden rounded-xl bg-sunken py-2">
            {differenceParts(lines).map((part, at) =>
              part.kind === "same" ? (
                <Text key={at} size="footnote" tone="ink-2" className="px-4 py-1">
                  {t("lessons.difference.same", { count: part.count })}
                </Text>
              ) : (
                <View
                  key={at}
                  accessible
                  accessibilityLabel={
                    part.line.is === "same"
                      ? part.line.text
                      : `${t(`lessons.difference.${part.line.is}`)}: ${part.line.text}`
                  }
                  className={`flex-row gap-2 px-4 ${SHADES[part.line.is]}`}
                >
                  <Text size="footnote" tone="ink-2" className="w-3">
                    {SIGNS[part.line.is]}
                  </Text>
                  <Text size="footnote" className="flex-1">
                    {part.line.text}
                  </Text>
                </View>
              ),
            )}
          </View>
          {files.length > 0 ? (
            <Text size="footnote" tone="ink-2">
              {t("lessons.difference.files", { files: files.join(", ") })}
            </Text>
          ) : null}
        </Fragment>
      )}
    </Loaded>
  );
}
