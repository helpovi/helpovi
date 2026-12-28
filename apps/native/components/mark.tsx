import { MARK_PATHS } from "@helpovi/avatar";
import { useCSSVariable } from "uniwind";
import Svg, { Path } from "react-native-svg";

/** Helpovi's mark: the body in the page's ink, the antenna's ball in lime. Its name stands beside it. */
export function Mark({ size }: { size: number }) {
  const [ink, ball] = useCSSVariable(["--color-ink", "--color-mark"]);
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" accessible={false}>
      <Path d={MARK_PATHS.body} fill={String(ink)} fillRule="evenodd" />
      <Path d={MARK_PATHS.ball} fill={String(ball)} />
    </Svg>
  );
}
