---
name: software-release
description: "Bringing a version out: whether it is ready, what its notes say to users, and what to do and write down when something breaks in use. Use for releases, release notes, outages and their write-up."
---

# Releases

## Is it ready?

Look at each of these now, not at what an older card says:

1. The checks and tests pass on the exact version that goes out.
2. Every change that belongs to it is reviewed and merged.
3. No open card or issue is marked as blocking it, and no fault that came with the last version is still open.
4. There is a way back: the last version can be put back, and you know the command. A change to stored data that cannot be undone is named.

Answer with "ready" or "blocked" in the first line, and with the largest obstacle when it is blocked. Then one line for each obstacle: what it is, who has it and how long it has waited. What does not hold the release up stays out.

Who may release is in the company's rules. When the operating policy leaves it to a person, `escalate` with that answer and your recommendation. Otherwise release, watch it work as a user would, and record it with the `software-delivery` skill.

## Notes for users

Read what was merged since the last version. Leave out what nobody outside notices: tidying, tests, tools, updates of packages.

- Three groups, each only when it has something: new, fixed, changed. What was removed stands under changed.
- One sentence for each, about what the user sees or can do. For a fault, say what went wrong before.
- The most useful first. No names of files, functions or internal projects.
- In the languages and the voice the company uses for its customers (`company/brand.md`).

## When something breaks in use

Get it working again first. Putting the last version back is usually faster than a repair, so weigh that before you change code. Tell whoever answers customers what is affected and when they hear more, with `assign_work`.

From the first minute, keep `projects/<project>/incidents/<day>-<short-name>.md`. One line for each event: the time with its zone, what happened or was changed, and where it can be seen. Write what was observed, and mark a guess as a guess. An idea that was ruled out gets a line too.

When it is over, put these above the lines:

- What did not work, for whom, and from when until when.
- What set it off, and what let it reach users.
- What made finding it slower, and what helped.
- What will be different, each as a card on the board with a Bot or a person.

Describe steps, checks and systems. Nobody is named as the cause. A person who made the mistake found a gap that the next one would find too.
