import type { CatalogPlugin } from "@helpovi/api/schemas/plugins";
import { cn } from "@helpovi/ui/lib/utils";
import {
  AudioLines,
  Brain,
  Cpu,
  Globe,
  MessageCircle,
  Puzzle,
  Repeat,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

import { SERVER_URL } from "@/lib/server-url";

const KIND_ICONS: Record<string, LucideIcon> = {
  automation: Repeat,
  memory: Brain,
  models: Cpu,
  platform: MessageCircle,
  tools: Wrench,
  voice: AudioLines,
  web: Globe,
};

/** A catalog picture's address at the server, which fetches it so that this device does not. */
export const pluginPicture = (path: string) => `${SERVER_URL}${path}`;

/** A plugin's own picture in the 2:1 shape the catalog asks for, or its kind's icon without one. */
export function PluginPicture({
  plugin,
  className,
}: {
  plugin: Pick<CatalogPlugin, "image" | "category">;
  className?: string;
}) {
  const [failed, setFailed] = useState<string | null>(null);
  const Icon = KIND_ICONS[plugin.category] ?? Puzzle;
  const shown = plugin.image && plugin.image !== failed ? plugin.image : null;
  return (
    <span
      aria-hidden
      className={cn(
        "grid aspect-[2/1] w-full place-items-center overflow-hidden bg-fill-1 text-ink-3",
        className,
      )}
    >
      {shown ? (
        <img
          src={pluginPicture(shown)}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setFailed(shown)}
          className="size-full object-cover"
        />
      ) : (
        <Icon className="size-8" strokeWidth={1.5} />
      )}
    </span>
  );
}
