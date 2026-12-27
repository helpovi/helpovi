import type { LaterMessage } from "@novogent/api/schemas/later";
import { readableText } from "@novogent/core";
import { useApi, useLater, useLaterWhy, useRoutineWords } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { SendHorizontal } from "lucide-react-native";

import { useCopy } from "@/components/chat/use-copy";

import { OwnCard } from "./notice-card";
import { ShowInChat, usePlaceName } from "./reminders";

/**
 * The person's messages for later that could not go, one card each with the reason, the way to the
 * chat, where it can be sent again, and its words to take elsewhere. Nobody else sees them.
 */
export function UnsentMessages({ messages }: { messages: readonly LaterMessage[] }) {
  return messages.map((message) => <UnsentMessage key={message.id} message={message} />);
}

function UnsentMessage({ message }: { message: LaterMessage }) {
  const { t } = useTranslation();
  const { tell } = useApi();
  const { moment } = useRoutineWords();
  const why = useLaterWhy();
  const later = useLater();
  const { copy } = useCopy();
  const { id, chat, text, files, sendAt, problem } = message;
  const name = usePlaceName(chat);
  return (
    <OwnCard
      testID={`unsent-${id}`}
      icon={SendHorizontal}
      title={readableText(text).trim() || text || files.map((file) => file.name).join(", ")}
      line={t("chat.later.unsentTo", { name, when: moment(sendAt), why: why(problem) })}
      actions={
        <>
          <Button
            testID="unsent-drop"
            busy={later.busy === id}
            onPress={() => later.remove(message)}
          >
            {t("chat.later.drop")}
          </Button>
          {text ? (
            <Button
              testID="unsent-copy"
              onPress={() =>
                void copy(text).then((copied) => copied && tell({ text: t("chat.later.copied") }))
              }
            >
              {t("chat.later.copy")}
            </Button>
          ) : null}
          <ShowInChat chat={chat} rowId={null} />
        </>
      }
    />
  );
}
