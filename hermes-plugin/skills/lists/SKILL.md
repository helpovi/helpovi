---
name: lists
description: "Does the same work for many: messages, prices, records, tickets, leads, pages. Use it for more than about five of one kind, or when work is a table, an export or an inbox to go through."
version: 1.0.0
author: Helpovi
license: PolyForm-Noncommercial-1.0.0
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [helpovi, lists, batch]
---

# The same work for many

The request covers the whole list. Do all of it, and ask nobody after the first few whether to go on.

## Which way

| The work for one row                                         | How                                                    |
| ------------------------------------------------------------ | ------------------------------------------------------ |
| Sums, sorting, joining, cleaning, a file                     | Code                                                   |
| One call of a tool: send, change, create, read a page        | `run_for_each`                                         |
| Reading and judging, or writing a text of its own            | `ask_for_each`                                         |
| Several steps that depend on what is found, such as research | A helper for each part (`delegate_task`), side by side |
| The service takes a file of many rows                        | Its import, built with code and tried with one row     |

## From the source to the end

1. **The rows.** Export or query them into one `.jsonl` or `.csv` file with code. Keep the field that tells them apart, such as the order's number, and the fields the work needs. Take out who is not meant: already answered, cancelled, unsubscribed, twice in the list. Count them, and compare the count with what the person or the service says.
2. **The thinking.** `ask_for_each` answers fields for every row, such as a topic, an amount or the whole text to send. Its model knows nothing but your words and the row, so give it the purpose, the company's facts and rules, the tone, an example and what to answer when the row does not say. Run the three rows that differ most, read them as the receiver would and correct the words. When a person will use the texts, write those three into the chat with one line on what you chose for all. Then run all, in the same turn. After that read the odd ones: the longest, the shortest, the empty, the complaints.
3. **The doing.** `run_for_each` with the file of the answers and `{{field}}` where each value goes. Run it with three rows first, and look at them where they arrived: the sent folder, the product's page, the record. Then give the same list name the whole file. The three are done and stay done.
4. **To the last row.** It answers with rows left: call it again at once, until none are. Failed rows: read the reasons, correct them together, run the list again. Unclear rows: look in the service first.
5. **The proof.** Count at the source what is there now, and compare it with the rows.

Report how many were done, how many were left out and why, and name the few a person has to look at. When people will read what you wrote for the rows, whichever way you made it, put three of the texts into this reply word for word, each with its row, so the person can judge them without opening the file. The file with every row's result goes along.

## Names

A list's name is what keeps a thing from happening twice. Work that goes on, or starts over after a stop, keeps the name. A routine takes a name with its day or week in it, so that the next run is a new list. Before you write to people a second time about the same matter, take out those the first list reached.
