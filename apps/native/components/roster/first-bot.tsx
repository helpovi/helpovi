import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Plus } from "lucide-react-native";

import { useShell } from "@/components/shell/shell-context";
import { go } from "@/lib/go";

/** What somebody without a Bot does next: make one, or see who may let them use one. */
export function FirstBotAction() {
  const { t } = useTranslation();
  return useShell().roster.canMake ? (
    <Button variant="primary" icon={Plus} onPress={() => go("/bots/new")}>
      {t("bots.newBot")}
    </Button>
  ) : (
    <Button onPress={() => go("/company/organization")}>{t("roster.state.noneAction")}</Button>
  );
}
