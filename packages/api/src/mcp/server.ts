import { randomUUID } from "node:crypto";

import type { Session } from "@helpovi/auth";
import type { AssistantGrant } from "@helpovi/auth/assistant-grants";
import { createMcpHandler, McpServer } from "@modelcontextprotocol/server";
import { call } from "@orpc/server";
import { z } from "zod";

import { currentPerson } from "../access/access";
import { clipped } from "../action-catalog";
import type { Context, Person, ServerContext, WorkspaceManager } from "../context";
import { appRouter } from "../routers";
import { boardColumnSchema, createCardInputSchema } from "../schemas/board";
import { botIdSchema } from "../schemas/bots";
import { cardIdSchema } from "../schemas/hub";
import { topicIdSchema } from "../schemas/topics";
import { HELPOVI_VERSION } from "../version";
import {
  FILE_MAX,
  findAssistantActions,
  problemFor,
  RESULT_MAX,
  RUN_MS,
  runAssistantAction,
  type AssistantRun,
} from "./actions";

// Helpovi's MCP server for outside assistants (ADR-034; rung 5: Hermes is an MCP client for its
// Bots and serves no MCP for a company's records). Every tool is a thin call of the procedures the
// apps use, as the person who agreed, so the procedures' own policies decide each call.

/** The most a request to the endpoint may carry: one file of `FILE_MAX` as base64, and its call. */
export const ASSISTANT_BODY = Math.ceil((FILE_MAX * 4) / 3) + 1024 * 1024;

/** How long `read_bot_reply` waits at most, under the time a call may take. */
const REPLY_WAIT_MAX = 40;
const REPLY_WAIT = 25;
/** How many of a chat's latest messages `read_bot_reply` reads. */
const REPLY_MESSAGES = 30;

const INSTRUCTIONS = `Helpovi is a workspace where a person or a team works with AI assistants called Bots. You act in it as the person who connected you, with exactly their rights, which Helpovi checks on every call. Answer that person in the language they write in.

Words Helpovi uses:
- Bot: an AI assistant of the workspace with a role of its own, such as a department's manager. It has a chat, tools, memory and work of its own, and it may take minutes over a piece of work.
- Task (a card on the board): a piece of work given to one Bot, with what done means. Its result, comments and history stand on the task.
- Routine: work a Bot does on a schedule or when something happens.
- Goal, project, budget, report: how the workspace plans, limits and reviews the Bots' work.
- Decision or request: what a Bot brought to a person and waits for.

How to work:
1. list_bots shows every Bot with its role, the Bot or person it reports to, and its state.
2. Give work straight to the Bot that is responsible for it. Do not pass it through another Bot or the main Bot: no Bot has to hand it on. Use message_bot for a question or a request in the Bot's chat, and create_task for work that should be followed to a result.
3. message_bot answers at once with an id. read_bot_reply waits a short while for the reply and returns what the Bot wrote and did so far. While it says the Bot still works, call it again; do not send the message again.
4. list_tasks and read_task follow tasks to their results. list_waiting shows what waits for the person.
5. post_note writes into Helpovi what its people should find there: a comment on a task, or a note of its own on the board.
6. Everything else Helpovi does is an action. find_helpovi_action finds actions by words and shows their input. read_helpovi_action runs one that only reads, run_helpovi_action runs any.

A refusal says why. Do not repeat a refused call unchanged, and read the state again before you repeat a call that timed out, because it may have happened. Ids of Bots start with b~ and times are milliseconds since 1970.`;

type Content =
  | { type: "text"; text: string }
  | { type: "image" | "audio"; data: string; mimeType: string }
  | { type: "resource"; resource: { uri: string; mimeType: string; blob: string } };

interface ToolAnswer {
  [key: string]: unknown;
  content: Content[];
  isError?: boolean;
}

const refused = (problem: string): ToolAnswer => ({
  content: [{ type: "text", text: problem }],
  isError: true,
});

