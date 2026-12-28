import type { AppRouterClient } from "@helpovi/api/routers/index";

import { useCompanyTicks } from "./ticks.ts";

/** Calls `onChange` whenever a working rule is written, removed or settled. */
export function useRuleTicks({
  client,
  onChange,
}: {
  client: AppRouterClient;
  onChange: () => void;
}): void {
  useCompanyTicks({ client, topic: "rules", onChange });
}
