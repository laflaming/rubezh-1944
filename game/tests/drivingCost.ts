import { tank, drive } from "../src/armor";
import { order } from "../src/units";
import { createMap } from "../src/maps";
import { pt, slot } from "../src/map";
import { hullRadius, type Chassis } from "../src/weapons";
import { vehicleObstacles } from "../src/mobility";
const rows = [];
for (const world of ["crossing", "farmland", "railway"] as const) {
  const blocks = createMap(world),
    templates = [];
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
        (army === 1 && kind === "destroyer")
      )
        continue;
      const from = slot(
          pt(0.13, 20.27),
          vehicleObstacles(blocks, kind),
          [],
          hullRadius(kind),
        ),
        s = tank(0, 4, from.x, from.z, kind, army);
      order(s, pt(0, -15), blocks);
      templates.push(s);
    }
  for (let batch = 0; batch < 9; batch++) {
    const cars = structuredClone(templates),
      before = process.cpuUsage(),
      start = performance.now();
    for (let tick = 0; tick < 240; tick++)
      for (const s of cars) drive(s, blocks, [s], 0.05);
    const cpu = process.cpuUsage(before);
    if (batch)
      rows.push({
        world,
        batch,
        calls: 240 * cars.length,
        cpuMs: (cpu.user + cpu.system) / 1000,
        wallMs: performance.now() - start,
      });
  }
}
console.log(JSON.stringify(rows));
