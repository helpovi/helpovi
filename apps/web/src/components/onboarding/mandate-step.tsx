import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui/components/button";
import { CheckCheck, CreditCard, Eye, GraduationCap } from "lucide-react";
import type { CSSProperties } from "react";

import { ListGroup, Row, Tile } from "@/components/settings/list";

import { StepFrame } from "./step";

const PARTS = [
  ["works", CheckCheck],
  ["looks", Eye],
  ["learns", GraduationCap],
  ["money", CreditCard],
] as const;

const rise = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

/** The owner's one answer to whether Bots work without asking, with all that a yes covers. */
export function MandateStep({ onAnswer }: { onAnswer: (yes: boolean) => void }) {
  const { t } = useTranslation();
  return (
    <StepFrame title={t("onboarding.mandate.title")} body={t("onboarding.mandate.body")}>
      <div className="ng-onboarding-rise" style={rise(100)}>
        <ListGroup size="lg">
          {PARTS.map(([part, Icon]) => (
            <Row
              key={part}
              icon={
                <Tile>
                  <Icon />
                </Tile>
              }
              title={t(`onboarding.mandate.${part}.title`)}
              subtitle={t(`onboarding.mandate.${part}.body`)}
              wrap
            />
          ))}
        </ListGroup>
      </div>
      <div className="ng-onboarding-rise mt-auto space-y-2 pt-8 md:pt-10" style={rise(150)}>
        <Button variant="primary" size="lg" name="mandate-yes" onClick={() => onAnswer(true)}>
          {t("onboarding.mandate.yes")}
        </Button>
        <Button variant="secondary" size="lg" name="mandate-no" onClick={() => onAnswer(false)}>
          {t("onboarding.mandate.no")}
        </Button>
      </div>
    </StepFrame>
  );
}
