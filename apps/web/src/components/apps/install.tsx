import type { AppSummary } from "@helpovi/api/schemas/apps";
import { useTranslation } from "@helpovi/i18n";
import { IconButton } from "@helpovi/ui/components/button";
import { MonitorDown } from "lucide-react";
import { useEffect, useState } from "react";

import { schemeTheme } from "@/lib/page-frame";

/** What a browser hands a page it can install (Chrome and Edge); other browsers install from a menu. */
interface InstallOffer extends Event {
  prompt: () => Promise<unknown>;
}

const ICON_PX = 512;

/** The app's icon as a picture for a home screen or a dock: its drawing in the highlight's colours. */
async function drawnIcon(mask: string): Promise<string | null> {
  const drawing = new Image();
  drawing.src = mask;
  await drawing.decode();
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = ICON_PX;
  const paint = canvas.getContext("2d");
  if (!paint) return null;
  const { colors } = schemeTheme("light");
  // The drawing keeps to the middle, since a phone cuts the square's corners off.
  const size = ICON_PX / 2;
  paint.drawImage(drawing, size / 2, size / 2, size, size);
  paint.globalCompositeOperation = "source-in";
  paint.fillStyle = colors["--highlight-foreground"];
  paint.fillRect(0, 0, ICON_PX, ICON_PX);
  paint.globalCompositeOperation = "destination-over";
  paint.fillStyle = colors["--highlight"];
  paint.fillRect(0, 0, ICON_PX, ICON_PX);
  return canvas.toDataURL("image/png");
}

/** Points the head's link of this kind at \`href\` until the returned function puts it back. */
function pointHead(rel: string, href: string): () => void {
  const link = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  const before = link?.getAttribute("href");
  if (!link || !before) return () => undefined;
  link.setAttribute("href", href);
  return () => link.setAttribute("href", before);
}

/**
 * Installs an open company app as an app of its own, with its name, its icon and a window that
 * starts at it. While the app is open the page's manifest is the app's own, so a browser that
 * installs from its menu takes the app too; the button is there when the browser offers to install.
 * The manifest is written here rather than served, since only signed-in people may know the app.
 */
export function InstallApp({ app }: { app: AppSummary }) {
  const { t, i18n } = useTranslation();
  const [offer, setOffer] = useState<InstallOffer | null>(null);
  const { name, title, description, iconMask } = app;
  const language = i18n.language;

  useEffect(() => {
    let undo: (() => void)[] = [];
    let gone = false;
    const heard = (event: Event) => {
      // Until the manifest is the app's, the offer is to install Helpovi.
      if (undo.length === 0 || !("prompt" in event)) return;
      event.preventDefault();
      setOffer(event as InstallOffer);
    };
    window.addEventListener("beforeinstallprompt", heard);
    void drawnIcon(iconMask)
      .catch(() => null)
      .then((icon) => {
        if (gone || !icon) return;
        const home = new URL(`/apps/${name}`, window.location.origin).href;
        const manifest = {
          id: home,
          start_url: home,
          scope: home,
          name: title,
          short_name: title,
          description,
          lang: language,
          display: "standalone",
          icons: ["any", "maskable"].map((purpose) => ({
            src: icon,
            sizes: `${ICON_PX}x${ICON_PX}`,
            type: "image/png",
            purpose,
          })),
        };
        undo = [
          pointHead(
            "manifest",
            `data:application/manifest+json,${encodeURIComponent(JSON.stringify(manifest))}`,
          ),
          pointHead("apple-touch-icon", icon),
        ];
      });
    return () => {
      gone = true;
      window.removeEventListener("beforeinstallprompt", heard);
      for (const back of undo) back();
      setOffer(null);
    };
  }, [name, title, description, iconMask, language]);

  if (!offer) return null;
  return (
    <IconButton
      variant="raised"
      size="lg"
      data-action="app-install"
      label={t("apps.install", { app: title })}
      onClick={() => {
        // A browser takes each offer once, whatever the person answers.
        setOffer(null);
        void offer.prompt();
      }}
    >
      <MonitorDown aria-hidden />
    </IconButton>
  );
}
