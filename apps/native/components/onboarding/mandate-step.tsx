import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { ListGroup, Row, Tile } from "@helpovi/ui-native/components/list";
import { CheckCheck, CreditCard, Eye, GraduationCap } from "lucide-react-native";
import { View } from "react-native";

import { Moment } from "./moment";
import { StepFrame } from "./step";

const PARTS = [
  ["works", CheckCheck],
  ["looks", Eye],
  ["learns", GraduationCap],
  ["money", CreditCard],
] as const;

/** The owner's one answer to whether Bots work without asking, with all that a yes covers. */
export function MandateStep({ onAnswer }: { onAnswer: (yes: boolean) => void }) {
  const { t } = useTranslation();
  return (
    <StepFrame
      title={t("onboarding.mandate.title")}
      body={t("onboarding.mandate.body")}
      footer={
        <View className="gap-2">
          <Button testID="mandate-yes" variant="primary" size="lg" onPress={() => onAnswer(true)}>
            {t("onboarding.mandate.yes")}
          </Button>
          <Button testID="mandate-no" variant="secondary" size="lg" onPress={() => onAnswer(false)}>
            {t("onboarding.mandate.no")}
          </Button>
        </View>
      }
    >
      <Moment delay={100}>
        <ListGroup>
          {PARTS.map(([part, icon]) => (
            <Row
              key={part}
              leading={<Tile icon={icon} />}
              title={t(`onboarding.mandate.${part}.title`)}
              subtitle={t(`onboarding.mandate.${part}.body`)}
            />
          ))}
        </ListGroup>
      </Moment>
    </StepFrame>
  );
}
