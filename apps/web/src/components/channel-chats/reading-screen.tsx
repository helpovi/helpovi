import { timeHeader, type ReadRow } from "@helpovi/core";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui/components/button";
import type { LinkProps } from "@tanstack/react-router";
import { useRef, type ReactNode } from "react";

import { BackButton } from "@/components/back-button";
import { LatestButton } from "@/components/chat/latest-button";
import { useFollowEnd } from "@/components/chat/use-follow-end";
import { EmptyState, ListSkeleton, LoadError } from "@/components/states";

interface Message {
  id: string;
  at: number | null;
  from: string;
  name: string | null;
}

/** The older pages of a conversation, as its infinite query reads them. */
interface Pages {
  isPending: boolean;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  fetchNextPage: () => unknown;
  refetch: () => unknown;
}

/**
 * A conversation drawn as a chat and only to read: its name, its messages from the latest up, and
 * `foot` in place of a message box.
 */
export function ReadingScreen<M extends Message>({
  back,
  mark,
  title,
  subtitle,
  label,
  query,
  over,
  failed,
  botId,
  ready,
  rows,
  message,
  foot,
}: {
  back: LinkProps;
  /** The picture before the name. */
  mark: ReactNode;
  title: string;
  subtitle: string | null;
  label: string;
  query: Pages;
  /** Why there is nothing to read any more, even with messages still in memory. */
  over: { id: string; title?: string | undefined; body: string } | null;
  failed: string;
  /** Whose face stands beside `failed`. */
  botId?: string;
  ready: boolean;
  rows: readonly ReadRow<M>[];
  message: (message: M, opens: boolean) => ReactNode;
  foot: ReactNode;
}) {
  const { t, i18n } = useTranslation();
  const scroller = useRef<HTMLDivElement>(null);
  const follow = useFollowEnd(scroller);
  const shown = ready && !over;
  const now = Date.now();
  const days = { today: t("chat.today"), yesterday: t("chat.yesterday") };

  return (
    <div className="relative flex h-pane flex-col bg-bg">
      <header
        data-scrolled={follow.scrolled || undefined}
        className="island-top:title-bar relative z-10 shrink-0 scroll-edge"
      >
        <div className="mx-auto flex h-14 max-w-184 items-center gap-2 px-2 min-[900px]:h-(--ng-bar-h) min-[900px]:max-w-none sm:px-4">
          <BackButton fallback={back} />
          {shown ? (
            <span
              aria-hidden
              className="grid size-8.5 shrink-0 place-items-center rounded-full bg-fill-1 text-ink"
            >
              {mark}
            </span>
          ) : null}
          <div className="min-w-0">
            <h1 className="truncate text-subhead font-semibold">{title}</h1>
            {shown && subtitle ? (
              <p className="truncate text-caption text-ink-2">{subtitle}</p>
            ) : null}
          </div>
        </div>
      </header>

      <div
        ref={scroller}
        id="conversation"
        role="log"
        aria-label={label}
        tabIndex={0}
        onScroll={follow.onScroll}
        className="relative flex-1 overflow-y-auto overscroll-contain focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus-ring"
      >
        <div className="mx-auto max-w-(--ng-chat-w) px-4 pt-6 pb-10 sm:px-6">
          {over ? (
            <EmptyState id={over.id} title={over.title}>
              {over.body}
            </EmptyState>
          ) : query.isPending ? (
            <ListSkeleton rows={4} />
          ) : !shown ? (
            <LoadError
              {...(botId ? { botId } : {})}
              message={failed}
              onRetry={() => void query.refetch()}
            />
          ) : (
            <div className="flex flex-col gap-2">
              {query.hasNextPage ? (
                <Button
                  onClick={() => void query.fetchNextPage()}
                  busy={query.isFetchingNextPage}
                  className="mx-auto mb-4"
                >
                  {t(query.isFetchingNextPage ? "chat.loadingEarlier" : "chat.earlier")}
                </Button>
              ) : null}
              {rows.map((row) => {
                if (row.kind === "message") return message(row.message, row.opens);
                const { day, time } = timeHeader(row.at, now, i18n.language, days);
                return (
                  <p key={row.id} className="py-3 text-center text-caption text-ink-2">
                    <span className="font-semibold">{day}</span> {time}
                  </p>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {shown ? (
        <div className="relative shrink-0 px-4 pb-[max(env(safe-area-inset-bottom),1.5rem)]">
          <div className="relative mx-auto max-w-(--ng-chat-w)">
            {follow.atEnd ? null : <LatestButton onClick={() => follow.toEnd(true)} />}
            <div
              id="conversation-where"
              className="card flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3"
            >
              {foot}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
