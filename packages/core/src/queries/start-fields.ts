import { useTranslation } from "@novogent/i18n";

import { startedBy, type RoutineDraft } from "../index.ts";

/** What the fields that start a routine need, on every client. */
export interface StartFieldsProps {
  botId: string;
  botName: string;
  draft: RoutineDraft;
  onChange: (draft: RoutineDraft) => void;
  /** An address other services call is an owner's to open. */
  owner: boolean;
}

/** The choice between a time and something that happens, as the segmented control takes it. */
export function useStartBy({ draft, onChange }: Pick<StartFieldsProps, "draft" | "onChange">) {
  const { t } = useTranslation();
  return {
    legend: t("routines.starts.legend"),
    value: draft.starts ? ("event" as const) : ("time" as const),
    onChange: (by: "time" | "event") => {
      const next = startedBy(draft, by);
      if (next !== draft) onChange(next);
    },
    options: (["time", "event"] as const).map((value) => ({
      value,
      label: t(`routines.starts.by.${value}`),
      name: t(`routines.starts.by.${value}`),
    })),
  };
}
