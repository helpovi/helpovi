import assert from "node:assert/strict";
import { test } from "node:test";

import { HermesApiError, type HermesApiRequest } from "./api";
import { usesTools } from "./memory-model";

const route = { service: "custom:shelf", model: "small" };
const usage = {
  input_tokens: 1,
  output_tokens: 1,
  cache_read_tokens: 0,
  reasoning_tokens: 0,
  cost_usd: null,
};
const call = { id: "c", type: "function", function: { name: "ready", arguments: "{}" } };

/** A model that answers a call with a tool as `withTool` says and one without as `plain` does. */
function answering(withTool: object | number, plain: object | number = { content: "Hello" }) {
  const asked: boolean[] = [];
  return {
    asked,
    async request<T>(_method: string, _path: string, request: HermesApiRequest<T>): Promise<T> {
      const tools = "tools" in (request.body as { request: object }).request;
      asked.push(tools);
      const said = tools ? withTool : plain;
      if (typeof said === "number") throw new HermesApiError("refused", said);
      return request.schema.parse({
        completion: {
          id: "x",
          model: "small",
          created: 1,
          choices: [{ index: 0, message: { role: "assistant", ...said } }],
        },
        usage,
      });
    },
  };
}

test("a model uses tools when it calls the one it is offered, and not when it only talks", async () => {
  assert.equal(await usesTools(answering({ content: null, tool_calls: [call] }), route), true);
  assert.equal(await usesTools(answering({ content: "I am ready" }), route), false);
  assert.equal(await usesTools(answering({ content: "" }), route), null, "it said nothing");
});

test("a refusal counts against the model only when it answers the same words without a tool", async () => {
  const overTool = answering(400);
  assert.equal(await usesTools(overTool, route), false);
  assert.deepEqual(overTool.asked, [true, false]);
  assert.equal(await usesTools(answering(400, 400), route), null);
  const busy = answering(503);
  assert.equal(await usesTools(busy, route), null);
  assert.deepEqual(busy.asked, [true], "a busy service is not asked again");
});
