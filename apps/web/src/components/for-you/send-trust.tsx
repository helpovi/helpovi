import type { SendSuggestion } from "@novogent/api/schemas/send-trust";
import { useSendSuggestion } from "@novogent/core/queries";
import { Send } from "lucide-react";

import { Notice } from "@/components/states";
import { useBotNames } from "@/lib/use-bot-names";

import { YesNo } from "./yes-no";

/** The ways of sending the counts speak for letting go, or for holding again, one card each. */
export function SendSuggestions({ suggestions }: { suggestions: readonly SendSuggestion[] }) {
  if (suggestions.length === 0) return null;
  return (
    <ul id="for-you-send-trust" className="flex flex-col gap-3">
      {suggestions.map((each) => (
        <li key={`${each.kind}:${each.botId}:${each.way}`}>
          <SuggestionCard suggestion={each} />
        </li>
      ))}
    </ul>
  );
}

function SuggestionCard({ suggestion }: { suggestion: SendSuggestion }) {
  const botName = useBotNames();
  const { title, line, yes, no, busy, answer } = useSendSuggestion(
    suggestion,
    botName(suggestion.botId),
  );
  return (
    <Notice
      tone={suggestion.kind === "hold" ? "warning" : "info"}
      icon={<Send />}
      data-send-trust={suggestion.kind}
      data-bot={suggestion.botId}
    >
      <h2 className="font-medium">{title}</h2>
      <p className="mt-0.5 text-pretty break-words text-ink-2">{line}</p>
      <YesNo yes={yes} no={no} busy={busy} answer={answer} />
    </Notice>
  );
}
