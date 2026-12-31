import test from "node:test";
import assert from "node:assert/strict";
import { engineerScene } from "./engineerScene";
import { engineerMenu } from "../src/engineerMenu";
import { snapshot } from "../src/save";
import {
  upgradeEngineer,
  startFieldWork,
  fieldWorkStep,
} from "../src/fieldEngineering";
for (const army of [0, 1, 2] as const)
  test(`engineer menu is read-only and keeps faction abilities ${army}`, () => {
    const { g, s, view } = engineerScene(army);
    const before = snapshot(g, view).state,
      m = engineerMenu(g, s);
    assert.deepEqual(snapshot(g, view).state, before);
    assert.equal(
      m.tools.find((t) => t.action === "bunker")!.visible,
      army === 1,
    );
    assert.equal(m.tools.find((t) => t.action === "demo")!.visible, army === 2);
    assert.equal(
      m.tools.find((t) => t.action === "smoke")!.visible,
      army === 0,
    );
    for (const group of ["build", "mines", "support"])
      assert(m.tools.filter((t) => t.visible && t.group === group).length <= 7);
  });
test("equipment prerequisites change only after an actual paid upgrade", () => {
  const { g, s, bank } = engineerScene();
  bank.ammo = 29;
  assert.equal(
    engineerMenu(g, s).tools.find((t) => t.action === "sweeper")!.reason,
    "Не хватает боеприпасов",
  );
  assert.equal(
    engineerMenu(g, s).tools.find((t) => t.action === "cut")!.reason,
    "Нужен миноискатель",
  );
  bank.ammo = 90;
  assert.equal(upgradeEngineer(g, s, "sweeper"), "");
  const menu = engineerMenu(g, s);
  assert.equal(menu.equipment, "Миноискатель");
  assert.equal(menu.tools.find((t) => t.action === "cut")!.reason, "");
  assert.equal(
    menu.tools.find((t) => t.action === "sweeper")!.reason,
    "Установлен",
  );
  assert.equal(
    menu.tools.find((t) => t.action === "flamer")!.reason,
    "Другой комплект установлен",
  );
});
test("US light mine keeps its own price instead of another army's price", () => {
  const { g, s, bank } = engineerScene(0);
  bank.ammo = 10;
  const m = engineerMenu(g, s).tools.find((t) => t.action === "atMine")!;
  assert.equal(m.reason, "");
  assert(m.cost.startsWith("10 боеп."));
});
test("rank and cooldown are visible before selecting a first-aid target", () => {
  const { g, s, bank } = engineerScene(1);
  bank.ammo = 80;
  assert.equal(
    engineerMenu(g, s).tools.find((t) => t.action === "aid")!.reason,
    "Нужен первый ранг",
  );
  s.xp = 5;
  s.engineer!.nextSpecial = g.time + 7.2;
  assert.equal(
    engineerMenu(g, s).tools.find((t) => t.action === "aid")!.reason,
    "Восстановление 8 с",
  );
  g.time += 8;
  assert.equal(
    engineerMenu(g, s).tools.find((t) => t.action === "aid")!.reason,
    "",
  );
});
test("detonation never becomes available because only an enemy charge is armed", () => {
  const { g, s } = engineerScene(2);
  g.fieldEngineering = {
    devices: [
      {
        id: 0,
        x: 0,
        z: 0,
        team: 1,
        kind: "demo",
        active: true,
        armedAt: 0,
        revealed: 2,
      },
    ],
    smoke: [],
  };
  assert.equal(
    engineerMenu(g, s).tools.find((t) => t.action === "detonate")!.reason,
    "Нет готовых зарядов",
  );
  g.fieldEngineering.devices[0].team = 0;
  assert.equal(
    engineerMenu(g, s).tools.find((t) => t.action === "detonate")!.reason,
    "",
  );
});
