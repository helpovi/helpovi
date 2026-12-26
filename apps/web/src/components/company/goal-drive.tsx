import type { GoalView } from "@novogent/api/schemas/goals";
import { useGoalStep, useLeaveGoal } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui/components/button";
import { Link } from "@tanstack/react-router";
import { CircleAlert } from "lucide-react";

import { Notice } from "@/components/states";
import { useBotNames } from "@/lib/use-bot-names";

/** Takes a goal over, or gives it back to the Bots. */
export function LeaveGoal({ goal, left }: { goal: { id: string; title: string }; left: boolean }) {
  const { t } = useTranslation();
  const { pending, leave } = useLeaveGoal(goal.id);
  return (
    <Button
      size="sm"
      data-action={left ? "give-goal-back" : "leave-goal"}
      busy={pending}
      onClick={() => leave(!left)}
    >
      {t(left ? "company.goals.step.giveBack" : "company.goals.step.leave")}
      <span className="sr-only"> {goal.title}</span>
    </Button>
  );
}

/**
 * Who finds the goal's next step, at the foot of its figures: the Bot that looks for it, the date it
 * waits for, the person who took it over, or that nobody found one. A goal nobody said the good way
 * of has no such line, since nothing can tell that it is behind.
 */
export function GoalStep({ goal }: { goal: GoalView }) {
  const { t } = useTranslation();
  const { tone, title, detail, cardId } = useGoalStep()(goal, useBotNames());
  if (goal.kind === null) return null;
  const action = <LeaveGoal goal={goal} left={tone === "left"} />;
  if (tone === "stopped")
    return (
      <Notice tone="warning" icon={<CircleAlert />} className="mt-4" data-goal-step={tone}>
        <p className="font-medium">{title}</p>
        <p className="mt-0.5 text-ink-2">{detail}</p>
        <div className="mt-2.5">{action}</div>
      </Notice>
    );
  return (
    <div
      data-goal-step={tone}
      className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line pt-3.5"
    >
      <div className="min-w-0 flex-1 basis-48 text-footnote text-pretty break-words compact:text-subhead">
        <p className={tone === "idle" ? "text-ink-2" : undefined}>{title}</p>
        {detail ? <p className="text-ink-2">{detail}</p> : null}
        {cardId ? (
          <Link
            to="/board/$cardId"
            params={{ cardId }}
            data-action="open-goal-look"
            className="inline-flex min-h-6 items-center underline underline-offset-2"
          >
            {t("company.goals.step.open")}
          </Link>
        ) : null}
      </div>
      <span className="ms-auto">{action}</span>
    </div>
  );
}
