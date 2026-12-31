# Helpovi motion

Motion says what is happening; it never decorates. The curves and animations are utilities in `packages/tokens/src/tokens.css` (`ease-sheet`, `animate-rise`); the durations are `motion.duration` in its `index.ts` and have no CSS variable.

## Laws

1. **Respond within 100 ms.** Presses scale to 0.97 (90 ms out, released on a soft spring) or change fill.
2. **Enter and leave with ease-out; move with ease-in-out or a spring.** Never ease-in. Linear only for spinners and shimmer.
3. **Keep UI motion short.** Sheets 260–320 ms, content entrances 300–420 ms; exits about 20 % faster than entrances.
4. **Animate only `transform` and `opacity`.** Blur only under 12 px on small elements. Never animate the height of a long list.
5. **Nothing appears from nothing.** Start from scale 0.95–0.97, opacity 0 and a 6–12 px offset, never scale 0. The origin is the source: the button that opened it, the composer for a sent message.
6. **Springs carry intent.** Default: duration 0.35 s, no bounce. Playful moments (a Bot face, a new Bot, a success) bounce 0.15–0.25.
7. **Rare moments are rich; frequent ones barely move.** First launch, creating a Bot and the first message get choreography. Typing, sending and scrolling are instant and quiet.
8. **Paired elements share timing.** A sheet and its scrim use the same curve and duration.
9. **Reduced motion is designed, not deleted.** Movement becomes a fade of 150 ms or less; state stays readable through eyes, colour and words.
10. **Streaming never re-renders the whole thread.** Loops run as CSS keyframes.

**Never moves:** scrolling, the composer's text field, text already on screen, the background, and anything triggered by a keyboard shortcut.

## Curves and durations

| Token         | Value                             | Use                                  |
| ------------- | --------------------------------- | ------------------------------------ |
| `ease-out`    | `cubic-bezier(0.2, 0.9, 0.25, 1)` | entrances, reveals                   |
| `ease-sheet`  | `cubic-bezier(0.3, 0.7, 0, 1)`    | sheets, page pushes, layout changes  |
| `ease-spring` | `cubic-bezier(0.3, 1.35, 0.6, 1)` | small overshoots: badges, face poses |
| `dur-press`   | 90 ms                             | press feedback                       |
| `dur-fast`    | 160 ms                            | hovers, swaps, reduced-motion fades  |
| `dur-base`    | 280 ms                            | most UI moves                        |
| `dur-enter`   | 400 ms                            | content entrances                    |

| Animation | Keyframes | Duration | Use |
| --- | --- | --- | --- |
| `rise` | opacity 0 → 1, y 8 → 0 | 400 ms ease-out | a new reply, empty-state lines |
| `drawer` | y 100 % → 0 | 300 ms ease-sheet | the chat's panel drawer and the avatar drawer on a phone |
| `menu` | x 100 % → 0 from the start edge | 300 ms ease-sheet | the phone's menu |
| `panel` | x 100 % → 0 from the end edge | 300 ms ease-sheet | the avatar drawer from 900 px |
| `pop` | opacity 0 → 1, y 8 → 0, scale .97 | 340 ms ease-out | the user's own message (bottom right origin) |
| `fade` | opacity 0 → 1 | 220 ms ease-out | swaps, notices, loading placeholders |
| `shimmer` | ink-3 / ink / ink-3 sweep | 2.2 s linear | live activity words |

`menu` and `panel` follow the reading direction. A `Skeleton` is a still `fill-2` bar; its group fades in after 120 ms, so a fast load shows none.

## Moments

- **Send:** the message pops from the bottom right; the composer clears without motion; the thread scrolls to the end.
- **A reaction lands:** a new mark under a message pops in once (`pop`); a count that changes does not move.
- **Streaming:** the newest block of a reply fades in over 140 ms; a pulsing accent dot sits at the end of the text.
- **Live work line:** each new step rolls in from below (y 12, 260 ms).
- **Working composer:** a light travels around the composer's rim (`chat-rim`, 3.6 s linear) while the Bot works.

Designed, and not built on the web, where a page replaces the one before without a transition:

- **Page push (phones):** the new page slides in from the right over 300 ms on `ease-sheet`; the old one drifts left 25 % and dims slightly. Back is 260 ms. Wide screens crossfade the pane instead. Reduced motion crossfades over 150 ms.
- **The face travels:** a Bot's face moves from its roster row to the chat header and back as one object (View Transitions with one shared name).
- **Creating a Bot:** the new row springs into the roster with a one-time accent halo, then its chat opens.

## Reduced motion

`tokens.css` runs every animation once in 1 ms, spinners included, except: `rise`, `drawer`, `menu`, `panel`, `pop`, `fade` and the work line's roll become a 150 ms fade; shimmer stops on plain `ink-2`; the composer's rim holds still. A spinner therefore needs words beside it. A Bot's face holds still, but its eyes and colour still change, so the state is still visible.
