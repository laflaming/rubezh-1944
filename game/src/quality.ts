// Physical pixels. HUD and touch input remain in CSS pixels.
export function pixelRatio(
  level: number,
  width: number,
  height: number,
  dpr: number,
) {
  return Math.min(
    Math.min(dpr, 1.6) * [0.58, 0.85, 1, 1.25][level],
    Math.sqrt([380000, 850000, 1600000, 2600000][level] / (width * height)),
  );
}
export class Adaptive {
  level = 1;
  private samples: number[] = [];
  private elapsed = 0;
  private headroom = 0;
  reset() {
    this.samples.length = 0;
    this.elapsed = this.headroom = 0;
  }
  sample(ms: number) {
    if (ms <= 0 || ms > 500) return false;
    this.samples.push(ms);
    this.elapsed += ms;
    if (this.elapsed < 2200 || this.samples.length < 12) return false;
    const values = this.samples.sort((a, b) => a - b);
    const slow = values[Math.ceil(values.length * 0.9) - 1];
    const mean = this.elapsed / values.length;
    this.elapsed = this.samples.length = 0;
    this.headroom = mean < 18 && slow < 22 ? this.headroom + 1 : 0;
    if (this.level > 0 && (mean > 36 || slow > 54)) {
      this.level--;
      this.reset();
      return true;
    }
    if (this.level < 3 && this.headroom >= 4) {
      this.level++;
      this.reset();
      return true;
    }
    return false;
  }
}
