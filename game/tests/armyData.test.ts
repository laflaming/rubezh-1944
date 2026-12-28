import assert from "node:assert/strict";
import test from "node:test";
import { armyOf, armyNames } from "../src/armies";
import { Battle } from "../src/combat";
import { village, pt } from "../src/map";
import { tank, fire, resolve, drive, wrap } from "../src/armor";
import { spec, rifles } from "../src/weapons";
import { costs, request, logistics } from "../src/supply";
import { snapshot, restore } from "../src/save";
import { newMatch } from "../src/modes";
import { bombard } from "../src/destruction";
import { order } from "../src/units";

const view = () => ({
  x: 0,
  z: 0,
  yaw: 0.27,
  zoom: 38,
  selected: [0],
  fog: new Uint8Array(9216),
});
test("army identity is independent from the combat side", () => {
  for (const [player, armies] of [
    [0, [2, 1]],
    [1, [0, 2]],
  ] as const) {
    const g = new Battle(village(), player, 1, Math.random, true, true, false, [
      ...armies,
    ]);
    for (const s of g.squads) {
      assert.equal(armyOf(s), armies[s.team]);
      assert(s.men.every((m) => m.ammo === rifles[armyOf(s)].mag));
    }
    assert.equal(armyNames[2], "СССР");
    assert.equal(spec(armyOf(g.squads[4 + player])).name, "Т-34-76");
  }
});

test("Soviet vehicle catalogue has separate profiles for all six chassis", () => {
  const expected = {
    armor: "Т-34-76",
    scout: "БА-64",
    light: "Т-70",
    carrier: "М3 · ленд-лиз",
    heavy: "ИС-2",
    destroyer: "СУ-85",
  } as const;
  for (const kind of Object.keys(expected) as (keyof typeof expected)[]) {
    const cfg = spec(2, kind);
    assert.equal(cfg.name, expected[kind]);
    assert(cfg.speed > 0 && cfg.range > 0 && cfg.armor.every((n) => n > 0));
  }
  assert.notDeepEqual(spec(2), spec(0));
  assert.notDeepEqual(spec(2), spec(1));
});

for (const unit of [
  "infantry",
  "mg",
  "carrier",
  "scout",
  "light",
  "armor",
  "heavy",
  "destroyer",
] as const)
  test("Soviet reinforcements retain their army: " + unit, () => {
    const g = new Battle(
        village(),
        0,
        1,
        Math.random,
        true,
        true,
        false,
        [2, 1],
      ),
      bank = g.supply!.teams[0];
    bank.men = bank.ammo = bank.fuel = 1000;
    assert.equal(request(g, 0, unit), "");
    g.time = costs[unit].time + 0.1;
    logistics(g, 0);
    const s = g.squads[6];
    assert(s);
    assert.equal(s.team, 0);
    assert.equal(armyOf(s), 2);
    assert(s.men.every((m) => m.ammo === 5));
    if (s.vehicle) assert.equal(s.vehicle.kind, unit);
    else assert.equal(s.mg, unit === "mg");
  });

test("replacement uses the Soviet magazine instead of the US magazine", () => {
  const g = new Battle(village(), 0, 1, Math.random, true, true, false, [2, 1]),
    s = g.squads[0];
  s.men[0].hp = 0;
  assert.equal(request(g, 0, "replace", s), "");
  assert.equal(s.men[0].ammo, 5);
  assert.equal(armyOf(s), 2);
});

test("projectile damage uses the firing army profile", () => {
  const g = new Battle(village(), 0, 1, () => 0.6, true);
  const target = tank(1, 0, 0, 0);
  g.squads = [target];
  resolve(g, {
    team: 0,
    army: 2,
    kind: "armor",
    from: pt(0, 10),
    to: pt(0, 0),
    age: 0,
    duration: 1,
  });
  assert.equal(target.men[0].hp, 60, "T-34 projectile deals its own 40 damage");
});

