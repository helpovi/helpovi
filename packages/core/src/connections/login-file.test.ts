import assert from "node:assert/strict";
import { test } from "node:test";

import { readLogins } from "./login-file.ts";

const saved = (site: string, identifier: string) => ({
  kind: "login" as const,
  source: "own",
  site,
  identifier,
});

test("logins are read by the names of the columns, and a password keeps its spaces", () => {
  const browser = readLogins(
    [
      ["name", "url", "username", "password", "note"],
      ["Shop", "https://shop.example/login?next=1", "ada@example.com", " a b ", "x"],
    ],
    [],
  );
  assert.deepEqual(browser?.logins, [
    {
      row: 2,
      item: {
        kind: "login",
        label: "Shop",
        site: "https://shop.example",
        identifierType: "email",
        identifier: "ada@example.com",
        password: " a b ",
      },
    },
  ]);
  const manager = readLogins(
    [
      ["name", "login_uri", "login_username", "login_password", "login_totp"],
      ["", "androidapp://com.shop,https://shop.example", "ada", "p", "KEY"],
    ],
    [],
  );
  const item = manager?.logins[0]?.item;
  assert.deepEqual(
    [item?.label, item?.site, item?.identifierType, item?.codeKey],
    ["shop.example", "https://shop.example", "username", "KEY"],
  );
});

test("a row that cannot be saved is named with why, and never by what it signs in with", () => {
  const read = readLogins(
    [
      ["title", "url", "username", "password"],
      ["Old", "http://old.example", "ada", "p"],
      ["Empty", "https://empty.example", "ada", ""],
      ["Key only", "https://key.example", "", "p"],
      ["", ""],
      ["Shifted", "https://a.example", "ada", "p", "more"],
      ["Known", "https://known.example/x", "Ada", "p"],
      ["One", "https://one.example", "ada", "p"],
      ["One again", "https://one.example/y", "ada", "q"],
      ["Long", "https://long.example", "ada", "p".repeat(1025)],
    ],
    [saved("https://known.example", "ada")],
  );
  assert.deepEqual(
    read?.logins.map(({ row }) => row),
    [8],
  );
  assert.deepEqual(
    read?.leftOut.map(({ row, label, reason }) => [row, label, reason]),
    [
      [2, "Old", "site"],
      [3, "Empty", "password"],
      [4, "Key only", "identifier"],
      [6, "", "cells"],
      [7, "Known", "saved"],
      [9, "One again", "repeat"],
      [10, "Long", "long"],
    ],
  );
  assert.equal(
    readLogins(
      [
        ["first", "last"],
        ["Ada", "B"],
      ],
      [],
    ),
    null,
  );
});
