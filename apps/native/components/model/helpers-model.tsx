import { prettyModel } from "@novogent/core";
import {
  LEAD_CHOICE,
  useHelpersCarryOn,
  useHelpersChoice,
  useHelpersModel,
  useHelpersNote,
  usePickerOptions,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { ListGroup, Row } from "@novogent/ui-native/components/list";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Switch } from "@novogent/ui-native/components/switch";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

import { go } from "@/lib/go";

import { ModelList } from "./model-list";

interface HelpersBot {
  id: string;
  name: string;
}

/** The row in the model sheet that names the helpers' model and opens its choice; for an owner. */
export function HelpersRow({ bot, onOpen }: { bot: HelpersBot; onOpen: () => void }) {
  const { t } = useTranslation();
  const { data } = useHelpersModel(bot.id);
  const note = useHelpersNote(bot);
  return (
    <ListGroup footer={note ?? undefined}>
      <Row
        testID="helpers-model"
        title={t("models.helpers.title")}
        detail={
          data
            ? data.pick
              ? prettyModel(data.pick.model)
              : t("models.botsOwn", { name: bot.name })
            : undefined
        }
        opens
        onPress={onOpen}
      />
    </ListGroup>
  );
}

/** The model the helpers of a Bot work with: the Bot's own, or one of the connected services'. */
export function HelpersSheet({
  open,
  onOpenChange,
  bot,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  bot: HelpersBot;
}) {
  const { t } = useTranslation();
  const close = () => onOpenChange(false);
  return (
    <Sheet open={open} onClose={close} title={t("models.helpers.title")}>
      <View className="gap-6 px-4 pb-4">
        <Text size="subhead" tone="ink-2" className="px-1">
          {t("models.helpers.description")}
        </Text>
        <HelpersPicker bot={bot} onDone={close} />
      </View>
    </Sheet>
  );
}

function HelpersPicker({ bot, onDone }: { bot: HelpersBot; onDone: () => void }) {
  const { t } = useTranslation();
  const options = usePickerOptions(bot.id);
  const helpers = useHelpersModel(bot.id);
  const current = helpers.data?.pick ?? null;
  const { choose, saving } = useHelpersChoice(bot.id, current, onDone);

  if (options.isPending || helpers.isPending) return <ListSkeleton rows={4} />;
  if (!options.data || !helpers.data)
    return (
      <LoadError
        message={t("models.loadError")}
        onRetry={() => {
          void options.refetch();
          void helpers.refetch();
        }}
      />
    );
  return (
    <>
      <ModelList
        botId={bot.id}
        options={options.data}
        current={current}
        saving={saving}
        onPick={choose}
        onLeave={onDone}
        lead={{
          label: t("models.botsOwn", { name: bot.name }),
          selected: current === null,
          busy: saving === LEAD_CHOICE,
          onPick: () => choose(null),
        }}
      />
      <Text size="footnote" tone="ink-2" className="px-1">
        {t("models.helpers.note")}
      </Text>
      <CarryOnRow bot={bot} onLeave={onDone} />
    </>
  );
}

/** Lets helpers go on by themselves after a limit or a restart; a Bot without a budget gets the way to one. */
function CarryOnRow({ bot, onLeave }: { bot: HelpersBot; onLeave: () => void }) {
  const { t } = useTranslation();
  const { on, budgeted, busy, set } = useHelpersCarryOn(bot.id);
  const title = t("models.helpers.carryOn");
  return (
    <ListGroup>
      <Row
        title={title}
        subtitle={t("models.helpers.carryOnHint")}
        trailing={
          <Switch
            testID="helpers-carry-on"
            checked={on}
            onCheckedChange={set}
            label={title}
            busy={busy}
            disabled={!on && !budgeted}
          />
        }
      />
      {budgeted ? null : (
        <Row
          testID="helpers-set-budget"
          title={t("models.helpers.setBudget")}
          subtitle={t("models.helpers.needsBudget", { name: bot.name })}
          opens
          onPress={() => {
            onLeave();
            go("/company/budget");
          }}
        />
      )}
    </ListGroup>
  );
}
