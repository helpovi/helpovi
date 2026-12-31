# ADR-006: Hermes first for capabilities

> Status: Accepted
> Date: 2026-11-27
> Basis: Hermes comes first at the capability layer: Hermes is the engine, and every Hermes feature is used.
> Evidence: Source review

## Context

Hermes already provides the agent engine and much of what a company of Bots needs: profiles, persistent chats, memory, skills, routines, group chats, Kanban, tools, vault and plugins. Helpovi's difference is being Hermes's own company interface and using all of it. Every capability Helpovi writes itself is code to maintain on four clients and a source of drift from Hermes.

## Decision

Before building a capability, check the rungs in this order and use the first that works:

1. a Hermes API or feature;
2. a Hermes catalog plugin, read before use and pinned;
3. Helpovi's own Hermes plugin (`hermes-plugin/`, Python);
4. the Helpovi server;
5. `packages/core`;
6. platform code.

- Helpovi never reimplements what Hermes does. When Hermes later ships something Helpovi wrote, Helpovi's copy is deleted with its callers.
- The commit message names the rung that was checked and its evidence.
- The rule is for capabilities. Every screen stays Helpovi's ([ADR-001](001-helpovi-is-the-only-interface.md)).
- Before taking a plugin or dependency, read the code and what it accesses, check maintenance and license, pin the version or commit, and commit with the reason.

## Alternatives and consequences

| Option                                      | Benefit                                                  | Cost or reason not selected                                                                   |
| ------------------------------------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Ladder with Hermes first (selected)         | Least Helpovi code; new Hermes features arrive for free. | Helpovi depends on one engine and must track its releases.                                    |
| An engine-neutral layer over several agents | Could switch engines.                                    | Lowest common denominator; loses Hermes-specific features, which is the product's difference. |
| Build capabilities in Helpovi               | Full control.                                            | Duplicates Hermes and drifts from it.                                                         |

Depending on a single engine is an accepted risk. Its mitigations are Hermes's own client ([ADR-007](007-server-only-connection-through-the-installed-gateway-client.md)) and the contract check and review at every Hermes update ([development and updates](../references/hermes/development-and-updates.md)).

## Implementation and evidence

The first capability built on the ladder is the Bot list and Bot Chat: [connection.ts](../../../../packages/hermes/src/connection.ts) uses `profiles.list` and Hermes Bot Mode's Bot Chat rather than Helpovi records, and its commit names the rung ("Hermes API + Hermes' own client"). Helpovi's Hermes plugin is [hermes-plugin/](../../../../hermes-plugin/). The [ladder reference](../references/hermes/ladder.md) owns the procedure.

## Verification

A review of a new capability finds the rung and its evidence in the commit message and confirms that no lower rung already provides it in the installed Hermes. A capability that duplicates a served Hermes method is a finding.

## Revisit conditions

Revisit if Hermes stops being maintained, changes its license, or the maintainer decides to support another engine.
