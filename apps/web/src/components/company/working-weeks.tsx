import { useWorkingWeeks } from "@novogent/core/queries";

import { SpendBars } from "@/components/company/budget";
import { ListGroup, Row } from "@/components/settings/list";

/**
 * Whether a Bot asks less and finishes more, week by week, or all Bots together without `botId`.
 * Only owners see it, and only once there is something to count.
 */
export function WorkingWeeks({ botId }: { botId?: string }) {
  const weeks = useWorkingWeeks(botId);
  if (!weeks) return null;
  return (
    <div data-working-weeks={botId ?? "all"}>
      <ListGroup title={weeks.title} footer={weeks.footer}>
        {weeks.lines.map(({ line, title, now, last, top, label, bars }) => (
          <Row
            key={line}
            id={`weeks-${line}`}
            title={title}
            subtitle={last}
            wrap
            trailing={
              <span className="flex shrink-0 items-center gap-3">
                <span className="w-16">
                  <SpendBars days={bars} top={top} label={label} className="h-7" />
                </span>
                <span data-now className="min-w-6 text-end text-body font-medium tabular-nums">
                  {now}
                </span>
              </span>
            }
          />
        ))}
      </ListGroup>
    </div>
  );
}
