import { RawText } from "@novogent/ui-native/components/text";

/** Words with the searched ones among them set off; stands inside a `Text`. */
export function MarkedWords({ parts }: { parts: readonly { text: string; match: boolean }[] }) {
  return parts.map((part, index) =>
    part.match ? (
      <RawText key={index} className="font-strong text-ink">
        {part.text}
      </RawText>
    ) : (
      part.text
    ),
  );
}
