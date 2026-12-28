import type { LessonGap } from "@helpovi/api/schemas/lessons";
import { useLessonGaps } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button, IconButton } from "@helpovi/ui/components/button";
import { X } from "lucide-react";
import { useState } from "react";

import { ListGroup } from "@/components/settings/list";

import { TeachSheet } from "./teach-sheet";

/** What the Bot did not know while it worked for the reader, each with the way to teach it. */
export function GapList({ botId, name }: { botId: string; name: string }) {
  const { t } = useTranslation();
  const { gaps, drop, dropping } = useLessonGaps(botId);
  // Kept while the sheet closes, so its words do not change on the way out.
  const [teaching, setTeaching] = useState<{ gap: LessonGap; open: boolean } | null>(null);
  return (
    <>
      {gaps.length > 0 ? (
        <ListGroup title={t("lessons.gaps.title", { name })} footer={t("lessons.gaps.hint")}>
          {gaps.map((gap) => (
            <li
              key={gap.id}
              data-gap={gap.subject}
              className="flex items-center gap-2 py-2.5 ps-4 pe-2 not-first:separator-t"
            >
              <div className="min-w-0 flex-1" dir="auto">
                <p className="text-body font-medium text-pretty wrap-break-word">{gap.subject}</p>
                <p className="text-footnote text-pretty wrap-break-word text-ink-2">
                  {gap.question}
                </p>
                <p className="text-caption text-ink-2">
                  {t("lessons.gaps.times", { count: gap.times })}
                </p>
              </div>
              <Button
                size="sm"
                data-action="teach-gap"
                onClick={() => setTeaching({ gap, open: true })}
              >
                {t("lessons.gaps.teach")}
              </Button>
              <IconButton
                size="sm"
                label={t("lessons.gaps.drop", { subject: gap.subject })}
                data-action="drop-gap"
                disabled={dropping === gap.id}
                onClick={() => drop(gap.id)}
              >
                <X aria-hidden />
              </IconButton>
            </li>
          ))}
        </ListGroup>
      ) : null}
      {teaching ? (
        <TeachSheet
          botId={botId}
          gap={teaching.gap}
          open={teaching.open}
          onOpenChange={(open) => setTeaching({ ...teaching, open })}
        />
      ) : null}
    </>
  );
}
