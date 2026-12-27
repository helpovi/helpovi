import { fileCategory } from "@novogent/api/schemas/file-kinds";
import { CARD_ANSWER_MAX } from "@novogent/api/schemas/hub";
import { type AnswerFile, withFiles } from "@novogent/core";
import type { ComingFile, FieldFiles } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { IconButton } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Icon } from "@novogent/ui-native/components/icon";
import { Text } from "@novogent/ui-native/components/text";
import { Paperclip, RotateCw, X } from "lucide-react-native";
import { useState } from "react";
import { ActivityIndicator, View } from "react-native";

import { FILE_ICONS } from "@/components/files/icons";
import { FileSourcesMenu } from "@/components/files/picked-files";
import { useShell } from "@/components/shell/shell-context";
import { useFileSources } from "@/lib/upload";

/**
 * The field for an answer in a person's own words. A picture or another file goes with it, for
 * whoever may give Bots files; the answer names each one's path. It stands under `UploadApi`, whose
 * client carries the files.
 */
export function AnswerWords({
  label,
  value,
  files,
  disabled = false,
  onValue,
  testID,
  placeholder,
}: {
  label: string;
  value: string;
  files: FieldFiles;
  disabled?: boolean;
  onValue: (value: string) => void;
  testID?: string;
  placeholder?: string;
}) {
  const { t } = useTranslation();
  // The server takes files into the attachments from whoever gives some Bot work.
  const gives = useShell().roster.rows.some((row) => row.can.assign);
  const [picking, setPicking] = useState(false);
  const sources = useFileSources((picked) => files.attach([...picked]));
  const paths = files.given.map(({ path }) => path);
  return (
    <View className="gap-2">
      <Field
        testID={testID}
        label={label}
        placeholder={placeholder}
        value={value}
        onChangeText={onValue}
        editable={!disabled}
        multiline
        maxLength={Math.max(0, CARD_ANSWER_MAX - withFiles(" ", paths).length)}
      />
      {gives ? (
        <View className="flex-row flex-wrap items-center gap-2">
          <IconButton
            testID="answer-attach"
            icon={Paperclip}
            variant="filled"
            label={t("asks.files.attach")}
            disabled={disabled}
            onPress={() => setPicking(true)}
          />
          {files.given.map((file) => (
            <FileChip
              key={file.path}
              file={file}
              name={file.name}
              files={files}
              disabled={disabled}
            />
          ))}
          {files.coming.map((file) => (
            <FileChip
              key={file.key}
              file={file}
              name={file.file.name}
              files={files}
              disabled={disabled}
            />
          ))}
          <FileSourcesMenu open={picking} onClose={() => setPicking(false)} sources={sources} />
        </View>
      ) : null}
      {files.coming.some(({ failed }) => failed) ? (
        <Text
          size="footnote"
          tone="danger"
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
        >
          {t("asks.files.failed")}
        </Text>
      ) : null}
    </View>
  );
}

function FileChip({
  file,
  name,
  files,
  disabled,
}: {
  file: AnswerFile | ComingFile;
  name: string;
  files: FieldFiles;
  disabled: boolean;
}) {
  const { t } = useTranslation();
  const coming = "key" in file ? file : null;
  const failed = coming?.failed === true;
  return (
    <View
      testID={`answer-file-${coming ? (failed ? "failed" : "uploading") : "given"}`}
      accessibilityState={{ busy: coming !== null && !failed }}
      className="max-w-full flex-row items-center gap-2 rounded-full bg-fill-2 ps-3.5"
    >
      {coming && !failed ? (
        <ActivityIndicator size="small" />
      ) : (
        <Icon icon={FILE_ICONS[fileCategory(name)]} size={16} tone={failed ? "danger" : "ink-2"} />
      )}
      <Text size="footnote" numberOfLines={1} className="shrink">
        {name}
      </Text>
      <View className="flex-row">
        {coming && failed ? (
          <IconButton
            icon={RotateCw}
            label={t("asks.files.retry", { name })}
            disabled={disabled}
            onPress={() => files.retry(coming.key)}
          />
        ) : null}
        <IconButton
          icon={X}
          label={t("shell.give.detach", { name })}
          disabled={disabled}
          onPress={() => files.remove(file)}
        />
      </View>
    </View>
  );
}
