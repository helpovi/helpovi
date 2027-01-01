import { randomUUID } from "node:crypto";

import type { Session } from "@helpovi/auth";
import {
  accountChangeSchema,
  accountOf,
  type AccountAnswer,
  type AccountChange,
} from "@helpovi/auth/assistant-account";
import { standingGrant, type AssistantGrant } from "@helpovi/auth/assistant-grants";
import type { AssistantCall } from "@helpovi/auth/assistants";
import { createMcpHandler, McpServer } from "@modelcontextprotocol/server";
import { call } from "@orpc/server";
import { z } from "zod";

import { accessFor, currentPerson } from "../access/access";
import { serveBackup } from "../backups/files";
import { serveFolderArchive } from "../files/archive";
import { serveFolderFile } from "../files/raw";
import type { Context, Person, ServerContext, WorkspaceManager } from "../context";
import { appRouter } from "../routers";
import { boardColumnSchema, createCardInputSchema } from "../schemas/board";
import { archiveInputSchema, folderPathSchema } from "../schemas/files";
import { BOT_FILE_MAX_BYTES, botIdSchema } from "../schemas/bots";
import { cardIdSchema } from "../schemas/hub";
import { topicIdSchema } from "../schemas/topics";
import { HELPOVI_VERSION } from "../version";
import {
  findAssistantActions,
  problemFor,
  RUN_MS,
  runAssistantAction,
  type RunPlace,
} from "./actions";
import { ASSISTANT_FILE_PATH, AssistantLinks, LINK_MINUTES, servedBlob } from "./links";
import { AssistantRuns, type AssistantRun } from "./runs";
import { ENTRY_SKILL, GUIDE_SKILL, skillLibrary, type SkillLibrary } from "./skills";

// Helpovi's MCP server for outside assistants (ADR-034; rung 5: Hermes is an MCP client for its
// Bots and serves no MCP for a company's records). Every tool is a thin call of the procedures the
// apps use, as the person who agreed, so the procedures' own policies decide each call.

/** The largest file a person sends in the apps, by whether they are an owner. */
const fileMost = (owner: boolean) => (owner ? BOT_FILE_MAX_BYTES : 32 * 1024 * 1024);
/** The most a request to the endpoint may carry: that file as base64, and its call. */
const bodyMost = (owner: boolean) => Math.ceil((fileMost(owner) * 4) / 3) + 1024 * 1024;
/** The most of one text of a skill, in characters. */
const TEXT_MAX = 120_000;

/** How long `read_bot_reply` waits at most, under the time a call may take. */
const REPLY_WAIT_MAX = 40;
const REPLY_WAIT = 25;
/** How many of a chat's latest messages `read_bot_reply` reads. */
const REPLY_MESSAGES = 30;

const INSTRUCTIONS = `Helpovi is a workspace where a person or a team works with AI assistants called Bots. You act in it as the person who connected you, with exactly their rights, which Helpovi checks on every call. Answer that person in the language they write in.

Start with open_helpovi_skill, without input, once in a conversation. It gives you Helpovi's guide for assistants, the list of the skills every Bot here works by (setting up Bots and routines, handing work over, apps, settings, troubleshooting, mail, lists, research and more), and the working rules people set. Open the skill or reference that fits the work in the same way. A client that reads MCP skills finds the same files at skill://helpovi/${ENTRY_SKILL}/SKILL.md.

How to work:
1. A request is the yes to every step it takes. Do it to the end, check the result, then tell.
2. list_bots shows every Bot with what it keeps. Give work straight to the Bot that is responsible for it, with no other Bot between: message_bot for a question or a short request, create_task for work that should be followed to a result.
3. message_bot answers at once with an id. read_bot_reply waits a short while for the reply. While it says the Bot still works, call it again; do not send the message again.
4. list_tasks and read_task follow tasks. list_waiting shows what waits for the person. post_note writes a comment on a task or a note on the board.
5. Everything else is an action: find_helpovi_action finds it by words and shows its input, read_helpovi_action runs one that only reads, run_helpovi_action runs any. You can do all the person can. A field that holds a key or a code comes as it is: show it only where the work needs it.
6. An answer with running true goes on in Helpovi, and one with next is longer: read_helpovi_run reads both. link_helpovi_file moves a file in or out by a link. helpovi_account reads and changes the person's name, password, devices and sign-in codes.

Words: a task is a card on the board, given to one Bot. A routine is work a Bot does on a schedule or when something happens. A decision or request is what a Bot brought to a person and waits for.

A refusal says why, and the same call gets the same answer. Read the state again before you repeat a call that timed out, because it may have happened. Ids of Bots start with b~ and times are milliseconds since 1970.`;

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

