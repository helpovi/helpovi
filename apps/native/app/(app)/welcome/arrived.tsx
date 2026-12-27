import { useArrivals } from "@novogent/core/queries";
import { Redirect } from "expo-router";

import { ArrivedScene } from "@/components/onboarding/arrived-scene";
import { SetupWait } from "@/components/onboarding/getting-ready";
import { useStep } from "@/components/onboarding/setup";
import { swap } from "@/lib/go";

/** The Bots Hermes already has, gathering; then the list of Bots, or the one Bot's chat. */
export default function ArrivedScreen() {
  const { setup, state } = useStep("arrived");
  const { pending, bots } = useArrivals(state);
  if (!state || !bots) return setup.data && !pending ? null : <SetupWait setup={setup} />;
  // Somebody no Bot is open to has none to greet.
  if (bots.length === 0) return <Redirect href="/" />;
  const only = bots.length === 1 ? bots[0] : undefined;
  return (
    <ArrivedScene
      bots={bots}
      chats={state.canSetUp ? state.chats : null}
      onStart={() => swap(only ? `/bots/${only.id}` : "/")}
    />
  );
}
