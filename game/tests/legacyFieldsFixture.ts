import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { newMatch } from "../src/modes";
import { bindWorld, worlds } from "../src/worlds";
import { createMap } from "../src/maps";
import type { Block } from "../src/map";
import { snapshot } from "../src/save";
const old = JSON.parse(
  readFileSync(new URL("./fixtures/worlds043.json", import.meta.url), "utf8"),
) as { layouts: Record<"valley" | "forest", Block[]> };
const data = Object.fromEntries(
  (["valley", "forest"] as const).map((id) => {
    const g = newMatch(
        bindWorld(structuredClone(old.layouts[id]), id),
        1,
        1,
        2,
        "infantry",
      ),
      w = worlds[id],
      save = snapshot(g, {
        x: 0,
        z: -w.hub + 4,
        zoom: 46,
        yaw: 0.27,
        selected: [2],
        fog: new Uint8Array(w.fog ** 2),
      });
    return [
      id,
      {
        save: {
          ...save,
          view: { ...save.view, fog: Array.from(save.view.fog) },
        },
        fresh: createMap(id),
      },
    ];
  }),
);
mkdirSync("reports", { recursive: true });
writeFileSync("reports/legacyFields75.json", JSON.stringify(data));
