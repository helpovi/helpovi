import {
  VERSION_DAYS,
  VERSION_SPACES,
  VERSIONS_MAX,
  type FileVersionItem,
  type HeldVersions,
} from "@novogent/api/schemas/file-versions";
import { useTranslation } from "@novogent/i18n";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { fileSize } from "../chat/attachments.ts";
import { dateFormat, dayKey, daysApart } from "../index.ts";
import { useApi } from "./api.ts";
import { DRAWN_PAGES } from "./chat-parts.ts";
import { errorCodeOf } from "./error-key.ts";
import { FILE_LOOKS } from "./file-versions.ts";
import { useFileTime } from "./files.ts";
import { useAccessStatus } from "./settings.ts";

/** Names a version's content in the query cache; it never changes under one. */
export const handedVersionKey = (id: string, version?: string) =>
  version ? (["handed-version", id, version] as const) : (["handed-version", id] as const);

/** What a list says of a file's kept versions; null where none is kept. */
export function useVersionsLine() {
  const { t } = useTranslation();
  return useCallback(
    (held: HeldVersions | undefined): { id: string; text: string; several: boolean } | null => {
      if (!held?.count) return null;
      const { id, count, others } = held;
      return {
        id,
        text:
          count === 1 && others > 0
            ? t("files.versions.beside", { count: others })
            : t("files.versions.count", { count }),
        /** There is something to compare: another version, or a file of nearly its name. */
        several: count > 1 || others > 0,
      };
    },
    [t],
  );
}

const PROBLEMS = {
  ELSEWHERE: "files.versions.problem.elsewhere",
  CHANGED: "files.versions.problem.changed",
  GONE: "files.versions.problem.gone",
} as const;

const isProblem = (code: string): code is keyof typeof PROBLEMS => Object.hasOwn(PROBLEMS, code);

/** When a version came to be, always with its time: several of one day must read apart. */
function useVersionTime(): (at: number) => string {
  const { i18n } = useTranslation();
  const fileTime = useFileTime();
  return useMemo(() => {
    const dated = dateFormat(i18n.language, {
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
    });
    return (at) =>
      daysApart(dayKey(at), dayKey(Date.now())) < 7 ? fileTime(at, true) : dated.format(at);
  }, [i18n.language, fileTime]);
}

/** Puts an earlier version of a file back in its place; the notice offers the way back. */
function useGoBack(id: string, onDone?: () => void) {
  const { t } = useTranslation();
  const { client, orpc, tell } = useApi();
  const queryClient = useQueryClient();
  // Declared with its type, because the mutation names it while its own type is inferred.
  function goTo(version: string): void {
    use.mutate(version);
  }
  const use = useMutation({
    mutationFn: (version: string) => client.fileVersions.use({ id, version }),
    onSuccess: ({ before }) => {
      onDone?.();
      for (const queryKey of [
        orpc.files.handedOver.key(),
        orpc.fileVersions.read.key({ input: { id } }),
        FILE_LOOKS,
        DRAWN_PAGES,
      ])
        void queryClient.invalidateQueries({ queryKey });
      tell({
        text: t("files.versions.used"),
        ...(before ? { action: { label: t("files.undo"), onPress: () => goTo(before) } } : {}),
      });
    },
    onError: (error) => {
      const code = errorCodeOf(error);
      tell({
        tone: "error",
        text: t(code && isProblem(code) ? PROBLEMS[code] : "files.versions.problem.failed"),
      });
    },
  });
  return use;
}

/**
 * The way back from what a Bot last changed in a file it handed over: puts the version before it in
 * its place. Null when a person went back already, the version before was not kept, or the reply of
 * `rowId` is not the one that changed it.
 */
export function useUndoChange(
  held: HeldVersions | undefined,
  rowId?: number | null,
): { undo: () => void; undoing: boolean } | null {
  const { orpc } = useApi();
  const id = held?.id ?? "";
  const { data, refetch } = useQuery({
    ...orpc.fileVersions.read.queryOptions({ input: { id } }),
    enabled: held !== undefined && held.count > 1,
    staleTime: 0,
    meta: { ownErrorState: true },
  });
  // The chat reads its history again after each reply, which may have handed the file over anew.
  const seen = useRef(held);
  useEffect(() => {
    if (seen.current === held) return;
    seen.current = held;
    if (held && held.count > 1) void refetch({ cancelRefetch: false });
  }, [held, refetch]);
  const use = useGoBack(id);
  const [newest, before] = data?.versions ?? [];
  if (!data?.canUse || !newest || newest.back || !before?.kept) return null;
  if (newest.rowId === null || (rowId !== undefined && rowId !== newest.rowId)) return null;
  return { undo: () => use.mutate(before.id), undoing: use.isPending };
}

