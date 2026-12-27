import type { SlidesView } from "@novogent/api/schemas/documents";
import { useAccessStatus, useSlides } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { EmptyState, ListSkeleton } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ActivityIndicator, View } from "react-native";

import type { FileMarks } from "@/components/marks/marking";
import { MarkedWhole } from "@/components/marks/words";
import { openedFile, useOpenedRound } from "@/lib/temporary-files";

import { DocumentView } from "./document-view";
import { DocumentsSetup } from "./documents-setup";
import type { FileSource } from "./viewers";

/** The text of each slide, for slides that cannot be drawn. */
function SlideWords({ slides }: { slides: readonly (readonly string[])[] }) {
  const { t } = useTranslation();
  return (
    <View testID="slide-words" className="rounded-xl bg-elevated shadow-card">
      {slides.map((lines, index) => (
        // oxlint-disable-next-line react/no-array-index-key -- a slide has no name but its place
        <View key={index} className={`gap-1 px-4 py-3 ${index ? "border-t border-line" : ""}`}>
          <Text size="footnote" tone="ink-2" strong accessibilityRole="header">
            {t("files.slides.slide", { page: index + 1 })}
          </Text>
          {lines.length > 0 ? (
            <Text selectable>{lines.join("\n")}</Text>
          ) : (
            <Text size="subhead" tone="ink-3">
              {t("files.slides.empty")}
            </Text>
          )}
        </View>
      ))}
    </View>
  );
}

/** The drawn slides, put on the phone as the PDF they are. */
function DrawnSlides({
  source,
  bytes,
  onBroken,
}: {
  source: FileSource;
  bytes: ArrayBuffer;
  onBroken: () => void;
}) {
  const { t } = useTranslation();
  const round = useOpenedRound();
  const name = `${source.name.replace(/\.[^.]*$/, "")}.pdf`;
  const file = useQuery({
    queryKey: [...source.key("slides"), "phone", round],
    queryFn: async () =>
      (await openedFile(name, async (to) => to.write(new Uint8Array(bytes)))).uri,
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: 0,
    meta: { ownErrorState: true },
  });
  if (file.isError) return <EmptyState title={t("files.view.loadError")} />;
  if (!file.data) return <ListSkeleton rows={6} />;
  return (
    <View testID="slides-ready">
      <DocumentView uri={file.data} kind="pdf" name={source.name} onBroken={onBroken} />
    </View>
  );
}

/**
 * A file of slides, drawn by the server as one page for each. While it draws, the page says so;
 * where it cannot, the text of each slide stands in with the share sheet, and an owner whose server
 * has no program for it can set that up from here.
 */
export default function SlidesReader({
  source,
  read,
  marks,
  onBroken,
}: {
  source: FileSource;
  read: (signal?: AbortSignal) => Promise<SlidesView>;
  marks: FileMarks | null;
  onBroken: () => void;
}) {
  const { t } = useTranslation();
  const { owner } = useAccessStatus();
  const [setup, setSetup] = useState(false);
  const slides = useSlides(source.key("slides"), read);
  const view = slides.data;
  if (slides.isError && !view)
    return <EmptyState title={t("files.view.loadError")} action={source.elsewhere} />;
  if (!view || view.state === "preparing")
    return (
      <View testID="slides-preparing" accessibilityLiveRegion="polite">
        <EmptyState art={<ActivityIndicator />} title={t("files.slides.preparing")} />
      </View>
    );
  if (view.state === "ready")
    return (
      <MarkedWhole marks={marks}>
        <DrawnSlides source={source} bytes={view.bytes} onBroken={onBroken} />
      </MarkedWhole>
    );
  return (
    <View testID="slides-words" className="gap-3">
      <EmptyState
        title={t(`files.slides.${view.reason}`)}
        body={t(view.slides ? "files.slides.words" : "files.slides.wordless")}
        action={
          <View className="flex-row flex-wrap justify-center gap-2">
            {source.elsewhere}
            {owner && view.reason === "noProgram" ? (
              <Button testID="set-up-documents" onPress={() => setSetup(true)}>
                {t("files.documents.open")}
              </Button>
            ) : null}
          </View>
        }
      />
      {view.slides ? <SlideWords slides={view.slides} /> : null}
      <DocumentsSetup open={setup} onOpenChange={setSetup} />
    </View>
  );
}
