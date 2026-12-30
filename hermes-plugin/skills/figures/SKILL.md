---
name: figures
description: "Explains, checks and reports numbers: sales, cost, stock, ads, goals. Use it when a figure changed, two figures differ, or a report, a forecast or a table has to be right."
version: 1.0.0
author: Helpovi
license: PolyForm-Noncommercial-1.0.0
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [helpovi, data, reports]
---

# Figures

## Settle what is counted

Before the first number: what counts and what does not (cancelled orders, tax, returns), for which period and on which clock, compared with what, and from which source. `data.list` names the home of the company's own data, and the service a figure comes from outranks every copy of it. When the company has its own meaning of the word, take that and keep it the same from report to report.

## Get it right

- Read the source yourself and let code do the sums. Texts that have to become numbers first, such as the reasons in 400 returns, go through `ask_for_each`, and code counts its answers.
- See that the period is complete. Today and the last days often are not yet. Compare whole weeks with whole weeks.
- Zero, empty and not read are three things. Say which.
- Look for rows counted twice, above all after joining two lists.
- Work out a rate from its two sums, never as the average of rates.
- Check the most important figure a second way: the service's own report, or a handful of rows by hand.
- A jump, a round number or 100 percent is a reason to look at the rows.

## Why it changed

1. Repeat the figure and the comparison, so that you explain a change that is there.
2. See when it began: one day, or slowly.
3. Rule out the counting: a source that stopped, a new definition, a part that is missing.
4. Split it: number times price, visitors times rate, then by product, channel, country and customer. Name how much of the change each part makes. The parts add up to the whole.
5. Look at what happened on that day: a price, a campaign, stock, a holiday, a change on the site.

A part that moved with it is not yet the cause. Say "most of the drop is in Germany, where the ads stopped on Tuesday", and name as a guess what you have not shown. When a small test would show it, propose the test or run it.

## Say it

- First the figure, the change and what it means: "Sales were 18,420 EUR last week, 12 percent less than the week before. Almost all of it is one product that is sold out."
- Then what to do about it. Do what is yours: order the stock, stop the ad that sells nothing, correct the record.
- Against a target: whether it will be reached by its day at this pace, not only where it stands.
- With the source and the time you read it. An estimate is called one.
- A few figures that people act on. The rest goes into the file.

The chat draws them (`references/chat-output.md` of `helpovi:guide`), and the same figures again and again belong in a view. A goal's number goes to `report_metric`.

You find an error in a figure you gave: say so with the right one, and correct every place it went to.
