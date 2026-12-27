import type { Database } from "@novogent/db";
import { helpersChoice } from "@novogent/db/schema/team-settings";
import { accounts, botModels, plansOnly } from "@novogent/hermes";
import { eq } from "drizzle-orm";

import type { ModelPick } from "../schemas/models";
import { profileName } from "./identity";
import type { CompanySource } from "./installations";
import { mainBot } from "./leads";
import { isNewCompany, readCompanyFacts } from "./setup";

// Helpers do narrow parts of a task, so at setup they get a cheaper model of the service the Bot
// thinks with (ADR-024). Hermes keeps the model in the profile's `delegation`, but not who wrote it;
// the record here does, and a model somebody chose is never changed.

const YEAR_MS = 365 * 24 * 60 * 60_000;
/** A saving smaller than a third is not worth another model. */
const PRICE_SHARE = 2 / 3;
/** A helper reads files and pages, which a shorter memory does not hold. */
const CONTEXT_MIN = 128_000;
/** Agents read far more than they write, so what a model reads weighs more in its price. */
const priceOf = ({ input, output }: botModels.ModelFigures) => 3 * input + output;
/** A service that offers many makers' models names the maker before the slash. */
const makerOf = (model: string) => (model.includes("/") ? model.slice(0, model.indexOf("/")) : "");

const same = (a: ModelPick | null, b: ModelPick | null) =>
  a?.service === b?.service && a?.model === b?.model;

/**
 * The dearest of `figures` that costs clearly less than `own` and can do a helper's work: it uses
 * tools, reasons, holds enough text and is not much older. Another maker's model is left out,
 * because the person did not choose who else reads the work. Not `known`: nothing is on record of `own`.
 */
export function cheaperModel(
  own: string,
  figures: readonly botModels.ModelFigures[],
): { known: boolean; model: string | null } {
  const mine = figures.find(({ id }) => id === own);
  if (!mine || priceOf(mine) <= 0 || !mine.released) return { known: false, model: null };
  const oldest = Date.parse(mine.released) - YEAR_MS;
  const [best] = figures
    .filter(
      (each) =>
        each.id !== own &&
        makerOf(each.id) === makerOf(own) &&
        each.tools &&
        each.reasoning &&
        each.context >= CONTEXT_MIN &&
        each.released !== null &&
        Date.parse(each.released) >= oldest &&
        priceOf(each) > 0 &&
        priceOf(each) <= priceOf(mine) * PRICE_SHARE,
    )
    .sort(
      (a, b) =>
        priceOf(b) - priceOf(a) ||
        (b.released ?? "").localeCompare(a.released ?? "") ||
        a.id.localeCompare(b.id),
    );
  return { known: true, model: best?.id ?? null };
}

/** What the desk reads and writes in Hermes. */
export interface HelperHands {
  /** The main Bot while nothing is set up beyond it; null afterwards. */
  settingUp(): Promise<string | null>;
  /** The model the Bot's helpers have of their own. */
  current(botId: string): Promise<ModelPick | null>;
  /** A cheaper model for them; `held` stays while nothing is known of the Bot's own model. */
  cheaper(botId: string, held: ModelPick | null): Promise<ModelPick | null>;
  give(botId: string, pick: ModelPick | null): Promise<void>;
}

/** Keeps the helpers' model that was set by itself, and leaves every other one alone. */
export class HelpersDesk {
  private tail: Promise<unknown> = Promise.resolve();

  constructor(
    private readonly db: Database,
    private readonly hands: HelperHands,
  ) {}

  private exclusive<T>(run: () => Promise<T>): Promise<T> {
    const work = this.tail.then(run);
    this.tail = work.catch(() => undefined);
    return work;
  }

  private keep(botId: string, pick: ModelPick | null, chosen: boolean) {
    const values = {
      service: pick?.service ?? null,
      model: pick?.model ?? null,
      chosen,
      updatedAt: new Date(),
    };
    return this.db
      .insert(helpersChoice)
      .values({ botId, ...values })
      .onConflictDoUpdate({ target: helpersChoice.botId, set: values });
  }

  private async rowOf(botId: string) {
    const [row] = await this.db.select().from(helpersChoice).where(eq(helpersChoice.botId, botId));
    return row;
  }

  /** Whether the Bot's helpers got `pick` at setup and nobody chose since. */
  async automatic(botId: string, pick: ModelPick | null): Promise<boolean> {
    const row = await this.rowOf(botId);
    return (
      !!row &&
      !row.chosen &&
      pick !== null &&
      row.service === pick.service &&
      row.model === pick.model
    );
  }

  /** Runs a change somebody asked for, after which nothing here touches the Bot's helpers again. */
  choose<R extends { pick: ModelPick | null }>(
    botId: string,
    change: () => Promise<R>,
  ): Promise<R> {
    return this.exclusive(async () => {
      const result = await change();
      await this.keep(botId, result.pick, true);
      return result;
    });
  }

