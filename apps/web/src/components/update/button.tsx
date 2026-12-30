import { useTranslation } from "@helpovi/i18n";
import { iconButtonVariants } from "@helpovi/ui/components/button";
import { cn } from "@helpovi/ui/lib/utils";
import { ArrowDownToLine } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { railItem, useRailPlace } from "@/components/shell/rail-item";
import { useDesktopUpdate } from "@/lib/desktop";

import { updateOffer, UpdateSheet } from "./sheet";

/**
 * The desktop app's update, while one waits: a download button in the status blue that opens the
 * update sheet, a row on the page rail over the spend ring from 900 px (named while the rail is
 * open, its icon and tooltip while it is folded) and a round button in the phone home's bar in a
 * narrower window. Nothing in a browser, nor while nothing waits.
 */
export function UpdateButton({ size }: { size: "rail" | "lg" }) {
  const { t } = useTranslation();
  const status = useDesktopUpdate();
  const offer = updateOffer(status);
  const [sheet, setSheet] = useState(false);
  const place = useRailPlace();
  const button = useRef<HTMLButtonElement>(null);
  const installing = status?.installing === true;
  useEffect(() => {
    // Started from the app's menu, it says so here; the page that was pressed already shows it.
    if (!installing || document.querySelector("dialog[open]")) return;
    // The rail and the home bar each have the button; only the one in sight opens the sheet.
    if (button.current?.checkVisibility()) setSheet(true);
  }, [installing]);
  if (!offer) return null;
  const label = t("desktop.updates.button", { version: offer.to });
  const named = size === "rail" && place === "frame";
  return (
    <>
      <button
        ref={button}
        type="button"
        data-update-open=""
        aria-haspopup="dialog"
        aria-label={label}
        title={named ? undefined : label}
        onClick={() => setSheet(true)}
        className={
          size === "rail" ? railItem(place) : iconButtonVariants({ variant: "raised", size: "lg" })
        }
      >
        <ArrowDownToLine
          strokeWidth={size === "rail" ? 1.8 : 1.85}
          aria-hidden
          className={cn(size === "rail" ? "size-4.5" : "size-5", "flex-none text-info")}
        />
        {named ? <span className="truncate">{label}</span> : null}
      </button>
      <UpdateSheet offer={offer} installing={installing} open={sheet} onOpenChange={setSheet} />
    </>
  );
}
