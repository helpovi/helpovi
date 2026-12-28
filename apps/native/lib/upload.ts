import type { AppRouterClient } from "@helpovi/api/routers/index";
import { UPLOAD_CHUNK_BYTES, UPLOAD_MAX_BYTES } from "@helpovi/api/schemas/files";
import { createUploads, LONG_PASTE_CHARS, pastedTextName, type Uploads } from "@helpovi/core";
import { useApi, useAttachedFiles } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { useQueryClient } from "@tanstack/react-query";
import { getImageAsync, hasImageAsync } from "expo-clipboard";
import { getDocumentAsync } from "expo-document-picker";
import { File as StoredFile } from "expo-file-system";
import {
  type ImagePickerAsset,
  type ImagePickerOptions,
  launchCameraAsync,
  launchImageLibraryAsync,
  requestCameraPermissionsAsync,
  UIImagePickerPreferredAssetRepresentationMode,
} from "expo-image-picker";
import { useMemo, useState, useSyncExternalStore } from "react";

import { type LocalFile, localFile } from "./local-file";
import { useSession } from "./session";
import { outgoingFile, removeTemporary } from "./temporary-files";

/** Moves what a picker left in its own folder to one that is emptied, under its own name. */
async function taken(uri: string, name: string, type: string): Promise<LocalFile> {
  const file = outgoingFile(name);
  await new StoredFile(uri).move(file);
  return localFile(new StoredFile(file.uri), name, type);
}

const fromAsset = (asset: ImagePickerAsset) =>
  taken(
    asset.uri,
    asset.fileName ?? asset.uri.slice(asset.uri.lastIndexOf("/") + 1),
    asset.mimeType ?? (asset.type === "video" ? "video/mp4" : "image/jpeg"),
  );

const PICTURES: ImagePickerOptions = {
  mediaTypes: ["images", "videos"],
  quality: 1,
  // Pictures come as JPEG rather than HEIC, which many models and computers cannot read.
  preferredAssetRepresentationMode: UIImagePickerPreferredAssetRepresentationMode.Compatible,
};

/** The places a file comes from on a phone. Each hands what was picked to `add`. */
export interface FileSources {
  library: () => Promise<void>;
  camera: () => Promise<void>;
  documents: () => Promise<void>;
  /** Takes the picture on the clipboard, or says that it holds none. */
  pastePicture: () => Promise<void>;
  /** Takes a long pasted text as a text file; false for one that belongs in the message box. */
  pasteText: (text: string) => Promise<boolean>;
}

export function useFileSources(add: (files: LocalFile[]) => void): FileSources {
  const { t } = useTranslation();
  const { tell } = useApi();
  const told = async (work: () => Promise<LocalFile[]>) => {
    try {
      const files = await work();
      if (files.length > 0) add(files);
      return files.length > 0;
    } catch {
      tell({ tone: "error", text: t("phone.files.notRead") });
      return false;
    }
  };
  return {
    library: async () => {
      await told(async () => {
        const { assets } = await launchImageLibraryAsync({
          ...PICTURES,
          allowsMultipleSelection: true,
          orderedSelection: true,
        });
        return Promise.all((assets ?? []).map(fromAsset));
      });
    },
    camera: async () => {
      if (!(await requestCameraPermissionsAsync()).granted) {
        tell({ tone: "error", text: t("phone.files.noCamera") });
        return;
      }
      await told(async () => {
        const { assets } = await launchCameraAsync(PICTURES);
        return Promise.all((assets ?? []).map(fromAsset));
      });
    },
    documents: async () => {
      await told(async () => {
        const { assets } = await getDocumentAsync({ multiple: true, copyToCacheDirectory: true });
        return Promise.all(
          (assets ?? []).map(({ uri, name, mimeType }) => taken(uri, name, mimeType ?? "")),
        );
      });
    },
    pastePicture: async () => {
      await told(async () => {
        const picture = (await hasImageAsync()) ? await getImageAsync({ format: "png" }) : null;
        if (!picture) {
          tell({ tone: "error", text: t("phone.files.noPicture") });
          return [];
        }
        const file = outgoingFile("image.png");
        await file.write(picture.data.slice(picture.data.indexOf(",") + 1), { encoding: "base64" });
        return [localFile(file, "image.png", "image/png")];
      });
    },
    pasteText: async (text) => {
      if (text.length <= LONG_PASTE_CHARS) return false;
      return told(async () => {
        const name = pastedTextName(new Date());
        const file = outgoingFile(name);
        await file.write(text);
        return [localFile(file, name, "text/plain")];
      });
    },
  };
}

/** How a file in the message box stands on its way to the server. */
export interface Transfer {
  /** From 0 to 1. */
  share: number;
  failed: boolean;
}

