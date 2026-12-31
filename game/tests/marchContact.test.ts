import { addRepairCrew } from "./repairCrewFixture";
import assert from "node:assert/strict";
import test from "node:test";
import { Battle } from "../src/combat";
import { bindWorld } from "../src/worlds";
import { pt, dist } from "../src/map";
import { tank, faceHull } from "../src/armor";
import { recruit, order, center, alive } from "../src/units";
import { marchContacts } from "../src/marchContact";
import { gunReady } from "../src/support";
import { snapshot, restore } from "../src/save";
import { bombard } from "../src/destruction";
import type { Chassis } from "../src/weapons";
type Role = "rifle" | "mg" | Chassis;
function setup(army: 0 | 1 | 2, role: Role, team = 0) {
  const enemyArmy = army === 1 ? 2 : 1;
  const g = new Battle(
    bindWorld(
      [{ x: -70, z: 70, w: 2, d: 2, hp: 300, kind: "house" }],
      "forest",
    ),
    team,
    0,
    Math.random,
    true,
    false,
    false,
    team === 0 ? [army, enemyArmy] : [enemyArmy, army],
  );
  g.next = 1e6;
  g.seed = 19440623;
  for (const s of g.squads)
    for (const m of s.men) {
      m.hp = 0;
      m.cool = 999;
    }
  const sign = team === 0 ? 1 : -1,
    enemyId = (1 - team) * 2,
    reserve = g.squads[enemyId + 1];
  for (const m of reserve.men) {
    Object.assign(m, pt(-60, -60 * sign));
    m.hp = 100;
  }
  reserve.goal = pt(-60, -60 * sign);
  const s =
    role === "rifle" || role === "mg"
      ? recruit(team, 0, 15 * sign, team * 2, role === "mg", army)
      : tank(team, 4 + team, 0, 15 * sign, role, army);
  g.squads[s.id] = s;
  for (const m of s.men) m.angle = sign === 1 ? 0 : Math.PI;
  if (s.vehicle) s.vehicle.turret = s.men[0].angle;
  const goal = pt(0, 60 * sign);
  order(s, goal, g.blocks);
  const spawn = () => {
    const e = g.squads[enemyId];
    for (const [i, m] of e.men.entries()) {
      Object.assign(
        m,
        pt(6 + (i % 2) * 0.6, (42 + Math.floor(i / 2) * 0.6) * sign),
      );
      m.hp = 100;
      m.cool = 999;
    }
    e.goal = pt(6, 42 * sign);
  };
  return { g, s, goal, spawn, enemyId };
}
function fired(g: Battle, s: ReturnType<typeof recruit>) {
  return g.shots.filter(
    (f) =>
      f.age === 0 &&
      f.kind !== "impact" &&
      f.kind !== "bounce" &&
      s.men.some((m) => dist(m, f.from) < 0.1),
  );
}
for (const army of [0, 1, 2] as const)
  for (const role of ["rifle", "mg"] as const)
    for (const team of [0, 1])
      test(`moving ${role} opens fire, retains order and resumes ${army}/${team}`, () => {
        const { g, s, goal, spawn, enemyId } = setup(army, role, team);
        let shots = 0,
          automatic = 0,
          contact = false;
        for (let i = 0; i < 260; i++) {
          if (i === 80) spawn();
          g.step();
          const now = fired(g, s);
          shots += now.length;
          contact ||= !!s.marchContact;
          if (role === "mg" && gunReady(s))
            automatic += now.filter(
              (f) => dist(f.from, s.men[s.gunner]) < 0.1,
            ).length;
          assert.deepEqual(s.goal, goal);
        }
        assert(contact && shots > 0);
        if (role === "mg")
          assert(
            automatic > 0,
            "deployed operator fires, beyond escort rifles",
          );
        for (const m of g.squads[enemyId].men) m.hp = 0;
        for (let i = 0; i < 1500; i++) g.step();
        assert(!s.marchContact);
        assert(alive(s).every((m) => !m.route.length));
        assert(dist(center(s), goal) < 3);
      });
for (const team of [0, 1])
  test(`SU-85 turns to a lateral contact and resumes ${team}`, () => {
    const { g, s, goal, spawn, enemyId } = setup(2, "destroyer", team);
    let shots = 0,
      held = false;
    for (let i = 0; i < 220; i++) {
      if (i === 80) spawn();
      g.step();
      shots += fired(g, s).length;
      held ||= !!s.marchContact;
      assert.deepEqual(s.goal, goal);
    }
    assert(held && shots > 0);
    for (const m of g.squads[enemyId].men) m.hp = 0;
    for (let i = 0; i < 900; i++) g.step();
    assert(!s.marchContact && dist(center(s), goal) < 0.75);
  });
