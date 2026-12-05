/**
 * Royal Bank Plaza (200 Bay St; WZMH Architects, North Tower 1976, South
 * Tower 1979) — procedural geometry, CC0-1.0.
 * bun generators/tor-royal-bank-plaza.ts
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * area-weighted centroid of the two OSM tower outlines (43.6465152,
 * -79.3800272), frame turned to bearing 343.7 (Toronto's street grid).
 *
 * Identity, in order: two gold-glass towers on opposite corners of the
 * block, each a right triangle in plan; their outer faces folded into a
 * deep sawtooth of projecting bays; the stepped crowns, highest at each
 * tower's right-angle corner and stepping down bay by bay toward the
 * acute ends; the tall tan granite blades standing full height at the four
 * acute ends; the 12-storey glass banking-hall atrium filling the gap
 * between the towers' long sides.
 *
 * Evidence
 *  - plan: the OSM outlines themselves, way/27767624 (North Tower) and
 *    way/27767625 (South Tower), traced bay by bay, simplified to 0.3 m.
 *    They show the sawtooth legs (a 2.3 m fold every ~12.5 m with two 1.6 m
 *    folds between), the staircase hypotenuse facing the atrium, and the
 *    small wedges at the acute ends, which are the granite blades.
 *  - heights (published, Wikipedia "Royal Bank Plaza"): South Tower 180 m,
 *    41 floors; North Tower 114 m (infobox; the text says 112), 26 floors.
 *    These are taken at the high corner of each crown.
 *  - crowns: Payne's telephoto of the South Tower from the south (2025)
 *    shows the south face's top rising about 2 floors from the blade end to
 *    the south-east corner and the east face falling in two-floor steps to
 *    the north-east blade; Liu (2025) and the 2022 photo show the same on
 *    the North Tower beside its blade; the CN Tower view (Ken Lund) shows the
 *    terraced roofs. Drawn as eight terraces parallel to the hypotenuse,
 *    dropping 20 m (South) and 14 m (North) from the right-angle corner to
 *    the acute ends: drops estimated from those photos (+-1 floor a step).
 *  - blades: tan granite (published: "tan granite accents"), full height,
 *    their tops sloping up to the outer tip, 2-3 m above the glass (Liu).
 *  - atrium: plan from OSM way/151519194 (glass, operator Oxford), the
 *    parallelogram between the hypotenuses with folded east and west end
 *    walls. Height 40 m, a compromise: OSM tags it 22 m / 5 levels; it is
 *    commonly described as a 12-storey atrium; scaling Liu's and the 2022
 *    photo (verticals corrected) against the North Tower gives 26-47 m
 *    depending on the assumed distances. Blue-grey glass in a dark steel
 *    frame (all photos).
 *  - base: double-height entry "recessed and covered in dark-tinted glass"
 *    (published); 8 m.
 *  - colour: gold glass (gold-coated, published) sampled from Payne and
 *    Liu, pulled to the palette's lightness.
 *
 * Night: offices glow (the gold glass is the window material); the atrium
 * glass stays dark; the entry glows.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Royal Bank Plaza 2025-05-24.jpg, JK Liu, CC BY-SA 4.0 (from Bay St)
 *  - Royal Bank Plaza South Tower, September 13 2025.jpg, Dillan Payne,
 *    CC BY-SA 4.0 (from the south, over Union Station)
 *  - Royal Bank Plaza 2022.jpeg, Canmenwalker, CC BY 4.0
 *  - Royal Bank Plaza from north-east.jpg, Ajsdecepida, CC BY-SA 3.0
 *  - Royal Bank Plaza, Toronto, Ontario (29889523112).jpg, Ken Lund,
 *    CC BY-SA 2.0 (from the CN Tower: roofs, atrium roof, blades)
 *  - Royal Bank Plaza Toronto.jpg, Danielle Scott, CC BY-SA 2.0 (folds)
 *  - Royal Bank Plaza, Toronto, Canada.jpg, Francisco Diez, CC BY 2.0
 * No commercial imagery, no 3D tiles; no lidar in Canada.
 *
 * Doubts: the size of each crown step and the atrium's height are photo
 * estimates, the atrium's height most of all (22-47 m); its sloped, stepped
 * top is drawn flat. The terraces
 * are taken parallel to the hypotenuse; the real steps follow the folds.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { type XY, walls, cap, inset } from './chi-aon-center'

const GOLD = { ...PALETTE.window, color: 0xc4974f }
const BAND = finish('rbp-gold-band', 0x8e6a36)
const GRANITE = finish('rbp-granite', 0xd8cbb2)
const GLASS = { ...PALETTE.glass, color: 0x5e8a8b }
const FRAME = finish('rbp-frame', 0x5d6168)
const ROOF = PALETTE.roof

// OSM rings in this frame (counter-clockwise), from way/27767624 and way/27767625.
const NORTH: XY[] = [[-38.05, 50.88], [-36.59, 49.27], [-37.9, 48.01], [-36.57, 46.5], [-39.55, 43.35], [-36.56, 40.3], [-37.94, 38.81], [-36.28, 36.98], [-37.79, 35.52], [-36.32, 34.02], [-39.51, 30.93], [-36.22, 27.84], [-37.75, 26.19], [-36.29, 24.64], [-37.73, 23.01], [-36.32, 21.58], [-39.28, 18.54], [-35.89, 15.28], [-37.57, 13.76], [-36.19, 12.38], [-37.56, 10.96], [-36.18, 9.45], [-39.33, 6.18], [-38.0, 4.67], [-34.9, 8.18], [-32.98, 6.13], [-33.81, 4.98], [-33.74, -0.42], [-32.51, -0.54], [-31.71, 0.26], [-28.89, 3.14], [-24.51, 7.59], [-24.42, 9.4], [-22.94, 9.53], [-22.72, 10.86], [-21.58, 11.0], [-21.29, 12.45], [-19.32, 12.47], [-19.07, 14.67], [-17.6, 14.75], [-17.56, 16.09], [-16.29, 16.25], [-15.96, 17.5], [-12.36, 18.14], [-12.44, 21.47], [-10.94, 21.94], [-10.62, 23.33], [-9.41, 23.11], [-9.12, 24.73], [-7.1, 24.74], [-6.89, 26.95], [-5.54, 26.77], [-5.38, 28.54], [-4.18, 28.58], [-4.27, 29.92], [-0.73, 30.33], [-0.27, 33.88], [1.38, 33.66], [1.42, 35.31], [2.6, 35.31], [3.0, 37.1], [4.88, 36.78], [5.11, 39.1], [6.38, 39.08], [6.6, 40.58], [7.94, 40.49], [8.18, 42.25], [9.37, 41.95], [13.64, 46.62], [15.68, 48.85], [17.28, 50.38], [17.35, 52.29], [12.05, 52.13], [11.15, 51.31], [9.47, 53.17], [12.34, 56.1], [11.15, 57.38], [7.87, 54.24], [6.31, 55.96], [4.81, 54.24], [3.52, 55.77], [1.81, 54.16], [-1.28, 57.33], [-4.31, 53.9], [-6.09, 55.48], [-7.51, 53.85], [-9.05, 55.65], [-10.52, 54.03], [-13.71, 57.14], [-16.75, 53.92], [-17.48, 54.56], [-18.31, 55.27], [-19.99, 53.71], [-21.4, 55.45], [-23.01, 53.91], [-24.54, 55.47], [-26.22, 57.18], [-29.22, 53.86], [-30.76, 55.55], [-32.09, 53.81], [-33.72, 55.47], [-35.24, 53.82], [-38.47, 56.92], [-39.8, 55.5], [-36.54, 52.41]]
const SOUTH: XY[] = [[26.02, 10.51], [22.27, 6.73], [21.6, 6.98], [21.53, 4.6], [20.1, 4.59], [19.91, 3.11], [18.54, 3.27], [18.53, 1.54], [16.26, 1.41], [16.25, -0.93], [14.85, -0.64], [14.64, -2.43], [13.28, -2.21], [13.08, -3.94], [9.53, -4.01], [9.51, -7.88], [8.09, -7.65], [8.03, -9.36], [6.53, -9.17], [6.44, -10.74], [4.4, -10.76], [4.32, -13.14], [2.74, -13.05], [2.78, -14.59], [1.34, -14.42], [1.06, -16.24], [-2.16, -16.22], [-2.48, -19.88], [-3.76, -19.82], [-4.14, -21.5], [-5.37, -21.5], [-5.68, -23.2], [-7.59, -23.14], [-7.69, -25.19], [-9.23, -25.36], [-9.64, -26.96], [-10.67, -26.91], [-11.03, -28.58], [-12.99, -28.26], [-13.22, -29.32], [-16.53, -33.08], [-19.2, -36.1], [-19.34, -37.58], [-13.96, -37.33], [-13.35, -36.62], [-11.33, -38.4], [-14.36, -41.49], [-11.33, -44.45], [-12.67, -46.04], [-11.19, -47.54], [-12.81, -49.13], [-11.46, -50.45], [-14.32, -53.29], [-13.0, -54.63], [-10.1, -51.69], [-8.72, -53.05], [-7.14, -51.6], [-5.64, -53.19], [-4.0, -51.64], [-1.33, -54.37], [2.04, -51.41], [3.42, -53.15], [5.04, -51.56], [6.39, -53.0], [7.91, -51.48], [11.01, -54.46], [13.86, -51.56], [15.41, -52.86], [16.96, -51.55], [18.31, -52.94], [20.08, -51.54], [21.82, -53.07], [23.38, -54.44], [26.2, -51.52], [27.49, -52.81], [29.0, -51.57], [30.33, -52.91], [32.19, -51.43], [35.16, -54.28], [36.15, -53.16], [33.35, -50.41], [34.94, -48.75], [33.12, -47.22], [34.59, -45.6], [33.33, -44.11], [36.0, -41.3], [33.17, -38.36], [34.62, -36.69], [33.16, -35.11], [34.65, -33.67], [33.14, -32.01], [34.72, -30.57], [35.99, -29.1], [33.03, -26.09], [34.38, -24.72], [33.05, -23.1], [34.59, -21.76], [32.96, -20.1], [35.89, -17.05], [32.92, -14.19], [34.36, -12.66], [32.89, -11.13], [34.28, -9.54], [32.93, -8.22], [35.86, -5.17], [32.75, -2.12], [34.25, -0.66], [32.82, 1.02], [34.33, 2.53], [32.93, 3.94], [35.69, 6.89], [34.38, 8.24], [31.55, 5.37], [29.95, 6.89], [30.62, 7.45], [30.7, 13.07], [29.11, 13.63]]

const ATRIUM: XY[] = [[9.37, 41.95], [8.18, 42.25], [7.94, 40.49], [6.6, 40.58], [6.38, 39.08], [5.11, 39.1], [4.88, 36.78], [3.0, 37.1], [2.6, 35.31], [1.42, 35.31], [1.38, 33.66], [-0.27, 33.88], [-0.73, 30.33], [-4.27, 29.92], [-4.18, 28.58], [-5.38, 28.54], [-5.54, 26.77], [-6.89, 26.95], [-7.1, 24.74], [-9.12, 24.73], [-9.41, 23.11], [-10.62, 23.33], [-10.94, 21.94], [-12.44, 21.47], [-12.36, 18.14], [-15.96, 17.5], [-16.29, 16.25], [-17.56, 16.09], [-17.6, 14.75], [-19.07, 14.67], [-19.32, 12.47], [-21.29, 12.45], [-21.58, 11.0], [-22.72, 10.86], [-22.94, 9.53], [-24.42, 9.4], [-24.51, 7.59], [-28.89, 3.14], [-25.57, 0.08], [-28.51, -2.91], [-25.44, -5.9], [-28.21, -8.72], [-25.11, -11.72], [-28.43, -15.1], [-25.36, -18.08], [-28.62, -21.4], [-19.57, -30.14], [-16.53, -33.08], [-13.22, -29.32], [-12.99, -28.26], [-11.03, -28.58], [-10.67, -26.91], [-9.64, -26.96], [-9.23, -25.36], [-7.69, -25.19], [-7.59, -23.14], [-5.68, -23.2], [-5.37, -21.5], [-4.14, -21.5], [-3.76, -19.82], [-2.48, -19.88], [-2.16, -16.22], [1.06, -16.24], [1.34, -14.42], [2.78, -14.59], [2.74, -13.05], [4.32, -13.14], [4.4, -10.76], [6.44, -10.74], [6.53, -9.17], [8.03, -9.36], [8.09, -7.65], [9.51, -7.88], [9.53, -4.01], [13.08, -3.94], [13.28, -2.21], [14.64, -2.43], [14.85, -0.64], [16.25, -0.93], [16.26, 1.41], [18.53, 1.54], [18.54, 3.27], [19.91, 3.11], [20.1, 4.59], [21.53, 4.6], [21.6, 6.98], [22.27, 6.73], [26.02, 10.51], [23.8, 12.71], [26.85, 15.81], [25.43, 17.19], [23.85, 18.73], [26.87, 21.81], [23.77, 24.81], [26.88, 27.99], [23.37, 31.4], [26.34, 34.43], [13.64, 46.62]]

/** V folds along the line a→b (exclusive of b): bays `pitch` long, apexes `depth` out along n. */
function folds(a: XY, b: XY, n: XY, depth: number, pitch: number): XY[] {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(L / pitch)), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], p = L / k
  const out: XY[] = []
  for (let i = 0; i < k; i++) {
    out.push([a[0] + u[0] * i * p, a[1] + u[1] * i * p])
    out.push([a[0] + u[0] * (i + 0.5) * p + n[0] * depth, a[1] + u[1] * (i + 0.5) * p + n[1] * depth])
  }
  return out
}
// Low-model plans: the OSM blades kept, the legs redrawn as regular folds (one per ~6 m,
// 2.2 m deep: the OSM legs average a 2.3 m fold every 12.5 m with two 1.6 m folds between),
// the stepped hypotenuse (hidden by the atrium) drawn straight.
const NORTH_LOW: XY[] = [
  ...folds([-36.4, 54.0], [-36.4, 6.2], [-1, 0], 2.2, 6.2),
  ...NORTH.slice(22, 31),
  ...NORTH.slice(67, 75),
  ...folds([9.5, 54.0], [-36.4, 54.0], [0, 1], 2.2, 6.2),
]
const SOUTH_LOW: XY[] = [
  ...SOUTH.slice(39, 46),
  ...folds([-12.0, -38.4], [-12.0, -51.6], [-1, 0], 2.0, 6.6),
  ...folds([-12.0, -51.6], [33.1, -51.6], [0, -1], 2.2, 6.2),
  ...folds([33.1, -51.6], [33.1, 6.0], [1, 0], 2.2, 6.2),
  ...SOUTH.slice(110, 117), SOUTH[0],
]

