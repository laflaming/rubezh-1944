import * as T from "three";
// Alpha-tested clusters keep the canopy perforated at strategic distances.
export function foliage() {
  let c = document.createElement("canvas");
  c.width = c.height = 256;
  let ctx = c.getContext("2d")!,
    seed = 431;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 100; i++) {
    let a = rnd() * 6.28,
      r = Math.sqrt(rnd()) * 102,
      x = 128 + r * Math.sin(a),
      y = 128 + r * Math.cos(a);
    let light = 110 + 85 * rnd() + 0.38 * (128 - y);
    for (let j = 0; j < 65; j++) {
      let k = rnd() * 6.28,
        d = rnd() * 23,
        b = Math.floor(light + rnd() * 64 - 32);
      ctx.fillStyle = "rgb(" + b + "," + b + "," + b + ")";
      ctx.beginPath();
      ctx.ellipse(
        x + Math.cos(k) * d,
        y + Math.sin(k) * d,
        2 + rnd() * 4,
        1 + rnd() * 2,
        k,
        0,
        7,
      );
      ctx.fill();
    }
  }
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  return new T.MeshLambertMaterial({
    map,
    alphaTest: 0.43,
    side: T.DoubleSide,
  });
}
