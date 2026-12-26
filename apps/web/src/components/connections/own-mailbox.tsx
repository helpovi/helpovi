import type { HostedAccount } from "@novogent/api/schemas/hosted-apps";
import { hostedAccountName } from "@novogent/core";
import type { useHostedApp } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui/components/button";
import { useState } from "react";

import { authClient } from "@/lib/auth-client";

import { TextField } from "./fields";

/** What the person is about to connect: a new mailbox, or their own one `again`. */
export type OwnMailboxWish = { again: HostedAccount | null };

/**
 * How somebody who is no owner connects their own mailbox: first who else sees and uses it, then
 * the person goes on to the sign-in or leaves.
 */
export function OwnMailbox({
  name,
  page,
  wish,
  onWish,
}: {
  /** The Bot's name. */
  name: string;
  page: ReturnType<typeof useHostedApp>;
  wish: OwnMailboxWish | null;
  onWish: (wish: OwnMailboxWish | null) => void;
}) {
  const { t } = useTranslation();
  const user = authClient.useSession().data?.user;
  const [typed, setTyped] = useState<string | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  if (page.busy) return null;
  if (!wish)
    return (
      <Button
        variant="primary"
        size="lg"
        data-action="own-mailbox"
        onClick={() => onWish({ again: null })}
      >
        {t("connections.apps.own.connect")}
      </Button>
    );

  const { again } = wish;
  const text = typed ?? hostedAccountName(user?.name ?? "") ?? "";
  const close = () => {
    setTyped(null);
    setProblem(null);
    onWish(null);
  };
  return (
    <form
      className="card space-y-4 p-4"
      data-own-mailbox={again ? "again" : "new"}
      aria-labelledby="own-mailbox-title"
      onSubmit={(event) => {
        event.preventDefault();
        const wrong = page.signInOwn({ name: text, again });
        if (wrong) setProblem(wrong);
        else close();
      }}
    >
      <div className="space-y-2">
        <h2 id="own-mailbox-title" className="text-body font-medium">
          {t("connections.apps.own.title")}
        </h2>
        <p className="text-subhead text-pretty">{t("connections.apps.own.who", { name })}</p>
        <p className="text-subhead text-pretty text-ink-2">{t("connections.apps.own.off")}</p>
      </div>
      {again ? null : (
        <TextField
          id="own-mailbox-name"
          label={t("connections.apps.name")}
          hint={t("connections.apps.nameHint")}
          error={problem}
          value={text}
          onChange={setTyped}
          maxLength={32}
          autoComplete="off"
        />
      )}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" variant="primary" data-action="own-mailbox-go">
          {t("connections.apps.own.goOn")}
        </Button>
        <Button data-action="own-mailbox-leave" autoFocus onClick={close}>
          {t("connections.apps.own.leave")}
        </Button>
      </div>
    </form>
  );
}
