import { maskSecrets } from "@novogent/api/schemas/bring-over";
import { conversationPlace } from "@novogent/api/schemas/conversation";
import {
  readableLine,
  takenRange,
  type TakenFile,
  type TakenMessage,
  taskWords,
} from "@novogent/core";
import type { GiveStart } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Icon } from "@novogent/ui-native/components/icon";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Text } from "@novogent/ui-native/components/text";
import { Check, ListTodo, Send, X } from "lucide-react-native";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { View } from "react-native";

import { saveBlob } from "@/components/files/shared";
import { usePlaceName } from "@/components/for-you/reminders";
import { useShell } from "@/components/shell/shell-context";
import { useSession } from "@/lib/session";
import { outgoingFile, removeTemporary } from "@/lib/temporary-files";
import { LocalFile } from "@/lib/upload";

import { useReadChatFile } from "./chat-file";
import { TakeSheet } from "./take-sheet";
import { UploadApi } from "./upload-api";

/** What the messages of a chat offer to be taken elsewhere with. */
export interface Taking {
  /** Messages are being chosen. */
  on: boolean;
  /** The messages that can be chosen while `on`, by id. */
  takes: ReadonlyMap<string, TakenMessage>;
  picked: ReadonlySet<string>;
  toggle: (id: string) => void;
  /** Chooses everything from the message chosen last to this one; null while none is. */
  to: ((id: string) => void) | null;
  /** Opens Give a task with one message; null when the person gives no Bot a task. */
  task: ((message: { id: string | null; rowId: number | null; text: string }) => void) | null;
}

export const TakingContext = createContext<Taking | null>(null);
/** The message a menu or a mark stands in. */
export const TakeIdContext = createContext<string | null>(null);

/** Reads a file of a message through the door it came by, into one this phone can send. */
function useReadTaken() {
  const { client } = useSession();
  const readChatFile = useReadChatFile();
  return async (taken: TakenFile): Promise<File> => {
    let type = "";
    const file = outgoingFile(taken.name);
    try {
      await saveBlob(async (signal) => {
        const blob =
          taken.from === "group"
            ? await client.groups.file(
                { groupId: taken.groupId, messageId: taken.messageId, fileId: taken.fileId },
                { signal },
              )
            : taken.door === "audio"
              ? await client.files.audio({ botId: taken.botId, path: taken.path }, { signal })
              : await readChatFile(taken.door, taken.botId, taken.path, signal);
        type = blob.type;
        return blob;
      })(file);
    } catch (error) {
      removeTemporary(file.uri);
      throw error;
    }
    return new LocalFile(file.uri, taken.name, type, 0, file.size);
  };
}

const NONE: ReadonlyMap<string, TakenMessage> = new Map();
const NOBODY: ReadonlySet<string> = new Set();

/** The address of a message on this server, or of its group. */
function addressOf(origin: string, chat: string, rowId: number | null): string {
  const place = conversationPlace(chat);
  if (!place) return origin;
  if (place.kind === "group") return `${origin}/groups/${encodeURIComponent(place.groupId)}`;
  const search = [
    ...(place.topic === null ? [] : [`topic=${encodeURIComponent(place.topic)}`]),
    ...(rowId === null ? [] : [`row=${rowId}`]),
  ].join("&");
  return `${origin}/bots/${encodeURIComponent(place.botId)}${search ? `?${search}` : ""}`;
}

/**
 * Choosing messages of the chat named `chat` and taking them to a task or to another Bot. `read`
 * gives its messages, oldest first, and must be stable while they are the same: it runs only once
 * something is taken, because a long chat has many.
 */
