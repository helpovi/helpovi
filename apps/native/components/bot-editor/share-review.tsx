import type { ReviewedFind } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Card } from "@novogent/ui-native/components/list";
import { Segmented } from "@novogent/ui-native/components/segmented";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

type Change = (id: string, next: Partial<Pick<ReviewedFind, "replacement" | "kept">>) => void;

/**
 * The private details in the parts a person is about to share, each in its sentence with the words
 * that would replace it. Making the link takes them all; a person changes one or keeps it.
 */
export function ShareReview({
  name,
  finds,
  onChange,
  onShare,
  onBack,
  busy,
}: {
  name: string;
  finds: readonly ReviewedFind[];
  onChange: Change;
  onShare: () => void;
  onBack: () => void;
  busy: boolean;
}) {
  const { t } = useTranslation();
  return (
    <View testID="share-review" className="gap-4">
      <View className="gap-1 px-1">
        <Text strong accessibilityRole="header">
          {t("botEditor.share.review.title")}
        </Text>
        <Text size="subhead" tone="ink-2">
          {t("botEditor.share.review.intro", { name })}
        </Text>
      </View>
      {finds.map((find) => (
        <Find key={find.id} find={find} onChange={onChange} />
      ))}
      <Text size="footnote" tone="ink-2" className="px-1">
        {t("botEditor.share.review.limit")}
      </Text>
      <View className="gap-2">
        <Button testID="share-reviewed" variant="primary" size="lg" busy={busy} onPress={onShare}>
          {t(busy ? "botEditor.share.creating" : "botEditor.share.review.create")}
        </Button>
        <Button size="lg" disabled={busy} onPress={onBack}>
          {t("botEditor.share.review.back")}
        </Button>
      </View>
    </View>
  );
}

function Find({ find, onChange }: { find: ReviewedFind; onChange: Change }) {
  const { t } = useTranslation();
  const { id, kind, text, before, after, place, name, times, replacement, kept } = find;
  const where =
    place === "skill" || place === "routine"
      ? t(`botEditor.share.review.${place}`, { name: name ?? "" })
      : t(`botEditor.share.review.${place}`);
  return (
    <Card className="gap-2.5 px-4 py-3">
      <View testID={`share-find-${kind}`} className="gap-0.5">
        <Text size="subhead" strong>
          {t(`botEditor.share.review.kind.${kind}`)}
        </Text>
        <Text size="footnote" tone="ink-2">
          {times > 1 ? `${where}, ${t("botEditor.share.review.times", { count: times })}` : where}
        </Text>
      </View>
      <View className="rounded-xl bg-fill-1 px-3.5 py-2.5">
        <Text size="subhead" tone="ink-2">
          {before}
          <Text size="subhead" strong className="underline">
            {text}
          </Text>
          {after}
        </Text>
      </View>
      {kind === "key" ? null : (
        <Segmented
          legend={t("botEditor.share.review.choice", { text })}
          value={kept ? "keep" : "replace"}
          options={(["replace", "keep"] as const).map((value) => ({
            value,
            label: t(`botEditor.share.review.${value}`),
          }))}
          onChange={(value) => onChange(id, { kept: value === "keep" })}
        />
      )}
      {kept ? (
        <Text size="footnote" tone="ink-2">
          {t("botEditor.share.review.kept")}
        </Text>
      ) : (
        <Field
          testID="replacement"
          label={t("botEditor.share.review.with", { text })}
          hint={kind === "key" ? t("botEditor.share.review.keyStays") : undefined}
          maxLength={200}
          value={replacement}
          onChangeText={(next) => onChange(id, { replacement: next })}
        />
      )}
    </Card>
  );
}
