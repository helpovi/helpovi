import type { Goal } from "@novogent/api/schemas/chat";
import { GOAL_TERMS, type BotChat } from "@novogent/core";
import { useApi, useGoalTerms } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Icon } from "@novogent/ui-native/components/icon";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { Text } from "@novogent/ui-native/components/text";
import { Target } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

const TERM_MAX = 1000;

/** What ends a goal, each term with its words; nothing for a goal without any. */
export function GoalTermList({ goal }: { goal: Goal }) {
  const { t } = useTranslation();
  const said = GOAL_TERMS.filter((term) => goal.terms[term]);
  if (said.length === 0) return null;
  return (
    <View testID="goal-term-list" className="gap-1.5">
      {said.map((term) => (
        <View key={term} accessible>
          <Text size="caption" tone="ink-2">
            {t(`chat.goal.terms.${term}`)}
          </Text>
          <Text size="footnote">{goal.terms[term]}</Text>
        </View>
      ))}
    </View>
  );
}

/** A goal just set, with what the Bot wrote from the sentence; the header's chip has it afterwards. */
export function GoalCard({ goal, onEdit }: { goal: Goal; onEdit: () => void }) {
  const { t } = useTranslation();
  return (
    <View testID="goal-card" className="flex-row items-start gap-3 rounded-xl bg-fill-1 px-4 py-3">
      <Icon icon={Target} tone="ink-2" />
      <View className="min-w-0 flex-1 items-start gap-2.5">
        <Text size="subhead" strong>
          {goal.title}
        </Text>
        <GoalTermList goal={goal} />
        <Button size="sm" testID="goal-terms" onPress={onEdit}>
          {t("chat.goal.terms.edit")}
        </Button>
      </View>
    </View>
  );
}

/** Reads and changes what ends the chat's goal. */
export function GoalSheet({
  goal,
  chat,
  onClose,
}: {
  goal: Goal;
  chat: Pick<BotChat, "command" | "send">;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const { tell } = useApi();
  const [open, setOpen] = useState(true);
  const [terms, setTerms] = useState(goal.terms);
  const { busy, save } = useGoalTerms(chat);
  const changed = GOAL_TERMS.some((term) => terms[term].trim() !== goal.terms[term]);
  return (
    <Sheet
      open={open}
      onClose={() => setOpen(false)}
      onGone={onClose}
      title={t("chat.goal.terms.title")}
      footer={
        <Button
          variant="primary"
          size="lg"
          testID="goal-save"
          disabled={!changed}
          busy={busy}
          onPress={() =>
            void save(goal.title, terms).then(
              () => setOpen(false),
              () => tell({ tone: "error", text: t("chat.goal.failed") }),
            )
          }
        >
          {t("chat.goal.terms.save")}
        </Button>
      }
    >
      <View className="gap-4 px-5">
        <Text size="subhead" tone="ink-2">
          {goal.title}
        </Text>
        {goal.check && !goal.check.met ? (
          <Text size="footnote" tone="ink-2">
            {t("chat.goal.missing", { reason: goal.check.reason })}
          </Text>
        ) : null}
        {GOAL_TERMS.map((term) => (
          <Field
            key={term}
            testID={`goal-${term}`}
            label={t(`chat.goal.terms.${term}`)}
            placeholder={t(`chat.goal.terms.${term}Example`)}
            multiline
            maxLength={TERM_MAX}
            value={terms[term]}
            onChangeText={(text) => setTerms((all) => ({ ...all, [term]: text }))}
          />
        ))}
        <Text size="footnote" tone="ink-2">
          {t("chat.goal.terms.again")}
        </Text>
      </View>
    </Sheet>
  );
}
