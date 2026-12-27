import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";

import { createTestDatabase } from "@novogent/db/testing";
import type { botModels } from "@novogent/hermes";

import type { ModelPick } from "../schemas/models";
import { cheaperModel, HelpersDesk } from "./helpers-setup";

const model = (
  id: string,
  input: number,
  over: Partial<botModels.ModelFigures> = {},
): botModels.ModelFigures => ({
  id,
  input,
  output: input * 5,
  tools: true,
  reasoning: true,
  context: 200_000,
  released: "2026-06-01",
  ...over,
});

test("helpers get the most capable model that is clearly cheaper, of the same maker", () => {
  const figures = [
    model("maker/large", 6),
    model("maker/middle", 3),
    model("maker/almost", 5),
    model("maker/small", 1),
    model("maker/old", 4, { released: "2024-01-01" }),
    model("maker/plain", 4, { reasoning: false }),
    model("maker/forgetful", 4, { context: 32_000 }),
    model("maker/free", 0),
    model("other/middle", 4),
  ];
  assert.deepEqual(cheaperModel("maker/large", figures), { known: true, model: "maker/middle" });
  assert.deepEqual(cheaperModel("maker/small", figures), { known: true, model: null });
  assert.deepEqual(cheaperModel("maker/new", figures), { known: false, model: null });
});

function setup(t: TestContext) {
  const store = createTestDatabase();
  t.after(() => store.close());
  const of = (id: string): ModelPick => ({ service: "maker", model: id });
  const state = {
    main: "main" as string | null,
    held: null as ModelPick | null,
    cheaper: of("middle") as ModelPick | null,
  };
  const desk = new HelpersDesk(store.db, {
    settingUp: async () => state.main,
    current: async () => state.held,
    cheaper: async () => state.cheaper,
    give: async (_botId, pick) => {
      state.held = pick;
    },
  });
  return { desk, state, of };
}

test("the helpers' model set at setup follows the services until somebody chooses one", async (t) => {
  const { desk, state, of } = setup(t);
  await desk.settle();
  assert.deepEqual(state.held, of("middle"));
  assert.equal(await desk.automatic("main", state.held), true);

  state.main = null;
  state.cheaper = of("small");
  await desk.settle();
  assert.deepEqual(state.held, of("small"), "the service offers another one now");

  await desk.choose("main", async () => {
    state.held = null;
    return { pick: null };
  });
  state.main = "main";
  await desk.settle();
  assert.equal(state.held, null, "the Bot's own model is a choice, too");
  assert.equal(await desk.automatic("main", state.held), false);
});

test("a model already set, one changed in Hermes and a company at work are left alone", async (t) => {
  const chosen = setup(t);
  chosen.state.held = chosen.of("theirs");
  await chosen.desk.settle();
  assert.deepEqual(chosen.state.held, chosen.of("theirs"));

  const changed = setup(t);
  await changed.desk.settle();
  changed.state.held = changed.of("theirs");
  await changed.desk.settle();
  await changed.desk.settle();
  assert.deepEqual(changed.state.held, changed.of("theirs"));

  const working = setup(t);
  working.state.main = null;
  await working.desk.settle();
  assert.equal(working.state.held, null);
});
