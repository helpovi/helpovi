import type { DecideAloneOffer } from "@novogent/api/schemas/decide-alone";
import { useDecideAloneOffer } from "@novogent/core/queries";
import { Button } from "@novogent/ui/components/button";
import { Signpost } from "lucide-react";

import { Notice } from "@/components/states";
import { useBotNames } from "@/lib/use-bot-names";

/** The kinds of question a Bot may be left to decide, one card each with what speaks for it. */
export function DecideAloneOffers({ offers }: { offers: readonly DecideAloneOffer[] }) {
  if (offers.length === 0) return null;
  return (
    <ul id="for-you-decide-alone" className="flex flex-col gap-3">
      {offers.map((each) => (
        <li key={each.id}>
          <OfferCard offer={each} />
        </li>
      ))}
    </ul>
  );
}

function OfferCard({ offer }: { offer: DecideAloneOffer }) {
  const botName = useBotNames();
  const { title, line, questions, reach, yes, no, busy, answer } = useDecideAloneOffer(
    offer,
    botName(offer.botId),
  );
  return (
    <Notice icon={<Signpost />} data-decide-alone={offer.id} data-bot={offer.botId}>
      <h2 className="font-medium">{title}</h2>
      <p className="mt-0.5 text-pretty text-ink-2">{line}</p>
      <ul className="mt-2 flex flex-col gap-1.5">
        {questions.map(({ title: asked, decided, at }) => (
          <li key={at} className="break-words">
            <span className="text-ink-2">{asked}</span> <span>{decided}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-pretty break-words text-ink-2">{reach}</p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="primary"
          data-action="yes"
          disabled={busy}
          onClick={() => answer(true)}
        >
          {yes}
        </Button>
        <Button size="sm" data-action="no" disabled={busy} onClick={() => answer(false)}>
          {no}
        </Button>
      </div>
    </Notice>
  );
}
