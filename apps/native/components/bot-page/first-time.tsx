import { useFirstTime } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { ListGroup, Row, Tile } from "@novogent/ui-native/components/list";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { Text } from "@novogent/ui-native/components/text";
import { CircleCheck } from "lucide-react-native";
import { useRef, useState } from "react";
import { View } from "react-native";

import { go } from "@/lib/go";

import { useBotRights } from "./rights";

/**
 * How often the Bot's work was accepted the first time this month; it opens the work that came
 * back. Nothing at all until somebody checked or returned some of it.
 */
export function FirstTime({ botId }: { botId: string }) {
  const { t } = useTranslation();
  const found = useFirstTime(botId, useBotRights(botId).may("assign"));
  const [open, setOpen] = useState(false);
  const card = useRef<string | null>(null);
  if (!found) return null;
  return (
    <>
      <ListGroup>
        <Row
          testID="bot-first-time"
          leading={<Tile icon={CircleCheck} />}
          title={found.line}
          subtitle={found.unchecked ?? undefined}
          opens={found.any}
          onPress={found.any ? () => setOpen(true) : undefined}
        />
      </ListGroup>
      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        onGone={() => {
          const id = card.current;
          card.current = null;
          if (id) go(`/board/${id}`);
        }}
        title={t("botPage.firstTime.returned")}
      >
        <View className="gap-4 px-4 pb-2">
          <Text size="subhead" tone="ink-2" className="px-1">
            {found.line}
          </Text>
          {found.returned.length > 0 ? (
            <ListGroup footer={found.unseen ?? undefined}>
              {found.returned.map(({ id, title, status }) => (
                <Row
                  key={id}
                  testID={`returned-${id}`}
                  title={title}
                  subtitle={t(`board.columns.${status}`)}
                  opens
                  onPress={() => {
                    card.current = id;
                    setOpen(false);
                  }}
                />
              ))}
            </ListGroup>
          ) : (
            <Text size="subhead" tone="ink-2" className="px-1">
              {found.unseen}
            </Text>
          )}
        </View>
      </Sheet>
    </>
  );
}
