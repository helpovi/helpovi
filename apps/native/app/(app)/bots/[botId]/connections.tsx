import { useLocalSearchParams } from "expo-router";

import { BotGate } from "@/components/bot-page/rights";
import { ConnectionsScreen } from "@/components/connections/connections-screen";

/**
 * A Bot's connections; `?connection=` opens one of them, `?app=` one Hermes connects through its
 * maker, and `?add=address` adds one by its address.
 */
export default function ConnectionsRoute() {
  const { botId, connection, add, app } = useLocalSearchParams<{
    botId: string;
    connection?: string;
    add?: string;
    app?: string;
  }>();
  return (
    <BotGate botId={botId} need="manage">
      <ConnectionsScreen
        key={botId}
        botId={botId}
        connection={
          connection && /^[a-z0-9][a-z0-9_.-]{0,63}$/.test(connection) ? connection : undefined
        }
        app={app && /^[a-z0-9][a-z0-9_-]{0,127}$/.test(app) ? app : undefined}
        byAddress={add === "address"}
      />
    </BotGate>
  );
}