for (const army of [0, 1, 2] as const)
  for (const kind of [
    "armor",
    "light",
    "scout",
    "carrier",
    "heavy",
    "destroyer",
  ] as Chassis[]) {
    if (
      (army === 0 && kind === "heavy") ||
      (army === 1 && kind === "destroyer") ||
      kind === "destroyer"
    )
      continue;
    test(`turreted or automatic vehicle retains firing while driving ${army}/${kind}`, () => {
      const { g, s, spawn } = setup(army, kind);
      let movingShot = false;
      for (let i = 0; i < 300; i++) {
        if (i === 80) spawn();
        g.step();
        movingShot ||= fired(g, s).length > 0 && s.men[0].route.length > 0;
      }
      assert(movingShot);
    });
  }
for (const role of ["rifle", "mg", "destroyer"] as const)
  test(`contact and pending march survive save exactly ${role}`, () => {
    const { g, s, spawn } = setup(2, role);
    spawn();
    for (let i = 0; i < 200 && !s.marchContact; i++) g.step();
    assert(s.marchContact);
    const view = {
        x: 0,
        z: 30,
        yaw: 0,
        zoom: 44,
        selected: [s.id],
        fog: new Uint8Array(256 ** 2),
      },
      copy = restore(snapshot(g, view));
    for (let i = 0; i < 300; i++) {
      g.step();
      copy.step();
    }
    assert.deepEqual(snapshot(copy, view).state, snapshot(g, view).state);
  });
test("a new point replaces the pending march rather than reviving it", () => {
  const { g, s, spawn, enemyId } = setup(2, "rifle");
  spawn();
  for (let i = 0; i < 200 && !s.marchContact; i++) g.step();
  assert(s.marchContact);
  const target = pt(-20, 10);
  order(s, target, g.blocks);
  assert(!s.marchContact);
  for (const m of g.squads[enemyId].men) m.hp = 0;
  for (let i = 0; i < 1000; i++) g.step();
  assert.deepEqual(s.goal, target);
  assert(dist(center(s), target) < 3);
});
for (const reason of [
  "retreat",
  "boarding",
  "garrison",
  "suppression",
  "regroup",
  "repair",
  "manual-fire",
  "cooldown",
  "bounding",
  "lesson",
] as const)
  test(`priority ${reason} is not interrupted by a fire stop`, () => {
    const { g, s, spawn } = setup(
      2,
      reason === "repair" || reason === "manual-fire" ? "destroyer" : "rifle",
    );
    spawn();
    for (const m of s.men) Object.assign(m, pt(0, 30));
    order(s, pt(0, 60), g.blocks);
    if (reason === "retreat") s.forceMarch = true;
    if (reason === "boarding") s.boarding = 6;
    if (reason === "garrison") s.house = 0;
    if (reason === "suppression") s.stress = 0.9;
    if (reason === "regroup") s.regroupUntil = 5;
    if (reason === "repair") s.vehicle!.repair = true;
    if (reason === "manual-fire") s.vehicle!.aim = pt(6, 42);
    if (reason === "cooldown") for (const m of s.men) m.cool = 999;
    if (reason === "bounding") s.bounding = true;
    if (reason === "lesson") g.tutorial = 2;
    marchContacts(g);
    assert(!s.marchContact);
    assert(s.men.some((m) => m.route.length));
  });
for (const hidden of [false, true])
  test(`no contact pause beyond range or through a wall ${hidden}`, () => {
    const { g, s, spawn } = setup(2, "rifle");
    spawn();
    if (hidden) {
      for (const m of s.men) Object.assign(m, pt(0, 30));
      g.blocks.push({ x: 3, z: 36, w: 4, d: 6, hp: 300, kind: "house" });
    } else for (const m of g.squads[2].men) Object.assign(m, pt(30, 42));
    marchContacts(g);
    assert(!s.marchContact);
  });
for (const vulnerable of [false, true])
  test(`rifles pause for a usable anti-tank shot only ${vulnerable}`, () => {
    const { g, s } = setup(2, "rifle");
    for (const m of s.men) Object.assign(m, pt(0, 15));
    const enemy = tank(1, 2, 0, 23, vulnerable ? "scout" : "heavy", 1);
    enemy.men[0].angle = Math.PI;
    enemy.men[0].cool = 999;
    g.squads[2] = enemy;
    marchContacts(g);
    assert.equal(!!s.marchContact, vulnerable);
  });
test("manual hull turn and ground shot cancel a pending casemate march", () => {
  for (const action of ["hull", "fire"]) {
    const { g, s, spawn } = setup(2, "destroyer");
    spawn();
    for (let i = 0; i < 100 && !s.marchContact; i++) g.step();
    assert(s.marchContact);
    assert(
      action === "hull"
        ? faceHull(s, pt(10, 15))
        : bombard(s, pt(5, 30), g.blocks),
    );
    assert(!s.marchContact);
  }
});
test("a contact pause is bounded even while a target remains", () => {
  const { g, s, spawn } = setup(2, "rifle");
  spawn();
  for (let i = 0; i < 100 && !s.marchContact; i++) g.step();
  assert(s.marchContact);
  const until = s.marchContact.until;
  for (const f of g.squads.filter((u) => u.team !== s.team))
    for (const m of f.men) m.hp = 10000;
  while (g.time < until + 0.1) g.step();
  assert(!s.marchContact);
  assert(s.men.some((m) => m.route.length));
  assert(s.nextMarchFire > g.time);
});
for (const team of [0, 1])
  test(`M10 settles its slow turret before the contact passes ${team}`, () => {
    const { g, s, goal, spawn, enemyId } = setup(0, "destroyer", team);
    let held = false,
      shotBeforeArrival = false;
    for (let i = 0; i < 260; i++) {
      if (i === 80) spawn();
      g.step();
      held ||= !!s.marchContact;
      shotBeforeArrival ||= fired(g, s).length > 0 && dist(center(s), goal) > 5;
      assert.deepEqual(s.goal, goal);
    }
    assert(held && shotBeforeArrival);
    for (const m of g.squads[enemyId].men) m.hp = 0;
    for (let i = 0; i < 900; i++) g.step();
    assert(!s.marchContact && dist(center(s), goal) < 0.75);
  });
