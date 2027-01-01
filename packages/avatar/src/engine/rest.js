// A face with `rest-after` stops drawing once nothing has happened to it for that many milliseconds,
// because every frame costs a phone's battery. From then on it only blinks and looks around briefly
// now and then. Work, a voice, a touch or a new moment of the Bot brings it back at once.
const GLANCE_EVERY_MS = 8000;
const GLANCE_MS = 1500;

/** Moments that move for as long as they last, so the person sees that something goes on. */
const LIVELY = new Set(["listening", "speaking", "thinking", "working"]);
const EFFECTS = [
  "_waitingFx",
  "_voiceFx",
  "_gestureFx",
  "_inspectFx",
  "_failureFx",
  "_waryFx",
  "_loveFx",
  "_randomFx",
  "_refuseShake",
  "_surpriseShake",
  "_eyeNod",
  "_eyeBob",
  "_blinkAnim",
  "_boredRoutine",
  "_activeActionState",
  "_expressed",
  "_passing",
];

const restAfter = (face) => Number(face.getAttribute("rest-after")) || 0;

/** Whether nothing has happened to the face for as long as its `rest-after` says. */
export function isQuiet(face, now = performance.now()) {
  const quiet = restAfter(face);
  face._stirredAt ??= now;
  return quiet > 0 && now >= face._stirredAt + quiet;
}

/** Whether the face is between movements, so that stopping here leaves none half done. */
function still(face, now) {
  if (LIVELY.has(face._moment) || face._runtimeVisualDirty) return false;
  if (face._pendingPointerEvent || face._pendingDragEvent) return false;
  if (EFFECTS.some((effect) => face[effect])) return false;
  // A typing cursor owns its action for as long as it shows, and has no moment to rest at.
  if (face._expressionLock || face._state === "input") return false;
  if (face._dragJelly?.active || face._dragJelly?.returning) return false;
  if (face._morphDuration && now - face._morphStart < face._morphDuration) return false;
  const moving = face._headMotion?.getAnimations?.() ?? [];
  return !moving.some(({ playState }) => playState === "running" || playState === "pending");
}

export function addRest(proto) {
  const canPause = proto._canPauseFrames;
  const resume = proto._resumeFrames;

  // Whatever starts the frames again has something to show, such as a new colour.
  proto._resumeFrames = function () {
    if (!this._raf) this._glanceUntil = performance.now() + GLANCE_MS;
    return resume.call(this);
  };

  proto._canPauseFrames = function (now) {
    if (canPause.call(this, now)) return true;
    if (!isQuiet(this, now) || now < (this._glanceUntil ?? 0) || !still(this, now)) return false;
    clearTimeout(this._glanceTimer);
    this._glanceTimer = setTimeout(() => {
      if (!this.isConnected || this._raf) return;
      this._nextWanderAt = performance.now();
      this._nextBlinkAt = this._nextWanderAt + 200;
      this._resumeFrames();
    }, GLANCE_EVERY_MS);
    return true;
  };

  for (const name of ["enter", "express", "_onPointerMove", "_onDragStart"]) {
    const base = proto[name];
    proto[name] = function (...args) {
      // The same moment again is no news.
      const news = name !== "enter" || args[0] !== this._moment;
      if (news) this._stirredAt = performance.now();
      const result = base.apply(this, args);
      if (news && restAfter(this)) this._resumeFrames();
      return result;
    };
  }
}
