import type { DocumentsState } from "@novogent/api/schemas/documents";
import { fileSize } from "@novogent/core";
import { useDocuments, useReadiness, useSetUpDocuments } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { ListSkeleton, LoadError, Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { CircleCheck, Info, TriangleAlert } from "lucide-react-native";
import { useRef } from "react";
import { View } from "react-native";

import { go } from "@/lib/go";

type Running = Extract<DocumentsState["setup"], { state: "running" }>;

function SetupProgress({ setup }: { setup: Running }) {
  const { t } = useTranslation();
  const step = t(`files.documents.step.${setup.step}`);
  const share = setup.done ?? 0.03;
  return (
    <View
      testID={`documents-setup-${setup.step}`}
      className="gap-2.5 rounded-xl bg-fill-1 px-4 py-3.5"
    >
      <Text size="subhead" strong accessibilityLiveRegion="polite">
        {step}
      </Text>
      <View
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={t("files.documents.progress")}
        accessibilityValue={
          setup.done === null
            ? { text: step }
            : { min: 0, max: 100, now: Math.round(setup.done * 100) }
        }
        className="h-1.5 overflow-hidden rounded-full bg-fill-2"
      >
        <View style={{ width: `${share * 100}%` }} className="h-full rounded-full bg-accent" />
      </View>
      <Text size="footnote" tone="ink-2">
        {t("files.documents.goesOn")}
      </Text>
    </View>
  );
}

/** The way to the main Bot where Novogent has no program to bring to this server. */
function AskMainBot({ onAsk }: { onAsk: (botId: string) => void }) {
  const { t } = useTranslation();
  const { main, mainName } = useReadiness();
  return (
    <Notice
      icon={Info}
      action={
        main ? (
          <Button testID="ask-main-bot" size="sm" onPress={() => onAsk(main.id)}>
            {t("files.documents.ask", { main: main.name })}
          </Button>
        ) : undefined
      }
    >
      {t("files.documents.byBot", { main: mainName })}
    </Notice>
  );
}

function SetupBody({ state, onAsk }: { state: DocumentsState; onAsk: (botId: string) => void }) {
  const { t, i18n } = useTranslation();
  const start = useSetUpDocuments();
  const { word, drawing, setup, download } = state;
  if (setup.state === "running") return <SetupProgress setup={setup} />;
  const failed = setup.state === "failed";
  if (word && drawing && !failed)
    return (
      <View testID="documents-setup-ready">
        <Notice icon={CircleCheck}>{t("files.documents.ready")}</Notice>
      </View>
    );
  const brings = !drawing && download !== null;
  return (
    <View className="gap-4">
      {failed ? (
        <Notice tone="danger" icon={TriangleAlert}>
          {t(`files.documents.problem.${setup.problem}`)}
        </Notice>
      ) : null}
      {brings || !word || failed ? (
        <>
          <Text size="subhead">
            {brings
              ? t("files.documents.size", { size: fileSize(download, i18n.language) })
              : t("files.documents.small")}
          </Text>
          <Button
            testID="start-documents"
            variant="primary"
            size="lg"
            busy={start.isPending}
            onPress={() => start.mutate()}
          >
            {t(failed ? "files.documents.again" : "files.documents.start")}
          </Button>
        </>
      ) : null}
      {!drawing && download === null ? <AskMainBot onAsk={onAsk} /> : null}
    </View>
  );
}

/** What an owner sets up once for slides, Word and PDF files, and how far it is. */
export function DocumentsSetup({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useTranslation();
  const documents = useDocuments(open);
  const asking = useRef<string | null>(null);
  return (
    <Sheet
      open={open}
      onClose={() => onOpenChange(false)}
      onGone={() => {
        const bot = asking.current;
        asking.current = null;
        if (bot)
          go(
            `/bots/${encodeURIComponent(bot)}?text=${encodeURIComponent(t("files.documents.draft"))}`,
          );
      }}
      title={t("files.documents.title")}
    >
      <View className="gap-4 px-5 pt-1">
        <Text size="subhead" tone="ink-2">
          {t("files.documents.intro")}
        </Text>
        {documents.data ? (
          <SetupBody
            state={documents.data}
            onAsk={(botId) => {
              asking.current = botId;
              onOpenChange(false);
            }}
          />
        ) : documents.isError ? (
          <LoadError message={t("errors.unknown")} onRetry={() => void documents.refetch()} />
        ) : (
          <ListSkeleton rows={2} />
        )}
      </View>
    </Sheet>
  );
}
