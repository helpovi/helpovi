import { existsSync } from "node:fs";
import { join, resolve } from "node:path";

import {
  SkillsExtension,
  type SkillCatalog,
  type SkillFiles,
} from "@modelcontextprotocol/server/ext/skills";
import { nodeSkillFiles } from "@modelcontextprotocol/server/ext/skills/node";

// The skills an outside assistant works from (ADR-034): the ones Helpovi's Hermes plugin gives every
// Bot, and beside them the entry guide written for an assistant. They are read from the plugin's
// folder, so a Bot and an assistant read one text. The MCP Skills extension serves them as
// resources, and `open_helpovi_skill` serves the same files to a client that reads no resources.

/** The plugin's folder in the repository, for a server that was given none. */
const REPOSITORY = resolve(import.meta.dirname, "../../../../hermes-plugin");
/** Where the plugin keeps skills: the assistants' own, which no Bot is told of, then the Bots'. */
const FOLDERS = ["assistants", "skills"];

/** The skill an assistant reads first. */
export const ENTRY_SKILL = "manage-helpovi";
/** The Bots' guide, whose references hold how each part of Helpovi is used. */
export const GUIDE_SKILL = "guide";

const MANIFEST = "SKILL.md";
const NOTHING = { list: () => Promise.resolve([]), read: undefined };

/**
 * A skill's text with the front matter other programs read. Hermes's own lines hold nested values
 * the MCP Skills extension refuses, and say nothing to an assistant.
 */
export function portable(text: string): string {
  const end = text.indexOf("\n---\n", 3);
  if (!text.startsWith("---\n") || end < 0) return text;
  const kept = text
    .slice(4, end)
    .split("\n")
    .filter((line) => /^(?:name|description|license): /.test(line));
  return `---\n${kept.join("\n")}${text.slice(end)}`;
}

/** The folders as one: each skill is read from the one that holds it. */
function filesOf(plugin: string): SkillFiles {
  const folders = FOLDERS.map((name) => join(plugin, name))
    .filter((path) => existsSync(path))
    .map((path) => ({ path, files: nodeSkillFiles(path) }));
  const holding = (path: string) => {
    const [skill = ""] = path.split("/");
    return folders.find((folder) => existsSync(join(folder.path, skill)))?.files;
  };
  return {
    async list(folder) {
      const listed = folder
        ? await (holding(folder) ?? NOTHING).list(folder)
        : (await Promise.all(folders.map(({ files }) => files.list("")))).flat();
      return listed.filter(({ name }) => !name.startsWith("."));
    },
    async read(path) {
      const files = holding(path);
      if (!files) throw new Error(`No skill holds ${path}.`);
      const bytes = await files.read(path);
      return /^[^/]+\/SKILL\.md$/.test(path)
        ? new TextEncoder().encode(portable(new TextDecoder().decode(bytes)))
        : bytes;
    },
  };
}

/** One skill as an assistant finds it: what it is for and the files beside its text. */
export interface SkillEntry {
  name: string;
  description: string;
  files: string[];
}

export interface SkillLibrary {
  /** Serves the skills as resources on an MCP server (`skills/list`, `skills/get`, `skill://`). */
  extension: SkillCatalog;
  /** Every skill, the entry guide first. */
  entries: readonly SkillEntry[];
  /** A text file of a skill, SKILL.md when none is named; null when the skill holds no such text. */
  read: (skill: string, file?: string) => Promise<string | null>;
}

async function load(plugin: string, warn: (problem: string) => void): Promise<SkillLibrary> {
  const files = filesOf(plugin);
  const extension = await SkillsExtension.load(files, {
    prefix: "helpovi",
    onWarning: ({ path, message }) => warn(`${path}: ${message}`),
  });
  const entries = extension.entries
    .map(({ uri, frontmatter, resources }): SkillEntry => {
      const root = uri.slice(0, -MANIFEST.length);
      return {
        name: frontmatter.name,
        description: frontmatter.description,
        files: (Array.isArray(resources) ? resources : [])
          .map((resource) => decodeURIComponent(resource.uri.slice(root.length)))
          .filter((path) => path !== MANIFEST),
      };
    })
    .toSorted((a, b) => Number(b.name === ENTRY_SKILL) - Number(a.name === ENTRY_SKILL));
  return {
    extension,
    entries,
    async read(skill, file = MANIFEST) {
      // Only a file the catalog lists is read, so no path leads out of a skill's folder.
      const entry = entries.find(({ name }) => name === skill);
      if (!entry || (file !== MANIFEST && !entry.files.includes(file))) return null;
      try {
        return new TextDecoder("utf-8", { fatal: true }).decode(
          await files.read(`${skill}/${file}`),
        );
      } catch (error) {
        if (error instanceof TypeError) return null;
        throw error;
      }
    },
  };
}

const libraries = new Map<string, Promise<SkillLibrary>>();

/** The skills in the plugin folder the server was given; the repository's when it was given none. */
export function skillLibrary(
  plugin: string = REPOSITORY,
  warn: (problem: string) => void = () => undefined,
): Promise<SkillLibrary> {
  const known = libraries.get(plugin);
  if (known) return known;
  const loading = load(plugin, warn);
  libraries.set(plugin, loading);
  // A folder that could not be read once, as in the middle of an update, is read again.
  loading.catch(() => libraries.delete(plugin));
  return loading;
}
