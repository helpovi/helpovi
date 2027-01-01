import type { PasswordItem } from "@helpovi/api/schemas/passwords";
import { LOGIN_FILE_BYTES, type LoginItem } from "@helpovi/core";
import { type LoginFileProblem, useLoginFile, usePasswordDetails } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { ListGroup, Row, Tile } from "@helpovi/ui-native/components/list";
import { Notice } from "@helpovi/ui-native/components/states";
import { Text } from "@helpovi/ui-native/components/text";
import { FileUp, Info, KeyRound, TriangleAlert } from "lucide-react-native";
import { View } from "react-native";

import { csvRows } from "@/components/files/csv";
import { CheckRow } from "@/components/group/check-row";
import { pickedText } from "@/lib/picked-text";

/** The rows of the table file the person picks as cells, or why it cannot be read; null for none. */
async function pickedRows(): Promise<string[][] | LoginFileProblem | null> {
  try {
    const picked = await pickedText(LOGIN_FILE_BYTES);
    if (picked === null || picked === "tooLarge") return picked;
    const { rows, broken } = csvRows(picked.text);
    return broken ? "unreadable" : rows;
  } catch {
    return "unreadable";
  }
}

/**
 * Logins from the file a browser or password manager exports: choose it, pick what the Bot gets,
 * and see what was saved. The file is read on the phone and never sent.
 */
export function LoginFile({
  botId,
  name,
  items,
  onClose,
}: {
  botId: string;
  name: string;
  items: readonly PasswordItem[];
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const file = useLoginFile({ botId, items });
  const { step, picked } = file;
  const choose = async () => {
    const rows = await pickedRows();
    if (rows) file.take(rows);
  };
  const cancel = <Button onPress={onClose}>{t("passwords.form.cancel")}</Button>;

  if (step.at === "choose")
    return (
      <>
        <Text tone="ink-2" className="px-1">
          {t("passwords.file.intro", { name })}
        </Text>
        {file.problem ? (
          <View testID="login-file-problem">
            <Notice tone="danger" icon={TriangleAlert}>
              {file.problem}
            </Notice>
          </View>
        ) : null}
        <View className="flex-row flex-wrap gap-2">
          <Button
            testID="choose-login-file"
            variant="primary"
            icon={FileUp}
            onPress={() => void choose()}
          >
            {t("passwords.file.choose")}
          </Button>
          {cancel}
        </View>
      </>
    );

  if (step.at === "pick")
    return (
      <>
        {step.logins.length > 0 ? (
          <ListGroup
            title={t("passwords.file.pick", { name })}
            aside={
              <Button testID="pick-all" size="sm" onPress={file.toggleAll}>
                {t(file.all ? "passwords.file.pickNone" : "passwords.file.pickAll")}
              </Button>
            }
            footer={[
              t("passwords.file.pickNote", { name }),
              step.logins.some(({ item }) => item.codeKey)
                ? t("passwords.file.codeNote", { name })
                : null,
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {step.logins.map(({ row, item }) => (
              <LoginRow
                key={row}
                row={row}
                item={item}
                on={picked.has(row)}
                onToggle={() => file.toggle(row)}
              />
            ))}
          </ListGroup>
        ) : (
          <Notice icon={Info}>{t("passwords.file.nothingNew")}</Notice>
        )}
        {step.leftOut.length > 0 ? (
          <ListGroup title={t("passwords.file.leftOut", { count: step.leftOut.length })}>
            {step.leftOut.map(({ row, label, reason }) => (
              <Row
                key={row}
                title={label || t("passwords.file.row", { row })}
                subtitle={t(`passwords.file.reason.${reason}`)}
              />
            ))}
          </ListGroup>
        ) : null}
        <View className="flex-row flex-wrap gap-2">
          {step.logins.length > 0 ? (
            <Button
              testID="save-logins"
              variant="primary"
              disabled={picked.size === 0}
              onPress={file.save}
            >
              {t("passwords.file.save", { count: picked.size })}
            </Button>
          ) : null}
          {cancel}
        </View>
      </>
    );

  if (step.at === "saving")
    return (
      <Text accessibilityLiveRegion="polite" tone="ink-2" className="px-1 tabular-nums">
        {t("passwords.file.saving", { at: step.done + 1, count: step.count })}
      </Text>
    );

  return (
    <>
      <View testID="logins-saved">
        <Notice
          tone={step.saved > 0 ? "info" : "danger"}
          icon={step.saved > 0 ? Info : TriangleAlert}
        >
          {`${t("passwords.file.saved", { count: step.saved, name })} ${t("passwords.file.deleteFile")}`}
        </Notice>
      </View>
      {step.notSaved.length > 0 ? (
        <ListGroup title={t("passwords.file.notSaved", { count: step.notSaved.length })}>
          {step.notSaved.map(({ row, label, reason }) => (
            <Row key={row} title={label} subtitle={t(`passwords.failure.${reason}`)} />
          ))}
        </ListGroup>
      ) : null}
      <View className="items-start">
        <Button testID="close-login-file" variant="primary" onPress={onClose}>
          {t("passwords.file.done")}
        </Button>
      </View>
    </>
  );
}

function LoginRow({
  row,
  item,
  on,
  onToggle,
}: {
  row: number;
  item: LoginItem;
  on: boolean;
  onToggle: () => void;
}) {
  const details = usePasswordDetails({
    site: item.site ?? null,
    identifier: item.identifier,
    hasCode: Boolean(item.codeKey),
  });
  return (
    <CheckRow
      testID={`login-${row}`}
      art={<Tile icon={KeyRound} />}
      name={item.label}
      lines={[details]}
      whole
      on={on}
      onToggle={onToggle}
    />
  );
}
