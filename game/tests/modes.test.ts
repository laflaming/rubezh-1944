import test from "node:test";
import assert from "node:assert/strict";
import { newMatch, matchMode, matchLesson, type Lesson } from "../src/modes";
import { Battle } from "../src/combat";
import { beginCourse } from "../src/armorCourse";
import { beginSupplyCourse } from "../src/supplyCourse";
import { beginTransportCourse } from "../src/transportCourse";
import { village } from "../src/map";
import { snapshot, restore } from "../src/save";
const view = {
  x: 0,
  z: 12,
  zoom: 46,
  yaw: 0.2,
  selected: [0],
  fog: new Uint8Array(96 * 96),
};
test("hidden lesson choices cannot change ordinary match rules", () => {
  for (const mode of [0, 1, 2, 3, 5]) {
    const g = newMatch(village(), 1, 2, mode, "supply");
    assert.equal(matchMode(g), mode);
    assert.equal(g.tutorial, -1);
    assert.equal(g.level, 2);
    assert.equal(!!g.supply, mode === 2 || mode === 5);
    assert.equal(g.annihilation, mode === 3);
    assert.equal(g.breakthrough, mode === 5);
    assert.equal(g.mechanized, mode !== 1);
    assert(!g.supplyCourse && !g.armorCourse && !g.transportCourse);
  }
});
for (const lesson of [
  "infantry",
  "armor",
  "supply",
  "transport",
  "recovery",
] as Lesson[])
  test(`training topic ${lesson} launches and survives loading for both sides`, () => {
    for (const side of [0, 1]) {
      const g = newMatch(village(), side, 2, 4, lesson);
      assert.equal(matchMode(g), 4);
      assert.equal(matchLesson(g), lesson);
      assert.equal(g.level, 0);
      assert.equal(g.tutorial, 0);
      assert.equal(g.mechanized, lesson !== "infantry");
      assert.equal(!!g.supply, lesson === "supply" || lesson === "recovery");
      assert.equal(
        g.squads.filter((s) => s.vehicle?.kind === "carrier").length,
        lesson === "transport" ? 1 : 0,
      );
      g.tutorial = 2;
      const copy = restore(snapshot(g, view));
      assert.equal(matchMode(copy), 4);
      assert.equal(matchLesson(copy), lesson);
    }
  });
test("legacy course states need no stored menu index or schema migration", () => {
  const builds = [
    undefined,
    beginCourse,
    beginSupplyCourse,
    beginTransportCourse,
  ];
  const topics: Lesson[] = ["infantry", "armor", "supply", "transport"];
  for (let i = 0; i < builds.length; i++) {
    const g = new Battle(village(), 0, 0, Math.random, i !== 0, i === 2);
    g.tutorial = 1;
    builds[i]?.(g);
    const saved = snapshot(g, view);
    assert.equal(saved.schema, 1);
    const loaded = restore(saved);
    assert.equal(matchMode(loaded), 4);
    assert.equal(matchLesson(loaded), topics[i]);
  }
});
