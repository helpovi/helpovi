import type { Routine } from "@novogent/api/schemas/routines";
import { JOB_ASKS, LOOK_HOURS, LOOKS_USUAL, type ReadyJob, type SetUpJob } from "@novogent/core";
import { useJobResult, useJobSetup, useLook, useStartedTopic } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Field as TextField } from "@novogent/ui-native/components/field";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { ListSkeleton, Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { TriangleAlert } from "lucide-react-native";
import { type ReactNode, useRef, useState } from "react";
import { View } from "react-native";

import { Markdown } from "@/components/chat/markdown";
import { fromPhone } from "@/components/company/card-reply";
import { useMainBot } from "@/components/company/company-plan";
import { useBotNames } from "@/components/company/rule-change";
import { go, type Path } from "@/lib/go";

import { Choices, Field } from "./controls";

/** As many characters of notes as one message carries along. */
const NOTES_MAX = 60_000;

/** The jobs that write in the person's name, whose drafts follow their page. */
const WRITES: ReadonlySet<ReadyJob> = new Set(["mail-answers", "mail-follow-up"]);

/**
 * Sets up a ready job. A look asks for the person's own yes, meeting notes open a chat, and any
 * other job shows a first result, made without sending or changing anything, before it is turned on.
 */
export function JobSheet({
  job,
  bots,
  onClose,
}: {
  job: ReadyJob;
  /** The Bots that can do it now. */
  bots: readonly string[];
  onClose: () => void;
}) {
  if (job === "look") return <LookSheet bots={bots} onClose={onClose} />;
  if (job === "after-meeting") return <NotesSheet bots={bots} onClose={onClose} />;
  return <TrySheet job={job} bots={bots} onClose={onClose} />;
}

/** The Bot that does it, chosen when more than one can; the company's main Bot first. */
export function useBotPick(bots: readonly string[]) {
  const main = useMainBot();
  const [picked, setPicked] = useState<string | null>(null);
  const usual = main && bots.includes(main.id) ? main.id : (bots[0] ?? "");
  return { botId: picked && bots.includes(picked) ? picked : usual, pick: setPicked };
}

/** Which of several Bots does it; nothing where only one can. */
export function BotPick({
  label,
  bots,
  value,
  onChange,
}: {
  label: string;
  bots: readonly string[];
  value: string;
  onChange: (botId: string) => void;
}) {
  const botName = useBotNames();
  if (bots.length < 2) return null;
  return (
    <Field label={label}>
      <Choices
        label={label}
        value={value}
        options={bots.map((botId) => ({ value: botId, label: botName(botId) }))}
        onChange={onChange}
      />
    </Field>
  );
}

/** A sheet of a job. A page it leads to opens once it has left, or it would open behind it. */
function Job({
  title,
  description,
  fixed = false,
  footer,
  onClose,
  children,
}: {
  title: string;
  description?: string;
  /** Takes no closing while something is under way that a closing could not undo. */
  fixed?: boolean;
  footer?: ReactNode;
  onClose: () => void;
  children: (leaveFor: (path: Path) => void, close: () => void) => ReactNode;
}) {
  const [closing, setClosing] = useState(false);
  const next = useRef<Path | null>(null);
  const close = () => setClosing(true);
  return (
    <Sheet
      open={!closing}
      onClose={() => {
        if (!fixed) close();
      }}
      onGone={() => {
        onClose();
        if (next.current) go(next.current);
      }}
      title={title}
      footer={footer}
    >
      <View className="gap-5 px-5">
        {description ? (
          <Text size="subhead" tone="ink-2">
            {description}
          </Text>
        ) : null}
        {children((path) => {
          next.current = path;
          close();
        }, close)}
      </View>
    </Sheet>
  );
}

function TrySheet({
  job,
  bots,
  onClose,
}: {
  job: SetUpJob;
  bots: readonly string[];
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const name = t(`readyJobs.jobs.${job}.name`);
  const { options, usual } = JOB_ASKS[job];
  const [answer, setAnswer] = useState(usual);
  const { botId, pick } = useBotPick(bots);
  const setup = useJobSetup();
  const { made, failure } = setup;
  const say = (count: number) =>
    job === "mail-follow-up"
      ? t("readyJobs.days", { count })
      : job === "meeting-page"
        ? t("readyJobs.before", { count })
        : t("readyJobs.every", { count });
  const ask = t(`readyJobs.jobs.${job}.ask`);
  return (
    <Job
      title={name}
      description={t(`readyJobs.promise.${job}`)}
      // While it is being made there is nothing yet that closing could delete.
      fixed={setup.starting}
      onClose={() => {
        setup.leave();
        onClose();
      }}
    >
      {(leaveFor, close) =>
        made ? (
          <Result
            key={made.id}
            routine={made}
            keeping={setup.keeping}
            onKeep={() => setup.keep(close)}
            onLeave={close}
            onFailed={setup.leave}
          />
        ) : (
          <>
            <Field label={ask}>
              <Choices
                label={ask}
                value={answer}
                options={options.map((value) => ({ value, label: say(value) }))}
                onChange={setAnswer}
              />
            </Field>
            <BotPick label={t("readyJobs.who")} bots={bots} value={botId} onChange={pick} />
            {WRITES.has(job) ? (
              <View className="items-start gap-2">
                <Text size="footnote" tone="ink-2">
                  {t("readyJobs.styleHint")}
                </Text>
                <Button
                  testID="open-writing"
                  size="sm"
                  disabled={setup.starting}
                  onPress={() => leaveFor("/settings/writing")}
                >
                  {t("readyJobs.styleOpen")}
                </Button>
              </View>
            ) : null}
            {failure ? (
              <View testID="job-failure" accessibilityLiveRegion="polite">
                <Notice tone="danger" icon={TriangleAlert}>
                  {failure}
                </Notice>
              </View>
            ) : null}
            <Button
              testID="try-job"
              variant="primary"
              size="lg"
              busy={setup.starting}
              disabled={!botId}
              onPress={() => setup.start({ job, botId, name, answer })}
            >
              {t("readyJobs.setup.try")}
            </Button>
          </>
        )
      }
    </Job>
  );
}

function Result({
  routine,
  keeping,
  onKeep,
  onLeave,
  onFailed,
}: {
  routine: Routine;
  keeping: boolean;
  onKeep: () => void;
  onLeave: () => void;
  onFailed: (reason: string) => void;
}) {
  const { t } = useTranslation();
  const { trial, sends, changes, running } = useJobResult(routine, onFailed);
  return (
    <View testID={`job-result-${running ? "running" : "done"}`} className="gap-4">
      <View accessibilityLiveRegion="polite">
        <Text strong accessibilityRole="header">
          {t(running ? "readyJobs.setup.trying" : "readyJobs.setup.result")}
        </Text>
        {running ? (
          <Text size="footnote" tone="ink-2">
            {t("readyJobs.setup.tryingNote")}
          </Text>
        ) : null}
      </View>
      {running ? (
        <ListSkeleton rows={2} />
      ) : (
        <View className="rounded-xl bg-fill-1 px-4 py-3.5">
          {trial?.output ? (
            <Markdown text={trial.output} at={trial.startedAt} />
          ) : (
            <Text size="subhead">{t("readyJobs.setup.nothing")}</Text>
          )}
        </View>
      )}
      {sends.map(({ words }, at) => (
        <View key={at} className="rounded-xl bg-fill-1 px-4 py-3.5">
          <Text size="footnote" selectable>
            {words}
          </Text>
        </View>
      ))}
      {!running && changes.length > 0 ? (
        <View className="gap-0.5">
          <Text size="footnote" strong>
            {t("readyJobs.setup.wouldDo")}
          </Text>
          {changes.map((line, at) => (
            <Text key={at} size="footnote" tone="ink-2">
              {line}
            </Text>
          ))}
        </View>
      ) : null}
      <View className="gap-2">
        {running ? null : (
          <Button testID="keep-job" variant="primary" size="lg" busy={keeping} onPress={onKeep}>
            {t("readyJobs.setup.keep")}
          </Button>
        )}
        <Button testID="leave-job" size="lg" disabled={keeping} onPress={onLeave}>
          {t("readyJobs.setup.leave")}
        </Button>
      </View>
    </View>
  );
}

function LookSheet({ bots, onClose }: { bots: readonly string[]; onClose: () => void }) {
  const { t } = useTranslation();
  const { botId, pick } = useBotPick(bots);
  const [times, setTimes] = useState(LOOKS_USUAL);
  const { start, starting } = useLook();
  return (
    <Job
      title={t("readyJobs.jobs.look.name")}
      description={t("readyJobs.look.question")}
      onClose={onClose}
    >
      {(_leaveFor, close) => (
        <>
          <View className="gap-2 rounded-xl bg-fill-1 px-4 py-3.5">
            {(["does", "never", "cost"] as const).map((line) => (
              <Text key={line} size="subhead">
                {t(`readyJobs.look.${line}`)}
              </Text>
            ))}
          </View>
          <Field label={t("readyJobs.look.often")}>
            <Choices
              label={t("readyJobs.look.often")}
              value={times}
              options={Object.keys(LOOK_HOURS).map((count) => ({
                value: Number(count),
                label: t("readyJobs.look.times", { count: Number(count) }),
              }))}
              onChange={setTimes}
            />
          </Field>
          <BotPick label={t("readyJobs.who")} bots={bots} value={botId} onChange={pick} />
          <Button
            testID="start-look"
            variant="primary"
            size="lg"
            busy={starting}
            disabled={!botId}
            onPress={() => start({ botId, times }, close)}
          >
            {t("readyJobs.look.yes")}
          </Button>
        </>
      )}
    </Job>
  );
}

function NotesSheet({ bots, onClose }: { bots: readonly string[]; onClose: () => void }) {
  const { t } = useTranslation();
  const { botId, pick } = useBotPick(bots);
  const [notes, setNotes] = useState("");
  const leave = useRef<((path: Path) => void) | null>(null);
  const { busy, send } = useStartedTopic({
    mark: fromPhone,
    open: ({ botId: at, topic }) =>
      leave.current?.(`/bots/${at}?topic=${encodeURIComponent(topic)}`),
  });
  const given = notes.trim();
  return (
    <Job title={t("readyJobs.jobs.after-meeting.name")} onClose={onClose}>
      {(leaveFor) => (
        <>
          <TextField
            testID="meeting-notes"
            label={t("readyJobs.after.notes")}
            hint={t("readyJobs.after.notesHint")}
            maxLength={NOTES_MAX}
            multiline
            value={notes}
            onChangeText={setNotes}
          />
          <BotPick label={t("readyJobs.who")} bots={bots} value={botId} onChange={pick} />
          <Button
            testID="send-notes"
            variant="primary"
            size="lg"
            busy={busy}
            disabled={!given || !botId}
            onPress={() => {
              leave.current = leaveFor;
              send({ botId, text: t("readyJobs.after.message"), quoted: given });
            }}
          >
            {t("readyJobs.after.send")}
          </Button>
        </>
      )}
    </Job>
  );
}
