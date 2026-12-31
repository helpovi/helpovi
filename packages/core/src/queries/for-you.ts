import { useQuery } from "@tanstack/react-query";

import type { AccessRequestsState } from "../messaging/index.ts";
import {
  askStanding,
  cardStanding,
  decisionStanding,
  requestStanding,
} from "../company/put-off.ts";
import { openCards } from "../company/open-questions.ts";
import { groupWaits } from "../groups/asks.ts";
import type { GroupsState } from "../groups/use-groups.ts";
import type { RosterState } from "../react/use-roster.ts";
import type { WaitingCard } from "../roster.ts";
import { useApi } from "./api.ts";
import { useUnread } from "./failures.ts";
import { useHubBoard } from "./hub-board.ts";
import { useOpenQuestions } from "./open-questions.ts";
import { usePutOffs } from "./put-off.ts";

/** The parts of a frame's shared state that For you reads. */
export interface WaitingShell {
  roster: RosterState;
  groups: Pick<GroupsState, "groups">;
  access: AccessRequestsState;
}

/**
 * Whether something For you shows around its list could not be read, so that the page does not say
 * that nothing waits, with the press that reads it again; `reading` while they come in at first.
 */
export function useForYouUnread(): ReturnType<typeof useUnread> {
  const { orpc } = useApi();
  return useUnread([
    orpc.repairs.list.key(),
    orpc.repairs.openBrowsers.key(),
    orpc.repairs.fullDisk.key(),
    orpc.goals.stalled.key(),
    orpc.budget.limits.key(),
    orpc.budget.pleas.key(),
    orpc.budget.missed.key(),
    orpc.actions.repeats.key(),
    orpc.company.sendTrust.key(),
    orpc.company.decideAlone.key(),
    orpc.routineOffers.list.key(),
    orpc.memory.newShares.key(),
    orpc.reminders.list.key(),
    orpc.later.list.key(),
    orpc.colleagues.received.key(),
    orpc.mail.notices.key(),
    orpc.openQuestions.list.key(),
  ]);
}

/** What Bots ask the person: in their chats, in groups, and what stayed open after its time. */
export function useAskCards({
  roster,
  groups,
}: Pick<WaitingShell, "roster" | "groups">): WaitingCard[] {
  const open = useOpenQuestions();
  return [
    ...roster.waiting,
    ...groupWaits(groups.groups, roster.rows),
    ...openCards(open, roster.rows),
  ];
}

/**
 * What waits for the person, as For you lists it: the company decisions waiting for a person, each
 * Bot asking in its chat or in a group, each question a Bot went on without an answer to, each card
 * a Bot blocked on a person on the board, and each person asking to message a Bot. `count` is what
 * is still theirs to do, the number the For you tab carries; a request just allowed stays as its
 * receipt. Until `loading` is over and while `boardUnread` holds, an empty list does not mean that
 * nothing waits. What the person put off is in `away` instead, and counts again once it is back.
 */
export function useWaiting({ roster, groups, access }: WaitingShell) {
  const { orpc } = useApi();
  const decisions = useQuery({
    ...orpc.company.waiting.queryOptions(),
    meta: { ownErrorState: true },
  });
  const board = useHubBoard();
  const { loading, putOffs, split } = usePutOffs();
  const pending = split(decisions.data?.decisions ?? [], decisionStanding);
  const blocked = split(board.data?.blocked ?? [], cardStanding);
  const waiting = split(useAskCards({ roster, groups }), askStanding);
  const requests = split(access.requests, requestStanding);
  const open = requests.here.filter((request) => !request.allowed).length;
  return {
    decisions,
    loading: decisions.isPending || board.isPending || roster.status === "loading" || loading,
    boardUnread: board.data ? !board.data.boardRead : board.isError,
    pending: pending.here,
    blocked: blocked.here,
    waiting: waiting.here,
    requests: requests.here,
    away: {
      pending: pending.away,
      blocked: blocked.away,
      waiting: waiting.away,
      requests: requests.away,
    },
    putOffs,
    count: pending.here.length + waiting.here.length + blocked.here.length + open,
  };
}
