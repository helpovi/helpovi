import { MAX_ATTACHMENTS, readableLine, type TakenFile, type TakenMessage } from "@novogent/core";
import { useTakeMessages } from "@novogent/core/queries";
import { joinList, useTranslation } from "@novogent/i18n";
import { hueForBot } from "@novogent/tokens";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Icon } from "@novogent/ui-native/components/icon";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { CircleAlert, X } from "lucide-react-native";
import { useRef, useState } from "react";
import { ActivityIndicator, View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { useShell } from "@/components/shell/shell-context";
import { go } from "@/lib/go";

const NOTE_MAX = 4000;
const LABEL = "pb-2";

/**
 * Sends a copy of the chosen messages to other Bots, each into a new topic of its own: what goes,
 * the files along with it, who gets it, and a word of the person's own.
 */
export function TakeSheet({
  messages,
  except,
  from,
  address,
  read,
  onClose,
}: {
  messages: readonly TakenMessage[];
  /** The Bot the messages come from, which needs no copy. */
  except: string | null;
  /** The line that says where the copy comes from, and the address after it. */
  from: string;
  address: string;
  read: (file: TakenFile) => Promise<File>;
  /** `done` once every chosen Bot has its copy. */
  onClose: (done: boolean) => void;
}) {
  const { t, i18n } = useTranslation();
  const { roster } = useShell();
  const [open, setOpen] = useState(true);
  // A page opened before the sheet has left would stand behind it.
  const next = useRef<(() => void) | null>(null);
  const rows = roster.rows.filter((row) => row.can.message && row.id !== except);
  const take = useTakeMessages({ messages, from, address, read });
  const others = [...new Set(messages.filter(({ other }) => other).map(({ who }) => who))];
  const left = messages.length - take.fits;
  const reached = rows.filter((row) => take.sent.has(row.id));
  const close = () => setOpen(false);
  return (
    <Sheet
      open={open}
      onClose={close}
      onGone={() => {
        onClose(take.done);
        next.current?.();
      }}
      title={t("chat.take.title")}
      footer={
        take.done ? (
          <Button variant="primary" size="lg" testID="take-done" onPress={close}>
            {t("chat.take.done")}
          </Button>
        ) : (
          <Button
            variant="primary"
            size="lg"
            testID="take-submit"
            disabled={take.picked.size === 0 || take.fits === 0}
            busy={take.busy}
            onPress={take.send}
          >
            {t(take.busy ? "chat.take.sending" : "chat.take.submit")}
          </Button>
        )
      }
    >
      <View className="gap-5 px-5">
        {reached.length > 0 ? (
          <View accessibilityLiveRegion="polite" className="rounded-xl bg-fill-1 py-1">
            {reached.map((row) => {
              const to = take.sent.get(row.id);
              return (
                <View
                  key={row.id}
                  testID={`taken-${to?.state}`}
                  className="min-h-13 flex-row items-center gap-3 px-3.5 py-1.5"
                >
                  {to?.state === "sending" ? (
                    <ActivityIndicator size="small" />
                  ) : to?.state === "failed" ? (
                    <Icon icon={CircleAlert} size={20} tone="danger" />
                  ) : (
                    <BotFace botId={row.id} hue={hueForBot(row.bot)} size={28} state="done" />
                  )}
                  <Text size="subhead" className="min-w-0 flex-1">
                    {to?.state === "sending"
                      ? t("chat.take.sending")
                      : t(to?.state === "failed" ? "chat.take.failed" : "chat.take.sent", {
                          name: row.bot.name,
                        })}
                  </Text>
                  {to?.state === "done" ? (
                    <Button
                      size="sm"
                      testID="take-open"
                      onPress={() => {
                        next.current = () =>
                          go(`/bots/${row.id}?topic=${encodeURIComponent(to.topic)}`);
                        close();
                      }}
                    >
                      {t("chat.take.open")}
                    </Button>
                  ) : null}
                </View>
              );
            })}
          </View>
        ) : null}
        {take.done ? null : (
          <>
            <View>
              <Text size="subhead" strong accessibilityRole="header" className={LABEL}>
                {t("chat.take.what")}
              </Text>
              <View className="rounded-xl bg-fill-1 py-1.5">
                {messages.map((message, index) => {
                  const stays = index >= take.fits;
                  return (
                    <View key={message.id} accessible className="gap-0.5 px-3.5 py-1.5">
                      <Text size="caption" tone={stays ? "ink-3" : "ink-2"}>
                        {[message.who, stays ? t("chat.take.staysBehind") : null]
                          .filter(Boolean)
                          .join(" · ")}
                      </Text>
                      <Text size="footnote" tone={stays ? "ink-3" : "ink"} numberOfLines={1}>
                        {readableLine(message.text) ||
                          joinList(
                            message.files.map((file) => file.name),
                            i18n.language,
                          )}
                      </Text>
                    </View>
                  );
                })}
              </View>
              {others.length > 0 ? (
                <Text size="footnote" tone="ink-2" className="pt-2">
                  {t("chat.take.others", { names: joinList(others, i18n.language) })}
                </Text>
              ) : null}
            </View>
            {left > 0 ? (
              <Notice tone="warning" icon={CircleAlert}>
                {t("chat.take.noFit", { count: left })}
              </Notice>
            ) : null}
            {take.files.length > 0 ? (
              <View accessibilityLabel={t("chat.take.files")} className="gap-2">
                <View className="flex-row flex-wrap gap-2">
                  {take.files.map((file) => (
                    <View
                      key={file.key}
                      className="max-w-full flex-row items-center rounded-full bg-fill-1 ps-3.5"
                    >
                      <Text size="footnote" numberOfLines={1} className="shrink">
                        {file.name}
                      </Text>
                      <IconButton
                        icon={X}
                        label={t("chat.take.leaveOut", { name: file.name })}
                        disabled={take.busy}
                        onPress={() => take.leaveOut(file.key)}
                      />
                    </View>
                  ))}
                </View>
                {take.filesLeft > 0 ? (
                  <Text size="footnote" tone="ink-2">
                    {t("chat.take.filesLeft", { count: take.filesLeft, max: MAX_ATTACHMENTS })}
                  </Text>
                ) : null}
              </View>
            ) : null}
            {take.problem ? (
              <View accessibilityLiveRegion="polite">
                <Notice tone="danger" icon={CircleAlert}>
                  {take.problem}
                </Notice>
              </View>
            ) : null}
            {rows.length === 0 ? (
              <Notice tone="warning" icon={CircleAlert}>
                {t("chat.take.noBot")}
              </Notice>
            ) : (
              <View>
                <Text size="subhead" strong accessibilityRole="header" className={LABEL}>
                  {t("chat.take.who")}
                </Text>
                <View className="flex-row flex-wrap gap-2">
                  {rows.map((row) => {
                    const on = take.picked.has(row.id);
                    return (
                      <Pressable
                        key={row.id}
                        testID={`take-who-${row.id}`}
                        accessibilityRole="checkbox"
                        accessibilityState={{ checked: on }}
                        accessibilityLabel={row.bot.name}
                        // One that has it already gets no second copy.
                        disabled={take.busy || take.sent.get(row.id)?.state === "done"}
                        onPress={() => take.pick(row.id)}
                        className={`min-h-11 max-w-full flex-row items-center gap-2 rounded-full py-1.5 ps-1.5 pe-3.5 ${
                          on ? "bg-accent" : "bg-fill-1"
                        }`}
                      >
                        <BotFace
                          botId={row.id}
                          hue={hueForBot(row.bot)}
                          size={32}
                          state={row.face}
                        />
                        <Text
                          size="subhead"
                          strong
                          tone={on ? "accent-ink" : "ink"}
                          numberOfLines={1}
                          className="shrink"
                        >
                          {row.bot.name}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            )}
            <Field
              testID="take-note"
              label={t("chat.take.note")}
              placeholder={t("chat.take.noteHint")}
              multiline
              maxLength={NOTE_MAX}
              value={take.note}
              onChangeText={take.setNote}
            />
            <Text size="footnote" tone="ink-2">
              {t("chat.take.onlyYou")}
            </Text>
          </>
        )}
      </View>
    </Sheet>
  );
}
