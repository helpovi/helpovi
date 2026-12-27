import type { BackupReply } from "@novogent/api/schemas/backup-replies";
import { prettyModel } from "@novogent/core";
import { useTranslation } from "@novogent/i18n";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { Text } from "@novogent/ui-native/components/text";
import { Shuffle } from "lucide-react-native";
import { useState } from "react";

import { QuietLine } from "./quiet-line";

/**
 * Which backup model writes or wrote a reply, and why the Bot's own did not. For whoever may change
 * the model the line opens its picker; anybody else reads what a backup is and when it ends.
 */
export function BackupLine({
  backup,
  live,
  botName,
  onModel,
}: {
  backup: BackupReply;
  live: boolean;
  botName: string;
  onModel?: (() => void) | undefined;
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const names = { model: prettyModel(backup.model), usual: prettyModel(backup.usual) };
  if (names.model === names.usual) return null;
  const words = t(`chat.backup.${live ? "live" : "done"}.${backup.reason ?? "silent"}`, names);
  if (live)
    return (
      <QuietLine testID="backup-live" icon={Shuffle} live>
        {words}
      </QuietLine>
    );
  if (onModel)
    return (
      <QuietLine
        testID="backup-done"
        icon={Shuffle}
        label={`${words}, ${t("chat.failure.model")}`}
        onPress={onModel}
      >
        {words}
      </QuietLine>
    );
  return (
    <>
      <QuietLine testID="backup-done" icon={Shuffle} onPress={() => setOpen(true)}>
        {words}
      </QuietLine>
      <Sheet open={open} onClose={() => setOpen(false)} title={t("chat.backup.title")}>
        <Text size="subhead" tone="ink-2" className="px-5">
          {t("chat.backup.explain", { name: botName, usual: names.usual })}
        </Text>
      </Sheet>
    </>
  );
}
