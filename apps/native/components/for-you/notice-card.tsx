import { Icon } from "@helpovi/ui-native/components/icon";
import { ListGroup } from "@helpovi/ui-native/components/list";
import { Pressable } from "@helpovi/ui-native/components/pressable";
import { Text } from "@helpovi/ui-native/components/text";
import { useLargeText } from "@helpovi/ui-native/large-text";
import { ChevronDown, ChevronUp, type LucideIcon } from "lucide-react-native";
import { type ReactNode, useState } from "react";
import { View } from "react-native";

const TONE = {
  info: { box: "bg-elevated shadow-card", icon: "ink-2" },
  warning: { box: "bg-warning-soft", icon: "warning" },
} as const;

/**
 * What stands over or under For you's list: its icon, what it is about, the lines that explain it,
 * then its own content and the answers in a row that wraps.
 */
export function NoticeCard({
  tone = "info",
  icon,
  before,
  title,
  lines = [],
  actions,
  testID,
  children,
}: {
  tone?: keyof typeof TONE;
  icon: LucideIcon;
  /** A small line over the title, such as who suggests it. */
  before?: string;
  title: string;
  lines?: readonly string[];
  actions?: ReactNode;
  testID?: string;
  children?: ReactNode;
}) {
  const large = useLargeText();
  return (
    <View
      testID={testID}
      className={`gap-3 rounded-2xl px-4 py-3.5 ${large ? "" : "flex-row items-start"} ${TONE[tone].box}`}
    >
      <Icon icon={icon} tone={TONE[tone].icon} />
      <View className={large ? "" : "flex-1"}>
        {before ? (
          <Text size="footnote" tone="ink-2">
            {before}
          </Text>
        ) : null}
        <Text size="subhead" strong accessibilityRole="header">
          {title}
        </Text>
        {lines.map((line) => (
          <Text key={line} size="subhead" tone="ink-2" className="mt-0.5">
            {line}
          </Text>
        ))}
        {children}
        {actions ? <View className="mt-3 flex-row flex-wrap gap-2">{actions}</View> : null}
      </View>
    </View>
  );
}

/** Something of the person's own that came back: a lime disc, its words, and what to do with it. */
export function OwnCard({
  icon,
  title,
  line,
  actions,
  testID,
  children,
}: {
  icon: LucideIcon;
  title: string;
  line: string;
  actions: ReactNode;
  testID?: string;
  children?: ReactNode;
}) {
  return (
    <View testID={testID} className="gap-3 rounded-3xl bg-elevated p-4 shadow-card">
      <View className="flex-row items-start gap-3">
        <View className="size-9 items-center justify-center rounded-full bg-highlight">
          <Icon icon={icon} size={18} tone="highlight-ink" />
        </View>
        <View className="flex-1 gap-0.5">
          <Text size="title" numberOfLines={3}>
            {title}
          </Text>
          <Text size="footnote" tone="ink-2">
            {line}
          </Text>
          {children}
        </View>
      </View>
      <View className="flex-row flex-wrap justify-end gap-2">{actions}</View>
    </View>
  );
}

interface FoldedProps {
  label: string;
  testID?: string;
  children: ReactNode;
}

/** A quiet line that opens a card of rows under it. */
export function FoldedRows({ children, ...line }: FoldedProps) {
  return (
    <Folded {...line}>
      <ListGroup>{children}</ListGroup>
    </Folded>
  );
}

/** A quiet line that opens what stands under it. */
export function Folded({ label, testID, children }: FoldedProps) {
  const [open, setOpen] = useState(false);
  return (
    <View testID={testID} className="gap-1">
      <Pressable
        testID={testID ? `${testID}-toggle` : undefined}
        accessibilityState={{ expanded: open }}
        accessibilityLabel={label}
        onPress={() => setOpen((was) => !was)}
        className="min-h-11 flex-row items-center gap-1.5 self-start rounded-full px-2"
      >
        <Text size="footnote" tone="ink-2" strong className="shrink">
          {label}
        </Text>
        <Icon icon={open ? ChevronUp : ChevronDown} size={14} tone="ink-2" />
      </Pressable>
      {open ? children : null}
    </View>
  );
}

/** One row of a `FoldedRows` card: its words and the button at its end. */
export function FoldedRow({
  title,
  line,
  onPress,
  end,
  testID,
}: {
  title: ReactNode;
  line: string;
  /** Opens what the row names; without it the words are only read. */
  onPress?: () => void;
  end: ReactNode;
  testID?: string;
}) {
  const words = (
    <>
      <Text size="subhead" strong numberOfLines={2}>
        {title}
      </Text>
      <Text size="footnote" tone="ink-2">
        {line}
      </Text>
    </>
  );
  return (
    <View testID={testID} className="min-h-14 flex-row flex-wrap items-center gap-3 px-4 py-2">
      {onPress ? (
        <View className="min-w-40 flex-1">
          <Pressable onPress={onPress} className="min-h-11 justify-center gap-0.5">
            {words}
          </Pressable>
        </View>
      ) : (
        <View accessible className="min-w-40 flex-1 gap-0.5">
          {words}
        </View>
      )}
      {end}
    </View>
  );
}
