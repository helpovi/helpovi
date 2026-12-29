import assert from "node:assert/strict";
import { test } from "node:test";

import {
  appPath,
  botChatPath,
  linkCompany,
  linkInArguments,
  linkPath,
  parseDeepLink,
} from "./deep-link.ts";
import {
  frameNavigation,
  isShellPage,
  mainNavigation,
  originOf,
  permissionVerdict,
  SETUP_ORIGIN,
  SETUP_URL,
  signInNavigation,
  windowOpen,
} from "./navigation.ts";
import { isAllowedOrigin, isLocalHost, parseServerAddress } from "@helpovi/core/server-address";

const SERVER = "https://helpovi.example.com";
const BOT = "b~0123456789abcdef0123456789abcdef";
const origins = { server: SERVER, setup: SETUP_ORIGIN };

test("an address becomes the origins to try: https first, http only on the person's own network", () => {
  assert.deepEqual(parseServerAddress(`  helpovi.example.com/bots/${BOT}?x=1 `), {
    ok: true,
    candidates: ["https://helpovi.example.com"],
  });
  assert.deepEqual(parseServerAddress("192.168.1.5:5732"), {
    ok: true,
    candidates: ["https://192.168.1.5:5732", "http://192.168.1.5:5732"],
  });
  assert.deepEqual(parseServerAddress("http://localhost:5732/"), {
    ok: true,
    candidates: ["http://localhost:5732"],
  });
  assert.deepEqual(parseServerAddress("helpovi-server"), {
    ok: true,
    candidates: ["https://helpovi-server", "http://helpovi-server"],
  });
  assert.deepEqual(parseServerAddress(""), { ok: false, problem: "empty" });
  assert.deepEqual(parseServerAddress("not an address"), { ok: false, problem: "invalid" });
  assert.deepEqual(parseServerAddress("ftp://helpovi.example.com"), {
    ok: false,
    problem: "invalid",
  });
  assert.deepEqual(parseServerAddress("https://user:secret@helpovi.example.com"), {
    ok: false,
    problem: "invalid",
  });
  assert.deepEqual(parseServerAddress("http://203.0.113.9"), { ok: false, problem: "insecure" });
});

test("plain http is for loopback, private ranges, Tailscale and local names only", () => {
  for (const host of ["localhost", "127.0.0.1", "10.1.2.3", "172.20.0.1", "100.101.102.103"])
    assert.equal(isLocalHost(host), true, host);
  for (const host of ["[::1]", "[fd12::1]", "box.local", "box.tail1234.ts.net", "nas"])
    assert.equal(isLocalHost(host), true, host);
  for (const host of ["8.8.8.8", "172.32.0.1", "helpovi.example.com", "[2001:db8::1]"])
    assert.equal(isLocalHost(host), false, host);
  assert.equal(isAllowedOrigin("http://helpovi.example.com"), false);
  assert.equal(isAllowedOrigin("https://helpovi.example.com/"), false, "an origin has no path");
});

test("the main window keeps to the company's Helpovi and the address page", () => {
  assert.equal(mainNavigation(`${SERVER}/bots/${BOT}`, origins), "allow");
  assert.equal(mainNavigation(SETUP_URL, origins), "allow");
  assert.equal(mainNavigation("https://example.com/", origins), "external");
  assert.equal(mainNavigation("mailto:ada@example.com", origins), "external");
  assert.equal(mainNavigation("file:///etc/passwd", origins), "block");
  assert.equal(mainNavigation("https://helpovi.example.com.evil.test/", origins), "external");
  assert.equal(mainNavigation(`${SERVER}/`, { server: null, setup: SETUP_ORIGIN }), "external");
  assert.equal(
    mainNavigation("blob:https://helpovi.example.com/1", origins),
    "block",
    "a picture's object URL never replaces the app",
  );
  assert.equal(originOf(SETUP_URL), SETUP_ORIGIN, "the shell's scheme has a real origin");
  assert.equal(originOf("helpovi-other://setup/index.html"), null);
});

