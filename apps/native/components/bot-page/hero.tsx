import type { Bot } from "@helpovi/api/schemas/bots";
import { prettyModel } from "@helpovi/core";
import { useTranslation } from "@helpovi/i18n";
import type { BotFaceState } from "@helpovi/tokens";
import { Icon } from "@helpovi/ui-native/components/icon";
import { Pressable } from "@helpovi/ui-native/components/pressable";
import { Text } from "@helpovi/ui-native/components/text";
import { ChevronDown } from "lucide-react-native";
import { View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { ModelSource } from "@/components/model/model-source";

/**
 * Who the Bot is: its live face, its name, what it is for (or, while it works, what it is doing)
 * and the model it thinks with, which a tap changes.
 */
export function BotHero({
  bot,
  hue,
  state,
  activity,
  model,
  modelPending,
  onModel,
}: {
  bot: Bot;
  hue: number;
  state: BotFaceState;
  /** What the Bot is doing right now, in the person's words, while it works. */
  activity?: string | undefined;
  model: string | null;
  modelPending: boolean;
  /** Absent for a person who does not manage the Bot; the model is then not shown. */
  onModel?: (() => void) | undefined;
}) {
  const { t } = useTranslation();
  const busy = state === "thinking" || state === "working" || state === "waiting";
  const role = bot.description || t(bot.isDefault ? "botPage.mainBot" : "botPage.yourBot");
  const stateWords = t(`botState.${state}`);
  return (
    <View className="items-center pb-5">
      <BotFace
        botId={bot.id}
        hue={hue}
        size={104}
        state={state}
        label={t("botPage.face", { name: bot.name, state: stateWords })}
      />
      <Text size="large" accessibilityRole="header" className="mt-4 text-center">
        {bot.name}
      </Text>
      <Text
        size="subhead"
        strong={state === "waiting"}
        tone={state === "waiting" ? "ink" : "ink-2"}
        accessibilityLiveRegion="polite"
        className="mt-1 max-w-80 text-center"
      >
        {busy ? (state === "working" && activity ? activity : stateWords) : role}
      </Text>
      {onModel ? (
        <Pressable
          testID="bot-model"
          accessibilityLabel={
            model ? t("botPage.model", { model: prettyModel(model) }) : t("botPage.chooseModel")
          }
          onPress={onModel}
          className="mt-3 min-h-11 max-w-full flex-row items-center gap-1 rounded-full bg-elevated ps-4 pe-3 shadow-card"
        >
          {!model && modelPending ? (
            <View className="h-2.5 w-20 rounded-full bg-fill-3" />
          ) : (
            <Text size="subhead" tone="ink-2" numberOfLines={1} className="shrink">
              {model ? prettyModel(model) : t("botPage.chooseModel")}
            </Text>
          )}
          <Icon icon={ChevronDown} size={16} tone="ink-3" />
        </Pressable>
      ) : null}
      {onModel ? <ModelSource botId={bot.id} isDefault={bot.isDefault} /> : null}
    </View>
  );
}
