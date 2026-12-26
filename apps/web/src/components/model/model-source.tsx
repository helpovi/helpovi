import { useModelSourceLine } from "@novogent/core/queries";
import { cn } from "@novogent/ui/lib/utils";

const LINE = "mt-1.5 max-w-80 text-footnote text-pretty text-ink-2";

/** Under a Bot's model: whether it is the Bot's own, its team's or the workspace's. */
export function ModelSource({ botId, isDefault }: { botId: string; isDefault: boolean }) {
  const line = useModelSourceLine(botId);
  // Its place is kept while it is read, or the whole page would move down under the person's finger.
  // A default Bot is usually the main one, which has no such line.
  if (line === undefined && !isDefault)
    return (
      <p aria-hidden className={LINE}>
        &nbsp;
      </p>
    );
  return line ? (
    <p data-model-source className={cn(LINE, "animate-fade")}>
      {line}
    </p>
  ) : null;
}