const told = (...texts: string[]): ToolAnswer => ({
  content: texts.map((text) => ({
    type: "text",
    text: text.length > TEXT_MAX ? `${text.slice(0, TEXT_MAX)}\n[cut here: it is longer]` : text,
  })),
});

const said = (result: unknown): ToolAnswer => ({
  content: [{ type: "text", text: JSON.stringify(result ?? null) }],
});

/** Every skill in a line with its files, for an assistant that chooses what to open. */
const skillIndex = ({ entries }: SkillLibrary) =>
  [
    "# The skills",
    ...entries.map(({ name, description, files }) => {
      const texts = files.filter((file) => file.endsWith(".md"));
      return `- ${name}: ${description}${texts.length ? ` Files: ${texts.join(", ")}` : ""}`;
    }),
  ].join("\n");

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

type Reach = (name: string) => { context: Context; signal: AbortSignal; path: string[] };

/** One call to the endpoint: who makes it, and what it needs besides the procedures. */
interface Caller {
  context: Context;
  place: RunPlace;
  /** Whether the person is an owner, whose files may be larger. */
  owner: boolean;
  /** The address of a new link that answers `serve`, or takes a file without it. */
  link: (serve?: (request: Request) => Promise<Response>) => { url: string; token: string };
  /** The person's rights at the moment a link is opened. */
  access: () => ReturnType<typeof accessFor>;
  changeAccount: (change: AccountChange) => Promise<AccountAnswer>;
}

/**
 * The tools of one request, each running as the person in `context`, and Helpovi's skills; null
 * when the server cannot read them, which stops no other tool.
 */
