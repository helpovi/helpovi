import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui/components/button";
import { cn } from "@helpovi/ui/lib/utils";
import { ChevronDown } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

/**
 * What Helpovi proposes or only tells, and nobody waits on: folded to how many there are, and left
 * out of the count on the tab. Nothing while there is none.
 */
export function Suggestions({ count, children }: { count: number; children: ReactNode }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const listId = useId();
  if (count === 0) return null;
  return (
    <section data-suggestions={count}>
      <Button
        variant="accent"
        size="sm"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((was) => !was)}
      >
        {t("shell.forYou.suggestions", { count })}
        <ChevronDown aria-hidden className={cn("transition-transform", open && "rotate-180")} />
      </Button>
      <div id={listId} hidden={!open} className="mt-2">
        <div className="flex flex-col gap-4">{children}</div>
      </div>
    </section>
  );
}
