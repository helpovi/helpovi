import type { BusyInput } from "@helpovi/api/schemas/bots";
import type { Command } from "@helpovi/api/schemas/chat";
import type { SavedMessage } from "@helpovi/api/schemas/saved-messages";
import {
  LONG_PASTE_CHARS,
  type PaletteItem,
  paletteItems,
  paletteQuery,
  readableLine,
  savedQuery,
  searchSaved,
  type SentThing,
  type StagedFile,
  withSaved,
} from "@helpovi/core";
import { type SendWay, useSavedMessages } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { IconButton } from "@helpovi/ui-native/components/button";
import { Icon } from "@helpovi/ui-native/components/icon";
import { Pressable } from "@helpovi/ui-native/components/pressable";
import { Menu, type MenuAction } from "@helpovi/ui-native/components/select";
import { Text } from "@helpovi/ui-native/components/text";
import {
  ChevronUp,
  CornerUpRight,
  Layers,
  ListEnd,
  ListPlus,
  Paperclip,
  Pencil,
  Plus,
  SquareSlash,
  X,
} from "lucide-react-native";
import { type ReactNode, type Ref, useImperativeHandle, useRef, useState } from "react";
import { ScrollView, View } from "react-native";

import { FileSourcesMenu, PickedFiles } from "@/components/files/picked-files";
import { PreparingMarks } from "@/components/marks/preparing";
import { RichField, type RichFieldHandle } from "@/components/rich-field/rich-field";
import type { LocalFile } from "@/lib/local-file";
import type { useAttachments } from "@/lib/upload";

import { useAtList } from "./at-list";
import { isHere, ownCopy } from "./box-files";
import { SendDisc, shortName, StopButton } from "./composer-parts";
import { MONO } from "./markdown";
import { useSavedItems } from "./saved-items";
import { SavedSheet } from "./saved-sheet";
import { PickSendTime, useSendLaterItems } from "./send-later";

/** What "/" offers: the saved messages and the commands, each group under its own heading. */
type Offer = { saved: SavedMessage } | { command: PaletteItem };
/** How many saved messages "/" shows; the sheet has them all. */
const SAVED_SHOWN = 8;

/** The ways a message can go while a reply is written. */
const BUSY_WAYS = [
  { how: "redirect", icon: CornerUpRight },
  { how: "steer", icon: ListPlus },
  { how: "queue", icon: ListEnd },
] as const;

export type { SendWay };

export interface ComposerHandle {
  focus: () => void;
  /** Files that belong in the box: moved here with a message, or back from one that did not go. */
  addFiles: (files: LocalFile[]) => void;
  /** Puts text in the field (a draft brought back, a command's prefill, a starter). */
  setText: (text: string) => void;
  /** Takes the picked files out of the box, to go into another chat's. */
  takeFiles: () => LocalFile[];
}

export interface ComposerProps {
  ref?: Ref<ComposerHandle>;
  /** The Bot written to, whose chats offer the saved messages kept for it. */
  botId: string;
  /** The topic written in, null in the main chat. */
  topic?: string | null;
  /** Keeps what a pick of the "@" list names beside the words; without it there is no list. */
  onThing?: (thing: SentThing) => void;
  botName: string;
  /** The field's hint, when not the chat's "Message <name>". */
  placeholder?: string;
  /** A likely next message, shown faded while the box is empty; taking it only fills the box. */
  suggestion?: string | null;
  draft: string;
  onDraft: (value: string) => void;
  /** The passages the message quotes, over the field; with any, an empty field can be sent. */
  quotes?: ReactNode;
  busy: boolean;
  editing: boolean;
  /** The message is getting its comments ready to go; the box takes no input meanwhile. */
  preparing?: boolean;
  onStopEditing: () => void;
  /** The Bot's commands, offered as "/" is typed and from "+"; without them neither is. */
  commands?: Command[];
  /** The message's files on their way to the server. */
  attached: ReturnType<typeof useAttachments>;
  /** The Bot's choice for a message sent while it writes a reply: what Send does then. */
  busyInput?: BusyInput;
  /** Sends the field's text and files; `how` is a way the person picked while a reply is written. */
  onSubmit: (text: string, files: StagedFile[], how?: SendWay) => void;
  /** Keeps the message for a time; without it the box has no "Send later". */
  onSendLater?: (text: string, files: StagedFile[], at: number) => void;
  onStop: () => void;
  /** More items for the "+" menu (the Bot's connections, whether it asks first). */
  addItems?: readonly MenuAction[];
  /** A dot on "+": something in its menu waits (a connection's sign-in), or asking first is off. */
  addDot?: boolean;
  /** The microphone that turns speech into text. */
  accessory?: ReactNode;
}

