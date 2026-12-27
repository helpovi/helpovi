import type { MeetingNotes } from "@novogent/api/schemas/meetings";
import { dateFormat } from "@novogent/core";
import { useMeeting, useMeetingWords, useWhen } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Icon } from "@novogent/ui-native/components/icon";
import { Card, ListGroup, Row } from "@novogent/ui-native/components/list";
import { EmptyState, Loaded, Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { ChevronDown, ChevronUp, CircleAlert, NotebookPen } from "lucide-react-native";
import { type ReactNode, useState } from "react";
import { Pressable, View } from "react-native";

import { BotSubpage } from "@/components/connections/bot-subpage";
import { InlineConfirm } from "@/components/messaging/confirm";
import { leaveFor } from "@/lib/go";

import { CallCard } from "./call-card";
import { Bullet } from "./list-screen";

type MeetingView = ReturnType<typeof useMeeting>;

/** One call: where it stands while it runs, then its notes, its tasks and what was said. */
export function MeetingScreen({ botId, id }: { botId: string; id: string }) {
  const { t } = useTranslation();
  const { stamp } = useWhen();
  const view = useMeeting(botId, id);
  const { query, name } = view;
  const words = useMeetingWords(name);
  const held = query.data;
  return (
    <BotSubpage
      botId={botId}
      title={held ? words.title(held) : t("meetings.title")}
      intro={held ? stamp(held.startedAt) : undefined}
      home={`/bots/${botId}/meetings`}
    >
      {view.gone ? (
        <EmptyState title={t("meetings.gone")} />
      ) : (
        <Loaded query={query} failed={t("meetings.loadOne")} rows={4}>
          {(meeting) => (
            <>
              {meeting.state === "ended" ? (
                <Outcome meeting={meeting} view={view} />
              ) : (
                <CallCard meeting={meeting} now={view.now} name={name} />
              )}
              {meeting.words ? <Said words={meeting.words} view={view} /> : null}
              {meeting.state === "ended" ? <Remove botId={botId} view={view} /> : null}
            </>
          )}
        </Loaded>
      )}
    </BotSubpage>
  );
}

/** Why the call ended, and the notes or what keeps them. */
function Outcome({ meeting, view }: { meeting: MeetingNotes; view: MeetingView }) {
  const { t } = useTranslation();
  const words = useMeetingWords(view.name);
  const { again } = view;
  const failed = meeting.notes === "failed";
  const reason = words.reason(meeting);
  return (
    <>
      {meeting.notes === "done" ? (
        <Notes meeting={meeting} view={view} />
      ) : (
        <View testID={`notes-${meeting.notes}`}>
          <Notice
            tone={failed ? "warning" : "info"}
            icon={failed ? CircleAlert : NotebookPen}
            action={
              failed && meeting.words ? (
                <Button
                  testID="write-again"
                  size="sm"
                  busy={again.isPending}
                  onPress={() => again.mutate(meeting.id)}
                >
                  {t("meetings.again")}
                </Button>
              ) : undefined
            }
          >
            {[
              words.stage(meeting, view.now),
              failed && meeting.words ? words.trouble(meeting) : null,
            ]
              .filter(Boolean)
              .join("\n")}
          </Notice>
        </View>
      )}
      {reason ? (
        <Text size="footnote" tone="ink-2" className="px-1">
          {reason}
        </Text>
      ) : null}
    </>
  );
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card className="gap-2.5 p-5">
      <Text size="title" accessibilityRole="header">
        {title}
      </Text>
      {children}
    </Card>
  );
}

function Notes({ meeting, view }: { meeting: MeetingNotes; view: MeetingView }) {
  const { t } = useTranslation();
  const { summary, decisions, tasks } = meeting;
  return (
    <>
      <Part title={t("meetings.summary")}>
        <Text testID="meeting-summary" selectable>
          {summary}
        </Text>
      </Part>
      {decisions.length > 0 ? (
        <Part title={t("meetings.decisions")}>
          {decisions.map((line) => (
            <Bullet key={line}>{line}</Bullet>
          ))}
        </Part>
      ) : null}
      {tasks.length > 0 ? <Tasks meeting={meeting} view={view} /> : null}
    </>
  );
}

