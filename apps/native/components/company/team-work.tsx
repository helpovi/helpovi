import type { BudgetState } from "@novogent/api/schemas/budget";
import type { OrgMember } from "@novogent/api/schemas/organization";
import {
  LEAD_CHOICE,
  usePickerOptions,
  useTeamModel,
  useTeamModelChoice,
  useTeamPause,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Card, Row } from "@novogent/ui-native/components/list";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

import { ModelList, ModelWarnings } from "@/components/model/model-list";
import { MainBotModels } from "@/components/settings/model-picker";
import { useShell } from "@/components/shell/shell-context";

/** The model a lead's team works with, and its pause, for an owner. */
export function TeamWork({
  member,
  budget,
  onModel,
}: {
  member: OrgMember;
  budget: BudgetState | undefined;
  onModel: () => void;
}) {
  const { t } = useTranslation();
  const model = useTeamModel(member.key);
  const pause = useTeamPause(member.key, member.name, budget);
  return (
    <View testID={pause.paused ? "team-paused" : "team-work"} className="gap-4.5">
      <View className="gap-1.5">
        <Card>
          <Row
            testID="team-model"
            title={t("models.team.title")}
            subtitle={
              model.label ?? t(model.read.isError ? "models.team.unread" : "models.loading")
            }
            opens
            onPress={onModel}
          />
        </Card>
        <Text size="footnote" tone="ink-2" className="px-1">
          {t("models.team.hint")}
        </Text>
      </View>
      <View className="gap-1.5">
        <Button
          testID={pause.paused ? "resume-team" : "pause-team"}
          variant={pause.paused ? "primary" : "secondary"}
          disabled={!pause.ready}
          busy={pause.busy}
          onPress={() => pause.set(!pause.paused)}
        >
          {t(pause.paused ? "company.teamPause.resume" : "company.teamPause.pause")}
        </Button>
        <Text size="footnote" tone="ink-2" className="px-1">
          {t(pause.paused ? "company.teamPause.pausedHint" : "company.teamPause.hint")}
        </Text>
      </View>
    </View>
  );
}

/** The choice of a team's model from the main Bot's list, with following the one above it first. */
export function TeamModelSheet({
  open,
  member,
  onOpenChange,
}: {
  open: boolean;
  member: OrgMember;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useTranslation();
  const close = () => onOpenChange(false);
  return (
    <Sheet open={open} onClose={close} title={t("models.team.title")}>
      <View testID="team-model-sheet" className="gap-6 px-4 pb-2">
        <Text size="subhead" tone="ink-2" className="px-1">
          {t("company.autonomy.teamOf", { name: member.name })}
        </Text>
        <MainBotModels rows={4}>
          {(botId) => <TeamModelPicker botId={botId} member={member} onDone={close} />}
        </MainBotModels>
      </View>
    </Sheet>
  );
}

function TeamModelPicker({
  botId,
  member,
  onDone,
}: {
  botId: string;
  member: OrgMember;
  onDone: () => void;
}) {
  const { t } = useTranslation();
  const { roster } = useShell();
  const options = usePickerOptions(botId);
  const { read, own, inherited } = useTeamModel(member.key);
  const nameOf = (id: string | null) =>
    roster.rows.find((row) => row.id === id)?.bot.name ?? id ?? "";
  const choice = useTeamModelChoice(member.key, member.name, own, nameOf, onDone);

  if (options.isPending || read.isPending) return <ListSkeleton rows={4} />;
  if (!options.data || !read.data)
    return (
      <LoadError
        message={t("models.loadError")}
        onRetry={() => {
          void options.refetch();
          void read.refetch();
        }}
      />
    );
  const { asking } = choice;
  return (
    <>
      {asking ? (
        <ModelWarnings
          model={asking.pick.model}
          warnings={asking.warnings}
          busy={choice.saving !== null}
          onConfirm={() => choice.choose(asking.pick, true)}
        />
      ) : null}
      <ModelList
        botId={botId}
        options={options.data}
        current={own}
        saving={choice.saving}
        onPick={(pick) => choice.choose(pick)}
        onLeave={onDone}
        lead={
          inherited
            ? {
                label: inherited,
                selected: own === null,
                busy: choice.saving === LEAD_CHOICE,
                onPick: () => choice.choose(null),
              }
            : undefined
        }
      />
    </>
  );
}
