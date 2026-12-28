import type { Failure } from "@helpovi/core";
import { useTranslation } from "@helpovi/i18n";

import { LoadError } from "@/components/states";

export { type Failure, failureOf } from "@helpovi/core";

/** What went wrong and the one thing to do about it, in the Bot's face. */
export function LoadProblem({
  botId,
  failure,
  message,
  onRetry,
}: {
  botId: string;
  failure: Failure;
  /** Shown for a failure that is not about reaching the server or Hermes. */
  message: string;
  onRetry: () => void;
}) {
  const { t } = useTranslation();
  const text =
    failure === "unreachable"
      ? t("knowledge.unreachable")
      : failure === "offline"
        ? t("knowledge.offline")
        : message;
  return (
    <LoadError
      botId={botId}
      face={failure === "error" ? "error" : "offline"}
      message={text}
      onRetry={onRetry}
    />
  );
}