test("pending Soviet projectile and army pair survive save and exact continuation", () => {
  const g = new Battle(
    village(),
    0,
    1,
    Math.random,
    true,
    false,
    false,
    [2, 1],
  );
  g.next = Infinity;
  g.seed = 19441015;
  const shooter = tank(0, 0, 0, 10, "armor", 2),
    target = tank(1, 1, 0, 0);
  target.men[0].cool = 999;
  shooter.men[0].cool = 0;
  g.squads = [shooter, target];
  fire(g, shooter, 0.05);
  assert.equal(g.shells[0].army, 2);
  const saved = snapshot(g, view());
  assert.equal(
    saved.schema,
    2,
    "older clients must reject an unsupported Soviet save",
  );
  const copy = restore(saved);
  assert.deepEqual(copy.armies, [2, 1]);
  for (let i = 0; i < 50; i++) {
    g.step();
    copy.step();
  }
  assert.deepEqual(snapshot(g, view()).state, snapshot(copy, view()).state);
});

test("old saves infer US and German army identities without changing ammunition", () => {
  const g = new Battle(village(), 0, 1, Math.random, true, true),
    data = snapshot(g, view());
  Reflect.deleteProperty(data.state, "armies");
  for (const s of data.state.squads) Reflect.deleteProperty(s, "army");
  const loaded = restore(data);
  assert.equal(data.schema, 1);
  assert.deepEqual(loaded.armies, [0, 1]);
  for (const s of loaded.squads) {
    assert.equal(armyOf(s), s.team);
    assert.equal(s.men[0].ammo, s.team ? 5 : 8);
  }
});

test("Soviet selection maps to an allied combat side in every mode and lesson", () => {
  for (const mode of [0, 1, 2, 3, 4, 5])
    for (const lesson of [
      "infantry",
      "armor",
      "supply",
      "transport",
      "recovery",
    ] as const) {
      const g = newMatch(village(), 2, 1, mode, lesson);
      assert.equal(g.player, 0);
      assert.deepEqual(g.armies, [2, 1]);
      assert(g.side(0).every((s) => armyOf(s) === 2));
      assert(g.side(1).every((s) => armyOf(s) === 1));
    }
});

test("BA-64 uses automatic fire against infantry and creates no cannon shell", () => {
  const g = new Battle([], 0, 1),
    car = tank(0, 0, 0, -10, "scout", 2);
  g.squads = [car, g.squads[2]];
  car.vehicle!.turret = Math.PI;
  car.men[0].cool = 0;
  assert.equal(bombard(car, pt(0, -19), []), false);
  fire(g, car, 0.05);
  assert.equal(g.shells.length, 0);
  assert(g.shots.length > 0);
  const target = tank(1, 1, 0, -19);
  g.squads = [car, target];
  g.shots = [];
  car.men[0].cool = 0;
  fire(g, car, 0.05);
  assert.equal(g.shells.length, 0);
  assert.equal(g.shots.length, 0);
});

test("SU-85 pivots its hull for an explicit off-axis attack", () => {
  const g = new Battle([], 0, 1),
    car = tank(0, 0, 0, 10, "destroyer", 2),
    target = tank(1, 1, 10, 10);
  g.squads = [car, target];
  car.target = 1;
  car.men[0].cool = 0;
  fire(g, car, 0.05);
  assert.equal(g.shells.length, 0);
  for (let i = 0; i < 80; i++) {
    drive(car, [], g.squads, 0.05);
    fire(g, car, 0.05);
    assert(Math.abs(wrap(car.vehicle!.turret - car.men[0].angle)) <= 0.14001);
  }
  assert(g.shells.length > 0);
  assert(Math.abs(wrap(car.men[0].angle - Math.PI)) > 1);
});

test("SU-85 gun follows hull turns even without a visible target", () => {
  const car = tank(0, 0, 0, 10, "destroyer", 2);
  order(car, pt(10, 20), []);
  for (let i = 0; i < 100; i++) {
    drive(car, [], [car], 0.05);
    assert(Math.abs(wrap(car.vehicle!.turret - car.men[0].angle)) <= 0.14001);
  }
});
