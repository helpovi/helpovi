import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import type { BotLeads } from "../index.ts";
import { useApi } from "./api.ts";

/** Which Bot leads which, from the organization chart as this person may see it. */
export function useBotLeads(): BotLeads {
  const { orpc } = useApi();
  const { data, isPending } = useQuery({
    ...orpc.organization.chart.queryOptions(),
    meta: { ownErrorState: true },
  });
  const leads = useMemo(() => {
    const members = new Map(data?.members.map((member) => [member.key, member]));
    return new Map(
      [...members.values()].flatMap((member): [string, string][] => {
        const lead = member.reportsTo ? members.get(member.reportsTo) : undefined;
        return member.kind === "bot" && lead?.kind === "bot" ? [[member.ref, lead.ref]] : [];
      }),
    );
  }, [data]);
  return useMemo(() => ({ leads, leadsKnown: !isPending }), [leads, isPending]);
}
