/**
 * Scotiabank Saddledome, Calgary: procedural, CC0-1.0.
 * bun generators/calgary-saddledome.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/calgary-saddledome.glb: the low model;
 * - models/calgary-saddledome.detail.glb, drawn from zoom 16: a finer
 *   saddle, the roof's cable-grid ribs along the hypar's straight
 *   generators, the west face's round windows, the drum's banding and
 *   rounder towers.
 *
 * Map frame: x east, y north, z up, metres; bearing 0, built in true
 * orientation. The origin is the centre of the round OSM outline
 * way/4397328 (139.5 m across); y = 0 the lowest map ground under it
 * (Mapterhorn z15). The site slopes: the ground rises 8.8 m to the
 * south-west (the west-entrance plaza), so the walls there run into the
 * hill, as STYLE.md asks.
 *
 * 1983, Graham McCourt Architects, structural engineers Jan Bobrowski and
 * Partners: a "reverse hyperbolic paraboloid" roof of 391 lightweight
 * precast panels on a cable net (6 x 6 m), 600 mm thick, spanning an
 * unobstructed 122 m, its edge ring carried on 32 radial columns and
 * held at its two high ends by four A-frames anchored in rock (CPCI
 * project of the month, January 2013; Wikipedia).
 *
 * The roof is drawn as a true hypar, z = z0 + k (u^2 - v^2), u along the
 * high axis, v along the low one, cut by the round edge ring, so the edge
 * rises and falls as cos 2 theta: two high ends (west-south-west and
 * east-north-east) and two low sides (south-south-east and north-north-
 * west), straight generators on the surface.
 *
 * Estimated from photos (scaled from the OSM diameter):
 * - roof edge 22.5 m above y = 0 at the low points, 43.5 m at the high
 *   points (2024 south-east view; 2025 view from the Calgary Tower: both
 *   give 21-22 m and 39-43 m above their ground, which is 0-1 m);
 * - high axis at bearing 245 (the west entrance's drum faces it;
 *   the south-east and north-west views are square to the low points);
 * - edge ring 69.5 m out (OSM), 2.8 m deep; corrugated bowl walls set
 *   in under it, leaning out from r 62.5 at 7 m to r 65.5 under the ring;
 *   32 concrete piers; concourse band at 6.2-8.4 m (5-7.5 m over the
 *   south-east car park, clear of the higher ground on the west); glazed
 *   band at 10-11.6 m;
 * - red stair towers at bearings 80, 160, 210 and 330, the red west-
 *   entrance drum (r 14 m, 18 m tall) at 245, yellow stair cylinders at 270 and 350, the
 *   Saddledome sign (a red loop) on the roof edge at both low points.
 * - colours: white roof, pale grey-beige corrugated walls, light concrete
 *   piers, signal red, signal yellow.
 *
 * Night: the roof edge carries a red light line and the red towers glow
 * (neon-saddledome-red, 2020 night photo); the walls are washed white
 * (_FLOODLIGHT); the concourse glazing is lit (window).
 *
 * Photos (Wikimedia Commons, EVIDENCE):
 * - Scotiabank Saddledome, southeast view 20240819 1.jpg, DXR, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Scotiabank_Saddledome,_southeast_view_20240819_1.jpg
 * - Scotiabank Saddledome, southwest view 20240819 1.jpg, DXR, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Scotiabank_Saddledome,_southwest_view_20240819_1.jpg
 * - Scotiabank Saddledome from Calgary Tower, Calgary, Alberta, 2025-07-14.jpg,
 *   Chris Woodrich, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Scotiabank_Saddledome_from_Calgary_Tower,_Calgary,_Alberta,_2025-07-14.jpg
 * - 2020 Calgary Saddledome night.jpg, AceYYC, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:2020_Calgary_Saddledome_night.jpg
 * Published: CPCI (cpci.ca, project of the month January 2013); Wikipedia
 * "Scotiabank Saddledome". OSM: way/4397328. No lidar in Canada.
 *
 * Fix pass: the edge's red light line is set flush in the fascia (it was a
 * strip laid 5 cm over it); the detail model's cladding ribs are solid
 * bars 0.18 m proud, broken round the round windows; the round windows
 * each sit on one flat facet in a bay between piers, 5 cm off it (see
 * the code); the two entrance canopies by the west drum run into the drum and
 * stand on two posts each instead of hanging free. The glazed band is set
 * in the cladding, which stops above and below it.
 *
 * Doubts: the roof heights and the axis bearing are photo estimates
 * (±2 m, ±10 degrees); the positions of the stair towers and cylinders
 * are read from three views and may be off by 10-15 degrees; the north
 * and east sides are seen only from afar. The arena bowl inside is not
 * modelled (the roof covers it).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'calgary-saddledome'

const R_EDGE = 69.5, EDGE_D = 2.8
const R_WALL_TOP = 65.5, R_WALL_BOT = 62.5
const Z_LOW = 22.5, Z_HIGH = 43.5
const Z0 = (Z_LOW + Z_HIGH) / 2, KR2 = (Z_HIGH - Z_LOW) / 2
const HIGH_BEARING = 245
const TH = ((90 - HIGH_BEARING) * Math.PI) / 180 // math angle of the high axis

const deg = (b: number) => ((90 - b) * Math.PI) / 180 // compass bearing → math angle
/** Roof surface height at (x, y): the hypar. */
const roofZ = (x: number, y: number) => {
  const u = x * Math.cos(TH) + y * Math.sin(TH), v = -x * Math.sin(TH) + y * Math.cos(TH)
  return Z0 + (KR2 / (R_EDGE * R_EDGE)) * (u * u - v * v)
}
const edgeZ = (a: number) => Z0 + KR2 * Math.cos(2 * (a - TH))