const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const ccw = (r: XY[]) => (area(r) > 0 ? r : [...r].reverse())

/** Drop points closer than tol to the chord of their neighbours. */
function simplify(r: XY[], tol: number): XY[] {
  let out = r.slice(), changed = true
  while (changed) {
    changed = false
    for (let i = 0; i < out.length && out.length > 3; i++) {
      const a = out[(i - 1 + out.length) % out.length], p = out[i], b = out[(i + 1) % out.length]
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
      const d = Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / L
      if (d < tol) { out.splice(i, 1); changed = true; break }
    }
  }
  return out
}

/** Keep the part of ring r where (p - o)·n >= c (Sutherland-Hodgman). */
function clip(r: XY[], o: XY, n: XY, c: number): XY[] {
  const f = (p: XY) => (p[0] - o[0]) * n[0] + (p[1] - o[1]) * n[1] - c
  const out: XY[] = []
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], fa = f(a), fb = f(b)
    if (fa >= 0) out.push(a)
    if ((fa >= 0) !== (fb >= 0)) {
      const t = fa / (fa - fb)
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
    }
  }
  return simplify(out, 0.05)
}

type Tower = { ring: XY[]; low: XY[]; H: number; drop: number; o: XY; n: XY; D: number; blades: XY[][] }

function tower(t: Tower, gold: Part, band: Part, granite: Part, roof: Part, D: boolean) {
  const ENT = 8.0, STEPS = 4, d0 = 4.0, PITCH = (D ? 3 : 4) * (t.H / (t.H > 150 ? 41 : 26)), BH = 1.5
  const r = D ? simplify(t.ring, 0.3) : t.low
  // dark glazed entry, recessed 1 m, and the soffit over it
  const rec = inset(r, 1.0)
  walls(band, rec, 0, ENT)
  for (let i = 0; i < r.length; i++) {
    const j = (i + 1) % r.length
    gold.quad([r[i][0], r[i][1], ENT], [rec[i][0], rec[i][1], ENT], [rec[j][0], rec[j][1], ENT], [r[j][0], r[j][1], ENT])
  }
  // full plan up to the lowest terrace
  const Z0 = t.H - t.drop
  // glass in three-storey bands between darker gold spandrel bands (non-glowing), so the
  // tower reads as a lit window field at night rather than one block
  let zb = ENT
  walls(band, r, ENT, ENT + BH); zb = ENT + BH
  while (zb + PITCH < Z0) { walls(gold, r, zb, zb + PITCH - BH); walls(band, r, zb + PITCH - BH, zb + PITCH); zb += PITCH }
  walls(gold, r, zb, Z0)
  let prev = r, z = Z0
  for (let k = 1; k <= STEPS; k++) {
    const c = d0 + ((t.D - d0) * (k - 1)) / STEPS
    const p = clip(r, t.o, t.n, c)
    // the roof of the strip this terrace leaves behind: prev minus p, drawn as prev's cap under p's base
    capDiff(roof, prev, z)
    const z1 = Z0 + (t.drop * k) / STEPS
    walls(gold, p, z, z1 - BH)
    walls(band, p, z1 - BH, z1)
    prev = p; z = z1
  }
  capDiff(roof, prev, z)
  // penthouse on the top terrace
  const top = inset(prev, 3.5)
  if (area(top) > 30) { walls(roof, top, z, z + 3.5); cap(roof, top, z + 3.5) }
  // blades: tan granite wedges standing 2.5 m above the high corner, tops sloping up to the tip
  for (const b of t.blades) {
    const ring = ccw(b)
    const zt = t.H - 1.0
    // slope: highest at the outermost point (furthest from the tower's centre)
    const cx = r.reduce((s, p) => s + p[0], 0) / r.length, cy = r.reduce((s, p) => s + p[1], 0) / r.length
    const dist = ring.map(p => Math.hypot(p[0] - cx, p[1] - cy)), dmax = Math.max(...dist), dmin = Math.min(...dist)
    const zOf = (i: number) => zt - 5 * (1 - (dist[i] - dmin) / (dmax - dmin || 1))
    for (let i = 0; i < ring.length; i++) {
      const j = (i + 1) % ring.length
      granite.quad([ring[i][0], ring[i][1], 0], [ring[j][0], ring[j][1], 0], [ring[j][0], ring[j][1], zOf(j)], [ring[i][0], ring[i][1], zOf(i)])
    }
    for (let i = 1; i < ring.length - 1; i++) granite.tri([ring[0][0], ring[0][1], zOf(0)], [ring[i][0], ring[i][1], zOf(i)], [ring[i + 1][0], ring[i + 1][1], zOf(i + 1)])
  }
}

