import type { Bot } from "@novogent/api/schemas/bots";
import { type FileMark, type MarkedFile, markedFileKey } from "@novogent/core";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Text } from "@novogent/ui-native/components/text";
import { type ReactNode, useCallback } from "react";
import { ScrollView, View } from "react-native";

import { useQuotes } from "@/components/chat/quotes";
import { go } from "@/lib/go";
import { useDraft } from "@/lib/use-draft";

import type { Marking } from "./marking";

const chatOf = (bot: Bot) => `/bots/${encodeURIComponent(bot.id)}` as const;
/** The field of a comment gives the page back: no message box stands on it to return to. */
const nowhere = () => undefined;

/**
 * Comments on a file or an app read outside a chat: they join the unsent message to `bot`. `waiting`
 * counts them and leads to that message, `surface` holds the field of the open one.
 */
export function useCommentsTo(
  bot: Bot,
  /** What the page shows, whose own comments open in place. */
  shown: MarkedFile,
): { marking: Marking; waiting: ReactNode; surface: ReactNode } {
  const { t } = useTranslation();
  const { quotes, setQuotes } = useDraft(bot.id);
  const here = markedFileKey(shown);
  const onFile = useCallback(
    ({ file }: FileMark) => {
      if (markedFileKey(file) === here) return;
      if (file.kind === "folder") go(`/files/view?path=${encodeURIComponent(file.path)}`);
      else if (file.kind === "app") go(`/apps/${file.app}${file.page && `/${file.page}`}`);
      // What a chat named or drew is read only there.
      else go(chatOf(bot));
    },
    [here, bot],
  );
  const { marking, strip, surface } = useQuotes({
    quotes,
    onQuotes: setQuotes,
    focus: nowhere,
    onFile,
  });
  const count = quotes.filter(({ mark }) => mark).length;
  const waiting = count ? (
    <View
      testID="comments-waiting"
      accessibilityLabel={t("files.marks.sent")}
      className="gap-2.5 rounded-2xl bg-elevated p-3 shadow-card"
    >
      <ScrollView nestedScrollEnabled style={{ maxHeight: 128 }}>
        {strip}
      </ScrollView>
      <Text size="footnote" tone="ink-2" accessibilityLiveRegion="polite">
        {t("files.marks.waiting", { count, name: bot.name })}
      </Text>
      <Button testID="to-message" variant="primary" onPress={() => go(chatOf(bot))}>
        {t("files.marks.write")}
      </Button>
    </View>
  ) : null;
  return { marking, waiting, surface };
}
