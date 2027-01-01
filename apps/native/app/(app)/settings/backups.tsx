import type { BackupProblem, BackupStatus, KeptBackup } from "@helpovi/api/schemas/backups";
import {
  useAccessStatus,
  useApi,
  useBackupKeptWords,
  useBackupNotices,
  useBackupStatus,
  useBackupSwitch,
  useBackupTimes,
} from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Landing } from "@helpovi/ui-native/components/arrival";
import { Button, IconButton } from "@helpovi/ui-native/components/button";
import { ListGroup, Row, Tile } from "@helpovi/ui-native/components/list";
import { EmptyState, Notice } from "@helpovi/ui-native/components/states";
import { Text } from "@helpovi/ui-native/components/text";
import { useMutation } from "@tanstack/react-query";
import {
  CircleAlert,
  DatabaseBackup,
  Download,
  Info,
  KeyRound,
  TriangleAlert,
} from "lucide-react-native";
import { View } from "react-native";

import { FolderPlace, S3Place } from "@/components/backups/places";
import { RecoveryKey } from "@/components/backups/recovery-key";
import { Restore } from "@/components/backups/restore";
import { KeepPlace, SchedulePlace } from "@/components/backups/schedule";
import { OwnerOnly } from "@/components/settings/owner-only";
import { Block, Spinner } from "@/components/settings/server-parts";
import { SettingsPage } from "@/components/settings/settings-page";
import { shareBackup } from "@/components/settings/share-file";
import { useSession } from "@/lib/session";

/**
 * The owner turns backups on with a recovery key they keep, sets when they run and how many each
 * place keeps, takes one to this phone, sets the folder and the S3 storage each is copied to, and
 * restores one the server lists or a file from this phone.
 */
export default function BackupsScreen() {
  const { t } = useTranslation();
  const access = useAccessStatus();
  const status = useBackupStatus();
  return (
    <SettingsPage title={t("settings.backups.title")} intro={t("settings.backups.intro")}>
      <OwnerOnly access={access} status={status}>
        {(data) =>
          data.available ? (
            <Backups status={data} />
          ) : (
            <EmptyState
              art={<Tile icon={DatabaseBackup} />}
              title={t("settings.backups.unavailable")}
              body={t("settings.backups.unavailableRestore")}
            />
          )
        }
      </OwnerOnly>
    </SettingsPage>
  );
}

function Backups({ status }: { status: BackupStatus }) {
  const { t } = useTranslation();
  const backups = useBackupSwitch(status);
  const { shown } = backups;
  if (shown)
    return (
      <RecoveryKey
        key={shown.key}
        recoveryKey={shown.key}
        replacing={shown.replacing}
        busy={backups.turningOn}
        onConfirm={backups.confirmKey}
        onCancel={backups.cancelKey}
      />
    );

  const missingMachines = status.last?.missing.includes("machines") ? (
    <Notice tone="warning" icon={TriangleAlert}>
      {t("settings.backups.missingMachines")}
    </Notice>
  ) : null;

  if (!status.on)
    return (
      <>
        <Landing mark="backups-off" card>
          <EmptyState
            art={<Tile icon={DatabaseBackup} />}
            title={t("settings.backups.off.title")}
            body={t(status.hasKey ? "settings.backups.off.bodyKept" : "settings.backups.off.body")}
            action={
              status.hasKey ? (
                <View className="gap-2">
                  <Button
                    testID="backup-resume"
                    variant="primary"
                    busy={backups.turningOn}
                    onPress={backups.resume}
                  >
                    {t("settings.backups.off.resume")}
                  </Button>
                  <Button testID="backup-new-key" busy={backups.making} onPress={backups.makeKey}>
                    {t("settings.backups.recovery.newKey")}
                  </Button>
                </View>
              ) : (
                <Button
                  testID="backups-start"
                  variant="primary"
                  busy={backups.making}
                  onPress={backups.makeKey}
                >
                  {t("settings.backups.off.start")}
                </Button>
              )
            }
          />
        </Landing>
        {missingMachines}
        {status.backups.length > 0 ? <Kept status={status} /> : null}
        <Restore status={status} />
        <LeftOut />
        <Moving />
      </>
    );

  return (
    <>
      <Now status={status} step={backups.step} onRun={backups.run} />
      {missingMachines}
      <LastNotices status={status} problem={backups.problem} />
      <Kept status={status} />
      <Restore status={status} />
      <SchedulePlace status={status} />
      <KeepPlace status={status} />
      <FolderPlace status={status} />
      <S3Place status={status} />
      <ListGroup title={t("settings.backups.recovery.title")}>
        <Row
          testID="backup-new-key"
          leading={<Tile icon={KeyRound} />}
          title={t("settings.backups.recovery.newKey")}
          subtitle={t("settings.backups.recovery.newKeyHint")}
          disabled={backups.making}
          onPress={backups.makeKey}
        />
      </ListGroup>
      <ListGroup>
        <Row
          testID="backup-turn-off"
          title={t("settings.backups.turnOff")}
          danger
          disabled={backups.turningOff}
          onPress={backups.turnOff}
        />
      </ListGroup>
      <LeftOut />
      <Moving />
    </>
  );
}

