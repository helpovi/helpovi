import type { BackupStatus } from "@helpovi/api/schemas/backups";
import { useBackupKeep, useBackupSchedule } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { Text } from "@helpovi/ui-native/components/text";
import { View } from "react-native";

import { Place, TextInput } from "./places";

/** When backups run, on the server's clock: a ready schedule or any cron pattern, and its next runs. */
export function SchedulePlace({ status }: { status: BackupStatus }) {
  const { t } = useTranslation();
  const form = useBackupSchedule(status);
  return (
    <Place
      testID="backup-schedule"
      title={t("settings.backups.schedule.title")}
      footer={t("settings.backups.schedule.footer")}
    >
      <View
        accessibilityLabel={t("settings.backups.schedule.shortcuts")}
        className="flex-row flex-wrap gap-2"
      >
        {form.choices.map(({ name, label, chosen, choose }) => (
          <Button
            key={name}
            testID={`schedule-${name}`}
            size="sm"
            variant={chosen ? "primary" : "secondary"}
            accessibilityState={{ selected: chosen }}
            onPress={choose}
          >
            {label}
          </Button>
        ))}
      </View>
      {form.custom ? (
        <TextInput
          testID="backup-schedule-pattern"
          label={t("settings.backups.schedule.label")}
          hint={form.hint}
          error={form.problem}
          value={form.schedule}
          maxLength={120}
          onChangeText={form.set}
        />
      ) : (
        <Text size="footnote" tone="ink-2">
          {form.hint}
        </Text>
      )}
      <View className="items-start">
        <Button testID="backup-schedule-save" disabled={!form.canSave} onPress={form.save}>
          {t("settings.backups.schedule.save")}
        </Button>
      </View>
    </Place>
  );
}

/** How many backups each place keeps and the most room they take, the oldest going first. */
export function KeepPlace({ status }: { status: BackupStatus }) {
  const { t } = useTranslation();
  const form = useBackupKeep(status);
  return (
    <Place testID="backup-keep" title={t("settings.backups.keep.title")}>
      <TextInput
        label={t("settings.backups.keep.label")}
        hint={t("settings.backups.keep.hint")}
        error={form.keepProblem}
        inputMode="numeric"
        value={form.keep}
        maxLength={5}
        onChangeText={form.setKeep}
      />
      <TextInput
        label={t("settings.backups.keep.roomLabel")}
        hint={t("settings.backups.keep.roomHint")}
        error={form.roomProblem}
        inputMode="numeric"
        value={form.room}
        maxLength={6}
        onChangeText={form.setRoom}
      />
      <View className="items-start">
        <Button testID="backup-keep-save" disabled={!form.canSave} onPress={form.save}>
          {t("settings.backups.keep.save")}
        </Button>
      </View>
    </Place>
  );
}
