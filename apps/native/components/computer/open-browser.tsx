import type { AccessState } from "@novogent/api/schemas/bot-access";
import type { OrgMember } from "@novogent/api/schemas/organization";
import { useJoinNames, useOpenBrowsers, useOpenBrowserWords } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Notice } from "@novogent/ui-native/components/states";
import { CircleAlert } from "lucide-react-native";
import { View } from "react-native";

import { go } from "@/lib/go";

/** The two pages where an owner ends it: who uses the Bot, left out where that is open, and its tools. */
export function OpenBrowserLinks({
  botId,
  access = true,
  onLeave,
}: {
  botId: string;
  access?: boolean;
  /** Closes the sheet these stand in, before a page opens. */
  onLeave?: () => void;
}) {
  const { t } = useTranslation();
  return (
    <View className="flex-row flex-wrap gap-2">
      {access ? (
        <Button
          testID="who-uses-it"
          size="sm"
          onPress={() => {
            onLeave?.();
            go(`/company/organization?bot=${encodeURIComponent(botId)}`);
          }}
        >
          {t("computer.openBrowser.access")}
        </Button>
      ) : null}
      <Button
        testID="its-tools"
        size="sm"
        onPress={() => {
          onLeave?.();
          go(`/bots/${botId}/abilities`);
        }}
      >
        {t("computer.openBrowser.tools")}
      </Button>
    </View>
  );
}

/**
 * Tells an owner, for as long as it holds, that people reach the server through this Bot's browser
 * although its commands run elsewhere. Nothing for any other Bot or reader.
 */
export function OpenBrowserNotice({
  botId,
  name,
  access,
  onLeave,
}: {
  botId: string;
  name: string;
  /** Whether it leads to who uses the Bot; not on that page itself. */
  access?: boolean;
  /** Closes the sheet it stands in, before a page opens. */
  onLeave?: () => void;
}) {
  const open = useOpenBrowsers().find((each) => each.botId === botId);
  const words = useOpenBrowserWords();
  if (!open) return null;
  return (
    <View testID={`open-browser-${botId}`}>
      <Notice
        tone="warning"
        icon={CircleAlert}
        action={<OpenBrowserLinks botId={botId} access={access} onLeave={onLeave} />}
      >
        {words(open, name).text}
      </Notice>
    </View>
  );
}

/** The same beside one person's Bots, in one note that names those they use. */
export function OpenBrowsersOf({
  state,
  person,
  bots,
}: {
  state: AccessState;
  person: OrgMember;
  bots: readonly OrgMember[];
}) {
  const { t } = useTranslation();
  const join = useJoinNames();
  const open = new Set(useOpenBrowsers().map(({ botId }) => botId));
  const uses = new Set(
    state.grants
      .filter(
        ({ userId, rights }) =>
          userId === person.ref && (rights.message || rights.share || rights.assign),
      )
      .map(({ botId }) => botId),
  );
  const named = bots.filter(({ ref }) => open.has(ref) && uses.has(ref));
  if (person.superadmin || named.length === 0) return null;
  return (
    <View testID={`open-browsers-${person.ref}`}>
      <Notice tone="warning" icon={CircleAlert}>
        {t("computer.openBrowser.person", {
          bots: join(named.map(({ name }) => name)),
          person: person.name,
        })}
      </Notice>
    </View>
  );
}
