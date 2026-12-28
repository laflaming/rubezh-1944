// Stable priority order preserves the previous A* tie behaviour.
export class MinHeap<T extends { f: number }> {
  private items: { value: T; serial: number }[] = [];
  private serial = 0;
  get length() {
    return this.items.length;
  }
  private less(
    a: { value: T; serial: number },
    b: { value: T; serial: number },
  ) {
    return (
      a.value.f < b.value.f || (a.value.f === b.value.f && a.serial < b.serial)
    );
  }
  push(value: T) {
    const item = { value, serial: this.serial++ },
      a = this.items;
    let i = a.length;
    a.push(item);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.less(item, a[p])) break;
      a[i] = a[p];
      i = p;
    }
    a[i] = item;
  }
  pop(): T {
    const a = this.items,
      first = a[0],
      last = a.pop()!;
    if (a.length) {
      let i = 0;
      while (i * 2 + 1 < a.length) {
        let c = i * 2 + 1;
        if (c + 1 < a.length && this.less(a[c + 1], a[c])) c++;
        if (!this.less(a[c], last)) break;
        a[i] = a[c];
        i = c;
      }
      a[i] = last;
    }
    return first.value;
  }
}
