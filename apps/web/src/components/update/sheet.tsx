import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui/components/button";
import { useState } from "react";
import { createPortal } from "react-dom";

import { Sheet } from "@/components/bot-page/sheet";
import { Notice } from "@/components/states";
import { installUpdate, type UpdateStatus } from "@/lib/desktop";

/**
 * What the desktop app offers to install: its own update once `ready`, which also updates this
 * computer's Helpovi when one is installed (`server`), else this computer's Helpovi alone when it
 * runs an older build than the app carries.
 */
export type UpdateOffer =
  | { kind: "app"; from: string; to: string; server: boolean }
  | { kind: "local"; from: string; to: string };

/** The update the desktop app offers, or null when nothing waits or in a browser. */
export function updateOffer(status: UpdateStatus | null): UpdateOffer | null {
  if (!status) return null;
  if (status.phase === "ready" && status.next)
    return { kind: "app", from: status.version, to: status.next, server: status.installed };
  if (status.local) return { kind: "local", from: status.local.from, to: status.local.to };
  return null;
}

/**
 * What installing the offered update does, with "Update now" and "Later". Once the install starts,
 * from here or from the app's menu (`installing`), the sheet says that it runs until the page goes
 * away with the restart; the buttons come back only when there was nothing to install or the
 * install did not start.
 * It lives at the end of the body: inside the rail it would take the rail's dark palette in either
 * theme.
 */
export function UpdateSheet({
  offer,
  installing = false,
  open,
  onOpenChange,
}: {
  offer: UpdateOffer;
  installing?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useTranslation();
  const [asked, setAsked] = useState(false);
  const pending = asked || installing;
  const [problem, setProblem] = useState<"nothing" | "failed" | null>(null);
  // The server restarts on this update, so Helpovi is away for a while and What's new follows.
  const server = offer.kind === "local" || offer.server;

  const change = (next: boolean) => {
    if (!next) setProblem(null);
    onOpenChange(next);
  };
  const install = async () => {
    if (!installUpdate || pending) return;
    setAsked(true);
    setProblem(null);
    try {
      if (await installUpdate()) return;
      setProblem("nothing");
    } catch {
      setProblem("failed");
    }
    setAsked(false);
  };

  return createPortal(
    <Sheet
      open={open}
      onOpenChange={change}
      title={
        offer.kind === "app"
          ? t("desktop.updates.readyTitle", { version: offer.to })
          : t("desktop.updates.localTitle")
      }
      description={
        <span data-update-versions className="tabular-nums">
          {t("desktop.updates.versions", { from: offer.from, to: offer.to })}
        </span>
      }
      footer={
        <div className="flex flex-col gap-2">
          <Button
            variant="primary"
            size="lg"
            data-update-install=""
            busy={pending}
            onClick={() => void install()}
          >
            {t("desktop.updates.install")}
          </Button>
          {pending ? null : (
            <Button variant="quiet" className="w-full" onClick={() => change(false)}>
              {t("desktop.updates.later")}
            </Button>
          )}
        </div>
      }
    >
      <div data-update-sheet={offer.to} className="space-y-3 text-subhead text-pretty">
        {pending ? (
          <p role="status" data-update-running="">
            {t(offer.kind === "app" ? "desktop.updates.updating" : "desktop.updates.updatingLocal")}
          </p>
        ) : (
          <>
            <p>{t(offer.kind === "app" ? "desktop.updates.restart" : "desktop.updates.local")}</p>
            {offer.kind === "app" && offer.server ? <p>{t("desktop.updates.server")}</p> : null}
            {server ? <p>{t("desktop.updates.away")}</p> : null}
            {server ? <p className="text-ink-2">{t("desktop.updates.whatsNew")}</p> : null}
          </>
        )}
        {problem === "failed" ? (
          <Notice tone="danger">{t("desktop.updates.startFailed")}</Notice>
        ) : problem === "nothing" ? (
          <Notice role="status">{t("desktop.updates.nothing")}</Notice>
        ) : null}
      </div>
    </Sheet>,
    document.body,
  );
}