  private async begin(botId: string): Promise<void> {
    if ((await this.rowOf(botId)) || (await this.hands.current(botId))) return;
    const pick = await this.hands.cheaper(botId, null);
    if (!pick) return;
    // Recorded first: a model without its record would later pass for one somebody chose.
    await this.keep(botId, pick, false);
    try {
      await this.hands.give(botId, pick);
    } catch (error) {
      await this.db.delete(helpersChoice).where(eq(helpersChoice.botId, botId));
      throw error;
    }
  }

  /** Follows the services and the Bots' own models, for the helpers whose model was set here. */
  private async follow(): Promise<void> {
    const rows = await this.db.select().from(helpersChoice).where(eq(helpersChoice.chosen, false));
    for (const { botId, service, model } of rows)
      // A Bot that cannot be read keeps what it has and holds back no other.
      await (async () => {
        const held = service && model ? { service, model } : null;
        const current = await this.hands.current(botId);
        if (!same(current, held)) return this.keep(botId, current, true);
        const pick = await this.hands.cheaper(botId, held);
        if (same(pick, held)) return;
        await this.hands.give(botId, pick);
        await this.keep(botId, pick, false);
      })().catch(() => undefined);
  }

  /** After a service or a Bot's model changed: the main Bot's helpers while it is set up, then the rest. */
  settle(): Promise<void> {
    return this.exclusive(async () => {
      await this.follow();
      const main = await this.hands.settingUp();
      if (main) await this.begin(main);
    });
  }

  /** A Bot just made here starts as the main Bot stands: with a cheaper model when that one was given one. */
  made(botId: string): Promise<void> {
    return this.exclusive(async () => {
      const main = await mainBot(this.db);
      const row = main ? await this.rowOf(main) : undefined;
      if (row && !row.chosen && row.model) await this.begin(botId);
    });
  }
}

/** The local connection of a Bot; one on another computer is left as it is. */
async function hubOf(source: CompanySource, botId: string) {
  if (await source.installations?.remoteBinding(botId, source.candidate)) return null;
  const hub = await source.hermes(botId);
  return { hub, profile: profileName(hub, botId) };
}

function helperHands(source: CompanySource): HelperHands {
  return {
    settingUp: async () => {
      const facts = await readCompanyFacts(source.db, await source.hermes());
      return facts && isNewCompany(facts) ? facts.main : null;
    },
    current: async (botId) => {
      const home = await hubOf(source, botId);
      if (!home) throw new Error("The Bot is on another computer");
      const { provider, model } = await botModels.helpersModel(home.hub, home.profile);
      // Half a choice is somebody's, too; the missing half is the Bot's own.
      return provider || model ? { service: provider, model } : null;
    },
    cheaper: async (botId, held) => {
      const home = await hubOf(source, botId);
      if (!home) return held;
      const { hub, profile } = home;
      const [plans, options] = await Promise.all([
        plansOnly.readPlansOnly(hub),
        botModels.botModelOptions(hub, profile),
      ]);
      const { provider, model: own } = options;
      const row = options.providers.find(({ slug }) => slug === provider);
      if (!provider || !own || !row || accounts.signInExpired(row)) return held;
      if (!plansOnly.allows(plans, provider)) return null;
      const { known, model } = cheaperModel(
        own,
        await botModels.modelFigures(hub, provider, [...new Set([own, ...row.models])]),
      );
      if (known) return model && row.models.includes(model) ? { service: provider, model } : null;
      return held?.service === provider && row.models.includes(held.model) ? held : null;
    },
    give: async (botId, pick) => {
      const home = await hubOf(source, botId);
      if (!home) throw new Error("The Bot is on another computer");
      await botModels.setHelpersModel(
        home.hub,
        home.profile,
        pick && { provider: pick.service, model: pick.model },
      );
    },
  };
}

const desks = new WeakMap<Database, HelpersDesk>();

/** The company's one keeper of the helpers' models it set, made on first use. */
export function helpersDesk(source: CompanySource): HelpersDesk {
  let desk = desks.get(source.db);
  if (!desk) {
    const { db, hermes, installations } = source;
    desk = new HelpersDesk(db, helperHands({ db, hermes, installations }));
    desks.set(db, desk);
  }
  return desk;
}

const FOLLOW_EVERY_MS = 10 * 60_000;

/** Follows a model changed anywhere else, at most once in {@link FOLLOW_EVERY_MS} and one at a time. */
export function followHelpers(source: CompanySource) {
  let next = 0;
  let busy = false;
  return async (now = Date.now()): Promise<void> => {
    if (busy || now < next) return;
    next = now + FOLLOW_EVERY_MS;
    busy = true;
    try {
      await helpersDesk(source).settle();
    } finally {
      busy = false;
    }
  };
}