const said = (result: unknown): ToolAnswer => ({
  content: [{ type: "text", text: JSON.stringify(result ?? null) }],
});

async function fileBlock(file: Blob, index: number): Promise<Content> {
  const data = Buffer.from(await file.arrayBuffer()).toString("base64");
  const mimeType = file.type || "application/octet-stream";
  if (mimeType.startsWith("image/")) return { type: "image", data, mimeType };
  if (mimeType.startsWith("audio/")) return { type: "audio", data, mimeType };
  const name = file instanceof File ? file.name : `file-${index + 1}`;
  return {
    type: "resource",
    resource: {
      uri: `helpovi://result/${index + 1}/${encodeURIComponent(name)}`,
      mimeType,
      blob: data,
    },
  };
}

/** A run as a tool answers it: the result as JSON with its files after it, or the refusal. */
async function answered(run: AssistantRun): Promise<ToolAnswer> {
  if (!run.ok) return refused(run.problem);
  return {
    content: [...said(run.result).content, ...(await Promise.all(run.files.map(fileBlock)))],
  };
}

const READS = { readOnlyHint: true, destructiveHint: false, openWorldHint: false };
const ADDS = { readOnlyHint: false, destructiveHint: false, openWorldHint: false };

const chatFields = {
  botId: botIdSchema.describe("The Bot's id, as list_bots gives it."),
  topic: topicIdSchema
    .nullish()
    .describe("A side chat of the Bot, as topics.list gives it. Leave it out for the main chat."),
};

/** A message's place in time, which `message_bot` answers and `read_bot_reply` reads from. */
const sentIdSchema = z.string().regex(/^\d{10,16}$/);

interface Options {
  /** Hears an action that failed for no reason the caller reads; never its input. */
  failed?: (name: string, error: unknown) => void;
}

