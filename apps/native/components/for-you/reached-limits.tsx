import { limitStanding } from "@novogent/core";
import { type ReachedLimit, useReachedLimit } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { CircleAlert } from "lucide-react-native";

import { useBotNames } from "@/components/company/rule-change";
import { go } from "@/lib/go";

import { NoticeCard } from "./notice-card";
import { RemoveItem } from "./put-off";

/**
 * The limits on work that hold routines and tasks back now, one card each: which work used most,
 * when it goes on by itself, and the press that lets it go on today.
 */
export function ReachedLimits({ limits }: { limits: readonly ReachedLimit[] }) {
  return limits.map((limit) => (
    <ReachedCard key={`${limit.of}:${limit.botId ?? limit.team ?? "company"}`} limit={limit} />
  ));
}

/** A removed limit, named by whose it is. */
export function LimitTitle({ limit }: { limit: ReachedLimit }) {
  return useLimitWords(limit).title;
}

const useLimitWords = (limit: ReachedLimit) => useReachedLimit(limit, useBotNames());

function ReachedCard({ limit }: { limit: ReachedLimit }) {
  const { t } = useTranslation();
  const { title, lines, allowLabel, allowing, allow, opens } = useLimitWords(limit);
  return (
    <NoticeCard
      testID={`limit-${limit.of}`}
      tone="warning"
      icon={CircleAlert}
      title={title}
      lines={lines}
      actions={
        <>
          <Button testID="allow-more" size="sm" variant="primary" busy={allowing} onPress={allow}>
            {allowLabel}
          </Button>
          {opens ? (
            <Button
              testID="open-work"
              size="sm"
              onPress={() =>
                go(
                  opens.kind === "routine"
                    ? `/bots/${opens.botId}/routines/${encodeURIComponent(opens.id)}`
                    : `/board/${encodeURIComponent(opens.id)}`,
                )
              }
            >
              {t(
                opens.kind === "routine"
                  ? "company.budget.limits.card.openRoutine"
                  : "company.budget.limits.card.openCard",
              )}
            </Button>
          ) : null}
          <Button size="sm" onPress={() => go("/company/budget")}>
            {t("company.budget.limits.card.change")}
          </Button>
          <RemoveItem size="sm" standing={limitStanding(limit)} />
        </>
      }
    />
  );
}
