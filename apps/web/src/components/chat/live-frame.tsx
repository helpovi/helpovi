import type { DrawnPage, PageFindings } from "@helpovi/api/schemas/pages";
import {
  blankPagePrompt,
  pageWidth,
  usePointing,
  type FrameSend,
  useShownPart,
} from "@helpovi/core";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui/components/button";
import { Maximize2 } from "lucide-react";
import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";

import { Lightbox, LightboxPrint } from "@/components/lightbox";
import { CornerPins, useFileMarks, type MarkableFile } from "@/components/marks/marking";
import { PointBar, PointButton } from "@/components/marks/pointing";
import { PageFrame, type PrintPage } from "@/components/page-frame";
import { useFrameTheme } from "@/lib/page-frame";
import { client } from "@/utils/orpc";

const MIN_HEIGHT = 64;
const MAX_HEIGHT = 1200;
const MAX_WIDTH = 960;
/** Room for the words that stand where a page drew nothing. */
const BLANK_HEIGHT = 128;

/**
 * A Bot's page drawn live in a reply: a card that follows the chat's theme and its content's
 * height, no wider than the page asks, with `window.helpovi.data`, under a caption with the way to
 * full screen. Without `onSend` (outside a Bot's chat) its prompts answer undelivered.
 */
export function LiveFramePage({
  marker,
  page,
  css,
  title,
  caption,
  data = null,
  start,
  onSend,
  drawn = null,
  mark = null,
  actions,
}: {
  /** What the page shows, named on the figure: a preview's file or a view's name. */
  marker: { "data-preview": string } | { "data-view": string };
  page: string;
  /** The page's Tailwind classes and icons, as the server compiled them. */
  css: string;
  /** The frame's accessible name. */
  title: string;
  caption: ReactNode;
  data?: unknown;
  start: number;
  onSend: FrameSend | null;
  /** The Bot whose reply this is and the page it drew, so the Bot hears of the page's faults. */
  drawn?: { botId: string; page: DrawnPage } | null;
  /** The page as a comment on a part of it names it; none for a page nobody points at. */
  mark?: MarkableFile | null;
  /** More to do with the page, beside its caption. */
  actions?: ReactNode;
}) {
  const { t } = useTranslation();
  const box = useRef<HTMLElement>(null);
  const theme = useFrameTheme(box);
  const [height, setHeight] = useState(start);
  const [full, setFull] = useState(false);
  const printer = useRef<PrintPage>(null);
  const pointing = usePointing();
  const marks = useFileMarks(mark);
  useShownPart(pointing, marks);
  const [blank, setBlank] = useState(false);
  const onHeight = useCallback((measured: number) => {
    setHeight(Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, measured)));
    // It drew something after all.
    setBlank(false);
  }, []);
  const onFindings = (findings: PageFindings) => {
    setBlank(findings.problems.some(({ kind }) => kind === "empty"));
    // The person loses nothing when a note to the Bot is lost.
    if (drawn && findings.problems.length > 0)
      client.pages.drawn({ ...drawn, findings }).catch(() => {});
  };
  // A view's page draws other people's replies, so what it reads there has no way out.
  const offline = "data-view" in marker;
  const shared = { page, css, title, data, onSend, offline, surface: "card" } as const;
  const width = useMemo(() => pageWidth(page), [page]);

  return (
    <figure
      ref={box}
      {...marker}
      data-preview-page={mark?.file.kind === "preview" ? mark.file.path : undefined}
      // A width of its own, since a reply's bubble shrinks to what it holds and a frame holds 300px.
      style={{ width: width ?? MAX_WIDTH }}
      className="m-0 flex max-w-full flex-col gap-1"
    >
      {theme ? (
        <div className="relative">
          <PageFrame
            {...shared}
            theme={theme}
            onHeight={onHeight}
            onFindings={onFindings}
            pointing={marks ? pointing : null}
            style={{ height: blank ? Math.max(height, BLANK_HEIGHT) : height }}
            className="block w-full rounded-3xl border-0 bg-transparent"
          />
          {blank ? <BlankPage title={title} onSend={onSend} /> : null}
          {marks ? <CornerPins marks={marks} list={marks.marks} /> : null}
        </div>
      ) : (
        <div style={{ height: start }} />
      )}
      <PointBar pointing={pointing} marks={marks} />
      <figcaption className="flex items-center justify-between gap-2 text-caption text-ink-2">
        <span className="min-w-0 truncate">{caption}</span>
        <span className="flex-1" />
        {actions}
        {marks && !blank ? <PointButton pointing={pointing} look="row" /> : null}
        {blank ? null : (
          <Button
            variant="quiet"
            size="sm"
            data-preview-full
            onClick={() => setFull(true)}
            icon={<Maximize2 aria-hidden />}
            className="gap-1 px-2 [&_svg]:size-3.5"
          >
            {t("common.fullScreen")}
          </Button>
        )}
      </figcaption>
      {theme ? (
        <Lightbox
          open={full}
          onClose={() => setFull(false)}
          title={title}
          actions={<LightboxPrint onPrint={() => printer.current?.()} />}
          className="place-items-stretch px-0 pb-0"
        >
          <PageFrame
            {...shared}
            theme={theme}
            printer={printer}
            style={width ? { maxWidth: width } : undefined}
            className="size-full justify-self-center border-0 bg-transparent"
          />
        </Lightbox>
      ) : null}
    </figure>
  );
}

/** Says that the page drew nothing, over its empty card, and has the Bot correct it. */
function BlankPage({ title, onSend }: { title: string; onSend: FrameSend | null }) {
  const { t } = useTranslation();
  const [asked, setAsked] = useState(false);
  const ask = () => {
    setAsked(true);
    onSend?.(blankPagePrompt(title)).catch(() => setAsked(false));
  };
  return (
    <div
      role="status"
      data-page-blank
      className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-line-strong bg-elevated p-4 text-center"
    >
      <span className="text-footnote text-ink-2">{t("chat.view.blank")}</span>
      {onSend ? (
        <Button variant="secondary" size="sm" disabled={asked} onClick={ask}>
          {t(asked ? "chat.view.fixAsked" : "chat.view.fix")}
        </Button>
      ) : null}
    </div>
  );
}

/** The card a live page will stand in while it is read. */
export function LiveFramePlaceholder({ label, height }: { label: string; height: number }) {
  return (
    <div
      role="status"
      aria-label={label}
      style={{ width: MAX_WIDTH, height }}
      className="max-w-full animate-pulse rounded-3xl bg-fill-1"
    />
  );
}
