import { pluginCatalog, type HermesHub } from "@helpovi/hermes";

import type { Access } from "./access/access";
import { pluginNameSchema } from "./schemas/abilities";

/** Where the server serves a catalog plugin's pictures: `0` its own, then its screenshots. */
export const PLUGIN_IMAGE_ROUTE = "/plugin-images/:plugin/:index";

const MAX_BYTES = 8 * 1024 * 1024;
const TIMEOUT_MS = 15_000;
const REDIRECTS_MAX = 3;
const TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/avif",
  "image/svg+xml",
]);

/** A picture's address; it carries the reviewed commit, so a new version is a new address. */
export const pluginImagePath = (plugin: { name: string; sha: string }, index: number) =>
  `/plugin-images/${encodeURIComponent(plugin.name)}/${index}?v=${plugin.sha.slice(0, 12)}`;

const plain = (status: number, text: string) =>
  new Response(text, { status, headers: { "content-type": "text/plain; charset=utf-8" } });

/** Follows redirects by hand: each stop has to be a host the catalog may take pictures from. */
async function fetchPicture(
  address: string,
  signal: AbortSignal,
  read: typeof fetch,
): Promise<Response | null> {
  let url = address;
  for (let hop = 0; hop <= REDIRECTS_MAX; hop += 1) {
    if (!pluginCatalog.isPictureAddress(url)) return null;
    const answer = await read(url, { redirect: "manual", signal, credentials: "omit" });
    const location = answer.headers.get("location");
    if (answer.status < 300 || answer.status >= 400 || !location) return answer.ok ? answer : null;
    await answer.body?.cancel();
    url = new URL(location, url).href;
  }
  return null;
}

async function bytesOf(answer: Response): Promise<Uint8Array<ArrayBuffer> | null> {
  const parts: Uint8Array[] = [];
  let size = 0;
  for await (const part of answer.body ?? []) {
    size += part.byteLength;
    if (size > MAX_BYTES) return null;
    parts.push(part);
  }
  const bytes = new Uint8Array(size);
  let at = 0;
  for (const part of parts) {
    bytes.set(part, at);
    at += part.byteLength;
  }
  return bytes;
}

/**
 * Serves a picture of the plugin catalog to a signed-in person. The client names a plugin and never
 * an address, and the server asks GitHub, so GitHub does not see who browses.
 */
export async function servePluginImage(
  request: Request,
  deps: {
    access: Access | null;
    hermes: () => Promise<HermesHub>;
    plugin: string | undefined;
    index: string | undefined;
    fetch?: typeof fetch;
  },
): Promise<Response> {
  if (!deps.access?.person) return plain(401, "Sign in first.");
  const name = pluginNameSchema.safeParse(deps.plugin);
  if (!name.success || !/^\d{1,2}$/.test(deps.index ?? "")) return plain(404, "Not found.");
  const index = Number(deps.index);
  try {
    const { plugins } = await pluginCatalog.readPluginCatalog(await deps.hermes());
    const plugin = plugins.find((each) => each.name === name.data);
    const address = index === 0 ? plugin?.image : plugin?.screenshots[index - 1];
    if (!address) return plain(404, "Not found.");
    const signal = AbortSignal.any([request.signal, AbortSignal.timeout(TIMEOUT_MS)]);
    const answer = await fetchPicture(address, signal, deps.fetch ?? fetch);
    const type = answer?.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() ?? "";
    if (!answer || !TYPES.has(type)) return plain(404, "Not found.");
    const bytes = await bytesOf(answer);
    if (!bytes) return plain(404, "Not found.");
    return new Response(bytes, {
      headers: {
        "content-type": type,
        "content-length": String(bytes.byteLength),
        "cache-control": "private, max-age=604800, immutable",
        "x-content-type-options": "nosniff",
        "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
        "cross-origin-resource-policy": "same-site",
      },
    });
  } catch {
    return plain(503, "Unavailable.");
  }
}
