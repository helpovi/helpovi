import { INITIATIVE_MAX } from "@novogent/api/schemas/initiative";
import { useInitiative } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Card } from "@novogent/ui-native/components/list";
import { Select } from "@novogent/ui-native/components/select";
import { LoadError } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { Plus } from "lucide-react-native";
import { View } from "react-native";

import { go } from "@/lib/go";

/**
 * What the Bot brings up by itself: when it speaks up, what to raise and leave out in the person's
 * own words, and what the Bot made of the ratings of its cards.
 */
export function InitiativeSection({ botId, name }: { botId: string; name: string }) {
  const { t } = useTranslation();
  const { read, busy, advice, wishes, learned } = useInitiative(botId);
  const waits = !read.isSuccess;
  return (
    <View testID="initiative" className="gap-3">
      <Text size="footnote" tone="ink-2" strong accessibilityRole="header" className="px-1">
        {t("botPage.initiative.title")}
      </Text>
      {read.isError ? (
        <LoadError
          message={t("botPage.initiative.loadError")}
          onRetry={() => void read.refetch()}
        />
      ) : (
        <Card className="gap-5 p-4">
          <View className="gap-1.5">
            <Select
              testID="bot-advice"
              label={t("botPage.initiative.advice")}
              value={advice.value}
              options={advice.options}
              disabled={waits}
              onChange={advice.choose}
            />
            <Text size="footnote" tone="ink-2">
              {advice.hint}
            </Text>
          </View>

          <View className="gap-2">
            <Field
              testID="bot-wishes"
              label={t("botPage.initiative.wishes")}
              hint={t("botPage.initiative.wishesHint", { name })}
              multiline
              value={wishes.value}
              maxLength={INITIATIVE_MAX}
              editable={!waits}
              onChangeText={wishes.edit}
            />
            <View
              accessibilityLabel={t("botPage.initiative.examplesLabel")}
              className="flex-row flex-wrap gap-2"
            >
              {wishes.examples.map((example) => (
                <Button
                  key={example.name}
                  testID={`example-${example.name}`}
                  size="sm"
                  icon={Plus}
                  disabled={waits}
                  onPress={() => wishes.add(example.text)}
                >
                  {example.text}
                </Button>
              ))}
            </View>
            {wishes.changed ? (
              <TextActions
                name="wishes"
                busy={busy}
                saving={wishes.saving}
                onSave={wishes.save}
                onDiscard={wishes.drop}
              />
            ) : null}
          </View>

          <View className="gap-2">
            <Field
              testID="bot-learned"
              label={t("botPage.initiative.learned")}
              hint={t(
                learned.known || learned.changed
                  ? "botPage.initiative.learnedHint"
                  : "botPage.initiative.learnedNone",
                { name },
              )}
              multiline
              value={learned.value}
              maxLength={INITIATIVE_MAX}
              editable={!waits}
              onChangeText={learned.edit}
            />
            {learned.changed ? (
              <TextActions
                name="learned"
                busy={busy}
                saving={learned.saving}
                onSave={learned.save}
                onDiscard={learned.drop}
              />
            ) : learned.known ? (
              <View className="flex-row">
                <Button testID="clear-learned" size="sm" disabled={busy} onPress={learned.clear}>
                  {t("botPage.initiative.clear")}
                </Button>
              </View>
            ) : null}
          </View>

          <View className="gap-1">
            <Text size="footnote" tone="ink-2">
              {t("botPage.initiative.always", { name })}
            </Text>
            <Text size="footnote" tone="ink-2">
              {t("botPage.initiative.onlyMe")}
            </Text>
            <View className="flex-row">
              <Button
                testID="own-rules"
                variant="quiet"
                size="sm"
                onPress={() => go("/company/rules")}
              >
                {t("botPage.initiative.ownRules")}
              </Button>
            </View>
          </View>
        </Card>
      )}
    </View>
  );
}

function TextActions({
  name,
  busy,
  saving,
  onSave,
  onDiscard,
}: {
  name: string;
  busy: boolean;
  saving: boolean;
  onSave: () => void;
  onDiscard: () => void;
}) {
  const { t } = useTranslation();
  return (
    <View className="flex-row flex-wrap gap-2">
      <Button
        testID={`save-${name}`}
        variant="primary"
        size="sm"
        busy={saving}
        disabled={busy}
        onPress={onSave}
      >
        {t("botPage.initiative.save")}
      </Button>
      <Button
        testID={`discard-${name}`}
        variant="quiet"
        size="sm"
        disabled={busy}
        onPress={onDiscard}
      >
        {t("botPage.look.discard")}
      </Button>
    </View>
  );
}
