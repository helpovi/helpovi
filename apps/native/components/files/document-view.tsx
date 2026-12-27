import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import type { ReadFile } from "@novogent/ui-native/file-readers";
import { Expand } from "lucide-react-native";
import { useState } from "react";
import { Platform, useWindowDimensions, View } from "react-native";
import { WebView } from "react-native-webview";

import { Lightbox } from "@/components/lightbox";
import { openLink } from "@/lib/browser";
import { useSession } from "@/lib/session";

import { ReaderFrame } from "./reader-frame";

/** What a viewer shows in, at most three quarters of the screen, so the page scrolls beside it. */
export const useStage = () => useWindowDimensions().height * 0.7;

export function FullScreen({ onPress }: { onPress: () => void }) {
  const { t } = useTranslation();
  return (
    <Button testID="full-screen" size="sm" icon={Expand} onPress={onPress}>
      {t("common.fullScreen")}
    </Button>
  );
}

/**
 * A PDF, a workbook or a Word document as the iPhone's own reader draws it, from its copy on the
 * phone: no script runs in it, and a link in it opens as any link does.
 */
function DocumentFrame({
  uri,
  name,
  onBroken,
}: {
  uri: string;
  name: string;
  onBroken: () => void;
}) {
  const { workspace } = useSession();
  return (
    <WebView
      testID="document"
      accessibilityLabel={name}
      source={{ uri }}
      // The library opens an address outside this list on its own, so the next line decides alone.
      originWhitelist={["*"]}
      allowingReadAccessToURL={uri}
      incognito
      javaScriptEnabled={false}
      domStorageEnabled={false}
      sharedCookiesEnabled={false}
      onShouldStartLoadWithRequest={({ url }) => {
        if (url.split("#", 1)[0] === uri) return true;
        if (/^(https?|mailto|tel):/i.test(url)) void openLink(url, workspace.origin);
        return false;
      }}
      onError={onBroken}
      style={{ flex: 1, backgroundColor: "transparent" }}
    />
  );
}

/** A document on this phone: read by the iPhone itself, or by the web's readers where the system has none. */
export function DocumentView({
  uri,
  kind,
  name,
  onBroken,
}: {
  uri: string;
  kind: ReadFile;
  name: string;
  onBroken: () => void;
}) {
  const stage = useStage();
  const [full, setFull] = useState(false);
  const shared = { uri, name, onBroken };
  const frame =
    Platform.OS === "ios" ? (
      <DocumentFrame {...shared} />
    ) : (
      <ReaderFrame key={uri} kind={kind} {...shared} />
    );
  return (
    <View className="gap-2">
      <View
        style={{ height: stage }}
        className="overflow-hidden rounded-xl bg-elevated shadow-card"
      >
        {frame}
      </View>
      <View className="items-end">
        <FullScreen onPress={() => setFull(true)} />
      </View>
      <Lightbox open={full} onClose={() => setFull(false)} title={name} zooms={false}>
        {frame}
      </Lightbox>
    </View>
  );
}
