import type { Claim, ClaimState } from "@novogent/api/schemas/claims";
import { siteOf, weakestClaim } from "@novogent/core";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Icon } from "@novogent/ui-native/components/icon";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { Text } from "@novogent/ui-native/components/text";
import {
  CircleCheck,
  CircleQuestionMark,
  ExternalLink,
  Terminal,
  type LucideIcon,
} from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { QuietLine } from "@/components/chat/quiet-line";
import { openLink } from "@/lib/browser";
import { useSession } from "@/lib/session";

const ICON: Record<ClaimState, LucideIcon> = {
  proven: CircleCheck,
  script: Terminal,
  unconfirmed: CircleQuestionMark,
};

/**
 * Whether what a Bot says it did has a successful call behind it, as one quiet line under a reply, a
 * routine's result or a finished card. Pressed, it names each sentence with the call behind it, and
 * where a chat can go on, `onCheck` has the Bot look again.
 */
export function ClaimsMark({
  claims,
  botName,
  onCheck,
}: {
  claims: readonly Claim[] | undefined;
  botName: string;
  onCheck?: ((words: string[]) => void) | undefined;
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const state = weakestClaim(claims);
  if (!claims || !state) return null;
  const unproven = claims.filter((claim) => claim.state !== "proven");
  return (
    <>
      <QuietLine testID={`claims-${state}`} icon={ICON[state]} onPress={() => setOpen(true)}>
        {t(`claims.${state}`)}
      </QuietLine>
      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title={t(`claims.title.${state}`)}
        footer={
          onCheck && unproven.length > 0 ? (
            <Button
              testID="check-claims"
              size="lg"
              variant="primary"
              onPress={() => {
                setOpen(false);
                onCheck(unproven.map(({ words }) => words));
              }}
            >
              {t("claims.check")}
            </Button>
          ) : undefined
        }
      >
        <Text size="subhead" tone="ink-2" className="px-5">
          {t(`claims.explain.${state}`, { name: botName })}
        </Text>
        <View accessibilityLabel={t("claims.said", { name: botName })} className="px-5 pt-2">
          {claims.map((claim, index) => (
            <ClaimLine key={index} claim={claim} first={index === 0} />
          ))}
        </View>
      </Sheet>
    </>
  );
}

function ClaimLine({ claim: { state, words, call }, first }: { claim: Claim; first: boolean }) {
  const { t } = useTranslation();
  const { workspace } = useSession();
  const link = call?.link;
  return (
    <View className={`flex-row gap-2.5 py-3 ${first ? "" : "border-t border-line"}`}>
      <View accessible accessibilityLabel={t(`claims.${state}`)} className="pt-0.5">
        <Icon icon={ICON[state]} size={16} tone="ink-2" />
      </View>
      <View className="min-w-0 flex-1 items-start gap-0.5">
        <Text size="subhead" selectable>
          {words}
        </Text>
        {call?.about ? (
          <Text size="footnote" tone="ink-2" selectable>
            {call.about}
          </Text>
        ) : null}
        {call?.number ? (
          <Text size="footnote" tone="ink-2" selectable>
            {t("claims.number", { number: call.number })}
          </Text>
        ) : null}
        {link ? (
          <View className="mt-1.5">
            <Button size="sm" icon={ExternalLink} onPress={() => openLink(link, workspace.origin)}>
              {t("claims.open", { site: siteOf(link) ?? link })}
            </Button>
          </View>
        ) : null}
      </View>
    </View>
  );
}
