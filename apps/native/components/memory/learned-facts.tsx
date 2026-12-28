import type { LearnedFact, MemoryChange } from "@helpovi/api/schemas/memory";
import {
  type LearnedKind,
  useAboutName,
  useAddFact,
  useApi,
  useChangeWords as useChangeWordsWith,
  useDayName,
  useEditFact,
  useEndedFacts,
  useFactsFailure,
  useForgetFact,
  useLearnedFacts,
  useMemoryChanges,
  useSettleFact,
  useSharedFacts,
  useUndoMemoryChange,
} from "@helpovi/core/queries";
import { dayKey } from "@helpovi/core";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { Card } from "@helpovi/ui-native/components/list";
import { EmptyState, ListSkeleton, LoadError } from "@helpovi/ui-native/components/states";
import { Text } from "@helpovi/ui-native/components/text";
import { useQuery } from "@tanstack/react-query";
import { ArrowUp, ChevronDown, ChevronUp } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { useBotNames } from "@/components/company/rule-change";
import { Fold } from "@/components/computer/fold";
import { DateField } from "@/components/date-field";
import { useRosterWords } from "@/components/roster/words";
import { go } from "@/lib/go";

import { FactSearchForm } from "./fact-search";
import { NoteCard, NoteEditor, TellField } from "./note-card";

export type { LearnedKind } from "@helpovi/core/queries";

/**
 * The facts one memory keeps in the company's memory service (ADR-026): add, search, change and
 * forget them, and undo any change from the memory's history. Renders nothing while memory is off,
 * so a screen can place it without asking first.
 */
export function LearnedFacts({
  memory,
  kind,
  name,
  heading,
}: {
  /**
   * The memory's key: `company`, `bot:<id>`, `group:<id>`, `person:<id>` or `team:<lead's member
   * key>`.
   */
  memory: string;
  kind: LearnedKind;
  /** The Bot's or group's name, or the team lead's, for the words about it. */
  name?: string;
  /** Shown above the facts, when the screen has more than this memory on it. */
  heading?: string;
}) {
  const { t } = useTranslation();
  const { search, facts, found, off, shown } = useLearnedFacts(memory);
  const { searched } = search;

  if (off) return null;

  return (
    <View testID={`learned-${memory}`} className="gap-3">
      {heading ? (
        <Text size="footnote" tone="ink-2" strong accessibilityRole="header" className="px-1">
          {heading}
        </Text>
      ) : null}
      <AddFact memory={memory} kind={kind} name={name} />
      {kind === "company" || kind === "team" ? <RecentlyLearned memory={memory} /> : null}
      {facts.isPending ? (
        <ListSkeleton />
      ) : facts.isError ? (
        <Problem error={facts.error} onRetry={() => void facts.refetch()} />
      ) : (
        <>
          <FactSearchForm
            id="fact-search"
            query={search.query}
            searched={searched}
            onQueryChange={search.change}
            onSearch={search.search}
            onClear={search.clear}
            searchLabel={t("memory.learned.search")}
            clearLabel={t("memory.learned.clearSearch")}
          />
          {searched !== null && found.isPending ? (
            <ListSkeleton rows={2} />
          ) : searched !== null && found.isError ? (
            <Problem error={found.error} onRetry={() => void found.refetch()} />
          ) : shown.length === 0 ? (
            <EmptyState
              title={
                searched !== null
                  ? t("memory.learned.noResults", { query: searched })
                  : t(`memory.learned.empty.${kind}`, { name })
              }
            />
          ) : (
            shown.map((fact) => <FactCard key={fact.id} memory={memory} fact={fact} />)
          )}
          {searched === null && facts.hasNextPage ? (
            <View className="items-center">
              <Button busy={facts.isFetchingNextPage} onPress={() => void facts.fetchNextPage()}>
                {t("memory.learned.older")}
              </Button>
            </View>
          ) : null}
          <Ended memory={memory} />
          <History memory={memory} />
        </>
      )}
    </View>
  );
}

/** How many shared sentences show before the rest are asked for. */
const RECENT = 5;

/** What people let the others know from a chat of their own, newest first, with who said it. */
function RecentlyLearned({ memory }: { memory: string }) {
  const { t } = useTranslation();
  const words = useRosterWords();
  const shares = useSharedFacts(memory);
  const [all, setAll] = useState(false);
  if (shares.length === 0) return null;
  return (
    <View testID="recently-learned">
      <Card className="gap-3 px-4 py-3">
        <Text size="footnote" tone="ink-2" strong accessibilityRole="header">
          {t("memory.shares.recent")}
        </Text>
        {(all ? shares : shares.slice(0, RECENT)).map((share) => (
          <View key={share.id} accessible className="gap-0.5">
            <Text size="subhead">{share.text}</Text>
            <Text size="footnote" tone="ink-2">
              {[
                share.author,
                words.time(share.at, Date.now()),
                ...(share.changed ? [t("memory.shares.recentChanged")] : []),
              ].join(" · ")}
            </Text>
            {share.fact === null ? (
              <Text size="footnote" tone="ink-2">
                {share.replaces
                  ? t("memory.shares.recentWaiting", { text: share.replaces })
                  : t("memory.shares.recentWaits")}
              </Text>
            ) : null}
          </View>
        ))}
        {!all && shares.length > RECENT ? (
          <View className="flex-row">
            <Button size="sm" onPress={() => setAll(true)}>
              {t("memory.learned.older")}
            </Button>
          </View>
        ) : null}
      </Card>
    </View>
  );
}

