import assert from "node:assert/strict";
import { test } from "node:test";

import { isLoopbackHost, outsideAddress } from "./server-address.ts";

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
