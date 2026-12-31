# Layout rules

The principles, detection patterns and reporting format for layout work. Each principle links the reference that holds its recipe.

## Group with space, not lines

Space groups first, background shapes second, separator lines last and only where space alone can't carry the structure. The gap between groups is at least 2× the gap within one, so `8px` inside a group means `16px` or more between groups. Recipes are in [grouping-and-alignment.md](grouping-and-alignment.md#group-with-space-not-lines). Inside a Helpovi card or grouped list, group with spacing, inset separators or a `fill-1` inset: an in-flow surface with its own background inside another is a nested card, which Helpovi refuses and only a reader's eye catches (design system, surfaces).

## Keep controls distinct from content

Give every interactive element a background shape, a border, an underline or a consistent placement zone such as a toolbar. A control styled like the static text beside it does not read as a control. See [grouping-and-alignment.md](grouping-and-alignment.md#keep-controls-distinct-from-content).

## Align to shared edges

Pick a small set of alignment edges and put everything on them. Use one project spacing step per level of nesting, where `16px` is a useful default. See [grouping-and-alignment.md](grouping-and-alignment.md#align-to-shared-edges). Helpovi's spacing is a 4 px scale. On a phone, cards stand 16 px from the screen's edges and the words over them 20 px. The rest is a reading column of `max-width: 46rem` (16 px padding on phones, 24 px from 640 px) and thread rhythm of 24 px between exchanges, 16 px between a message and its reply and 12 px between blocks of one reply ([design system](../web-ui/design-system.md), space and layout). A missing step is added in `packages/tokens`, never as an arbitrary value.

## Logical properties for anything that mirrors

Helpovi is also read in languages written from the right, so write direction-dependent layout as leading and trailing: `margin-inline-start`, `padding-inline-end`, `inset-inline-start`, `text-align: start`. Reserve physical left and right for physical geometry such as safe-area insets. The mapping table and the RTL progression rules are in [grouping-and-alignment.md](grouping-and-alignment.md#logical-properties-for-anything-that-mirrors). In Tailwind that means `ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-` and `text-start`; the `physical-direction` validator refuses the left and right forms.

## Order by importance

The most important content sits near the top and the leading edge. Within a row, identifying content leads and metadata and actions trail. Visual order matches DOM order, so never move content out of source sequence with `order`, `row-reverse` or grid placement. See [grouping-and-alignment.md](grouping-and-alignment.md#order-by-importance).

## One primary action per view

Give each view one primary action. Put secondary actions behind a menu once there are more than 3. Prefer a short view that links deeper over one long view that shows everything at the top level. [colors](../colors.md) owns how color marks the primary action.

## Hint at hidden content

Every piece of off-screen or collapsed content needs a visible cue. Use the project's established cue, let the next item peek `16–32px` past the scroll edge or show a disclosure control.

A truncated value the user needs has a way to the full text: an expand control, a detail view or a tooltip that is also keyboard-reachable. Truncation mechanics are [typography](../typography.md)'s. Recipes are in [spacing-and-adaptivity.md](spacing-and-adaptivity.md#hint-at-hidden-content).

## Borderless controls need more clearance

Without an established density system, start with `12px` between adjacent bordered or filled controls. Leave `24px` between the visible glyphs of borderless text and icon controls, counting each button's own padding. Compact layouts may use less, as long as hit areas never overlap and the controls stay distinct. See [spacing-and-adaptivity.md](spacing-and-adaptivity.md#borderless-controls-need-more-clearance).

## Inset buttons from the edges

In content layouts, keep full-width buttons inside the layout margins. Helpovi's `lg` button is 50 px tall under a finger and 36 px in the compact density. Edge-to-edge actions work when they follow established platform chrome, account for safe areas and stay distinguishable from system UI. See [spacing-and-adaptivity.md](spacing-and-adaptivity.md#inset-buttons-from-the-edges).

## Content bleeds, controls float

Backgrounds and media extend to the viewport edges. Controls and text stay inside the layout margins and safe areas. `env(safe-area-inset-*)` is non-zero only when the viewport meta includes `viewport-fit=cover`.

Content scrolls beneath the sticky bars, the phone's tab bar and the floating composer. The web app's page scroller already has its `scroll-padding` in `apps/web/src/index.css`; give any other scroller under a sticky header a `scroll-padding-block-start` of the header's height, and keep the thread's bottom padding clear of the composer (and the on-screen keyboard: full-height panes are `100dvh` minus the keyboard), so anchored targets and focused elements never land under them. See [spacing-and-adaptivity.md](spacing-and-adaptivity.md#content-bleeds-controls-float).

## Hold structure until it breaks

Breakpoints come from the content, not device presets. Keep the expanded layout until it stops fitting, then collapse. Helpovi's own structural break is 900 px: below it pages stack with bottom sheets and bottom tabs, from it a black frame holds the page rail (288 px, or 56 px folded) beside the page's island, with centred dialogs. Crossing 900 px never remounts anything: open sheets and half-typed text survive a rotation. Prefer container queries for component-level adaptation, and test the smallest and largest supported sizes first. See [spacing-and-adaptivity.md](spacing-and-adaptivity.md#hold-structure-until-it-breaks).

## Plan for growth and clipping

Translated strings grow, and short ones grow proportionally more, so a one-word button label is the riskiest thing on the screen. Size text containers with `max-width` and `min-height`, never a fixed width or height, and let rows wrap. Test with pseudo-localization and the Turkish strings, which run longer than English in buttons, chips and the roster's subtitles. The smoke spec runs in Turkish for that reason. The other languages are translated later, so where a layout has little slack, leave room for strings about 40 percent longer than the longest of `tr` and `en`.

Never park a critical action where resizing, zoom or scrolling clips it. Keep it in the normal flow or in stable chrome. See [spacing-and-adaptivity.md](spacing-and-adaptivity.md#plan-for-growth-and-clipping).

## Before you finish

| Detection pattern | Fix |
| --- | --- |
| `grid-template-columns: … 1fr` or a flex child holding long text or a wide table, overflowing its track | `minmax(0, 1fr)` on the track, `min-width: 0` on the flex child |
| `width: 100vw` | `width: 100%`; `100vw` includes the scrollbar and scrolls horizontally on desktop |
| `height: 100vh` on a full-height mobile pane | `100dvh`, so the browser toolbar and keyboard never cover the bottom |
| `height:` with a fixed length on a box holding text | `min-height`, or `max-height` with `overflow-y: auto` |
| `@media (max-width: …)` inside a reusable component | `@container` on the component's parent |
| `container-type: inline-size` on a flex item, inline-block or absolute element with no width | Give it a definite width; size containment collapses a shrink-to-fit box to zero |
| `env(safe-area-inset-*)` with no `viewport-fit=cover` in the viewport meta | Add it, or the insets resolve to `0` |
| `inset-inline-*` or `*-inline-*` combined with `safe-area-inset-left` or `-right` | Physical `left` or `right` with the matching inset, plus a `[dir="rtl"]` override |
| `float: left` on mirrored UI | `float: inline-start` |
| `translateX` or `background-position: left` on mirrored UI | A `[dir="rtl"]` override; neither has a logical form |
| Sticky header with no `scroll-padding-block-start` | Set it to the header height |

## Reporting

Severity uses the [review scale](../review/review-dimensions.md#severity) without `Critical`, an interface finding reaches only when it also crosses a security, secret or data-loss boundary.

**Severity.** `High` blocks content or an action at a supported viewport. Clipping or overlap at 320px width or 200% zoom is always `High`, as is truncated content with no way to the full value. So is content past a scroll edge or behind a disclosure with no visible cue. `Medium` harms hierarchy, reading order or adaptability. `Low` is isolated alignment or spacing polish.

**Verification.** Without a browser, check logical properties in place of physical ones, container and media queries against the supported viewport list and DOM order against visual order. With one, check every supported width, 320px, 200% zoom and the RTL mirror. Report every check you could not run as `Not verified`. What the smoke spec covers and when it runs is in the [review method](../interface-review/review-method.md#verify-what-can-be-verified).

**Format.** Group findings under the principle each violates, ordered by severity, one row per root cause listing every location it appears in:

| Severity | Location | Before | After | Why |
| -------- | -------- | ------ | ----- | --- |

`Location` is `path/to/file:line`. `Why` names the principle and the user impact.

End with `Block` when any `High` remains, `Approve` otherwise, leaving the rest in the table as work to do. Never `Approve` coverage you did not inspect. With nothing to report, state "No actionable layout findings" and report verification.