/** Memory is off: what Bots keep without it, and for the owner the way to turn it on. */
export function MemoryOffState() {
  const { t } = useTranslation();
  const { orpc } = useApi();
  const access = useQuery({ ...orpc.access.status.queryOptions(), meta: { ownErrorState: true } });
  return (
    <EmptyState
      title={t("memory.company.off")}
      action={
        access.data?.superadmin ? (
          <Button testID="memory-turn-on" onPress={() => go("/settings/memory")}>
            {t("memory.company.turnOn")}
          </Button>
        ) : undefined
      }
    />
  );
}

function Problem({ error, onRetry }: { error: unknown; onRetry: () => void }) {
  return <LoadError message={useFactsFailure("learned")(error)} onRetry={onRetry} />;
}

/** Who made a recorded memory change, and what it did to its note. */
export const useChangeWords = () => useChangeWordsWith(useBotNames());

function AddFact({ memory, kind, name }: { memory: string; kind: LearnedKind; name?: string }) {
  const { t } = useTranslation();
  const { text, setText, ready, failed, save } = useAddFact(memory);
  return (
    <View className="gap-1.5">
      <TellField
        id="fact-add"
        label={t(`memory.learned.add.${kind}`, { name })}
        value={text}
        onChange={setText}
        onSend={save}
        ready={ready}
        sendLabel={t("memory.learned.addSend")}
        returnKey="done"
        icon={ArrowUp}
      />
      {failed ? (
        <Text size="footnote" tone="danger" accessibilityRole="alert" className="px-4">
          {t("memory.learned.addFailed")}
        </Text>
      ) : null}
    </View>
  );
}

/** Forgetting one fact, with the notice that brings it back. */
function useForget(memory: string, fact: LearnedFact) {
  const { t } = useTranslation();
  const { tell } = useApi();
  return useForgetFact(memory, fact, (undo) =>
    tell({
      text: `${t("memory.learned.forgotten")} ${t("memory.learned.undoLater")}`,
      action: { label: t("memory.undo"), onPress: undo },
    }),
  );
}

function FactCard({ memory, fact }: { memory: string; fact: LearnedFact }) {
  const { t } = useTranslation();
  const aboutName = useAboutName(useBotNames());
  const dayName = useDayName();
  const { busy, settle } = useSettleFact(memory, fact);
  const [editing, setEditing] = useState(false);
  const { forgetting, forget } = useForget(memory, fact);
  if (editing) return <FactEditor memory={memory} fact={fact} onDone={() => setEditing(false)} />;
  return (
    <NoteCard
      testID="fact"
      text={fact.text}
      about={fact.about ? t("memory.learned.about", { who: aboutName(fact.about) }) : undefined}
      until={
        fact.until && !fact.asks
          ? t(fact.guessed ? "memory.learned.untilGuessed" : "memory.learned.until", {
              day: dayName(fact.until),
            })
          : undefined
      }
      busy={forgetting}
      onEdit={() => setEditing(true)}
      onForget={forget}
    >
      {fact.until && fact.asks ? (
        <View testID="fact-asks-end" className="gap-2 px-4 pb-3">
          <Text size="footnote" tone="ink-2">
            {t("memory.learned.asksEnd", { day: dayName(fact.until) })}
          </Text>
          <View className="flex-row flex-wrap gap-2">
            <Button
              testID="fact-still-true"
              size="sm"
              busy={busy === "keep"}
              onPress={() => settle("keep")}
            >
              {t("memory.learned.stillTrue")}
            </Button>
            <Button
              testID="fact-is-over"
              size="sm"
              busy={busy === "end"}
              onPress={() => settle("end")}
            >
              {t("memory.learned.isOver")}
            </Button>
          </View>
        </View>
      ) : null}
    </NoteCard>
  );
}

/** A fact's words and last day, changed in place; `onDone` leaves the editor. */
export function FactEditor({
  memory,
  fact,
  onDone,
}: {
  memory: string;
  fact: LearnedFact;
  onDone: () => void;
}) {
  const { t } = useTranslation();
  const { text, setText, until, setUntil, empty, saving, failed, save } = useEditFact(
    memory,
    fact,
    onDone,
  );
  return (
    <NoteEditor
      id="fact-edit"
      text={text}
      onChange={setText}
      maxLength={2000}
      saving={saving}
      ready={!empty}
      notice={failed ? t("memory.saveFailed") : null}
      fields={
        until ? (
          <View className="flex-row flex-wrap items-center gap-2">
            <Text size="footnote" tone="ink-2">
              {t("memory.learned.lastDay")}
            </Text>
            <DateField
              testID="fact-last-day"
              label={t("memory.learned.lastDay")}
              value={until}
              disabled={saving}
              onChange={setUntil}
            />
            <Button size="sm" variant="quiet" disabled={saving} onPress={() => setUntil(null)}>
              {t("memory.learned.noLastDay")}
            </Button>
          </View>
        ) : (
          <View className="flex-row">
            <Button
              testID="add-last-day"
              size="sm"
              disabled={saving}
              onPress={() => setUntil(dayKey(Date.now()))}
            >
              {t("memory.learned.addLastDay")}
            </Button>
          </View>
        )
      }
      onSave={save}
      onCancel={onDone}
    />
  );
}

