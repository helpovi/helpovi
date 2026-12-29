import type { ReadEntry } from "@helpovi/core";
import { type LucideIcon, MessageCircle, MessagesSquare, Users } from "lucide-react-native";

/** What kind of conversation a row or a page shows. */
export const READ_KIND_ICONS: Record<ReadEntry["kind"], LucideIcon> = {
  main: MessageCircle,
  topic: MessagesSquare,
  shared: Users,
  group: Users,
};