test("frames show the company's Helpovi or documents the page draws, never another site", () => {
  assert.equal(frameNavigation(`${SERVER}/preview`, origins), true);
  assert.equal(frameNavigation("about:blank", origins), true);
  assert.equal(frameNavigation("blob:https://helpovi.example.com/1", origins), true);
  assert.equal(frameNavigation("https://example.com/", origins), false);
});

test("a document the server serves by itself never becomes the window's page", () => {
  for (const path of [
    "/app-frame/abc/index.html",
    "/%61pp-frame/abc/index.html",
    "/APP-FRAME/abc/",
    "/files/raw?path=page.html",
    "/api/backups/one",
    "/bot-images/a.svg",
    "/plugin-images/a/0",
  ])
    assert.equal(mainNavigation(`${SERVER}${path}`, origins), "block", path);
  for (const path of ["/", "/apps/abc", "/files", "/device?user_code=AB", "/bots/%E0"])
    assert.equal(mainNavigation(`${SERVER}${path}`, origins), "allow", path);
  assert.equal(isShellPage("null", origins), false, "a sandboxed document has no origin");
  assert.equal(isShellPage("https://example.com", origins), false);
  assert.equal(isShellPage(SERVER, origins), true);
  assert.equal(isShellPage(SETUP_ORIGIN, origins), true);
});

test("a new window is a sign-in only when the company's page itself opens it empty", () => {
  assert.equal(windowOpen("about:blank", "page", origins), "sign-in");
  assert.equal(windowOpen("", "page", origins), "sign-in");
  assert.equal(windowOpen(`${SERVER}/settings`, "page", origins), "in-app");
  assert.equal(windowOpen("https://example.com/", "page", origins), "external");
  assert.equal(windowOpen("blob:https://helpovi.example.com/1", "page", origins), "block");
  assert.equal(windowOpen("data:text/html,<p>hi</p>", "page", origins), "block");
  assert.equal(windowOpen("javascript:alert(1)", "page", origins), "block");
  assert.equal(windowOpen("file:///etc/passwd", "page", origins), "block");
  assert.equal(signInNavigation("https://accounts.example.com/"), true);
  assert.equal(signInNavigation("file:///etc/passwd"), false);
});

test("a window nobody pressed for never opens, and one a frame opens is never the shell's", () => {
  for (const url of ["", "about:blank", `${SERVER}/device`, "https://example.com/"])
    assert.equal(windowOpen(url, null, origins), "block", url);
  assert.equal(windowOpen("about:blank", "frame", origins), "block");
  assert.equal(windowOpen("https://example.com/", "frame", origins), "external");
  assert.equal(windowOpen(`${SERVER}/settings`, "frame", origins), "in-app");
});

test("only the company's own page gets permissions, and recording is asked for", () => {
  assert.equal(permissionVerdict("notifications", true, SERVER, SERVER), "allow");
  assert.equal(permissionVerdict("media", true, SERVER, SERVER), "ask");
  assert.equal(permissionVerdict("fullscreen", false, SERVER, SERVER), "allow");
  assert.equal(permissionVerdict("clipboard-sanitized-write", false, SERVER, SERVER), "allow");
  for (const permission of ["media", "notifications", "clipboard-read"])
    assert.equal(permissionVerdict(permission, false, SERVER, SERVER), "refuse", permission);
  for (const permission of ["clipboard-read", "geolocation"])
    assert.equal(permissionVerdict(permission, true, SERVER, SERVER), "refuse", permission);
  assert.equal(permissionVerdict("media", true, "null", SERVER), "refuse", "a sandboxed page");
  assert.equal(permissionVerdict("notifications", true, "https://example.com", SERVER), "refuse");
  assert.equal(permissionVerdict("notifications", true, "null", null), "refuse");
});

test("a link never leads to an approval, to a way on to one, or to a bare server document", () => {
  for (const path of [
    "device?user_code=ABCD-EFGH",
    "DEVICE?user_code=ABCD-EFGH",
    "%64evice?user_code=ABCD-EFGH",
    "device/",
    "bots/../device",
    "connection-return/abc?code=1",
    "login?redirect=%2Fdevice%3Fuser_code%3DABCD",
    "app-frame/abc/index.html",
    "files/raw?path=page.html",
  ])
    assert.equal(parseDeepLink(`helpovi:///${path}`), null, path);
  assert.deepEqual(parseDeepLink("helpovi://company/decisions"), {
    kind: "open",
    path: "/company/decisions",
  });
  assert.equal(linkPath("/settings"), "/settings");
  assert.equal(appPath("/device"), "/device", "the shell itself opens it in the browser");
});

