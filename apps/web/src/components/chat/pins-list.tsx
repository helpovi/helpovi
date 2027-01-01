import type { ChatPin } from "@helpovi/api/schemas/pins";
import { dateFormat } from "@helpovi/core";
import { useTranslation } from "@helpovi/i18n";
import { Button, IconButton } from "@helpovi/ui/components/button";
import { cn } from "@helpovi/ui/lib/utils";
import { Pin, PinOff } from "lucide-react";

import { EmptyState, LoadError } from "@/components/states";

interface PinsProps {
  name: string;
  pins: ChatPin[];
  failed: boolean;
  onRetry: () => void;
  onShow: (rowId: number) => void;
  onUnpin: (pin: ChatPin) => void;
}

/** The messages pinned in a Bot's chat, newest pin first, each with a way back to it in the chat. */
export function PinsList({
  name,
  pins,
  failed,
  onRetry,
  onShow,
  onUnpin,
  className,
}: PinsProps & { className?: string }) {
  const { t, i18n } = useTranslation();
  const day = dateFormat(i18n.language, { dateStyle: "medium" });
  return failed ? (
    <div className={cn("pb-6", className)}>
      <LoadError message={t("chat.pins.loadFailed")} onRetry={onRetry} />
    </div>
  ) : pins.length === 0 ? (
    <div className={className}>
      <EmptyState
        quiet
        art={<Pin aria-hidden className="size-6 text-accent" />}
        title={t("chat.pins.empty")}
      >
        {t("chat.pins.emptyHint")}
      </EmptyState>
    </div>
  ) : (
    <ul data-pins className={cn("flex flex-col divide-y divide-line pb-4", className)}>
      {pins.map((pin) => {
        const date = day.format(pin.pinnedAt);
        return (
          <li key={pin.rowId} data-pin={pin.rowId} className="py-3">
            <p className="text-caption font-medium text-ink-2">
              {pin.role === "user"
                ? t("chat.pins.toBot", { name })
                : t("chat.pins.fromBot", { name })}
            </p>
            <p className="mt-1 line-clamp-4 text-subhead break-words whitespace-pre-wrap select-text">
              {pin.text}
            </p>
            <div className="mt-1 flex flex-wrap items-center justify-between gap-x-2">
              <span className="text-caption text-ink-2">
                {pin.pinnedBy
                  ? t("chat.pins.pinnedBy", { person: pin.pinnedBy, date })
                  : t("chat.pins.pinnedOn", { date })}
              </span>
              <span className="-me-1 flex items-center gap-1">
                <Button variant="accent" size="sm" name="show" onClick={() => onShow(pin.rowId)}>
                  {t("chat.pins.show")}
                </Button>
                <IconButton
                  size="sm"
                  name="unpin"
                  onClick={() => onUnpin(pin)}
                  label={t("chat.pins.unpin")}
                >
                  <PinOff aria-hidden />
                </IconButton>
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
