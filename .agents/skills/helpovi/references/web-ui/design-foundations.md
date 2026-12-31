# Design foundations

The [design system](design-system.md) says what each value means; this page names the utility or export that carries it. Every value below is defined once in [tokens.css](../../../../../packages/tokens/src/tokens.css) or [tokens index.ts](../../../../../packages/tokens/src/index.ts).

## Colour

| Need | Web utility | Token |
| --- | --- | --- |
| Page, raised and sunken surfaces | `bg-bg`, `bg-elevated`, `bg-sunken`, `bg-elevated-hover` | `--ng-bg`, `--ng-elevated`, `--ng-sunken` |
| A card (surface, `3xl` corners, faint edge) | `.card` | `--ng-elevated`, `--ng-shadow-card` |
| The wide frame | `bg-frame`, `.scheme-dark`, `.scheme-page` for the open tab | `--ng-frame` |
| A white panel inside the grey ground | `.scheme-panel` | `--ng-panel`, `--ng-panel-card` |
| The ink plate a summary leads with | `bg-plate` under `.scheme-dark` | `--ng-plate` |
| The lime highlight and the current item's pill | `bg-highlight`, `text-highlight-ink`, `border-highlight-edge`, `bg-lifted` | `--ng-highlight*`, `--ng-lifted` |
| Text, secondary and tertiary text | `text-ink`, `text-ink-2`, `text-ink-3` | `--ng-ink`, `--ng-ink-2`, `--ng-ink-3` |
| Fills for rows, chips, pressed states | `bg-fill-1`, `bg-fill-2`, `bg-fill-3` | `--ng-fill-1..3` |
| Lines | `border-line`, `border-line-strong`, `.hairline-b`, `.hairline-t`, `.separator-t` | `--ng-line`, `--ng-line-strong` |
| Glass bars and sheets, scrim | `.glass`, `bg-scrim` | `--ng-glass`, `--ng-scrim` |
| A bar content scrolls under | `.scroll-edge` with `data-scrolled` | `--ng-bg` |
| Status | `text-danger`, `text-success`, `text-warning`, `text-info` | `--ng-{danger,success,warning,info}` |
| Status washes (notices, danger hover) | `bg-danger-soft`, `bg-warning-soft`, `bg-success-soft` | solid tints of the status hues |
| The ink as a fill (primary, on state) | `bg-accent`, `hover:bg-accent-hover`, `text-accent-ink`, `bg-accent-soft`, `text-accent` | `--ng-accent*` (the ink) |
| Fields | `.field-surface`, `bg-field`, `border-field-line` | `--ng-field*`, `--ng-shadow-field` |
| Focus and selection | `outline-focus-ring`, `ring-focus-ring`, `bg-selection` | `--ng-focus`, `--ng-selection` |
| The person's message | `.bubble` (ground, words, mentions) | `--ng-bubble`, `--ng-bubble-ink` |
| A Bot's name in words, in its hue | `.mention` with `--ng-mention-hue` | `--ng-mention-l` |
| Highlighted code | `text-code-{keyword,string,number,name,type}` | `--ng-code-*` |
| Data in a Bot's message | the variable itself; no utility | `--ng-data-1` to `--ng-data-8` |

A Bot's or the company's colour never reaches a screen through a token: `BotFace` draws the face in it, `hueHex(hue)` paints a swatch and `CompanyLogoMark` the company's tile. A one-off mix is built from a token (`color-mix(in oklab, var(--ng-ink) 6%, transparent)`); a raw `oklch(...)`, hex value or palette class (`bg-neutral-500`) in client code fails the `design-token-bypass` validator, and a colour name of the replaced component scaffold (`bg-muted`, `text-muted-foreground`, `ring-ring`) fails the `design-scale-bypass` validator.

## Type

`text-caption`, `text-footnote`, `text-subhead`, `text-body`, `text-title`, `text-headline`, `text-large`, `text-figure` and `text-tab`, each with its line height and tracking, at the touch sizes on phones and the compact sizes from 900 px with a mouse (the [design system](design-system.md) section 3 gives both); `compact:` styles a class for the compact density alone, and `h-control-sm|md|lg|field|row` with `size-control-sm|md` give the control heights of the density in force; `text-title`, `text-headline` and `text-large` also set the medium weight. `tracking-code` spaces a code read letter by letter. `font-sans` is Inter Variable with system fallbacks, `font-heading` is Roundo Variable for titles and `font-mono` is the system monospace stack. JavaScript reads the same scale from `type`.

## Radius and shadow

`rounded-sm` (6), `rounded-md` (8), `rounded-lg` (12), `rounded-xl` (16), `rounded-2xl` (20), `rounded-3xl` (24), `rounded-full` and `rounded-face` (the Bot face's 32 % squircle); JavaScript and React Native read the same steps from `radius`. `shadow-card` for cards (the `.card` utility carries it), `shadow-field` under fields and buttons, `shadow-float` for floating controls and `shadow-sheet` for sheets; `hairline-t` and `hairline-b` draw 1 px separators; `not-first:separator-t` separates a list card's rows, 16 px in from both edges. `scroll-fade-x` fades the edge of a sideways row where more lies beyond. Anything off these scales fails the `design-scale-bypass` validator.

## Motion

Curves: `ease-out`, `ease-sheet`, `ease-spring`. Animations: `animate-rise`, `animate-pop`, `animate-fade`, `animate-drawer`, `animate-menu`, `animate-panel` and `.text-shimmer`. Press feedback: `pressable` (a 0.97 press and the colour transitions; the shared buttons carry it). Durations for JavaScript and React Native: `motion.duration` (press 90, fast 160, base 280, enter 400, sheet 300 ms) and `motion.ease`. `tokens.css` applies the reduced-motion rules globally; [motion](motion.md) defines the exceptions.

## Shared components

Controls come from `packages/ui` and page parts from `apps/web`; the table in [design system](design-system.md) section 4.1 names each owner and says what it is for. `buttonVariants` and `iconButtonVariants` style a link or a menu trigger that looks like a button. Screens import the menus through `apps/web/src/components/shell/menu.tsx`.

## Icons

The web uses `lucide-react` from the catalog, decorative icons with `aria-hidden`, and icon-only controls with `aria-label` and `title`.

## React Native

Native screens use the same class names through Uniwind ([mobile](../mobile.md)), with the values of [native.css](../../../../../packages/tokens/src/native.css). `pnpm --filter @helpovi/tokens native` writes that file from `tokens.css`, because React Native has no cascade, `rem` or `calc` on colours. Run it after every change to `tokens.css`; the package's test refuses a file that is out of date. The phone app takes the touch sizes. Its shared controls are in `packages/ui-native/src/components`.
