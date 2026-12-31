import { conversationPlace } from "@helpovi/api/schemas/conversation";
import { postponeChoices } from "@helpovi/core";
import { reminderText, ReplyNotesContext, useRemind, useSaveMessages } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { IconButton } from "@helpovi/ui-native/components/button";
import { Menu, type MenuAction } from "@helpovi/ui-native/components/select";
import {
  AlarmClock,
  BookmarkPlus,
  CalendarClock,
  CornerLeftUp,
  Ellipsis,
  ListChecks,
  ListEnd,
  ListTodo,
  RotateCw,
  Shuffle,
} from "lucide-react-native";
import { createContext, useContext, useState } from "react";

import { PickMoment } from "@/components/for-you/later-menu";

import { TakeIdContext, TakingContext } from "./taking";

/** The conversation whose messages carry the menu. Null where a message stands outside its chat. */
export interface MessagePlace {
  /** Its name as the server keeps it: a Bot's id, `topicView` or `groupView`. */
  chat: string;
  /** Goes to a stored message of it. */
  show?: (rowId: number) => void;
  /** The message a reply longer than the screen answers; null for any other. */
  questionOf?: (rowId: number) => number | null;
}

export const MessagePlaceContext = createContext<MessagePlace | null>(null);

/** A message as its menu needs it. */
export interface MenuMessage {
  /** Its stored row; null in a group, whose messages have none. */
  rowId: number | null;
  role: "user" | "assistant";
  text: string;
  /** How long the reply took, in words; none for a person's message or where nobody can say. */
  took?: string | null;
}

/** The "…" at the end of a message's actions, with what is done less often. */
export function MessageMenu({ message }: { message: MenuMessage }) {
  const { t } = useTranslation();
  const place = useContext(MessagePlaceContext);
  const [open, setOpen] = useState(false);
  // The menu's hooks cost something for every message, so they start with the first press.
  const [used, setUsed] = useState(false);
  if (!place) return null;
  // In a Bot's chat a message without a row is not stored yet.
  if (message.rowId === null && conversationPlace(place.chat)?.kind !== "group") return null;
  return (
    <>
      <IconButton
        testID="message-menu"
        icon={Ellipsis}
        label={t("chat.actions.more")}
        onPress={() => {
          setUsed(true);
          setOpen(true);
        }}
      />
      {used ? (
        <Popup place={place} message={message} open={open} onClose={() => setOpen(false)} />
      ) : null}
    </>
  );
}

/**
 * A message's menu: the way to its question, answering it again, keeping it, taking it to a task or
 * to another Bot, and a reminder, whose times open as a menu of their own.
 */
function Popup({
  place,
  message,
  open,
  onClose,
}: {
  place: MessagePlace;
  message: MenuMessage;
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const [reminding, setReminding] = useState(false);
  const [picking, setPicking] = useState(false);
  const remind = useRemind();
  const { keep } = useSaveMessages();
  const { rowId, role, text, took } = message;
  const taking = useContext(TakingContext);
  const takeId = useContext(TakeIdContext);
  const notes = useContext(ReplyNotesContext);
  const again = role === "assistant" && notes?.again?.reply === takeId ? notes.again : null;
  const question =
    open && rowId !== null && role === "assistant" ? (place.questionOf?.(rowId) ?? null) : null;
  const remindAt = (at: number) =>
    remind.set({ chat: place.chat, rowId, role, text: reminderText(text), remindAt: at });
  const actions: MenuAction[] = [
    ...(question === null
      ? []
      : [
          {
            label: t("chat.asked.toQuestion"),
            icon: CornerLeftUp,
            onPress: () => place.show?.(question),
          },
        ]),
    ...(again?.menu
      ? [
          { label: t("chat.memory.again"), icon: RotateCw, onPress: again.run },
          ...(again.menu.withModel
            ? [
                {
                  label: t("chat.again.withModel"),
                  icon: Shuffle,
                  onPress: again.menu.withModel,
                },
              ]
            : []),
          // A line of the menu that says what becomes of the answer there is now.
          {
            label: t(again.menu.leaves ? "chat.again.leaves" : "chat.again.replaced"),
            disabled: true,
            onPress: () => undefined,
          },
        ]
      : []),
    ...(role === "user" && text.trim()
      ? [{ label: t("chat.saved.save"), icon: BookmarkPlus, onPress: () => keep(text) }]
      : []),
    ...(taking?.task
      ? [
          {
            label: t("chat.take.task"),
            icon: ListTodo,
            onPress: () => taking.task?.({ id: takeId, rowId, text }),
          },
        ]
      : []),
    ...(taking && takeId !== null && !taking.picked.has(takeId)
      ? [
          {
            label: t("chat.take.select"),
            icon: ListChecks,
            onPress: () => taking.toggle(takeId),
          },
        ]
      : []),
    ...(taking?.to && takeId !== null
      ? [{ label: t("chat.take.toHere"), icon: ListEnd, onPress: () => taking.to?.(takeId) }]
      : []),
    { label: t("chat.remind.label"), icon: AlarmClock, onPress: () => setReminding(true) },
    // A line of the menu that only tells.
    ...(took ? [{ label: took, disabled: true, onPress: () => undefined }] : []),
  ];
  return (
    <>
      <Menu open={open} onClose={onClose} title={t("chat.actions.more")} actions={actions} />
      <Menu
        open={reminding}
        onClose={() => setReminding(false)}
        title={t("chat.remind.label")}
        actions={[
          ...postponeChoices(Date.now()).map(({ choice, until }) => ({
            label: t(`chat.remind.at.${choice}`),
            icon: AlarmClock,
            onPress: () => remindAt(choice === "hour" ? Date.now() + 3_600_000 : until),
          })),
          {
            label: t("shell.forYou.later.pick"),
            icon: CalendarClock,
            onPress: () => setPicking(true),
          },
        ]}
      />
      {picking ? (
        <PickMoment
          words={{
            title: t("chat.remind.pickTitle"),
            save: t("chat.remind.save"),
            hint: t("chat.remind.hint"),
          }}
          onClose={() => setPicking(false)}
          onPick={remindAt}
        />
      ) : null}
    </>
  );
}
