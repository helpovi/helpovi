import { RawText as Text } from "@novogent/ui-native/components/text";
import { hasFormatting, splitMarks, splitThings } from "@novogent/core";
import { memo, useMemo } from "react";
import { Pressable, View } from "react-native";

import { SentMarks } from "@/components/marks/sent";

import { SentThings } from "./at-list";
import { GroundContext } from "./ground";
import { Markdown } from "./markdown";
import { MentionText } from "./mention";
import { SpokenOnly } from "./spoken";

/**
 * A Bot's words in a chat or a group: a white bubble as wide as its words, with a small corner at
 * the top start.
 */
export const botBubble =
  "max-w-full self-start rounded-3xl rounded-ss-sm bg-elevated px-3.5 py-2.5";

/**
 * The person's own message in a Bot chat or a group: the ink's bubble with a small corner at the
 * bottom end, outlined while it waits its turn and ringed in danger once it failed. Words written
 * with Markdown are drawn as such; plain words stand exactly as they were typed. Comments on files
 * stand over the bubble and what the message names under it.
 */
export const PersonBubble = memo(function PersonBubble({
  waiting = false,
  failed = false,
  text,
  by,
  onPress,
  expanded,
}: {
  text: string;
  waiting?: boolean;
  failed?: boolean;
  /** Who wrote it, which a screen reader hears before the words. */
  by?: string;
  onPress?: () => void;
  /** Whether what a press shows is shown. */
  expanded?: boolean;
}) {
  const { marks, things, words, rich } = useMemo(() => {
    const named = splitThings(text);
    const said = named?.text ?? text;
    const split = splitMarks(said);
    const own = split ? [split.before, split.after].filter(Boolean).join("\n\n") : said;
    return {
      marks: split?.marks ?? null,
      things: named?.things ?? null,
      words: own,
      rich: hasFormatting(own),
    };
  }, [text]);
  const body = (
    <View
      className={`rounded-3xl rounded-ee-sm px-3.5 py-2.5 ${
        waiting
          ? "border-2 border-ink-3"
          : failed
            ? "border-2 border-danger bg-accent"
            : "bg-accent"
      }`}
    >
      {rich ? (
        <Markdown text={words} />
      ) : (
        <Text className={`font-regular text-body ${waiting ? "text-ink" : "text-accent-ink"}`}>
          <MentionText text={words} />
        </Text>
      )}
    </View>
  );
  const comments = marks ? <SentMarks marks={marks} /> : null;
  if (!words)
    return (
      // A message of comments alone has no bubble, so a press beside one shows its actions.
      <Pressable accessible={false} onPress={onPress} className="max-w-[85%] self-end">
        {by ? <SpokenOnly>{by}</SpokenOnly> : null}
        {comments}
        {things ? <SentThings things={things} /> : null}
      </Pressable>
    );
  const bubble = (
    <GroundContext.Provider value={waiting ? "paper" : "ink"}>
      <View className={comments || things ? "self-end" : "max-w-[85%] self-end"}>
        {rich && by ? <SpokenOnly>{by}</SpokenOnly> : null}
        {onPress ? (
          <Pressable
            // The words inside stay whole for a screen reader, links and code among them.
            accessible={!rich}
            accessibilityState={{ expanded }}
            accessibilityLabel={rich ? undefined : by ? `${by}: ${words}` : words}
            onPress={onPress}
          >
            {body}
          </Pressable>
        ) : (
          body
        )}
      </View>
    </GroundContext.Provider>
  );
  if (!comments && !things) return bubble;
  return (
    <View className="max-w-[85%] gap-1.5 self-end">
      {comments}
      {bubble}
      {things ? <SentThings things={things} /> : null}
    </View>
  );
});
