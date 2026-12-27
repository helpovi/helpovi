import { useLocalSearchParams } from "expo-router";

import { HandedFileView } from "@/components/files/handed-file";

/** A file a Bot handed over, with the versions kept of it. */
export default function HandedFile() {
  const { fileId = "" } = useLocalSearchParams<{ fileId: string }>();
  return <HandedFileView key={fileId} id={fileId} />;
}
