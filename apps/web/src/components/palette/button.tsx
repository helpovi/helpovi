import { SHORTCUT_KEYS, keyHint } from "@helpovi/core";
import { useTranslation } from "@helpovi/i18n";
import { iconButtonVariants } from "@helpovi/ui/components/button";
import { Command, Search } from "lucide-react";

import { RAIL_ICON, railItem, railName, useRailPlace } from "@/components/shell/rail-item";

import { preloadPalette } from "./layer";
import { applePlatform, openPalette } from "./state";

/**
 * Opens search and commands: a field with its keys over the page rail's rows from 900 px (folded,
 * a round icon), and a magnifier at the end of a phone's tab page bar, where no key opens it. It
 * reaches every Bot, chat, routine, page and command.
 */
export function PaletteButton({ size }: { size: "lg" | "sm" | "rail" }) {
  const { t } = useTranslation();
  const keys = keyHint(SHORTCUT_KEYS.palette, applePlatform);
  const rail = size === "rail";
  const place = useRailPlace();
  const folded = rail && place === "folded";
  const Glyph = size === "sm" ? Command : Search;
  return (
    <button
      type="button"
      data-palette-open=""
      onClick={openPalette}
      onPointerEnter={preloadPalette}
      onFocus={preloadPalette}
      // On the rail its words name it: a label beside them would leave out the keys it also shows.
      aria-label={rail ? undefined : t("palette.open")}
      title={rail && !folded ? undefined : t("palette.openWithKeys", { keys })}
      className={
        rail
          ? railItem(
              place,
              folded
                ? "mb-2"
                : "mb-2.5 h-8.5 bg-elevated px-4 text-ink/60 shadow-card hover:bg-elevated-hover",
            )
          : iconButtonVariants({ variant: size === "lg" ? "raised" : "quiet", size })
      }
    >
      <Glyph
        strokeWidth={rail ? 1.8 : 1.85}
        aria-hidden
        className={rail ? RAIL_ICON : "size-5 flex-none"}
      />
      {rail ? (
        <>
          <span className={railName(place, "min-w-0 flex-1 truncate text-start")}>
            {t("palette.open")}
          </span>
          {folded ? null : (
            <kbd
              aria-hidden
              className="flex-none font-sans text-caption text-ink-3 compact:text-footnote pointer-coarse:hidden"
            >
              {keys}
            </kbd>
          )}
        </>
      ) : null}
    </button>
  );
}
