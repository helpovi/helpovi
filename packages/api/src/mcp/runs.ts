import { randomUUID } from "node:crypto";

// What outlives one MCP call (ADR-034): work that takes longer than a client waits, and an answer
// longer than one result holds. Both are kept in memory for the grant that made them.

/** The most of a result one answer holds, in characters of JSON. */
export const RESULT_MAX = 60_000;
/** How long a finished run, or a long answer, is kept to be read. */
const KEPT_MS = 30 * 60_000;

/** What a run came to: the result with the files it holds, or why nothing came of it. */
export type AssistantRun =
  | { ok: true; result: unknown; files: Blob[] }
  | { ok: false; problem: string };

interface Kept {
  owner: string;
  /** The answer once there is one; it never rejects. */
  done: Promise<AssistantRun>;
  finished: boolean;
  /** What a stream said so far. */
  events: readonly unknown[];
  stop: () => void;
}

const settledIn = async <T>(work: Promise<T>, ms: number): Promise<T | null> => {
  let timer: NodeJS.Timeout | undefined;
  const late = new Promise<null>((resolve) => {
    timer = setTimeout(() => resolve(null), ms);
  });
  return Promise.race([work, late]).finally(() => clearTimeout(timer));
};

/** The runs and long answers of one server's assistants, each read only by its `owner`. */
export class AssistantRuns {
  private readonly kept = new Map<string, Kept>();

  private keep(run: Kept): string {
    const id = randomUUID();
    this.kept.set(id, run);
    void run.done.then(() => {
      run.finished = true;
      setTimeout(() => this.kept.delete(id), KEPT_MS).unref();
    });
    return id;
  }

  /** `answer` when it fits, else its part from `from` on, with where the next part starts. */
  private part(answer: AssistantRun, from: number, keptAs: () => string): AssistantRun {
    if (!answer.ok) return answer;
    const json = JSON.stringify(answer.result ?? null);
    if (json.length <= RESULT_MAX && from === 0) return answer;
    const end = from + RESULT_MAX;
    return {
      ok: true,
      files: from === 0 ? answer.files : [],
      result: {
        part: json.slice(from, end),
        of: json.length,
        ...(end < json.length
          ? {
              run: keptAs(),
              next: end,
              note: "The result is longer. Read on with read_helpovi_run, this run and from set to next, or ask for less with a filter.",
            }
          : {}),
      },
    };
  }

  /** An answer as a tool gives it: whole, or its first part with the rest kept. */
  whole(owner: string, answer: AssistantRun): AssistantRun {
    return this.part(answer, 0, () =>
      this.keep({
        owner,
        done: Promise.resolve(answer),
        finished: true,
        events: [],
        stop: () => undefined,
      }),
    );
  }

  /**
   * Runs `work` and answers it within `ms`. Work that takes longer goes on and answers the id to
   * read it by. Until then `asked`, the client's own cancel, stops it.
   */
  async start(
    owner: string,
    ms: number,
    work: (signal: AbortSignal, events: unknown[]) => Promise<AssistantRun>,
    asked?: AbortSignal,
  ): Promise<AssistantRun> {
    const own = new AbortController();
    const stop = () => own.abort();
    if (asked?.aborted) stop();
    asked?.addEventListener("abort", stop, { once: true });
    const events: unknown[] = [];
    const done = work(own.signal, events);
    const answer = await settledIn(done, ms).finally(() =>
      asked?.removeEventListener("abort", stop),
    );
    if (answer) return this.whole(owner, answer);
    return this.going(this.keep({ owner, done, finished: false, events, stop }), events);
  }

  private going(run: string, events: readonly unknown[]): AssistantRun {
    return {
      ok: true,
      files: [],
      result: {
        running: true,
        run,
        ...(events.length ? { events: events.slice(-20) } : {}),
        note: "It goes on in Helpovi. Read how it ends with read_helpovi_run and this run; do not start it again.",
      },
    };
  }

  /** Waits up to `ms` for a run and answers its result from `from` on; `stop` ends it first. */
  async read(
    owner: string,
    id: string,
    { from, ms, stop }: { from: number; ms: number; stop: boolean },
  ): Promise<AssistantRun> {
    const run = this.kept.get(id);
    if (!run || run.owner !== owner)
      return {
        ok: false,
        problem: `No run ${id}. A result is kept ${KEPT_MS / 60_000} minutes and until the server restarts; read the state with the reading action of its area.`,
      };
    if (stop) run.stop();
    const answer = await settledIn(run.done, ms);
    return answer ? this.part(answer, from, () => id) : this.going(id, run.events);
  }

  /** Stops what still runs, as the server closes. */
  close(): void {
    for (const run of this.kept.values()) if (!run.finished) run.stop();
    this.kept.clear();
  }
}
