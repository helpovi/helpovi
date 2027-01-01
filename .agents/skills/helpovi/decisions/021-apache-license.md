# ADR-021: Apache License 2.0 for the whole repository

> Status: Accepted
> Date: 2027-01-01
> Basis: Helpovi is open source under the Apache License 2.0.
> Evidence: Source review

## Context

People and companies install Helpovi on their own machines and need to know what they may do with it. One standard license for the whole repository answers that without a question or a review.

## Decision

- Helpovi is licensed under the Apache License 2.0 (`Apache-2.0`), with the license text unchanged. The licensor is Helpovi, named in `NOTICE`.
- Anyone may use, change, host, share and sell Helpovi, companies included. Whoever shares a copy passes on the license, `NOTICE` and the third-party notices, and marks the files they changed.
- The license gives no right to the Helpovi name and logo beyond naming where the work comes from (its section 6).
- `hermes-plugin/` (Python), the published `helpovi` package and the desktop app carry the same license.
- Copied code keeps its own permissive license and its notice in [THIRD_PARTY_NOTICES.md](../../../../THIRD_PARTY_NOTICES.md) ([ADR-002](002-everything-in-helpovis-own-name.md)). Copyleft code is never copied, because its terms would bind Helpovi's own code.
- A contribution comes in under the same license (its section 5).
- An agent working in any copy of this repository follows AGENTS.md "Keep the license and its notices".

## Alternatives and consequences

| Option                        | Benefit                                                                                             | Cost or reason not selected                                           |
| ----------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Apache License 2.0 (selected) | Open source, known to companies and license scanners, with a patent grant and a clause on the name. | Whoever shares a copy has to keep the notices and mark changed files. |
| MIT                           | Shorter text.                                                                                       | No express patent grant and no word on the name.                      |

## Implementation and evidence

[LICENSE.md](../../../../LICENSE.md) is the Apache License 2.0 text exactly as its publisher distributes it, and [NOTICE](../../../../NOTICE) names the copyright holder. [.oxfmtrc.json](../../../../.oxfmtrc.json) leaves `LICENSE.md` unformatted so the text stays exact. The root [package.json](../../../../package.json), `apps/cli/package.json` and `apps/desktop/package.json` declare `"license": "Apache-2.0"`; `apps/cli/scripts/bundle.mjs` copies the root manifest's license into the published `helpovi` package, which ships `LICENSE.md`, `NOTICE` and `THIRD_PARTY_NOTICES.md`. `hermes-plugin/plugin.yaml`, `hermes-plugin/memory/plugin.yaml` and the plugin's skills declare `license: Apache-2.0`. The [README](../../../../README.md) summarizes the terms, and the About page in Settings names the license (`settings.about.licenseLine`). The podspecs of the phone app's own modules (`apps/native/modules/*/ios/*.podspec`) declare `Apache-2.0`. Workspace packages other than `apps/cli` and `apps/desktop` carry no `license` field.

Missing: dependency license texts in release packages.

## Verification

`LICENSE.md` is byte-identical to `https://www.apache.org/licenses/LICENSE-2.0.txt`. `LICENSE.md`, every manifest's `license` field, the plugin manifests and skills, the README and the About line name the same license, and `hermes-plugin/tests/test_routes.py` fails when the plugin manifest names another. A new dependency's license allows this use (AGENTS.md "Buy before build, in this order" requires permissive licenses).

## Revisit conditions

Revisit if a required dependency's license conflicts with this one.
