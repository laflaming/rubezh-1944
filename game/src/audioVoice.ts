/** A playing sound owns its whole graph until it ends or is cancelled. */
export function createVoice(
  ctx: AudioContext,
  buffer: AudioBuffer,
  destination: AudioNode,
  loop: boolean,
  released: () => void,
) {
  const source = ctx.createBufferSource(),
    gain = ctx.createGain(),
    pan = ctx.createStereoPanner();
  let closed = false;
  function finish(stop: boolean) {
    if (closed) return;
    closed = true;
    source.onended = null;
    if (stop) source.stop();
    source.disconnect();
    gain.disconnect();
    pan.disconnect();
    released();
  }
  source.buffer = buffer;
  source.loop = loop;
  gain.gain.value = 0;
  source.connect(gain).connect(pan).connect(destination);
  source.onended = () => finish(false);
  source.start();
  return { source, gain, pan, dispose: () => finish(true) };
}