/**
 * A chat's message box: a white pill over the thread with "+" (files, the commands, the saved
 * messages, the Bot's apps and whether it asks first), the field, the microphone while it is empty,
 * and Send. While the Bot works, Send does what the Bot's setting says, the chevron picks one of the
 * other ways, and an empty field offers Stop. A message with files waits for the reply to end. The
 * chevron also sends a request the Bot does in the background, and keeps a message for a time.
 */
export function Composer({
  ref,
  botId,
  topic = null,
  onThing,
  botName,
  placeholder,
  suggestion: suggested = null,
  draft,
  onDraft,
  quotes: quoted,
  busy,
  editing,
  preparing = false,
  onStopEditing,
  commands,
  attached,
  busyInput,
  onSubmit,
  onSendLater,
  onStop,
  addItems = [],
  addDot = false,
  accessory,
}: ComposerProps) {
  const { t } = useTranslation();
  const field = useRef<RichFieldHandle>(null);
  const [menu, setMenu] = useState<"add" | "files" | "ways" | "saved" | "time" | null>(null);
  const [tall, setTall] = useState(false);
  const { files, sources } = attached;

  const query = paletteQuery(draft);
  const saved = useSavedMessages(botId).here;
  const looked = editing ? null : savedQuery(draft);
  const savedOffers: Offer[] =
    looked === null
      ? []
      : searchSaved(saved, looked)
          .slice(0, SAVED_SHOWN)
          .map((message) => ({ saved: message }));
  const commandOffers: Offer[] =
    query === null || commands === undefined
      ? []
      : paletteItems(query, commands)
          .slice(0, 40)
          .map((command) => ({ command }));
  const savedGroup = { id: "saved", heading: t("chat.saved.title"), offers: savedOffers };
  const commandGroup = {
    id: "commands",
    heading: savedOffers.length > 0 ? t("chat.composer.commands") : null,
    offers: commandOffers,
  };
  // Once a name is typed a command comes first, as on the web.
  const groups = (looked ? [commandGroup, savedGroup] : [savedGroup, commandGroup]).filter(
    ({ offers }) => offers.length > 0,
  );
  const quotes = editing ? null : quoted;
  const empty = draft.trim().length === 0 && files.length === 0 && !quotes;
  const suggestion = empty && draft === "" && !busy && !editing ? suggested : null;
  const canChoose = busy && !empty && !editing && query === null;
  const canWait = onSendLater !== undefined && !empty && !editing && query === null;
  // Files join a reply being written only folded in at its next step, never as a change of course.
  const own = busyInput ?? "redirect";
  const chosen: BusyInput = files.length && own === "redirect" ? "queue" : own;

  const place = (text: string) => {
    onDraft(text);
    requestAnimationFrame(() => field.current?.focus(text.length));
  };
  const naming = useAtList({
    botId,
    topic,
    draft,
    off: onThing === undefined || editing,
    onText: (text, caret) => {
      onDraft(text);
      requestAnimationFrame(() => field.current?.focus(caret));
    },
    onThing: (thing) => onThing?.(thing),
  });
  useImperativeHandle(ref, () => ({
    focus: () => field.current?.focus(),
    addFiles: (picked) => {
      if (!editing && !preparing) attached.add(picked);
    },
    setText: place,
    takeFiles: () => {
      // Taking a file out of the box deletes it from the phone, so its copy goes along.
      const copies = files.flatMap(({ file }) => (isHere(file) ? [ownCopy(file)] : []));
      for (const { key } of files) attached.remove(key);
      return copies;
    },
  }));

  const onChange = (text: string, at: number) => {
    if (preparing) return;
    naming.onType(at);
    const grown = text.length - draft.length;
    // A long paste goes as a file, as on the web; a phone tells of a paste only by its text.
    if (grown > LONG_PASTE_CHARS && !editing) {
      void sources.pasteText(text.slice(at - grown, at));
      onDraft(text.slice(0, at - grown) + text.slice(at));
      return;
    }
    onDraft(text);
  };
  const submit = (how?: SendWay) => {
    if (empty || preparing) return;
    const staged = attached.take();
    if (staged) onSubmit(draft, staged, canChoose || how === "background" ? how : undefined);
  };
  const submitLater = (at: number) => {
    if (empty || preparing) return;
    const staged = attached.take();
    if (staged) onSendLater?.(draft, staged, at);
  };
  const laterItems = useSendLaterItems({ onSend: submitLater, onPick: () => setMenu("time") });
  const savedItems = useSavedItems({ draft, onOpen: () => setMenu("saved") });
  const pick = (offer: Offer) =>
    place(
      "saved" in offer
        ? offer.saved.text
        : `/${offer.command.name}${offer.command.takesArgument ? " " : ""}`,
    );
  const close = () => setMenu(null);
  const hint = placeholder ?? t("chat.placeholder", { name: shortName(botName) });

  return (
    <View className="gap-2">
      {groups.length > 0 ? <Palette groups={groups} onPick={pick} /> : naming.list}
      <PreparingMarks on={preparing} />
      <View
        pointerEvents={preparing ? "none" : "auto"}
        accessibilityState={{ busy: preparing }}
        className={`gap-2 bg-elevated p-2 shadow-float ${
          tall || files.length > 0 || editing || quotes || suggestion
            ? "rounded-3xl"
            : "rounded-full"
        }`}
      >
        {editing ? (
          <View className="flex-row items-center gap-2 self-start rounded-full bg-accent-soft ps-3">
            <Icon icon={Pencil} size={14} />
            <Text size="footnote">{t("chat.composer.editing")}</Text>
            <IconButton
              testID="stop-editing"
              icon={X}
              label={t("chat.composer.stopEditing")}
              onPress={onStopEditing}
            />
          </View>
        ) : null}
        {quotes}
        <PickedFiles files={files} onRemove={attached.remove} onRetry={attached.retry} />
        <View className="flex-row items-end gap-1.5">
          <View>
            <IconButton
              testID="composer-add"
              icon={Plus}
              variant="soft"
              label={t("chat.composer.addMenu")}
              disabled={editing}
              onPress={() => setMenu("add")}
            />
            {addDot ? (
              <View
                pointerEvents="none"
                className="absolute end-0.5 top-0.5 size-3 rounded-full border-2 border-elevated bg-warning"
              />
            ) : null}
          </View>
          <View className="min-h-11 flex-1 justify-center py-2">
            <RichField
              ref={field}
              id="composer"
              label={placeholder ?? t("chat.placeholder", { name: botName })}
              placeholder={suggestion ?? hint}
              value={draft}
              onChange={onChange}
              onCaret={naming.onCaret}
              onBlur={naming.onBlur}
              onTall={setTall}
            />
          </View>
          {suggestion ? (
            <Pressable
              testID="use-suggestion"
              accessibilityRole="button"
              accessibilityLabel={t("chat.suggestion.useIt", { text: suggestion })}
              onPress={() => place(suggestion)}
              className="min-h-11 justify-center rounded-full bg-fill-1 px-3"
            >
              <Text size="footnote" strong tone="ink-2">
                {t("chat.suggestion.use")}
              </Text>
            </Pressable>
          ) : null}
          {/* Kept in its place while words or a reply come in: it holds a recording that goes on. */}
          {accessory && !editing ? (
            <View style={empty && !busy ? undefined : { display: "none" }}>{accessory}</View>
          ) : null}
          {busy && empty && !editing ? (
            <StopButton id="chat-stop" layout="pill" label={t("chat.stop")} onStop={onStop} />
          ) : empty && !editing && accessory ? null : (
            <>
              {canChoose || canWait ? (
                <IconButton
                  testID="send-ways"
                  icon={ChevronUp}
                  label={t("chat.composer.moreWays")}
                  onPress={() => setMenu("ways")}
                />
              ) : null}
              <SendDisc
                id="chat-send"
                disabled={empty}
                label={busy && !editing ? t(`chat.busyInput.${chosen}`) : t("chat.send")}
                onPress={() => submit()}
              />
            </>
          )}
        </View>
      </View>
      <Menu
        open={menu === "add"}
        onClose={close}
        title={t("chat.composer.addMenu")}
        actions={[
          { label: t("chat.composer.add"), icon: Paperclip, onPress: () => setMenu("files") },
          ...(commands
            ? [
                {
                  label: t("chat.composer.commands"),
                  icon: SquareSlash,
                  disabled: !empty,
                  onPress: () => place("/"),
                },
              ]
            : []),
          ...savedItems,
          ...addItems,
        ]}
      />
      <FileSourcesMenu open={menu === "files"} onClose={close} sources={sources} />
      {menu === "saved" ? (
        <SavedSheet
          botId={botId}
          onPick={(text) => place(withSaved(draft, text))}
          onClose={close}
        />
      ) : null}
      {menu === "time" ? <PickSendTime onClose={close} onPick={submitLater} /> : null}
      <Menu
        open={menu === "ways"}
        onClose={close}
        title={t("chat.composer.moreWays")}
        actions={[
          ...(canChoose
            ? BUSY_WAYS.map(({ how, icon }) => ({
                label: t(`chat.busyInput.${how}`),
                icon,
                disabled: files.length > 0 && how === "redirect",
                onPress: () => submit(how),
              }))
            : []),
          {
            label: t("chat.commands.background"),
            icon: Layers,
            disabled: draft.trim().length === 0 && !quotes,
            onPress: () => submit("background"),
          },
          ...(canWait ? laterItems() : []),
        ]}
      />
    </View>
  );
}

