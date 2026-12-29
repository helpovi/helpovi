import { pluginCatalog } from "@helpovi/hermes";
import { ORPCError } from "@orpc/server";
import { z } from "zod";

import { runPluginAction } from "../company/ability-dispatch";
import { newBotPlugins, setNewBotPlugin } from "../company/new-bot-plugins";
import type { ServerContext } from "../context";
import { protectedProcedure, superadminProcedure } from "../index";
import { pluginImagePath } from "../plugin-image";
import { pluginNameSchema } from "../schemas/abilities";
import { mayInstall } from "./ability-tools";
import {
  type CatalogPlugin,
  catalogPluginSchema,
  type InstalledPlugins,
  installedPluginsSchema,
  pluginCatalogInputSchema,
  pluginCatalogSchema,
} from "../schemas/plugins";

/** How many Bots are asked at once what they have. */
const ASKED_AT_ONCE = 4;

const toEntry = (plugin: pluginCatalog.CatalogPlugin): CatalogPlugin => {
  const { sha: _sha, ...entry } = plugin;
  return {
    ...entry,
    image: plugin.image ? pluginImagePath(plugin, 0) : null,
    screenshots: plugin.screenshots.map((_, index) => pluginImagePath(plugin, index + 1)),
  };
};

const REVIEWED = new Set(["official", "verified"]);

async function catalogOf(context: ServerContext) {
  const hub = await context.hermes();
  return pluginCatalog.readPluginCatalog(hub).catch(() => {
    throw new ORPCError("SERVICE_UNAVAILABLE");
  });
}

export const pluginsRouter = {
  /**
   * A page of Hermes's curated plugin catalog, what Hermes vouches for first and, with words, the
   * closest match first. The company's main Hermes reads it; an install asks the Bot's own.
   */
  catalog: protectedProcedure
    .input(pluginCatalogInputSchema)
    .output(pluginCatalogSchema)
    .handler(async ({ context, input }) => {
      const { plugins } = await catalogOf(context);
      const found = pluginCatalog
        .searchPlugins(plugins, input.query)
        .filter((plugin) => !input.reviewed || REVIEWED.has(plugin.tier));
      const counts = new Map<string, number>();
      for (const { category } of found) counts.set(category, (counts.get(category) ?? 0) + 1);
      const shown = input.category
        ? found.filter((plugin) => plugin.category === input.category)
        : found;
      const end = input.offset + input.limit;
      return {
        plugins: shown.slice(input.offset, end).map(toEntry),
        total: shown.length,
        next: end < shown.length ? end : null,
        categories: [...counts]
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name)),
      };
    }),

  /** One plugin of the catalog by its name there. */
  entry: protectedProcedure
    .input(z.object({ name: pluginNameSchema }))
    .output(catalogPluginSchema)
    .handler(async ({ context, input }) => {
      const { plugins } = await catalogOf(context);
      const plugin = plugins.find((each) => each.name === input.name);
      if (!plugin) throw new ORPCError("NOT_FOUND");
      return toEntry(plugin);
    }),

  /** The plugins of every Bot the caller manages, with the newer versions Hermes knows of. */
  installed: protectedProcedure
    .output(installedPluginsSchema)
    .handler(async ({ context, signal }) => {
      const waiting = [...context.access.bots("manage")];
      const read: InstalledPlugins = [];
      const ask = async () => {
        for (let botId = waiting.shift(); botId !== undefined; botId = waiting.shift()) {
          const plugins = await runPluginAction(context, botId, { op: "installed" }, signal).then(
            (reply) => reply.plugins,
            () => null,
          );
          read.push({ botId, plugins });
        }
      };
      await Promise.all(Array.from({ length: ASKED_AT_ONCE }, ask));
      return read.sort((a, b) => a.botId.localeCompare(b.botId));
    }),

  /** The catalog names of the plugins a Bot added later gets by itself. */
  forNewBots: protectedProcedure
    .output(z.array(pluginNameSchema))
    .handler(({ context }) => newBotPlugins(context.db)),

  /** Sets whether Bots added later get a catalog plugin; the Bots of today keep what they have. */
  setForNewBots: superadminProcedure
    .input(z.object({ name: pluginNameSchema, on: z.boolean() }))
    .output(z.object({ on: z.boolean() }))
    .handler(async ({ context, input, signal }) => {
      const { name, on } = input;
      if (on) {
        if (context.bot) await mayInstall(context, context.bot.profile, signal);
        const { plugins } = await catalogOf(context);
        if (!plugins.some((plugin) => plugin.name === name)) throw new ORPCError("NOT_FOUND");
      }
      const person = context.session?.user ?? context.bot?.person;
      await setNewBotPlugin(context.db, name, on, person?.id ?? null);
      return { on };
    }),
};
