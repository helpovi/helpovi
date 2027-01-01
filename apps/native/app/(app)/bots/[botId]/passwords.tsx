import { useLocalSearchParams } from "expo-router";

import { BotGate } from "@/components/bot-page/rights";
import { PasswordsScreen } from "@/components/passwords/passwords-screen";

/**
 * The passwords and keys a Bot uses; `?add=true` opens the form of a new one and `?add=file` takes
 * many from the file of a browser or a password manager.
 */
export default function PasswordsRoute() {
  const { botId, add } = useLocalSearchParams<{ botId: string; add?: string }>();
  return (
    <BotGate botId={botId} need="manage">
      <PasswordsScreen
        key={botId}
        botId={botId}
        add={add === "file" ? "file" : add === "true" ? "one" : null}
      />
    </BotGate>
  );
}
