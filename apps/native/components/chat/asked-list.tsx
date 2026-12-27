import type { AskedMessage } from "@novogent/api/schemas/chat-finds";
import { dayKey, messageClock, readableLine } from "@novogent/core";
import { useAskedMessages, useTimeHeader } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Icon } from "@novogent/ui-native/components/icon";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Segmented } from "@novogent/ui-native/components/segmented";
import { EmptyState, ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { ChevronDown, ChevronUp, MessageSquareText } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { DateField } from "@/components/date-field";

import type { ShowMessage } from "./finds-list";

/**
 * The person's own messages in this chat under the days they wrote them, newest first: a table of
 * contents of a chat that never ends. A press goes to the message, and the headings of a long reply
 * fold out under its question. A date goes back to that day without reading what came after it.
 */
export function AskedList({
  botId,
  topic,
  shared,
  version,
  onShow,
}: {
  botId: string;
  topic: string | null;
  /** Several people write here, so the list can hold everyone's messages. */
  shared: boolean;
  version: number;
  onShow: ShowMessage;
}) {
  const { t } = useTranslation();
  const header = useTimeHeader();
  const [whose, setWhose] = useState<"mine" | "everyone">("mine");
  const [day, setDay] = useState<string | null>(null);
  const everyone = shared && whose === "everyone";
  const { query, days } = useAskedMessages({ botId, topic, everyone, day, version });
  return (
    <View testID="asked" className="gap-3 px-3 pt-1">
      <View className="flex-row flex-wrap items-center gap-2 px-2.5">
        <Text size="footnote" tone="ink-2">
          {t("chat.asked.from")}
        </Text>
        <DateField
          testID="asked-day"
          value={day ?? dayKey(Date.now())}
          label={t("chat.asked.from")}
          onChange={(next) => setDay(next === dayKey(Date.now()) ? null : next)}
        />
        {day ? (
          <Button size="sm" variant="quiet" onPress={() => setDay(null)}>
            {t("chat.asked.latest")}
          </Button>
        ) : null}
      </View>
      {shared ? (
        <Segmented
          legend={t("chat.asked.whose")}
          value={whose}
          onChange={setWhose}
          options={[
            { value: "mine", label: t("chat.asked.mine") },
            { value: "everyone", label: t("chat.asked.everyone") },
          ]}
        />
      ) : null}
      {query.isError ? (
        <LoadError message={t("chat.asked.failed")} onRetry={() => void query.refetch()} />
      ) : query.isPending || (days.length === 0 && query.hasNextPage) ? (
        <ListSkeleton rows={5} />
      ) : days.length === 0 ? (
        <EmptyState
          art={<Icon icon={MessageSquareText} size={24} />}
          title={t("chat.asked.empty")}
          body={t("chat.asked.emptyHint")}
        />
      ) : (
        <>
          {days.map(({ key, at, messages }) => (
            <View key={key}>
              {at === null ? null : (
                <Text
                  size="caption"
                  strong
                  tone="ink-2"
                  accessibilityRole="header"
                  className="px-2.5 pb-1"
                >
                  {header(at, Date.now()).day}
                </Text>
              )}
              {messages.map((message, index) => (
                <AskedRow
                  key={`${message.rowId}-${index}`}
                  message={message}
                  named={everyone}
                  onShow={onShow}
                />
              ))}
            </View>
          ))}
          {query.hasNextPage ? (
            <View className="items-center">
              <Button
                testID="asked-earlier"
                busy={query.isFetchingNextPage}
                onPress={() => void query.fetchNextPage()}
              >
                {t("chat.earlier")}
              </Button>
            </View>
          ) : null}
        </>
      )}
    </View>
  );
}

function AskedRow({
  message: { rowId, text, at, author, file, headings },
  named,
  onShow,
}: {
  message: AskedMessage;
  named: boolean;
  onShow: ShowMessage;
}) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const words = readableLine(text.split("\n").find((line) => line.trim()) ?? "") || text || file;
  const by = named ? author : null;
  const clock = at === null ? null : messageClock(at * 1000, i18n.language);
  // One heading is the reply's title, which leads nowhere the question does not.
  const parts = headings.length > 1 ? headings : [];
  return (
    <View>
      <View className="flex-row items-center gap-1">
        <Pressable
          testID="asked-row"
          accessibilityLabel={[words, by, clock].filter(Boolean).join(", ")}
          onPress={() => onShow(rowId)}
          className="min-h-11 min-w-0 flex-1 flex-row items-center gap-3 rounded-xl px-2.5 py-1.5"
        >
          <View className="min-w-0 flex-1">
            <Text size="subhead" numberOfLines={2}>
              {words}
            </Text>
            {by ? (
              <Text size="caption" tone="ink-2" numberOfLines={1}>
                {by}
              </Text>
            ) : null}
          </View>
          {clock ? (
            <Text size="caption" tone="ink-2" className="tabular-nums">
              {clock}
            </Text>
          ) : null}
        </Pressable>
        {parts.length ? (
          <IconButton
            testID="asked-headings"
            icon={open ? ChevronUp : ChevronDown}
            label={t(open ? "chat.asked.hideHeadings" : "chat.asked.headings")}
            onPress={() => setOpen((was) => !was)}
          />
        ) : null}
      </View>
      {open && parts.length ? (
        <View className="ms-4 border-s border-line ps-1.5">
          {parts.map((heading, index) => {
            const title = readableLine(heading.text) || heading.text;
            return (
              <Pressable
                key={index}
                accessibilityLabel={title}
                onPress={() => onShow(heading.rowId, title)}
                className="min-h-11 justify-center rounded-xl px-2.5 py-1.5"
              >
                <Text size="footnote" tone="ink-2" numberOfLines={2}>
                  {title}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}
