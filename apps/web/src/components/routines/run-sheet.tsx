import type { ListedRun } from "@novogent/api/schemas/routines";
import { previewPaths } from "@novogent/core";
import { runAt } from "@novogent/core/queries";

import { Sheet } from "@/components/bot-page/sheet";
import { PreviewProvider } from "@/components/chat/preview-card";

import { RunDetail } from "./run-detail";

/** One run read in full, with the pages and views its result shows. */
export function RunFull({
  run,
  botName,
  heading,
  own,
}: {
  run: ListedRun;
  botName: string;
  /** False where the routine's name already heads what holds it. */
  heading: boolean;
  own?: boolean;
}) {
  return (
    <PreviewProvider
      value={{
        botId: run.botId,
        botName,
        onSend: null,
        paths: previewPaths([run.previews]),
        reports: false,
        version: 0,
      }}
    >
      <RunDetail
        name={run.routine}
        at={runAt(run)}
        text={run.output}
        run={run}
        botName={botName}
        heading={heading}
        own={own}
      />
    </PreviewProvider>
  );
}

/** A run opened over the list it is in. */
export function RunSheet({
  run,
  botName,
  own,
  onClose,
}: {
  run: ListedRun | null;
  botName: string;
  own?: boolean;
  onClose: () => void;
}) {
  return (
    <Sheet
      open={run !== null}
      onOpenChange={(next) => !next && onClose()}
      title={run?.routine ?? ""}
      width="wide"
    >
      {run ? <RunFull run={run} botName={botName} heading={false} own={own} /> : null}
    </Sheet>
  );
}
