export type WorldId =
  | "crossing"
  | "valley"
  | "forest"
  | "farmland"
  | "railway"
  | "frontier"
  | "district";
export type Road = readonly [number, number, number, number];
export type Resource = "manpower" | "ammo" | "fuel" | "victory";
export type WorldSite = { x: number; z: number; resource: Resource };
export type World = {
  id: WorldId;
  name: string;
  extent: number;
  bound: number;
  fog: number;
  span: number;
  base: number;
  hub: number;
  river: boolean;
  crossings: number[];
  bridges: number[];
  allies: 0 | 2;
  roads: Road[];
  villages: readonly (readonly [number, number])[];
  sites: string[];
  sectors?: WorldSite[];
  links?: [number, number][];
  description?: string;
  maxZoom?: number;
  sectorScale?: number;
};
const sites = ["Южный склад", "Северный склад", "Брод З", "Мост", "Брод В"];
const network: [number, number][] = [
  [0, 5],
  [0, 6],
  [1, 7],
  [1, 8],
  [5, 2],
  [5, 3],
  [6, 3],
  [6, 4],
  [7, 3],
  [7, 4],
  [8, 2],
  [8, 3],
];
export const legacyOperationalSites = [
  "Южный штаб",
  "Северный штаб",
  "Западный плацдарм",
  "Центральный узел",
  "Восточный плацдарм",
  "Южный арсенал · боеприпасы",
  "Южный парк · топливо",
  "Северный арсенал · боеприпасы",
  "Северный парк · топливо",
];
export const legacyOperationalLinks = network.map(
  ([a, b]) => [a, b] as [number, number],
);
export const worlds: Record<WorldId, World> = {
  frontier: operational("frontier", 256, 152),
  district: operational("district", 320, 192),
  farmland: strategic("farmland", 120, 72),
  railway: strategic("railway", 144, 84),
  crossing: {
    id: "crossing",
    name: "Переправа",
    extent: 36,
    bound: 35,
    fog: 96,
    span: 128,
    base: 30,
    hub: 15,
    river: true,
    crossings: [-23, 0, 23],
    bridges: [0],
    allies: 0,
    roads: [
      [0, -50, 0, 50],
      [-50, -5, 50, -5],
      [-50, 5, 50, 5],
    ],
    villages: [],
    sites,
  },
  valley: {
    id: "valley",
    name: "Речная долина",
    extent: 72,
    bound: 71,
    fog: 192,
    span: 192,
    base: 64,
    hub: 48,
    river: true,
    crossings: [-42, 0, 42],
    bridges: [-42, 42],
    allies: 0,
    roads: [
      [0, -70, 0, 70],
      [-42, -64, -42, 64],
      [42, -64, 42, 64],
      [-66, 22, 66, 22],
      [-66, -22, 66, -22],
      [-58, 46, 58, 46],
      [-58, -46, 58, -46],
    ],
    villages: [
      [-24, 32],
      [25, 32],
      [-56, -32],
      [24, -30],
      [56, 32],
      [-22, -54],
    ],
    sites: [
      "Южный склад",
      "Северный склад",
      "Западный мост",
      "Центральный брод",
      "Восточный мост",
    ],
  },
  forest: {
    id: "forest",
    name: "Лесной узел",
    extent: 96,
    bound: 95,
    fog: 256,
    span: 256,
    base: 88,
    hub: 70,
    river: false,
    crossings: [-52, 0, 52],
    bridges: [],
    allies: 2,
    roads: [
      [0, -92, 0, 92],
      [-52, -84, -52, 84],
      [52, -84, 52, 84],
      [-90, 0, 90, 0],
      [-86, 36, 86, 36],
      [-86, -36, 86, -36],
      [-76, 62, 76, 62],
      [-76, -62, 76, -62],
    ],
    villages: [
      [-22, 20],
      [23, -20],
      [-70, 46],
      [70, -46],
      [-25, -50],
      [25, 50],
      [-68, -24],
      [67, 24],
    ],
    sites: [
      "Южный склад",
      "Северный склад",
      "Западный узел",
      "Перекрёсток",
      "Восточный узел",
    ],
  },
};
function operationalSectors(extent: number, hub: number, flank: number) {
  const sectors: WorldSite[] = [
    { x: 0, z: hub, resource: "manpower" },
    { x: 0, z: -hub, resource: "manpower" },
    { x: -flank, z: 0, resource: "victory" },
    { x: 0, z: 0, resource: "victory" },
    { x: flank, z: 0, resource: "victory" },
  ];
  const sites = legacyOperationalSites.slice(0, 5),
    links: [number, number][] = [];
  const step = Math.round(extent * 0.38),
    cols = [-2 * step, -step, 0, step, 2 * step],
    rows = [2 * step, step, -step, -2 * step];
  const rowNames = [
      "Южный тыл",
      "Южный рубеж",
      "Северный рубеж",
      "Северный тыл",
    ],
    colNames = ["дальний запад", "запад", "центр", "восток", "дальний восток"];
  rows.forEach((z, r) =>
    cols.forEach((x, c) => {
      const resource: Resource =
        (c + (r === 1 || r === 2 ? 1 : 0)) % 2 === 0 ? "ammo" : "fuel";
      sectors.push({ x, z, resource });
      sites.push(
        rowNames[r] +
          " · " +
          colNames[c] +
          " · " +
          (resource === "ammo" ? "боеприпасы" : "топливо"),
      );
      if (c > 0) links.push([5 + r * 5 + c - 1, 5 + r * 5 + c]);
    }),
  );
  for (const c of [1, 2, 3]) {
    links.push([0, 5 + c], [1, 20 + c]);
  }
  for (let c = 0; c < 5; c++) {
    links.push([5 + c, 10 + c], [15 + c, 20 + c]);
    const front = c < 2 ? 2 : c === 2 ? 3 : 4;
    links.push([10 + c, front], [15 + c, front]);
  }
  return { sectors, sites, links };
}
function operational(
  id: "frontier" | "district",
  extent: number,
  flank: number,
): World {
  const river = id === "frontier",
    hub = extent - 40,
    side = river ? 120 : 152;
  const villages: [number, number][] = [
    [-36, 34],
    [36, -34],
    [-flank - 24, 38],
    [flank + 24, -38],
    [-flank + 24, -42],
    [flank - 24, 42],
    [-56, hub - 12],
    [56, -hub + 12],
    [-112, side + 34],
    [112, -side - 34],
    [-38, side - 34],
    [38, -side + 34],
    [flank + 24, side],
    [-flank - 24, -side],
  ];
  if (!river) villages.push([-248, 220], [248, -220], [-136, -230], [136, 230]);
  const capture = operationalSectors(extent, hub, flank);
  return {
    id,
    name: river ? "Широкая долина" : "Пограничный округ",
    extent,
    bound: extent - 1,
    fog: river ? 640 : 768,
    span: river ? 640 : 768,
    base: extent - 18,
    hub,
    river,
    maxZoom: river ? 180 : 220,
    crossings: [-flank, 0, flank],
    bridges: river ? [-flank, flank] : [],
    allies: 2,
    roads: [
      [0, -extent + 12, 0, extent - 12],
      [-flank, -hub, -flank, hub],
      [flank, -hub, flank, hub],
      [-extent + 18, side, extent - 18, side],
      [-extent + 18, -side, extent - 18, -side],
      [-flank, 0, flank, 0],
      [-84, -hub, -84, hub],
      [84, -hub, 84, hub],
      [0, hub, -flank, side],
      [0, hub, flank, side],
      [0, -hub, -flank, -side],
      [0, -hub, flank, -side],
      [-flank, side, -84, 0],
      [flank, -side, 84, 0],
    ],
    villages,
    sites: capture.sites,
    sectors: capture.sectors,
    links: capture.links,
    sectorScale: 0.2,
    description: river
      ? "Огромная карта 512 × 512 м: два моста, центральный брод, 14 поселений, поля и три направления наступления. 25 связанных секторов, равномерные тыловые и передовые рубежи; дальние маршруты делают транспорт особенно полезным."
      : "Огромная карта 640 × 640 м: 18 поселений, лесополосы, диагональные дороги и широкие обходы без реки. 25 связанных секторов: четыре ресурсных рубежа и три передовые позиции.",
  };
}
function strategic(
  id: "farmland" | "railway",
  extent: number,
  flank: number,
): World {
  const hub = extent - 24,
    side = extent === 120 ? 52 : 68;
  return {
    id,
    name: id === "farmland" ? "Поля и переправы" : "Железнодорожный район",
    extent,
    bound: extent - 1,
    fog: extent === 120 ? 320 : 384,
    span: extent === 120 ? 320 : 384,
    base: extent - 10,
    hub,
    river: id === "farmland",
    crossings: [-flank, 0, flank],
    bridges: id === "farmland" ? [-flank, flank] : [],
    allies: 2,
    roads: [
      [0, -extent + 8, 0, extent - 8],
      [-flank, -hub, -flank, hub],
      [flank, -hub, flank, hub],
      [-extent + 10, side, extent - 10, side],
      [-extent + 10, -side, extent - 10, -side],
      [-flank, 0, flank, 0],
      [-40, hub, -40, -hub],
      [40, hub, 40, -hub],
    ],
    villages: [
      [-24, 22],
      [24, -22],
      [-flank - 15, side],
      [flank + 15, -side],
      [-flank + 20, -side],
      [flank - 20, side],
      [-22, hub - 7],
      [22, -hub + 7],
      [-flank - 15, -22],
      [flank + 15, 22],
    ],
    sites: [
      "Южный штаб",
      "Северный штаб",
      "Западная позиция",
      "Центральная позиция",
      "Восточная позиция",
      "Южный арсенал · боеприпасы",
      "Южная база · топливо",
      "Северный арсенал · боеприпасы",
      "Северная база · топливо",
    ],
    sectors: [
      { x: 0, z: hub, resource: "manpower" },
      { x: 0, z: -hub, resource: "manpower" },
      { x: -flank, z: 0, resource: "victory" },
      { x: 0, z: 0, resource: "victory" },
      { x: flank, z: 0, resource: "victory" },
      { x: -40, z: side, resource: "ammo" },
      { x: 40, z: side, resource: "fuel" },
      { x: 40, z: -side, resource: "ammo" },
      { x: -40, z: -side, resource: "fuel" },
    ],
    links: network.map(([a, b]) => [a, b]),
    description:
      id === "farmland"
        ? "Карта 240 × 240 м: поля, сады, деревни, два моста и брод."
        : "Карта 288 × 288 м: железнодорожный двор, кварталы у складов и лесные обходы.",
  };
}
const bindings = new WeakMap<object, World>();
export const worldOf = (blocks: object) =>
  bindings.get(blocks) ?? worlds.crossing;
export function bindWorld<T extends object>(blocks: T, world: WorldId | World) {
  bindings.set(blocks, typeof world === "string" ? worlds[world] : world);
  return blocks;
}
export const inheritWorld = <T extends object>(source: object, copy: T) =>
  bindWorld(copy, worldOf(source));
export const worldBases = (w: World) => [
  { x: 0, z: w.base },
  { x: 0, z: -w.base },
];
