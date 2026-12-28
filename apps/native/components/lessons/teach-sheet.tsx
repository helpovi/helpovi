import { LESSON_NOTE_MAX, type LessonGap } from "@helpovi/api/schemas/lessons";
import { MAX_ATTACHMENTS, type MarkMessage, mainRosterRow } from "@helpovi/core";
import { type TeachingChat, useTeach } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button, IconButton } from "@helpovi/ui-native/components/button";
import { Field } from "@helpovi/ui-native/components/field";
import { Icon } from "@helpovi/ui-native/components/icon";
import { Select } from "@helpovi/ui-native/components/select";
import { Sheet } from "@helpovi/ui-native/components/sheet";
import { Notice } from "@helpovi/ui-native/components/states";
import { Switch } from "@helpovi/ui-native/components/switch";
import { Text } from "@helpovi/ui-native/components/text";
import { FileText, Paperclip, TriangleAlert, X } from "lucide-react-native";
import { useRef, useState } from "react";
import { View } from "react-native";

import { useBotOptions } from "@/components/bot-options";
import { UploadApi } from "@/components/chat/upload-api";
import { FileSourcesMenu } from "@/components/files/picked-files";
import { useShell } from "@/components/shell/shell-context";
import { go } from "@/lib/go";
import { useFileSources } from "@/lib/upload";

/** A phone is no computer a Bot can work on, so its messages carry no mark of one. */
export const noMark: MarkMessage = () => Promise.resolve({});

/** Opens the chat a lesson went to. */
export const openChat = (botId: string, topic: string | null) =>
  go(topic ? `/bots/${botId}?topic=${encodeURIComponent(topic)}` : `/bots/${botId}`);

/**
 * Hands a Bot something to learn from. In a chat it goes into that chat; elsewhere into a new topic
 * of the Bot, which opens so the person can watch and stop it. Without `botId` the person picks the
 * Bot.
 */
export function TeachSheet({
  botId,
  chat,
  gap,
  open,
  onOpenChange,
}: {
  botId?: string;
  chat?: TeachingChat;
  /** What the Bot did not know, written into the note the person can still change. */
  gap?: LessonGap;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useTranslation();
  const { roster } = useShell();
  const bots = roster.rows.filter((row) => row.can.message);
  const options = useBotOptions(bots.map((row) => row.bot));
  const [picked, setPicked] = useState<string | null>(null);
  const started = useRef<[string, string | null] | null>(null);
  const wanted = botId ?? picked ?? mainRosterRow(bots)?.id;
  const bot = bots.find((row) => row.id === wanted) ?? (botId ? null : bots[0]) ?? null;
  return (
    <Sheet
      open={open}
      onClose={() => onOpenChange(false)}
      onGone={() => {
        const to = started.current;
        started.current = null;
        if (to) openChat(...to);
      }}
      title={t("lessons.title")}
    >
      <View className="gap-4.5 px-5 pb-2">
        {bot ? (
          <>
            <Text size="subhead" tone="ink-2">
              {t("lessons.intro", { name: bot.bot.name })}
            </Text>
            {botId ? null : (
              <Select
                testID="lesson-bot"
                label={t("lessons.bot")}
                value={bot.id}
                options={options}
                onChange={setPicked}
              />
            )}
            <UploadApi>
              <TeachForm
                key={gap?.id}
                botId={bot.id}
                chat={chat}
                gap={gap}
                onDone={(to, topic) => {
                  if (!chat) started.current = [to, topic];
                  onOpenChange(false);
                }}
              />
            </UploadApi>
          </>
        ) : (
          <Notice tone="warning" icon={TriangleAlert}>
            {t("lessons.noBot")}
          </Notice>
        )}
      </View>
    </Sheet>
  );
}

function TeachForm({
  botId,
  chat,
  gap,
  onDone,
}: {
  botId: string;
  chat: TeachingChat | undefined;
  gap: LessonGap | undefined;
  onDone: (botId: string, topic: string | null) => void;
}) {
  const { t } = useTranslation();
  const [adding, setAdding] = useState(false);
  const teach = useTeach({ botId, chat, gap, mark: noMark, open: onDone });
  const sources = useFileSources(teach.add);
  return (
    <View testID="teach-form" className="gap-4.5">
      {chat ? (
        <View className="min-h-11 flex-row items-center gap-3">
          <Text size="subhead" strong className="flex-1">
            {t("lessons.work")}
          </Text>
          <Switch
            testID="lesson-work"
            label={t("lessons.work")}
            checked={teach.work}
            onCheckedChange={teach.setWork}
          />
        </View>
      ) : null}
      <View className="gap-2">
        <Text size="subhead" strong>
          {t("lessons.files.label")}
        </Text>
        {teach.files.length > 0 ? (
          <View className="rounded-xl bg-fill-1">
            {teach.files.map(({ file, size }, at) => (
              <View
                key={`${file.name}-${at}`}
                testID={`lesson-file-${file.name}`}
                className="min-h-11 flex-row items-center gap-3 ps-3.5 pe-1"
              >
                <Icon icon={FileText} size={18} tone="ink-2" />
                <Text size="subhead" numberOfLines={2} className="flex-1">
                  {file.name}
                </Text>
                <Text size="footnote" tone="ink-2">
                  {size}
                </Text>
                <IconButton
                  icon={X}
                  variant="quiet"
                  label={t("lessons.files.remove", { name: file.name })}
                  disabled={teach.busy}
                  onPress={() => teach.remove(file)}
                />
              </View>
            ))}
          </View>
        ) : null}
        <View className="flex-row">
          <Button
            testID="lesson-add-files"
            icon={Paperclip}
            disabled={teach.busy}
            onPress={() => setAdding(true)}
          >
            {t("lessons.files.add")}
          </Button>
        </View>
        <Text size="footnote" tone="ink-2">
          {t("lessons.files.hint", { count: MAX_ATTACHMENTS })}
        </Text>
        <FileSourcesMenu open={adding} onClose={() => setAdding(false)} sources={sources} />
      </View>
      {teach.records ? (
        <View className="flex-row items-center gap-3">
          <View className="flex-1">
            <Text size="subhead" strong>
              {t("lessons.keepRecording")}
            </Text>
            <Text size="footnote" tone="ink-2">
              {t("lessons.keepRecordingNote")}
            </Text>
          </View>
          <Switch
            testID="lesson-keep-recording"
            label={`${t("lessons.keepRecording")}, ${t("lessons.keepRecordingNote")}`}
            checked={teach.keepRecording}
            onCheckedChange={teach.setKeepRecording}
          />
        </View>
      ) : null}
      <Field
        testID="lesson-url"
        label={t("lessons.link.label")}
        value={teach.url}
        onChangeText={teach.setUrl}
        placeholder={t("lessons.link.placeholder")}
        inputMode="url"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="off"
      />
      <Field
        testID="lesson-text"
        label={t("lessons.text.label")}
        value={teach.text}
        onChangeText={teach.setText}
        placeholder={t("lessons.text.placeholder")}
        multiline
      />
      <Field
        testID="lesson-note"
        label={t("lessons.note.label")}
        hint={t("lessons.note.optional")}
        value={teach.note}
        onChangeText={teach.setNote}
        placeholder={t("lessons.note.placeholder")}
        maxLength={LESSON_NOTE_MAX}
        autoComplete="off"
      />
      {teach.problem ? (
        <Notice tone="danger" icon={TriangleAlert}>
          {teach.problem}
        </Notice>
      ) : null}
      <Button testID="teach" variant="primary" size="lg" busy={teach.busy} onPress={teach.start}>
        {t("lessons.start")}
      </Button>
    </View>
  );
}
