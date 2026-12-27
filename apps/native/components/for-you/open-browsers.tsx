import type { OpenBrowser } from "@novogent/api/schemas/repairs";
import { openBrowserStanding } from "@novogent/core";
import { useOpenBrowserWords } from "@novogent/core/queries";
import { CircleAlert } from "lucide-react-native";

import { useBotNames } from "@/components/company/rule-change";
import { OpenBrowserLinks } from "@/components/computer/open-browser";

import { NoticeCard } from "./notice-card";
import { RemoveItem } from "./put-off";

/** The Bots people reach the server through although their commands run elsewhere, one card each. */
export function OpenBrowsers({ browsers }: { browsers: readonly OpenBrowser[] }) {
  return browsers.map((open) => <OpenBrowserCard key={open.botId} open={open} />);
}

/** A removed one, named by its Bot. */
export function OpenBrowserTitle({ open }: { open: OpenBrowser }) {
  return useOpenBrowserWords()(open, useBotNames()(open.botId)).title;
}

function OpenBrowserCard({ open }: { open: OpenBrowser }) {
  const { title, text } = useOpenBrowserWords()(open, useBotNames()(open.botId));
  return (
    <NoticeCard
      testID={`open-browser-${open.botId}`}
      tone="warning"
      icon={CircleAlert}
      title={title}
      lines={[text]}
      actions={
        <>
          <OpenBrowserLinks botId={open.botId} />
          <RemoveItem size="sm" standing={openBrowserStanding(open)} />
        </>
      }
    />
  );
}
