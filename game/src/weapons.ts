export const rocketRange = 9,
  rocketPower = 79;
export const penetrationSpread = { min: 0.74, width: 0.55 };
export const rifles = [
  { range: 17, delay: 1.6, damage: 29, mag: 8 },
  { range: 17.6, delay: 1.88, damage: 35, mag: 5 },
];
export const vehicles = [
  {
    name: "M4",
    speed: 5.5,
    turn: 1.02,
    slew: 1.22,
    delay: 4.2,
    armor: [74, 42, 34],
    penetration: 82,
    damage: 39,
    range: 19.8,
  },
  {
    name: "Pz IV",
    speed: 4.9,
    turn: 0.92,
    slew: 0.96,
    delay: 5.1,
    armor: [80, 35, 30],
    penetration: 93,
    damage: 45,
    range: 20.2,
  },
];

export const reinforcement = (team: number) =>
  team === 0 ? "destroyer" : "heavy";
export type Chassis =
  "heavy" | "destroyer" | "carrier" | "armor" | "scout" | "light";
const fleet = {
  armor: vehicles,
  carrier: [
    {
      name: "M3",
      speed: 7.6,
      turn: 1.28,
      slew: 1.9,
      delay: 0.48,
      armor: [15, 9, 7],
      penetration: 0,
      damage: 18,
      range: 15,
    },
    {
      name: "Sd 251",
      speed: 7.2,
      turn: 1.32,
      slew: 2.1,
      delay: 0.38,
      armor: [18, 12, 8],
      penetration: 0,
      damage: 15,
      range: 14.5,
    },
  ],
  scout: [
    {
      name: "M8",
      speed: 8.6,
      turn: 1.75,
      slew: 1.85,
      delay: 2.7,
      armor: [21, 13, 9],
      penetration: 43,
      damage: 19,
      range: 16,
    },
    {
      name: "Sd 222",
      speed: 8.2,
      turn: 1.84,
      slew: 2.05,
      delay: 1.95,
      armor: [26, 12, 8],
      penetration: 34,
      damage: 14,
      range: 15,
    },
  ],
  light: [
    {
      name: "M5A1",
      speed: 6.8,
      turn: 1.4,
      slew: 1.55,
      delay: 3.1,
      armor: [49, 29, 25],
      penetration: 56,
      damage: 27,
      range: 18,
    },
    {
      name: "Luchs",
      speed: 7.1,
      turn: 1.46,
      slew: 1.75,
      delay: 2.1,
      armor: [35, 22, 18],
      penetration: 39,
      damage: 18,
      range: 17,
    },
  ],
};
export function spec(team: number, kind: Chassis = "armor") {
  if (kind === "heavy")
    return {
      name: "Tiger I",
      speed: 3.85,
      turn: 0.68,
      slew: 0.65,
      delay: 5.9,
      armor: [108, 76, 68],
      penetration: 118,
      damage: 58,
      range: 22,
    };
  if (kind === "destroyer")
    return {
      name: "M10",
      speed: 5.9,
      turn: 1.04,
      slew: 0.46,
      delay: 4.7,
      armor: [51, 25, 19],
      penetration: 102,
      damage: 51,
      range: 25.5,
    };
  return fleet[kind][team];
}
export const sight = (kind?: Chassis) => (kind === "scout" ? 40 : 30);
export const hullRadius = (kind?: Chassis) =>
  kind === "heavy"
    ? 1.83
    : kind === "destroyer"
      ? 1.59
      : kind === "scout"
        ? 1.26
        : kind === "light"
          ? 1.38
          : kind === "carrier"
            ? 1.45
            : 1.64;
export const charge = {
  heavy: 11,
  destroyer: 8,
  carrier: 5,
  armor: 8,
  light: 6,
  scout: 4,
  infantry: 5,
  mg: 4,
};
export const ordnance = {
  heavy: { splash: 4.1, damage: 86, blast: 138 },
  destroyer: { splash: 2.55, damage: 54, blast: 74 },
  carrier: { splash: 0, damage: 0, blast: 0 },
  armor: { splash: 3.7, damage: 76, blast: 108 },
  light: { splash: 2.8, damage: 57, blast: 54 },
  scout: { splash: 2.1, damage: 43, blast: 28 },
  barrage: { splash: 4.7, damage: 91, blast: 145 },
};
export const battery = {
  delay: 4,
  interval: 0.8,
  rounds: 4,
  spread: 3.6,
  cooldown: 48,
  armorDamage: 46,
  armorRadius: 3,
  trackRadius: 1.6,
};

export const dangerRadius = battery.spread + ordnance.barrage.splash;

// 0 avoids wooden obstacles, 1 breaks fences, 2 also pushes through small trees.
export const mobility: Record<Chassis, number> = {
  scout: 0,
  carrier: 1,
  light: 1,
  armor: 2,
  heavy: 2,
  destroyer: 2,
};

export const maxCrushTreeSize = 1.2;
