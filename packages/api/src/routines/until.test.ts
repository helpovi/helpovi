import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";

import { createTestDatabase } from "@helpovi/db/testing";
import { HermesHub } from "@helpovi/hermes";
import { call } from "@orpc/server";

import { testPerson } from "../access/access.fixtures";
import { botIdOf } from "../company/identity";
import { bindTestProfiles } from "../company/identity.fixtures";
import { startNotifications } from "../push/notifier";
import { routinesRouter } from "../routers/routines";
import { addDays, dayEnd, dayKey } from "../schemas/time-zone";
import { endRoutines } from "./until";

const ZONE = "Europe/Istanbul";
const HOUR = 3_600_000;

async function company(t: TestContext) {
  const store = createTestDatabase();
  const root = await mkdtemp(join(tmpdir(), "helpovi-until-"));
  const hub = new HermesHub({ install: { home: root, agentDir: "unused", bin: "unused" } });
  const notifier = startNotifications({
    db: store.db,
    hermes: () => Promise.reject(new Error("The watcher is a stand-in here")),
    compose: () => null,
    subject: "https://helpovi.test",
    watch: async () => ({ stop() {} }),
  });
  t.after(async () => {
    notifier.stop();
    await hub.close();
    store.close();
    await rm(root, { recursive: true, force: true });
  });
  let job: Record<string, unknown> | null = null;
  hub.api.request = async (method, path, input) => {
    const answer = () => {
      if (path === "/api/profiles") return { profiles: [{ name: "ada", path: join(root, "ada") }] };
      if (path === "/api/status") return { version: "1.0.7", gateway_running: true };
      if (method === "POST" && path === "/api/cron/jobs") {
        job = { ...(input.body as object), id: "job1", profile: "ada", schedule: null };
        return job;
      }
      if (job && path === "/api/cron/jobs/job1/pause") {
        job = { ...job, enabled: false, state: "paused" };
        return job;
      }
      if (job && path === "/api/cron/jobs/job1/resume") {
        job = { ...job, enabled: true, state: "scheduled" };
        return job;
      }
      if (path === "/api/cron/jobs") return job ? [job] : [];
      if (path === "/api/cron/jobs/job1") return job;
      throw new Error(`Unexpected request: ${method} ${path}`);
    };
    return input.schema.parse(answer());
  };
  await bindTestProfiles(store.db, hub, ["default", "ada"]);
  const ada = botIdOf(hub, "ada");
  const context = {
    session: await testPerson(store.db, "owner", { owner: true, on: [ada] }),
    db: store.db,
    trustedOrigins: [],
    hermes: async () => hub,
  };
  const make = (until: string) =>
    call(
      routinesRouter.create,
      {
        botId: ada,
        name: "Fair",
        when: { kind: "every", minutes: 60 },
        timezone: ZONE,
        from: { kind: "own", instruction: "Read what is new about the fair." },
        until,
      },
      { context },
    );
  const get = async () =>
    (await call(routinesRouter.list, { botId: ada }, { context })).routines[0];
  const nextRunAt = (at: number) => {
    job = {
      ...job,
      enabled: true,
      state: "scheduled",
      timezone: ZONE,
      next_run_at: new Date(at).toISOString(),
    };
  };
  const turnOn = () =>
    call(routinesRouter.setOn, { botId: ada, routineId: "job1", on: true }, { context });
  return { context, make, get, nextRunAt, turnOn };
}

const quiet = (line: string) => assert.fail(line);

test("a routine is turned off once no run is left by its last day, and goes on when turned on again", async (t) => {
  const { context, make, get, nextRunAt, turnOn } = await company(t);
  const today = dayKey(Date.now(), ZONE);
  const until = addDays(today, 2);
  const end = dayEnd(until, ZONE);
  assert.equal((await make(until)).until, until);

  nextRunAt(end - HOUR);
  await endRoutines(context, quiet);
  assert.equal((await get())?.status, "on", "a run is left on its last day");

  nextRunAt(end);
  await endRoutines(context, quiet);
  const ended = await get();
  assert.deepEqual([ended?.status, ended?.until], ["paused", until]);

  const again = await turnOn();
  assert.deepEqual([again.status, again.until], ["on", undefined]);
});

test("a last day that has passed is refused", async (t) => {
  const { make, get } = await company(t);
  await assert.rejects(make(addDays(dayKey(Date.now(), ZONE), -1)), { code: "ROUTINE_REFUSED" });
  assert.equal(await get(), undefined);
});
