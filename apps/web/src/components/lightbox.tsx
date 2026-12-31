import { useTranslation } from "@helpovi/i18n";
import { IconButton, iconButtonVariants } from "@helpovi/ui/components/button";
import { Spinner } from "@helpovi/ui/components/spinner";
import { cn } from "@helpovi/ui/lib/utils";
import { ArrowDownToLine, ChevronLeft, ChevronRight, Printer, X } from "lucide-react";
import { useId, useLayoutEffect, useRef, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";

import { useBackdropPress } from "@/lib/backdrop-press";
import { useTitleBar } from "@/lib/title-bar";
import type { PictureSteps } from "@/lib/picture-steps";
import { useModalWhileMounted } from "@/lib/use-modal";

/** A download beside the lightbox's close button, for its `actions`. */
export function LightboxDownload({
  name,
  busy,
  onDownload,
}: {
  name: string;
  busy: boolean;
  onDownload: () => void;
}) {
  const { t } = useTranslation();
  return (
    <button
      type="button"
      data-lightbox-download
      disabled={busy}
      aria-busy={busy || undefined}
      onClick={onDownload}
      aria-label={t("chat.replyFile.downloadNamed", { name })}
      title={t("chat.replyFile.download")}
      className={iconButtonVariants()}
    >
      {busy ? <Spinner /> : <ArrowDownToLine aria-hidden strokeWidth={1.85} />}
    </button>
  );
}

/** Prints the page in the lightbox or saves it as a PDF, for its `actions`. */
export function LightboxPrint({ onPrint }: { onPrint: () => void }) {
  const { t } = useTranslation();
  return (
    <IconButton data-lightbox-print onClick={onPrint} label={t("common.print")}>
      <Printer aria-hidden strokeWidth={1.85} />
    </IconButton>
  );
}

interface LightboxProps {
  open: boolean;
  onClose: () => void;
  /** What is shown, usually the file's name. */
  title: string;
  /** Controls before the close button. */
  actions?: ReactNode;
  children: ReactNode;
  /** The stage that holds the content. */
  className?: string;
  /** The pictures before and after this one, which the arrow keys and two buttons go to. */
  steps?: PictureSteps | null;
}

/** Which way an arrow key goes in the reading direction; 0 for a key that is the content's own. */
function stepOf(event: KeyboardEvent<HTMLDialogElement>): -1 | 0 | 1 {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
    return 0;
  const { target, currentTarget } = event;
  // A comment on the picture is written and placed with the same keys.
  if (!(target instanceof HTMLElement) || target.closest("dialog") !== currentTarget) return 0;
  if (target.isContentEditable || target.closest("input, textarea")) return 0;
  const ahead = getComputedStyle(currentTarget).direction === "rtl" ? -1 : 1;
  if (event.key === "ArrowRight") return ahead;
  return event.key === "ArrowLeft" ? (ahead === 1 ? -1 : 1) : 0;
}

/**
 * A picture or a page over the whole app window, inside the app: a native modal `<dialog>`, so the
 * app behind is inert and Escape closes it. The close button and a press on the empty ground close
 * it too, and focus returns to what opened it. It never leaves the app's window, which in the
 * desktop app and an installed web app has no browser controls to come back with. It exists only
 * while open, at the end of the body, so a chat's live log does not announce it.
 */
export function Lightbox(props: LightboxProps) {
  return props.open ? createPortal(<Shown {...props} />, document.body) : null;
}

function Shown({ onClose, title, actions, children, className, steps }: LightboxProps) {
  const { t } = useTranslation();
  const ground = useBackdropPress<HTMLDivElement>(onClose);
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const { overlay } = useTitleBar();

  useModalWhileMounted(ref, steps?.thumbnail);
  const stepped = steps?.stepped ?? 0;
  // Focus stays on the way the person is going, or on the way back at the last picture.
  useLayoutEffect(() => {
    if (stepped === 0) return;
    const [ahead, behind] = stepped === 1 ? ["next", "previous"] : ["previous", "next"];
    const button = (way: string | undefined) =>
      ref.current?.querySelector<HTMLElement>(`[data-lightbox-${way}]:not(:disabled)`);
    (button(ahead) ?? button(behind))?.focus();
  }, [stepped]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      data-lightbox
      onClose={onClose}
      // React carries a key out of a portal to what rendered it: Escape here closes this lightbox
      // only, never the side panel's reader or a drawer it was opened from.
      onKeyDown={(event) => {
        if (event.key === "Escape") event.stopPropagation();
        const step = steps ? stepOf(event) : 0;
        if (step !== 0) steps?.go(step);
      }}
      className={cn(
        "m-0 flex h-dvh max-h-none w-full max-w-none flex-col overflow-hidden border-0 bg-bg p-0 text-ink outline-none backdrop:bg-scrim",
        // One picture takes the place of another; fading in would show the chat between them.
        stepped === 0 && "animate-fade",
      )}
    >
      {/* Under the window's buttons in the desktop app, the top row is the title bar while open. */}
      <div
        className={cn(
          "flex min-h-14 flex-none items-center gap-1 ps-[max(1rem,var(--ng-titlebar-start),env(safe-area-inset-left))] pe-[max(0.5rem,var(--ng-titlebar-end),env(safe-area-inset-right))] pt-[env(safe-area-inset-top)]",
          overlay && "title-bar",
        )}
      >
        <h2 id={titleId} dir="auto" className="min-w-0 flex-1 truncate text-subhead font-semibold">
          {title}
        </h2>
        {steps ? (
          <>
            <span className="flex-none px-1 text-footnote text-ink-2 tabular-nums">
              {t("common.pictureOf", { at: steps.at, count: steps.count })}
            </span>
            <IconButton
              data-lightbox-previous
              disabled={steps.at === 1}
              onClick={() => steps.go(-1)}
              label={t("common.previousPicture")}
            >
              <ChevronLeft aria-hidden strokeWidth={2} />
            </IconButton>
            <IconButton
              data-lightbox-next
              disabled={steps.at === steps.count}
              onClick={() => steps.go(1)}
              label={t("common.nextPicture")}
            >
              <ChevronRight aria-hidden strokeWidth={2} />
            </IconButton>
          </>
        ) : null}
        {actions}
        <IconButton data-lightbox-close onClick={onClose} label={t("common.close")}>
          <X aria-hidden strokeWidth={2} />
        </IconButton>
      </div>
      {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- a press on the empty ground closes, as in any lightbox; Escape and the close button are the keyboard's way out */}
      <div
        {...ground}
        className={cn(
          "relative grid min-h-0 flex-1 place-items-center overflow-auto px-[max(1rem,env(safe-area-inset-left))] pb-[max(1rem,env(safe-area-inset-bottom))]",
          className,
        )}
      >
        {children}
      </div>
    </dialog>
  );
}