function Now({
  status,
  step,
  onRun,
}: {
  status: BackupStatus;
  step: ReturnType<typeof useBackupSwitch>["step"];
  onRun: () => void;
}) {
  const { t } = useTranslation();
  const { last, next } = useBackupTimes(status);
  return (
    <ListGroup title={t("settings.backups.status.title")}>
      {step ? (
        <Row
          testID="backup-last"
          leading={<Spinner />}
          title={t(`settings.backups.steps.${step}`)}
        />
      ) : (
        <Row
          testID="backup-last"
          title={t("settings.backups.status.last")}
          subtitle={last}
          trailing={
            <Button testID="backup-now" size="sm" onPress={onRun}>
              {t("settings.backups.status.now")}
            </Button>
          }
        />
      )}
      {next ? <Row title={t("settings.backups.status.next")} detail={next} /> : null}
    </ListGroup>
  );
}

function LastNotices({ status, problem }: { status: BackupStatus; problem: BackupProblem | null }) {
  return useBackupNotices(status, problem).map(({ key, tone, text }) => (
    <Notice
      key={key}
      tone={tone}
      icon={tone === "danger" ? CircleAlert : tone === "warning" ? TriangleAlert : Info}
    >
      {text}
    </Notice>
  ));
}

function Kept({ status }: { status: BackupStatus }) {
  const { t } = useTranslation();
  const { tell } = useApi();
  const session = useSession();
  const taking = useMutation({
    mutationFn: (name: string) => shareBackup(session, name),
    onError: (_error, name) => tell({ tone: "error", text: t("files.downloadFailed", { name }) }),
  });
  const words = useBackupKeptWords();
  const row = (backup: KeptBackup) => {
    const { when, notes } = words(backup);
    return (
      <Row
        key={backup.name}
        title={when}
        subtitle={notes}
        trailing={
          taking.isPending && taking.variables === backup.name ? (
            <Spinner />
          ) : (
            <IconButton
              icon={Download}
              label={t("settings.backups.kept.download", { date: when })}
              disabled={taking.isPending}
              onPress={() => taking.mutate(backup.name)}
            />
          )
        }
      />
    );
  };
  return (
    <ListGroup
      title={t("settings.backups.kept.title")}
      footer={t("settings.backups.kept.footer", {
        location: status.location ?? "",
        count: status.keep,
      })}
    >
      {status.backups.length === 0 ? (
        <Row title={t("settings.backups.kept.none")} />
      ) : (
        status.backups.map(row)
      )}
    </ListGroup>
  );
}

/** What no backup holds, so nobody counts on it after a restore. */
function LeftOut() {
  const { t } = useTranslation();
  return (
    <ListGroup title={t("settings.backups.leftOut.title")}>
      {(["signIns", "downloads", "memory"] as const).map((part) => (
        <Row key={part} testID={`left-out-${part}`} title={t(`settings.backups.leftOut.${part}`)} />
      ))}
    </ListGroup>
  );
}

function Moving() {
  const { t } = useTranslation();
  return (
    <ListGroup title={t("settings.backups.moving.title")}>
      <Block>
        <Text size="subhead">{t("settings.backups.moving.steps")}</Text>
      </Block>
    </ListGroup>
  );
}
