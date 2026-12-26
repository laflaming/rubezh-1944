import { test } from "node:test";
import assert from "node:assert/strict";
import { trailSampler, type Mark } from "../src/trails";
import { tank } from "../src/armor";
import type { Chassis } from "../src/weapons";
function route(kind: Chassis = "armor") {
  const sampler = trailSampler(),
    s = tank(1, 1, 0, 10, kind),
    m = s.men[0],
    marks: Mark[] = [];
  let clock = 0;
  function step(z: number, angle = 0, visible = true, dt = 0.1) {
    m.z = z;
    m.angle = angle;
    clock += dt;
    sampler.update(visible ? [s] : [], clock, (p) => marks.push(p));
  }
  return { step, marks, m, sampler };
}
test("Travel is sampled by distance, independently of frame subdivision", () => {
  const slow = route(),
    fast = route();
  for (let i = 0; i <= 4; i++) slow.step(10 + i * 0.91);
  for (let i = 0; i <= 52; i++) fast.step(10 + i * 0.07);
  assert.equal(slow.marks.length, 22);
  assert.equal(fast.marks.length, 22);
  for (const r of [slow, fast]) r.marks.sort((a, b) => a.x - b.x || a.z - b.z);
  slow.marks.forEach((m, i) =>
    assert.ok(Math.hypot(m.x - fast.marks[i].x, m.z - fast.marks[i].z) < 1e-8),
  );
});
test("Hidden contacts, stalls, resets and wrecks do not draw connecting lines", () => {
  const { step, marks, m, sampler } = route();
  step(10);
  step(11, 0, false);
  step(12);
  step(14, 0, true, 0.8);
  sampler.reset();
  step(15);
  step(25);
  m.hp = 0;
  step(26);
  assert.equal(marks.length, 0);
});
test("Turning on the spot makes two arcs, reversing follows the opposite direction", () => {
  const { step, marks } = route();
  for (let i = 0; i <= 15; i++) step(10, i * 0.1);
  assert.equal(marks.length, 10);
  for (const p of marks)
    assert.ok(Math.abs(Math.hypot(p.x, p.z - 10) - 1.19) < 0.003);
  const back = route();
  back.step(12);
  back.step(11);
  assert.ok(
    back.marks.length > 0 &&
      back.marks.every((p) => Math.abs(p.angle) === Math.PI),
  );
});
test("Bridge and water leave a clean gap, while dry banks hold ruts", () => {
  for (const x of [0, 10, 23]) {
    const { step, marks, m } = route();
    m.x = x;
    for (let z = -7; z <= 7; z++) step(z);
    assert.ok(marks.some((p) => p.z < -4) && marks.some((p) => p.z > 4));
    assert.ok(marks.every((p) => Math.abs(p.z) > (x ? 3.15 : 3.85)));
  }
});
test("Tyres are narrower and closer than heavy tracks", () => {
  const car = route("scout"),
    heavy = route("heavy");
  for (const r of [car, heavy]) {
    r.step(10);
    r.step(11);
  }
  const a = car.marks[0],
    b = heavy.marks[0];
  assert.ok(
    a.tire && !b.tire && a.width < b.width && Math.abs(a.x) < Math.abs(b.x),
  );
});
