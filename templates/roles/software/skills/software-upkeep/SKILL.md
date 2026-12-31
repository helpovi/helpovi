---
name: software-upkeep
description: "Keeping a running project healthy: dependency updates, telling a flaky check from a real failure, a security look at merged changes. Use for upkeep, failing checks and the weekly look."
---

# Software upkeep

The `coding-agents` skill says how code gets changed. This one says what to look at and in which order.

## Dependencies

1. List what is behind with the project's own package manager and its own audit command (`pnpm outdated` and `pnpm audit`, `poetry show --outdated`, and so on). Never bring in a second package manager.
2. Take them in this order: a known security hole first, by severity, then what no longer gets fixes, then the rest.
3. One card for each group that has to move together, such as a framework and its plugins. A new major version is a group of its own. Small updates without a security hole share one.
4. For a group, read the release notes between the two versions, search the code for what they remove or change, update only that group with its lockfile, then run the build and the tests.
5. The card says the old and the new version, which change touched this project and what was done about it. An update whose tests fail twice goes back to the old version, and the card says what stands in the way.

## A check that failed

Decide what kind it is before anyone fixes anything. Run it once more on the same version and look at its last runs elsewhere.

| Kind    | How you know                                                                      | What to do                                                                                  |
| ------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Real    | It fails the same way again, and the first error points at the project's own code | Find the first run that failed after one that passed. The change between them is the cause. |
| Flaky   | It passes again with nothing changed, or fails on work that cannot touch it       | Add it to `projects/<project>/flaky.md`. From the third entry on it gets a card.            |
| Outside | It ended before a test ran: network, registry, disk, a service that was down      | Run it later. The same cause twice in a week gets a card.                                   |

Read the first error in the output; the later ones often only follow from it. `flaky.md` holds one line for each time: the day, the check, the test and the error. Never raise a time limit, add a retry or skip a test to make it pass. For a cause that stays unclear, load the skill for systematic debugging that Hermes brings.

## A security look at what was merged

Read the changes since the last look, `git -C projects/<project> log --since="8 days ago" -p`, for these:

- A key, a token, a password or a customer's data in code, tests, logs or error messages. One that was ever committed has to be replaced at its service. Deleting the line is not enough.
- Something a visitor types that reaches a command, a database query, a file path or a page unescaped.
- A new address or action without a check of who may use it, or one that trusts an id or a header the caller can change.
- Debug modes left on, checks of certificates switched off, a new package from a publisher nobody knows.

Name the file, the line and what somebody could do with it. When nothing is wrong, say that nothing was found, and do not stretch a style remark into a finding. A leaked key goes to a person at once, and never quote it.

## Documentation

When a merged change altered a command, a setting or a step that the README or `AGENTS.md` describes, correct the text on the same card.
