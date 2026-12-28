import type { Nameable } from "@helpovi/api/schemas/named-people";
import { personId } from "@helpovi/api/schemas/person";
import {
  activeMention,
  type GroupUpload,
  LONG_PASTE_CHARS,
  type MentionOption,
  mentionOptions,
  mentionRanges,
  mentionWord,
  namedMarks,
  peopleNamed,
  type PersonOption,
  personOptions,
  withChosen,
  EVERYONE,
  handOver,
} from "@helpovi/core";
import { type MemberView, useGroupFileCheck } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { IconButton } from "@helpovi/ui-native/components/button";
import { Icon } from "@helpovi/ui-native/components/icon";
import { Pressable } from "@helpovi/ui-native/components/pressable";
import { Menu } from "@helpovi/ui-native/components/select";
import { Text } from "@helpovi/ui-native/components/text";
import { ChevronUp, CornerDownRight, Paperclip, Users, X } from "lucide-react-native";
import {
  type ReactNode,
  type Ref,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { ScrollView, View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { SendDisc, StopButton } from "@/components/chat/composer-parts";
import { PickSendTime, useSendLaterItems } from "@/components/chat/send-later";
import { usePeoplePictures } from "@/components/chat/speaker";
import { FileSourcesMenu, PickedFiles, usePickedFiles } from "@/components/files/picked-files";
import { PersonMark } from "@/components/marks";
import { PreparingMarks } from "@/components/marks/preparing";
import { RichField, type RichFieldHandle } from "@/components/rich-field/rich-field";
import { MachineLabel, MachineStatus, type MachineText } from "@/components/roster/machines";
import { LocalFile } from "@/lib/local-file";
import { useFileSources } from "@/lib/upload";

/** The reserved word Hermes reads as the whole group, in every language. */

export interface RoomComposerHandle {
  focus: () => void;
  setText: (text: string) => void;
  /** Puts back the files of a message that was taken back. */
  addFiles: (files: readonly GroupUpload[]) => void;
}

/**
 * The group's composer: the text field, where a typed "@" lists the members over it (everyone first)
 * and then the people who read the group, and chosen names are tinted in that Bot's colour; the ways
 * to add files; and Send, naming whoever will answer, with the ways to send later beside it, or Stop
 * while the group works and the field is empty.
 */
export function RoomComposer({
  ref,
  members,
  people,
  onlyTold,
  telling,
  machines,
  draft,
  onDraft,
  quotes,
  working,
  sendTo,
  preparing = false,
  onSubmit,
  onStop,
}: {
  ref?: Ref<RoomComposerHandle>;
  members: readonly MemberView[];
  /** Whom a message can name beside the Bots. */
  people: readonly Nameable[];
  /** What a draft that names people and no Bot does, said before it goes. */
  onlyTold?: string;
  /** The Bot whose running turn the message joins, instead of going to the group. */
  telling: { name: string; onCancel: () => void } | null;
  machines: ReadonlyMap<string, MachineText>;
  draft: string;
  onDraft: (value: string) => void;
  /** The passages the message quotes, over the field; with any, an empty field can be sent. */
  quotes?: ReactNode;
  working: boolean;
  /** "Send to <names>" when the message asks some members; absent when it asks everyone. */
  sendTo?: string;
  /** The message is getting its comments ready to go; the box takes no input meanwhile. */
  preparing?: boolean;
  /** False or null when the message was not taken; its files then stay here. */
  onSubmit: (
    text: string,
    files: GroupUpload[],
    /** Keeps the message for this time instead (epoch ms). */
    at?: number,
  ) => boolean | Promise<boolean | null>;
  onStop: () => void;
}) {
  const { t } = useTranslation();
  const picked = usePickedFiles();
  const noFiles = members.some((member) => member.elsewhere);
  const check = useGroupFileCheck(noFiles);
  const field = useRef<RichFieldHandle>(null);
  const [caret, setCaret] = useState(0);
  const [closedAt, setClosedAt] = useState<number | null>(null);
  const [adding, setAdding] = useState(false);
  const [tall, setTall] = useState(false);
  const [waysOpen, setWaysOpen] = useState(false);
  const [pickingTime, setPickingTime] = useState(false);
  const pictures = usePeoplePictures(people.length > 0);

  const mention = activeMention(draft, caret);
  const options: (MentionOption<MemberView> | PersonOption)[] =
    mention && !telling
      ? [
          ...mentionOptions(mention.query, members),
          ...personOptions(mention.query, people, members),
        ]
      : [];
  const open = mention !== null && options.length > 0 && closedAt !== mention.start;
  const empty = draft.trim().length === 0 && picked.files.length === 0 && !quotes;

  const tints = useCallback(
    (text: string) =>
      [
        ...mentionRanges(text, members, people).map(({ start, end, member }) => ({
          start,
          end,
          ...(member ? { hue: member.hue } : {}),
        })),
        ...namedMarks(text, peopleNamed(text, people, members)).map(({ start, end }) => ({
          start,
          end,
        })),
      ].sort((a, b) => a.start - b.start),
    [members, people],
  );

  const place = (text: string, at: number) => {
    onDraft(text);
    requestAnimationFrame(() => {
      field.current?.focus(at);
      setCaret(at);
    });
  };

  const addFiles = (files: LocalFile[]) =>
    picked.add(
      check(
        files,
        picked.files.map(({ file }) => file),
      ),
    );
  const sources = useFileSources(addFiles);

  useImperativeHandle(ref, () => ({
    focus: () => field.current?.focus(),
    setText: (text) => place(text, text.length),
    addFiles: (files) =>
      addFiles(files.flatMap(({ file }) => (file instanceof LocalFile ? [file] : []))),
  }));

  const onChange = (text: string, at: number) => {
    const grown = text.length - draft.length;
    // A long paste goes as a file, as on the web; a phone tells of a paste only by its text.
    if (grown > LONG_PASTE_CHARS && !noFiles) {
      void sources.pasteText(text.slice(at - grown, at));
      onDraft(text.slice(0, at - grown) + text.slice(at));
      setCaret(at - grown);
      return;
    }
    onDraft(text);
    setCaret(at);
    setClosedAt(null);
  };

  const pick = (option: MentionOption<MemberView> | PersonOption) => {
    if (!mention) return;
    const next = withChosen(draft, { start: mention.start, caret }, option, members);
    place(next.text, next.caret);
  };

  const submit = (at?: number) => {
    if (empty || preparing) return;
    handOver(picked, (files) => onSubmit(draft, files, at));
  };
  const laterItems = useSendLaterItems({ onSend: submit, onPick: () => setPickingTime(true) });

  return (
    <View className="gap-2">
      {open ? (
        <ScrollView
          testID="mentions"
          accessibilityLabel={t("groups.picker.label")}
          keyboardShouldPersistTaps="always"
          style={{ maxHeight: 264, flexGrow: 0 }}
          className="rounded-3xl bg-elevated shadow-float"
          contentContainerStyle={{ padding: 6 }}
        >
          {options.map((option) => (
            <MentionRow
              key={
                option.kind === "everyone"
                  ? EVERYONE
                  : option.kind === "person"
                    ? personId(option.person.id)
                    : option.member.id
              }
              option={option}
              picture={
                option.kind === "person" ? (pictures.get(personId(option.person.id)) ?? null) : null
              }
              members={members}
              machine={option.kind === "member" ? machines.get(option.member.id) : undefined}
              onPress={() => pick(option)}
            />
          ))}
        </ScrollView>
      ) : null}
      {noFiles ? (
        <Text size="caption" tone="ink-2" className="px-4">
          {t("groups.files.elsewhere")}
        </Text>
      ) : null}
      {telling ? (
        <View testID="telling" className="flex-row items-center gap-2 ps-4">
          <Icon icon={CornerDownRight} size={14} tone="ink-2" />
          <Text
            size="caption"
            tone="ink-2"
            accessibilityLiveRegion="polite"
            className="min-w-0 flex-1"
          >
            {t("groups.turns.telling", { name: telling.name })}
          </Text>
          <IconButton icon={X} label={t("groups.turns.tellCancel")} onPress={telling.onCancel} />
        </View>
      ) : onlyTold ? (
        <Text
          testID="only-told"
          size="caption"
          tone="ink-2"
          accessibilityLiveRegion="polite"
          className="px-4"
        >
          {onlyTold}
        </Text>
      ) : null}
      <View>
        <PreparingMarks on={preparing} />
        <View
          pointerEvents={preparing ? "none" : "auto"}
          accessibilityState={{ busy: preparing }}
          className={`gap-2 bg-elevated p-2 shadow-float ${
            tall || picked.files.length > 0 || quotes ? "rounded-3xl" : "rounded-full"
          }`}
        >
          {quotes}
          <PickedFiles files={picked.files} onRemove={picked.remove} />
          <View className="flex-row items-end gap-2">
            <IconButton
              testID="group-files"
              icon={Paperclip}
              label={t("groups.files.add")}
              accessibilityHint={noFiles ? t("groups.files.elsewhere") : undefined}
              disabled={noFiles}
              onPress={() => setAdding(true)}
            />
            <View className="flex-1">
              <RichField
                ref={field}
                id="group-composer"
                label={t("groups.placeholder")}
                placeholder={t("groups.placeholder")}
                value={draft}
                onChange={onChange}
                onCaret={setCaret}
                tints={tints}
                onTall={setTall}
                onFocus={() => setClosedAt(null)}
                onBlur={() => setClosedAt(mention?.start ?? null)}
              />
            </View>
            {working && empty ? (
              <StopButton id="group-stop" layout="pill" label={t("groups.stop")} onStop={onStop} />
            ) : (
              <>
                {empty ? null : (
                  <IconButton
                    testID="group-send-menu"
                    icon={ChevronUp}
                    label={t("chat.composer.moreWays")}
                    onPress={() => setWaysOpen(true)}
                  />
                )}
                <SendDisc
                  id="group-send"
                  disabled={empty}
                  label={sendTo ?? t("groups.send")}
                  onPress={() => submit()}
                />
              </>
            )}
          </View>
        </View>
      </View>
      <FileSourcesMenu open={adding} onClose={() => setAdding(false)} sources={sources} />
      <Menu
        open={waysOpen}
        onClose={() => setWaysOpen(false)}
        title={t("chat.composer.moreWays")}
        actions={waysOpen ? laterItems() : []}
      />
      {pickingTime ? <PickSendTime onClose={() => setPickingTime(false)} onPick={submit} /> : null}
    </View>
  );
}

function MentionRow({
  option,
  picture,
  members,
  machine,
  onPress,
}: {
  option: MentionOption<MemberView> | PersonOption;
  /** A person's own picture. */
  picture: string | null;
  members: readonly MemberView[];
  machine: MachineText | undefined;
  onPress: () => void;
}) {
  const { t } = useTranslation();
  if (option.kind === "person")
    return (
      <Pressable
        testID={`mention-${personId(option.person.id)}`}
        accessibilityLabel={option.word}
        onPress={onPress}
        className="min-h-11 flex-row items-center gap-3 rounded-2xl px-3 py-1.5"
      >
        <PersonMark name={option.person.name} picture={picture} size={28} />
        <Text size="subhead" strong numberOfLines={1} className="flex-1">
          {option.word}
        </Text>
      </Pressable>
    );
  const everyone = option.kind === "everyone";
  const name = everyone ? t("groups.picker.everyone") : mentionWord(option.member, members);
  const hint = everyone ? t("groups.picker.everyoneHint") : machine?.label;
  return (
    <Pressable
      testID={`mention-${everyone ? EVERYONE : option.member.id}`}
      accessibilityLabel={[name, hint].filter(Boolean).join(", ")}
      onPress={onPress}
      className="min-h-11 flex-row items-center gap-3 rounded-2xl px-3 py-1.5"
    >
      {everyone ? (
        <View className="size-7 items-center justify-center rounded-full bg-fill-2">
          <Icon icon={Users} size={14} tone="ink-2" />
        </View>
      ) : (
        <BotFace botId={option.member.id} hue={option.member.hue} size={28} />
      )}
      <View className="flex-1">
        <Text size="subhead" strong numberOfLines={1}>
          {name}
        </Text>
        {everyone ? (
          <Text size="footnote" tone="ink-2" numberOfLines={1}>
            {hint}
          </Text>
        ) : (
          <>
            <MachineLabel machine={machine} />
            <MachineStatus machine={machine} />
          </>
        )}
      </View>
    </Pressable>
  );
}
