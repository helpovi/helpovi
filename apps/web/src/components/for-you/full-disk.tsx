import type { FullDisk } from "@helpovi/api/schemas/repairs";
import { fullDiskStanding } from "@helpovi/core";
import { useFullDiskWords } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { buttonVariants } from "@helpovi/ui/components/button";
import { Link } from "@tanstack/react-router";
import { HardDrive } from "lucide-react";

import { useShell } from "@/components/shell/shell-context";
import { Notice } from "@/components/states";

import { RemoveItem } from "./put-off";

/** The server's disk while it is nearly full, with the Bot that can find what takes the room. */
export function FullDiskCard({ disk }: { disk: FullDisk }) {
  const { t } = useTranslation();
  const { title, text, draft } = useFullDiskWords()(disk);
  const main = useShell().roster.rows.find((row) => row.bot.isDefault);
  return (
    <Notice
      tone={disk.level === "critical" ? "danger" : "warning"}
      icon={<HardDrive />}
      data-full-disk={disk.level}
    >
      <h2 className="font-medium">{title}</h2>
      <p className="mt-0.5 text-pretty text-ink-2">{text}</p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {main ? (
          <Link
            to="/bots/$botId"
            params={{ botId: main.id }}
            search={{ text: draft }}
            data-action="ask-disk"
            className={buttonVariants({ size: "sm", variant: "primary" })}
          >
            {t("shell.forYou.disk.ask", { name: main.bot.name })}
          </Link>
        ) : null}
        <RemoveItem size="sm" standing={fullDiskStanding(disk)} />
      </div>
    </Notice>
  );
}

export function FullDiskTitle({ disk }: { disk: FullDisk }) {
  return useFullDiskWords()(disk).title;
}
