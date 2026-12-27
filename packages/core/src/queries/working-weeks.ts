import type { WorkingWeek } from "@novogent/api/schemas/working-weeks";
import { WORKING_WEEKS } from "@novogent/api/schemas/working-weeks";
import { useTranslation } from "@novogent/i18n";
import { useQuery } from "@tanstack/react-query";

import { dateFormat } from "../index.ts";
import { useApi } from "./api.ts";
import type { SpendDay } from "./budget.ts";
import { useCompanyZone } from "./clock.ts";

const LINES = [
  "questions",
  "agreed",
  "returned",
  "unconfirmed",
  "wentOn",
] as const satisfies (keyof WorkingWeek)[];

/**
 * Week by week, how much a Bot asked and how its work held, or all Bots together without `botId`:
 * one line for each count with its bars. Null for all but owners, while it is read, and while there
 * is nothing to count.
 */
export function useWorkingWeeks(botId?: string) {
  const { t, i18n } = useTranslation();
  const { orpc } = useApi();
  const zone = useCompanyZone();
  const access = useQuery({ ...orpc.access.status.queryOptions(), meta: { ownErrorState: true } });
  const owner = access.data?.superadmin === true;
  const { data: weeks } = useQuery({
    ...orpc.company.workingWeeks.queryOptions({ input: botId ? { botId } : {} }),
    enabled: owner,
    meta: { ownErrorState: true },
  });
  const [first] = weeks ?? [];
  if (!owner || !weeks || !first) return null;
  if (weeks.every((week) => LINES.every((line) => week[line] === 0))) return null;
  // Weeks begin on the company's clock, so their first day is named on it.
  const days = dateFormat(i18n.language, { day: "numeric", month: "long", timeZone: zone });
  const numbers = new Intl.NumberFormat(i18n.language);
  return {
    title: t(botId ? "botPage.weeks.title" : "botPage.weeks.titleAll"),
    footer:
      weeks.length < WORKING_WEEKS
        ? t("botPage.weeks.footerSince", { day: days.format(first.start) })
        : t("botPage.weeks.footer"),
    lines: LINES.map((line) => {
      const counts = weeks.map((week) => week[line]);
      const last = counts.at(-2);
      return {
        line,
        title: t(`botPage.weeks.${line}`),
        now: numbers.format(counts.at(-1) ?? 0),
        last: last === undefined ? null : t("botPage.weeks.last", { count: last }),
        top: Math.max(...counts),
        label: t("botPage.weeks.chart", {
          counts: counts.map((count) => numbers.format(count)).join(", "),
        }),
        bars: weeks.map((week, index): SpendDay => ({
          day: String(week.start),
          cost: week[line],
          today: index === weeks.length - 1,
          title: `${days.format(week.start)}: ${numbers.format(week[line])}`,
        })),
      };
    }),
  };
}
