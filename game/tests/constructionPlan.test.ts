import test from "node:test";
import assert from "node:assert/strict";
import { engineerScene } from "./engineerScene";
import { constructionPlan } from "../src/constructionPlan";
import { startFieldWork } from "../src/fieldEngineering";
import { startSandbags, sandbagShape } from "../src/engineer";
import { snapshot as rawSnapshot } from "../src/save";
import { baseFixture, fund } from "./baseFixture";
import { findBuildingSite, startBuilding } from "../src/base";
const snapshot = (...args: Parameters<typeof rawSnapshot>) =>
  rawSnapshot(...args).state;
for (const army of [0, 1, 2] as const)
  for (const team of [0, 1]) {
    test(`preview is read-only and matches paid field order ${army}/${team}`, () => {
      const { g, s, bank, point, view } = engineerScene(army, team);
      Object.assign(bank, { men: 480, ammo: 180, fuel: 150 });
      g.supply!.nodes[team].x = -8;
      g.supply!.nodes[team].z = point.z;
      const before = snapshot(g, view),
        routes = JSON.stringify(s.men.map((m) => m.route));
      const plan = constructionPlan(g, s, { field: "atMine" }, point);
      assert.equal(plan.reason, "");
      assert.match(plan.price, army === 0 ? /10 боеп/ : /50 боеп/);
      assert.deepEqual(snapshot(g, view), before);
      assert.equal(g.fieldEngineering, undefined);
      assert.equal(JSON.stringify(s.men.map((m) => m.route)), routes);
      assert.equal(startFieldWork(g, s, "atMine", point), plan.reason);
      assert.equal(bank.ammo, 180 - (army === 0 ? 10 : 50));
    });
  }
test("invalid ground and insufficient funds never create optional state or change a save", () => {
  const { g, s, view, point } = engineerScene();
  const before = snapshot(g, view);
  for (const p of [{ x: 9999, z: 9999 }, { x: 0, z: 0 }, point]) {
    const plan = constructionPlan(g, s, { field: "mine" }, p);
    assert(plan.reason);
    assert.equal(startFieldWork(g, s, "mine", p), plan.reason);
    assert.deepEqual(snapshot(g, view), before);
    assert.equal(g.fieldEngineering, undefined);
  }
});
test("sandbag footprint and rejection match the real order", () => {
  const { g, s, view, point } = engineerScene();
  g.supply!.nodes[0].x = -8;
  const before = snapshot(g, view),
    plan = constructionPlan(g, s, { sandbags: true }, point),
    shape = sandbagShape(s, point);
  assert.equal(plan.w, shape.w);
  assert.equal(plan.d, shape.d);
  assert.deepEqual(snapshot(g, view), before);
  assert.equal(startSandbags(g, s, point), plan.reason);
  const far = { x: point.x + 30, z: point.z };
  assert.match(
    constructionPlan(g, s, { sandbags: true }, far).reason,
    /работ|ближе/,
  );
});
for (const army of [0, 1, 2])
  test(`base preview shares full placement/path validation ${army}`, () => {
    const g = baseFixture(army);
    fund(g, g.player);
    const s = g.side(g.player).find((s) => s.engineer)!;
    const p = findBuildingSite(g, g.player, "barracks")!;
    assert(p);
    const before = JSON.stringify(g),
      routes = JSON.stringify(s.men.map((m) => m.route));
    const plan = constructionPlan(g, s, { base: "barracks" }, p);
    assert.equal(plan.reason, "");
    assert.equal(plan.w, 6);
    assert.equal(plan.d, 5);
    assert.equal(JSON.stringify(g), before);
    assert.equal(JSON.stringify(s.men.map((m) => m.route)), routes);
    assert.equal(startBuilding(g, s, "barracks", p), plan.reason);
    const invalid = constructionPlan(
      g,
      s,
      { base: "motor" },
      { x: 9999, z: 9999 },
    );
    assert(invalid.reason);
    assert.equal(
      startBuilding(g, s, "motor", { x: 9999, z: 9999 }),
      invalid.reason,
    );
  });