type Lod = { seg: number; rings: number; detail: boolean }
const LOW: Lod = { seg: 56, rings: 7, detail: false }
const DETAIL: Lod = { seg: 160, rings: 20, detail: true }

const P = (r: number, a: number, z: number): V3 => [r * Math.cos(a), r * Math.sin(a), z]
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const nrm = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

/** A box on a radial line: centred at bearing b, radius r0..r1, half-width w, z0..z1 (or per-end tops). */
function radialBox(p: Part, b: number, r0: number, r1: number, w: number, z0: number, z1: number, top = true) {
  const a = deg(b), u: [number, number] = [Math.cos(a), Math.sin(a)], v: [number, number] = [-u[1], u[0]]
  const Q = (r: number, s: number, z: number): V3 => [u[0] * r + v[0] * s, u[1] * r + v[1] * s, z]
  const ring = (z: number) => [Q(r0, -w, z), Q(r1, -w, z), Q(r1, w, z), Q(r0, w, z)]
  const lo = ring(z0), hi = ring(z1)
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; p.quad(lo[i], lo[j], hi[j], hi[i]) }
  if (top) p.quad(hi[0], hi[1], hi[2], hi[3])
}
/** An upright cylinder at bearing b, radius rc from the centre. */
function cylinder(p: Part, b: number, rc: number, r: number, z0: number, z1: number, n: number, top: Part = p) {
  const a = deg(b), cx = rc * Math.cos(a), cy = rc * Math.sin(a)
  for (let k = 0; k < n; k++) {
    const t0 = (k / n) * 2 * Math.PI, t1 = ((k + 1) / n) * 2 * Math.PI
    const N = (t: number): V3 => [Math.cos(t), Math.sin(t), 0]
    const A: V3 = [cx + r * Math.cos(t0), cy + r * Math.sin(t0), z0], B: V3 = [cx + r * Math.cos(t1), cy + r * Math.sin(t1), z0]
    const C: V3 = [B[0], B[1], z1], D: V3 = [A[0], A[1], z1]
    p.tri(A, B, C, undefined, undefined, undefined, [N(t0), N(t1), N(t1)])
    p.tri(A, C, D, undefined, undefined, undefined, [N(t0), N(t1), N(t0)])
    top.tri([cx, cy, z1], D, C)
  }
}
/** A tube along a closed polyline (square section, side s). */
function tube(p: Part, pts: V3[], s: number) {
  const n = pts.length
  for (let i = 0; i < n; i++) {
    const A = pts[i], B = pts[(i + 1) % n], d = nrm(sub(B, A))
    let u = crs(d, [0, 0, 1]); if (Math.hypot(...u) < 1e-3) u = [1, 0, 0]
    u = nrm(u); const v = nrm(crs(u, d))
    const at = (c: V3, a: number, b: number): V3 => [c[0] + (u[0] * a + v[0] * b) * s / 2, c[1] + (u[1] * a + v[1] * b) * s / 2, c[2] + (u[2] * a + v[2] * b) * s / 2]
    const sec: [number, number][] = [[1, 1], [-1, 1], [-1, -1], [1, -1]]
    for (let k = 0; k < 4; k++) {
      const [a0, b0] = sec[k], [a1, b1] = sec[(k + 1) % 4]
      p.quad(at(A, a0, b0), at(A, a1, b1), at(B, a1, b1), at(B, a0, b0))
      p.quad(at(B, a0, b0), at(B, a1, b1), at(A, a1, b1), at(A, a0, b0))
    }
  }
}

