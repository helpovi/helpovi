import { useTranslation } from "@helpovi/i18n";
import type { ReactNode } from "react";

/** The line over the first message that came since the reader last had the conversation open. */
function NewLine() {
  const { t } = useTranslation();
  return (
    <div
      role="separator"
      aria-label={t("chat.newMessages")}
      data-new-line
      className="flex items-center gap-3"
    >
      <span className="h-px flex-1 bg-line-strong" />
      <span className="rounded-full bg-highlight px-2.5 py-0.5 text-caption font-medium text-highlight-ink">
        {t("chat.newMessages")}
      </span>
      <span className="h-px flex-1 bg-line-strong" />
    </div>
  );
}

/** Draws a list with the line over the item `first` names. */
export function withNewLine<T extends { id: string }>(
  list: readonly T[],
  first: string | null,
  draw: (item: T, index: number) => ReactNode,
): ReactNode[] {
  return list.map((item, index) =>
    item.id === first ? [<NewLine key="new-line" />, draw(item, index)] : draw(item, index),
  );
}
