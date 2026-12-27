import { readdir, writeFile, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { serviceWorker } from "./service-worker.mjs";
const files = (await readdir("dist", { recursive: true, withFileTypes: true }))
  .filter((f) => f.isFile() && f.name !== "sw.js")
  .map((f) => f.parentPath.slice(4) + "/" + f.name)
  .sort();
const manifest = await Promise.all(
  files.map(async (file) => [
    file,
    createHash("sha256")
      .update(await readFile("dist" + file))
      .digest("hex"),
  ]),
);
const name =
  "pereprava-" +
  createHash("sha256")
    .update(serviceWorker("", manifest))
    .digest("hex")
    .slice(0, 12);
await writeFile("dist/sw.js", serviceWorker(name, manifest));
