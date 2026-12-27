import type { MissingPart } from "@novogent/api/schemas/missing-parts";
import { missingGroups, type MissingGroup } from "@novogent/core";
import { joinList, useTranslation } from "@novogent/i18n";
import { Unplug } from "lucide-react-native";
import { View } from "react-native";

import { useBotRights } from "@/components/bot-page/rights";
import { go } from "@/lib/go";

import { QuietLine } from "./quiet-line";

/**
 * Over a reply: which connections, or the memory, did not answer while the Bot wrote it. The line
 * opens the connection, or the memory's page, for whoever may do something there.
 */
export function WithoutLines({
  parts,
  botId,
  botName,
  memorySaid,
}: {
  parts: readonly MissingPart[];
  botId: string;
  botName: string;
  /** The line over the message box says that memory is silent. */
  memorySaid: boolean;
}) {
  const groups = missingGroups(parts, memorySaid);
  if (groups.length === 0) return null;
  const single = parts.length === 1 ? (parts[0]?.name ?? null) : null;
  return (
    <View className="items-start">
      {groups.map((group) => (
        <WithoutLine
          key={group.why}
          group={group}
          botId={botId}
          botName={botName}
          connection={single}
        />
      ))}
    </View>
  );
}

function WithoutLine({
  group: { why, connections, memory },
  botId,
  botName,
  connection,
}: {
  group: MissingGroup;
  botId: string;
  botName: string;
  /** The one connection the reply missed, which the link opens at once. */
  connection: string | null;
}) {
  const { t, i18n } = useTranslation();
  const { may } = useBotRights(botId);
  const named = memory ? [...connections, t("chat.without.memory")] : connections;
  const open =
    connections.length > 0
      ? may("manage")
        ? () =>
            go(
              `/bots/${botId}/connections${connection ? `?connection=${encodeURIComponent(connection)}` : ""}`,
            )
        : undefined
      : may("owner")
        ? () => go("/settings/memory")
        : undefined;
  return (
    <QuietLine testID={`without-${why}`} icon={Unplug} onPress={open}>
      {t(`chat.without.${why}`, {
        count: named.length,
        parts: joinList(named, i18n.language),
        name: botName,
      })}
    </QuietLine>
  );
}
