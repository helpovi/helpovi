import type { BroughtLine } from "@novogent/api/schemas/bring-over";
import { describeWhen, type RosterRow } from "@novogent/core";
import { type ReviewLine, type useBringOver, useRoutineWords } from "@novogent/core/queries";
import { joinList, useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Icon } from "@novogent/ui-native/components/icon";
import { Card, ListGroup, Row } from "@novogent/ui-native/components/list";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Select } from "@novogent/ui-native/components/select";
import { EmptyState, Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { Check, ChevronDown, ChevronUp, TriangleAlert } from "lucide-react-native";
import { useMemo, useState } from "react";
import { ScrollView, View } from "react-native";

import { useBotOptions } from "@/components/bot-options";

type Over = ReturnType<typeof useBringOver>;
/** Lines of a group shown before the rest is asked for. */
const SHOWN = 8;
const KINDS = ["fact", "style", "skill", "routine"] as const;

/** The lines read out of the answer, by where they go, and the button that keeps the ticked ones. */
export function ReviewLines({
  over,
  review,
  bots,
  taker,
  onTaker,
  sorter,
}: {
  over: Over;
  review: NonNullable<Over["review"]>;
  /** The Bots that may take the ticked skills and routines. */
  bots: readonly RosterRow[];
  taker: RosterRow | null;
  onTaker: (botId: string) => void;
  /** The Bot that sorts what was not placed; null when the person may write to none. */
  sorter: RosterRow | null;
}) {
  const { t, i18n } = useTranslation();
  const { items, withheld, rest } = review;
  const options = useBotOptions(useMemo(() => bots.map(({ bot }) => bot), [bots]));
  const toBot = over.needsBot.manage || over.needsBot.assign;
  return (
    <>
      {withheld.length > 0 ? (
        <Notice tone="warning" icon={TriangleAlert}>
          {t("bringOver.withheld", { what: joinList(withheld, i18n.language) })}
        </Notice>
      ) : null}
      {KINDS.map((kind) => (
        <Group
          key={kind}
          kind={kind}
          items={items.filter(({ line }) => line.kind === kind)}
          onChange={over.change}
        />
      ))}
      {rest ? (
        <Rest over={over} rest={rest} some={items.length > 0} sorter={sorter} />
      ) : items.length === 0 && withheld.length === 0 ? (
        <EmptyState title={t("bringOver.nothing")} />
      ) : null}
      {items.length === 0 ? null : (
        <View className="gap-4">
          {toBot ? (
            taker ? (
              <View className="gap-1.5">
                <Select
                  testID="bring-over-bot"
                  label={t("bringOver.bot.label")}
                  value={taker.id}
                  options={options}
                  onChange={onTaker}
                />
                <Text size="footnote" tone="ink-2" className="px-1">
                  {t("bringOver.bot.hint")}
                </Text>
              </View>
            ) : (
              <Notice tone="warning" icon={TriangleAlert}>
                {t("bringOver.bot.none")}
              </Notice>
            )
          ) : null}
          <Button
            testID="bring-over-keep"
            variant="primary"
            size="lg"
            busy={over.keeping}
            disabled={over.ticked === 0 || (toBot && !taker)}
            onPress={() => over.keep(toBot ? (taker?.id ?? null) : null)}
          >
            {t("bringOver.keep", { count: over.ticked })}
          </Button>
        </View>
      )}
    </>
  );
}

/** What nobody placed, and the Bot that sorts it. */
function Rest({
  over,
  rest,
  some,
  sorter,
}: {
  over: Over;
  rest: string;
  /** Whether other lines were placed. */
  some: boolean;
  sorter: RosterRow | null;
}) {
  const { t } = useTranslation();
  return (
    <Card className="gap-3 p-4">
      <Text strong accessibilityRole="header">
        {some ? t("bringOver.rest.some") : t("bringOver.rest.all")}
      </Text>
      <ScrollView
        nestedScrollEnabled
        accessibilityLabel={t("bringOver.rest.text")}
        className="max-h-44 rounded-xl bg-fill-1 px-3.5 py-3"
      >
        <Text size="footnote" tone="ink-2" selectable>
          {rest}
        </Text>
      </ScrollView>
      {sorter ? (
        <>
          <Text size="subhead" tone="ink-2">
            {t("bringOver.rest.body", { name: sorter.bot.name })}
          </Text>
          {/* Sending it opens the chat, which would lose the ticks of the lines on this page. */}
          {over.ticked > 0 ? (
            <Text size="footnote" tone="ink-2">
              {t("bringOver.rest.first")}
            </Text>
          ) : (
            <Button
              testID="let-bot-sort"
              variant={some ? "secondary" : "primary"}
              busy={over.sorting}
              disabled={over.keeping}
              onPress={() => over.sortBy(sorter.id)}
            >
              {t("bringOver.rest.sort", { name: sorter.bot.name })}
            </Button>
          )}
        </>
      ) : null}
    </Card>
  );
}

function Group({
  kind,
  items,
  onChange,
}: {
  kind: (typeof KINDS)[number];
  items: readonly ReviewLine[];
  onChange: Over["change"];
}) {
  const { t } = useTranslation();
  const [all, setAll] = useState(false);
  if (items.length === 0) return null;
  const shown = all ? items : items.slice(0, SHOWN);
  const more = items.length - shown.length;
  return (
    <ListGroup title={t(`bringOver.group.${kind}`)} footer={t(`bringOver.groupNote.${kind}`)}>
      {shown.map((item) => (
        <Line key={item.id} item={item} onChange={onChange} />
      ))}
      {more > 0 ? (
        <Row title={t("bringOver.more", { count: more })} onPress={() => setAll(true)} />
      ) : null}
    </ListGroup>
  );
}

function Line({ item, onChange }: { item: ReviewLine; onChange: Over["change"] }) {
  const { t } = useTranslation();
  const { id, line, on } = item;
  const name = line.kind === "skill" || line.kind === "routine" ? line.name : line.text;
  const edit = (next: BroughtLine) => onChange(id, { line: next });
  return (
    <View className="flex-row items-start gap-1 py-1.5 ps-2 pe-4">
      <Pressable
        testID={`brought-${id}`}
        accessibilityRole="checkbox"
        accessibilityLabel={t("bringOver.take", { name })}
        accessibilityState={{ checked: on }}
        onPress={() => onChange(id, { on: !on })}
        className="size-11 items-center justify-center rounded-full active:opacity-60"
      >
        <View
          className={`size-6 items-center justify-center rounded-full ${
            on ? "bg-accent" : "border border-line-strong"
          }`}
        >
          {on ? <Icon icon={Check} size={16} tone="accent-ink" /> : null}
        </View>
      </Pressable>
      <View className="flex-1 gap-2 py-1">
        {line.kind === "skill" ? (
          <SkillFields line={line} edit={edit} />
        ) : line.kind === "routine" ? (
          <RoutineFields line={line} edit={edit} />
        ) : (
          <Field
            label={t("bringOver.edit.line")}
            multiline
            maxLength={line.kind === "fact" ? 2000 : 1000}
            value={line.text}
            onChangeText={(text) => edit({ ...line, text })}
          />
        )}
        <Marks item={item} />
      </View>
    </View>
  );
}

/** What the person should know before the tick: why it is off, what is remembered, what failed. */
function Marks({ item: { line, why, near, left } }: { item: ReviewLine }) {
  const { t } = useTranslation();
  const note = why
    ? t(`bringOver.why.${why}`)
    : near
      ? t("bringOver.near", { text: near })
      : line.kind === "fact"
        ? t("bringOver.new")
        : null;
  return (
    <>
      {left ? (
        <Text size="footnote" tone="danger" accessibilityRole="alert">
          {t(`bringOver.left.${left}`)}
        </Text>
      ) : null}
      {note ? (
        <Text size="footnote" tone="ink-2">
          {note}
        </Text>
      ) : null}
    </>
  );
}

function SkillFields({
  line,
  edit,
}: {
  line: Extract<BroughtLine, { kind: "skill" }>;
  edit: (next: BroughtLine) => void;
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Text size="subhead" strong>
        {line.name}
      </Text>
      <Field
        label={t("bringOver.edit.about")}
        multiline
        maxLength={200}
        value={line.description}
        onChangeText={(description) => edit({ ...line, description })}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t("bringOver.edit.steps")}
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen(!open)}
        className="min-h-11 flex-row items-center gap-1 self-start active:opacity-60"
      >
        <Text size="footnote" tone="ink-2" strong className="shrink">
          {t("bringOver.edit.steps")}
        </Text>
        <Icon icon={open ? ChevronUp : ChevronDown} size={14} />
      </Pressable>
      {open ? (
        <Field
          label={t("bringOver.edit.steps")}
          multiline
          maxLength={60_000}
          value={line.body}
          onChangeText={(body) => edit({ ...line, body })}
        />
      ) : null}
    </>
  );
}

function RoutineFields({
  line,
  edit,
}: {
  line: Extract<BroughtLine, { kind: "routine" }>;
  edit: (next: BroughtLine) => void;
}) {
  const { t } = useTranslation();
  const { words } = useRoutineWords();
  return (
    <>
      <Field
        label={t("bringOver.edit.name")}
        maxLength={80}
        value={line.name}
        onChangeText={(name) => edit({ ...line, name })}
      />
      <Text size="footnote" tone="ink-2">
        {describeWhen(line.when, words)}
      </Text>
      <Field
        label={t("bringOver.edit.task")}
        multiline
        maxLength={8000}
        value={line.instruction}
        onChangeText={(instruction) => edit({ ...line, instruction })}
      />
    </>
  );
}
