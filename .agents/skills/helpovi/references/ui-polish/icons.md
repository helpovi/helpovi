# Icons

Icon stroke weight, sizing, state colors, variants and RTL mirroring.

## Match icon stroke to text weight

Helpovi's icons come from `lucide-react` on the web and `lucide-react-native` on native. Prefer an icon the library already has to importing another library.

Helpovi sets Lucide's plain `strokeWidth`, on the icon's 24px grid: about `1.8` to `2` beside regular words, `2` to `2.25` beside medium ones and `2.5` and up for a small glyph that stands alone, such as a check in a filled disc. A new icon takes the stroke of the icons beside it. The painted line scales with the icon, so `strokeWidth={2}` at 16px paints about `1.33px`. Do not mix in `absoluteStrokeWidth`, which paints the given width at every size and looks heavier than its neighbours.

```tsx
// Good: the stroke follows the medium label
<Button icon={<Plus strokeWidth={2.25} />}>New goal</Button>
```

- **One library.** Never mix icon libraries on a screen.
- **Size inline icons at `1em`–`1.25em`** of the adjacent font size, so the pair scales together.

## One SVG, recolored per state

Draw every icon with `currentColor` and let CSS state drive the color. Strip hardcoded fills such as `fill="#666"` to `currentColor` when importing icons.

```html
<svg fill="none" stroke="currentColor" stroke-width="2">…</svg>
```

A button that holds one icon is `IconButton` in `packages/ui/src/components/button.tsx`, which sets these colours, the tooltip and the hit area. A glyph outside it takes the same tokens:

```html
<span class="text-ink-2 group-hover:text-ink group-aria-pressed:text-ink">…</span>
```

## Outline default, fill active

Use outline and filled forms as a state pair, never interchangeably. Lucide draws outlines only, so its filled form is the same icon with `fill="currentColor"`:

| Variant | Use for                                                                               |
| ------- | ------------------------------------------------------------------------------------- |
| Outline | Default state in toolbars, list rows and inline text                                  |
| Fill    | Selected or active state, such as the active tab, a toggled bookmark or a liked heart |

```tsx
// Good: variant communicates state
<Star fill={on ? "currentColor" : "none"} />

// Bad: filled everywhere, so the marked one has no state signal
<Star fill="currentColor" />
```

Cross-fade the swap with the values in [icon-transitions.md](icon-transitions.md) only where the change is infrequent, such as a bookmark or a like. An active tab swaps instantly.

## Design at render size

- Test every icon at the smallest size it renders, often `16px`. It must stay recognizable there.
- Prefer a simplified glyph for small contexts over scaling down detailed artwork.
- Where the set ships per-size grids such as `16`, `20` and `24`, use the grid that matches the render size. A 24px drawing scaled to 16px lands off the pixel grid and renders soft.
- Always SVG, never raster.

## Icons in RTL

Under `dir="rtl"`, flip icons whose meaning is tied to reading direction, and leave the rest alone:

| Flip | Don't flip |
| --- | --- |
| Back and forward arrows, navigation chevrons | Logos and brand marks |
| Text-block glyphs for alignment, lists and indent | Checkmarks |
| Speaker and volume waves | Physical objects such as clocks, cups and pencils |
| Directional glyphs such as "send" | Media playback, which stays LTR by convention |

Use one mechanism per element. Two flips on one icon can compound back to unflipped.

```css
[dir="rtl"] .icon-directional {
  scale: -1 1;
}
```

```tsx
// Tailwind
<ChevronRightIcon className="rtl:-scale-x-100" />
```

Analyze composite icons part by part. A badge or slash overlay may keep its position while the base glyph flips. Accessible names for icon-only buttons belong to [accessibility](../accessibility.md).
