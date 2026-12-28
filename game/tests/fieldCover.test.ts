import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createMap, fieldWorks, layoutKey } from "../src/maps";
import { village, pt, path, free, clear, dist, type Block } from "../src/map";
import { worlds, bindWorld } from "../src/worlds";
import { tank, drive } from "../src/armor";
import { recruit, order, march, alive } from "../src/units";
import { hullRadius } from "../src/weapons";
import { Battle, cover } from "../src/combat";
import { occupy } from "../src/garrison";
import { blast } from "../src/destruction";
import { snapshot, restore } from "../src/save";
const golden = JSON.parse(
  readFileSync(new URL("./fixtures/worlds043.json", import.meta.url), "utf8"),
) as { layouts: Record<"valley" | "forest", Block[]> };
for (const id of ["valley", "forest"] as const) {
  test(
    id + " adds paired courtyards and preserves the existing village houses",
    () => {
      const b = createMap(id),
        works = fieldWorks(id);
      assert.equal(works.filter((x) => x.kind === "house").length, 6);
      assert.equal(works.filter((x) => x.kind === "wall").length, 12);
      for (const o of works) {
        assert(
          b.some(
            (x) =>
              x.x === o.x &&
              x.z === o.z &&
              x.kind === o.kind &&
              x.w === o.w &&
              x.d === o.d,
          ),
        );
        assert(
          works.some(
            (x) =>
              x.x === -o.x &&
              x.z === -o.z &&
              x.kind === o.kind &&
              x.w === o.w &&
              x.d === o.d,
          ),
        );
      }
      for (const h of golden.layouts[id].filter((x) => x.kind === "house"))
        assert(
          b.some(
            (x) =>
              x.kind === "house" &&
              x.x === h.x &&
              x.z === h.z &&
              x.w === h.w &&
              x.d === h.d,
          ),
        );
      assert.equal(
        b.filter((x) => x.kind === "house").length,
        golden.layouts[id].filter((x) => x.kind === "house").length + 6,
      );
    },
  );
  test(id + " keeps every main approach open to an actual heavy tank", () => {
    const b = createMap(id);
    for (const x of worlds[id].crossings) {
      const s = tank(0, 0, x, 20, "heavy", 2);
      s.men[0].angle = Math.PI;
      order(s, pt(x, -20), b);
      assert.deepEqual(s.men[0].route.at(-1), pt(x, -20));
      for (let i = 0; i < 420; i++) drive(s, b, [s], 0.05);
      assert(dist(s.men[0], pt(x, -20)) < 0.25);
      assert(free(s.men[0], b, hullRadius("heavy")));
    }
  });
  test(id + " lets rifle squads reach protection behind the new walls", () => {
    const b = createMap(id);
    for (const x of worlds[id].crossings)
      for (const sign of [-1, 1]) {
        const p = pt(x + sign * 5, sign * 7),
          enemy = pt(p.x, -sign * 8),
          s = recruit(sign === 1 ? 0 : 1, x, sign * 15, 0);
        assert(free(p, b));
        assert(cover(p, enemy, b) > 0.4);
        order(s, p, b);
        for (let i = 0; i < 300; i++) march([s], b, 0.05);
        assert(alive(s).every((m) => free(m, b)));
        assert(alive(s).filter((m) => cover(m, enemy, b) > 0.3).length >= 3);
      }
  });
  test(id + " has usable doors in every new house", () => {
    for (const h of fieldWorks(id).filter((b) => b.kind === "house")) {
      const g = new Battle(
        createMap(id),
        0,
        1,
        Math.random,
        true,
        true,
        false,
        [2, 1],
      );
      g.next = Infinity;
      const s = g.squads[0];
      for (const u of g.squads.filter((u) => u.team === 0 && u !== s))
        for (const m of u.men) m.hp = 0;
      const sign = Math.sign(h.z),
        lane = h.x - sign * 10;
      const shift = pt(lane - s.men[0].x, sign * 15 - s.men[0].z);
      for (const m of s.men) {
        m.x += shift.x;
        m.z += shift.z;
      }
      assert(
        s.men.every((m) => free(m, g.blocks)),
        "Approach starts on a clear main road",
      );
      const actual = g.blocks.find(
        (b) => b.kind === "house" && b.x === h.x && b.z === h.z,
      )!;
      assert.equal(occupy(g, s, actual), "");
      for (let i = 0; i < 400 && !s.inside; i++) g.step();
      assert(s.inside);
    }
  });
  test(
    id + " destruction opens the house footprint and its firing line",
    () => {
      const g = new Battle(createMap(id));
      for (const h of fieldWorks(id).filter((x) => x.kind === "house")) {
        assert(!free(h, g.blocks, 1.64));
        assert(!clear(pt(h.x, h.z - 5), pt(h.x, h.z + 5), g.blocks));
        blast(g, h, 400);
        assert(free(h, g.blocks, 1.64));
        assert(clear(pt(h.x, h.z - 5), pt(h.x, h.z + 5), g.blocks));
      }
    },
  );
  test(
    id + " restores the actual 0.20.43 layout without inserting new structures",
    () => {
      const b = bindWorld(structuredClone(golden.layouts[id]), id),
        g = new Battle(b, 0, 1, Math.random, true, true, false, [2, 1]);
      g.next = Infinity;
      const view = {
          x: 0,
          z: worlds[id].hub - 4,
          zoom: 46,
          yaw: 0.27,
          selected: [0],
          fog: new Uint8Array(worlds[id].fog ** 2),
        },
        copy = restore(snapshot(g, view));
      assert.deepEqual(copy.blocks, golden.layouts[id]);
      assert.notEqual(layoutKey(copy.blocks), layoutKey(createMap(id)));
      for (let i = 0; i < 60; i++) {
        g.step();
        copy.step();
      }
      assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
    },
  );
  test(id + " layout identity ignores damage but changes with geometry", () => {
    const a = createMap(id),
      b = structuredClone(a);
    b.forEach((x) => (x.hp = 0));
    assert.equal(layoutKey(a), layoutKey(b));
    b[0].x += 1;
    assert.notEqual(layoutKey(a), layoutKey(b));
  });
}
test("the original crossing and teaching field keep their layout", () => {
  assert.deepEqual(createMap("crossing"), village());
  assert.deepEqual(fieldWorks("crossing"), []);
});
