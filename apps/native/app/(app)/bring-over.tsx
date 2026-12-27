import { mainRosterRow } from "@novogent/core";
import { useBringOver } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Page } from "@novogent/ui-native/components/page";
import { ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { useState } from "react";

import { AskCard, PasteCard } from "@/components/bring-over/ask-and-paste";
import { LastImport } from "@/components/bring-over/last-import";
import { ReviewLines } from "@/components/bring-over/review-lines";
import { useShell } from "@/components/shell/shell-context";
import { back, go } from "@/lib/go";

/** A message from the phone names no computer: a Bot works only on the desktop app's. */
const unmarked = async () => ({});

/**
 * What another assistant knows about the person, brought over: a question to copy, its answer
 * pasted or added as a file, each line read before it is kept, and one undo for all of it.
 */
export default function BringOverScreen() {
  const { t } = useTranslation();
  const { roster } = useShell();
  const [picked, setPicked] = useState<string | null>(null);
  const over = useBringOver({
    mark: unmarked,
    open: (botId, topic) => go(`/bots/${botId}?topic=${encodeURIComponent(topic)}`),
  });
  const { state, review, needsBot } = over;

  const sorter =
    [picked, state.data?.draft?.botId, mainRosterRow(roster.rows)?.id]
      .map((id) => roster.rows.find((row) => row.id === id && row.can.message))
      .find((row) => row !== undefined) ?? roster.rows.find((row) => row.can.message);
  const takers = roster.rows.filter(
    ({ can }) => (!needsBot.manage || can.manage) && (!needsBot.assign || can.assign),
  );
  const wanted = picked ?? state.data?.draft?.botId ?? sorter?.id;
  const taker = takers.find((row) => row.id === wanted) ?? takers[0] ?? null;

  return (
    <Page
      title={t("bringOver.title")}
      intro={t("bringOver.intro")}
      onBack={() => back("/settings/memory")}
    >
      <LastImport over={over} />
      {state.isError && !state.data ? (
        <LoadError message={t("bringOver.loadFailed")} onRetry={() => void state.refetch()} />
      ) : null}
      {review ? (
        <>
          <ReviewLines
            over={over}
            review={review}
            bots={takers}
            taker={taker}
            onTaker={setPicked}
            sorter={sorter ?? null}
          />
          <Button testID="bring-over-back" variant="quiet" onPress={over.startOver}>
            {t("bringOver.startOver")}
          </Button>
        </>
      ) : state.isPending ? (
        <ListSkeleton />
      ) : (
        <>
          <AskCard />
          <PasteCard over={over} />
          <Text size="footnote" tone="ink-2" className="px-1">
            {t("bringOver.folders")}
          </Text>
        </>
      )}
    </Page>
  );
}
