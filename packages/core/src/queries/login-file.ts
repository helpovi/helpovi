import type { PasswordFailure, PasswordItem } from "@helpovi/api/schemas/passwords";
import { useTranslation } from "@helpovi/i18n";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import { type FileLogin, type LeftOut, readLogins } from "../connections/index.ts";
import { useApi } from "./api.ts";

/** Why a file gave nothing to pick from. */
export type LoginFileProblem = "unreadable" | "tooLarge" | "noLogins";

interface NotSaved {
  row: number;
  label: string;
  reason: PasswordFailure;
}

type Step =
  | { at: "choose" }
  | { at: "pick"; logins: FileLogin[]; leftOut: LeftOut[] }
  | { at: "saving"; done: number; count: number }
  | { at: "done"; saved: number; notSaved: NotSaved[] };

/**
 * Logins from a file into a Bot's vault: the person picks which ones the Bot gets, and only those
 * leave the device, one at a time. Nothing is picked at first, because a Bot rarely needs them all.
 */
export function useLoginFile({
  botId,
  items,
}: {
  botId: string;
  /** What the Bot has already. */
  items: readonly PasswordItem[];
}) {
  const { t } = useTranslation();
  const { client, orpc } = useApi();
  const queryClient = useQueryClient();
  const [step, setStep] = useState<Step>({ at: "choose" });
  const [problem, setProblem] = useState<LoginFileProblem | null>(null);
  const [picked, setPicked] = useState<ReadonlySet<number>>(new Set());

  /** The file's rows as cells, or why there are none. */
  const take = (rows: readonly (readonly string[])[] | LoginFileProblem) => {
    const read = typeof rows === "string" ? rows : (readLogins(rows, items) ?? "noLogins");
    if (typeof read === "string" || read.logins.length + read.leftOut.length === 0) {
      setProblem(typeof read === "string" ? read : "noLogins");
      return;
    }
    setProblem(null);
    setPicked(new Set());
    setStep({ at: "pick", ...read });
  };

  const save = async () => {
    if (step.at !== "pick") return;
    const chosen = step.logins.filter(({ row }) => picked.has(row));
    if (chosen.length === 0) return;
    const notSaved: NotSaved[] = [];
    for (const [done, { row, item }] of chosen.entries()) {
      setStep({ at: "saving", done, count: chosen.length });
      const reason = await client.passwords.add({ botId, alsoFor: [], item }).then(
        ({ failed }) => failed[0]?.reason ?? null,
        (): PasswordFailure => "failed",
      );
      if (reason) notSaved.push({ row, label: item.label, reason });
    }
    setStep({ at: "done", saved: chosen.length - notSaved.length, notSaved });
    void queryClient.invalidateQueries({ queryKey: orpc.passwords.overview.key() });
    void queryClient.invalidateQueries({ queryKey: orpc.passwords.summary.key() });
  };

  const rows = step.at === "pick" ? step.logins.map(({ row }) => row) : [];
  const all = rows.length > 0 && rows.every((row) => picked.has(row));
  return {
    step,
    problem: problem ? t(`passwords.file.problem.${problem}`) : null,
    take,
    picked,
    toggle: (row: number) =>
      setPicked((now) => {
        const next = new Set(now);
        if (!next.delete(row)) next.add(row);
        return next;
      }),
    all,
    toggleAll: () => setPicked(all ? new Set() : new Set(rows)),
    save: () => void save(),
  };
}
