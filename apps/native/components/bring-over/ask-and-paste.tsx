import { BRING_OVER_ASK } from "@novogent/core";
import type { useBringOver } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Card } from "@novogent/ui-native/components/list";
import { Text } from "@novogent/ui-native/components/text";
import { getDocumentAsync } from "expo-document-picker";
import { File } from "expo-file-system";
import { Check, Copy, Paperclip } from "lucide-react-native";
import { ScrollView, View } from "react-native";

import { useCopy } from "@/components/chat/use-copy";

/** The question for the other assistant, whole, with the button that copies it. */
export function AskCard() {
  const { t } = useTranslation();
  const { copied, copy } = useCopy();
  return (
    <Card className="gap-3 p-4">
      <View className="gap-1">
        <Text strong accessibilityRole="header">
          {t("bringOver.ask.title")}
        </Text>
        <Text size="subhead" tone="ink-2">
          {t("bringOver.ask.body")}
        </Text>
      </View>
      <ScrollView
        nestedScrollEnabled
        accessibilityLabel={t("bringOver.ask.message")}
        className="max-h-44 rounded-xl bg-fill-1 px-3.5 py-3"
      >
        <Text size="footnote" tone="ink-2" selectable accessibilityLanguage="en">
          {BRING_OVER_ASK}
        </Text>
      </ScrollView>
      <Button
        testID="copy-ask"
        variant="primary"
        icon={copied ? Check : Copy}
        onPress={() => void copy(BRING_OVER_ASK)}
      >
        {copied ? t("bringOver.ask.copied") : t("bringOver.ask.copy")}
      </Button>
    </Card>
  );
}

/** The words of a text file the person picks; undefined when they picked none, null when unreadable. */
async function pickText(): Promise<string | null | undefined> {
  try {
    const { assets } = await getDocumentAsync({ type: "text/*", copyToCacheDirectory: true });
    const uri = assets?.[0]?.uri;
    if (!uri) return undefined;
    const file = new File(uri);
    try {
      return await file.text();
    } finally {
      // The picker's copy holds what another assistant knows about the person.
      file.delete();
    }
  } catch {
    return null;
  }
}

/** Where the answer goes: pasted, or a text file's words put in the same box. */
export function PasteCard({ over }: { over: ReturnType<typeof useBringOver> }) {
  const { t } = useTranslation();
  const addFile = async () => {
    const words = await pickText();
    if (words !== undefined) over.takeFile(words);
  };
  return (
    <Card className="gap-3 p-4">
      <Field
        testID="answer"
        label={t("bringOver.paste.label")}
        hint={t("bringOver.paste.hint")}
        error={over.problem ?? undefined}
        multiline
        value={over.text}
        onChangeText={over.setText}
      />
      <View className="flex-row flex-wrap gap-2">
        <Button testID="read-answer" variant="primary" onPress={over.read}>
          {t("bringOver.paste.read")}
        </Button>
        <Button testID="bring-over-file" icon={Paperclip} onPress={() => void addFile()}>
          {t("bringOver.paste.file")}
        </Button>
      </View>
    </Card>
  );
}