interface Going {
  stop: AbortController;
  again: () => void;
}

/**
 * The files of a message to a Bot, from picking to the staged file the message names. One that did
 * not arrive stays with `failed` set and goes again through `retry`, and `remove` ends one on its
 * way. The phone keeps each until its message goes, since one kept for later goes with the file itself.
 */
export function useAttachments({ botId, topic = null }: { botId: string; topic?: string | null }) {
  const { t } = useTranslation();
  const { client, tell } = useApi();
  const [transfers, setTransfers] = useState<ReadonlyMap<LocalFile, Transfer>>(new Map());
  const [going] = useState(() => new WeakMap<LocalFile, Going>());
  const stands = (file: LocalFile, transfer: Transfer) =>
    setTransfers((all) => new Map(all).set(file, transfer));

  const attached = useAttachedFiles<LocalFile>({
    // It settles only once the file arrived, so a failed one stays in the box for another try.
    upload: (file) =>
      new Promise((resolve) => {
        const start = () => {
          const stop = new AbortController();
          going.set(file, { stop, again: start });
          file.signal = stop.signal;
          file.onProgress = (sent) =>
            stands(file, { share: file.size ? sent / file.size : 1, failed: false });
          stands(file, { share: 0, failed: false });
          client.bots.upload({ botId, topic, file }).then(resolve, () => {
            if (stop.signal.aborted) return;
            stands(file, { share: 0, failed: true });
            tell({
              tone: "error",
              text: t("chat.composer.uploadFailed", { name: file.name }),
            });
          });
        };
        start();
      }),
    preview: uriOf,
    release: removeTemporary,
  });

  const sources = useFileSources(attached.add);
  const fileOf = (key: string) => attached.files.find((each) => each.key === key)?.file;
  return {
    files: attached.files.map((each) => ({
      ...each,
      transfer: transfers.get(each.file) ?? { share: 0, failed: false },
    })),
    add: attached.add,
    sources,
    retry: (key: string) => {
      const file = fileOf(key);
      if (file) going.get(file)?.again();
    },
    remove: (key: string) => {
      const file = fileOf(key);
      if (file) {
        going.get(file)?.stop.abort();
        removeTemporary(file.uri);
      }
      attached.remove(key);
    },
    /** The staged files as their message goes; null, with a notice, while one has not arrived. */
    take: () => {
      const failed = attached.files.find(({ file }) => transfers.get(file)?.failed);
      if (!failed) return attached.take();
      tell({ tone: "error", text: t("chat.composer.uploadFailed", { name: failed.file.name }) });
      return null;
    },
  };
}

const uriOf = (file: LocalFile) => file.uri;

interface Store {
  uploads: Uploads;
  /** The phone's own copy of each file on the list, by the upload's key. */
  copies: Map<string, string>;
}

const stores = new WeakMap<AppRouterClient, Store>();

/** The uploads into the working folder, which go on while the person moves between pages. */
export function useUploads() {
  const session = useSession();
  const { orpc, tell } = useApi();
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const { uploads, copies } = useMemo<Store>(() => {
    const known = stores.get(session.client);
    if (known) return known;
    const made = createUploads(session.client, UPLOAD_CHUNK_BYTES, (_entry, parent) => {
      void queryClient.invalidateQueries({
        queryKey: orpc.files.list.queryKey({ input: { path: parent } }),
      });
    });
    const store: Store = { uploads: made, copies: new Map() };
    // What the phone kept of a file goes once the server has it, or once it leaves the list.
    made.subscribe(() => {
      const items = made.snapshot();
      for (const [key, uri] of store.copies) {
        const item = items.find((each) => each.key === key);
        if (item && item.state !== "done") continue;
        store.copies.delete(key);
        removeTemporary(uri);
      }
    });
    stores.set(session.client, store);
    return store;
  }, [session, orpc, queryClient]);
  const items = useSyncExternalStore(uploads.subscribe, uploads.snapshot, uploads.snapshot);
  return {
    items,
    uploads,
    /** Sends picked files to the folder `parent`; one over the upload cap is refused at once. */
    sendTo: (parent: string, files: readonly LocalFile[]) => {
      const fits = files.filter((file) => {
        if (file.size <= UPLOAD_MAX_BYTES) return true;
        removeTemporary(file.uri);
        tell({ tone: "error", text: t("files.uploads.tooBig", { name: file.name }) });
        return false;
      });
      for (const file of fits) {
        uploads.add([{ file, name: file.name }], parent);
        const item = uploads.snapshot().at(-1);
        if (item) copies.set(item.key, file.uri);
      }
    },
  };
}