test("helpovi:// links open paths of the web app or fill the address page", () => {
  const chat = `/bots/${BOT}`;
  assert.deepEqual(parseDeepLink(`helpovi:/${chat}`), { kind: "open", path: chat });
  assert.deepEqual(parseDeepLink(`helpovi://${chat}?text=Hi`), {
    kind: "open",
    path: `${chat}?text=Hi`,
  });
  assert.equal(parseDeepLink("helpovi://bots/ada"), null);
  assert.equal(parseDeepLink("helpovi:///bots/ada/memory"), null);
  assert.equal(appPath(`${chat}?with=ada`), null);
  assert.equal(appPath("/board?bot=ada"), null);
  assert.equal(appPath(`/board?bot=${BOT}`), `/board?bot=${BOT}`);
  assert.equal(appPath("/routines?bot=ada&routine=abc"), null);
  assert.equal(appPath(`/routines?bot=${BOT}&routine=abc`), `/routines?bot=${BOT}&routine=abc`);
  assert.equal(appPath("/company/memory/team/bot%3Aada"), null);
  assert.equal(appPath(`/company/memory/team/bot%3A${BOT}`), `/company/memory/team/bot%3A${BOT}`);
  assert.equal(appPath("/company/memory/team/person:u1"), "/company/memory/team/person:u1");
  assert.equal(appPath("/bots/new"), "/bots/new");
  assert.equal(appPath("/bots/from-link"), "/bots/from-link");
  assert.deepEqual(parseDeepLink("helpovi://login?invite=abc"), {
    kind: "open",
    path: "/login?invite=abc",
  });
  assert.deepEqual(parseDeepLink("helpovi://"), { kind: "open", path: "/" });
  assert.deepEqual(parseDeepLink("helpovi://connect?server=helpovi.example.com"), {
    kind: "connect",
    address: "helpovi.example.com",
  });
  assert.equal(parseDeepLink("helpovi://connect"), null);
  assert.equal(parseDeepLink("helpovi:////evil.example.com"), null);
  assert.equal(parseDeepLink(`${SERVER}${chat}`), null);
  assert.equal(appPath("/bots/../settings"), "/settings");
  assert.equal(appPath("/bots/..//other.invalid"), null);
  assert.equal(appPath("//evil.example.com"), null);
  assert.equal(appPath("/\\evil.example.com"), null);
  assert.equal(linkInArguments(["/opt/helpovi", "--flag", `helpovi:/${chat}`]), `helpovi:/${chat}`);
  assert.equal(botChatPath(BOT), chat);
  assert.throws(() => botChatPath("ada"));
});

test("a topic link selects one saved company by origin, including its port", () => {
  const first = { id: "first", server: "http://localhost:5731" };
  const second = { id: "second", server: "http://localhost:5732" };
  const companies = [first, second];
  const chat = `helpovi://bots/${BOT}`;
  const raw = `${chat}?server=http%3A%2F%2Flocalhost%3A5732&topic=topic%3A7&text=hello`;
  const link = parseDeepLink(raw);
  assert.ok(link?.kind === "open");
  assert.equal(link.path, `/bots/${BOT}?topic=topic%3A7&text=hello`);
  assert.equal(linkCompany(companies, link.server)?.id, "second");
  assert.equal(linkCompany([first], link.server), undefined, "removed company");
  assert.equal(linkCompany(companies), undefined, "no implicit choice between companies");
  assert.equal(linkCompany([first]), first);
  assert.equal(botChatPath(BOT, "topic:7"), `/bots/${BOT}?topic=topic%3A7`);
  assert.throws(() => botChatPath(BOT, "../other"));
  for (const search of [
    "topic=",
    "topic=one&topic=two",
    "topic=..%2Fother",
    "server=",
    "server=https://wrong.example/path",
    "server=https://a.test&server=https://b.test",
  ])
    assert.equal(parseDeepLink(`${chat}?${search}`), null, search);
});
