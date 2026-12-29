import test from "node:test";
import assert from "node:assert/strict";
import {
  configureFog,
  explored,
  refreshFog,
  restoreFog,
  reveal,
} from "../src/fog";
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
    assert.equal(
      explored.findIndex((value, i) => value !== first[i]),
      -1,
    );
    blocks[0].hp = 0;
    reveal([squad], blocks);
    const unobstructed = explored.slice();
    assert(unobstructed.some((value, i) => value === 255 && first[i] !== 255));
    reveal([structuredClone(squad)], blocks);
    assert.equal(
      explored.findIndex((value, i) => value !== unobstructed[i]),
      -1,
    );
  });
}

test("battle revision and map identity refresh sight after a blast and reload", async () => {
  const { Battle } = await import("../src/combat");
  const { blast } = await import("../src/destruction");
  const { snapshot, restore } = await import("../src/save");
  const blocks = bindWorld<Block[]>(
    [{ x: 0, z: 92, w: 14, d: 6, hp: 100, kind: "house" }],
    "railway",
  );
  const g = new Battle(blocks);
  const squad = recruit(0, 0, 84, 0);
  const fog = () => {
    explored.fill(0);
    reveal([squad], g.blocks, g.revision);
    return explored.slice();
  };
  configureFog(worlds.railway);
  let reads = 0;
  const hp = blocks[0].hp;
  Object.defineProperty(blocks[0], "hp", {
    configurable: true,
    enumerable: true,
    get() {
      reads++;
      return hp;
    },
  });
  const hidden = fog();
  assert(reads > 0);
  reads = 0;
  assert.equal(
    fog().findIndex((value, i) => value !== hidden[i]),
    -1,
  );
  assert.equal(reads, 0, "reuse the mask without reading obstacles");
  Object.defineProperty(blocks[0], "hp", { value: hp, writable: true });
  const saved = snapshot(g, {
    x: 0,
    z: 84,
    yaw: 0,
    zoom: 46,
    selected: [],
    fog: hidden,
  });
  blast(g, { x: 0, z: 92 }, 300);
  assert(g.revision > saved.state.revision);
  const open = fog();
  assert(open.some((value, i) => value === 255 && hidden[i] !== 255));
  // Different matches can have the same revision with different damage.
  saved.state.revision = g.revision;
  const loaded = restore(saved);
  explored.fill(0);
  reveal([squad], loaded.blocks, loaded.revision);
  assert.equal(
    explored.findIndex((value, i) => value !== hidden[i]),
    -1,
  );
});

test("display fog skips stationary frames and refreshes for movement, losses and reload", () => {
  configureFog(worlds.railway);
  const blocks = bindWorld<Block[]>([], "railway");
  const squad = recruit(0, 0, 84, 0);
  restoreFog();
  assert.equal(refreshFog([squad], blocks, 0), true);
  const saved = explored.slice();
  assert.equal(refreshFog([squad], blocks, 0), false);
  squad.men[0].x += 4;
  assert.equal(refreshFog([squad], blocks, 0), true);
  assert.equal(refreshFog([squad], blocks, 0), false);
  squad.men[0].hp = 0;
  assert.equal(refreshFog([squad], blocks, 0), true);
  restoreFog(saved);
  assert.equal(refreshFog([squad], blocks, 0), true);
  const actual = explored.slice();
  restoreFog(saved);
  reveal([squad], blocks);
  assert.equal(
    explored.findIndex((value, i) => value !== actual[i]),
    -1,
  );
});
