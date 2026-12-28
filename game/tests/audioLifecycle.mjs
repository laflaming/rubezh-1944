import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const probe = process.argv.includes("--probe"),
  wk = process.argv.includes("--webkit");
const b = wk
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    });
try {
  const p = await b.newPage({
      viewport: { width: 740, height: 360 },
      hasTouch: true,
      isMobile: true,
    }),
    errors = [];
  p.setDefaultTimeout(60000);
  p.on("pageerror", (e) => errors.push(e.message));
  await p.addInitScript(() => {
    localStorage.setItem(
      "rubezh.preferences.v1",
      JSON.stringify({ quality: 0, muted: false }),
    );
    const Native = window.AudioContext;
    window.audioContexts = [];
    window.audioNodes = { source: 0, gain: 0, pan: 0, started: 0 };
    function track(node, kind) {
      window.audioNodes[kind]++;
      let closed = false;
      const disconnect = node.disconnect.bind(node);
      node.disconnect = (...args) => {
        if (!closed) {
          closed = true;
          window.audioNodes[kind]--;
        }
        return disconnect(...args);
      };
      return node;
    }
    window.AudioContext = class extends Native {
      createBufferSource() {
        const node = track(super.createBufferSource(), "source");
        const start = node.start.bind(node);
        node.start = (...a) => {
          window.audioNodes.started++;
          return start(...a);
        };
        return node;
      }
      createGain() {
        return track(super.createGain(), "gain");
      }
      createStereoPanner() {
        return track(super.createStereoPanner(), "pan");
      }
      constructor(...a) {
        super(...a);
        window.audioContexts.push(this);
      }
    };
  });
  await p.goto(
    (process.env.GAME_URL ?? "http://localhost:3004") + "?profile=1",
  );
  await p.waitForSelector("#boot", { state: "detached" });
  const audio = () =>
    p.evaluate(() =>
      window.audioContexts.map((c) => ({
        state: c.state,
        time: c.currentTime,
      })),
    );
  console.log(JSON.stringify({ kind: "initial", audio: await audio() }));
  await p.tap("#new");
  await p.waitForFunction(() => window.frameCosts.at(-1)?.[5] > 0.4);
  await p.waitForFunction(() => window.audioContexts[0]?.state === "running");
  await p.waitForFunction(() => window.audioNodes.started > 0);
  console.log(JSON.stringify({ kind: "running", audio: await audio() }));
  const clean = async () => {
    const nodes = await p.evaluate(() => window.audioNodes);
    console.log(JSON.stringify({ kind: "nodes", ...nodes }));
    if (!probe)
      assert.deepEqual(
        { source: nodes.source, gain: nodes.gain, pan: nodes.pan },
        { source: 0, gain: 1, pan: 0 },
      );
  };
  await p.tap("#pause");
  await p.waitForTimeout(500);
  const paused = await audio();
  await p.waitForTimeout(500);
  const later = await audio();
  console.log(JSON.stringify({ kind: "paused", paused, later }));
  if (!probe) {
    assert.equal(later[0].state, "suspended");
    assert.equal(later[0].time, paused[0].time);
  }
  await clean();
  await p.tap("#resume");
  await p.waitForFunction(() => window.audioContexts[0]?.state === "running");
  await p.tap("#pause");
  await p.tap("#resume");
  await p.tap("#pause");
  await p.waitForTimeout(400);
  console.log(JSON.stringify({ kind: "fastPause", audio: await audio() }));
  if (!probe) assert.equal((await audio())[0].state, "suspended");
  await clean();
  // Muting in the paused menu must not wake the context on resume.
  await p.tap("#mute");
  await p.tap("#resume");
  await p.waitForTimeout(300);
  if (!probe) assert.equal((await audio())[0].state, "suspended");
  await p.tap("#pause");
  await p.tap("#mute");
  if (!probe) assert.equal((await audio())[0].state, "suspended");
  for (let i = 0; i < 4; i++) {
    await p.tap("#new");
    await p.waitForFunction(
      () =>
        window.audioContexts[0]?.state === "running" &&
        window.audioNodes.source > 0,
    );
    await p.tap("#pause");
    await p.waitForFunction(
      () => window.audioContexts[0]?.state === "suspended",
    );
    await clean();
  }
  await p.tap("#resume");
  await p.waitForFunction(() => window.audioContexts[0]?.state === "running");
  await p.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  await p.waitForFunction(() => window.audioContexts[0]?.state === "suspended");
  await clean();
  assert.equal((await audio()).length, 1);
  await p.screenshot({
    path: `reports/audio79-${wk ? "webkit" : "chromium"}.png`,
  });
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      kind: "summary",
      engine: wk ? "webkit" : "chromium",
      errors,
    }),
  );
} finally {
  await b.close();
}
