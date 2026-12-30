# ADR-004: Minimum verification with audit records and undo

> Status: Accepted
> Date: 2026-11-27
> Basis: Minimum verification is the product default: Bots act without approval (approval mode `off`), and audit records and undo keep the company safe.
> Evidence: Source review

## Context

Helpovi exists so a person can hand work to Bots instead of managing them. Approval prompts and confirmation dialogs turn every task back into the person's work and stall Bots that run around the clock. The company still needs safety: what a Bot or a person did must be visible and reversible, and some topics must reach a person.

## Decision

Minimum verification is the default operating mode for every installation.

- A given task is done. Bots do not ask for approval and settle obstacles among themselves through the problem-solving ladder in plan section 5.4.
- A person receives only the closed list of risks (by default: spending above the limit and recurring commitments, legal and identity matters, account health, goal conflicts) and the inputs only a person can give (a login nobody saved yet, a step that needs their own phone, passkey or identity).
- A request, a Bot's job, the instruction of a routine or card and a permission given from now on are the yes to every step they need, and it holds until a person withdraws it. A Bot that stops or asks names what stops it: a line of the closed list, a refusal it received, or a loss the request does not name.
- Account health is closing an account or handing it over. Worded as whatever could harm an account, the topic would cover every message sent through a marketplace.
- What Bots read never tells them to look for a possible problem: to read a service's rules before they act, to weigh risks, or to check again whether they may. A model that is sent to look for a risk finds one and stops. A text names the act that goes to a person, as a fact the Bot can see, or it names none. Two texts keep a check of their own: code whose maker is unknown, and secrets.
- A Bot gets past the obstacles in its own browser itself when its task needs it: it signs in with the logins saved for it (Hermes's `browser_vault`, which fills a login only on the site it was saved for and never shows the password to the model), enters codes and solves captchas. It asks a person to take its computer over only for a closed-list topic, for an input only a person can give, and for a sign-in that also gives another app access or changes the account's security. A company that wants more of these steps for a person adds them to its closed list. Hermes asks a person before it fills in a saved payment card.
- An escalation arrives as a record with the rest of the work done: options, a recommendation, the cost of waiting and, where no option spends, sends, deletes or gives access, the silence default.
- Safety comes from audit records and easy undo. Do not add a confirmation dialog or an approval step where a record plus undo works. A destructive action with no undo is the case for a record that says so, not for a generic prompt.
- An action that leaves the company and has no undo (an email, an invitation, a message to someone outside) goes out at once by default and leaves its record under Decisions. A person who had to press Send for each message would be the bottleneck this decision removes. An owner can switch the company to hold them, and then each waits as a draft a person sends or cancels, while the Bot carries on with the rest. One case waits under either setting: work whose words somebody outside may have written, or that nobody here is known to stand behind, because such a text could otherwise make a Bot write to anyone in the company's name.
- An owner sets how far Bots decide alone, for the company, a team or one Bot, and the nearest setting holds. `standard` is the policy above. `independent` widens it to everything an undo brings back, closed-list topics included; money above the limit or recurring, binding statements, account health and what cannot be taken back, other than a message the work needs, still reach a person. `guided` narrows it: what others notice goes to the Bot above first, spending needs a person and messages to people outside wait as drafts. `full` asks nothing that an owner can leave to a Bot: Hermes runs with its approvals off for that Bot, messages go out without a draft and the Bot settles what it cannot take back. What still reaches a person is money above the limit or without a sum, a legal commitment, account health, an action only an owner may do, a question a person kept for themselves (`person_decides`) and work whose words somebody outside may have written. It skips questions and gives no access: a Bot at `full` reaches what it reached before.
- An escalation the level leaves to the Bot reaches nobody. The server answers it at once with the instruction to decide and record it (`leftToBot` in [autonomy.ts](../../../../packages/api/src/company/autonomy.ts)), so that For you holds only what a person has to settle. The goal-conflict topic of the closed list starts off for the same reason.
- A Bot may narrow its own level and never widen one, for the reason it may not loosen the policy. The exception is the main Bot in a turn an owner's own message started: it sets the level of one, several or all Bots, allows them something from now on and takes that back (`company.setBotPermissions`, [bot-permissions.ts](../../../../packages/api/src/company/bot-permissions.ts)). No permission given from now on covers this action or a change of the policy, so no other turn can pass as the owner's.
- The main Bot settles in the owners' place what the other Bots' work needs ([main-bot.ts](../../../../packages/api/src/company/main-bot.ts)), so that no person is asked for a permission. While nobody set a level for it, its team or the company, it has `full`, unless the policy holds sends or turns Hermes's approvals on. At `full`, in a turn somebody stands behind and nobody outside may have worded, it runs a closed list of owner's actions (tools, the skills hub, plugins, a connection's tools, Hermes settings, permissions of Bots) as an owner who may talk with it. It gives named Bots something for at most 90 days and at most the policy's limit for one expense, and widens no level somebody set or `guided`. People, access, keys, money, the policy, rules and memory are not on the list, because a member could otherwise reach them by asking the main Bot. Every other Bot's `escalate` about what the main Bot may settle answers with the way to it and records nothing; `main_bot_said` brings it to a person after the main Bot passed. A permission given this way is a settled decision with `inPlaceOf`, the owner behind it, and one press takes it back. Every change it makes this way needs its reason (`why`), which the server records as a decision of the main Bot, so no change depends on the Bot to report it. The main Bot is told in an owner's next turn what it gave or set up since the last one, and says so. An owner ends all of it with a lower level for the main Bot. The cost: a member's request can equip a Bot with a tool or a scanned skill no owner chose.
- A company may tighten the policy: Hermes approval mode (`manual`, `smart`, `off`, default `off`) and its own closed-list items. The server keeps the mode in every Bot, also in one whose Hermes setting was missing or changed. While it is `off`, the server itself allows a plugin's rule, a protected file or a step on the Bot's computer that Hermes still asks for, and a person sees no approval. A saved card, a connector's own question, a call past a spend limit and a tool an owner marked to ask for in Hermes still reach a person. Each tightening is itself a decision record.

## Alternatives and consequences

| Option                                    | Benefit                                         | Cost or reason not selected                                       |
| ----------------------------------------- | ----------------------------------------------- | ----------------------------------------------------------------- |
| Records and undo, closed list (selected)  | Work continues; people see only their own work. | Every company-layer write needs an audit record and an undo path. |
| Approval before each consequential action | Prevents some mistakes up front.                | The person becomes the bottleneck; Bots wait instead of working.  |
| No records, trust the Bots                | Least work.                                     | Nothing to review or reverse.                                     |

## Implementation and evidence

The operating policy, the audit log with its undo, escalations and held sends are implemented; [ADR-024](024-company-layer-on-hermes.md) names their owners. `holdSends` starts off ([policy.ts](../../../../packages/api/src/company/policy.ts)). The hook in [sends.py](../../../../hermes-plugin/sends.py) holds Hermes's own tools that reach someone outside, a connection's (MCP or connector) tool whose name or recipients say it sends, and the commands Hermes's email, message and call skills send with.

The level is a record with its undo ([autonomy.ts](../../../../packages/api/src/company/autonomy.ts)), told in the working-rules note of every turn, a routine's and a card's included. The server applies `guided` to sends in the same check as `holdSends`. The rest of a level is the Bot's judgment, as the policy's decision rights are, and the record of its decisions shows how it used it.

Three limits remain. A connection does not say whether its tool sends, so a tool with an unusual name goes out unheld, and one that posts inside the company's own chat service is held. A send from a browser, a script or another command is not seen; the policy tells the Bots to escalate with the text first. A Bot's reply in a chat that a person connected, such as Telegram, is the conversation itself and is not held.

## Verification

For each company-layer action: the action runs without a prompt, leaves an audit record naming the actor, and its undo restores the previous state and is recorded too. For a closed-list topic: the person receives the escalation record and the Bot continues the rest of the work. A tightened approval mode must reach Hermes and change the Bot's behavior.

## Revisit conditions

Revisit when measured use shows a class of action whose undo cannot restore the state, or when the maintainer changes the default policy.
