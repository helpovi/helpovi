import type { ListedRun } from "@novogent/api/schemas/routines";
import { previewPaths } from "@novogent/core";
import { runAt } from "@novogent/core/queries";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { useRef, useState } from "react";
import { View } from "react-native";

import { PreviewProvider } from "@/components/chat/preview-card";
import { go, type Path } from "@/lib/go";

import { RunDetail } from "./run-detail";

/** One run read in full, with the pages and views its result shows. */
export function RunFull({
  run,
  botName,
  heading,
  own,
  onGo,
}: {
  run: ListedRun;
  botName: string;
  /** False where the routine's name already heads what holds it. */
  heading: boolean;
  own?: boolean;
  /** Opens a page; a sheet that holds this closes first. */
  onGo?: (path: Path) => void;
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
        onGo={onGo}
      />
    </PreviewProvider>
  );
}

/** A run opened over the list it is in; `onGone` comes once the sheet has left the screen. */
export function RunSheet({
  run,
  botName,
  own,
  onGone,
}: {
  run: ListedRun | null;
  botName: string;
  /** On the routine's own page, which the run need not open. */
  own?: boolean;
  onGone: () => void;
}) {
  const [closing, setClosing] = useState(false);
  const leave = useRef<Path | null>(null);
  if (!run) return null;
  return (
    <Sheet
      open={!closing}
      onClose={() => setClosing(true)}
      onGone={() => {
        const to = leave.current;
        leave.current = null;
        setClosing(false);
        onGone();
        if (to) go(to);
      }}
      title={run.routine}
    >
      <View className="px-5">
        <RunFull
          run={run}
          botName={botName}
          heading={false}
          own={own}
          onGo={(path) => {
            leave.current = path;
            setClosing(true);
          }}
        />
      </View>
    </Sheet>
  );
}
