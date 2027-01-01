import { getDocumentAsync } from "expo-document-picker";
import { File as StoredFile } from "expo-file-system";

/**
 * The words of a file the person picks, of at most `limit` bytes; null when they pick none. The
 * picker's copy goes as soon as it is read, because the file may hold what only this screen may see.
 */
export async function pickedText(limit: number): Promise<{ text: string } | "tooLarge" | null> {
  // Phones name a table file's kind in several ways, so the picker shows every file.
  const { assets } = await getDocumentAsync({ copyToCacheDirectory: true });
  const [picked] = assets ?? [];
  if (!picked) return null;
  const copy = new StoredFile(picked.uri);
  try {
    return copy.size > limit ? "tooLarge" : { text: await copy.text() };
  } finally {
    copy.delete();
  }
}
