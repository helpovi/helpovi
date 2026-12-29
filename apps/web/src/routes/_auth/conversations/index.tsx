import { createFileRoute } from "@tanstack/react-router";

import { OwnerReadsScreen } from "@/components/owner-reads/list-screen";

interface Search {
  person?: string | undefined;
  bot?: string | undefined;
}

const named = (value: unknown) =>
  typeof value === "string" && value !== "" && value.length <= 200 ? value : undefined;

export const Route = createFileRoute("/_auth/conversations/")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    person: named(search.person),
    bot: named(search.bot),
  }),
  component: ConversationsRoute,
});

function ConversationsRoute() {
  const { person, bot } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <OwnerReadsScreen
      filter={{ person: person ?? null, bot: bot ?? null }}
      onFilter={(next) =>
        void navigate({
          search: { person: next.person ?? undefined, bot: next.bot ?? undefined },
          replace: true,
        })
      }
    />
  );
}
