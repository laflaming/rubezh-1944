import test from "node:test";
import assert from "node:assert/strict";
import { createVoice } from "../src/audioVoice";
function fixture(loop = false) {
  const nodes: any[] = [];
  function node() {
    const n: any = {
      connected: [],
      disconnects: 0,
      stops: 0,
      starts: 0,
      gain: { value: 1 },
      connect(to: any) {
        this.connected.push(to);
        return to;
      },
      disconnect() {
        this.disconnects++;
      },
      start() {
        this.starts++;
      },
      stop() {
        this.stops++;
      },
    };
    nodes.push(n);
    return n;
  }
  const ctx = {
    createBufferSource: node,
    createGain: node,
    createStereoPanner: node,
  } as unknown as AudioContext;
  const destination = {} as AudioNode,
    buffer = {} as AudioBuffer;
  let releases = 0;
  const voice = createVoice(ctx, buffer, destination, loop, () => releases++);
  return { nodes, voice, destination, buffer, releases: () => releases };
}
test("finished one-shot releases its entire graph without stopping an ended source", () => {
  const f = fixture(),
    [s, g, p] = f.nodes;
  assert.equal(s.buffer, f.buffer);
  assert.equal(s.starts, 1);
  assert.deepEqual(s.connected, [g]);
  assert.deepEqual(g.connected, [p]);
  assert.deepEqual(p.connected, [f.destination]);
  const ended = s.onended;
  ended();
  f.voice.dispose();
  ended();
  assert.equal(f.releases(), 1);
  assert.equal(s.stops, 0);
  assert.equal(s.onended, null);
  assert.deepEqual(
    f.nodes.map((n) => n.disconnects),
    [1, 1, 1],
  );
});
test("cancelling a motor or ambience loop stops and disconnects it once", () => {
  const f = fixture(true),
    s = f.nodes[0],
    ended = s.onended;
  assert.equal(s.loop, true);
  f.voice.dispose();
  f.voice.dispose();
  ended();
  assert.equal(s.stops, 1);
  assert.equal(f.releases(), 1);
  assert.deepEqual(
    f.nodes.map((n) => n.disconnects),
    [1, 1, 1],
  );
});
test("a queued old ending cannot release a replacement sound", () => {
  const old = fixture(),
    queued = old.nodes[0].onended;
  old.voice.dispose();
  const next = fixture();
  queued();
  assert.equal(old.releases(), 1);
  assert.equal(next.releases(), 0);
  assert.deepEqual(
    next.nodes.map((n) => n.disconnects),
    [0, 0, 0],
  );
  next.nodes[0].onended();
  assert.equal(next.releases(), 1);
});
