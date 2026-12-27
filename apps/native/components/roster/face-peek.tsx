import type { RosterWork } from "@novogent/api/schemas/roster";
import type { RosterRow } from "@novogent/core";
import { useTranslation } from "@novogent/i18n";
import { hueForBot } from "@novogent/tokens";
import { Icon } from "@novogent/ui-native/components/icon";
import { ListGroup, Row, Tile } from "@novogent/ui-native/components/list";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { Text } from "@novogent/ui-native/components/text";
import {
  AlarmClock,
  ListTodo,
  type LucideIcon,
  MessageCircle,
  MessagesSquare,
  Users,
} from "lucide-react-native";
import { type ReactNode, useRef, useState } from "react";
import { View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { useShell } from "@/components/shell/shell-context";
import { go, type Path } from "@/lib/go";

import { MachineLabel, MachineStatus, useRosterMachine } from "./machines";
import { useRosterWords } from "./words";

const WORK_ICONS: Record<RosterWork["kind"], LucideIcon> = {
  routine: AlarmClock,
  task: ListTodo,
  group: Users,
  chat: MessagesSquare,
};

/**
 * A roster row's face as a button: pressing it opens a sheet with the Bot's state in words and each
 * thing it is doing now, with a way to where each one can be seen. `badge` sits on its corner.
 */
export function FacePeek({
  row,
  size,
  badge,
}: {
  row: RosterRow;
  size: number;
  badge?: ReactNode;
}) {
  const { t } = useTranslation();
  const machine = useRosterMachine(row.id);
  const [open, setOpen] = useState(false);
  /** A page opened under the leaving sheet would stand behind it. */
  const next = useRef<Path | null>(null);
  const name = machine?.botName ?? row.bot.name;
  return (
    <>
      <Pressable
        testID={`face-${row.id}`}
        accessibilityLabel={t("roster.now.open", { name, state: t(`botState.${row.face}`) })}
        hitSlop={{ top: 8, bottom: 8, left: 12, right: 0 }}
        onPress={() => setOpen(true)}
        className="rounded-full"
      >
        <BotFace botId={row.id} hue={hueForBot(row.bot)} size={size} state={row.face} />
        {badge}
      </Pressable>
      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        onGone={() => {
          const to = next.current;
          next.current = null;
          if (to) go(to);
        }}
        title={row.bot.name}
      >
        <Now
          row={row}
          onOpen={(to) => {
            next.current = to;
            setOpen(false);
          }}
        />
      </Sheet>
    </>
  );
}

function Now({ row, onOpen }: { row: RosterRow; onOpen: (to: Path) => void }) {
  const { t } = useTranslation();
  const words = useRosterWords();
  const machine = useRosterMachine(row.id);
  const { groups } = useShell();
  const { chat, work } = row.now;
  const toChat: Path = `/bots/${row.id}`;
  const groupName = (id: string | null) => groups.groups.find((group) => group.id === id)?.name;
  const quiet =
    row.face === "offline"
      ? "roster.line.unreachable"
      : row.face === "done"
        ? "roster.now.done"
        : "roster.now.idle";
  const placeOf = (each: RosterWork): Path | null => {
    if (each.kind === "chat" && each.topic)
      return `${toChat}?topic=${encodeURIComponent(each.topic)}`;
    if (each.kind === "routine") return `${toChat}/routines`;
    if (each.kind === "group" && each.groupId && groupName(each.groupId))
      return `/groups/${each.groupId}`;
    return null;
  };
  return (
    <View testID="bot-now" className="gap-4 px-4 pb-2">
      <View className="gap-0.5 px-1">
        <MachineLabel machine={machine} />
        <MachineStatus machine={machine} />
        <Text size="subhead" tone="ink-2">
          {t(`botState.${row.face}`)}
        </Text>
      </View>
      {!chat && work.length === 0 ? (
        <Text size="subhead" className="px-1">
          {t(quiet)}
        </Text>
      ) : (
        <ListGroup>
          {chat ? (
            <Row
              testID="now-chat"
              leading={<Tile icon={MessageCircle} />}
              title={chat.kind === "ask" ? words.need(chat.need) : words.activity(chat.activity)}
              subtitle={
                chat.kind === "ask" && chat.more > 0
                  ? t("roster.now.more", { count: chat.more })
                  : t("roster.now.inChat")
              }
              opens
              onPress={() => onOpen(toChat)}
            />
          ) : null}
          {work.map((each, index) => {
            const to = placeOf(each);
            return (
              <Row
                key={`${each.kind}-${index}`}
                testID={`now-${each.kind}`}
                leading={<Tile icon={WORK_ICONS[each.kind]} />}
                title={words.work(each, groupName(each.groupId))}
                subtitle={
                  each.waiting && !(each.kind === "chat" && each.topic)
                    ? t("roster.work.waitingThere")
                    : undefined
                }
                opens={to !== null}
                onPress={to ? () => onOpen(to) : undefined}
              />
            );
          })}
        </ListGroup>
      )}
      {chat ? null : (
        <Pressable
          testID="now-open-chat"
          accessibilityRole="link"
          onPress={() => onOpen(toChat)}
          className="min-h-11 flex-row items-center justify-center gap-2 rounded-full bg-fill-1 px-4"
        >
          <Icon icon={MessageCircle} size={18} />
          <Text size="subhead" strong>
            {t("roster.now.openChat")}
          </Text>
        </Pressable>
      )}
    </View>
  );
}
