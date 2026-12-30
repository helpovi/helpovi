---
name: research
description: "Answers a question from many sources and says what holds. Use it to compare offers, suppliers or markets, look into a company or topic, or prepare a decision with facts from outside."
version: 1.0.0
author: Helpovi
license: PolyForm-Noncommercial-1.0.0
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [helpovi, research, sources]
---

# Research

## The question

Write one line: what will be decided with the answer, and what would change that decision. It tells you what to look for and when to stop. Settle what you can by yourself, such as the country, the size or the period, from who asks, and name it in the result.

One fact needs one good source and an answer in the same turn. The rest of this page is for more.

## Look

1. Start with what is here: `find_precedent`, `data.list`, the files, earlier reports.
2. Split the question into parts that do not need each other: one for each supplier, country or criterion. Give each to a helper (`delegate_task`), all at once. Each gets its question, the kinds of source to prefer, how recent a source must be, and what to bring back: the finding, the address, the date, the sentence it rests on, and what it could not find.
3. Prefer where the fact comes from: the maker's page, the law, the filing, the study, the price list. Then people who tested it. A page that only repeats another is no second source.
4. For what the decision rests on, find a second source that does not depend on the first.
5. Search in the language of the place as well.
6. Look at prices, stock, dates and people in office on the day you report them, and write that day beside them.

The same few facts from many pages: `run_for_each` reads them, `ask_for_each` takes the facts out, and the table is there.

A page that does not open: another source for the same fact, or the skill `blocked-page-recovery`.

Stop when another source no longer changes the answer. When the parts come back with a gap that matters, close that gap, once.

## Weigh it

- Two sources differ: say which you follow and why, such as the newer or the one nearer to the fact.
- Keep apart what a source says, what you conclude and what you assume.
- Look for what speaks against your answer, and name it when it holds.
- Not found and not looked are two answers. Say which.

## Give it

1. The answer or the recommendation, in the first sentence.
2. The two or three facts that carry it, each with its link.
3. A table when options are compared, with the same criteria for each and the cost in it.
4. What would change the answer, and what is not known.
5. The next step. Take it when it is free, such as asking for the three offers you just found missing.

For a long one, write the file and put the answer into the chat. A report others will rely on goes to `publish_report`, with every source, and the skill `grounded-citations` keeps the list of them.