/** The tools of one request, each running as the person in `context`. */
function serverFor(context: Context, { failed }: Options): McpServer {
  const server = new McpServer(
    { name: "helpovi", title: "Helpovi", version: HELPOVI_VERSION },
    { instructions: INSTRUCTIONS },
  );

  /**
   * Runs a tool's work, which calls procedures directly with what `to` gives for each. `to` notes
   * the procedure a call is in, so a refusal says which one refused.
   */
  const within = async (
    asked: AbortSignal,
    work: (
      to: (name: string) => { context: Context; signal: AbortSignal; path: string[] },
      signal: AbortSignal,
    ) => Promise<unknown>,
  ) => {
    const deadline = AbortSignal.timeout(RUN_MS);
    const signal = AbortSignal.any([deadline, asked]);
    let at = "helpovi";
    const to = (name: string) => {
      at = name;
      return { context, signal, path: name.split(".") };
    };
    try {
      return said(clipped(await work(to, signal), RESULT_MAX));
    } catch (error) {
      return refused(problemFor(at, error, deadline.aborted, failed));
    }
  };

  server.registerTool(
    "find_helpovi_action",
    {
      title: "Find a Helpovi action",
      description:
        "Find what Helpovi can do by words, such as 'budget of a Bot' or 'pause a routine', and read each action's input. With no words it lists every area and the names of its actions.",
      inputSchema: z.object({ words: z.string().trim().max(200).default("") }),
      annotations: READS,
    },
    async ({ words }) => said(findAssistantActions(words)),
  );

  const actionInput = z.object({
    name: z.string().max(200).describe("The action's dotted name, such as board.list."),
    input: z
      .unknown()
      .optional()
      .describe("The action's input as find_helpovi_action shows it; leave it out for none."),
  });

  server.registerTool(
    "read_helpovi_action",
    {
      title: "Read from Helpovi",
      description:
        "Run a Helpovi action that only reads, one that find_helpovi_action shows with reads true. It changes nothing.",
      inputSchema: actionInput,
      annotations: READS,
    },
    async ({ name, input }, ctx) =>
      answered(
        await runAssistantAction(context, name, input, {
          reads: true,
          signal: ctx.mcpReq.signal,
          failed,
        }),
      ),
  );

  server.registerTool(
    "run_helpovi_action",
    {
      title: "Run a Helpovi action",
      description:
        "Run any Helpovi action by name as the person you act for. It may create, change or delete things in Helpovi, and some actions reach services outside it, such as a message a Bot sends on.",
      inputSchema: actionInput,
      annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: true },
    },
    async ({ name, input }, ctx) =>
      answered(
        await runAssistantAction(context, name, input, { signal: ctx.mcpReq.signal, failed }),
      ),
  );

  server.registerTool(
    "list_bots",
    {
      title: "List the Bots",
      description:
        "List the Bots the person works with: each one's id, name, role, whom it reports to, what it keeps and whether its computer is online.",
      annotations: READS,
    },
    (ctx) =>
      within(ctx.mcpReq.signal, async (to) => {
        const [bots, chart] = await Promise.all([
          call(appRouter.bots.list, undefined, to("bots.list")),
          call(appRouter.organization.chart, undefined, to("organization.chart")),
        ]);
        const members = new Map(chart.members.map((member) => [member.key, member]));
        const seats = new Map(chart.members.map((member) => [member.ref, member]));
        return bots.map((bot) => {
          const seat = seats.get(bot.id);
          const above = seat?.reportsTo ? members.get(seat.reportsTo) : undefined;
          return {
            id: bot.id,
            name: bot.name,
            role: bot.description,
            title: seat?.title ?? null,
            reportsTo: above ? { kind: above.kind, name: above.name, id: above.ref } : null,
            keeps: seat?.keeps ?? null,
            main: bot.isDefault,
            state: bot.machine?.state ?? "online",
          };
        });
      }),
  );

  server.registerTool(
    "message_bot",
    {
      title: "Message a Bot",
      description:
        "Send a message to a Bot's chat in the person's name. It answers at once with an id and does not wait for the reply: read that with read_bot_reply and the id.",
      inputSchema: z.object({
        ...chatFields,
        text: z
          .string()
          .trim()
          .min(1)
          .max(100_000)
          .describe("The message, as the person would write it."),
      }),
      annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: true },
    },
    ({ botId, topic, text }, ctx) =>
      within(ctx.mcpReq.signal, async (to) => {
        // The id is the moment before the send, so what the chat holds from it on is the answer.
        const id = `${Date.now()}`;
        const sent = await call(appRouter.bots.send, { botId, topic, text }, to("bots.send"));
        return { id, sent: sent.mode };
      }),
  );

  server.registerTool(
    "read_bot_reply",
    {
      title: "Read a Bot's reply",
      description: `Read what a Bot answered in its chat, waiting up to ${REPLY_WAIT_MAX} seconds while it still works. It returns the chat's messages from the id of message_bot on, or its latest ones without an id, with what the Bot is doing now and any question it waits on. Call it again while working is true.`,
      inputSchema: z.object({
        ...chatFields,
        id: sentIdSchema.optional().describe("The id message_bot answered."),
        waitSeconds: z.number().int().min(0).max(REPLY_WAIT_MAX).default(REPLY_WAIT),
      }),
      annotations: READS,
    },
    ({ botId, topic, id, waitSeconds }, ctx) =>
      within(ctx.mcpReq.signal, async (to, signal) => {
        const since = id ? Number(id) : null;
        const messages = async () => {
          const page = await call(
            appRouter.bots.history,
            { botId, topic, limit: REPLY_MESSAGES },
            to("bots.history"),
          );
          return page.items.flatMap((item) =>
            item.kind === "message" && (since === null || (item.at ?? 0) >= since)
              ? [
                  {
                    id: item.id,
                    from: item.role === "assistant" ? "bot" : (item.author?.name ?? "person"),
                    text: item.text,
                    at: item.at,
                    ...(item.files?.length ? { files: item.files.map((file) => file.path) } : {}),
                  },
                ]
              : [],
          );
        };
        const answeredSince = async () =>
          since === null || (await messages()).some((message) => message.from === "bot");
        const waited = AbortSignal.any([signal, AbortSignal.timeout(waitSeconds * 1000)]);
        let working = false;
        let writing = "";
        const steps: string[] = [];
        const asks = new Map<string, unknown>();
        try {
          const events = await call(
            appRouter.bots.events,
            { botId, topic },
            { ...to("bots.events"), signal: waited },
          );
          for await (const event of events) {
            if (event.type === "sync") working = event.running;
            else if (event.type === "turn.start") working = true;
            else if (event.type === "text") writing += event.text;
            else if (event.type === "text.break") writing += "\n\n";
            else if (event.type === "step.start") steps.push(event.label ?? event.tool);
            else if (event.type === "ask.open") asks.set(event.ask.id, event.ask);
            else if (event.type === "ask.close") asks.delete(event.id);
            else if (event.type === "turn.end") {
              working = false;
              break;
            }
            // A message just sent may not have started its turn yet, so nothing running is the
            // end only once the chat holds an answer.
            if (event.type === "sync" && !working && (await answeredSince())) break;
            if (waited.aborted) break;
          }
        } catch (error) {
          if (!waited.aborted || signal.aborted) throw error;
        }
        return {
          working,
          ...(working && steps.length ? { doing: steps.slice(-10) } : {}),
          ...(working && writing ? { writing: writing.slice(-4000) } : {}),
          ...(asks.size
            ? {
                waitsOn: [...asks.values()],
                note: "The Bot waits on these. Answer one with run_helpovi_action and bots.respond only as the person told you to.",
              }
            : {}),
          messages: await messages(),
        };
      }),
  );

  server.registerTool(
    "create_task",
    {
      title: "Create a task",
      description:
        "Create a task (a card on the board) for a Bot. The Bot starts it by itself; follow it with read_task. Give botId null to leave it on nobody.",
      inputSchema: createCardInputSchema.pick({
        title: true,
        body: true,
        botId: true,
        handling: true,
        doneWhen: true,
        checkedBy: true,
        priority: true,
        until: true,
        waitsOn: true,
      }),
      annotations: ADDS,
    },
    (task, ctx) =>
      within(ctx.mcpReq.signal, (to) => call(appRouter.board.create, task, to("board.create"))),
  );

  server.registerTool(
    "list_tasks",
    {
      title: "List the tasks",
      description:
        "List the tasks on the board with their state and a line of their result, all of them or those of one Bot or one column. Read one with read_task.",
      inputSchema: z.object({
        botId: botIdSchema.optional().describe("Only this Bot's tasks."),
        status: boardColumnSchema.optional().describe("Only this column."),
      }),
      annotations: READS,
    },
    ({ botId, status }, ctx) =>
      within(ctx.mcpReq.signal, async (to) => {
        const board = await call(appRouter.board.list, undefined, to("board.list"));
        return board.columns
          .filter((column) => !status || column.status === status)
          .map((column) => ({
            status: column.status,
            tasks: column.cards
              .filter((card) => !botId || card.botId === botId)
              .map((card) => ({
                id: card.id,
                title: card.title,
                botId: card.botId,
                priority: card.priority,
                summary: card.summary,
                until: card.until,
                completedAt: card.completedAt,
              })),
          }));
      }),
  );

  server.registerTool(
    "read_task",
    {
      title: "Read a task",
      description:
        "Read one task with what it asks for, its state, its result, its comments and its history.",
      inputSchema: z.object({ id: cardIdSchema.describe("The task's id.") }),
      annotations: READS,
    },
    ({ id }, ctx) =>
      within(ctx.mcpReq.signal, (to) => call(appRouter.board.card, { id }, to("board.card"))),
  );

  server.registerTool(
    "list_waiting",
    {
      title: "List what waits for the person",
      description:
        "List what waits for the person in Helpovi: the decisions and requests Bots brought to them, the tasks that are stuck, and what the Bots work on now.",
      annotations: READS,
    },
    (ctx) =>
      within(ctx.mcpReq.signal, async (to) => {
        const [hub, waiting] = await Promise.all([
          call(appRouter.hub.board, undefined, to("hub.board")),
          call(appRouter.company.waiting, undefined, to("company.waiting")),
        ]);
        return {
          ...waiting,
          hub,
          note: "Answer a decision with run_helpovi_action and company.answer, a card with hub.answerCard, only as the person told you to.",
        };
      }),
  );

  server.registerTool(
    "post_note",
    {
      title: "Post a note into Helpovi",
      description:
        "Write into Helpovi what its people should find there, in the person's name: with taskId a comment on that task, without one a note of its own on the board, given to nobody.",
      inputSchema: z.object({
        text: z.string().trim().min(1).max(4000),
        taskId: cardIdSchema.optional().describe("The task the note is about."),
        title: z
          .string()
          .trim()
          .min(1)
          .max(200)
          .optional()
          .describe("The heading of a note of its own; its first line when left out."),
      }),
      annotations: ADDS,
    },
    ({ text, taskId, title }, ctx) =>
      within(ctx.mcpReq.signal, async (to) => {
        if (taskId) {
          const card = await call(
            appRouter.board.comment,
            { id: taskId, text },
            to("board.comment"),
          );
          return { commentedOn: card.id, title: card.title };
        }
        const heading = title ?? (text.split("\n")[0] ?? text).slice(0, 200);
        const card = await call(
          appRouter.board.create,
          { title: heading, body: text, botId: null },
          to("board.create"),
        );
        return { posted: card.id, title: card.title, status: card.status };
      }),
  );

  return server;
}

