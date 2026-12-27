import {
  MEETING_LOBBY_MINUTES,
  MEETING_WORDS_DAYS,
  type MeetingsPage,
} from "@novogent/api/schemas/meetings";
import { useMeetings, useMeetingWords, useStartMeeting, useWhen } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Card, ListGroup, Row, Tile } from "@novogent/ui-native/components/list";
import { Select } from "@novogent/ui-native/components/select";
import { EmptyState, Loaded, Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { CalendarDays, CircleAlert, Video } from "lucide-react-native";
import { View } from "react-native";

import { BotSubpage } from "@/components/connections/bot-subpage";
import { TextField } from "@/components/connections/fields";
import { go } from "@/lib/go";

import { CallCard } from "./call-card";

type MeetingsView = ReturnType<typeof useMeetings>;

/** A Bot's notes of Google Meet calls (/bots/<id>/meetings): send it to one, and read your own. */
export function MeetingsScreen({ botId }: { botId: string }) {
  const { t } = useTranslation();
  const view = useMeetings(botId);
  const { name } = view;
  return (
    <BotSubpage botId={botId} title={t("meetings.title")} intro={t("meetings.intro", { name })}>
      <Loaded query={view.query} failed={t("meetings.loadError")} rows={3}>
        {(page) => (
          <>
            {view.running ? (
              <CallCard meeting={view.running} now={view.now} name={name} />
            ) : (
              <Begin botId={botId} page={page} view={view} />
            )}
            <Calls page={page} view={view} />
          </>
        )}
      </Loaded>
    </BotSubpage>
  );
}

/** The form, or what stands before it: a set-up, a right, a computer that cannot. */
function Begin({ botId, page, view }: { botId: string; page: MeetingsPage; view: MeetingsView }) {
  const { t } = useTranslation();
  const { name, setUp } = view;
  if (page.ready === "unfit")
    return (
      <EmptyState title={t("meetings.unfit.title", { name })} body={t("meetings.unfit.body")} />
    );
  if (page.ready === "away")
    return (
      <Notice tone="warning" icon={CircleAlert}>
        {t("meetings.away", { name })}
      </Notice>
    );
  if (page.ready === "ready")
    return page.starts ? (
      <>
        <StartForm botId={botId} name={name} />
        <Facts name={name} />
      </>
    ) : (
      <Notice icon={Video}>{t("meetings.noRight", { name })}</Notice>
    );
  return (
    <Card className="gap-3 p-5">
      <View testID="meetings-set-up" className="gap-3">
        <Text size="title" accessibilityRole="header">
          {t("meetings.setUp.title", { name })}
        </Text>
        <Text size="subhead" tone="ink-2">
          {t(page.setsUp ? "meetings.setUp.body" : "meetings.setUp.owner", { name })}
        </Text>
        {page.ready === "failed" ? (
          <Notice tone="danger" icon={CircleAlert}>
            {t("meetings.setUp.failed")}
          </Notice>
        ) : null}
        {page.ready === "settingUp" ? (
          <Text size="footnote" tone="ink-2" accessibilityLiveRegion="polite">
            {t("meetings.setUp.working")}
          </Text>
        ) : null}
        {page.setsUp ? (
          <Button
            testID="set-up-meetings"
            variant="primary"
            size="lg"
            busy={setUp.isPending || page.ready === "settingUp"}
            onPress={() => setUp.mutate()}
          >
            {t("meetings.setUp.action")}
          </Button>
        ) : null}
      </View>
    </Card>
  );
}

function StartForm({ botId, name }: { botId: string; name: string }) {
  const { t } = useTranslation();
  const form = useStartMeeting(botId, name);
  return (
    <>
      <Card className="gap-4 p-5">
        <Text size="title" accessibilityRole="header">
          {t("meetings.start.title")}
        </Text>
        <TextField
          id="meeting-link"
          label={t("meetings.start.link")}
          hint={t("meetings.start.linkHint")}
          error={form.linkProblem}
          keyboardType="url"
          returnKeyType="go"
          maxLength={500}
          value={form.link}
          onChange={form.setLink}
          onSubmitEditing={form.send}
        />
        <View className="overflow-hidden rounded-2xl bg-fill-1">
          <Select
            testID="call-language"
            label={t("meetings.start.language")}
            value={form.language}
            onChange={form.setLanguage}
            options={form.languages}
          />
        </View>
        {form.problem ? (
          <Notice tone="danger" icon={CircleAlert}>
            {form.problem}
          </Notice>
        ) : null}
        <Button
          testID="take-notes"
          variant="primary"
          size="lg"
          busy={form.busy}
          disabled={!form.link.trim()}
          onPress={form.send}
        >
          {t("meetings.start.action")}
        </Button>
      </Card>
      <FromCalendar botId={botId} form={form} />
    </>
  );
}

/** The calls of the next day in the person's own calendar; a press fills the form with one. */
function FromCalendar({
  botId,
  form,
}: {
  botId: string;
  form: ReturnType<typeof useStartMeeting>;
}) {
  const { t } = useTranslation();
  const { ahead } = useWhen();
  const { data, isPending, isError } = form.upcoming;
  if (isPending) return null;
  if (isError || (data.connected && data.meetings.length === 0))
    return (
      <Text testID="meetings-upcoming" size="footnote" tone="ink-2" className="px-1">
        {t(isError ? "meetings.upcoming.failed" : "meetings.upcoming.none")}
      </Text>
    );
  return (
    <ListGroup
      title={t("meetings.upcoming.title")}
      footer={data.connected ? t("meetings.upcoming.footer") : undefined}
    >
      {data.connected ? null : (
        <Row
          testID="connect-calendar"
          leading={<Tile icon={CalendarDays} />}
          title={t("meetings.upcoming.connect")}
          subtitle={t("meetings.upcoming.connectNote")}
          opens
          onPress={() => go(`/bots/${botId}/connections`)}
        />
      )}
      {data.meetings.map((each) => (
        <Row
          key={`${each.link} ${each.startsAt}`}
          leading={<Tile icon={CalendarDays} />}
          title={each.title || t("meetings.untitled")}
          subtitle={ahead(each.startsAt)}
          chosen={form.chosen(each)}
          onPress={() => form.choose(each)}
        />
      ))}
    </ListGroup>
  );
}

/** What a person has to know before a Bot joins people who did not ask for it. */
function Facts({ name }: { name: string }) {
  const { t } = useTranslation();
  const facts = [
    t("meetings.facts.notice", { name }),
    t("meetings.facts.enters", { minutes: MEETING_LOBBY_MINUTES }),
    t("meetings.facts.server"),
    t("meetings.facts.source"),
    t("meetings.facts.kept", { name, days: MEETING_WORDS_DAYS }),
  ];
  return (
    <Card className="gap-3 p-5">
      <Text testID="meeting-facts" size="title" accessibilityRole="header">
        {t("meetings.facts.title")}
      </Text>
      {facts.map((fact) => (
        <Bullet key={fact}>{fact}</Bullet>
      ))}
    </Card>
  );
}

/** One line of a list, with its dot. */
export function Bullet({ children }: { children: string }) {
  return (
    <View className="flex-row gap-3">
      <View className="mt-2.5 size-1.5 rounded-full bg-ink-3" />
      <Text size="subhead" selectable className="flex-1">
        {children}
      </Text>
    </View>
  );
}

function Calls({ page, view: { running, now, name } }: { page: MeetingsPage; view: MeetingsView }) {
  const { t } = useTranslation();
  const { day } = useWhen();
  const words = useMeetingWords(name);
  const ended = page.meetings.filter(({ id }) => id !== running?.id);
  if (ended.length === 0) return running ? null : <EmptyState title={t("meetings.list.empty")} />;
  return (
    <ListGroup title={t("meetings.list.title")} footer={t("meetings.list.footer")}>
      {ended.map((each) => (
        <Row
          key={each.id}
          testID={`call-${each.id}`}
          leading={<Tile icon={Video} />}
          title={words.title(each)}
          subtitle={words.stage(each, now)}
          detail={day(each.startedAt)}
          opens
          onPress={() => go(`/bots/${each.botId}/meetings/${each.id}`)}
        />
      ))}
    </ListGroup>
  );
}
