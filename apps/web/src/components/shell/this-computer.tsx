import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui/components/button";
import { useQuery } from "@tanstack/react-query";
import { Monitor } from "lucide-react";
import { useState } from "react";

import { askLater, mayBeHere, openHere, readThisComputer } from "@/lib/this-computer";

import { OfferCard } from "./offer-card";

/**
 * Offered to somebody who uses the server's own computer through the address for other devices:
 * one press opens the same page on this computer, signed in, where no internet is needed.
 */
export function ThisComputerOffer() {
  const { t } = useTranslation();
  const [asks] = useState(mayBeHere);
  const [step, setStep] = useState<"offer" | "opening" | "opened" | "failed" | "closed">("offer");
  const { data: origin } = useQuery({
    queryKey: ["this-computer"],
    queryFn: readThisComputer,
    enabled: asks,
    staleTime: Number.POSITIVE_INFINITY,
    retry: false,
  });
  if (!origin || step === "closed") return null;

  const close = () => {
    // After a move the next visit through the tunnel offers it again.
    if (step !== "opened") askLater();
    setStep("closed");
  };
  const ended = step === "opened" || step === "failed";
  return (
    <OfferCard
      name="this-computer"
      picture={<Monitor className="size-6 shrink-0 text-ink-2" strokeWidth={2} aria-hidden />}
      text={t(`shell.thisComputer.${step === "opening" ? "offer" : step}`)}
    >
      {ended ? (
        <Button variant="primary" name="done" onClick={close}>
          {t("shell.thisComputer.done")}
        </Button>
      ) : (
        <>
          <Button variant="quiet" name="later" onClick={close} disabled={step === "opening"}>
            {t("shell.thisComputer.later")}
          </Button>
          <Button
            variant="primary"
            name="open-here"
            busy={step === "opening"}
            onClick={() => {
              setStep("opening");
              void openHere(origin).then((came) => setStep(came ? "opened" : "failed"));
            }}
          >
            {t("shell.thisComputer.open")}
          </Button>
        </>
      )}
    </OfferCard>
  );
}
