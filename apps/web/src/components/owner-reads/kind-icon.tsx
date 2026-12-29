import type { ReadEntry } from "@helpovi/core";
import { MessageCircle, MessagesSquare, Users, type LucideProps } from "lucide-react";

const ICONS = {
  main: MessageCircle,
  topic: MessagesSquare,
  shared: Users,
  group: Users,
} as const;

/** What kind of conversation a row or a page shows. */
export function ReadKindIcon({ kind, ...props }: LucideProps & { kind: ReadEntry["kind"] }) {
  const Icon = ICONS[kind];
  return <Icon aria-hidden strokeWidth={2} {...props} />;
}
