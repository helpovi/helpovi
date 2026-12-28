// Helpovi's own, copied from packages/ui/src/components/tooltip.tsx by `pnpm app-kit`.
import { Tooltip } from "@base-ui/react/tooltip";

/**
 * A few words beside `anchor`, without a trigger of its own: whoever opens it says when. Hidden from
 * assistive technology, because the anchor's own name or description says the same.
 */
export default function TooltipAt({
  anchor,
  text,
  onClose,
}: {
  anchor: Element;
  text: string;
  onClose: () => void;
}) {
  return (
    <Tooltip.Root
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      {/* A modal dialog covers whatever is portaled to the page. */}
      <Tooltip.Portal container={anchor.closest("dialog") ?? undefined}>
        <Tooltip.Positioner
          anchor={anchor}
          collisionPadding={8}
          data-tooltip
          // Its padding is the gap, so the pointer meets nothing else on the way to it.
          className="z-50 p-1.5"
        >
          <Tooltip.Popup
            aria-hidden
            className="max-w-72 rounded-sm bg-accent px-2 py-1 text-footnote text-pretty text-accent-ink shadow-float"
          >
            {text}
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}
