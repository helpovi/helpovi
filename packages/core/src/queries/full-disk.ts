import type { FullDisk } from "@helpovi/api/schemas/repairs";
import { useTranslation } from "@helpovi/i18n";
import { useQuery } from "@tanstack/react-query";

import { useApi } from "./api.ts";
import { useAccessStatus, useFormat } from "./settings.ts";

/** The server's disk while it is nearly full, as a list of one; empty for anyone but an owner. */
export function useFullDisk(): FullDisk[] {
  const { orpc } = useApi();
  const { owner } = useAccessStatus();
  const disk = useQuery({
    ...orpc.repairs.fullDisk.queryOptions(),
    enabled: owner,
    meta: { ownErrorState: true },
  });
  return disk.data ? [disk.data] : [];
}

/** It in words, with the message that asks a Bot to find what takes the room. */
export function useFullDiskWords() {
  const { t } = useTranslation();
  const format = useFormat();
  return ({ level, freeMb, totalMb }: FullDisk) => {
    const room = { free: format.megabytes(freeMb), total: format.megabytes(totalMb) };
    return {
      title: t(`shell.forYou.disk.${level}`),
      text: t("shell.forYou.disk.text", room),
      draft: t("shell.forYou.disk.draft", room),
    };
  };
}