/** The saved messages and the commands that fit what is typed after "/", over the message box. */
function Palette({
  groups,
  onPick,
}: {
  groups: readonly { id: string; heading: string | null; offers: readonly Offer[] }[];
  onPick: (offer: Offer) => void;
}) {
  const { t } = useTranslation();
  return (
    <ScrollView
      testID="commands"
      accessibilityLabel={t("chat.commands.label")}
      keyboardShouldPersistTaps="always"
      style={{ maxHeight: 264, flexGrow: 0 }}
      className="rounded-3xl bg-elevated shadow-float"
      contentContainerStyle={{ padding: 6 }}
    >
      {groups.map(({ id, heading, offers }) => (
        <View key={id}>
          {heading ? (
            <Text
              size="caption"
              strong
              tone="ink-2"
              accessibilityRole="header"
              className="px-3 pt-1.5 pb-1"
            >
              {heading}
            </Text>
          ) : null}
          {offers.map((offer) => (
            <OfferRow
              key={"saved" in offer ? offer.saved.id : offer.command.name}
              offer={offer}
              onPick={() => onPick(offer)}
            />
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

/** One row of what "/" offers: a command with its name, or a saved message with its words. */
function OfferRow({ offer, onPick }: { offer: Offer; onPick: () => void }) {
  const { t } = useTranslation();
  const command = "command" in offer ? offer.command : null;
  const [title, hint] =
    "saved" in offer
      ? [offer.saved.name, readableLine(offer.saved.text) || offer.saved.text]
      : offer.command.own
        ? [t(`chat.commands.${offer.command.name}`), t(`chat.commands.${offer.command.name}Hint`)]
        : [offer.command.name, offer.command.description];
  return (
    <Pressable
      testID={command ? `command-${command.name}` : "saved-offer"}
      accessibilityLabel={[title, hint].filter(Boolean).join(", ")}
      onPress={onPick}
      className="min-h-11 flex-row items-center gap-3 rounded-2xl px-3 py-1.5"
    >
      <View className="flex-1">
        <Text size="subhead" strong numberOfLines={command ? undefined : 1}>
          {title}
        </Text>
        {hint ? (
          <Text size="footnote" tone="ink-2" numberOfLines={1}>
            {hint}
          </Text>
        ) : null}
      </View>
      {command ? (
        <Text size="caption" tone="ink-2" style={MONO}>
          {`/${command.name}`}
        </Text>
      ) : null}
    </Pressable>
  );
}
