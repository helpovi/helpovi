import type { RoutineOffer } from "@novogent/api/schemas/routine-offers";
import { useRoutineOffer } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Icon } from "@novogent/ui-native/components/icon";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Text } from "@novogent/ui-native/components/text";
import { CalendarClock, ChevronDown, ChevronUp } from "lucide-react-native";
import { useState } from "react";

import { useBotNames } from "@/components/company/rule-change";
import { go } from "@/lib/go";

import { NoticeCard } from "./notice-card";

/** The routines Bots suggested, each with its time, its reason, Set it up and No, thanks. */
export function RoutineOffers({ offers }: { offers: readonly RoutineOffer[] }) {
  return offers.map((offer) => <OfferCard key={offer.id} offer={offer} />);
}

function OfferCard({ offer }: { offer: RoutineOffer }) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const { name, why, instruction, accounts, sends } = offer;
  const { when, busy, settingUp, setUp, decline } = useRoutineOffer(offer, ({ botId, routineId }) =>
    go(`/bots/${botId}/routines/${encodeURIComponent(routineId)}`),
  );
  return (
    <NoticeCard
      testID={`offer-${offer.id}`}
      icon={CalendarClock}
      before={t("readyJobs.offer.title", { bot: useBotNames()(offer.botId) })}
      title={name}
      lines={[why]}
      actions={
        <>
          <Button
            testID="set-up-offer"
            size="sm"
            variant="primary"
            busy={settingUp}
            disabled={busy}
            onPress={setUp}
          >
            {t("readyJobs.offer.setUp")}
          </Button>
          <Button testID="decline-offer" size="sm" disabled={busy} onPress={decline}>
            {t("readyJobs.offer.decline")}
          </Button>
        </>
      }
    >
      <Text size="footnote" tone="ink-2" className="mt-0.5">
        {[
          when,
          ...(accounts.length > 0
            ? [
                t("readyJobs.offer.accounts", {
                  accounts: new Intl.ListFormat(i18n.language).format(accounts),
                }),
              ]
            : []),
        ].join(" · ")}
      </Text>
      {sends ? (
        <Text size="footnote" tone="ink-2" className="mt-0.5">
          {t("readyJobs.offer.trial")}
        </Text>
      ) : null}
      <Pressable
        accessibilityState={{ expanded: open }}
        accessibilityLabel={t("readyJobs.offer.what")}
        onPress={() => setOpen((was) => !was)}
        className="min-h-11 flex-row items-center gap-1.5 self-start"
      >
        <Text size="footnote" tone="ink-2" strong className="shrink">
          {t("readyJobs.offer.what")}
        </Text>
        <Icon icon={open ? ChevronUp : ChevronDown} size={14} tone="ink-2" />
      </Pressable>
      {open ? <Text size="footnote">{instruction}</Text> : null}
    </NoticeCard>
  );
}
