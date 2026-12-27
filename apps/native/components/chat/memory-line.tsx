import type { NotesOfReply } from "@novogent/core";
import { ReplyNotesContext, useUndoWrote, useWroteWords } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Brain, BrainCog } from "lucide-react-native";
import { useContext, useState } from "react";
import { View } from "react-native";

import { MemorySheet } from "./memory-sheet";
import { QuietLine } from "./quiet-line";

/**
 * Under a reply: how many remembered facts the Bot was given for it, and what it remembered while
 * it answered, with an undo. Each line opens the facts, to read, correct or forget them.
 */
export function MemoryLines({ replyId, botName }: { replyId: string; botName: string }) {
  const notes = useContext(ReplyNotesContext)?.byReply.get(replyId);
  return notes ? <Lines replyId={replyId} notes={notes} botName={botName} /> : null;
}

function Lines({
  replyId,
  notes: { used, wrote },
  botName,
}: {
  replyId: string;
  notes: NotesOfReply;
  botName: string;
}) {
  const { t } = useTranslation();
  const wroteWords = useWroteWords();
  const [open, setOpen] = useState(false);
  // What the sheet shows stays while it leaves.
  const [shown, setShown] = useState<{ kind: "used" | "wrote"; late: boolean } | null>(null);
  const show = (kind: "used" | "wrote", late = false) => {
    setShown({ kind, late });
    setOpen(true);
  };
  const { busy, undo } = useUndoWrote(() => show("wrote", true));
  const [only] = wrote.length === 1 ? wrote : [];
  return (
    <View testID="memory-lines" className="items-start">
      {used ? (
        <QuietLine testID="memory-used" icon={Brain} onPress={() => show("used")}>
          {t("chat.memory.used", { count: used.count })}
        </QuietLine>
      ) : null}
      {wrote.length > 0 ? (
        <View className="max-w-full flex-row flex-wrap items-center gap-x-2">
          <QuietLine testID="memory-wrote" icon={BrainCog} onPress={() => show("wrote")}>
            {only ? wroteWords(only) : t("chat.memory.wrote", { count: wrote.length })}
          </QuietLine>
          {only && only.state === "latest" ? (
            <Button
              size="sm"
              testID="undo-remembered"
              accessibilityLabel={`${t("memory.undo")}, ${wroteWords(only)}`}
              busy={busy !== null}
              onPress={() => undo(only.change)}
            >
              {t("memory.undo")}
            </Button>
          ) : null}
        </View>
      ) : null}
      {shown ? (
        <MemorySheet
          open={open}
          onOpenChange={setOpen}
          replyId={replyId}
          botName={botName}
          kind={shown.kind}
          wrote={shown.kind === "wrote" ? wrote : []}
          notes={shown.kind === "wrote" ? wrote.map(({ id }) => id) : used ? [used.id] : []}
          late={shown.late}
        />
      ) : null}
    </View>
  );
}
