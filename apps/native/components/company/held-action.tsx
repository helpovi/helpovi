import type { DecisionView } from "@novogent/api/schemas/company";
import { draftBasisOf } from "@novogent/api/schemas/draft-basis";
import type { HeldAction } from "@novogent/api/schemas/held-action";
import {
  drawnAction,
  goesTo,
  hidesArguments,
  sourceLine,
  useHeldActionWords,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Icon } from "@novogent/ui-native/components/icon";
import { Text } from "@novogent/ui-native/components/text";
import { useLargeText } from "@novogent/ui-native/large-text";
import {
  AlignLeft,
  CalendarDays,
  Clock,
  type LucideIcon,
  Mail,
  MapPin,
  Paperclip,
  Users,
} from "lucide-react-native";
import type { ReactNode } from "react";
import { ScrollView, View } from "react-native";

import { Markdown } from "@/components/chat/markdown";
import { Folded } from "@/components/settings/server-parts";

const Line = () => <View className="my-1.5 h-px bg-line" />;

/** One fact of a mail's head or of what the drawing has no place for: its name, then its words. */
function Row({
  name,
  strong = false,
  size = "subhead",
  children,
}: {
  name: string;
  strong?: boolean;
  size?: "subhead" | "footnote";
  children: string;
}) {
  const large = useLargeText();
  return (
    <View accessible className={`py-1.5 ${large ? "" : "flex-row gap-3"}`}>
      <Text size={size} tone="ink-2" className={large ? "" : "w-20"}>
        {name}
      </Text>
      <Text size={size} strong={strong} selectable className={large ? "" : "flex-1"}>
        {children}
      </Text>
    </View>
  );
}

/** One fact of an invitation behind its icon, which `name` says to a screen reader. */
function Fact({ icon, name, children }: { icon: LucideIcon; name: string; children: string }) {
  return (
    <View
      accessible
      accessibilityLabel={`${name}, ${children}`}
      className="flex-row items-start gap-3 py-1.5"
    >
      <Icon icon={icon} size={16} tone="ink-2" />
      <Text size="subhead" className="flex-1">
        {children}
      </Text>
    </View>
  );
}

