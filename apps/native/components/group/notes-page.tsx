import { type LabelledMember, useGroupNotes } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Card } from "@novogent/ui-native/components/list";
import { Segmented } from "@novogent/ui-native/components/segmented";
import { EmptyState, ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { PencilLine } from "lucide-react-native";
import { View } from "react-native";

import { Markdown } from "@/components/chat/markdown";
import { VersionNote } from "@/components/files/version-line";
import { useRosterWords } from "@/components/roster/row";

export type RoomView = "messages" | "notes";

/** From how full the page is on it says so, and how to make room. */
const NEARLY_FULL = 0.8;

/** Messages or notes, the two sides of a group. */
export function RoomViews({
  value,
  onChange,
}: {
  value: RoomView;
  onChange: (view: RoomView) => void;
}) {
  const { t } = useTranslation();
  return (
    <Segmented
      legend={t("groups.view.legend")}
      look="view"
      value={value}
      options={(["messages", "notes"] as const).map((view) => ({
        value: view,
        label: t(`groups.view.${view}`),
      }))}
      onChange={onChange}
    />
  );
}

/** The group's one page of notes: what it is about, what is decided and what is open. */
export function NotesPage({
  groupId,
  live,
  speakers,
}: {
  groupId: string;
  live: string | undefined;
  speakers: readonly Pick<LabelledMember, "id" | "name">[];
}) {
  const { t, i18n } = useTranslation();
  const words = useRosterWords();
  const page = useGroupNotes(groupId, live);
  const { notes, draft, share } = page;

  if (!notes)
    return page.read.isError ? (
      <LoadError message={t("groups.page.failed")} onRetry={() => void page.read.refetch()} />
    ) : (
      <ListSkeleton rows={4} />
    );

  const { change } = notes;
  const by =
    change?.kind === "bot" ? speakers.find(({ id }) => id === change.id)?.name : change?.name;
  const full = new Intl.NumberFormat(i18n.language, { style: "percent" }).format(share);
  const room = (
    <Text size="footnote" tone={share > 1 ? "danger" : "ink-2"}>
      {[
        t("groups.page.full", { share: full }),
        share >= NEARLY_FULL ? t("groups.page.fullHint") : "",
      ]
        .filter(Boolean)
        .join(" · ")}
    </Text>
  );
  const undo = change ? (
    <Button testID="undo-notes" busy={page.undoing} onPress={page.undo}>
      {t("groups.page.undo")}
    </Button>
  ) : null;

  if (draft !== null)
    return (
      <View className="gap-3">
        {page.newer ? (
          <VersionNote
            kind="editing"
            actions={
              <>
                <Button size="sm" testID="show-newer" onPress={page.showNewer}>
                  {t("groups.page.showNewer")}
                </Button>
                <Button size="sm" variant="quiet" testID="keep-mine" onPress={page.keepMine}>
                  {t("groups.page.keepMine")}
                </Button>
              </>
            }
          >
            {t("groups.page.newer")}
          </VersionNote>
        ) : null}
        <Field
          testID="group-notes-editor"
          label={t("groups.page.editor")}
          value={draft}
          onChangeText={page.type}
          multiline
          autoFocus
          error={
            share > 1
              ? t("groups.page.tooLong")
              : page.failed
                ? t("groups.page.saveFailed")
                : undefined
          }
        />
        {room}
        <View className="flex-row flex-wrap gap-2">
          <Button
            testID="save-notes"
            variant="primary"
            disabled={share > 1 || page.newer || draft.trim() === notes.text}
            busy={page.saving}
            onPress={page.save}
          >
            {t(page.saving ? "groups.page.saving" : "groups.page.save")}
          </Button>
          <Button onPress={page.cancel}>{t("groups.page.cancel")}</Button>
        </View>
      </View>
    );

  if (!notes.text)
    return (
      <EmptyState
        title={t("groups.page.emptyTitle")}
        body={t("groups.page.emptyBody")}
        action={
          <View className="flex-row flex-wrap justify-center gap-2">
            <Button
              testID="edit-notes"
              variant="primary"
              onPress={() => page.edit(t("groups.page.template"))}
            >
              {t("groups.page.start")}
            </Button>
            {undo}
          </View>
        }
      />
    );

  return (
    <View className="gap-3">
      <View className="gap-2 px-1">
        {change ? (
          <Text size="footnote" tone="ink-2">
            {t(change.undid ? "groups.page.undidBy" : "groups.page.changedBy", {
              name: by || t("groups.page.someone"),
              when: words.time(change.at, Date.now()),
            })}
          </Text>
        ) : null}
        {room}
        <View className="flex-row flex-wrap gap-2">
          <Button testID="edit-notes" icon={PencilLine} onPress={() => page.edit()}>
            {t("groups.page.edit")}
          </Button>
          {undo}
        </View>
      </View>
      <Card className="px-5 py-4">
        <View testID="group-notes-text">
          <Markdown text={notes.text} />
        </View>
      </Card>
    </View>
  );
}
