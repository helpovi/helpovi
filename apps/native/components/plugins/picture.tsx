import type { CatalogPlugin } from "@helpovi/api/schemas/plugins";
import { Icon } from "@helpovi/ui-native/components/icon";
import { Image } from "expo-image";
import {
  AudioLines,
  Brain,
  Cpu,
  Globe,
  type LucideIcon,
  MessageCircle,
  Puzzle,
  Repeat,
  Wrench,
} from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { useSession } from "@/lib/session";

const KIND_ICONS: Record<string, LucideIcon> = {
  automation: Repeat,
  memory: Brain,
  models: Cpu,
  platform: MessageCircle,
  tools: Wrench,
  voice: AudioLines,
  web: Globe,
};

/** A catalog picture at the server, which fetches it so that this phone does not. */
export function usePluginPicture() {
  const { url, headers } = useSession();
  return (path: string) => ({ uri: url(path), headers: headers() });
}

/** A plugin's own picture in the 2:1 shape the catalog asks for, or its kind's icon without one. */
export function PluginPicture({ plugin }: { plugin: Pick<CatalogPlugin, "image" | "category"> }) {
  const sourceOf = usePluginPicture();
  const [failed, setFailed] = useState<string | null>(null);
  const shown = plugin.image && plugin.image !== failed ? plugin.image : null;
  return (
    <View className="aspect-2/1 w-full items-center justify-center overflow-hidden bg-fill-1">
      {shown ? (
        <Image
          source={sourceOf(shown)}
          contentFit="cover"
          onError={() => setFailed(shown)}
          style={{ width: "100%", height: "100%" }}
        />
      ) : (
        <Icon icon={KIND_ICONS[plugin.category] ?? Puzzle} size={32} tone="ink-3" />
      )}
    </View>
  );
}
