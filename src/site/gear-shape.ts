// The gear from the team's LinkedIn banners: a hub ring, six spokes, each spoke ending
// in a fork that opens outward. One description, two renderers: three.js extrudes it
// (GearScene.tsx), the SVG line art strokes it (GearLine.tsx).

export const GEAR = {
  hubOuter: 1.0,
  hubInner: 0.52,
  armFrom: 0.82,
  armWidth: 0.4,
  forkAt: 2.3, // distance of the fork's centre from the hub centre
  forkOuter: 0.66,
  forkInner: 0.36,
  forkGap: 1.15, // radians of the opening, centred on the outward direction
  arms: 6,
};

const r2 = (n: number) => Math.round(n * 100) / 100;

/** SVG path data for each part, in gear units, centred on 0,0. */
export function gearPaths(): string[] {
  const g = GEAR;
  const out: string[] = [];
  // hub ring as two arcs with an even-odd hole
  const ring = (r: number) => `M ${r2(r)} 0 A ${r2(r)} ${r2(r)} 0 1 0 ${r2(-r)} 0 A ${r2(r)} ${r2(r)} 0 1 0 ${r2(r)} 0 Z`;
  out.push(ring(g.hubOuter) + " " + ring(g.hubInner));
  for (let i = 0; i < g.arms; i++) {
    const a = (i / g.arms) * Math.PI * 2;
    const c = Math.cos(a), s = Math.sin(a);
    const rot = (x: number, y: number) => `${r2(x * c - y * s)} ${r2(x * s + y * c)}`;
    const w = g.armWidth / 2;
    const armTo = g.forkAt - g.forkInner * 0.9;
    out.push(`M ${rot(g.armFrom, -w)} L ${rot(armTo, -w)} L ${rot(armTo, w)} L ${rot(g.armFrom, w)} Z`);
    const a0 = g.forkGap / 2, a1 = Math.PI * 2 - g.forkGap / 2;
    const pt = (r: number, t: number) => rot(g.forkAt + r * Math.cos(t), r * Math.sin(t));
    out.push(
      `M ${pt(g.forkOuter, a0)} A ${g.forkOuter} ${g.forkOuter} 0 1 1 ${pt(g.forkOuter, a1)} ` +
        `L ${pt(g.forkInner, a1)} A ${g.forkInner} ${g.forkInner} 0 1 0 ${pt(g.forkInner, a0)} Z`,
    );
  }
  return out;
}
