import { timeHeader, type ReadRow } from "@helpovi/core";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { FillPage } from "@helpovi/ui-native/components/fill-page";
import { Icon } from "@helpovi/ui-native/components/icon";
import { EmptyState, ListSkeleton, LoadError } from "@helpovi/ui-native/components/states";
import { RawText, Text } from "@helpovi/ui-native/components/text";
import { FlashList, type FlashListRef } from "@shopify/flash-list";
import type { LucideIcon } from "lucide-react-native";
import { type ReactNode, useRef } from "react";
import { View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { LatestButton } from "@/components/chat/latest-button";
import { useFollowEnd } from "@/components/chat/use-follow-end";
import { back as goBack } from "@/lib/go";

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
  icon,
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
  back: `/${string}`;
  icon: LucideIcon;
  title: string;
  subtitle: string | null;
  label: string;
  query: Pages;
  /** Why there is nothing to read any more, even with messages still in memory. */
  over: { id: string; title: string; body?: string | undefined } | null;
  failed: string;
  /** Whose face stands beside `failed`. */
  botId?: string;
  ready: boolean;
  rows: readonly ReadRow<M>[];
  message: (message: M, opens: boolean) => ReactNode;
  foot: ReactNode;
}) {
  const { t, i18n } = useTranslation();
  const list = useRef<FlashListRef<ReadRow<M>>>(null);
  const box = useRef<View>(null);
  const { atEnd, toEnd, scroll, frame } = useFollowEnd(list, box);
  const shown = ready && !over;
  const now = Date.now();
  const days = { today: t("chat.today"), yesterday: t("chat.yesterday") };

  return (
    <FillPage title={title} onBack={() => goBack(back)}>
      {shown && subtitle ? (
        <View className="flex-row items-center gap-2 px-4">
          <Icon icon={icon} size={16} tone="ink-2" />
          <Text size="footnote" tone="ink-2" className="flex-1">
            {subtitle}
          </Text>
        </View>
      ) : null}
      {!shown || query.isPending ? (
        <View className="px-4">
          {over ? (
            <View testID={over.id}>
              <EmptyState title={over.title} body={over.body} />
            </View>
          ) : query.isPending ? (
            <ListSkeleton rows={4} />
          ) : (
            <LoadError
              art={botId ? <BotFace botId={botId} size={48} state="offline" /> : undefined}
              message={failed}
              onRetry={() => void query.refetch()}
            />
          )}
        </View>
      ) : (
        <>
          <View {...frame} className="flex-1">
            <FlashList
              ref={list}
              testID="conversation"
              accessibilityLabel={label}
              data={rows}
              keyExtractor={(row) => row.id}
              getItemType={(row) => row.kind}
              maintainVisibleContentPosition={{ startRenderingFromBottom: true }}
              contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 12 }}
              {...scroll}
              ListHeaderComponent={
                query.hasNextPage ? (
                  <View className="items-center pb-4">
                    <Button
                      testID="earlier-messages"
                      onPress={() => void query.fetchNextPage()}
                      busy={query.isFetchingNextPage}
                    >
                      {t(query.isFetchingNextPage ? "chat.loadingEarlier" : "chat.earlier")}
                    </Button>
                  </View>
                ) : null
              }
              renderItem={({ item: row }) => {
                if (row.kind === "message") return <>{message(row.message, row.opens)}</>;
                const { day, time } = timeHeader(row.at, now, i18n.language, days);
                return (
                  <Text size="caption" tone="ink-2" className="py-3 text-center">
                    <RawText className="font-strong">{day}</RawText> {time}
                  </Text>
                );
              }}
            />
          </View>
          <View className="px-4 pb-2">
            {atEnd ? null : <LatestButton onClick={() => toEnd(true)} />}
            <View
              testID="conversation-where"
              className="gap-3 rounded-3xl bg-elevated px-4 py-3 shadow-card"
            >
              {foot}
            </View>
          </View>
        </>
      )}
    </FillPage>
  );
}
