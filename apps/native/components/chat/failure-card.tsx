import type { TurnFailure } from "@novogent/api/schemas/turn-failure";
import { useReplyFailure } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Notice } from "@novogent/ui-native/components/states";
import { CircleAlert } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { useBotRights } from "@/components/bot-page/rights";
import { go } from "@/lib/go";

import { SignInHere } from "./sign-in-here";

/**
 * A reply that failed: what happened in plain words, the action that fits the cause Hermes named,
 * for whoever may do it, and Try again. A cause Novogent does not know shows Hermes's own line.
 */
export function FailureCard({
  botId,
  topic,
  name,
  error,
  failure,
  onRetry,
  onModel,
}: {
  botId: string;
  topic: string | null;
  name: string;
  /** Hermes's own words for the failure. */
  error: string | undefined;
  /** The cause Hermes named; absent when it named none. */
  failure: TurnFailure | undefined;
  onRetry?: () => void;
  /** Opens the model picker. */
  onModel: () => void;
}) {
  const { t } = useTranslation();
  const { may } = useBotRights(botId);
  const [signing, setSigning] = useState<"closed" | "open" | "done">("closed");
  const { fix, why, detail, summarizing, summarized, summarizeFailed, summarize } = useReplyFailure(
    { botId, topic, error, failure },
  );
  const signs = fix === "signIn" || fix === "changeKey";
  const lines = [
    t("chat.failed", { name }),
    why,
    detail,
    signs && !may("owner") ? t(`chat.failure.owner.${fix}`) : null,
    signing === "done" ? t("chat.failure.signedIn") : null,
    summarizeFailed
      ? t("chat.info.summarizeFailed")
      : summarized
        ? t("chat.failure.summarized")
        : null,
  ].filter((each) => each !== null);
  const signsIn = signs && may("owner") && signing !== "done";
  const switches = fix !== null && fix !== "summarize" && may("manage");
  const shortens = fix === "summarize" && may("message") && !summarized;
  return (
    <View testID={`failure-${fix ?? "unknown"}`} className="gap-3">
      <Notice
        tone="danger"
        icon={CircleAlert}
        action={
          signsIn || switches || shortens || onRetry ? (
            <View className="flex-row flex-wrap gap-2">
              {signsIn ? (
                <Button
                  testID="failure-fix"
                  variant="primary"
                  onPress={() =>
                    fix === "signIn"
                      ? setSigning(signing === "open" ? "closed" : "open")
                      : go("/settings/models")
                  }
                  {...(fix === "signIn"
                    ? { accessibilityState: { expanded: signing === "open" } }
                    : {})}
                >
                  {t(`chat.failure.${fix}`)}
                </Button>
              ) : null}
              {switches ? (
                <Button testID="failure-model" onPress={onModel}>
                  {t("chat.failure.model")}
                </Button>
              ) : null}
              {shortens ? (
                <Button testID="failure-summarize" busy={summarizing} onPress={summarize}>
                  {t(summarizing ? "chat.info.summarizing" : "chat.info.summarize")}
                </Button>
              ) : null}
              {onRetry ? (
                <Button testID="failure-retry" onPress={onRetry} disabled={summarizing}>
                  {t("chat.tryAgain")}
                </Button>
              ) : null}
            </View>
          ) : null
        }
      >
        {lines.join("\n")}
      </Notice>
      {signing === "open" ? (
        <View testID="sign-in-here">
          <SignInHere botId={botId} onDone={() => setSigning("done")} />
        </View>
      ) : null}
    </View>
  );
}