test("an aligned M10 keeps moving and fires without an aiming stop", () => {
  const { g, s, spawn } = setup(0, "destroyer");
  let hit = false;
  for (let i = 0; i < 200 && !hit; i++) {
    if (i === 80) {
      spawn();
      for (const m of g.squads[2].men) m.x = 0;
    }
    g.step();
    assert(!s.marchContact);
    hit = fired(g, s).length > 0 && s.men[0].route.length > 0;
  }
  assert(hit);
});
test("a warned barrage releases the contact pause to its pending route", () => {
  const { g, s, spawn } = setup(2, "rifle");
  spawn();
  for (let i = 0; i < 200 && !s.marchContact; i++) g.step();
  assert(s.marchContact);
  const p = center(s);
  g.shells.push({
    kind: "barrage",
    team: 1,
    age: 0.5,
    duration: 12,
    from: pt(p.x, p.z),
    to: pt(p.x, p.z),
  });
  marchContacts(g);
  assert(!s.marchContact);
  assert(s.men.some((m) => m.route.length));
});
test("ordinary AI does not restart an unchanged movement order during contact", () => {
  const { g, s, spawn } = setup(2, "rifle", 1);
  spawn();
  for (const m of g.squads[0].men) Object.assign(m, pt(6, -4));
  order(s, pt(0, -1.6), g.blocks);
  marchContacts(g);
  assert(s.marchContact);
  const plan = structuredClone(s.marchContact);
  g.think(1);
  assert.deepEqual(s.marchContact, plan);
  assert(alive(s).every((m) => !m.route.length));
});
test("supply AI retains its unchanged objective during a firing stop", async () => {
  const { strategy } = await import("../src/strategy"),
    { createSupply } = await import("../src/supply");
  const { g, s, spawn } = setup(2, "rifle");
  g.supply = createSupply("forest");
  for (const bank of g.supply.teams) bank.men = bank.ammo = bank.fuel = 0;
  strategy(g, 0);
  const goal = { ...s.goal };
  spawn();
  const c = center(s);
  for (const m of g.squads[2].men) Object.assign(m, pt(c.x + 16, c.z));
  marchContacts(g);
  assert(s.marchContact);
  strategy(g, 0);
  assert.deepEqual(s.goal, goal);
  assert(s.marchContact);
});
test("an AI withdrawal order remains a withdrawal in a visible contact", () => {
  const { g, spawn } = setup(2, "rifle");
  g.level = 1;
  spawn();
  const s = recruit(0, 0, 30, 1, false, 2);
  g.squads[1] = s;
  for (const m of s.men.slice(2)) m.hp = 0;
  g.think(0);
  assert(s.forceMarch);
  marchContacts(g);
  assert(!s.marchContact);
  assert(s.men.some((m) => m.route.length));
});
test("a valid paid repair cancels the saved march immediately", async () => {
  const { createSupply, request } = await import("../src/supply");
  const { g, s, spawn } = setup(2, "destroyer");
  spawn();
  for (const m of s.men) Object.assign(m, pt(0, 30));
  marchContacts(g);
  assert(s.marchContact);
  g.supply = createSupply("forest");
  Object.assign(g.supply.nodes[0], pt(0, 30));
  g.supply.teams[0].fuel = 100;
  s.men[0].hp = 70;
  addRepairCrew(g, s);
  assert.equal(request(g, 0, "repair", s), "");
  assert(!s.marchContact);
  assert(s.vehicle!.repair);
});
test("boarding a carrier cancels its saved march atomically", async () => {
  const { pickup } = await import("../src/transport");
  const { g, s, spawn } = setup(2, "carrier");
  spawn();
  Object.assign(s.men[0], pt(0, 30));
  s.vehicle!.speed = 7.6;
  for (const m of g.squads[2].men) Object.assign(m, pt(6, 22));
  const inf = recruit(0, 0, 30, 0, false, 2);
  g.squads[0] = inf;
  marchContacts(g);
  assert(s.marchContact);
  assert.equal(pickup(g, s, inf), "");
  assert(!s.marchContact);
  assert.equal(inf.boarding, s.id);
});