/** The tasks of the call; a press makes a card of each one that somebody here can take on. */
function Tasks({
  meeting,
  view: { add, addable, name },
}: {
  meeting: MeetingNotes;
  view: MeetingView;
}) {
  const { t } = useTranslation();
  const words = useMeetingWords(name);
  return (
    <View testID="meeting-tasks" className="gap-3">
      <ListGroup title={t("meetings.tasks.title")} footer={t("meetings.tasks.footer")}>
        {meeting.tasks.map((task, place) => (
          <Row
            key={place}
            title={task.text}
            subtitle={words.task(task)}
            {...(task.cardId
              ? { detail: t("meetings.tasks.added") }
              : {
                  trailing: (
                    <Button
                      testID={`add-task-${place}`}
                      size="sm"
                      accessibilityLabel={`${t("meetings.tasks.add")}: ${task.text}`}
                      disabled={add.isPending}
                      onPress={() => add.mutate([place])}
                    >
                      {t("meetings.tasks.add")}
                    </Button>
                  ),
                })}
          />
        ))}
      </ListGroup>
      {addable.length > 1 ? (
        <Button
          testID="add-all-tasks"
          variant="primary"
          size="lg"
          busy={add.isPending}
          onPress={() => add.mutate(addable)}
        >
          {t("meetings.tasks.all", { count: addable.length })}
        </Button>
      ) : null}
    </View>
  );
}

function Said({ words, view }: { words: NonNullable<MeetingNotes["words"]>; view: MeetingView }) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  return (
    <View testID="meeting-words" className="gap-3">
      <Card>
        <Pressable
          testID="show-words"
          accessibilityRole="button"
          accessibilityState={{ expanded: open }}
          onPress={() => setOpen((now) => !now)}
          className="min-h-12 flex-row items-center gap-3 px-4 active:bg-fill-2"
        >
          <Text size="subhead" strong className="flex-1">
            {t("meetings.words.title")}
          </Text>
          <Icon icon={open ? ChevronUp : ChevronDown} tone="ink-3" />
        </Pressable>
        {open ? (
          <View className="gap-3 px-4 pb-3">
            {words.lines.map((line, at) => (
              <View key={at}>
                <Text size="footnote" tone="ink-2">
                  {line.who}
                </Text>
                <Text size="subhead" selectable>
                  {line.said}
                </Text>
              </View>
            ))}
          </View>
        ) : null}
      </Card>
      <Text size="footnote" tone="ink-2" className="px-1">
        {t("meetings.words.footer", {
          date: dateFormat(i18n.language, { dateStyle: "long" }).format(new Date(words.forgetAt)),
        })}
      </Text>
      <InlineConfirm
        trigger={(ask) => (
          <View className="flex-row">
            <Button testID="forget-words" onPress={ask}>
              {t("meetings.words.forget")}
            </Button>
          </View>
        )}
        title={t("meetings.words.ask")}
        body={t("meetings.words.body")}
        confirm={t("meetings.words.forget")}
        working={t("meetings.words.forget")}
        failed={t("meetings.words.failed")}
        onConfirm={view.forgetWords}
      />
    </View>
  );
}

function Remove({ botId, view }: { botId: string; view: MeetingView }) {
  const { t } = useTranslation();
  return (
    <InlineConfirm
      trigger={(ask) => (
        <View className="flex-row">
          <Button testID="delete-call" variant="quietDanger" onPress={ask}>
            {t("meetings.delete.action")}
          </Button>
        </View>
      )}
      title={t("meetings.delete.ask")}
      body={t("meetings.delete.body")}
      confirm={t("meetings.delete.action")}
      working={t("meetings.delete.action")}
      failed={t("meetings.delete.failed")}
      onConfirm={() => view.remove(() => leaveFor(`/bots/${botId}/meetings`))}
    />
  );
}
