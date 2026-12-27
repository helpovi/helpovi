import { STYLE_MAX } from "@novogent/api/schemas/writing-style";
import type { useWritingPage } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Card } from "@novogent/ui-native/components/list";
import { View } from "react-native";

/** The person's own words on how they write, which no Bot changes. */
export function OwnWords({ page }: { page: ReturnType<typeof useWritingPage> }) {
  const { t } = useTranslation();
  const text = page.typed;
  return (
    <Card className="gap-4 p-4">
      <Field
        testID="writing-style"
        label={t("readyJobs.style.label")}
        hint={t("readyJobs.style.hint")}
        multiline
        maxLength={STYLE_MAX}
        value={text}
        onChangeText={page.type}
      />
      <View className="items-end">
        <Button
          testID="writing-style-save"
          variant="primary"
          busy={page.save.isPending}
          disabled={text.trim() === page.lines.trim()}
          onPress={() => page.save.mutate(text)}
        >
          {t("readyJobs.style.save")}
        </Button>
      </View>
    </Card>
  );
}
