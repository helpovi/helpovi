import type { Routine } from "@novogent/api/schemas/routines";
import { useBotRoutines, useRoutineWords } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { ListGroup, Row } from "@novogent/ui-native/components/list";
import { Select } from "@novogent/ui-native/components/select";
import { Switch } from "@novogent/ui-native/components/switch";
import { Text } from "@novogent/ui-native/components/text";
import type { ReactNode } from "react";
import { View } from "react-native";

/** One line of the routine's page that says whether a run knows the last report, with its switch. */
export function RemembersRow({
  value,
  busy,
  onChange,
}: {
  value: boolean;
  busy: boolean;
  onChange: (value: boolean) => void;
}) {
  const { t } = useTranslation();
  const label = t("routines.detail.remembers.label");
  return (
    <ListGroup>
      <Row
        title={label}
        subtitle={t(value ? "routines.detail.remembers.on" : "routines.detail.remembers.off")}
        trailing={
          <Switch
            testID="routine-remembers"
            checked={value}
            busy={busy}
            label={label}
            onCheckedChange={onChange}
          />
        }
      />
    </ListGroup>
  );
}

/** A choice with the line under it that says what it does. */
function Noted({ note, children }: { note: string; children: ReactNode }) {
  return (
    <View className="gap-1.5">
      {children}
      <Text size="footnote" tone="ink-2">
        {note}
      </Text>
    </View>
  );
}

/** Another routine of the same Bot whose newest result each run reads; a deleted one is named so. */
export function StartsFromChoice({
  routine,
  value,
  onChange,
}: {
  routine: Routine;
  value: string | null;
  onChange: (value: string | null) => void;
}) {
  const { t } = useTranslation();
  const words = useRoutineWords();
  const { data } = useBotRoutines(routine.botId);
  if (!data || data.offline.includes(routine.botId)) return null;
  const others = data.routines.filter(({ id }) => id !== routine.id);
  const gone = value !== null && !others.some(({ id }) => id === value);
  if (others.length === 0 && !gone) return null;
  return (
    <Noted
      note={t(gone ? "routines.detail.startsFrom.goneNote" : "routines.detail.startsFrom.note")}
    >
      <Select
        testID="routine-starts-from"
        label={t("routines.detail.startsFrom.label")}
        value={gone ? null : (value ?? "")}
        placeholder={t("routines.detail.startsFrom.gone")}
        onChange={(next) => onChange(next || null)}
        options={[
          { value: "", label: t("routines.detail.startsFrom.none") },
          ...others.map((other) => ({ value: other.id, label: words.name(other) })),
        ]}
      />
    </Noted>
  );
}

/** Whether a run waits for something to change here, for a review of the work done here. */
export function AfterChangesChoice({
  value,
  onChange,
}: {
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  const { t } = useTranslation();
  return (
    <Noted note={t("routines.detail.afterChanges.note")}>
      <Select
        testID="routine-after-changes"
        label={t("routines.detail.afterChanges.label")}
        value={value ? "changes" : "always"}
        onChange={(next) => onChange(next === "changes")}
        options={[
          { value: "always", label: t("routines.detail.afterChanges.always") },
          { value: "changes", label: t("routines.detail.afterChanges.changes") },
        ]}
      />
    </Noted>
  );
}

/** What becomes of a time that passed while the routine could not run. */
export function IfMissedChoice({
  value,
  onChange,
}: {
  value: Routine["ifMissed"];
  onChange: (value: Routine["ifMissed"]) => void;
}) {
  const { t } = useTranslation();
  return (
    <Noted note={t("routines.detail.ifMissed.note")}>
      <Select
        testID="routine-if-missed"
        label={t("routines.detail.ifMissed.label")}
        value={value}
        onChange={onChange}
        options={[
          { value: "run", label: t("routines.detail.ifMissed.run") },
          { value: "skip", label: t("routines.detail.ifMissed.skip") },
        ]}
      />
    </Noted>
  );
}
