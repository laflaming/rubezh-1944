import type { Army } from "./armies";
import type { Action } from "./supply";
import { spec } from "./weapons";
import { mortarNames } from "./mortar";
import { atGunSpecs } from "./atGun";
import { engineerNames } from "./engineer";
export function actionLabels(army: Army): Record<Action, string> {
  return {
    heavy: "Тяжёлый " + spec(army, "heavy").name,
    destroyer: "ПТ-САУ " + spec(army, "destroyer").name,
    carrier: "БТР",
    scout: "Бронеавтомобиль",
    light: "Лёгкий танк",
    barrage: "Артобстрел",
    mg: "Пулемёт · 3",
    mortar: "Миномёт · " + mortarNames[army],
    atGun: "ПТ-пушка · " + atGunSpecs[army].name,
    engineer: engineerNames[army] + " · 4",
    infantry: "Стрелки",
    armor: "Средний танк",
    drill: "Меткость +12%",
    replace: "Пополнение +1",
    repair: "Назначить инженеров",
    rally: "Снять подавление",
  };
}
