import { focus, yaw, zoom } from "./view";
import { createVoice } from "./audioVoice";
import type { Shot } from "./combat";
import type { Squad, Man } from "./units";
import type { Point } from "./map";
let ctx: AudioContext, mix: GainNode;
const clips: Record<string, AudioBuffer> = {};
const played = new WeakSet<Shot>();
const moving = new WeakMap<Man, number>();
const loading = new WeakMap<Man, number>();
const loops = new Map<number, ReturnType<typeof voice>>();
const oneShots = new Set<ReturnType<typeof createVoice>>();
let ambient = 0,
  clock = -1;
export function prepareAudio() {
  if (!ctx) {
    let candidate: AudioContext | undefined;
    try {
      candidate = new AudioContext();
      const output = candidate.createGain();
      output.gain.value = 0;
      output.connect(candidate.destination);
      ctx = candidate;
      mix = output;
      void ctx.suspend().catch(console.warn);
    } catch (error) {
      void candidate?.close().catch(console.warn);
      console.warn(error);
      return false;
    }
    for (let name of [
      "rifle",
      "impact",
      "cannon",
      "motor",
      "reload",
      "stride",
      "crash",
      "breeze",
      "distant",
    ]) {
      fetch("./" + name + ".wav")
        .then((r) => r.arrayBuffer())
        .then((data) => ctx.decodeAudioData(data))
        .then((b) => (clips[name] = b))
        .catch(console.warn);
    }
  }
  return true;
}
export function enable() {
  if (prepareAudio()) void ctx.resume().catch(console.warn);
}
export function suspendAudio() {
  if (!ctx) return;
  mix.gain.cancelScheduledValues(ctx.currentTime);
  mix.gain.value = 0;
  for (const v of oneShots) v.dispose();
  for (const v of loops.values()) v.dispose();
  loops.clear();
  // Queue even if resume() is still pending: the last user action must win.
  void ctx.suspend().catch(console.warn);
}
function voice(buffer: AudioBuffer, loop: boolean) {
  const v = createVoice(ctx, buffer, mix, loop, () => oneShots.delete(v));
  if (!loop) oneShots.add(v);
  return v;
}
function place(v: ReturnType<typeof voice>, p: Point, level: number) {
  const x = p.x - focus.x,
    z = p.z - focus.z;
  const volume = level / (1 + Math.hypot(x, z, zoom * 0.25) * 0.075);
  v.gain.gain.setTargetAtTime(volume, ctx.currentTime, 0.012);
  v.pan.pan.value = Math.max(
    -1,
    Math.min(
      1,
      (x * Math.cos(yaw) - z * Math.sin(yaw)) / Math.max(8, zoom * 0.43),
    ),
  );
}
function play(name: string, p: Point, level: number, cap = 10) {
  if (!clips[name] || oneShots.size >= cap) return;
  const v = voice(clips[name], false);
  place(v, p, level);
}
export function sound(
  shots: Shot[],
  squads: Squad[],
  time: number,
  mute: boolean,
) {
  if (!ctx) return;
  mix.gain.setTargetAtTime(mute ? 0 : 1, ctx.currentTime, 0.016);
  if (time < clock) ambient = 0;
  clock = time;
  const keep = new Set<number>();
  if (!mute) {
    if (clips.breeze) {
      if (!loops.has(-1)) loops.set(-1, voice(clips.breeze, true));
      loops.get(-1)!.gain.gain.setTargetAtTime(0.33, ctx.currentTime, 0.4);
      keep.add(-1);
    }
    if (time >= ambient && clips.distant) {
      play("distant", { x: -20, z: 0 }, 0.5, 5);
      ambient = time + 18 + 6 * Math.sin(time);
    }
    for (const f of shots)
      if (!played.has(f)) {
        played.add(f);
        if (f.age > 0.2) continue;
        const key =
          f.kind === "rocket"
            ? "cannon"
            : f.kind === "bounce"
              ? "impact"
              : (f.kind ?? "rifle");
        play(key, f.from, f.kind ? 0.66 : 0.32, f.kind ? 10 : 7);
        if (f.breakage) play("crash", f.from, 0.75);
      }
    for (const s of squads) {
      if (s.vehicle && s.men[0].hp > 0 && clips.motor) {
        const m = s.men[0];
        if (!loops.has(s.id)) loops.set(s.id, voice(clips.motor, true));
        const v = loops.get(s.id)!;
        keep.add(s.id);
        v.source.playbackRate.value = 0.79 + m.walk * 0.08;
        place(v, m, 0.08 + m.walk * 0.025);
      } else if (!s.vehicle)
        for (const m of s.men)
          if (m.hp > 0) {
            const stride = Math.floor(m.phase / Math.PI);
            if (m.walk > 0.15 && moving.has(m) && moving.get(m) !== stride)
              play("stride", m, 0.095, 3);
            moving.set(m, stride);
            if (m.reload > 0 && m.reload > (loading.get(m) ?? 0))
              play("reload", m, 0.35, 6);
            loading.set(m, m.reload);
          }
    }
  }
  for (const [key, v] of loops)
    if (!keep.has(key)) {
      v.dispose();
      loops.delete(key);
    }
}
