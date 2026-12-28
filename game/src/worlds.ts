export type WorldId = "crossing" | "valley" | "forest";
export type Road = readonly [number, number, number, number];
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
};
const sites = ["Южный склад", "Северный склад", "Брод З", "Мост", "Брод В"];
export const worlds: Record<WorldId, World> = {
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
