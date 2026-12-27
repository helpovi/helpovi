import type { StartDraft } from "@novogent/core";
import { looksAtApp, SOON_MINUTES, startChoices, withStart } from "@novogent/core";
import {
  type StartFieldsProps,
  useReadyStarts,
  useStartBy,
  useStartPreview,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Segmented } from "@novogent/ui-native/components/segmented";
import { Select } from "@novogent/ui-native/components/select";
import { Text } from "@novogent/ui-native/components/text";
import { closeSheets } from "@novogent/ui-native/open-sheets";
import { View } from "react-native";

import { go, type Path } from "@/lib/go";

/** These fields stand in a sheet, and a page opened under it would not be seen. */
const leaveFor = (path: Path) => void closeSheets().then(() => go(path));

/** What starts a routine: its time, or something that happens, with what that has to be. */
export function StartFields(props: StartFieldsProps) {
  const { botId, botName, draft, onChange, owner } = props;
  const { t } = useTranslation();
  const { starts } = draft;
  return (
    <>
      <Segmented {...useStartBy(props)} />
      {starts ? (
        <>
          <Select
            testID="routine-start"
            label={t("routines.starts.what")}
            value={starts.kind}
            onChange={(kind) => onChange(withStart(draft, kind))}
            options={startChoices(owner).map((kind) => ({
              value: kind,
              label: t(`routines.starts.choice.${kind}`),
            }))}
          />
          <Details
            key={starts.kind}
            botId={botId}
            botName={botName}
            start={starts}
            onChange={(change) => onChange({ ...draft, starts: { ...starts, ...change } })}
          />
          {looksAtApp(draft) && (starts.kind !== "item" || starts.item) ? (
            <Wanted
              start={starts}
              botName={botName}
              onChange={(change) => onChange({ ...draft, starts: { ...starts, ...change } })}
            />
          ) : null}
          {looksAtApp(draft) ? <Preview botId={botId} start={starts} /> : null}
        </>
      ) : null}
    </>
  );
}

interface PartProps {
  start: StartDraft;
  onChange: (change: Partial<StartDraft>) => void;
  botName: string;
}

/** A sentence about the start, with the page that settles what it lacks. */
function Said({
  testID,
  text,
  action,
}: {
  testID?: string;
  text: string;
  action?: { label: string; path: Path };
}) {
  return (
    <View testID={testID} accessibilityLiveRegion="polite" className="items-start gap-2">
      <Text size="footnote" tone="ink-2">
        {text}
      </Text>
      {action ? (
        <Button testID="start-leads" size="sm" onPress={() => leaveFor(action.path)}>
          {action.label}
        </Button>
      ) : null}
    </View>
  );
}

/** What each start asks for by itself. */
function Details({ botId, botName, start, onChange }: PartProps & { botId: string }) {
  const { t } = useTranslation();
  const { connected } = useReadyStarts(botId);
  const missing =
    connected(start.kind) === false ? (
      <Said
        testID="start-unconnected"
        text={t("routines.starts.notConnected", { name: botName })}
        action={{ label: t("routines.starts.connect"), path: `/bots/${botId}/connections` }}
      />
    ) : null;
  switch (start.kind) {
    case "mail":
      return (
        <>
          {missing}
          <Line
            name="from"
            value={start.from}
            onChange={(from) => onChange({ from })}
            label={t("routines.starts.from")}
            hint={t("routines.starts.fromNote")}
          />
        </>
      );
    case "calendar":
      return (
        <>
          {missing}
          <Select
            testID="start-moment"
            label={t("routines.starts.moment")}
            value={start.moment === "new" ? "new" : String(start.minutes)}
            onChange={(value) =>
              onChange(
                value === "new" ? { moment: "new" } : { moment: "soon", minutes: Number(value) },
              )
            }
            options={[
              { value: "new", label: t("routines.starts.momentNew") },
              ...[...new Set([...SOON_MINUTES, start.minutes])]
                .sort((a, b) => a - b)
                .map((minutes) => ({
                  value: String(minutes),
                  label:
                    minutes % 60 === 0
                      ? t("routines.starts.momentHours", { count: minutes / 60 })
                      : t("routines.starts.momentMinutes", { count: minutes }),
                })),
            ]}
          />
        </>
      );
    case "row":
      return (
        <>
          {missing}
          <Line
            name="table"
            value={start.table}
            onChange={(table) => onChange({ table })}
            label={t("routines.starts.table")}
            hint={t("routines.starts.tableNote")}
            address
          />
          <Line
            name="sheet"
            value={start.sheet}
            onChange={(sheet) => onChange({ sheet })}
            label={t("routines.starts.sheet")}
            hint={t("routines.starts.sheetNote")}
          />
        </>
      );
    case "item":
      return start.item ? (
        <Said
          text={t("routines.starts.itemSet", {
            name: botName,
            app: start.item.app.replace(/^mcp:/, ""),
          })}
        />
      ) : (
        <Said
          text={t("routines.starts.itemAsk", { name: botName })}
          action={{ label: t("routines.detail.openChat"), path: `/bots/${botId}` }}
        />
      );
    case "page":
      return (
        <Line
          name="page"
          value={start.page}
          onChange={(page) => onChange({ page })}
          label={t("routines.starts.page")}
          hint={t("routines.starts.pageNote", { name: botName })}
          address
        />
      );
    case "call":
      return <Said text={t("routines.starts.callNote")} />;
  }
}

/** The words it has to hold and, in plain words, what it has to be. */
function Wanted({ start, botName, onChange }: PartProps) {
  const { t } = useTranslation();
  return (
    <>
      <Line
        name="about"
        value={start.about}
        onChange={(about) => onChange({ about })}
        label={t("routines.starts.about")}
        hint={t("routines.starts.aboutNote")}
      />
      <Field
        testID="start-condition"
        label={t("routines.starts.condition")}
        hint={t("routines.starts.conditionNote", { name: botName })}
        value={start.condition}
        maxLength={500}
        multiline
        placeholder={t("routines.starts.conditionHint")}
        onChangeText={(condition) => onChange({ condition })}
      />
    </>
  );
}

function Line({
  name,
  label,
  hint,
  value,
  onChange,
  address = false,
}: {
  name: string;
  label: string;
  hint: string;
  value: string;
  onChange: (value: string) => void;
  /** A web address, typed as it is written. */
  address?: boolean;
}) {
  return (
    <Field
      testID={`start-${name}`}
      label={label}
      hint={hint}
      value={value}
      maxLength={address ? 500 : 900}
      autoComplete="off"
      {...(address
        ? {
            inputMode: "url" as const,
            autoCapitalize: "none" as const,
            autoCorrect: false,
            spellCheck: false,
          }
        : {})}
      onChangeText={onChange}
    />
  );
}

/** What the last week would have started, so a wide or an empty choice shows before it is saved. */
function Preview({ botId, start }: { botId: string; start: StartDraft }) {
  const { connected } = useReadyStarts(botId);
  const preview = useStartPreview(botId, start, connected(start.kind));
  if (!preview) return null;
  return (
    <View
      testID={`start-preview-${preview.state}`}
      accessibilityLiveRegion="polite"
      className="gap-1 rounded-xl bg-fill-1 px-4 py-3"
    >
      <Text
        size="footnote"
        tone={preview.state === "trouble" ? "danger" : "ink"}
        strong={preview.state !== "trouble"}
      >
        {preview.text}
      </Text>
      {preview.titles.map((title, at) => (
        <Text key={at} size="footnote" tone="ink-2">
          {title}
        </Text>
      ))}
    </View>
  );
}
