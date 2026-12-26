import type { Claim, ClaimState } from "@novogent/api/schemas/claims";

const WEAKEST: readonly ClaimState[] = ["unconfirmed", "script", "proven"];

/** What one quiet mark says of a whole text: the state of its weakest claim, null without one. */
export const weakestClaim = (claims: readonly Claim[] | undefined): ClaimState | null =>
  WEAKEST.find((state) => claims?.some((claim) => claim.state === state)) ?? null;
