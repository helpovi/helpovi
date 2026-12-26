import type { Claim, ClaimState } from "@novogent/api/schemas/claims";
import { siteOf, weakestClaim } from "@novogent/core";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui/components/button";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@novogent/ui/components/popover";
import { cn } from "@novogent/ui/lib/utils";
import {
  CircleCheck,
  CircleQuestionMark,
  ExternalLink,
  Terminal,
  type LucideIcon,
} from "lucide-react";

const ICON: Record<ClaimState, LucideIcon> = {
  proven: CircleCheck,
  script: Terminal,
  unconfirmed: CircleQuestionMark,
};

/**
 * Whether what a Bot says it did has a successful call behind it, as one quiet line under a reply, a
 * routine's result or a finished card. Pressed, it names each sentence with the call behind it, and
 * where a chat can go on, `onCheck` has the Bot look again.
 */
export function ClaimsMark({
  claims,
  botName,
  onCheck,
  className,
}: {
  claims: readonly Claim[] | undefined;
  botName: string;
  onCheck?: ((words: string[]) => void) | undefined;
  className?: string;
}) {
  const { t } = useTranslation();
  const state = weakestClaim(claims);
  if (!claims || !state) return null;
  const Icon = ICON[state];
  const open = claims.filter((claim) => claim.state !== "proven");
  return (
    <Popover>
      <PopoverTrigger
        data-claims={state}
        className={cn(
          "pressable flex min-h-11 max-w-full items-center gap-2 self-start rounded-xl text-start text-footnote text-ink-2",
          className,
        )}
      >
        <Icon aria-hidden className="size-3.5 shrink-0" />
        <span className="text-pretty">{t(`claims.${state}`)}</span>
      </PopoverTrigger>
      <PopoverContent className="w-80 space-y-3 p-4">
        <div>
          <PopoverTitle className="text-subhead font-semibold">
            {t(`claims.title.${state}`)}
          </PopoverTitle>
          <p className="mt-1 text-subhead text-pretty text-ink-2">
            {t(`claims.explain.${state}`, { name: botName })}
          </p>
        </div>
        <ul aria-label={t("claims.said", { name: botName })} className="divide-y divide-line">
          {claims.map((claim, index) => (
            <ClaimLine key={index} claim={claim} />
          ))}
        </ul>
        {onCheck && open.length > 0 ? (
          <PopoverClose
            render={
              <Button
                data-action="check-claims"
                size="sm"
                onClick={() => onCheck(open.map(({ words }) => words))}
              />
            }
          >
            {t("claims.check")}
          </PopoverClose>
        ) : null}
      </PopoverContent>
    </Popover>
  );
}

function ClaimLine({ claim: { state, words, call } }: { claim: Claim }) {
  const { t } = useTranslation();
  const Icon = ICON[state];
  return (
    <li className="flex gap-2 py-2.5 text-subhead">
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-ink-2" />
      <div className="min-w-0 flex-1 break-words">
        <span className="sr-only">{t(`claims.${state}`)}</span>
        <p className="select-text">{words}</p>
        {call?.about ? (
          <p className="mt-0.5 text-footnote text-ink-2 select-text">{call.about}</p>
        ) : null}
        {call?.number ? (
          <p className="mt-0.5 text-footnote text-ink-2 select-text">
            {t("claims.number", { number: call.number })}
          </p>
        ) : null}
        {call?.link ? (
          <a
            href={call.link}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="pressable mt-1 inline-flex min-h-11 max-w-full items-center gap-2 rounded-xl text-footnote font-medium"
          >
            <ExternalLink aria-hidden className="size-3.5 shrink-0" />
            <span className="truncate">
              {t("claims.open", { site: siteOf(call.link) ?? call.link })}
            </span>
          </a>
        ) : null}
      </div>
    </li>
  );
}