/** The facts whose last day has passed, each to bring back or remove; nothing while there is none. */
function Ended({ memory }: { memory: string }) {
  const { t } = useTranslation();
  const facts = useEndedFacts(memory).data?.facts ?? [];
  if (facts.length === 0) return null;
  return (
    <View className="px-4">
      <Fold testID="facts-ended" title={t("memory.learned.ended.title", { count: facts.length })}>
        <View className="gap-3">
          <Text size="footnote" tone="ink-2">
            {t("memory.learned.ended.note")}
          </Text>
          {facts.map((fact) => (
            <EndedRow key={fact.id} memory={memory} fact={fact} />
          ))}
        </View>
      </Fold>
    </View>
  );
}

function EndedRow({ memory, fact }: { memory: string; fact: LearnedFact }) {
  const { t } = useTranslation();
  const dayName = useDayName();
  const { busy, settle } = useSettleFact(memory, fact);
  const { forgetting, forget } = useForget(memory, fact);
  return (
    <View className="gap-2">
      <View className="gap-0.5">
        <Text size="subhead">{fact.text}</Text>
        {fact.until ? (
          <Text size="footnote" tone="ink-2">
            {t("memory.learned.ended.on", { day: dayName(fact.until) })}
          </Text>
        ) : null}
      </View>
      <View className="flex-row flex-wrap gap-2">
        <Button
          testID="bring-back"
          size="sm"
          busy={busy === "keep"}
          accessibilityLabel={`${t("memory.learned.ended.bringBack")} ${fact.text}`}
          onPress={() => settle("keep")}
        >
          {t("memory.learned.ended.bringBack")}
        </Button>
        <Button
          size="sm"
          variant="quiet"
          busy={forgetting}
          accessibilityLabel={`${t("memory.learned.ended.remove")} ${fact.text}`}
          onPress={forget}
        >
          {t("memory.learned.ended.remove")}
        </Button>
      </View>
    </View>
  );
}

/** The memory's latest changes by people and Bots, each latest one with its undo. */
function History({ memory }: { memory: string }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const changes = useMemoryChanges(memory, open);
  return (
    <View className="gap-2">
      <View className="items-start">
        <Button
          testID="fact-history"
          variant="quiet"
          icon={open ? ChevronUp : ChevronDown}
          accessibilityState={{ expanded: open }}
          onPress={() => setOpen(!open)}
        >
          {t("memory.learned.history.title")}
        </Button>
      </View>
      {!open ? null : changes.isPending ? (
        <ListSkeleton rows={2} />
      ) : changes.isError ? (
        <Problem error={changes.error} onRetry={() => void changes.refetch()} />
      ) : changes.data.changes.length === 0 ? (
        <Text size="footnote" tone="ink-2" className="px-4">
          {t("memory.learned.history.empty")}
        </Text>
      ) : (
        changes.data.changes.map((change) => <ChangeRow key={change.id} change={change} />)
      )}
    </View>
  );
}

function ChangeRow({ change }: { change: MemoryChange }) {
  const { t } = useTranslation();
  const words = useRosterWords();
  const { who, what } = useChangeWords()(change);
  const dayName = useDayName();
  const undo = useUndoMemoryChange();
  const [busy, setBusy] = useState(false);
  const title = t(`memory.learned.history.${what}`, { who });
  return (
    <View className="flex-row flex-wrap items-start gap-3 px-4 py-1.5">
      <View className="min-w-32 flex-1 gap-0.5">
        <Text size="subhead">{title}</Text>
        <Text
          size="footnote"
          tone="ink-2"
          className={change.after === null ? "line-through" : undefined}
        >
          {change.after ?? change.before ?? ""}
        </Text>
        {change.until ? (
          <Text size="footnote" tone="ink-2">
            {t("memory.learned.until", { day: dayName(change.until) })}
          </Text>
        ) : null}
        <Text size="caption" tone="ink-3">
          {words.time(change.at, Date.now())}
        </Text>
      </View>
      {change.undone ? (
        <Text size="footnote" tone="ink-3">
          {t("memory.learned.history.undone")}
        </Text>
      ) : change.undoable ? (
        <Button
          testID="undo-memory"
          size="sm"
          busy={busy}
          accessibilityLabel={`${t("memory.undo")}, ${title}`}
          onPress={() => {
            setBusy(true);
            void undo(change.id).finally(() => setBusy(false));
          }}
        >
          {t("memory.undo")}
        </Button>
      ) : null}
    </View>
  );
}
