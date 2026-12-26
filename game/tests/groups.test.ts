import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { village } from "../src/map";
import { available, controlGroups } from "../src/groups";
test("control groups ignore enemies, dead units, duplicates and invalid ids", () => {
  const g = new Battle(village());
  g.squads[0].men.forEach((m) => (m.hp = 0));
  assert.deepEqual(available(g, [0, 1, 1, -1, 3, 912]), [1]);
});
test("passengers select their vehicle until disembarkation", () => {
  const g = new Battle(village(), 0, 1, Math.random, true);
  const ids = [1, 4];
  g.squads[1].carrier = 4;
  assert.deepEqual(available(g, ids), [4]);
  delete g.squads[1].carrier;
  assert.deepEqual(available(g, ids), ids);
});
test("saved control groups are copied and missing slots start empty", () => {
  const saved = [[1, 0]],
    groups = controlGroups(saved);
  groups[0].pop();
  assert.deepEqual(saved, [[1, 0]]);
  assert.deepEqual(groups, [[1], [], []]);
  assert.deepEqual(controlGroups(), [[], [], []]);
});