/** A table of the call's values, which scrolls inside the card where it is wider. */
function Table({ label, head, rows }: { label: string; head?: string[]; rows: string[][] }) {
  const lines = head ? [head, ...rows] : rows;
  return (
    <ScrollView
      horizontal
      accessibilityLabel={label}
      className="my-1.5 rounded-md border border-line"
    >
      <View>
        {lines.map((row, at) => (
          <View
            key={`${at} ${row[0] ?? ""}`}
            accessible
            className={`flex-row ${at > 0 ? "border-t border-line" : ""}`}
          >
            {row.map((cell, column) => (
              <View key={`${column} ${cell}`} className="w-32 px-2.5 py-1.5">
                <Text
                  size="footnote"
                  tone={head && at === 0 ? "ink-2" : "ink"}
                  strong={head !== undefined && at === 0}
                >
                  {cell}
                </Text>
              </View>
            ))}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

function Files({ files }: { files: string[] }) {
  const { t } = useTranslation();
  if (files.length === 0) return null;
  return (
    <Fact icon={Paperclip} name={t("company.decisions.held.files")}>
      {files.join("\n")}
    </Fact>
  );
}

/** What a mail or a message says, under who it goes to. */
function Body({ children }: { children: string }) {
  return (
    <>
      <Line />
      <Text size="subhead" selectable className="py-1.5">
        {children}
      </Text>
    </>
  );
}

function Drawing({ view, action }: { view: DecisionView; action: HeldAction }): ReactNode {
  const { t } = useTranslation();
  const words = useHeldActionWords();
  const to = goesTo(view, action).join("\n");
  switch (action.kind) {
    case "mail":
      return (
        <>
          <Row name={t("company.decisions.held.to")}>{to}</Row>
          {action.cc.length > 0 ? (
            <Row name={t("company.decisions.held.cc")}>{action.cc.join("\n")}</Row>
          ) : null}
          {action.bcc.length > 0 ? (
            <Row name={t("company.decisions.held.bcc")}>{action.bcc.join("\n")}</Row>
          ) : null}
          <Row name={t("company.decisions.held.subject")} strong>
            {action.subject ?? t("company.decisions.held.noSubject")}
          </Row>
          <Body>{action.body}</Body>
          <Files files={action.files} />
        </>
      );
    case "message":
      return (
        <>
          <Row name={t("company.decisions.held.to")}>{to}</Row>
          <Body>{action.text}</Body>
          <Files files={action.files} />
        </>
      );
    case "invitation":
      return (
        <>
          {action.title ? (
            <Text strong className="pt-1.5">
              {action.title}
            </Text>
          ) : null}
          <Fact icon={Clock} name={t("company.decisions.held.when")}>
            {words.when(action)}
          </Fact>
          {action.place ? (
            <Fact icon={MapPin} name={t("company.decisions.held.place")}>
              {action.place}
            </Fact>
          ) : null}
          <Fact icon={Users} name={t("company.decisions.held.guests")}>
            {action.guests.length > 0
              ? action.guests.join("\n")
              : t("company.decisions.held.noGuests")}
          </Fact>
          {action.calendar ? (
            <Fact icon={CalendarDays} name={t("company.decisions.held.calendar")}>
              {words.calendar(action.calendar)}
            </Fact>
          ) : null}
          {action.guests.length > 0 ? (
            <Fact icon={Mail} name={t("company.decisions.held.mailed")}>
              {words.tells(action)}
            </Fact>
          ) : null}
          {action.details ? (
            <Fact icon={AlignLeft} name={t("company.decisions.held.details")}>
              {action.details}
            </Fact>
          ) : null}
        </>
      );
    case "change":
      return (
        <Table
          label={t("company.decisions.held.changes")}
          head={[
            t("company.decisions.held.field"),
            t("company.decisions.held.before"),
            t("company.decisions.held.after"),
          ]}
          rows={action.rows.map((row) => [row.field, row.before, row.after])}
        />
      );
    case "cells":
      return (
        <>
          {action.place ? (
            <Text size="subhead" strong className="pt-1.5">
              {action.place}
            </Text>
          ) : null}
          <Table label={t("company.decisions.held.cells")} rows={action.rows} />
        </>
      );
  }
}

/**
 * What the Bot said the message rests on and where it is not sure. A line it left empty is not
 * there: no doubt named is no promise that everything is certain.
 */
export function DraftBasisLines({ view }: { view: DecisionView }) {
  const { t } = useTranslation();
  const basis = draftBasisOf(view);
  if (!basis) return null;
  return (
    <View className="gap-1 px-1">
      {basis.basedOn.length > 0 ? (
        <View testID="draft-based-on">
          <Text size="footnote" tone="ink-2" strong>
            {t("company.decisions.held.basedOn")}
          </Text>
          <Markdown text={sourceLine(basis.basedOn)} />
        </View>
      ) : null}
      {basis.unsure.length > 0 ? (
        <View testID="draft-unsure" accessible>
          <Text size="footnote" tone="ink-2" strong>
            {t("company.decisions.held.unsure")}
          </Text>
          <Text size="footnote" strong>
            {basis.unsure.join(", ")}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

/**
 * What a held send makes, drawn as that thing: a mail, a message, an invitation, changed values or
 * table cells. A call that cannot be read whole keeps its text, and says when it holds more.
 */
export function HeldActionView({ view }: { view: DecisionView }) {
  const { t } = useTranslation();
  const words = useHeldActionWords();
  const action = drawnAction(view);
  if (!action)
    return view.detail ? (
      <View testID="held-text" className="gap-1.5 rounded-lg bg-fill-2 px-3 py-2">
        <Text size="subhead" selectable>
          {view.detail}
        </Text>
        {hidesArguments(view) ? (
          <Folded
            label={t("company.decisions.held.whole")}
            text={JSON.stringify(view.data?.args, null, 2)}
          />
        ) : null}
      </View>
    ) : null;
  return (
    <View testID={`held-${action.kind}`} className="rounded-lg bg-fill-2 px-3 py-1.5">
      <Drawing view={view} action={action} />
      {action.more.length > 0 ? (
        <>
          <Line />
          {action.more.map((each) => (
            <Row key={each.name} name={each.name} size="footnote">
              {words.value(each)}
            </Row>
          ))}
        </>
      ) : null}
    </View>
  );
}