/** A version as the file's page lists it. */
export interface VersionRow {
  version: FileVersionItem;
  when: string;
  /** How it came to be, and its size. */
  about: string;
  newest: boolean;
}

/**
 * The page of a file a Bot handed over: its versions, the one that shows, and what the person does
 * with them. Going back adds a version, and its notice offers the way back.
 */
export function useHandedFile(id: string) {
  const { t, i18n } = useTranslation();
  const { client, orpc, tell } = useApi();
  const queryClient = useQueryClient();
  const timeOf = useVersionTime();
  const file = useQuery({
    ...orpc.fileVersions.read.queryOptions({ input: { id } }),
    meta: { ownErrorState: true },
  });
  const [picked, setPicked] = useState<string | null>(null);
  // The newest shows again after it: it then holds what was asked for.
  const use = useGoBack(id, () => setPicked(null));
  const forget = useMutation({
    mutationFn: () => client.fileVersions.forget({ id }),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: handedVersionKey(id) });
      void queryClient.invalidateQueries({ queryKey: orpc.files.handedOver.key() });
      tell({ text: t("files.versions.forgotten") });
    },
    onError: () => tell({ tone: "error", text: t("files.versions.forgetFailed") }),
  });

  const aboutOf = ({ rowId, back, size, kept }: FileVersionItem): string => {
    const how = back
      ? back.by
        ? t("files.versions.back", { name: back.by, when: timeOf(back.to) })
        : t("files.versions.backUnnamed", { when: timeOf(back.to) })
      : t(rowId === null ? "files.versions.found" : "files.versions.handed");
    const parts = [how, fileSize(size, i18n.language)];
    if (!kept) parts.push(t("files.versions.tooLarge"));
    return parts.join(" · ");
  };
  const rows = (file.data?.versions ?? []).map((version, index): VersionRow => ({
    version,
    when: timeOf(version.at),
    about: aboutOf(version),
    newest: index === 0,
  }));
  const kept = rows.filter(({ version }) => version.kept);
  const code = errorCodeOf(file.error);
  return {
    file,
    /** The file, its chat or its versions are gone, or were never this person's. */
    missing: code === "NOT_FOUND" || code === "BAD_REQUEST" || code === "FORBIDDEN",
    rows,
    /** The version that shows: the one picked, else the newest that was kept. */
    shown: kept.find(({ version }) => version.id === picked) ?? kept[0] ?? null,
    pick: setPicked,
    note: t("files.versions.note", { max: VERSIONS_MAX, days: VERSION_DAYS }),
    use,
    forget,
  };
}

const GB = 1024 ** 3;

/** How much all kept versions may take, for an owner; null for anybody else and until it is read. */
export function useVersionSpace() {
  const { t, i18n } = useTranslation();
  const { client, orpc, tell } = useApi();
  const queryClient = useQueryClient();
  const { owner } = useAccessStatus();
  const space = useQuery({
    ...orpc.fileVersions.space.queryOptions(),
    enabled: owner,
    meta: { ownErrorState: true },
  });
  const set = useMutation({
    mutationFn: (limit: number) => client.fileVersions.setSpace({ limit }),
    onSuccess: (now) => queryClient.setQueryData(orpc.fileVersions.space.queryKey(), now),
    onError: () => tell({ tone: "error", text: t("files.versions.space.failed") }),
  });
  if (!owner || !space.data) return null;
  const sizeOf = (bytes: number) =>
    bytes >= GB
      ? new Intl.NumberFormat(i18n.language, {
          style: "unit",
          unit: "gigabyte",
          maximumFractionDigits: 1,
        }).format(bytes / GB)
      : fileSize(bytes, i18n.language);
  return {
    value: String(set.isPending ? set.variables : space.data.limit),
    options: VERSION_SPACES.map((bytes) => ({ value: String(bytes), label: sizeOf(bytes) })),
    note: t("files.versions.space.note", {
      used: space.data.used > 0 ? sizeOf(space.data.used) : t("files.versions.space.nothing"),
    }),
    busy: set.isPending,
    set: (value: string) => set.mutate(Number(value)),
  };
}