export function useTaking({
  chat,
  botId,
  read,
}: {
  chat: string;
  /** The Bot the chat is with; null in a group. */
  botId: string | null;
  read: () => TakenMessage[];
}): {
  taking: Taking;
  stop: () => void;
  /** Opens Give a task with words selected in a reply; null when the person gives no Bot a task. */
  passage: ((text: string, rowId: number | null) => void) | null;
  bar: ReactNode;
} {
  const { t, i18n } = useTranslation();
  const { workspace } = useSession();
  const { roster, giveTask } = useShell();
  const name = usePlaceName(chat);
  const readTaken = useReadTaken();
  // Kept with its chat: another one opens with nothing chosen.
  const [choice, setChoice] = useState<{ chat: string; ids: ReadonlySet<string> } | null>(null);
  const last = useRef<string | null>(null);
  // Read through refs, so a reply being written does not redraw every message's menu.
  const latest = useRef({ read, readTaken });
  useEffect(() => {
    latest.current = { read, readTaken };
  });
  const [sending, setSending] = useState<TakenMessage[] | null>(null);
  const on = choice?.chat === chat;
  const ids = on ? choice.ids : NOBODY;
  const takes = useMemo(
    () => (on ? new Map(read().map((message) => [message.id, message])) : NONE),
    [on, read],
  );
  const chosen = useMemo(
    () => [...takes.values()].filter((message) => ids.has(message.id)),
    [takes, ids],
  );
  const stop = useCallback(() => {
    last.current = null;
    setChoice(null);
  }, []);
  const toggle = useCallback(
    (id: string) =>
      setChoice((now) => {
        const next = new Set(now?.chat === chat ? now.ids : []);
        if (!next.delete(id)) {
          next.add(id);
          last.current = id;
        }
        return { chat, ids: next };
      }),
    [chat],
  );
  const to = useCallback(
    (id: string) => {
      const from = last.current;
      if (from === null) return;
      const range = takenRange([...takes.values()], from, id);
      last.current = id;
      setChoice((now) => ({
        chat,
        ids: new Set([...(now?.chat === chat ? now.ids : []), ...range]),
      }));
    },
    [chat, takes],
  );
  const assigns = roster.rows.some((row) => row.can.assign);
  const asked = roster.rows.find((row) => row.id === botId && row.can.assign)?.id;
  const give = useCallback(
    (messages: TakenMessage[]) => {
      const files = new Map(
        messages.flatMap((message) => message.files).map((file) => [file.key, file]),
      );
      const start: GiveStart = {
        text: taskWords(messages, { attached: t("chat.take.attached"), locale: i18n.language }),
        files: [...files.values()].map((file) => ({
          key: file.key,
          name: file.name,
          read: () => latest.current.readTaken(file),
        })),
        source: { chat, rowId: messages[0]?.rowId ?? null },
      };
      giveTask(asked, start);
    },
    [chat, asked, giveTask, t, i18n.language],
  );
  const single = useCallback(
    (given: { id: string | null; rowId: number | null; text: string }) => {
      const known =
        given.id === null ? undefined : latest.current.read().find(({ id }) => id === given.id);
      give([
        known ?? {
          id: given.id ?? "",
          rowId: given.rowId,
          who: "",
          other: false,
          text: maskSecrets(given.text),
          at: null,
          files: [],
        },
      ]);
    },
    [give],
  );
  const passage = useCallback(
    (text: string, rowId: number | null) => single({ id: null, rowId, text }),
    [single],
  );
  const ranged = ids.size > 0 ? to : null;
  const taking = useMemo<Taking>(
    () => ({ on, takes, picked: ids, toggle, to: ranged, task: assigns ? single : null }),
    [on, takes, ids, toggle, ranged, assigns, single],
  );
  const group = conversationPlace(chat)?.kind === "group";
  const bar =
    on || sending ? (
      <>
        {on ? (
          <View
            testID="take-bar"
            accessibilityLabel={t("chat.take.bar")}
            className="gap-2 rounded-2xl bg-elevated p-1.5"
          >
            <View className="flex-row items-center gap-2 ps-2">
              <Text
                size="footnote"
                strong
                accessibilityLiveRegion="polite"
                className="min-w-0 flex-1"
              >
                {t("chat.take.count", { count: chosen.length })}
              </Text>
              <IconButton testID="take-stop" icon={X} label={t("chat.take.stop")} onPress={stop} />
            </View>
            <View className="flex-row flex-wrap gap-2">
              {assigns ? (
                <View className="grow">
                  <Button
                    testID="take-task"
                    icon={ListTodo}
                    disabled={chosen.length === 0}
                    onPress={() => {
                      give(chosen);
                      stop();
                    }}
                  >
                    {t("chat.take.task")}
                  </Button>
                </View>
              ) : null}
              <View className="grow">
                <Button
                  testID="take-send"
                  variant="primary"
                  icon={Send}
                  disabled={chosen.length === 0}
                  onPress={() => setSending(chosen)}
                >
                  {t("chat.take.send")}
                </Button>
              </View>
            </View>
          </View>
        ) : null}
        {sending ? (
          <UploadApi>
            <TakeSheet
              messages={sending}
              except={botId}
              from={t(group ? "chat.take.copiedGroup" : "chat.take.copied", { name })}
              address={addressOf(workspace.origin, chat, sending[0]?.rowId ?? null)}
              read={readTaken}
              onClose={(done) => {
                setSending(null);
                if (done) stop();
              }}
            />
          </UploadApi>
        ) : null}
      </>
    ) : null;
  return { taking, stop, passage: assigns ? passage : null, bar };
}

/**
 * A message's place in the chat. While messages are chosen it stands beside its own round mark; its
 * content is the same element either way, so nothing in it starts over.
 */
export function TakeMark({ id, children }: { id: string; children: ReactNode }) {
  const { t } = useTranslation();
  const taking = useContext(TakingContext);
  const message = taking?.takes.get(id);
  const picked = taking?.picked.has(id) ?? false;
  return (
    <TakeIdContext.Provider value={id}>
      <View className={taking?.on ? "ps-12" : ""}>
        {children}
        {taking && message ? (
          <Pressable
            testID="take-mark"
            accessibilityRole="checkbox"
            accessibilityState={{ checked: picked }}
            accessibilityLabel={t("chat.take.pick", {
              name: message.who,
              words: readableLine(message.text).slice(0, 80) || (message.files[0]?.name ?? ""),
            })}
            onPress={() => taking.toggle(id)}
            className="absolute start-0 top-0 size-11 items-center justify-center rounded-full"
          >
            <View
              className={`size-6 items-center justify-center rounded-full ${
                picked ? "bg-accent" : "border-2 border-line-strong"
              }`}
            >
              {picked ? <Icon icon={Check} size={16} tone="accent-ink" /> : null}
            </View>
          </Pressable>
        ) : null}
      </View>
    </TakeIdContext.Provider>
  );
}
