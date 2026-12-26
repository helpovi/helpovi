# API procedures: goals and projects

The [API architecture](architecture.md) holds the builders these procedures name, the error contract and the server mount. [ADR-024](../../decisions/024-company-layer-on-hermes.md) says what a goal is and how it is driven to its end. The owner of every procedure is `GoalDesk` in [goals.ts](../../../../../packages/api/src/company/goals.ts), and [goal-looks.ts](../../../../../packages/api/src/company/goal-looks.ts) starts the looks for a next step.

| Procedure | Builder | Input | Output | Owner |
| --- | --- | --- | --- | --- |
| `goals.state` | protected | none | each goal's value this week and last week, target, which way is better, its state (`standing`, judged by [goal-state.ts](../../../../../packages/api/src/schemas/goal-state.ts)), recent values, projects and the work handed over for them, and `drive`, left out while there is nothing to say: who sees to the goal themselves (`left`), the look under way with its Bot and card for a reader who may see them (`look`), since when nobody found a next step (`stoppedAt`) and a date its Bot gave (`wait`); `weekStart`; `boardRead` | `GoalDesk` |
| `goals.mark` | person | `id`, `state` or null, `note` | the new state, `NOT_FOUND`; the state a person gives stands over the number's until it is taken off; an audit entry with its undo | `GoalDesk` |
| `goals.save` / `.archive` | protected | `id` optional, `title`, `target`, `unit`, `sourceFile` or null; optional `kind`, `targetTo`, `dueDay`, `rhythm`, of which a changed goal keeps what is left out / `id` | `{ id, state, good }`, `good` being what good means in English for a Bot to say back / the new state, `NOT_FOUND`; an audit entry with its undo, rendered into every Bot's goals section | `GoalDesk` |
| `goals.saveProject` / `.archiveProject` | protected | `id` optional, `goalId`, `title` / `id` | `{ id, state }` / the new state, `NOT_FOUND` | `GoalDesk` |
| `goals.leave` | person | `id`, `left` | the new state, `NOT_FOUND`; with `left` the caller sees to the goal and no Bot is woken for it, without it the search begins anew; an audit entry with its undo | `GoalDesk` |
| `goals.wait` | protected, the Bot that holds the goal's look | `id`, `until` (a day), `reason` | `{ nextLook }`; `CONFLICT` for anybody else, `BAD_REQUEST` for a day that has come or is over 90 days off | `GoalDesk` |
| `goals.stalled` | superadmin | none | the goals nobody found a next step for, with `since`; For you reads it | [goal-drive.ts](../../../../../packages/api/src/company/goal-drive.ts) |
