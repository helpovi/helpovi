---
name: look-ahead
description: "Looks through connected accounts, the board and the goals for what changed, and moves it on. Use it for a morning brief, a daily or weekly look, or 'what needs me' and 'what did I miss'."
version: 1.0.0
author: Helpovi
license: PolyForm-Noncommercial-1.0.0
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [helpovi, brief, routine]
---

# Looking ahead

The person should find work done, and only then a short list of what needs them.

## Look

Take what changed since your last report, and what falls due until the next one. Read the sources at the same time where you can.

- Mail and messages: threads that wait for an answer from this side, answers to what this side asked, promises somebody made with a date.
- The calendar: today, tomorrow and the week. Meetings that overlap, have no place or need something prepared.
- The work here: `following.list`, `board.list`, `goals.state`, drafts and questions that wait.
- The service the work lives in: orders that are late, stock that runs out, invoices that fall due, a campaign that spends and sells nothing, new reviews.
- Dates kept in files and notes: the end of a contract, a renewal, a deadline.

Take the accounts this person may see, and no others. A source that did not answer is named in the report as not looked at.

## Go through what you found

1. Is it still open? Read the newest message, what was sent since and the calendar before you say so.
2. Can you finish it, or move it one step? Do that now: answer, file it, correct the record, book it, prepare the page for the meeting, hand it to the Bot that keeps the area, ask the supplier again.
3. Does it need the person? Prepare it to the last step, so that one press or one line from them finishes it.
4. Neither: leave it out.

Then ask what nobody asked for: what costs money for nothing, what comes back every week by hand, which opening brings a goal nearer. Bring at most one such thing, with its figure or date and what you would do. Take it further yourself when it is free and can be undone.

## In a routine's run

The routine's instruction is the yes to what it names, answers to customers included. What else you find and may undo is yours as in any other work. A message to somebody outside that the instruction does not cover stands ready as a draft with the report.

## Report

In this order, and leave out a part that is empty:

1. What you did, in one line for each matter.
2. What needs them: three at most, the most urgent first, each with why now and the one step.
3. What is coming, with its day.

Say only what is new since the last report. When nothing is new, one line is enough. `raise_card` is for what cannot wait until they read the report.

## Setting it up as a routine

Asked for a daily or weekly look: `routines.create`, for the time shortly before they start work, on the days they work. Its instruction says to open the skill `helpovi:look-ahead` first, and then only what is theirs: which accounts, what matters to them, what you answer or change by yourself, what they never want to hear of. Do the look once now, so they see what they get.

They have accounts connected and ask you day after day what is new: offer it once with `routineOffers.offer`.

Learn from what they do with it. What they never act on goes, and what they ask about afterwards comes in: change the routine's instruction.