/** A flat roof over ring r at height z (the part not covered by the next terrace is what shows). */
function capDiff(roof: Part, r: XY[], z: number) { cap(roof, r, z) }

/** Push each point of a convex blade ring 0.15 m away from its centre so it covers the glass it overlaps. */
const grow = (r: XY[], d = 0.5): XY[] => {
  const cx = r.reduce((s, p) => s + p[0], 0) / r.length, cy = r.reduce((s, p) => s + p[1], 0) / r.length
  return r.map(([x, y]) => { const l = Math.hypot(x - cx, y - cy) || 1; return [x + ((x - cx) / l) * d, y + ((y - cy) / l) * d] as XY })
}

function build(D: boolean) {
  const gold = new Part(), granite = new Part(), glass = new Part(), frame = new Part(), roof = new Part(), band = new Part()
  const s2 = Math.SQRT1_2
  // North Tower: right angle at the north-west corner, hypotenuse facing south-east.
  tower({
    ring: NORTH, low: NORTH_LOW, H: 114, drop: 18, o: [-31.71, 0.26], n: [-s2, s2], D: 44.7,
    blades: [
      grow([[-33.74, -0.6], [-31.3, 0.3], [-30.6, 2.6], [-33.0, 6.3], [-34.0, 4.9]]),
      grow([[17.45, 52.35], [12.0, 52.2], [11.3, 50.4], [13.6, 46.6], [17.3, 50.3]]),
    ],
  }, gold, band, granite, roof, D)
  // South Tower: right angle at the south-east corner, hypotenuse facing north-west.
  tower({
    ring: SOUTH, low: SOUTH_LOW, H: 180, drop: 26, o: [-13.22, -29.32], n: [s2, -s2], D: 51.9,
    blades: [
      grow([[-19.4, -37.65], [-13.9, -37.4], [-12.6, -35.0], [-14.2, -31.0], [-16.6, -33.1]]),
      grow([[30.75, 13.1], [29.1, 13.7], [25.0, 9.6], [28.6, 6.2], [30.65, 7.4]]),
    ],
  }, gold, band, granite, roof, D)

  // Atrium: the OSM outline way/151519194 between the hypotenuses, its east and west
  // end walls folded like the towers'. 40 m (see header), flat glass roof in a dark frame.
  const AH = 40
  const at = ccw(simplify(ATRIUM, D ? 0.3 : 1.7))
  walls(glass, at, 0, AH - 1.2)
  walls(frame, at, AH - 1.2, AH)
  const ai = inset(at, 0.8)
  for (let i = 0; i < at.length; i++) {
    const j = (i + 1) % at.length
    frame.quad([at[i][0], at[i][1], AH], [at[j][0], at[j][1], AH], [ai[j][0], ai[j][1], AH], [ai[i][0], ai[i][1], AH])
  }
  cap(glass, ai, AH)
  // transoms every three floors (the dark steel frame in Liu's and the 2022 photo)
  const ao = inset(at, -0.06)
  for (let z = 13.3; z < AH - 3; z += 13.3) walls(frame, ao, z - 0.45, z + 0.45)

  return [
    { part: gold, material: GOLD },
    { part: band, material: BAND },
    { part: granite, material: GRANITE },
    { part: glass, material: GLASS },
    { part: frame, material: FRAME },
    { part: roof, material: ROOF },
  ]
}

async function write(file: string, parts: { part: Part; material: Swatch }[], maxTri: number, maxBytes: number) {
  const used = parts.filter(x => x.part.triangles > 0)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb('Royal Bank Plaza', used, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [43.6465152, -79.3800272], bearing: 343.7 })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write('tor-royal-bank-plaza.glb', build(false), 6500, 250_000)
  await write('tor-royal-bank-plaza.detail.glb', build(true), 40_000, 1536 * 1024)
}
