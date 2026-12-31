import test from "node:test";
import assert from "node:assert/strict";
import { worlds } from "../src/worlds";
import { createSupply } from "../src/supply";
for (const id of ["frontier", "district"] as const)
  test(`${id}: large map distributes25 sectors over four resource rows and a central front`, () => {
    const s = createSupply(id);
    assert.equal(s.nodes.length, 25);
    assert.equal(worlds[id].sites.length, 25);
  });

import {
  connected,
  income,
  resourceOf,
  sectorNames,
  supplyLinks,
  type Supply,
} from "../src/supply";
import { createMap } from "../src/maps";
import { newMatch } from "../src/modes";
import { snapshot, restore } from "../src/save";
import { pt, free, dist } from "../src/map";
function legacy(id: "frontier" | "district") {
  const s = createSupply(id),
    w = worlds[id],
    side = id === "frontier" ? 120 : 152,
    flank = w.crossings[2];
  s.layout = undefined;
  s.nodes = [
    { ...pt(0, w.hub), resource: "manpower" },
    { ...pt(0, -w.hub), resource: "manpower" },
    { ...pt(-flank, 0), resource: "victory" },
    { ...pt(0, 0), resource: "victory" },
    { ...pt(flank, 0), resource: "victory" },
    { ...pt(-84, side), resource: "ammo" },
    { ...pt(84, side), resource: "fuel" },
    { ...pt(84, -side), resource: "ammo" },
    { ...pt(-84, -side), resource: "fuel" },
  ].map((n, i) => ({
    ...n,
    resource: n.resource as "manpower" | "victory" | "ammo" | "fuel",
    owner: i < 2 ? i : -1,
    progress: i < 2 ? (i ? -1 : 1) : 0,
    contested: false,
  }));
  return s;
}
for (const id of ["frontier", "district"] as const) {
  test(`${id}: points are dry, clear, spaced and symmetric across both armies`, () => {
    const w = worlds[id],
      s = createSupply(id),
      b = createMap(id);
    assert.equal(new Set(s.nodes.map((n) => `${n.x}/${n.z}`)).size, 25);
    for (const n of s.nodes) {
      assert(free(n, b, 1.83), JSON.stringify(n));
      assert(
        s.nodes.some(
          (m) => m.x === -n.x && m.z === -n.z && m.resource === n.resource,
        ),
      );
    }
    for (let i = 2; i < 25; i++)
      for (let j = i + 1; j < 25; j++)
        assert(dist(s.nodes[i], s.nodes[j]) > w.extent * 0.13);
    for (const sign of [-1, 1]) {
      const rows = new Set(
        s.nodes
          .slice(5)
          .filter((n) => n.z * sign > 0)
          .map((n) => n.z),
      );
      assert.equal(rows.size, 2);
      for (const z of rows)
        assert.equal(s.nodes.filter((n) => n.z === z).length, 5);
    }
    assert(Math.max(...s.nodes.map((n) => Math.abs(n.x))) > w.extent * 0.74);
    assert.equal(s.nodes.filter((n) => n.resource === "ammo").length, 10);
    assert.equal(s.nodes.filter((n) => n.resource === "fuel").length, 10);
  });
  test(`${id}: full-control income and three victory flags match the old nine-sector economy`, () => {
    const a = createSupply(id),
      b = legacy(id);
    for (const s of [a, b])
      for (const n of s.nodes) {
        n.owner = 0;
        n.contested = false;
      }
    for (const [i, n] of a.nodes.entries())
      assert(connected(a, 0, i), JSON.stringify(n));
    const A = income(a, 0),
      B = income(b, 0);
    assert.equal(A.flags, 3);
    assert.equal(B.flags, 3);
    for (const k of ["men", "ammo", "fuel"] as const)
      assert(Math.abs(A[k] - B[k]) < 1e-10, `${k}/${A[k]}/${B[k]}`);
  });
  test(`${id}: contested resource junction cuts the centre until an alternate route is captured`, () => {
    const s = createSupply(id);
    for (const i of [7, 12, 3]) s.nodes[i].owner = 0;
    assert(connected(s, 0, 3));
    s.nodes[7].contested = true;
    assert(!connected(s, 0, 3));
    for (const i of [6, 11]) s.nodes[i].owner = 0;
    assert(connected(s, 0, 3));
  });
  test(`${id}: old nine-sector saves keep positions, resource types, labels and links`, () => {
    const g = newMatch(createMap(id), 2, 2, 2, "infantry"),
      old = legacy(id);
    g.supply = old;
    g.next = Infinity;
    g.seed = 19441022;
    const view = {
      x: 0,
      z: worlds[id].base,
      yaw: 0.27,
      zoom: 90,
      selected: [0],
      fog: new Uint8Array(worlds[id].fog ** 2),
    };
    const loaded = restore(snapshot(g, view));
    assert.equal(loaded.supply!.nodes.length, 9);
    assert.equal(sectorNames(loaded.supply).length, 9);
    assert.equal(supplyLinks(loaded.supply!)!.length, 12);
    assert.deepEqual(loaded.supply!.nodes, old.nodes);
    assert.equal(resourceOf(loaded.supply!, 5), "ammo");
    assert.equal(resourceOf(loaded.supply!, 6), "fuel");
    for (let i = 0; i < 100; i++) {
      g.step();
      loaded.step();
    }
    assert.deepEqual(snapshot(g, view).state, snapshot(loaded, view).state);
  });
  test(`${id}: new25-sector saves retain their own network and labels`, () => {
    const g = newMatch(createMap(id), 2, 2, 2, "infantry", {
      baseBuilding: true,
    });
    g.next = Infinity;
    const view = {
      x: 0,
      z: worlds[id].base,
      yaw: 0.27,
      zoom: 90,
      selected: [0],
      fog: new Uint8Array(worlds[id].fog ** 2),
    };
    const loaded = restore(snapshot(g, view));
    assert.equal(loaded.supply!.nodes.length, 25);
    assert.deepEqual(loaded.supply!.layout, g.supply!.layout);
    for (let i = 0; i < 100; i++) {
      g.step();
      loaded.step();
    }
    assert.deepEqual(snapshot(g, view).state, snapshot(loaded, view).state);
  });
}
