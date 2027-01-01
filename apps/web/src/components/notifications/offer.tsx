import { useTranslation } from "@helpovi/i18n";
import { hueForBot } from "@helpovi/tokens";
import { Button } from "@helpovi/ui/components/button";
import { useState } from "react";

import { BotFace } from "@/components/bot-face";
import { OfferCard } from "@/components/shell/offer-card";

import { deviceState, noteLanguageOf, turnOn, type DeviceState } from "./device";

export interface OfferBot {
  id: string;
  isDefault: boolean;
  hue: number | null;
}

/**
 * "Get notified when a Bot finishes?", asked in the app's own words before the browser asks in
 * its own: a small card under the pane's bar, whose buttons stay free, once, right after a reply lands. Allow asks the
 * browser and signs up; Not now remembers the answer on this browser.
 */
export function NotificationOffer({
  bot,
  onDone,
  onLater,
}: {
  bot: OfferBot;
  onDone: (result: { on: boolean; state: DeviceState }) => void;
  onLater: () => void;
}) {
  const { t, i18n } = useTranslation();
  const [asking, setAsking] = useState(false);
  const hue = hueForBot(bot);

  const allow = async () => {
    setAsking(true);
    const on = await turnOn(
      noteLanguageOf(i18n.language),
      t("notifications.settings.unknownDevice"),
    );
    setAsking(false);
    onDone({ on, state: deviceState() });
  };

  return (
    <OfferCard
      name="notifications"
      picture={<BotFace botId={bot.id} hue={hue} size={30} state="done" />}
      text={t("notifications.offer.text")}
    >
      <Button variant="quiet" name="later" onClick={onLater} disabled={asking}>
        {t("notifications.offer.later")}
      </Button>
      <Button variant="primary" name="allow" onClick={() => void allow()} busy={asking}>
        {t("notifications.offer.allow")}
      </Button>
    </OfferCard>
  );
}