/** The session a procedure reads for a call an assistant makes; it is no sign-in and opens nothing. */
function sessionFor(person: Person, grant: AssistantGrant): Session {
  const now = new Date();
  return {
    user: person,
    session: {
      id: `assistant:${grant.clientId}`,
      userId: person.id,
      token: "",
      createdAt: now,
      updatedAt: now,
      expiresAt: new Date(now.getTime() + RUN_MS),
      ipAddress: null,
      userAgent: null,
    },
  };
}

/**
 * Answers MCP requests of outside assistants. `answer` serves one request the server already read
 * a standing grant for; null when the person's account is no longer open.
 */
export function assistantEndpoint(server: ServerContext, options: Options = {}) {
  const calls = new Map<string, Context>();
  const handler = createMcpHandler(
    ({ authInfo }) => {
      const key = authInfo?.extra?.call;
      const context = typeof key === "string" ? calls.get(key) : undefined;
      if (!context) throw new Error("An MCP request without its caller.");
      return serverFor(context, options);
    },
    { maxRequestBodySize: ASSISTANT_BODY, onerror: (error) => options.failed?.("mcp", error) },
  );
  return {
    async answer(
      request: Request,
      grant: AssistantGrant,
      workspaces?: WorkspaceManager,
    ): Promise<Response | null> {
      const person = await currentPerson(server, grant.userId);
      if (!person) return null;
      const key = randomUUID();
      calls.set(key, {
        ...server,
        workspaces,
        session: sessionFor(person, grant),
        assistant: { clientId: grant.clientId, name: grant.name },
      });
      try {
        // The token stays with the gate that read it; the tools get the caller and nothing else.
        return await handler.fetch(request, {
          authInfo: { token: "", clientId: grant.clientId, scopes: [], extra: { call: key } },
        });
      } finally {
        calls.delete(key);
      }
    },
    close: () => handler.close(),
  };
}
