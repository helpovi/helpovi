import type { WorthItem } from "@novogent/api/schemas/worth";
import { useWorthALook, useWorthItem } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { ListGroup } from "@novogent/ui-native/components/list";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { useBotRights } from "@/components/bot-page/rights";
import { useBotNames } from "@/components/company/rule-change";
import { go } from "@/lib/go";

/** Work that costs and nobody seems to use, at the top of the usage page; nothing when all is used. */
export function WorthALook() {
  const { t } = useTranslation();
  const found = useWorthALook();
  if (!found.data?.length) return null;
  return (
    <View testID="worth-a-look">
      <ListGroup title={t("company.usage.worth.title")} footer={t("company.usage.worth.footer")}>
        {found.data.map((item) => (
          <WorthRow key={item.id} item={item} />
        ))}
      </ListGroup>
    </View>
  );
}

function WorthRow({ item }: { item: WorthItem }) {
  const { t } = useTranslation();
  const { may } = useBotRights(item.botId);
  const { name, bot, line, message, busy, pausing, pause, leave } = useWorthItem(
    item,
    useBotNames(),
  );
  const { routine } = item;
  const head = (
    <>
      <BotFace botId={item.botId} size={36} />
      <View className="flex-1">
        <Text className="font-heading">{name}</Text>
        {bot ? (
          <Text size="footnote" tone="ink-2">
            {bot}
          </Text>
        ) : null}
      </View>
    </>
  );
  const box = "min-h-11 flex-row items-center gap-3";
  return (
    <View testID={`worth-${item.kind}`} className="gap-3 px-4 py-3">
      {routine ? (
        <Pressable
          accessibilityLabel={[name, bot].filter(Boolean).join(", ")}
          onPress={() => go(`/bots/${item.botId}/routines/${routine.id}`)}
          className={box}
        >
          {head}
        </Pressable>
      ) : (
        <View className={box}>{head}</View>
      )}
      <Text size="subhead" className="tabular-nums">
        {line}
      </Text>
      <View className="flex-row flex-wrap gap-2">
        {may("message") ? (
          <Button
            testID="worth-fix"
            size="sm"
            variant="primary"
            onPress={() => go(`/bots/${item.botId}?text=${encodeURIComponent(message)}`)}
          >
            {t("company.usage.worth.fix")}
          </Button>
        ) : null}
        <Button testID="worth-pause" size="sm" busy={pausing} disabled={busy} onPress={pause}>
          {t("company.usage.worth.pause")}
        </Button>
        <Button testID="worth-leave" size="sm" disabled={busy} onPress={leave}>
          {t("company.usage.worth.leave")}
        </Button>
      </View>
    </View>
  );
}
