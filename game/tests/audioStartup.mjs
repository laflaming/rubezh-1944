import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const wk = process.argv.includes("--webkit");
const b = wk
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    });
try {
  for (const mode of ["enabled", "muted", "blocked"]) {
    const context = await b.newContext({
      viewport: { width: 740, height: 360 },
      hasTouch: true,
      isMobile: true,
    });
    const p = await context.newPage(),
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    p.setDefaultTimeout(60000);
    await p.addInitScript((mode) => {
      localStorage.setItem(
        "rubezh.preferences.v1",
        JSON.stringify({ quality: 0, muted: mode === "muted" }),
      );
      const probe = (window.audioProbe = {
          attempts: 0,
          suspended: 0,
          resumed: 0,
          ctx: null,
          mix: null,
          allow: mode !== "blocked",
        }),
        Native = window.AudioContext;
      window.AudioContext = new Proxy(Native, {
        construct(target, args) {
          probe.attempts++;
          if (!probe.allow)
            throw new DOMException(
              "Intentional audio startup failure",
              "NotAllowedError",
            );
          const ctx = Reflect.construct(target, args);
          probe.ctx = ctx;
          const gain = ctx.createGain.bind(ctx);
          ctx.createGain = () => {
            const result = gain();
            probe.mix ??= result;
            return result;
          };
          for (const [method, key] of [
            ["suspend", "suspended"],
            ["resume", "resumed"],
          ]) {
            const original = ctx[method].bind(ctx);
            ctx[method] = () => {
              probe[key]++;
              return original();
            };
          }
          return ctx;
        },
      });
    }, mode);
    await p.goto(process.env.GAME_URL ?? "http://localhost:3000");
    await p.waitForSelector("#boot", { state: "detached" });
    const before = await p.evaluate(() => {
      const a = window.audioProbe;
      return {
        attempts: a.attempts,
        resumed: a.resumed,
        state: a.ctx?.state,
        gain: a.mix?.gain.value,
      };
    });
    assert.equal(before.attempts, mode === "muted" ? 0 : 1);
    assert.equal(before.resumed, 0);
    if (mode === "enabled") {
      assert(["suspended", "interrupted"].includes(before.state));
      assert.equal(before.gain, 0);
    }
    await p.tap("#new");
    await p.waitForFunction(() => document.querySelector("#menu").hidden);
    if (mode === "enabled")
      await p.waitForFunction(() => window.audioProbe.ctx.state === "running");
    else
      assert.equal(
        await p.evaluate(() => window.audioProbe.attempts),
        mode === "muted" ? 0 : 2,
      );
    await p.tap("#pause");
    if (mode === "muted") await p.tap("#mute");
    if (mode === "blocked")
      await p.evaluate(() => {
        window.audioProbe.allow = true;
      });
    await p.tap("#resume");
    await p.waitForFunction(() => window.audioProbe.ctx?.state === "running");
    const after = await p.evaluate(() => {
      const a = window.audioProbe;
      return {
        attempts: a.attempts,
        suspended: a.suspended,
        resumed: a.resumed,
        state: a.ctx.state,
        ru: document.documentElement.lang,
      };
    });
    assert.equal(after.attempts, mode === "blocked" ? 3 : 1);
    assert.equal(after.suspended, 1);
    assert.equal(after.ru, "ru");
    assert.deepEqual(errors, []);
    console.log(
      b.browserType().name(),
      mode,
      JSON.stringify({ before, after }),
    );
    await context.close();
  }
} finally {
  await b.close();
}
