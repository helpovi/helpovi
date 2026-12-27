import { Button } from "@novogent/ui-native/components/button";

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
    <>
      <Button testID="yes" size="sm" variant="primary" disabled={busy} onPress={() => answer(true)}>
        {yes}
      </Button>
      <Button testID="no" size="sm" disabled={busy} onPress={() => answer(false)}>
        {no}
      </Button>
    </>
  );
}
