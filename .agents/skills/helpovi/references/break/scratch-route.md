# Scratch route

The throwaway route that hosts the real component in Helpovi's web app. [break](../break.md) and [state-machine](../state-machine.md) both use it.

## The real component on a scratch route

A scratch route inside the app holds the real component, imported from the project and untouched. The route inherits the app's layout, fonts, global styles, theme and providers for free, including the frame's dark scheme where the component sits in the frame.

`apps/web` is a client-rendered Vite app with TanStack Router, so there is no server render to lose fixtures to. Still build fixtures in a module the route imports, not in a loader, so the data is plain values the page can read at once. A component that reads through `orpc` and TanStack Query is fed by seeding a `QueryClient` the scratch route owns; the chat thread is fed by the pure reducer in `packages/core/src/chat.ts`.

Only the web app hosts scratch routes. A native screen is not stress-tested here: say so, and name the component's logic that is shared (`packages/core`) as the part a web harness can still reach.

## Where it lives

Place the route under `apps/web/src/routes/_auth/scratch/<slug>/`. The pathless `_auth` layout supplies the session the screens expect, so the page answers at `/scratch/<slug>/` for a signed-in person. A component that renders on the sign-in page instead goes beside `login.tsx` as `apps/web/src/routes/scratch-<slug>/`.

The folder holds `index.tsx`, which only renders, and files whose names start with `-`: `-fixtures.ts` for fixture data and labels, and a `-switcher.css` or `-picker.css` for any chrome. The router plugin ignores the `-` prefix by default (`routeFileIgnorePrefix`), so only `index.tsx` becomes a route, and the whole harness is one folder to delete.

## On the running stack

The route exists only in the working tree, and the maintainer's `pnpm dev:web` shows every agent's uncommitted edits, so the route answers to whoever opens it and its URL is the hand-over. Inspect the address the dev server actually listens on (the configured port is 5732) rather than assuming it. The router plugin regenerates `apps/web/src/routeTree.gen.ts` when the route appears and again when it is deleted; git ignores that file, and nobody edits it by hand (AGENTS.md "Generate through the owning tool"). The scratch folder is never staged or committed. Say so in the hand-over.

The scoped validate hook runs on every `.ts` and `.tsx` file the harness writes, and the `hardcoded-user-text` and `design-token-bypass` validators are rules for shipped UI. The harness never ships, which is why its labels live in `-fixtures.ts` and its chrome in a `.css` file. Never add a translation key, a baseline entry or a suppression for harness code. A refusal that points at the component itself is a finding about the component. If the hook still refuses a `-fixtures.ts` file, stop and report the refusal as a gap in the validators' scratch handling.

Never start, restart or build the maintainer's dev server for the harness (AGENTS.md "Application/service lifecycle": starting the maintainer's servers requires an explicit request). When it is not running, write the harness, say the look was skipped and hand over the URL the route will answer at. `pnpm smoke` starts its own isolated stack; use it for evidence of a shipped page, not for a throwaway harness.

## Removal

Delete the scratch folder. Then confirm that `git status` lists nothing from it, that `grep scratch apps/web/src/routeTree.gen.ts` finds nothing once the dev server has regenerated the tree, and that a search for the route and fixture names finds nothing. When the dev server is down, say the tree regenerates on its next start.