function serverFor(caller: Caller, { failed }: Options, library: SkillLibrary | null): McpServer {
  const { context, place } = caller;
  const server = new McpServer(
    { name: "helpovi", title: "Helpovi", version: HELPOVI_VERSION },
    { instructions: INSTRUCTIONS, extensions: library ? [library.extension] : [] },
  );

  /**
   * Runs a tool's work, which calls procedures directly with what `to` gives for each. `to` notes
   * the procedure a call is in, so a refusal says which one refused.
   */
  const answering = async (
    asked: AbortSignal,
    work: (to: Reach, signal: AbortSignal) => Promise<ToolAnswer>,
  ) => {
    const deadline = AbortSignal.timeout(RUN_MS);
    const signal = AbortSignal.any([deadline, asked]);
    let at = "helpovi";
    const to: Reach = (name) => {
      at = name;
      return { context, signal, path: name.split(".") };
    };
    try {
      return await work(to, signal);
    } catch (error) {
      return refused(problemFor(at, error, deadline.aborted, failed));
    }
  };
  /** The same for work whose result is answered as JSON. */
  const within = (asked: AbortSignal, work: (to: Reach, signal: AbortSignal) => Promise<unknown>) =>
    answering(asked, async (to, signal) => long(await work(to, signal)));
  /** A result as JSON, its rest kept when it is longer than an answer. */
  const long = (result: unknown) =>
    answered(place.runs.whole(place.owner, { ok: true, result, files: [] }));

  server.registerTool(
    "open_helpovi_skill",
    {
      title: "Open Helpovi's skills",
      description:
        "Read how work is done in Helpovi. Call it without input first, once in a conversation: it answers the guide for assistants, the list of every skill with its files, and the working rules people set. With skill, and file for one of its references, it answers that text: open the one that fits before you set up a Bot, a routine, a connection, an app or a rule, hand over larger work, or look into something that fails. With botId it reads that Bot's own know-how, where a company keeps how it does its work: alone the list, with skill one of them.",
      inputSchema: z.object({
        skill: z
          .string()
          .trim()
          .min(1)
          .max(200)
          .optional()
          .describe(`The skill's name, such as ${GUIDE_SKILL} or messages.`),
        file: z
          .string()
          .trim()
          .min(1)
          .max(400)
          .optional()
          .describe(
            "A file of the skill, such as references/routines.md. Without it, its main text.",
          ),
        botId: botIdSchema.optional().describe("Read this Bot's own know-how instead."),
      }),
      annotations: READS,
    },
    ({ skill, file, botId }, ctx) =>
      answering(ctx.mcpReq.signal, async (to) => {
        if (botId) {
          if (!skill) {
            const listed = await call(
              appRouter.abilities.skills,
              { botId },
              to("abilities.skills"),
            );
            return long(listed.map(({ name, description, use }) => ({ name, description, use })));
          }
          const detail = await call(
            appRouter.abilities.skill,
            { botId, name: skill },
            to("abilities.skill"),
          );
          if (file && file !== "SKILL.md") {
            const { content } = await call(
              appRouter.abilities.skillFile,
              { botId, name: skill, version: detail.version, path: file },
              to("abilities.skillFile"),
            );
            return told(content);
          }
          const beside = detail.files.map(({ path }) => path);
          return told(detail.content, ...(beside.length ? [`Files: ${beside.join(", ")}`] : []));
        }
        if (!library)
          return refused(
            "Helpovi's skills cannot be read on this server now. Go on with find_helpovi_action, whose answers name each action's input.",
          );
        // A text names a Bot's skill as `helpovi:<name>`, and an assistant copies what it reads.
        const name = skill?.replace(/^helpovi:/, "") ?? (file ? GUIDE_SKILL : ENTRY_SKILL);
        const text = await library.read(name, file);
        if (text === null)
          return refused(
            `Helpovi has no text ${file ?? "SKILL.md"} in a skill ${name}.\n${skillIndex(library)}`,
          );
        if (skill || file) return told(text);
        const { rules } = await call(appRouter.rules.list, undefined, to("rules.list"));
        return told(
          text,
          skillIndex(library),
          `# The working rules that hold for this person\n${
            rules.length
              ? `Follow them in what you do and write here. One with text null is longer: read it with rules.get when its readWhen fits the work.\n${JSON.stringify(
                  rules.map(({ id, title, scope, bot, readWhen, text: says, binding }) => ({
                    id,
                    title,
                    scope,
                    ...(bot ? { bot } : {}),
                    ...(readWhen ? { readWhen } : {}),
                    text: says,
                    binding,
                  })),
                )}`
              : "None yet."
          }`,
        );
      }),
  );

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
        await runAssistantAction(context, name, input, place, {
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
        await runAssistantAction(context, name, input, place, {
          signal: ctx.mcpReq.signal,
          failed,
        }),
      ),
  );

  server.registerTool(
    "read_helpovi_run",
    {
      title: "Read a run",
      description:
        "Read what an earlier action came to: one that answered running true, waiting a while for its end, or the rest of a long result, from its next on. With stop true it ends work that still runs.",
      inputSchema: z.object({
        run: z.string().max(100).describe("The run an answer named."),
        from: z.number().int().min(0).default(0).describe("Where to read on: the answer's next."),
        waitSeconds: z.number().int().min(0).max(REPLY_WAIT_MAX).default(REPLY_WAIT),
        stop: z.boolean().default(false),
      }),
      annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false },
    },
    async ({ run, from, waitSeconds, stop }) =>
      answered(await place.runs.read(place.owner, run, { from, ms: waitSeconds * 1000, stop })),
  );

  server.registerTool(
    "link_helpovi_file",
    {
      title: "Move a file by a link",
      description: `Get a link that holds ${LINK_MINUTES} minutes and needs no sign-in, so treat it like the file itself. path gives a file of the working folder, paths several entries as one zip, backup a backup kept on the server by its name. With none of them the link takes a file: send its bytes there with PUT, then give upload in place of base64 in an action's file.`,
      inputSchema: z.object({
        path: folderPathSchema.min(1).optional(),
        paths: archiveInputSchema.shape.paths.optional(),
        backup: z.string().min(1).max(200).optional(),
      }),
      annotations: ADDS,
    },
    async ({ path, paths, backup }) => {
      const { hermes, installation } = context;
      if (path === undefined && !paths && backup === undefined) {
        const { url, token } = caller.link();
        return said({
          url,
          upload: token,
          maxBytes: fileMost(caller.owner),
          minutes: LINK_MINUTES,
        });
      }
      const { url } = caller.link(async (request) => {
        const access = await caller.access();
        if (backup !== undefined)
          return serveBackup(backup, { superadmin: access?.owner === true, installation });
        const { signal } = request;
        if (paths)
          return serveFolderArchive(
            new Request(request.url, { method: "POST", body: JSON.stringify({ paths }), signal }),
            { access, hermes },
          );
        const address = new URL(request.url);
        address.search = new URLSearchParams({ path: path ?? "" }).toString();
        return serveFolderFile(new Request(address, { headers: request.headers, signal }), {
          access,
          hermes,
        });
      });
      return said({ url, minutes: LINK_MINUTES });
    },
  );

  server.registerTool(
    "helpovi_account",
    {
      title: "The person's own account",
      description:
        "Read or change the account of the person you act for. Without change it answers their name, email, signed-in devices, passkeys and whether an authenticator app is asked for. A change sets the name, changes the password with the current one, signs a device out, removes a passkey, or turns the authenticator app's codes on (startCodes, then finishCodes with a code) or off. A new password and signOutOthers end every connected assistant too, you included.",
      inputSchema: z.object({ change: accountChangeSchema.optional() }),
      annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false },
    },
    ({ change }, ctx) =>
      answering(ctx.mcpReq.signal, async (to) => {
        const { session } = to("helpovi_account").context;
        if (!change) return said(session ? await accountOf(context.db, session.user.id) : null);
        const answer = await caller.changeAccount(change);
        return answer.ok ? said(answer.result) : refused(answer.problem);
      }),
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

