import type { ReceivedRequest } from "@novogent/api/schemas/colleagues";
import { useAnswerRequest } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { ListGroup } from "@novogent/ui-native/components/list";
import { Text } from "@novogent/ui-native/components/text";
import { useState } from "react";
import { View } from "react-native";

import { AnswerSheet } from "./asked-of-me";

/** What the person answered their colleagues, each to change or take back. */
export function SettledRequests({ requests }: { requests: readonly ReceivedRequest[] }) {
  const { t } = useTranslation();
  if (requests.length === 0) return null;
  return (
    <View testID="settled-requests">
      <ListGroup title={t("colleagues.mine.settled")}>
        {requests.map((request) => (
          <Settled key={request.id} request={request} />
        ))}
      </ListGroup>
    </View>
  );
}

function Settled({ request }: { request: ReceivedRequest }) {
  const { t } = useTranslation();
  const [changing, setChanging] = useState(false);
  const { takeBack, busy } = useAnswerRequest(request);
  const { id, title, from, state } = request;
  return (
    <View testID={`settled-${id}`} className="gap-2 px-4 py-3">
      <View accessible className="gap-0.5">
        <Text size="subhead" strong>
          {title}
        </Text>
        <Text size="footnote" tone="ink-2">
          {`${from.name} · ${t(`colleagues.state.${state}`)}`}
        </Text>
      </View>
      <View className="flex-row flex-wrap justify-end gap-2">
        <Button testID="take-back" size="sm" variant="quiet" busy={busy} onPress={() => takeBack()}>
          {t("colleagues.answer.takeBack")}
        </Button>
        {state === "answered" ? (
          <Button testID="change-answer" size="sm" onPress={() => setChanging(true)}>
            {t("colleagues.answer.change")}
          </Button>
        ) : null}
      </View>
      <AnswerSheet request={request} open={changing} close={() => setChanging(false)} />
    </View>
  );
}
