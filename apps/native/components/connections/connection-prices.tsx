import type { ToolPrices } from "@novogent/api/schemas/tool-prices";
import { connectionName } from "@novogent/core";
import { useConnectionTools, useToolPriceForm, useToolPrices } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Icon } from "@novogent/ui-native/components/icon";
import { Card, ListGroup, Row } from "@novogent/ui-native/components/list";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Segmented } from "@novogent/ui-native/components/segmented";
import { ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { ChevronDown, ChevronUp } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { TextField } from "./fields";

interface Priced {
  botId: string;
  name: string;
  connection: string;
}

/**
 * What one use of a connection's tools costs, as an owner says it, for a service that bills per
 * use. `chatLimit` offers Hermes's own stop inside one chat, which a plugin's connection has not.
 */
export function ConnectionPrices({
  canChange,
  chatLimit,
  ...of
}: Priced & { canChange: boolean; chatLimit: boolean }) {
  const { t } = useTranslation();
  const [editing, setEditing] = useState(false);
  const { data, rows, spent } = useToolPrices(of.botId, of.connection);
  if (!data || (rows.length === 0 && !canChange)) return null;
  if (editing)
    return (
      <PriceForm {...of} prices={data} chatLimit={chatLimit} onDone={() => setEditing(false)} />
    );
  return (
    <ListGroup
      title={t("connections.prices.title")}
      footer={
        rows.length > 0
          ? t("connections.prices.spent", { cost: spent })
          : t("connections.prices.empty", { name: of.name })
      }
    >
      {rows.map(({ tool, price }) => (
        <Row key={tool} title={tool} detail={price} />
      ))}
      {canChange ? (
        <Row
          testID="connection-prices"
          title={t(rows.length > 0 ? "connections.prices.change" : "connections.prices.set")}
          onPress={() => setEditing(true)}
        />
      ) : null}
    </ListGroup>
  );
}

function PriceForm({
  prices,
  chatLimit,
  onDone,
  ...of
}: Priced & { prices: ToolPrices; chatLimit: boolean; onDone: () => void }) {
  const { t } = useTranslation();
  const service = connectionName(of.connection);
  const { offer, problem } = useConnectionTools(of);
  const form = useToolPriceForm({ ...of, prices }, onDone);
  const [expert, setExpert] = useState(false);
  if (offer.isPending) return <ListSkeleton rows={3} />;
  if (problem !== null || !offer.data)
    return (
      <LoadError
        message={problem ?? t("connections.detail.checkDown", { service })}
        onRetry={() => void offer.refetch()}
      />
    );
  // A tool the service no longer offers keeps its price until somebody clears it.
  const tools = [
    ...new Set([
      ...offer.data.tools.map((tool) => tool.name),
      ...Object.keys(prices.values?.prices ?? {}),
    ]),
  ];
  return (
    <Card className="gap-4 p-4">
      <Text strong accessibilityRole="header">
        {t("connections.prices.title")}
      </Text>
      <Segmented<"usd" | "credit">
        legend={t("connections.prices.unit", { service })}
        value={form.unit}
        onChange={form.setUnit}
        options={(["usd", "credit"] as const).map((unit) => ({
          value: unit,
          label: t(`connections.prices.${unit}`),
        }))}
      />
      {form.unit === "credit" ? (
        <PriceField
          name="credit"
          label={t("connections.prices.creditUsd")}
          value={form.credit}
          error={form.creditError}
          onChange={form.setCredit}
        />
      ) : null}
      {tools.map((tool) => (
        <PriceField
          key={tool}
          name={`price-${tool}`}
          label={tool}
          spoken={t("connections.prices.each", { tool })}
          value={form.priceOf(tool)}
          error={form.errorOf(tool)}
          onChange={(text) => form.setPrice(tool, text)}
        />
      ))}
      <Text size="footnote" tone="ink-2">
        {t("connections.prices.note")}
      </Text>
      {chatLimit ? (
        <View className="gap-1">
          <Pressable
            testID="prices-expert"
            accessibilityRole="button"
            accessibilityLabel={t("connections.prices.expert")}
            accessibilityState={{ expanded: expert }}
            onPress={() => setExpert(!expert)}
            className="min-h-11 flex-row items-center gap-1 active:opacity-60"
          >
            <Text size="footnote" tone="ink-2" strong className="shrink">
              {t("connections.prices.expert")}
            </Text>
            <Icon icon={expert ? ChevronUp : ChevronDown} size={14} />
          </Pressable>
          {expert ? (
            <PriceField
              name="chat-limit"
              label={t("connections.prices.chatLimit")}
              note={t("connections.prices.chatLimitNote")}
              value={form.limit}
              error={form.limitError}
              onChange={form.setLimit}
            />
          ) : null}
        </View>
      ) : null}
      <View className="flex-row flex-wrap gap-2">
        <Button
          testID="prices-save"
          variant="primary"
          disabled={!form.ready}
          busy={form.saving}
          onPress={form.save}
        >
          {t("connections.prices.save")}
        </Button>
        <Button variant="quiet" disabled={form.saving} onPress={onDone}>
          {t("connections.prices.cancel")}
        </Button>
      </View>
    </Card>
  );
}

function PriceField({
  name,
  label,
  spoken,
  value,
  note,
  error,
  onChange,
}: {
  name: string;
  label: string;
  /** The field's whole name, where the words above it say too little by themselves. */
  spoken?: string;
  value: string;
  note?: string;
  error: string | null;
  onChange: (text: string) => void;
}) {
  return (
    <TextField
      id={name}
      label={label}
      {...(spoken ? { accessibilityLabel: spoken } : {})}
      hint={note}
      error={error}
      value={value}
      onChange={onChange}
      keyboardType="decimal-pad"
      autoComplete="off"
    />
  );
}
