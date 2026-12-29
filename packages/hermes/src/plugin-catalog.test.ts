import assert from "node:assert/strict";
import { test } from "node:test";

import { catalogPlugin, isPictureAddress, searchPlugins } from "./plugin-catalog";

const RAW = "https://raw.githubusercontent.com/acme/plugin/abc";

test("a catalog entry keeps only pictures from GitHub and says where it runs", () => {
  const plugin = catalogPlugin(
    {
      name: "notes",
      title: "",
      image: `${RAW}/a.png`,
      screenshots: [`${RAW}/b.png`, "https://example.com/c.png"],
      platforms: ["macos"],
      docs_url: "javascript:alert(1)",
      known_issues: ["Sign in first."],
      capabilities: { requires_env: ["NOTES_KEY", { name: "NOTES_URL" }] },
    },
    "linux",
  );
  assert.equal(plugin.title, "notes");
  assert.deepEqual(plugin.screenshots, [`${RAW}/b.png`]);
  assert.equal(plugin.runsHere, false);
  assert.equal(plugin.docsUrl, null);
  assert.deepEqual(plugin.needsKeys, ["NOTES_KEY", "NOTES_URL"]);
  assert.equal(catalogPlugin({ name: "notes", platforms: ["macos"] }, "darwin").runsHere, true);
});

test("a picture address that only looks like GitHub's is refused", () => {
  assert.equal(isPictureAddress(`${RAW}/a.png`), true);
  for (const address of [
    "http://raw.githubusercontent.com/a.png",
    "https://githubusercontent.com.example.com/a.png",
    "https://evilgithubusercontent.com/a.png",
    "https://github.com:8443/a.png",
    "https://127.0.0.1/a.png",
    "not an address",
  ])
    assert.equal(isPictureAddress(address), false, address);
});

test("a search needs every word and puts a match in the name first", () => {
  const plugins = [
    catalogPlugin({ name: "mail", description: "Reads mail and the google calendar" }),
    catalogPlugin({ name: "planner", capabilities: { provides_tools: ["google_calendar_add"] } }),
    catalogPlugin({ name: "google-calendar" }),
  ];
  const names = (query: string) => searchPlugins(plugins, query).map((plugin) => plugin.name);
  assert.deepEqual(names("Google Calendar"), ["google-calendar", "planner", "mail"]);
  assert.deepEqual(names("calendar tax"), []);
  assert.equal(names(" ").length, 3);
});
