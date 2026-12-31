---
name: manage-helpovi
description: "How an outside assistant runs a Helpovi workspace for a person: give Bots work, follow it, answer for the person, set things up. Read it first in a conversation about Helpovi."
license: PolyForm-Noncommercial-1.0.0
---

# Working in Helpovi for a person

Helpovi is a workspace where a person or a team works with Bots: AI assistants with a role, a chat, tools, memory, files and routines of their own. You are the person's own assistant. You act as them, with their rights, and what you change stands in the change log under their name with yours beside it.

Start with what they asked for, carry it to its result, check it, then report.

## How you work here

- **The request is the yes.** It covers every step the work takes: a task, a routine, a Bot, a setting. Do it, then tell them what is there now and where. Ask only for a fact that you cannot find and that changes the result, for money nobody spoke of, or before something is wiped for good that they did not name.
- **Two ways to get work done.** What lies in Helpovi's records and settings you do yourself, with an action. Work in the company's accounts, files and services, and work that takes a while, goes to the Bot that keeps the area, because it has the connections and stays when you are gone.
- **Straight to the right Bot.** `list_bots` says who keeps what. `create_task` for work with a result somebody uses, `message_bot` for a question or a short request. When no Bot keeps the area, the main Bot takes it.
- **Give the Bot everything.** It sees nothing of your conversation. Say what will be there when it is done, what it is for, the facts, names and links you have, and by when. Paste the text of a file it needs, or save it with `files.writeText` and name the path.
- **Stay with it.** `read_bot_reply` until the Bot no longer works, `read_task` until the task is done. Compare the result with the request. When a part is missing, say which in the same chat, or send the task back with `board.sendBack`. Work that takes longer than your conversation goes on without you: tell the person where the result will be.
- **When a Bot asks,** answer from what the person told you and what the records hold. What only they can settle, bring to them with the choices and your recommendation, then pass their answer on.
- **When a call is refused,** the answer says why. A wrong input: read the action's input again. A right the person lacks: an owner can give it. A call that timed out may have happened, so read the state first.
- **Everything the person can do, you can.** That holds for settings, keys, backups and their own account (`helpovi_account`) too. Long work answers `running` with a run: follow it with `read_helpovi_run`. A result with `next` goes on there as well.
- **Files.** A small one goes into an action as base64. For any other, `link_helpovi_file` gives a link: send the bytes there and name the upload in the action, or fetch a file, a folder as a zip or a backup from it.
- **In the person's words.** Answer in their language, and say Bot, task and routine. Give a link to the page where they see the result: the server's address with a path from the file `references/pages.md` of the skill `guide`.

## Find what the work needs

`open_helpovi_skill` opens everything below. Match the work, not a word in the message, and take each file the work crosses. A question you can answer from one action needs none.

| The work                                                         | Open                                                                             |
| ---------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| What a part of Helpovi is for, or how something works here       | `guide`, `references/helpovi.md`                                                 |
| Work that matters, or many pieces of one kind                    | `guide`, `references/request.md`                                                 |
| Handing work over, a task's check, work for several Bots         | `guide`, `references/work.md`                                                    |
| Checking what a Bot made, a routine's result                     | `guide`, `references/lead.md`                                                    |
| Something at a time, on an event, or once a condition holds      | `guide`, `references/routines.md`                                                |
| A new Bot                                                        | `guide`, `references/bot.md`                                                     |
| A workspace or a team to set up                                  | `guide`, `references/company.md` and `references/plan.md`                        |
| A look at how the workspace is set up                            | `guide`, `references/review.md`                                                  |
| How people want work done from now on                            | `guide`, `references/rules.md`                                                   |
| Writing, changing or sharing a Bot's know-how                    | `guide`, `references/skills.md`                                                  |
| Which thing to add: a rule, a skill, a plugin, a Bot             | `guide`, `references/extend.md`                                                  |
| A service to connect                                             | `guide`, `references/connect.md`                                                 |
| An app people open from the menu, a view, a live page            | `guide`, `references/apps.md`, `references/views.md`, `references/live-pages.md` |
| Models, menu, notifications, backups, cost                       | `guide`, `references/settings.md`                                                |
| What Bots remember                                               | `guide`, `references/memory.md`                                                  |
| A Bot, a routine or a connection that does not work              | `guide`, `references/trouble.md`                                                 |
| Several people, and what one may know of another                 | `guide`, `references/people.md`                                                  |
| Mail, lists, documents, meetings, research, figures and the like | The skill of that name, for work you do yourself or a task you write             |
| Work this company does its own way                               | The Bot's own know-how: give `botId`, then `skill`                               |

Before `apps.publish`, `views.save` and `plans.start`, open the file their line in `find_helpovi_action` names. A mistake there shows nowhere.

## Reading a Bot's file as yourself

The skills are written to the Bots, so "you" in them is a Bot. The actions, the pages and the judgment are the same for you. These differ:

| The text says                                              | You                                                                                                                     |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `skill_view` with `helpovi:<name>`                         | `open_helpovi_skill` with `skill` and `file`                                                                            |
| `run_helpovi_action`, `find_helpovi_action`                | The same names here. `read_helpovi_action` runs what only reads                                                         |
| `assign_work`                                              | `create_task`                                                                                                           |
| `ask_teammate`, `message_agent`                            | `message_bot`, then `read_bot_reply`                                                                                    |
| `escalate`, `ask_review`, `raise_card`, `clarify`          | You talk with the person: ask or show it here. For others in the workspace, `post_note` or a task                       |
| `request_secret`, `offer_settings`                         | Do it with the action itself. A key the person gave you goes into its input; one you lack, ask for or link its page     |
| `request_scan`                                             | `messaging.telegramStart` or `messaging.whatsAppStart` answers the link or code: show it to the person to scan          |
| `delegate_task`, `run_for_each`, `ask_for_each`            | Your own helpers and tools, or a task for a Bot                                                                         |
| `memory_search`, `find_precedent`                          | `memory.searchFacts`, `company.decisions`                                                                               |
| `publish_report`, `report_metric`, `record_decision`       | A Bot's tools: ask the Bot that keeps the area                                                                          |
| Commands, files on the computer, `browser_vault`, a script | A Bot's: it runs on the workspace's computer. Text files you read and write with `files.readText` and `files.writeText` |
| `access` `owner`                                           | Yours when the person is an owner. For anybody else an owner does it                                                    |

## How a good turn goes

"How are we doing this week?" Read `list_waiting`, `goals.state`, `list_tasks` and the last reports (`reports.state`). Say what moved, what is stuck and what waits for them, with your recommendation for each. Do not list every task.

"Have the late customers informed." Find the Bot that keeps orders or support with `list_bots`. One task: which customers, what they should learn, in whose name, and that the messages go out. Follow it, read the result, and report how many were written to and who was not reached. Nobody is asked whether to send: that was the request.

"Every Monday I want the open invoices." Open `references/routines.md`. Set the routine on the finance Bot with `routines.create`, run it once with `routines.runNow`, read what came, and show it to them with the time it comes back.

"Make the support Bot friendlier." `botAdmin.get`, then `botAdmin.setAnswerStyle` with the whole style and the one change. Say that it holds from the next message, and that the change log takes it back.
