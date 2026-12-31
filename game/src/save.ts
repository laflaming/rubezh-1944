import { bindSmoke } from "./fieldEngineering";
import type { Report } from "./recon";
import { Battle } from "./combat";
import { bindWorld, worlds } from "./worlds";
export type ViewState = {
  x: number;
  z: number;
  yaw: number;
  zoom: number;
  selected: number[];
  groups?: number[][];
  reports?: Report[];
  fog: Uint8Array;
};
// Save data contains plain records, arrays and the byte fog map.
// Detach synchronously before opening IndexedDB or returning a loaded battle.
function copyData<T>(value: T): T {
  if (value instanceof Uint8Array) return value.slice() as T;
  if (Array.isArray(value)) return value.map(copyData) as T;
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, copyData(item)]),
    ) as T;
  return value;
}
export function snapshot(g: Battle, view: ViewState) {
  const { random, ...state } = g;
  return copyData({
    schema: g.armies.includes(2) || g.worldId !== "crossing" ? 2 : 1,
    state,
    view,
    at: Date.now(),
  });
}
export type Save = ReturnType<typeof snapshot>;
export function restore(data: Save) {
  const world = worlds[data.state?.worldId ?? "crossing"];
  if (
    !world ||
    (data.schema !== 1 && data.schema !== 2) ||
    !Array.isArray(data.state?.squads) ||
    !data.state.blocks?.length ||
    data.view.fog.length !== world.fog * world.fog ||
    data.state.winner !== -1
  )
    throw new Error("Несовместимое сохранение");
  const state = copyData(data.state);
  const g = new Battle(state.blocks);
  Object.assign(g, state);
  bindWorld(g.blocks, g.worldId);
  bindSmoke(g.blocks, g.fieldEngineering?.smoke ?? []);
  if (g.supply) g.supply.worldId ??= g.worldId;
  for (const s of g.squads) {
    s.army ??= g.armies[s.team];
    s.axis ??= s.men[s.gunner]?.angle ?? (s.team ? 0 : Math.PI);
    s.morale ??= 1;
    s.regroupUntil ??= 0;
    // Legacy games stored the belt delay on the operator alone.
    const operator = s.men[s.gunner];
    s.beltTime ??=
      s.mg && s.belt === 24 && operator?.reload > 0
        ? Math.max(0, operator.cool)
        : 0;
    s.strength ??= s.men.filter((m) => m.hp > 0).length;
    s.byRush ??= false;
    s.bounding ??= false;
    s.leg ??= 0;
    s.wave ??= 0;
    s.stance ??= 0;
    s.entry ??= 1;
    s.inside ??= false;
    for (const m of s.men) {
      m.covering ??= false;
      m.fireteam ??= s.men.indexOf(m) % 2;
      m.pose ??= 0;
      m.alert ??= 0;
      m.fatigue ??= 0;
    }
  }
  return g;
}
let db: Promise<IDBDatabase> | undefined;
function database() {
  if (db) return db;
  const pending = new Promise<IDBDatabase>((resolve, reject) => {
    let failed = false;
    const req = indexedDB.open("pereprava", 1);
    const fail = (reason: unknown) => {
      failed = true;
      reject(reason);
    };
    req.onupgradeneeded = () => req.result.createObjectStore("matches");
    req.onsuccess = () => {
      const conn = req.result;
      // A blocked request can succeed after its caller has already retried.
      if (failed) {
        conn.close();
        return;
      }
      const invalidate = () => {
        if (db === pending) db = undefined;
      };
      conn.onversionchange = () => {
        conn.close();
        invalidate();
      };
      conn.onclose = invalidate;
      resolve(conn);
    };
    req.onerror = () => fail(req.error);
    req.onblocked = () => fail(new Error("Хранилище занято"));
  });
  db = pending;
  void pending.catch(() => {
    if (db === pending) db = undefined;
  });
  return pending;
}
export async function storeMatch(slot: string, value: Save) {
  const conn = await database();
  await new Promise<void>((ok, fail) => {
    const tx = conn.transaction("matches", "readwrite");
    tx.oncomplete = () => ok();
    tx.onabort = () => fail(tx.error);
    tx.objectStore("matches").put(value, slot);
  });
}
export async function readMatch(slot: string) {
  const conn = await database();
  return new Promise<Save | undefined>((ok, fail) => {
    const req = conn.transaction("matches").objectStore("matches").get(slot);
    req.onsuccess = () => ok(req.result);
    req.onerror = () => fail(req.error);
  });
}
