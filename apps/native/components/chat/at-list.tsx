import {
  activeMention,
  type AtThing,
  insertMention,
  mentionOptions,
  mentionWord,
  type SentThing,
} from "@novogent/core";
import { useNamedThings } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Icon } from "@novogent/ui-native/components/icon";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Text } from "@novogent/ui-native/components/text";
import { FileText, ListTodo, MessagesSquare } from "lucide-react-native";
import { useMemo, useState } from "react";
import { ScrollView, View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { useRosterWords } from "@/components/roster/words";
import { useShell } from "@/components/shell/shell-context";
import { go } from "@/lib/go";

import { companyMentions, type MentionMember } from "./mention";

export const THING_ICONS = { topic: MessagesSquare, card: ListTodo, file: FileText } as const;
const BOTS_SHOWN = 5;

type Option = { kind: "bot"; id: string; member: MentionMember } | AtThing;

/**
 * The list a typed "@" opens over a Bot's message box: Bots, then the person's topics with this Bot,
 * its tasks and its files. A Bot is named in the words; anything else also leaves a chip that holds
 * its id, so two of the same name are not mixed up.
 */
export function useAtList({
  botId,
  topic,
  draft,
  off,
  onText,
  onThing,
}: {
  botId: string;
  topic: string | null;
  draft: string;
  /** Nothing can be named here now: a sent message is edited, or the box takes no chips. */
  off: boolean;
  /** Puts the text in the box with the caret at `caret`. */
  onText: (text: string, caret: number) => void;
  onThing: (thing: SentThing) => void;
}) {
  const { t } = useTranslation();
  const words = useRosterWords();
  const { rows } = useShell().roster;
  const [caret, setCaret] = useState(0);
  const [closedAt, setClosedAt] = useState<number | null>(null);
  const found = off || draft.startsWith("/") ? null : activeMention(draft, caret);
  const at = found && found.start !== closedAt ? found : null;
  const query = at?.query ?? null;
  const things = useNamedThings(botId, topic, query);
  const members = useMemo(
    () => companyMentions(rows).filter(({ id }) => id !== botId),
    [rows, botId],
  );
  const bots: Option[] =
    query === null
      ? []
      : mentionOptions(query, members)
          .flatMap((option) =>
            option.kind === "member"
              ? [{ kind: "bot" as const, id: option.member.id, member: option.member }]
              : [],
          )
          .slice(0, BOTS_SHOWN);
  const groups = (
    [
      ["bots", bots],
      ["topics", things.topics],
      ["cards", things.cards],
      ["files", things.files],
    ] as const
  ).filter(([, options]) => options.length > 0);

  const pick = (option: Option) => {
    if (!at) return;
    if (option.kind === "bot") {
      const next = insertMention(
        draft,
        { start: at.start, caret },
        mentionWord(option.member, members),
      );
      setCaret(next.caret);
      return onText(next.text, next.caret);
    }
    const { kind, id, botId: of, label } = option;
    const after = draft.slice(caret);
    const said = `${label.replace(/\s+/g, " ").trim()}${after.startsWith(" ") ? "" : " "}`;
    const next = at.start + said.length;
    setCaret(next);
    onText(draft.slice(0, at.start) + said + after, next);
    onThing({ kind, id, botId: of, label });
  };

  const now = Date.now();
  const list =
    at !== null && groups.length > 0 ? (
      <ScrollView
        testID="at-list"
        accessibilityLabel={t("chat.named.list")}
        keyboardShouldPersistTaps="always"
        style={{ maxHeight: 264, flexGrow: 0 }}
        className="rounded-3xl bg-elevated shadow-float"
        contentContainerStyle={{ padding: 6 }}
      >
        {groups.map(([name, each]) => (
          <View key={name}>
            <Text
              size="caption"
              strong
              tone="ink-2"
              accessibilityRole="header"
              className="px-3 pt-1.5 pb-1"
            >
              {t(`chat.named.${name}`)}
            </Text>
            {each.map((option) => {
              const label = option.kind === "bot" ? option.member.name : option.label;
              const when =
                option.kind !== "bot" && option.at !== null ? words.time(option.at, now) : null;
              return (
                <Pressable
                  key={option.id}
                  testID={`at-${option.kind}`}
                  accessibilityLabel={[label, when].filter(Boolean).join(", ")}
                  onPress={() => pick(option)}
                  className="min-h-11 flex-row items-center gap-3 rounded-2xl px-3 py-1.5"
                >
                  {option.kind === "bot" ? (
                    <BotFace botId={option.id} hue={option.member.hue} size={24} />
                  ) : (
                    <View className="w-6 items-center">
                      <Icon icon={THING_ICONS[option.kind]} size={16} tone="ink-2" />
                    </View>
                  )}
                  <Text size="subhead" strong numberOfLines={1} className="min-w-0 flex-1">
                    {label}
                  </Text>
                  {when ? (
                    <Text size="caption" tone="ink-2" className="tabular-nums">
                      {when}
                    </Text>
                  ) : null}
                </Pressable>
              );
            })}
          </View>
        ))}
      </ScrollView>
    ) : null;

  return {
    list,
    onCaret: setCaret,
    /** The words changed, so an "@" closed before opens again. */
    onType: (to: number) => {
      setCaret(to);
      setClosedAt(null);
    },
    onBlur: () => setClosedAt(found?.start ?? null),
  };
}

/** What a sent message names, each opening the thing itself. */
export function SentThings({ things }: { things: readonly SentThing[] }) {
  const { t } = useTranslation();
  return (
    <View accessibilityLabel={t("chat.named.sent")} className="mt-2 flex-row flex-wrap gap-1.5">
      {things.map(({ kind, id, botId, label }) => (
        <Pressable
          key={`${kind}:${id}`}
          testID={`sent-thing-${kind}`}
          accessibilityRole="link"
          accessibilityLabel={label}
          onPress={() =>
            go(
              kind === "topic"
                ? `/bots/${botId}?topic=${encodeURIComponent(id)}`
                : kind === "card"
                  ? `/board/${encodeURIComponent(id)}`
                  : `/files/view?path=${encodeURIComponent(id)}`,
            )
          }
          className="min-h-11 max-w-full flex-row items-center gap-1.5 rounded-xl bg-elevated px-3"
        >
          <Icon icon={THING_ICONS[kind]} size={14} />
          <Text size="footnote" numberOfLines={1} className="shrink">
            {label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
