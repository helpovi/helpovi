import type { MemoryServiceStatus } from "@helpovi/api/schemas/memory";
import {
  MEMORY_PLACES,
  memoryTroubleStep,
  useMemoryStart,
  useMemoryTroubleText,
} from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button, buttonVariants } from "@helpovi/ui/components/button";
import { Link } from "@tanstack/react-router";
import { BrainCog } from "lucide-react";
import type { ReactNode } from "react";

import { Notice } from "@/components/states";

import { MemoryModels } from "./memory-models";
import { useMemoryService } from "./use-memory-service";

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
  if (step === "start") return <StartAgain text={text} />;
  const action =
    step === "accounts" || step === "budget" ? (
      <Link to={MEMORY_PLACES[step]} className={buttonVariants({ size: "sm" })}>
        {t(`memory.trouble.open.${step}`)}
      </Link>
    ) : step === "check" ? (
      <CheckAgain />
    ) : null;
  return (
    <>
      <Notice id="memory-trouble" tone="warning" icon={<BrainCog />} action={action}>
        {text}
      </Notice>
      {step === "models" ? <MemoryModels /> : step === "connect" ? connect : null}
    </>
  );
}

function CheckAgain() {
  const { t } = useTranslation();
  const service = useMemoryService();
  return (
    <Button size="sm" busy={service.isFetching} onClick={() => void service.refetch()}>
      {t("memory.host.check")}
    </Button>
  );
}

function StartAgain({ text }: { text: string }) {
  const { t } = useTranslation();
  const { busy, step, problem, start } = useMemoryStart();
  return (
    <Notice
      id="memory-trouble"
      tone="warning"
      icon={<BrainCog />}
      action={
        <Button id="memory-start" size="sm" busy={busy} onClick={start}>
          {t("memory.trouble.start")}
        </Button>
      }
    >
      <p>{text}</p>
      {step ? (
        <p role="status" className="text-footnote text-ink-2">
          {step}
        </p>
      ) : null}
      {problem ? (
        <p role="alert" className="text-footnote text-danger">
          {problem}
        </p>
      ) : null}
    </Notice>
  );
}
