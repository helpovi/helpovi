import { Button } from "@novogent/ui/components/button";

/** The two answers to something Novogent offers: the yes that takes it up and the plain no. */
export function YesNo({
  yes,
  no,
  busy,
  answer,
}: {
  yes: string;
  no: string;
  busy: boolean;
  answer: (accepted: boolean) => void;
}) {
  return (
    <div className="mt-2.5 flex flex-wrap gap-2">
      <Button
        size="sm"
        variant="primary"
        data-action="yes"
        disabled={busy}
        onClick={() => answer(true)}
      >
        {yes}
      </Button>
      <Button size="sm" data-action="no" disabled={busy} onClick={() => answer(false)}>
        {no}
      </Button>
    </div>
  );
}
