import { type TrashRow, useTrash } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { ListGroup, Tile } from "@novogent/ui-native/components/list";
import { Menu } from "@novogent/ui-native/components/select";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { EmptyState, ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { Bot, Ellipsis, MessagesSquare, Trash2 } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { SettingsPage } from "@/components/settings/settings-page";

/**
 * What was deleted and can still come back: Bots for owners, topics for whoever could read them.
 * Restore asks nothing; deleting for good asks once, because nothing brings it back.
 */
export default function DeletedScreen() {
  const { t } = useTranslation();
  const { list, bots, topics, busy, restore, purge } = useTrash();
  const [purging, setPurging] = useState<TrashRow | null>(null);
  const [asking, setAsking] = useState(false);
  const group = (title: string, rows: readonly TrashRow[], footer?: string) =>
    rows.length ? (
      <ListGroup title={title} footer={footer}>
        {rows.map((row) => (
          <DeletedRow
            key={row.item.id}
            row={row}
            busy={busy === row.item.id}
            disabled={busy !== null}
            onRestore={() => void restore(row)}
            onPurge={() => {
              setPurging(row);
              setAsking(true);
            }}
          />
        ))}
      </ListGroup>
    ) : null;

  return (
    <SettingsPage title={t("trash.title")} intro={t("trash.intro")}>
      {list.isPending ? (
        <ListSkeleton rows={3} />
      ) : list.isError ? (
        <LoadError message={t("trash.loadError")} onRetry={() => void list.refetch()} />
      ) : bots.length + topics.length === 0 ? (
        <EmptyState title={t("trash.empty")} />
      ) : (
        <>
          {group(t("trash.bots"), bots, t("trash.restoreNote"))}
          {group(t("trash.topics"), topics)}
        </>
      )}
      {purging ? (
        <PurgeSheet
          open={asking}
          row={purging}
          busy={busy === purging.item.id}
          onClose={() => setAsking(false)}
          onConfirm={() =>
            void purge(purging).then((done) => {
              if (done) setAsking(false);
            })
          }
        />
      ) : null}
    </SettingsPage>
  );
}

function DeletedRow({
  row,
  busy,
  disabled,
  onRestore,
  onPurge,
}: {
  row: TrashRow;
  busy: boolean;
  disabled: boolean;
  onRestore: () => void;
  onPurge: () => void;
}) {
  const { t } = useTranslation();
  const [menu, setMenu] = useState(false);
  const { item, name, about, note } = row;
  return (
    <View testID={`deleted-${item.id}`} className="gap-2 px-4 py-3">
      <View className="flex-row items-start gap-3">
        <Tile icon={item.kind === "bot" ? Bot : MessagesSquare} />
        <View className="flex-1">
          <Text size="subhead">{name}</Text>
          <Text size="footnote" tone="ink-2">
            {about.join(" · ")}
          </Text>
          {note ? <Text size="footnote">{note}</Text> : null}
        </View>
      </View>
      {row.canRestore || row.canPurge ? (
        <View className="flex-row flex-wrap items-center gap-1 ps-11">
          {row.canRestore ? (
            <Button
              testID="restore-deleted"
              size="sm"
              busy={busy}
              disabled={disabled}
              accessibilityLabel={t("trash.restoreNamed", { name })}
              onPress={onRestore}
            >
              {t("trash.restore")}
            </Button>
          ) : null}
          {row.canPurge ? (
            <>
              <IconButton
                testID="deleted-options"
                icon={Ellipsis}
                label={t("trash.options", { name })}
                disabled={disabled}
                onPress={() => setMenu(true)}
              />
              <Menu
                open={menu}
                onClose={() => setMenu(false)}
                title={name}
                actions={[
                  {
                    label: t("trash.purge"),
                    icon: Trash2,
                    danger: true,
                    onPress: onPurge,
                  },
                ]}
              />
            </>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

/** The one question before something is deleted for good. */
function PurgeSheet({
  open,
  row,
  busy,
  onClose,
  onConfirm,
}: {
  open: boolean;
  row: TrashRow;
  busy: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const { t } = useTranslation();
  return (
    <Sheet
      open={open}
      onClose={() => {
        if (!busy) onClose();
      }}
      title={t("trash.confirm.title", { name: row.name })}
      footer={
        <View className="gap-2">
          <Button
            testID="purge-deleted-confirm"
            variant="danger"
            size="lg"
            busy={busy}
            onPress={onConfirm}
          >
            {t("trash.confirm.confirm")}
          </Button>
          <Button testID="keep-deleted" size="lg" disabled={busy} onPress={onClose}>
            {t("trash.confirm.cancel")}
          </Button>
        </View>
      }
    >
      <Text size="subhead" tone="ink-2" className="px-5">
        {t(`trash.confirm.${row.item.kind}`)}
      </Text>
    </Sheet>
  );
}
