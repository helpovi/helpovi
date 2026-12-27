import type { LaterMessage } from "@novogent/api/schemas/later";
import { readableLine } from "@novogent/core";
import { useLater, useLaterMessages, useLaterWhy, useRoutineWords } from "@novogent/core/queries";
import { joinList, useTranslation } from "@novogent/i18n";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Icon } from "@novogent/ui-native/components/icon";
import { Menu } from "@novogent/ui-native/components/select";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { Text } from "@novogent/ui-native/components/text";
import {
  ArrowUp,
  CalendarClock,
  ChevronDown,
  ChevronUp,
  CircleAlert,
  Clock,
  Ellipsis,
  Pencil,
  Undo2,
  X,
} from "lucide-react-native";
import { useState } from "react";
import { ScrollView, useWindowDimensions, View } from "react-native";

import { PickSendTime } from "./send-later";

/** How a group's message is read and written: the names in it stand as handles on the server. */
export interface LaterWords {
  shown: (text: string) => string;
  /** Null when a name in it could mean two members. */
  sent: (text: string) => string | null;
}

const AS_IT_IS: LaterWords = { shown: (text) => text, sent: (text) => text };
/** The part of the screen the messages take before they scroll. */
const MOST_OF_SCREEN = 0.3;

/**
 * The person's messages for later over the message box of the chat they go to: what waits with its
 * time or for a stopped Bot, what could not go with the reason, and what went late. Nobody else
 * sees them.
 */
export function LaterStrip({
  chat,
  audience,
  words = AS_IT_IS,
}: {
  /** The conversation's name. */
  chat: string;
  /** The `revision` of the readers shown to the person. */
  audience?: string;
  words?: LaterWords;
}) {
  const { t } = useTranslation();
  const { height } = useWindowDimensions();
  const { moment } = useRoutineWords();
  const { waiting, held, late, unsent } = useLaterMessages(chat);
  const later = useLater(audience);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<LaterMessage | null>(null);
  const [moving, setMoving] = useState<LaterMessage | null>(null);
  const [next] = waiting;
  if (!next && held.length + late.length + unsent.length === 0) return null;
  const folded = waiting.length > 1 && !open;
  const row = (message: LaterMessage) => (
    <LaterRow
      key={message.id}
      message={message}
      text={words.shown(message.text)}
      busy={later.busy === message.id}
      onEdit={() => setEditing(message)}
      onMove={() => setMoving(message)}
      onNow={() => later.sendNow(message.id)}
      onTakeBack={() => later.remove(message)}
    />
  );
  return (
    <View
      testID="later-strip"
      accessibilityLabel={t("chat.later.list")}
      className="overflow-hidden rounded-2xl bg-elevated"
    >
      <ScrollView
        style={{ maxHeight: height * MOST_OF_SCREEN, flexGrow: 0 }}
        keyboardShouldPersistTaps="handled"
      >
        {unsent.map(row)}
        {late.map((message) => (
          <View
            key={message.id}
            testID="later-late"
            className="min-h-11 flex-row items-center gap-3 ps-3.5"
          >
            <Icon icon={Clock} size={18} tone="ink-2" />
            <Text size="footnote" accessibilityLiveRegion="polite" className="min-w-0 flex-1 py-2">
              {t("chat.later.late", { when: moment(message.sendAt) })}
            </Text>
            <IconButton
              icon={X}
              label={t("chat.later.close")}
              onPress={() => later.remove(message)}
            />
          </View>
        ))}
        {held.map(row)}
        {next && waiting.length > 1 ? (
          <View className="items-start px-1.5 py-1">
            <Button
              testID="later-ahead"
              variant="quiet"
              size="sm"
              icon={open ? ChevronUp : ChevronDown}
              accessibilityState={{ expanded: open }}
              onPress={() => setOpen((was) => !was)}
            >
              {t("chat.later.ahead", { count: waiting.length, when: moment(next.sendAt) })}
            </Button>
          </View>
        ) : null}
        {folded ? null : waiting.map(row)}
      </ScrollView>
      {moving ? (
        <PickSendTime
          onClose={() => setMoving(null)}
          onPick={(sendAt) => later.change({ id: moving.id, sendAt })}
        />
      ) : null}
      {editing ? (
        <EditLater
          key={editing.id}
          message={editing}
          text={words.shown(editing.text)}
          busy={later.changing}
          onClose={() => setEditing(null)}
          onSave={(written, saved) => {
            const text = words.sent(written);
            if (text === null) return false;
            later.change({ id: editing.id, text }, { onSuccess: saved });
            return true;
          }}
        />
      ) : null}
    </View>
  );
}