/** What the server gives the endpoint for one call. */
export interface AssistantRequest extends AssistantCall {
  workspaces?: WorkspaceManager;
  /** The assistant runs on the server's own computer and asked there (`Context.atServer`). */
  atServer?: boolean;
  changeAccount: (change: AccountChange) => Promise<AccountAnswer>;
}

/**
 * Answers MCP requests of outside assistants. `answer` serves one request the server already read
 * a standing grant for; null when the person's account is no longer open. `file` serves the links
 * its tools give.
 */
export function assistantEndpoint(server: ServerContext, options: Options = {}) {
  const calls = new Map<string, Caller>();
  const runs = new AssistantRuns();
  const links = new AssistantLinks();
  const handlerFor = (owner: boolean) =>
    createMcpHandler(
      async ({ authInfo }) => {
        const key = authInfo?.extra?.call;
        const caller = typeof key === "string" ? calls.get(key) : undefined;
        if (!caller) throw new Error("An MCP request without its caller.");
        const library = await skillLibrary(server.pluginDir, (problem) =>
          options.failed?.("skills", new Error(problem)),
        ).catch((error: unknown) => {
          options.failed?.("skills", error);
          return null;
        });
        return serverFor(caller, options, library);
      },
      {
        maxRequestBodySize: bodyMost(owner),
        onerror: (error) => options.failed?.("mcp", error),
      },
    );
  const handlers = { owner: handlerFor(true), member: handlerFor(false) };

  const callerFor = (person: Person, asked: AssistantRequest): Caller => {
    const { grant, origin, workspaces, atServer, changeAccount } = asked;
    const { userId, clientId } = grant;
    const owner = person.superadmin === true;
    const holder = `${userId}\n${clientId}`;
    const stands = async () => (await standingGrant(server.db, userId, clientId)) !== null;
    const link: Caller["link"] = (serve) => {
      const token = serve
        ? links.download(holder, stands, serve)
        : links.upload(holder, stands, fileMost(owner));
      return { token, url: `${origin}${ASSISTANT_FILE_PATH}/${token}` };
    };
    return {
      context: {
        ...server,
        workspaces,
        atServer,
        session: sessionFor(person, grant),
        assistant: { clientId, name: grant.name },
      },
      place: {
        runs,
        owner: holder,
        sent: (upload) => links.sent(holder, upload),
        linkTo: (file) => link(servedBlob(file)).url,
      },
      owner,
      link,
      access: () => accessFor(server, userId),
      changeAccount,
    };
  };

  return {
    async answer(request: Request, asked: AssistantRequest): Promise<Response | null> {
      const { grant } = asked;
      const person = await currentPerson(server, grant.userId);
      if (!person) return null;
      const caller = callerFor(person, asked);
      const key = randomUUID();
      calls.set(key, caller);
      try {
        // The token stays with the gate that read it; the tools get the caller and nothing else.
        return await handlers[caller.owner ? "owner" : "member"].fetch(request, {
          authInfo: { token: "", clientId: grant.clientId, scopes: [], extra: { call: key } },
        });
      } finally {
        calls.delete(key);
      }
    },
    file: (request: Request, token: string) => links.answer(request, token),
    async close() {
      runs.close();
      await Promise.all([links.close(), handlers.owner.close(), handlers.member.close()]);
    },
  };
}
