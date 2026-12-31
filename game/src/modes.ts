import { enableBase } from "./base";
import { beginRecoveryCourse } from "./recoveryCourse";
import { Battle } from "./combat";
import type { Block } from "./map";
import { worldOf } from "./worlds";
import { createMap } from "./maps";
import { beginCourse } from "./armorCourse";
import { beginSupplyCourse } from "./supplyCourse";
import { beginTransportCourse } from "./transportCourse";
export type Lesson = "infantry" | "armor" | "supply" | "transport" | "recovery";
export function matchMode(g: Battle) {
  return g.breakthrough
    ? 5
    : g.tutorial >= 0
      ? 4
      : g.annihilation
        ? 3
        : g.supply
          ? 2
          : g.mechanized
            ? 0
            : 1;
}
export function matchLesson(g: Battle): Lesson {
  return g.recoveryCourse
    ? "recovery"
    : g.transportCourse
      ? "transport"
      : g.supplyCourse
        ? "supply"
        : g.armorCourse
          ? "armor"
          : "infantry";
}
export function newMatch(
  blocks: Block[],
  army: number,
  level: number,
  mode: number,
  lesson: Lesson,
  options: { baseBuilding?: boolean } = {},
) {
  const training = mode === 4;
  if (training && worldOf(blocks).id !== "crossing")
    blocks = createMap("crossing");
  const player = army === 1 ? 1 : 0;
  const g = new Battle(
    blocks,
    player,
    level,
    Math.random,
    mode !== 1 && (!training || lesson !== "infantry"),
    mode === 2 || (training && (lesson === "supply" || lesson === "recovery")),
    mode === 5,
    [army === 2 ? 2 : army === 1 ? worldOf(blocks).allies : 0, 1],
  );
  g.annihilation = mode === 3;
  g.tutorial = training ? 0 : -1;
  if (training) {
    g.level = 0;
    if (lesson === "armor") beginCourse(g);
    if (lesson === "supply") beginSupplyCourse(g);
    if (lesson === "transport") beginTransportCourse(g);
    if (lesson === "recovery") beginRecoveryCourse(g);
  }
  if (options.baseBuilding && !training) enableBase(g);
  return g;
}
