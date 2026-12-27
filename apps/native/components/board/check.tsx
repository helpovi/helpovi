import type { CardVerdict, CardView } from "@novogent/api/schemas/board";
import type { Bot } from "@novogent/api/schemas/bots";
import { type CheckDraft, checkStory, doneLines, doneProblem } from "@novogent/core";
import { useProposedChecker, useWhen } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { hueForBot } from "@novogent/tokens";
import { Field } from "@novogent/ui-native/components/field";
import { Icon } from "@novogent/ui-native/components/icon";
import { Select } from "@novogent/ui-native/components/select";
import { Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { Check, TriangleAlert, X } from "lucide-react-native";
import { View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { useBotOptions } from "@/components/bot-options";

/**
 * What done means for a card and, once it says something, the Bot that checks it. Nobody checks it
 * until a person or a Bot asks for it.
 */
export function CheckFields({
  value,
  onChange,
  maker,
  bots,
}: {
  value: CheckDraft;
  onChange: (next: CheckDraft) => void;
  /** The Bot that does the work, which cannot check it; empty for nobody yet. */
  maker: string;
  bots: Bot[];
}) {
  const { t } = useTranslation();
  const proposed = useProposedChecker(bots, maker);
  const option = useBotOptions(bots.filter((bot) => bot.id !== maker));
  const problem = doneProblem(value.text);
  return (
    <>
      <Field
        testID="done-when"
        label={t("board.check.doneWhen")}
        hint={t("board.check.doneWhenHint")}
        error={problem ? t(`board.check.${problem}`) : undefined}
        value={value.text}
        onChangeText={(text) => onChange({ ...value, text })}
        multiline
      />
      {doneLines(value.text).length > 0 ? (
        <View className="gap-1.5">
          <Select
            testID="checked-by"
            label={t("board.check.by")}
            value={value.checker === maker ? "" : value.checker}
            options={[
              { value: "", label: t("board.check.nobody") },
              ...option.filter((each) => each.value === proposed?.id),
              ...option.filter((each) => each.value !== proposed?.id),
            ]}
            onChange={(checker) => onChange({ ...value, checker })}
          />
          <Text size="footnote" tone="ink-2">
            {proposed && !value.checker
              ? t("board.check.proposed", { bot: proposed.name })
              : t("board.check.byHint")}
          </Text>
        </View>
      ) : null}
    </>
  );
}

/** What done means for the card, and who checks it. */
export function DoneWhen({ card, bots }: { card: CardView; bots: Bot[] }) {
  const { t } = useTranslation();
  const checker = bots.find((bot) => bot.id === card.check?.botId);
  const open = card.status !== "done" && card.status !== "archived";
  return (
    <View className="gap-2">
      <View className="gap-1.5 rounded-2xl bg-elevated px-4 py-3">
        {card.doneWhen.map((line, index) => (
          <View key={`${index} ${line}`} className="flex-row items-start gap-2.5">
            <View className="mt-2 size-1.5 rounded-full bg-ink-3" />
            <Text size="subhead" selectable className="flex-1">
              {line}
            </Text>
          </View>
        ))}
      </View>
      {card.check ? (
        <View testID="checked-by" className="flex-row items-center gap-2 px-1">
          {checker ? <BotFace botId={checker.id} hue={hueForBot(checker)} size={24} still /> : null}
          <Text size="footnote" tone="ink-2" className="flex-1">
            {t("board.check.checks", { bot: checker?.name ?? t("board.unknownBot") })}
          </Text>
        </View>
      ) : null}
      {card.check && !card.check.able && open ? (
        <Notice tone="warning" icon={TriangleAlert}>
          {t("board.check.unable")}
        </Notice>
      ) : null}
    </View>
  );
}

/** One check: who did it, how it ended, and each line met or not with what shows it. */
function Verdict({ verdict, bots }: { verdict: CardVerdict; bots: Bot[] }) {
  const { t } = useTranslation();
  const when = useWhen();
  const checker = bots.find((bot) => bot.id === verdict.botId);
  const met = verdict.lines.filter((line) => line.met).length;
  return (
    <View testID={`verdict-${verdict.passed ? "met" : "open"}`} className="gap-2 px-4 py-3">
      <View className="flex-row items-baseline gap-3">
        <Text size="footnote" strong className="flex-1">
          {t(verdict.passed ? "board.check.accepted" : "board.check.returned", {
            bot: checker?.name ?? t("board.unknownBot"),
            met,
            total: verdict.lines.length,
          })}
        </Text>
        <Text size="caption" tone="ink-3" className="tabular-nums">
          {when.stamp(verdict.at)}
        </Text>
      </View>
      {verdict.lines.map((line, index) => (
        <View
          key={`${index} ${line.text}`}
          accessible
          accessibilityLabel={[
            t(line.met ? "board.check.met" : "board.check.open"),
            line.text,
            line.proof,
          ].join(", ")}
          className="flex-row items-start gap-2.5"
        >
          <View className="mt-0.5">
            <Icon icon={line.met ? Check : X} size={16} tone={line.met ? "success" : "danger"} />
          </View>
          <View className="flex-1 gap-0.5">
            <Text size="footnote" selectable>
              {line.text}
            </Text>
            <Text size="footnote" tone="ink-2" selectable>
              {line.proof}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

/** How the card's work was checked, check by check; a card done unchecked says so. */
export function CheckStory({ card, bots }: { card: CardView; bots: Bot[] }) {
  const { t } = useTranslation();
  const { verdicts, unchecked } = checkStory(card);
  return (
    <View className="gap-2">
      {verdicts.length > 0 ? (
        <View className="rounded-2xl bg-elevated">
          {verdicts.map((verdict, index) => (
            <View key={verdict.id}>
              {index > 0 ? <View className="mx-4 h-px bg-line" /> : null}
              <Verdict verdict={verdict} bots={bots} />
            </View>
          ))}
        </View>
      ) : null}
      {unchecked ? (
        <Text testID="unchecked" size="footnote" tone="ink-2" className="px-1">
          {t(verdicts.length > 0 ? "board.check.doneOpen" : "board.check.doneUnchecked")}
        </Text>
      ) : null}
    </View>
  );
}
