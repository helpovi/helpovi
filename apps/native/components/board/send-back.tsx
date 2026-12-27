import type { BoardCard } from "@novogent/api/schemas/board";
import { useSendBack } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { Notice } from "@novogent/ui-native/components/states";
import { RotateCcw, Send, TriangleAlert } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

/**
 * Sends finished work back: what is wrong with it, and before anything moves the later tasks that
 * start over with it, or that they could not be read.
 */
export function SendBackSheet({
  card,
  onOpenChange,
}: {
  card: Pick<BoardCard, "id" | "title">;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useTranslation();
  const [reason, setReason] = useState("");
  const { line, unread, sent, reading, pending, send } = useSendBack(card, () =>
    onOpenChange(false),
  );
  const ready = reason.trim() !== "" && !reading;
  return (
    <Sheet
      open
      onClose={() => onOpenChange(false)}
      title={t("board.sendBack.title", { title: card.title })}
      footer={
        <Button
          testID="confirm-send-back"
          variant="primary"
          size="lg"
          disabled={!ready}
          busy={pending}
          onPress={() => send(reason.trim())}
        >
          {t("board.sendBack.action")}
        </Button>
      }
    >
      <View className="gap-4 px-5">
        <Field
          testID="send-back-reason"
          label={t("board.sendBack.reason")}
          hint={t("board.sendBack.reasonHint")}
          value={reason}
          onChangeText={setReason}
          maxLength={2000}
          multiline
        />
        <View testID="send-back-later" accessibilityLiveRegion="polite" className="gap-2">
          {line ? (
            <Notice tone={unread ? "warning" : "info"} icon={unread ? TriangleAlert : RotateCcw}>
              {line}
            </Notice>
          ) : null}
          {sent ? <Notice icon={Send}>{sent}</Notice> : null}
        </View>
      </View>
    </Sheet>
  );
}
