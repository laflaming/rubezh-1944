import test from "node:test";
import assert from "node:assert/strict";
import { full } from "./full";
import { restore } from "../src/save";
import { alive } from "../src/units";
import { dist } from "../src/map";
import { explored, reveal } from "../src/fog";
import { tank } from "../src/armor";

test("Full armies occupy separate positions and replay the same firefight", () => {
  const a = restore(full()),
    b = restore(full());
  const men = a.squads.flatMap(alive);
  assert.equal(men.length, 60);
  for (const m of men)
    for (const n of men) if (m !== n) assert.ok(dist(m, n) > 0.64);
  for (let i = 0; i < 96; i++) {
    a.step();
    b.step();
  }
  assert.ok(a.squads.flatMap(alive).length < 60);
  assert.deepEqual(a.squads, b.squads);
});
test("Warm sight masks match fresh eyes after movement, death, boarding, range and port changes", () => {
  const g = restore(full());
  const troops = g.side(0);
  const car = tank(0, 12, 0, 5, "scout");
  troops.push(car);
  const m = troops[0].men[0];
  const check = () => {
    const before = explored.slice();
    reveal(troops, g.blocks);
    const warm = explored.slice();
    explored.set(before);
    reveal(structuredClone(troops), g.blocks);
    assert.deepEqual(warm, explored);
  };
  check();
  check();
  m.x += 0.1;
  check();
  m.port = { index: 0, sign: 1, floor: 0 };
  check();
  m.port.sign = -1;
  check();
  m.hp = 0;
  check();
  troops[2].carrier = 12;
  check();
  car.vehicle!.kind = "armor";
  check();
  g.blocks.forEach((b) => (b.hp = 0));
  check();
  check();
});
