import type { FullDisk } from "@helpovi/api/schemas/repairs";
import { fullDiskStanding } from "@helpovi/core";
import { useFullDiskWords } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { HardDrive } from "lucide-react-native";

import { useShell } from "@/components/shell/shell-context";
import { go } from "@/lib/go";

import { NoticeCard } from "./notice-card";
import { RemoveItem } from "./put-off";

/** The server's disk while it is nearly full, with the Bot that can find what takes the room. */
export function FullDiskCard({ disk }: { disk: FullDisk }) {
  const { t } = useTranslation();
  const { title, text, draft } = useFullDiskWords()(disk);
  const main = useShell().roster.rows.find((row) => row.bot.isDefault);
  return (
    <NoticeCard
      testID="full-disk"
      tone="warning"
      icon={HardDrive}
      title={title}
      lines={[text]}
      actions={
        <>
          {main ? (
            <Button
              testID="ask-disk"
              size="sm"
              variant="primary"
              onPress={() => go(`/bots/${main.id}?text=${encodeURIComponent(draft)}`)}
            >
              {t("shell.forYou.disk.ask", { name: main.bot.name })}
            </Button>
          ) : null}
          <RemoveItem size="sm" standing={fullDiskStanding(disk)} />
        </>
      }
    />
  );
}

export function FullDiskTitle({ disk }: { disk: FullDisk }) {
  return useFullDiskWords()(disk).title;
}
