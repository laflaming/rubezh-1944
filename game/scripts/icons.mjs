import { chromium } from "playwright";
import { readFile, writeFile } from "node:fs/promises";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const p = await browser.newPage();
  const svg = await readFile("public/emblem.svg", "base64");
  for (const s of [192, 512]) {
    const buf = await p.evaluate(
      async ({ s, svg }) => {
        let image = new Image();
        image.src = "data:image/svg+xml;base64," + svg;
        await image.decode();
        let c = document.createElement("canvas");
        c.width = c.height = s;
        c.getContext("2d").drawImage(image, 0, 0, s, s);
        return c.toDataURL().split(",")[1];
      },
      { s, svg },
    );
    await writeFile("public/badge-" + s + ".png", Buffer.from(buf, "base64"));
  }
} finally {
  await browser.close();
}
