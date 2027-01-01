import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { test } from "node:test";

import { answerAt, tunnelWatch, type Answer } from "./reach";

// The watch that brings a tunnel back after the network was away.

function watch(answers: Answer[]) {
  const restarts: number[] = [];
  let looks = 0;
  const look = tunnelWatch({
    address: () => "https://north.example.com",
    answer: async () => answers[looks++] ?? "open",
    restart: async () => {
      restarts.push(looks);
    },
    log: () => undefined,
  });
  return { look, restarts };
}

test("a tunnel that stays disconnected is restarted, less often while that does not help", async () => {
  const { look, restarts } = watch([
    ...Array<Answer>(4).fill("disconnected"),
    "open",
    ...Array<Answer>(2).fill("disconnected"),
  ]);
  const waits: number[] = [];
  for (let each = 0; each < 7; each++) waits.push(await look());
  assert.deepEqual(restarts, [2, 4, 7]);
  assert.deepEqual(waits, [5_000, 60_000, 5_000, 120_000, 30_000, 5_000, 60_000]);
});

test("nothing restarts without internet, nor for one that is just connecting", async () => {
  const { look, restarts } = watch(["silent", "silent", "disconnected", "open", "disconnected"]);
  for (let each = 0; each < 5; each++) await look();
  assert.deepEqual(restarts, []);
});

test("an address tells a missing tunnel from a server that is down and from no answer", async () => {
  let status = 530;
  const edge = createServer((_request, response) => {
    response.writeHead(status, { "content-type": "application/json" });
    response.end(JSON.stringify({ ok: status === 200 }));
  });
  edge.listen(0, "127.0.0.1");
  await once(edge, "listening");
  const address = `http://127.0.0.1:${(edge.address() as AddressInfo).port}`;
  assert.equal(await answerAt(address), "disconnected");
  status = 502;
  assert.equal(await answerAt(address), "silent");
  status = 200;
  assert.equal(await answerAt(address), "open");
  edge.closeAllConnections();
  edge.close();
  await once(edge, "close");
  assert.equal(await answerAt(address), "silent");
});
