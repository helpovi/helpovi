import { useId, type ReactNode } from "react";

/**
 * A small card under the pane's bar that offers one thing and leaves the page usable: a picture,
 * a line, and the buttons that answer it.
 */
export function OfferCard({
  picture,
  text,
  name,
  children,
}: {
  picture: ReactNode;
  text: string;
  /** Names the card for the specs. */
  name: string;
  children: ReactNode;
}) {
  const label = useId();
  return (
    <div className="pointer-events-none fixed inset-x-0 top-[calc(var(--ng-inset-top)+var(--ng-bar-h)+20px)] z-50 flex justify-center px-4 min-[900px]:start-75">
      <section
        role="dialog"
        aria-modal="false"
        aria-labelledby={label}
        data-offer={name}
        className="glass pointer-events-auto flex w-full max-w-100 animate-pop flex-wrap items-center gap-x-3 gap-y-1.5 rounded-2xl py-2.5 pe-2.5 ps-3 shadow-float"
      >
        {picture}
        <p
          id={label}
          role="status"
          className="min-w-0 flex-[1_1_7rem] text-subhead font-medium text-balance"
        >
          {text}
        </p>
        <div className="ms-auto flex shrink-0 items-center gap-1">{children}</div>
      </section>
    </div>
  );
}
