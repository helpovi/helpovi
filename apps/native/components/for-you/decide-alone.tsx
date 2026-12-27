import type { DecideAloneOffer } from "@novogent/api/schemas/decide-alone";
import { useDecideAloneOffer } from "@novogent/core/queries";
import { Text } from "@novogent/ui-native/components/text";
import { Signpost } from "lucide-react-native";
import { View } from "react-native";

import { useBotNames } from "@/components/company/rule-change";

import { NoticeCard } from "./notice-card";
import { YesNo } from "./yes-no";

/** The kinds of question a Bot may be left to decide, one card each with what speaks for it. */
export function DecideAloneOffers({ offers }: { offers: readonly DecideAloneOffer[] }) {
  return offers.map((each) => <OfferCard key={each.id} offer={each} />);
}

function OfferCard({ offer }: { offer: DecideAloneOffer }) {
  const { title, line, questions, reach, yes, no, busy, answer } = useDecideAloneOffer(
    offer,
    useBotNames()(offer.botId),
  );
  return (
    <NoticeCard
      testID={`decide-alone-${offer.id}`}
      icon={Signpost}
      title={title}
      lines={[line]}
      actions={<YesNo yes={yes} no={no} busy={busy} answer={answer} />}
    >
      <View className="mt-2 gap-1.5">
        {questions.map(({ title: asked, decided, at }) => (
          <Text key={at} size="subhead" tone="ink-2">
            {asked} <Text size="subhead">{decided}</Text>
          </Text>
        ))}
      </View>
      <Text size="subhead" tone="ink-2" className="mt-2">
        {reach}
      </Text>
    </NoticeCard>
  );
}
