import type { BackupStatus } from "@helpovi/api/schemas/backups";
import { useBackupKeep, useBackupSchedule } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui/components/button";

import { TextInput } from "./places";

/** When backups run, on the server's clock: a ready schedule or any cron pattern, and its next runs. */
export function SchedulePlace({ status }: { status: BackupStatus }) {
  const { t } = useTranslation();
  const { schedule, set, custom, choices, hint, problem, canSave, save } =
    useBackupSchedule(status);
  return (
    <section aria-labelledby="backup-schedule-title" className="space-y-3">
      <h2 id="backup-schedule-title" className="px-1 text-footnote font-medium text-ink-2">
        {t("settings.backups.schedule.title")}
      </h2>
      <form
        id="backup-schedule"
        className="space-y-3"
        onSubmit={(event) => {
          event.preventDefault();
          save();
        }}
      >
        <div
          role="group"
          aria-label={t("settings.backups.schedule.shortcuts")}
          className="flex flex-wrap gap-2 px-4"
        >
          {choices.map(({ name, label, chosen, choose }) => (
            <Button
              key={name}
              size="sm"
              variant="secondary"
              aria-pressed={chosen}
              data-schedule={name}
              onClick={choose}
            >
              {label}
            </Button>
          ))}
        </div>
        {custom ? (
          <TextInput
            label={t("settings.backups.schedule.label")}
            hint={hint}
            error={problem}
            className="font-mono"
            value={schedule}
            maxLength={120}
            onChange={(event) => set(event.target.value)}
          />
        ) : (
          <p className="px-1 text-footnote text-pretty text-ink-2">{hint}</p>
        )}
        <Button type="submit" disabled={!canSave}>
          {t("settings.backups.schedule.save")}
        </Button>
      </form>
      <p className="px-1 text-footnote text-pretty text-ink-2">
        {t("settings.backups.schedule.footer")}
      </p>
    </section>
  );
}

/** How many backups each place keeps and the most room they take, the oldest going first. */
export function KeepPlace({ status }: { status: BackupStatus }) {
  const { t } = useTranslation();
  const { keep, setKeep, keepProblem, room, setRoom, roomProblem, canSave, save } =
    useBackupKeep(status);
  return (
    <section aria-labelledby="backup-keep-title" className="space-y-3">
      <h2 id="backup-keep-title" className="px-1 text-footnote font-medium text-ink-2">
        {t("settings.backups.keep.title")}
      </h2>
      <form
        id="backup-keep"
        className="space-y-3"
        onSubmit={(event) => {
          event.preventDefault();
          save();
        }}
      >
        <TextInput
          label={t("settings.backups.keep.label")}
          hint={t("settings.backups.keep.hint")}
          error={keepProblem}
          inputMode="numeric"
          className="tabular-nums"
          value={keep}
          maxLength={5}
          onChange={(event) => setKeep(event.target.value)}
        />
        <TextInput
          label={t("settings.backups.keep.roomLabel")}
          hint={t("settings.backups.keep.roomHint")}
          error={roomProblem}
          inputMode="numeric"
          className="tabular-nums"
          value={room}
          maxLength={6}
          onChange={(event) => setRoom(event.target.value)}
        />
        <Button type="submit" disabled={!canSave}>
          {t("settings.backups.keep.save")}
        </Button>
      </form>
    </section>
  );
}
