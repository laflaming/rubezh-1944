// Share the pool across visible impacts. Leave room for tracers and vehicle smoke.
export function impactBudget(count: number) {
  return {
    clouds: count ? Math.min(10, Math.floor(80 / count)) : 0,
    fragments: count ? Math.min(9, Math.floor(96 / count)) : 0,
  };
}
