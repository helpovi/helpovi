import assert from "node:assert/strict";
import { test } from "node:test";

import { addressForAssistants, isLoopbackHost, outsideAddress } from "./server-address.ts";

test("an assistant gets the address the internet reaches, else the one of this page", () => {
  const [here, near] = ["http://192.168.1.4:5731", "http://192.168.1.4:5731/mcp"];
  assert.deepEqual(addressForAssistants(here, [near, "https://a.example/mcp"]), {
    address: "https://a.example/mcp",
    outside: true,
  });
  assert.deepEqual(addressForAssistants(here, ["http://localhost:5731/mcp", near]), {
    address: near,
    outside: false,
  });
});

test("people outside get the https address, the page's own first, and none of this computer's", () => {
  const addresses = ["http://localhost:5731/mcp", "https://a.example/mcp", "https://b.example/mcp"];
  assert.equal(outsideAddress("https://b.example", addresses), "https://b.example/mcp");
  assert.equal(outsideAddress("http://localhost:5731", addresses), "https://a.example/mcp");
  assert.equal(outsideAddress("http://localhost:5731", addresses.slice(0, 1)), null);
  assert.deepEqual(
    ["agency.localhost", "127.0.0.1", "192.168.1.5", "a.example"].map(isLoopbackHost),
    [true, true, false, false],
  );
});
