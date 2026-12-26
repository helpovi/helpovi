import { writtenOut } from "@novogent/api/schemas/written-out";
import { readableName, splitSkillDocument } from "@novogent/core";
import { useSkillPage } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Card } from "@novogent/ui-native/components/list";
import { ListSkeleton } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

import { useBotRights } from "@/components/bot-page/rights";
import { failureOf, LoadProblem } from "@/components/memory/load-state";
import type { Path } from "@/lib/go";

import { Markdown } from "./markdown";
import { ReaderHead } from "./panel-reader";
import type { PanelNote } from "./panel-run";

/** A line of the chat read in full inside the panel, with the way back to the tab under it. */
export function NoteReader({
  botId,
  note,
  backLabel,
  onBack,
  onLeave,
}: {
  botId: string;
  note: PanelNote["note"];
  backLabel: string;
  onBack: () => void;
  /** Opens a page once the panel has left. */
  onLeave: (path: Path) => void;
}) {
  const { t } = useTranslation();
  const title =
    note.kind === "learned"
      ? t("chat.learned")
      : note.count !== undefined
        ? t("chat.compactionCount", { count: note.count })
        : t("chat.compaction");
  return (
    <View testID="panel-note" className="gap-2 pb-4">
      <ReaderHead title={title} backLabel={backLabel} onBack={onBack} />
      <View className="gap-4 px-5">
        {note.kind === "learned" ? (
          <Learned botId={botId} note={note} onLeave={onLeave} />
        ) : (
          <Markdown text={note.summary ?? ""} at={note.at} />
        )}
      </View>
    </View>
  );
}

function Learned({
  botId,
  note,
  onLeave,
}: {
  botId: string;
  note: Extract<PanelNote["note"], { kind: "learned" }>;
  onLeave: (path: Path) => void;
}) {
  const { t } = useTranslation();
  const { may } = useBotRights(botId);
  const facts = note.facts ?? (note.skills?.length ? [] : [note.text]);
  return (
    <>
      {facts.map((fact) => (
        <Text key={fact} size="subhead" selectable>
          {fact}
        </Text>
      ))}
      {note.skills?.map((skill) =>
        may("manage") ? (
          <LearnedSkill key={skill} botId={botId} skill={skill} onLeave={onLeave} />
        ) : (
          <Text key={skill} size="subhead" strong>
            {readableName(skill)}
          </Text>
        ),
      )}
      {facts.length > 0 && may("owner") ? (
        <Button testID="note-memory" size="sm" onPress={() => onLeave(`/bots/${botId}/memory`)}>
          {t("chat.above.memory.open")}
        </Button>
      ) : null}
    </>
  );
}

/** What a skill says now, under its name, which opens the skill's own page. */
function LearnedSkill({
  botId,
  skill,
  onLeave,
}: {
  botId: string;
  skill: string;
  onLeave: (path: Path) => void;
}) {
  const { t } = useTranslation();
  const { skills, skill: known, text } = useSkillPage(botId, skill);
  const title = readableName(skill);
  const problem = skills.error ?? text.error;
  // One removed since is known by its name alone.
  if (skills.isSuccess && !known)
    return (
      <Text size="subhead" strong>
        {title}
      </Text>
    );
  return (
    <View className="gap-2">
      <Button
        testID="note-skill"
        size="sm"
        onPress={() => onLeave(`/bots/${botId}/abilities?${new URLSearchParams({ skill })}`)}
      >
        {title}
      </Button>
      {problem ? (
        <LoadProblem
          botId={botId}
          failure={failureOf(problem)}
          message={t("abilities.skill.loadFailed")}
          onRetry={() => void (skills.error ? skills.refetch() : text.refetch())}
        />
      ) : text.data ? (
        // The document is shown as text, never as markup: it may hold anything a Bot wrote.
        <Card className="px-4 py-3">
          <Text size="subhead" selectable>
            {writtenOut(splitSkillDocument(text.data.content).body)}
          </Text>
        </Card>
      ) : (
        <ListSkeleton rows={4} />
      )}
    </View>
  );
}
