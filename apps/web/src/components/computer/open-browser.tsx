import type { AccessState } from "@novogent/api/schemas/bot-access";
import type { OrgMember } from "@novogent/api/schemas/organization";
import { useJoinNames, useOpenBrowsers, useOpenBrowserWords } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { buttonVariants } from "@novogent/ui/components/button";
import { Link } from "@tanstack/react-router";
import { CircleAlert } from "lucide-react";

import { Notice } from "@/components/states";

/** The two pages where an owner ends it: who uses the Bot, left out where that is open, and its tools. */
export function OpenBrowserLinks({ botId, access = true }: { botId: string; access?: boolean }) {
  const { t } = useTranslation();
  const look = buttonVariants({ size: "sm" });
  return (
    <>
      {access ? (
        <Link
          to="/company/organization"
          search={{ bot: botId }}
          data-action="who-uses-it"
          className={look}
        >
          {t("computer.openBrowser.access")}
        </Link>
      ) : null}
      <Link to="/bots/$botId/abilities" params={{ botId }} data-action="its-tools" className={look}>
        {t("computer.openBrowser.tools")}
      </Link>
    </>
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
}: {
  botId: string;
  name: string;
  /** Whether it leads to who uses the Bot; not on that page itself. */
  access?: boolean;
}) {
  const open = useOpenBrowsers().find((each) => each.botId === botId);
  const words = useOpenBrowserWords();
  if (!open) return null;
  return (
    <Notice tone="warning" icon={<CircleAlert />} data-open-browser={botId}>
      <p>{words(open, name).text}</p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        <OpenBrowserLinks botId={botId} access={access} />
      </div>
    </Notice>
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
    <Notice tone="warning" icon={<CircleAlert />} data-open-browsers={person.ref}>
      {t("computer.openBrowser.person", {
        bots: join(named.map(({ name }) => name)),
        person: person.name,
      })}
    </Notice>
  );
}
