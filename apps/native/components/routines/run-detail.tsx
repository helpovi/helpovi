import type { ListedRun } from "@novogent/api/schemas/routines";
import {
  useChatWords,
  useOpenedResult,
  useRoutineWords,
  useRunAgain,
  useRunWords,
  useStopRun,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { ListGroup, Row } from "@novogent/ui-native/components/list";
import { Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { Play, Square, TriangleAlert } from "lucide-react-native";
import { View } from "react-native";

import { Markdown } from "@/components/chat/markdown";
import { ClaimsMark } from "@/components/claims-mark";
import { RunCost } from "@/components/company/work-cost";
import { SaveAs } from "@/components/files/save-as";
import { go, type Path } from "@/lib/go";

/**
 * One routine run read in full, in the chat's panel or over the list of runs: when it ran and how
 * long it took, what it waits on the person for, its whole result as the Bot wrote it, and the way
 * to run it again or open its routine. `text` stands in for the result of a run the chat holds a
 * result of but the list of runs no longer reaches.
 */
export function RunDetail({
  name,
  at,
  text,
  run,
  botName,
  heading = true,
  own = false,
  onGo = go,
}: {
  name: string;
  at: number | null;
  text: string | null;
  run: ListedRun | undefined;
  botName: string;
  /** False where the routine's name already heads what holds it, such as a sheet's title. */
  heading?: boolean;
  /** On the routine's own page, which it need not open. */
  own?: boolean;
  /** Opens a page; a sheet that holds this closes first. */
  onGo?: (path: Path) => void;
}) {
  const { t } = useTranslation();
  useOpenedResult(run);
  const words = useRoutineWords();
  const says = useRunWords();
  const { duration } = useChatWords();
  const again = useRunAgain();
  const stopping = useStopRun();
  const when = run ? (run.endedAt ?? run.startedAt) : at;
  const took =
    run?.startedAt != null && run.endedAt != null && run.endedAt > run.startedAt
      ? t("chat.run.took", { duration: duration((run.endedAt - run.startedAt) / 1000) })
      : null;
  const output = run?.output ?? text;
  return (
    <View testID="run-detail" className="gap-5">
      <View className="gap-1">
        {heading ? (
          <Text size="title" accessibilityRole="header">
            {name}
          </Text>
        ) : null}
        <Text size="footnote" tone="ink-2" className="tabular-nums">
          {[
            when !== null
              ? t("chat.run.meta", { bot: botName, when: words.momentOfRun(run, when) })
              : botName,
            took,
            run ? says.late(run) : null,
            run ? says.wentOn(run) : null,
          ]
            .filter(Boolean)
            .join(" · ")}
          {run ? <RunCost run={run} /> : null}
        </Text>
      </View>

      {run?.outcome === "failed" ? (
        <Notice tone="danger" icon={TriangleAlert}>
          {[
            t(run.refused ? "chat.run.refused" : "chat.run.failed"),
            ...(run.reason ? [says.instead(run)] : []),
          ].join("\n")}
        </Notice>
      ) : null}

      {run?.outcome === "undelivered" || (run?.outcome === "cut" && output) ? (
        <Notice tone="warning" icon={TriangleAlert}>
          {t(`routines.runs.${run.outcome}`)}
        </Notice>
      ) : null}

      {run && run.decisions.length > 0 ? (
        <ListGroup title={t("chat.run.waiting")}>
          {run.decisions.map((decision) => (
            <Row
              key={decision.id}
              title={decision.title || t("chat.run.untitled")}
              subtitle={decision.pending ? undefined : t("chat.run.decided")}
              leading={
                <View
                  className={`size-2 rounded-full ${decision.pending ? "bg-warning" : "bg-fill-3"}`}
                />
              }
              opens
              onPress={() => onGo(`/company/decisions/${decision.id}`)}
            />
          ))}
        </ListGroup>
      ) : null}

      <View className="gap-2">
        <View className="flex-row items-center justify-between gap-3">
          <Text size="footnote" tone="ink-2" strong accessibilityRole="header" className="shrink">
            {t("chat.run.result")}
          </Text>
          {output ? <SaveAs look="icon" size="sm" source={{ name, text: output }} /> : null}
        </View>
        {output ? (
          <>
            <Markdown text={output} at={when} />
            <ClaimsMark claims={run?.claims} botName={botName} />
          </>
        ) : (
          <Text size="subhead" tone="ink-2">
            {run?.outcome === "quiet"
              ? t("routines.runs.quietLine")
              : run
                ? run.outcome === "failed"
                  ? t("chat.run.noResult")
                  : says.instead(run)
                : t("chat.run.gone")}
          </Text>
        )}
      </View>

      {run ? (
        <View className="flex-row flex-wrap gap-2 border-t border-line pt-4">
          {run.outcome === "running" ? (
            <Button
              testID="run-stop"
              icon={Square}
              busy={stopping.pending(run)}
              onPress={() => stopping.stop(run)}
            >
              {t("routines.detail.stop")}
            </Button>
          ) : (
            <Button
              testID="run-again"
              icon={Play}
              busy={again.pending(run)}
              onPress={() => again.start(run)}
            >
              {t(run.outcome === "missed" ? "routines.runs.runMissed" : "chat.run.runAgain")}
            </Button>
          )}
          {own ? null : (
            <Button
              testID="run-routine"
              onPress={() => onGo(`/bots/${run.botId}/routines/${run.routineId}`)}
            >
              {t("chat.run.openRoutine")}
            </Button>
          )}
        </View>
      ) : null}
    </View>
  );
}
