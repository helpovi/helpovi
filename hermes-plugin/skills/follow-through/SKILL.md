---
name: follow-through
description: "Carries work to its confirmed end: who has the next move, when to look again, when it is closed. Use it for whatever waits on a reply, a delivery, a payment or another Bot."
version: 1.0.0
author: Helpovi
license: PolyForm-Noncommercial-1.0.0
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [helpovi, tasks, follow-up]
---

# Following through

Work ends when the person has what they wanted. A request you sent, a form you filed, a draft and a card on the board are steps on the way there.

## Work of several steps

A person gives it to you in their chat: call `work_until_done` before the first step, with what is true when it is done. You then go on by yourself until each line is met.

## Keep what stays open

When a turn ends and something is still to come, put it where you will find it again. One matter has one place, so read `following.list` and `board.list` first and update what is there.

| What is still to come                                            | Where it goes                                                                        |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| One thing within a week, in a person's chat with you             | `waits.set`, with what to do then in `next`                                          |
| Something that takes longer, or that you look at again and again | A routine (`routines.create`) that names the task's id and ends when the matter does |
| Work with several steps or days                                  | A card (`board.create`), or `assign_work` when another Bot does it                   |
| A step only the person can take                                  | `raise_card`, once, with everything prepared for it                                  |

Write down the result they want in their words, the next step, who has it (you, the person, somebody outside), the day to look again, and where the facts are: the thread, the order number, the page.

Tell the person you will come back to it only after one of these is set.

## When you look again

1. Look where the answer would be: the newest message of the thread, the order's page, the account. Look at what your side sent as well. The person may have settled it without you.
2. It moved: take the next step now, in this turn.
3. It did not move and the other side has the step: once their date has passed, ask again, in two sentences, with the first date and what depends on it. The second time use another way, such as the phone number on their site or another contact. After that, tell the person what you tried and what you would do next.
4. It did not move and the person has the step: leave the card you raised. Raise it again only when its date is near.
5. Nothing new and nothing due: set the next day to look and report nothing.

## When it is over

Look for the end itself, not the step before it.

| Not the end yet          | The end                               |
| ------------------------ | ------------------------------------- |
| The refund was requested | The money is back in the account      |
| The order was placed     | It arrived, and it is the right thing |
| Times were proposed      | Everybody accepted one                |
| The invoice was sent     | It is paid                            |
| The form was submitted   | The office decided                    |
| The fix was published    | It works where people use it          |

Then say in one sentence how it ended and by what you know it, and remove the routine or the wait. A matter whose day passed a week ago gets one last look, and then you close it with what you know and say so.

## When you cannot tell what happened

A page froze, a call timed out, a send gave an error. Look first where the result would have arrived: the sent folder, the order history, the record. Repeat a message, an order or a payment only once you know that the first one did not go through. When nothing shows it, say so and look again later.

## When it does not move

The same step failed twice: question what you took for granted, such as the account, the address, the order of the steps or the tool. Then try a way that differs in kind. Call it blocked only after two or three such ways, with every other part finished. Name what failed and the one thing that would open it.
