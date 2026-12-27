import type { LearnedFact, ReplyFact } from "@novogent/api/schemas/memory";
import type { NotesOfReply } from "@novogent/core";
import {
  useDayName,
  useFactOrigin,
  useFactsFailure,
  useForgetFact,
  useReplyFacts,
  useUndoWrote,
  useWroteWords,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Card } from "@novogent/ui-native/components/list";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { EmptyState, ListSkeleton, LoadError, Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { Info } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { useBotNames } from "@/components/company/rule-change";
import { FactEditor } from "@/components/memory/learned-facts";
import { useRosterWords } from "@/components/roster/words";

/** The facts behind the memory lines of one reply, each to correct or forget where it is kept. */
export function MemorySheet({
  open,
  onOpenChange,
  kind,
  botName,
  ...rest
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  replyId: string;
  botName: string;
  kind: "used" | "wrote";
  wrote: NotesOfReply["wrote"];
  notes: readonly string[];
  /** An undo came after a later change of the fact. */
  late: boolean;
}) {
  const { t } = useTranslation();
  const close = () => onOpenChange(false);
  return (
    <Sheet open={open} onClose={close} title={t(`chat.memory.title.${kind}`, { name: botName })}>
      <View className="gap-3 px-5">
        <Text size="subhead" tone="ink-2">
          {t(`chat.memory.note.${kind}`, { name: botName })}
        </Text>
        <Facts {...rest} botName={botName} onDone={close} />
      </View>
    </Sheet>
  );
}

function Facts({
  replyId,
  botName,
  wrote,
  notes,
  late,
  onDone,
}: {
  replyId: string;
  botName: string;
  wrote: NotesOfReply["wrote"];
  notes: readonly string[];
  late: boolean;
  onDone: () => void;
}) {
  const { t } = useTranslation();
  const failure = useFactsFailure("learned");
  const { facts, again } = useReplyFacts(replyId, notes);
  if (facts.isPending) return <ListSkeleton rows={2} />;
  if (facts.isError)
    return <LoadError message={failure(facts.error)} onRetry={() => void facts.refetch()} />;
  return (
    <View testID="memory-facts" className="gap-3">
      {late ? <Notice icon={Info}>{t("chat.memory.late")}</Notice> : null}
      {facts.data.facts.length === 0 ? <EmptyState title={t("chat.memory.none")} /> : null}
      {facts.data.facts.map((each) => (
        <FactRow
          key={`${each.note} ${each.key}`}
          each={each}
          change={wrote.find(({ id }) => id === each.note)}
        />
      ))}
      {again ? (
        <View className="gap-2.5 pt-1">
          <Text size="footnote" tone="ink-2">
            {t("chat.memory.againNote", { name: botName })}
          </Text>
          <Button
            variant="primary"
            size="lg"
            testID="answer-again"
            onPress={() => {
              onDone();
              again();
            }}
          >
            {t("chat.memory.again")}
          </Button>
        </View>
      ) : null}
    </View>
  );
}

function FactRow({
  each,
  change,
}: {
  each: ReplyFact;
  change: NotesOfReply["wrote"][number] | undefined;
}) {
  const { t } = useTranslation();
  const words = useRosterWords();
  const wroteWords = useWroteWords();
  const dayName = useDayName();
  const { place, who } = useFactOrigin(useBotNames())(each);
  const [editing, setEditing] = useState(false);
  const [late, setLate] = useState(false);
  // What was forgotten here comes back from here: a notice under an open sheet cannot be pressed.
  const [back, setBack] = useState<(() => void) | null>(null);
  const { busy, undo } = useUndoWrote(() => setLate(true));
  const { fact, memory } = each;

  if (!fact)
    return (
      <Card className="flex-row items-center gap-3 px-4 py-3">
        <Text testID="fact-forgotten" size="subhead" tone="ink-2" className="min-w-0 flex-1">
          {change ? wroteWords(change) : t("chat.memory.forgotten")}
        </Text>
        {back ? (
          <Button
            size="sm"
            onPress={() => {
              back();
              setBack(null);
            }}
          >
            {t("memory.undo")}
          </Button>
        ) : change?.state === "latest" ? (
          <Button size="sm" busy={busy !== null} onPress={() => undo(change.change)}>
            {t("memory.undo")}
          </Button>
        ) : null}
      </Card>
    );
  if (editing) return <FactEditor memory={memory} fact={fact} onDone={() => setEditing(false)} />;
  return (
    <Card className="gap-1 px-4 py-3">
      <Text testID="fact-held">{fact.text}</Text>
      <Text size="footnote" tone="ink-2">
        {[
          place,
          who,
          words.time(Date.parse(fact.createdAt), Date.now()),
          fact.until ? t("memory.learned.until", { day: dayName(fact.until) }) : null,
        ]
          .filter(Boolean)
          .join(" · ")}
      </Text>
      {late ? (
        <Text size="footnote" accessibilityRole="alert" accessibilityLiveRegion="polite">
          {t("chat.memory.late")}
        </Text>
      ) : null}
      <View className="mt-2 flex-row flex-wrap gap-2">
        <Button
          size="sm"
          testID="correct-fact"
          accessibilityLabel={`${t("chat.memory.correct")}, ${fact.text}`}
          onPress={() => setEditing(true)}
        >
          {t("chat.memory.correct")}
        </Button>
        <ForgetButton memory={memory} fact={fact} onForgotten={(undoIt) => setBack(() => undoIt)} />
        {change?.state === "latest" ? (
          <Button
            size="sm"
            variant="quiet"
            accessibilityLabel={`${t("memory.undo")}, ${wroteWords(change)}`}
            busy={busy !== null}
            onPress={() => undo(change.change)}
          >
            {t("memory.undo")}
          </Button>
        ) : null}
      </View>
    </Card>
  );
}

function ForgetButton({
  memory,
  fact,
  onForgotten,
}: {
  memory: string;
  fact: LearnedFact;
  onForgotten: (undo: () => void) => void;
}) {
  const { t } = useTranslation();
  const { forgetting, forget } = useForgetFact(memory, fact, onForgotten);
  return (
    <Button
      size="sm"
      testID="forget-reply-fact"
      accessibilityLabel={`${t("chat.memory.forget")}, ${fact.text}`}
      busy={forgetting}
      onPress={forget}
    >
      {t("chat.memory.forget")}
    </Button>
  );
}