function build(L: Lod) {
  const roof = new Part(), clad = new Part(), conc = new Part(), red = new Part(), yellow = new Part(), win = new Part()
  const S = L.seg
  const A = (k: number) => (k / S) * 2 * Math.PI

  // --- Roof surface: polar grid cut by the edge ring, a hair above the rim.
  const RIM_IN = R_EDGE - 1.2
  for (let k = 0; k < S; k++) {
    const a0 = A(k), a1 = A(k + 1)
    for (let i = 0; i < L.rings; i++) {
      const r0 = (RIM_IN * i) / L.rings, r1 = (RIM_IN * (i + 1)) / L.rings
      const p = (r: number, a: number): V3 => { const x = r * Math.cos(a), y = r * Math.sin(a); return [x, y, roofZ(x, y)] }
      if (i === 0) roof.tri(p(0, 0), p(r1, a0), p(r1, a1))
      else roof.quad(p(r0, a0), p(r1, a0), p(r1, a1), p(r0, a1))
    }
  }
  // --- Edge ring: a white lip from the roof out to the fascia, the fascia,
  // a red light line along it, and the soffit back to the wall.
  for (let k = 0; k < S; k++) {
    const a0 = A(k), a1 = A(k + 1)
    const ri = (r: number, a: number, dz = 0): V3 => { const x = r * Math.cos(a), y = r * Math.sin(a); return [x, y, roofZ(x, y) + dz] }
    const e0 = edgeZ(a0), e1 = edgeZ(a1)
    // lip (roof material, rising 0.3 m to the rim)
    roof.quad(ri(RIM_IN, a0), P(R_EDGE - 0.3, a0, e0 + 0.3), P(R_EDGE - 0.3, a1, e1 + 0.3), ri(RIM_IN, a1))
    conc.quad(P(R_EDGE - 0.3, a0, e0 + 0.3), P(R_EDGE, a0, e0), P(R_EDGE, a1, e1), P(R_EDGE - 0.3, a1, e1 + 0.3))
    // fascia: concrete, then the red line, then concrete
    conc.quad(P(R_EDGE, a0, e0 - 1.0), P(R_EDGE, a1, e1 - 1.0), P(R_EDGE, a1, e1), P(R_EDGE, a0, e0))
    // (the red line is set flush in the fascia, not laid over it)
    red.quad(P(R_EDGE, a0, e0 - 1.5), P(R_EDGE, a1, e1 - 1.5), P(R_EDGE, a1, e1 - 1.0), P(R_EDGE, a0, e0 - 1.0))
    conc.quad(P(R_EDGE, a0, e0 - EDGE_D), P(R_EDGE, a1, e1 - EDGE_D), P(R_EDGE, a1, e1 - 1.5), P(R_EDGE, a0, e0 - 1.5))
    // soffit, sloping up and in to the wall top
    conc.quad(P(R_WALL_TOP, a0, e0 - EDGE_D - 0.6), P(R_WALL_TOP, a1, e1 - EDGE_D - 0.6), P(R_EDGE, a1, e1 - EDGE_D), P(R_EDGE, a0, e0 - EDGE_D))
  }

  // --- Bowl walls: corrugated cladding leaning out, base glazing, concourse.
  const Z_CON = 8.4
  for (let k = 0; k < S; k++) {
    const a0 = A(k), a1 = A(k + 1)
    const t0 = edgeZ(a0) - EDGE_D - 0.6, t1 = edgeZ(a1) - EDGE_D - 0.6
    // glazed band near the foot of the cladding, set in it on its own
    // slope: the cladding stops above and below it, nothing behind it
    const g = (z: number, t: number) => R_WALL_BOT + (R_WALL_TOP - R_WALL_BOT) * ((z - Z_CON) / (t - Z_CON))
    clad.quad(P(R_WALL_BOT, a0, Z_CON), P(R_WALL_BOT, a1, Z_CON), P(g(10, t1), a1, 10), P(g(10, t0), a0, 10))
    win.quad(P(g(10, t0), a0, 10), P(g(10, t1), a1, 10), P(g(11.6, t1), a1, 11.6), P(g(11.6, t0), a0, 11.6))
    clad.quad(P(g(11.6, t0), a0, 11.6), P(g(11.6, t1), a1, 11.6), P(R_WALL_TOP, a1, t1), P(R_WALL_TOP, a0, t0))
    // concourse band: a concrete ring 6.2-8.4 m standing out to r 66
    conc.quad(P(66, a0, 6.2), P(66, a1, 6.2), P(66, a1, Z_CON), P(66, a0, Z_CON))
    conc.quad(P(66, a0, Z_CON), P(66, a1, Z_CON), P(R_WALL_BOT, a1, Z_CON), P(R_WALL_BOT, a0, Z_CON))
    conc.quad(P(66, a1, 6.2), P(66, a0, 6.2), P(R_WALL_BOT - 1, a0, 6.2), P(R_WALL_BOT - 1, a1, 6.2))
    // recessed ground storey: glazing and service doors, 0-6.2 m
    win.quad(P(R_WALL_BOT - 1, a0, 0), P(R_WALL_BOT - 1, a1, 0), P(R_WALL_BOT - 1, a1, 6.2), P(R_WALL_BOT - 1, a0, 6.2))
  }
  // 32 radial piers, leaning with the wall, from the ground to the soffit.
  for (let k = 0; k < 32; k++) {
    const b = (k / 32) * 360 + 360 / 64
    const a = deg(b), u: [number, number] = [Math.cos(a), Math.sin(a)], v: [number, number] = [-u[1], u[0]]
    const top = edgeZ(a) - EDGE_D - 0.4, w = 1.0, d = 0.9
    const Q = (r: number, s: number, z: number): V3 => [u[0] * r + v[0] * s, u[1] * r + v[1] * s, z]
    const rb = R_WALL_BOT, rt = R_WALL_TOP
    const outer = [Q(rb + d, -w, Z_CON), Q(rb + d, w, Z_CON), Q(rt + d, w, top), Q(rt + d, -w, top)]
    const inner = [Q(rb - 0.1, -w, Z_CON), Q(rb - 0.1, w, Z_CON), Q(rt - 0.1, w, top), Q(rt - 0.1, -w, top)]
    conc.quad(outer[0], outer[1], outer[2], outer[3])
    conc.quad(inner[0], outer[0], outer[3], inner[3])
    conc.quad(outer[1], inner[1], inner[2], outer[2])
    // the pier continues down through the concourse as a column
    radialBox(conc, b, R_WALL_BOT - 1.0, R_WALL_BOT + 0.6, 0.7, 0, 6.2, false)
  }

  // --- Red stair towers, the west-entrance drum, yellow cylinders.
  const towerSeg = L.detail ? 24 : 12
  for (const [b, h] of [[80, 21], [160, 19], [210, 23], [330, 21]] as [number, number][]) {
    radialBox(red, b, 60, 74, 6, 0, h)
    radialBox(conc, b, 59.8, 74.3, 6.3, h, h + 0.8) // pale cap, as in the photos
  }
  cylinder(red, 245, 68, 14, 0, 18, towerSeg * 2, conc)
  for (const b of [270, 350]) cylinder(yellow, b, 70.5, 3.5, 0, 27, towerSeg, conc)
  if (L.detail) {
    // A pale band round the drum's top and its entrance canopy.
    cylinder(conc, 245, 68, 14.15, 16.8, 18, towerSeg * 2)
    // (at 13 degrees off the drum's axis, so their inner ends run into it)
    for (const b of [245 - 13, 245 + 13]) {
      radialBox(conc, b, 70, 79, 9, 12, 12.8)
      // two posts under its outer corners
      const a = deg(b), u: [number, number] = [Math.cos(a), Math.sin(a)], v: [number, number] = [-u[1], u[0]]
      for (const s0 of [-8.5, 8.5]) {
        const Q = (r: number, s: number, z: number): V3 => [u[0] * r + v[0] * s, u[1] * r + v[1] * s, z]
        const c = [Q(78.1, s0 - 0.25, 0), Q(78.6, s0 - 0.25, 0), Q(78.6, s0 + 0.25, 0), Q(78.1, s0 + 0.25, 0)]
        for (let i = 0; i < 4; i++) { const A1 = c[i], B1 = c[(i + 1) % 4]; conc.quad(A1, B1, [B1[0], B1[1], 12], [A1[0], A1[1], 12]) }
      }
    }
  }

  // --- Saddledome sign: a red loop standing on the edge at both low points.
  for (const b of [155, 335]) {
    const a = deg(b), u: [number, number] = [Math.cos(a), Math.sin(a)], v: [number, number] = [-u[1], u[0]]
    const n = L.detail ? 48 : 24, pts: V3[] = []
    const rS = R_EDGE - 3.5, mz = roofZ(u[0] * rS, u[1] * rS)
    for (let i = 0; i < n; i++) {
      // A figure-of-eight swirl standing upright on the edge, 26 m wide and
      // 4.4 m tall, its crossing over the mast.
      const t = (i / n) * 2 * Math.PI
      const s = 13 * Math.cos(t), h = 3.0 + 2.2 * Math.sin(2 * t)
      const x = u[0] * rS + v[0] * s, y = u[1] * rS + v[1] * s
      pts.push([x, y, Math.max(roofZ(x, y), mz) + h])
    }
    tube(red, pts, L.detail ? 1.0 : 1.3)
    // its mast
    const m: V3 = [u[0] * (R_EDGE - 3.5), u[1] * (R_EDGE - 3.5), 0]
    radialBox(red, b, R_EDGE - 3.9, R_EDGE - 3.1, 0.4, roofZ(m[0], m[1]), roofZ(m[0], m[1]) + 7.5)
  }

  if (L.detail) {
    // Roof ribs along the hypar's two families of straight generators
    // (the cable net, drawn every 12 m: every second cable).
    const cu = Math.cos(TH), su = Math.sin(TH)
    for (const fam of [1, -1]) {
      for (let c = -60; c <= 60; c += 12) {
        // Generator lines of z = k(u^2 - v^2): u - v = c and u + v = c.
        const pts: V3[] = []
        for (let t = -80; t <= 80; t += 4) {
          const uu = (t + c) / 2, vv = fam * (t - c) / 2
          const x = uu * cu - vv * su, y = uu * su + vv * cu
          if (Math.hypot(x, y) > RIM_IN - 0.5) continue
          pts.push([x, y, roofZ(x, y) + 0.08])
        }
        for (let i = 0; i < pts.length - 1; i++) {
          const A1 = pts[i], B1 = pts[i + 1], d = nrm(sub(B1, A1)), side = nrm(crs(d, [0, 0, 1]))
          const w = 0.18
          roof.quad([A1[0] - side[0] * w, A1[1] - side[1] * w, A1[2]], [A1[0] + side[0] * w, A1[1] + side[1] * w, A1[2]], [B1[0] + side[0] * w, B1[1] + side[1] * w, B1[2]], [B1[0] - side[0] * w, B1[1] - side[1] * w, B1[2]])
        }
      }
    }
    // Round windows on the west face (two rows, as on the west entrance).
    // Each sits on one flat facet of the faceted cladding: in the bay
    // between two piers, on the facet beside the bay's centre line, its
    // corners laid on that facet's own two triangles and 5 cm out along
    // their normals (it was drawn on the true curve, three facets wide,
    // straddling the piers in places, up to 0.12 m off and 3 degrees out).
    const RW = 1.1, wins: { a: number; z: number }[] = []
    for (const [z, bays] of [[24, [225, 236.25, 247.5, 258.75, 270]], [33, [236.25, 247.5, 258.75]]] as [number, number[]][]) {
      for (const b of bays) {
        const k = Math.floor(deg(b) / (2 * Math.PI / S) + 1e-6), a0 = A(k), a1 = A(k + 1)
        const t0 = edgeZ(a0) - EDGE_D - 0.6, t1 = edgeZ(a1) - EDGE_D - 0.6
        if (z + RW > Math.min(t0, t1) - 1) continue
        // the facet's upper cladding quad, as drawn above: triangles (p, q, r) and (p, r, d)
        const g = (zz: number, t: number) => R_WALL_BOT + (R_WALL_TOP - R_WALL_BOT) * ((zz - Z_CON) / (t - Z_CON))
        const pa = P(g(11.6, t0), a0, 11.6), pb = P(g(11.6, t1), a1, 11.6), pc = P(R_WALL_TOP, a1, t1), pd = P(R_WALL_TOP, a0, t0)
        const T = [[pa, pb, pc], [pa, pc, pd]]
        const am = (a0 + a1) / 2, nf: V3 = [Math.cos(am), Math.sin(am), 0], e = nrm(sub(P(1, a1, 0), P(1, a0, 0)))
        const lean = Math.atan((R_WALL_TOP - R_WALL_BOT) / ((t0 + t1) / 2 - Z_CON))
        const hit = (sx: number, zz: number): V3 => {
          // a ray out along the facet's normal from inside, onto whichever triangle it meets
          const O: V3 = [nf[0] * 50 + e[0] * sx, nf[1] * 50 + e[1] * sx, zz]
          for (const [A0, B0, C0] of T) {
            const e1 = sub(B0, A0), e2 = sub(C0, A0), pv = crs(nf, e2), det = e1[0] * pv[0] + e1[1] * pv[1] + e1[2] * pv[2]
            const tv = sub(O, A0), uu = (tv[0] * pv[0] + tv[1] * pv[1] + tv[2] * pv[2]) / det
            const qv = crs(tv, e1), vv = (nf[0] * qv[0] + nf[1] * qv[1] + nf[2] * qv[2]) / det
            if (uu < -1e-6 || vv < -1e-6 || uu + vv > 1 + 1e-6) continue
            const d = (e2[0] * qv[0] + e2[1] * qv[1] + e2[2] * qv[2]) / det, n = nrm(crs(e1, e2))
            return [O[0] + nf[0] * d + n[0] * 0.05, O[1] + nf[1] * d + n[1] * 0.05, O[2] + n[2] * 0.05]
          }
          throw new Error('round window off its facet')
        }
        const n = 12, ring: V3[] = []
        for (let i = 0; i < n; i++) { const t = (i / n) * 2 * Math.PI; ring.push(hit(RW * Math.cos(t), z + RW * Math.sin(t) * Math.cos(lean))) }
        for (let i = 1; i < n - 1; i++) win.tri(ring[0], ring[i], ring[i + 1])
        wins.push({ a: am, z })
      }
    }
    // Vertical ribs of the corrugated cladding, every third of a bay;
    // broken where a round window sits under them.
    for (let k = 0; k < 96; k++) {
      if (k % 3 === 0) continue
      const a = ((k + 0.5) / 96) * 2 * Math.PI + deg(360 / 64) - deg(0)
      const top = edgeZ(a) - EDGE_D - 0.8
      const u: [number, number] = [Math.cos(a), Math.sin(a)], v: [number, number] = [-u[1], u[0]]
      const Q = (r: number, s: number, z: number): V3 => [u[0] * r + v[0] * s, u[1] * r + v[1] * s, z]
      const rz = (z: number) => R_WALL_BOT + (R_WALL_TOP - R_WALL_BOT) * ((z - Z_CON) / (top - Z_CON))
      // Solid ribs standing 0.18 m proud.
      const w = 0.2, o = 0.18
      const cuts = wins.filter((q) => Math.abs(Math.atan2(Math.sin(q.a - a), Math.cos(q.a - a))) * R_WALL_TOP < RW + w + 0.3).map((q) => [q.z - RW - 0.3, q.z + RW + 0.3]).sort((x, y) => x[0] - y[0])
      let z0 = Z_CON
      for (const [c0, c1] of [...cuts, [top, top]]) {
        const z1 = Math.min(c0, top)
        if (z1 > z0 + 0.1) {
          clad.quad(Q(rz(z0) + o, -w, z0), Q(rz(z0) + o, w, z0), Q(rz(z1) + o, w, z1), Q(rz(z1) + o, -w, z1))
          clad.quad(Q(rz(z0), -w, z0), Q(rz(z0) + o, -w, z0), Q(rz(z1) + o, -w, z1), Q(rz(z1), -w, z1))
          clad.quad(Q(rz(z0) + o, w, z0), Q(rz(z0), w, z0), Q(rz(z1), w, z1), Q(rz(z1) + o, w, z1))
          if (z1 < top) clad.quad(Q(rz(z1) + o, -w, z1), Q(rz(z1) + o, w, z1), Q(rz(z1), w, z1), Q(rz(z1), -w, z1))
          if (z0 > Z_CON) clad.quad(Q(rz(z0), -w, z0), Q(rz(z0), w, z0), Q(rz(z0) + o, w, z0), Q(rz(z0) + o, -w, z0))
        }
        z0 = Math.max(z0, c1)
      }
    }
  }

  const wallLit = (p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : 0.8)
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: roof, material: { ...PALETTE.trim, color: 0xf2f1ec } },
    { part: clad, material: { ...finish('saddledome-cladding', 0xaea89d), floodlight: wallLit } },
    { part: conc, material: { ...finish('saddledome-concrete', 0xe6e1d6), floodlight: wallLit } },
    { part: red, material: finish('neon-saddledome-red', 0xc8423a) },
    { part: yellow, material: finish('saddledome-yellow', 0xe2b83a) },
    { part: win, material: PALETTE.window },
  ]
  return parts
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const used = parts.filter(x => x.part.triangles > 0)
  const triangles = used.reduce((t, { part }) => t + part.triangles, 0)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Scotiabank Saddledome', used, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: Z_HIGH + 0.3,
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(LOW), 5000, 250_000)
  await write(`${ID}.detail.glb`, build(DETAIL), 40_000, 1536 * 1024)
}
