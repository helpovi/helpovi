import type { MemoryServiceStatus } from "@helpovi/api/schemas/memory";
import {
  MEMORY_PLACES,
  memoryTroubleStep,
  useMemoryService,
  useMemoryStart,
  useMemoryTroubleText,
} from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { Notice } from "@helpovi/ui-native/components/states";
import { Text } from "@helpovi/ui-native/components/text";
import { BrainCog } from "lucide-react-native";
import type { ReactNode } from "react";
import { View } from "react-native";

import { go } from "@/lib/go";

import { MemoryModels } from "./memory-models";

/**
 * Why a memory that is on does not work, and what an owner does about it: one press, the page that
 * settles it, or the setting itself right below (`connect` is the form for its address and keys).
 */
export function MemoryTrouble({
  service,
  owner,
  connect,
}: {
  service: MemoryServiceStatus;
  owner: boolean;
  connect: ReactNode;
}) {
  const { t } = useTranslation();
  const text = useMemoryTroubleText(service);
  const step = owner ? memoryTroubleStep(service) : null;
  if (!text) return null;
  const action =
    step === "accounts" || step === "budget" ? (
      <Button size="sm" onPress={() => go(MEMORY_PLACES[step])}>
        {t(`memory.trouble.open.${step}`)}
      </Button>
    ) : step === "check" ? (
      <CheckAgain />
    ) : step === "start" ? (
      <StartAgain />
    ) : null;
  return (
    <>
      <View testID="memory-trouble">
        <Notice tone="warning" icon={BrainCog} action={action}>
          {text}
        </Notice>
      </View>
      {step === "models" ? <MemoryModels /> : step === "connect" ? connect : null}
    </>
  );
}

function CheckAgain() {
  const { t } = useTranslation();
  const service = useMemoryService();
  return (
    <Button size="sm" busy={service.isFetching} onPress={() => void service.refetch()}>
      {t("memory.host.check")}
    </Button>
  );
}

function StartAgain() {
  const { t } = useTranslation();
  const { busy, step, problem, start } = useMemoryStart();
  return (
    <View className="gap-2">
      <Button testID="memory-start" size="sm" busy={busy} onPress={start}>
        {t("memory.trouble.start")}
      </Button>
      {step ? (
        <Text size="footnote" tone="ink-2" accessibilityLiveRegion="polite">
          {step}
        </Text>
      ) : null}
      {problem ? (
        <Text size="footnote" tone="danger" accessibilityRole="alert">
          {problem}
        </Text>
      ) : null}
    </View>
  );
}
