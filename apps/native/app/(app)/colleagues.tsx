import type { SentRequest } from "@novogent/api/schemas/colleagues";
import { useAskedOfMe, useColleagues, useSentRequests } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Page } from "@novogent/ui-native/components/page";
import { EmptyState, Loaded, LoadError } from "@novogent/ui-native/components/states";
import { useToast } from "@novogent/ui-native/components/toast";
import { router, useLocalSearchParams } from "expo-router";
import { Plus } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { AskSheet } from "@/components/colleagues/ask-sheet";
import { AskedOfMe } from "@/components/colleagues/asked-of-me";
import { SentRequests } from "@/components/colleagues/sent-requests";
import { SettledRequests } from "@/components/colleagues/settled-requests";
import { back } from "@/lib/go";

/**
 * Ask colleagues: what they ask of the person, the person's own requests with everybody's answer in
 * one place, and what the person answered. `open` names the own request that stands open.
 */
export default function ColleaguesRoute() {
  const { t } = useTranslation();
  const toast = useToast();
  const params = useLocalSearchParams<{ open?: string }>();
  const open = params.open && /^[\w-]{1,64}$/.test(params.open) ? params.open : undefined;
  const people = useColleagues();
  const sent = useSentRequests();
  const mine = useAskedOfMe();
  const [asking, setAsking] = useState(false);
  const alone = people.data?.people.length === 0;
  const requests = sent.data?.requests ?? [];
  const ask = () => setAsking(true);
  const asked = ({ id, answers }: SentRequest) => {
    setAsking(false);
    toast({ text: t("colleagues.ask.sent", { count: answers.length }) });
    router.setParams({ open: id });
  };
  return (
    <Page
      title={t("colleagues.title")}
      intro={t("colleagues.intro")}
      onBack={() => back("/waiting")}
      actions={
        !alone && requests.length > 0 ? (
          <IconButton
            testID="ask-colleagues"
            variant="primary"
            icon={Plus}
            label={t("colleagues.ask.action")}
            onPress={ask}
          />
        ) : undefined
      }
    >
      <AskedOfMe requests={mine.open} />
      {mine.failed && !sent.isError ? (
        <LoadError message={t("colleagues.mine.loadFailed")} onRetry={mine.reread} />
      ) : null}
      <Loaded query={sent} failed={t("colleagues.loadFailed")}>
        {() =>
          requests.length > 0 ? (
            <SentRequests key={open} requests={requests} open={open} />
          ) : (
            <View testID="colleagues-empty">
              <EmptyState
                title={t("colleagues.empty")}
                body={t(alone ? "colleagues.nobody" : "colleagues.emptyDetail")}
                action={
                  alone ? undefined : (
                    <Button testID="ask-colleagues" variant="primary" icon={Plus} onPress={ask}>
                      {t("colleagues.ask.action")}
                    </Button>
                  )
                }
              />
            </View>
          )
        }
      </Loaded>
      <SettledRequests requests={mine.settled} />
      <AskSheet open={asking} onOpenChange={setAsking} onAsked={asked} />
    </Page>
  );
}
