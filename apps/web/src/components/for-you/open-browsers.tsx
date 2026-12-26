import type { OpenBrowser } from "@novogent/api/schemas/repairs";
import { openBrowserStanding } from "@novogent/core";
import { useOpenBrowserWords } from "@novogent/core/queries";
import { CircleAlert } from "lucide-react";

import { OpenBrowserLinks } from "@/components/computer/open-browser";
import { Notice } from "@/components/states";
import { useBotNames } from "@/lib/use-bot-names";

import { RemoveItem } from "./put-off";

/** The Bots people reach the server through although their commands run elsewhere, one card each. */
export function OpenBrowsers({ browsers }: { browsers: readonly OpenBrowser[] }) {
  if (browsers.length === 0) return null;
  return (
    <ul id="for-you-browsers" className="flex flex-col gap-3">
      {browsers.map((open) => (
        <li key={open.botId}>
          <OpenBrowserCard open={open} />
        </li>
      ))}
    </ul>
  );
}

/** A removed one, named by its Bot. */
export function OpenBrowserTitle({ open }: { open: OpenBrowser }) {
  return useOpenBrowserWords()(open, useBotNames()(open.botId)).title;
}

function OpenBrowserCard({ open }: { open: OpenBrowser }) {
  const { title, text } = useOpenBrowserWords()(open, useBotNames()(open.botId));
  return (
    <Notice tone="warning" icon={<CircleAlert />} data-open-browser={open.botId}>
      <h2 className="font-medium">{title}</h2>
      <p className="mt-0.5 break-words text-ink-2">{text}</p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        <OpenBrowserLinks botId={open.botId} />
        <RemoveItem size="sm" standing={openBrowserStanding(open)} />
      </div>
    </Notice>
  );
}