function LaterRow({
  message,
  text,
  busy,
  onEdit,
  onMove,
  onNow,
  onTakeBack,
}: {
  message: LaterMessage;
  text: string;
  busy: boolean;
  onEdit: () => void;
  onMove: () => void;
  onNow: () => void;
  onTakeBack: () => void;
}) {
  const { t } = useTranslation();
  const { moment } = useRoutineWords();
  const why = useLaterWhy();
  const [menu, setMenu] = useState(false);
  const { state, problem, sendAt, files } = message;
  const unsent = state === "unsent";
  const held = state === "held";
  const count = files.length ? t("chat.later.files", { count: files.length }) : "";
  const line = readableLine(text) || text || count;
  const about = unsent
    ? t("chat.later.notSent", { why: why(problem) })
    : state === "sending"
      ? t("chat.later.sending")
      : held
        ? t("chat.held.waits")
        : t("chat.later.goes", { when: moment(sendAt) });
  const more = t("chat.later.more", { text: line });
  return (
    <View testID={`later-${state}`} className="min-h-13 flex-row items-center gap-3 ps-3.5">
      <Icon icon={unsent ? CircleAlert : Clock} size={18} tone={unsent ? "danger" : "ink-2"} />
      <View accessible className="min-w-0 flex-1 py-2">
        <Text size="subhead" numberOfLines={1}>
          {line}
        </Text>
        <Text
          size="footnote"
          tone={unsent ? "danger" : "ink-2"}
          accessibilityRole={unsent ? "alert" : undefined}
        >
          {[about, text ? count : ""].filter(Boolean).join(" · ")}
        </Text>
      </View>
      <IconButton
        testID="later-menu"
        icon={Ellipsis}
        label={more}
        disabled={busy || state === "sending"}
        onPress={() => setMenu(true)}
      />
      <Menu
        open={menu}
        onClose={() => setMenu(false)}
        title={line}
        actions={[
          { label: t("chat.later.edit"), icon: Pencil, onPress: onEdit },
          ...(held
            ? []
            : [
                { label: t("chat.sendNow"), icon: ArrowUp, onPress: onNow },
                { label: t("chat.later.move"), icon: CalendarClock, onPress: onMove },
              ]),
          { label: t("chat.takeBack"), icon: Undo2, onPress: onTakeBack },
        ]}
      />
    </View>
  );
}

function EditLater({
  message,
  text,
  busy,
  onClose,
  onSave,
}: {
  message: LaterMessage;
  text: string;
  busy: boolean;
  onClose: () => void;
  /** False when a name in the words could mean two members; `saved` runs once it is kept. */
  onSave: (text: string, saved: () => void) => boolean;
}) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(true);
  const [written, setWritten] = useState(text);
  const [unclear, setUnclear] = useState(false);
  const { files } = message;
  return (
    <Sheet
      open={open}
      onClose={() => setOpen(false)}
      onGone={onClose}
      title={t("chat.later.editTitle")}
      footer={
        <Button
          variant="primary"
          size="lg"
          testID="save-later-edit"
          disabled={!written.trim() && files.length === 0}
          busy={busy}
          onPress={() => setUnclear(!onSave(written.trim(), () => setOpen(false)))}
        >
          {t("chat.later.editSave")}
        </Button>
      }
    >
      <View className="gap-2.5 px-5">
        <Field
          testID="later-text"
          label={t("chat.later.editLabel")}
          error={unclear ? t("groups.whichBot") : undefined}
          multiline
          value={written}
          onChangeText={(next) => {
            setUnclear(false);
            setWritten(next);
          }}
        />
        {files.length ? (
          <Text size="footnote" tone="ink-2">
            {joinList(
              files.map(({ name }) => name),
              i18n.language,
            )}
          </Text>
        ) : null}
      </View>
    </Sheet>
  );
}
