import assert from "node:assert/strict";
import { test } from "node:test";

// @ts-expect-error the engine is JavaScript
import { addRest } from "./engine/rest.js";

/** A face's frame loop on a clock of its own, with the real rules for when it may stop. */
function faceOn(t: { mock: typeof test.mock }) {
  let now = 0;
  t.mock.method(performance, "now", () => now);
  t.mock.timers.enable({ apis: ["setTimeout"] });
  class Face {
    isConnected = true;
    _raf = 0;
    _moment = "";
    _waitingFx: object | null = null;
    getAttribute = (name: string) => (name === "rest-after" ? "10000" : null);
    _canPauseFrames(_now: number) {
      return false;
    }
    _resumeFrames() {
      this._raf = 1;
    }
    enter(moment: string) {
      this._moment = moment;
    }
    express() {}
    _onPointerMove() {}
    _onDragStart() {}
  }
  addRest(Face.prototype);
  const face = new Face();
  /** Lets time pass and answers how many frames the face drew in it. */
  const pass = (ms: number) => {
    let frames = 0;
    for (const end = now + ms; now < end; now += 50, t.mock.timers.tick(50)) {
      if (!face._raf) continue;
      frames += 1;
      if (face._canPauseFrames(now)) face._raf = 0;
    }
    return frames;
  };
  return { face, pass };
}

test("a calm face stops drawing, glances now and then, and comes back with news", (t) => {
  const { face, pass } = faceOn(t);
  face.enter("idle");
  assert.equal(pass(10_000), 200);
  const resting = pass(60_000);
  assert.ok(resting > 100 && resting < 250, `${resting} of 1200 frames`);
  face.enter("waiting");
  assert.equal(pass(10_000), 200);
});

test("a working face and one in the middle of a movement go on", (t) => {
  const { face, pass } = faceOn(t);
  face.enter("working");
  assert.equal(pass(60_000), 1200);
  face.enter("idle");
  face._waitingFx = {};
  assert.equal(pass(60_000), 1200);
});
