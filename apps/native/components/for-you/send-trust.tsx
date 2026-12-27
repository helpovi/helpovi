import type { SendSuggestion } from "@novogent/api/schemas/send-trust";
import { useSendSuggestion } from "@novogent/core/queries";
import { Send } from "lucide-react-native";

import { useBotNames } from "@/components/company/rule-change";

import { NoticeCard } from "./notice-card";
import { YesNo } from "./yes-no";

/** The ways of sending the counts speak for letting go, or for holding again, one card each. */
export function SendSuggestions({ suggestions }: { suggestions: readonly SendSuggestion[] }) {
  return suggestions.map((each) => (
    <SuggestionCard key={`${each.kind}:${each.botId}:${each.way}`} suggestion={each} />
  ));
}

function SuggestionCard({ suggestion }: { suggestion: SendSuggestion }) {
  const { title, line, yes, no, busy, answer } = useSendSuggestion(
    suggestion,
    useBotNames()(suggestion.botId),
  );
  return (
    <NoticeCard
      testID={`send-trust-${suggestion.kind}`}
      tone={suggestion.kind === "hold" ? "warning" : "info"}
      icon={Send}
      title={title}
      lines={[line]}
      actions={<YesNo yes={yes} no={no} busy={busy} answer={answer} />}
    />
  );
}
