import test from "node:test";
import assert from "node:assert/strict";
import { configureFog, explored, reveal } from "../src/fog";
import { bindWorld, worlds } from "../src/worlds";
import { recruit } from "../src/units";
import type { Block } from "../src/map";

for (const id of ["farmland", "railway"] as const) {
  test(`${id} cached visibility preserves high cell indices and responds to destruction`, () => {
    const world = worlds[id];
    configureFog(world);
    const blocks = bindWorld<Block[]>(
      [{ x: 0, z: 92, w: 14, d: 6, hp: 300, kind: "house" }],
      id,
    );
    const squad = recruit(0, 0, 84, 0);
    explored.fill(0);
    reveal([squad], blocks);
    const first = explored.slice();
    assert(first.some((value, index) => index > 65535 && value === 255));
    reveal([squad], blocks);
    assert.equal(explored.findIndex((value, i) => value !== first[i]), -1);
    blocks[0].hp = 0;
    reveal([squad], blocks);
    const unobstructed = explored.slice();
    assert(unobstructed.some((value, i) => value === 255 && first[i] !== 255));
    reveal([structuredClone(squad)], blocks);
    assert.equal(explored.findIndex((value, i) => value !== unobstructed[i]), -1);
  });
}
