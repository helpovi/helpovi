import {
  SAVED_NAME_MAX,
  SAVED_TEXT_MAX,
  type SavedMessage,
} from "@novogent/api/schemas/saved-messages";
import { readableLine, searchSaved } from "@novogent/core";
import { useOwner, useSavedMessages, useSaveMessages } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Icon } from "@novogent/ui-native/components/icon";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { SearchField } from "@novogent/ui-native/components/search-field";
import { Menu } from "@novogent/ui-native/components/select";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { EmptyState, ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Switch } from "@novogent/ui-native/components/switch";
import { Text } from "@novogent/ui-native/components/text";
import {
  ArrowDown,
  ArrowUp,
  Bookmark,
  Ellipsis,
  Pencil,
  Trash2,
  UsersRound,
} from "lucide-react-native";
import { useRef, useState } from "react";
import { View } from "react-native";

import { useBotNames } from "@/components/company/rule-change";

/** With fewer there is nothing to search for. */
const SEARCH_FROM = 6;

/**
 * The person's saved messages and those owners offer to everyone. A press puts one in the message
 * box and closes the sheet; nothing is sent. Each of the person's own has a menu to change, move and
 * delete it, and an owner offers one to everyone from there.
 */
export function SavedSheet({
  botId,
  onPick,
  onClose,
}: {
  botId: string;
  onPick: (text: string) => void;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const { query, all, here } = useSavedMessages(botId);
  const [open, setOpen] = useState(true);
  const [words, setWords] = useState("");
  const [editing, setEditing] = useState<SavedMessage | null>(null);
  // The message box takes the words, and its keyboard, once the sheet has left.
  const picked = useRef<string | null>(null);
  const found = searchSaved(here, words);
  // Kept for another Bot's chats: out of reach here, and still the person's to change.
  const elsewhere = searchSaved(
    all.filter((message) => !here.includes(message)),
    words,
  );
  const saves = useSaveMessages();
  if (editing)
    return (
      <EditSaved
        key={editing.id}
        message={editing}
        botId={editing.botId ?? botId}
        busy={saves.changing}
        onClose={() => setEditing(null)}
        onSave={(change, saved) =>
          saves.change({ id: editing.id, ...change }, { onSuccess: saved })
        }
      />
    );
  return (
    <Sheet
      open={open}
      onClose={() => setOpen(false)}
      onGone={() => {
        const text = picked.current;
        onClose();
        if (text !== null) onPick(text);
      }}
      title={t("chat.saved.title")}
    >
      <View testID="saved-messages" className="min-h-40 gap-3 px-5">
        <Text size="subhead" tone="ink-2">
          {t("chat.saved.hint")}
        </Text>
        {all.length >= SEARCH_FROM ? (
          <SearchField label={t("chat.saved.search")} value={words} onChange={setWords} />
        ) : null}
        {query.isPending ? (
          <ListSkeleton rows={3} />
        ) : query.isError ? (
          <LoadError message={t("chat.saved.loadFailed")} onRetry={() => void query.refetch()} />
        ) : all.length === 0 ? (
          <EmptyState
            art={<Icon icon={Bookmark} size={24} />}
            title={t("chat.saved.empty")}
            body={t("chat.saved.emptyHint")}
          />
        ) : found.length + elsewhere.length === 0 ? (
          <Text
            size="subhead"
            tone="ink-2"
            accessibilityLiveRegion="polite"
            className="py-6 text-center"
          >
            {t("chat.saved.nothing", { words })}
          </Text>
        ) : (
          <View className="-mx-2">
            {[...found, ...elsewhere].map((message) => (
              <SavedRow
                key={message.id}
                message={message}
                own={all.filter(({ by }) => by === null).map(({ id }) => id)}
                saves={saves}
                onEdit={() => setEditing(message)}
                onPick={() => {
                  picked.current = message.text;
                  setOpen(false);
                }}
              />
            ))}
          </View>
        )}
      </View>
    </Sheet>
  );
}

function SavedRow({
  message,
  own,
  saves,
  onEdit,
  onPick,
}: {
  message: SavedMessage;
  /** The person's own in their order, which a move changes. */
  own: string[];
  saves: ReturnType<typeof useSaveMessages>;
  onEdit: () => void;
  onPick: () => void;
}) {
  const { t } = useTranslation();
  const nameOf = useBotNames();
  const { owner } = useOwner();
  const [menu, setMenu] = useState(false);
  const { id, name, text, botId, by, shared } = message;
  const mine = by === null;
  const at = own.indexOf(id);
  const moveTo = (place: number) => {
    const rest = own.filter((other) => other !== id);
    saves.order([...rest.slice(0, place), id, ...rest.slice(place)]);
  };
  const line = readableLine(text) || text;
  const about = [
    botId ? t("chat.saved.onlyFor", { name: nameOf(botId) }) : null,
    mine ? (shared ? t("chat.saved.offered") : null) : t("chat.saved.from", { name: by }),
  ]
    .filter(Boolean)
    .join(" · ");
  return (
    <View className="flex-row items-center gap-1">
      <Pressable
        testID={`saved-${name}`}
        accessibilityLabel={[name, line, about].filter(Boolean).join(", ")}
        onPress={onPick}
        className="min-h-13 min-w-0 flex-1 justify-center rounded-2xl px-2 py-2"
      >
        <Text size="subhead" strong numberOfLines={2}>
          {name}
        </Text>
        <Text size="footnote" tone="ink-2" numberOfLines={2}>
          {line}
        </Text>
        {about ? (
          <Text size="caption" tone="ink-2">
            {about}
          </Text>
        ) : null}
      </Pressable>
      {mine || owner ? (
        <>
          <IconButton
            testID="saved-menu"
            icon={Ellipsis}
            label={t("chat.saved.more", { name })}
            onPress={() => setMenu(true)}
          />
          <Menu
            open={menu}
            onClose={() => setMenu(false)}
            title={name}
            actions={[
              ...(mine
                ? [
                    { label: t("chat.saved.edit"), icon: Pencil, onPress: onEdit },
                    {
                      label: t("chat.saved.up"),
                      icon: ArrowUp,
                      disabled: at <= 0,
                      onPress: () => moveTo(at - 1),
                    },
                    {
                      label: t("chat.saved.down"),
                      icon: ArrowDown,
                      disabled: at === own.length - 1,
                      onPress: () => moveTo(at + 1),
                    },
                  ]
                : []),
              ...(owner
                ? [
                    {
                      label: t(shared ? "chat.saved.unoffer" : "chat.saved.offer"),
                      icon: UsersRound,
                      onPress: () => saves.change({ id, shared: !shared }),
                    },
                  ]
                : []),
              ...(mine
                ? [
                    {
                      label: t("chat.saved.remove"),
                      icon: Trash2,
                      onPress: () => saves.remove(message),
                    },
                  ]
                : []),
            ]}
          />
        </>
      ) : null}
    </View>
  );
}

function EditSaved({
  message,
  botId,
  busy,
  onClose,
  onSave,
}: {
  message: SavedMessage;
  /** The Bot it can be tied to: the one it is tied to, else the one whose chat is open. */
  botId: string;
  busy: boolean;
  onClose: () => void;
  /** `saved` runs once the change is kept. */
  onSave: (change: { name: string; text: string; botId: string | null }, saved: () => void) => void;
}) {
  const { t } = useTranslation();
  const nameOf = useBotNames();
  const [open, setOpen] = useState(true);
  const [name, setName] = useState(message.name);
  const [text, setText] = useState(message.text);
  const [tied, setTied] = useState(message.botId !== null);
  const only = t("chat.saved.onlyFor", { name: nameOf(botId) });
  return (
    <Sheet
      open={open}
      onClose={() => setOpen(false)}
      onGone={onClose}
      title={t("chat.saved.edit")}
      footer={
        <Button
          variant="primary"
          size="lg"
          testID="save-saved"
          disabled={!name.trim() || !text.trim()}
          busy={busy}
          onPress={() =>
            onSave({ name: name.trim(), text, botId: tied ? botId : null }, () => setOpen(false))
          }
        >
          {t("chat.saved.keep")}
        </Button>
      }
    >
      <View className="gap-4 px-5">
        <Field
          testID="saved-name"
          label={t("chat.saved.name")}
          maxLength={SAVED_NAME_MAX}
          value={name}
          onChangeText={setName}
        />
        <Field
          testID="saved-text"
          label={t("chat.saved.text")}
          multiline
          maxLength={SAVED_TEXT_MAX}
          value={text}
          onChangeText={setText}
        />
        <View className="min-h-11 flex-row items-center justify-between gap-3">
          <Text size="subhead" className="min-w-0 flex-1">
            {only}
          </Text>
          <Switch testID="saved-tied" checked={tied} onCheckedChange={setTied} label={only} />
        </View>
      </View>
    </Sheet>
  );
}
