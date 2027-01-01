import { type Session, WebContentsView } from "electron";

/*
 * What a company keeps in its session belongs to its address: the sign-in's cookie, and the drafts
 * and choices in localStorage. When its address changes, both go along, so nobody signs in again
 * and nothing typed is lost. Neither address needs to answer: the pages read and written here are
 * empty ones the shell serves itself.
 */

const PAGE = "/helpovi-carry";
/** Past this the address stays as it was, so the app never waits on it. */
const LIMIT_MS = 15_000;

/** Copies what `from` keeps in `ses` to `to`. What `from` holds stays there. */
export async function carryOrigin(ses: Session, from: string, to: string): Promise<void> {
  // An http address on the local network gets plain sign-in cookies, every other one Secure ones
  // under the prefixed name (`CookieSecurity` in packages/auth); the server reads each at its own.
  const plain = from.startsWith("http:") && !new URL(from).hostname.endsWith("localhost");
  for (const cookie of await ses.cookies.get({ url: from }))
    await ses.cookies.set({
      url: to,
      name: plain && !cookie.secure ? `__Secure-${cookie.name}` : cookie.name,
      value: cookie.value,
      ...(cookie.path ? { path: cookie.path } : {}),
      secure: plain || cookie.secure === true,
      ...(cookie.httpOnly === undefined ? {} : { httpOnly: cookie.httpOnly }),
      ...(cookie.expirationDate === undefined ? {} : { expirationDate: cookie.expirationDate }),
      sameSite: cookie.sameSite,
    });
  await ses.cookies.flushStore();
  // A service worker would answer the empty page with the web app, which then runs.
  for (const origin of [from, to])
    await ses.clearStorageData({ origin, storages: ["serviceworkers"] });

  const schemes = [...new Set([from, to].map((origin) => new URL(origin).protocol.slice(0, -1)))];
  const view = new WebContentsView({
    webPreferences: { session: ses, sandbox: true, contextIsolation: true, nodeIntegration: false },
  });
  const { webContents: page } = view;
  const late = setTimeout(() => page.close(), LIMIT_MS);
  try {
    for (const scheme of schemes)
      ses.protocol.handle(scheme, (request) => {
        // A page of the company still open gets no answer rather than a wrong one.
        if (new URL(request.url).pathname !== PAGE) return new Response(null, { status: 503 });
        const headers = { "content-type": "text/html", "cache-control": "no-store" };
        return new Response("<!doctype html>", { headers });
      });
    await page.loadURL(from + PAGE);
    const kept: unknown = await page.executeJavaScript("JSON.stringify({ ...localStorage })");
    if (typeof kept !== "string") throw new Error("The stored choices could not be read.");
    await page.loadURL(to + PAGE);
    await page.executeJavaScript(
      `for (const [key, value] of Object.entries(${kept})) localStorage.setItem(key, value);`,
    );
    ses.flushStorageData();
  } finally {
    clearTimeout(late);
    for (const scheme of schemes)
      if (ses.protocol.isProtocolHandled(scheme)) ses.protocol.unhandle(scheme);
    if (!page.isDestroyed()) page.close();
  }
}
