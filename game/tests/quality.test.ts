import test from "node:test";
import assert from "node:assert/strict";
import { Adaptive, pixelRatio } from "../src/quality";
import { Battle } from "../src/combat";
import { village, pt, inside, height } from "../src/map";
import { alive } from "../src/units";
import { blast } from "../src/destruction";
import { explored, reveal } from "../src/fog";

test("Adaptive quality ignores isolated stalls and takes four fast windows to upgrade", () => {
  const a = new Adaptive();
  for (let i = 0; i < 139; i++) a.sample(i === 1 ? 366 : 16);
  assert.equal(a.level, 1);
  a.reset();
  for (let i = 0; i < 44; i++) a.sample(50);
  assert.equal(a.level, 0);
  for (let i = 0; i < 551; i++) a.sample(16);
  assert.equal(a.level, 0);
  assert.ok(a.sample(16));
  assert.equal(a.level, 1);
  for (let i = 0; i < 2000; i++) a.sample(16);
  assert.equal(a.level, 3);
  for (let i = 0; i < 100; i++) a.sample(501);
  assert.equal(a.level, 3);
});
test("Pixel limit holds across DPR and rotation", () => {
  for (const level of [0, 1, 2, 3]) {
    const r = pixelRatio(level, 2560, 1440, 3);
    assert.equal(r, pixelRatio(level, 1440, 2560, 3));
    assert.ok(
      Math.floor(r * 2560) * Math.floor(r * 1440) <=
        [380000, 850000, 1600000, 2600000][level],
    );
  }
});
test("Fast visibility equals exhaustive ray mask before and after destruction", () => {
  const g = new Battle(village());
  const expected = new Uint8Array(96 * 96);
  explored.fill(0);
  for (const pass of [0, 1]) {
    if (pass) for (const block of g.blocks) block.hp = 0;
    const own = g.side(0);
    reveal(own, g.blocks);
    for (let i = 0; i < expected.length; i++)
      expected[i] = expected[i] > 50 ? 108 : 48;
    for (const m of own.flatMap(alive))
      for (let r = 0; r < 192; r++) {
        const angle = (r * Math.PI) / 96;
        for (let j = 0; j < 30; j++) {
          const x = Math.round(m.x + j * Math.sin(angle)),
            z = Math.round(m.z + j * Math.cos(angle));
          if (x < -48 || x >= 48 || z < -48 || z >= 48) break;
          expected[x + 48 + 96 * (z + 48)] = 255;
          if (
            height(x, z) > height(m.x, m.z) + 1.55 ||
            g.blocks.some(
              (b) =>
                b.hp > 0 &&
                b.kind !== "wall" &&
                b.kind !== "fence" &&
                inside(pt(x, z), b),
            )
          )
            break;
        }
      }
    assert.deepEqual(explored, expected);
  }
});
test("36000 quiet steps and 1024 blasts keep terrain state bounded", () => {
  const g = new Battle(village());
  g.next = Infinity;
  for (let i = 0; i < 36000; i++) g.step();
  assert.ok(Math.abs(g.time - 1800) < 0.001);
  for (let x = -32; x < 32; x += 2)
    for (let z = -32; z < 32; z += 2) blast(g, pt(x, z));
  assert.equal(g.craters.length, 96);
  assert.ok(g.blocks.every((b) => b.hp >= 0));
  assert.ok(g.revision > 0);
});
import { free, water } from "../src/map";
test("Indexed movement keeps exhaustive footprint collisions at cell boundaries and in ruins", () => {
  const blocks = village();
  for (const radius of [0.22, 1.65, 2, 3]) {
    for (let x = -35; x <= 35; x += 0.5)
      for (let z = -35; z <= 35; z += 0.5) {
        const p = pt(x, z);
        assert.equal(
          free(p, blocks, radius),
          !water(x, z, radius) &&
            !blocks.some((o) => o.hp > 0 && inside(p, o, radius)),
        );
      }
    blocks[4].hp = 0;
  }
});
