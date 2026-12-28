import { waitMaxMs, type Wait } from "@helpovi/api/schemas/waits";
import type { useChatWaits } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui/components/button";
import { AlertCircle, Clock, Hourglass } from "lucide-react";
import { useState } from "react";

import { PickMoment } from "@/components/for-you/later-menu";
import { Notice } from "@/components/states";

/**
 * What the Bot waits for in this chat, or when it comes back, as the tray over the message box lists
 * it: each with its time, which whoever asked for it can move, and a way to end it.
 */
export function WaitCards({ chat, name }: { chat: ReturnType<typeof useChatWaits>; name: string }) {
  const { t } = useTranslation();
  const { waits, move, cancel, bringBack, busy } = chat;
  const [moving, setMoving] = useState<Pick<Wait, "id" | "kind"> | null>(null);
  const hint = t(moving?.kind === "time" ? "chat.waits.hintTime" : "chat.waits.hint");
  return (
    <ul aria-label={t("chat.waits.list", { name })} className="flex flex-col gap-2 pt-1">
      {waits.map((wait) => (
        <li key={wait.id}>
          <Notice
            icon={
              wait.state === "failed" || wait.state === "missed" ? (
                <AlertCircle />
              ) : wait.kind === "time" ? (
                <Clock />
              ) : (
                <Hourglass />
              )
            }
            data-wait={wait.state}
          >
            <p>{wait.text}</p>
            {wait.mine && wait.state !== "due" ? (
              <div className="mt-2.5 flex flex-wrap gap-2">
                {wait.kind === "time" && wait.state !== "written" ? (
                  <Button
                    size="sm"
                    data-action="bring-back"
                    disabled={busy === wait.id}
                    onClick={() => bringBack(wait)}
                  >
                    {t("chat.waits.now")}
                  </Button>
                ) : null}
                {wait.state === "waiting" ? (
                  <Button
                    size="sm"
                    data-action="change-wait"
                    disabled={busy === wait.id}
                    onClick={() => setMoving(wait)}
                  >
                    {t("chat.waits.change")}
                  </Button>
                ) : null}
                <Button
                  size="sm"
                  data-action="cancel-wait"
                  disabled={busy === wait.id}
                  onClick={() => cancel(wait)}
                >
                  {t(wait.state === "waiting" ? "chat.waits.cancel" : "chat.waits.close")}
                </Button>
              </div>
            ) : null}
          </Notice>
        </li>
      ))}
      {moving ? (
        <PickMoment
          closes={Date.now() + waitMaxMs(moving.kind)}
          words={{
            title: t(moving.kind === "time" ? "chat.waits.pickTime" : "chat.waits.pickTitle"),
            save: t("chat.waits.save"),
            hint,
            tooLate: hint,
          }}
          onClose={() => setMoving(null)}
          onPick={(until) => {
            setMoving(null);
            move({ id: moving.id, until });
          }}
        />
      ) : null}
    </ul>
  );
}
