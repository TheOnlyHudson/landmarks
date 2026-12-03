/**
 * Vancouver Public Library, Central Branch, Library Square (350 West
 * Georgia Street; Moshe Safdie with DA Architects + Planners, 1993-95;
 * Level 9 and rooftop garden by Cornelia Oberlander, 2018) — procedural
 * geometry, CC0-1.0, no textures.
 * bun generators/van-central-library.ts
 *
 * Writes two levels of detail in one frame:
 *  - models/van-central-library.glb, the low model (budget 5,000);
 *  - models/van-central-library.detail.glb, drawn from zoom 16: a spandrel
 *    at every storey of the arcades, solid piers and lintels with their
 *    returns, mullions in the glazing, the federal tower's windows per
 *    storey, the open tail of the concourse wall, and the roof garden's
 *    planters and trees.
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * centroid of the OSM outline way/37111640 (49.2797008, -123.1155414),
 * frame turned to bearing 45 so the downtown grid lies on the axes: +y is
 * north-east (West Georgia Street, the federal tower), +x south-east
 * (Homer Street), -y south-west (Robson Street and the plaza at the
 * concourse wall's tip).
 *
 * What is drawn: everything inside the library outline way/37111640, which
 * OSM draws around the library and the 21-storey federal office tower
 * together (the tower's parts 360440473-479 all lie inside it), so the
 * tower is included, at OSM's heights.
 *
 * Identity, in order: the free-standing elliptical wall wrapping the west
 * of the library like the Colosseum, buff precast concrete arcades seven
 * storeys high over a double-height colonnade, with an open arcade of
 * empty frames at the top against the sky; the second curved arcade wall
 * on the east that encloses the glass-roofed concourse and rises to a tall
 * leaning end at the plaza; the nine-storey rectangular library block
 * inside, its 2018 rooftop garden; the buff federal office tower behind,
 * with its curved face to the library.
 *
 * Evidence
 *  - plan and heights: OSM, all tagged: outline way/37111640; the
 *    elliptical wall's three strips way/360440469 (west), way/360440468
 *    (south), way/360440470 (north), 40 m; the gallery ring and concourse
 *    way/360440471 (30 m); the library block way/360440472 (38 m) and its
 *    wider lower storeys way/360440480 (34 m); the tower's parts
 *    way/360440473 (60 m), 474 (80 m), 475 (70 m), 476 (86 m), 477 (86 m,
 *    stone), 478 (86 m), 479 (80 m, glass). The ellipse is fitted to the
 *    three strips: centre (-8.2, -5.1), semi-axes 34.6 by 46.4 m, from
 *    48 degrees round the west to 313 degrees.
 *  - published: nine storeys, the free-standing elliptical colonnaded wall
 *    with reading areas, a second elliptical wall on the east enclosing
 *    the glass-roofed concourse, the 21-storey federal tower, the 740 m2
 *    rooftop garden opened September 2018 (Wikipedia "Vancouver Public
 *    Library").
 *  - terrain: Mapterhorn z15 falls about 5 m from the north-west of the
 *    block to Homer Street (+x); the model's y = 0 is the low side and the
 *    arcades' storeys follow the ground, G(x) below.
 *  - photos: the arcades' rhythm (a double-height colonnade, six storeys of
 *    square glazed openings, an open top storey), the concourse wall's
 *    rising end and the tower from GoToVan's set (2017-18), Ash-M-Bishop
 *    and Selmo; the roof garden from GoToVan 2018.
 *  - estimated: bay width (4.4 m), pier width (1.5 m), wall depth (3 m),
 *    storey heights; the concourse wall's top, rising from 22 m at its
 *    north end to 42 m at the plaza; the concourse roof.
 *
 * Night: the arcades' glazing and the tower's windows glow (`window`);
 * the precast is floodlit low down (_FLOODLIGHT); the concourse roof is
 * `glass` and stays dark.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Vancouver Public Central Library (37319131610), (23725336608),
 *    (45148686691), (37319134310), (43334878080) .jpg, GoToVan, CC BY 2.0
 *  - Vancouver Public Library Roof Garden 2018.jpg, Vancouver Public
 *    Library Level 9 Expansion 2018.jpg, GoToVan, CC BY 2.0
 *  - Vancouver Public Library - Library Square.jpg, Vancouver Public
 *    Library - Central Library Entrance.jpg, Ash-M-Bishop, CC0
 *  - Vancouver Public Library Central Branch.jpg, Selmo, CC BY-SA 3.0
 *  - Vancouver Library Square July 2004.jpg, CC BY-SA 3.0
 * No commercial imagery, no 3D tiles; no lidar in Canada.
 *
 * Doubts: the inner faces of the ring and the light wells are simplified;
 * the federal tower's facades are drawn as plain precast grids; the
 * concourse wall's profile is estimated from two street photos.
 *
 * Flicker fix: the colonnade's glazing stands at the back of its openings,
 * on the ellipse's inner line, where OSM puts the gallery ring's outer
 * wall too (within a few cm either side); the ring's corners there are set
 * back to stand at least 0.35 m behind the glass (setBack). On the detail
 * model the lintels' back faces lay in the glass's plane; where the glass
 * is behind them they have none, and glazing that would run into a lintel
 * stops under it.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { type XY, walls, cap, inset, panel } from './chi-aon-center'

const ID = 'van-central-library'
const ANCHOR: [number, number] = [49.2797008, -123.1155414]
const BEARING = 45

/** Ground over the model's lowest point, falling toward Homer Street (+x). */
const G = (x: number) => Math.max(0, Math.min(5, (5 * (30 - x)) / 70))

const lit = (p: V3, n: V3) => (n[2] < 0.5 && p[2] < 20 ? 0.8 : 0)
const PRECAST = { ...finish('vpl-precast', 0xc9ae98), floodlight: lit }
const WIN = PALETTE.window
const GLASS = PALETTE.glass
const ROOF = PALETTE.roof
const GARDEN = finish('vpl-garden', 0x8fa27a)

type Q = { pc: Part; win: Part; glass: Part; roof: Part; green: Part }

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

/** A quad wound to face away from `ref`. */
function quadAway(p: Part, a: V3, b: V3, c: V3, d: V3, ref: V3) {
  const n = crs(sub(b, a), sub(c, a)), m: V3 = [(a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4, (a[2] + b[2] + c[2] + d[2]) / 4]
  if (dot(n, sub(m, ref)) >= 0) p.quad(a, b, c, d)
  else p.quad(a, d, c, b)
}
/**
 * A six-sided block between an outer edge (o0→o1) and an inner edge (i0→i1)
 * in plan, from z0 to z1; `faces` picks which sides to draw (front, back,
 * ends, top, bottom).
 */
function block(p: Part, o0: XY, o1: XY, i0: XY, i1: XY, z0: number, z1: number, faces = 'fbetd') {
  const P = (v: XY, z: number): V3 => [v[0], v[1], z]
  const c: V3 = [(o0[0] + o1[0] + i0[0] + i1[0]) / 4, (o0[1] + o1[1] + i0[1] + i1[1]) / 4, (z0 + z1) / 2]
  if (faces.includes('f')) quadAway(p, P(o0, z0), P(o1, z0), P(o1, z1), P(o0, z1), c)
  if (faces.includes('b')) quadAway(p, P(i0, z0), P(i1, z0), P(i1, z1), P(i0, z1), c)
  if (faces.includes('e')) {
    quadAway(p, P(o0, z0), P(i0, z0), P(i0, z1), P(o0, z1), c)
    quadAway(p, P(o1, z0), P(i1, z0), P(i1, z1), P(o1, z1), c)
  }
  if (faces.includes('t')) quadAway(p, P(o0, z1), P(o1, z1), P(i1, z1), P(i0, z1), c)
  if (faces.includes('d')) quadAway(p, P(o0, z0), P(o1, z0), P(i1, z0), P(i0, z0), c)
}

/**
 * An arcade wall along a path: `at(s)` gives the outer and inner plan
 * points at arc position s (0..L). Piers at every bay boundary run full
 * height; between them, lintels (spandrels) at the given levels; glazing
 * set at the back of the openings below `glazedTo`; the top storey open.
 */
function arcade(q: Q, at: (s: number) => [XY, XY], L: number, o: {
  pitch: number; pier: number; base: (s: number) => number; top: (s: number) => number
  levels: (s: number) => number[]; glazedTo: (s: number) => number; D: boolean
}) {
  const n = Math.max(1, Math.round(L / o.pitch)), step = L / n, hp = o.pier / 2
  for (let k = 0; k <= n; k++) {
    const s = k * step, a = Math.max(0, s - hp), b = Math.min(L, s + hp)
    const [oa, ia] = at(a), [ob, ib] = at(b)
    const top = o.top(s)
    block(q.pc, oa, ob, ia, ib, 0, top, o.D ? 'fbet' : (k === 0 || k === n ? 'fbet' : 'fbt'))
  }
  for (let k = 0; k < n; k++) {
    const s0 = k * step + hp, s1 = (k + 1) * step - hp, sm = (k + 0.5) * step
    const top = Math.min(o.top(k * step), o.top((k + 1) * step))
    const [o0, i0] = at(s0), [o1, i1] = at(s1)
    const lv = o.levels(sm).filter((z) => z < top - 1.2)
    // glazing at the back of the openings, from the ground to glazedTo,
    // stopped under any lintel it would run into
    let gz = Math.min(o.glazedTo(sm), top - 1.0)
    for (const z of lv) if (z < gz && gz < z + 1.3) gz = z
    // lintels: no back face where the glazing is behind them (it lay in the glass's plane)
    for (const z of lv) block(q.pc, o0, o1, i0, i1, z, z + 1.3, o.D ? (z + 1.3 <= gz + 1e-6 && gz > o.base(sm) + 1 ? 'ftd' : 'fbtd') : 'ft')
    // the coping over the bay
    block(q.pc, o0, o1, i0, i1, top - 1.0, top, 'fbtd')
    if (gz > o.base(sm) + 1) {
      const P = (v: XY, z: number): V3 => [v[0], v[1], z]
      const ref: V3 = [(i0[0] + i1[0]) / 2 + (i0[0] + i1[0] - o0[0] - o1[0]) / 2, (i0[1] + i1[1]) / 2 + (i0[1] + i1[1] - o0[1] - o1[1]) / 2, 0]
      quadAway(q.win, P(i0, 0), P(i1, 0), P(i1, gz), P(i0, gz), [ref[0], ref[1], gz / 2])
      if (o.D) {
        // a mullion down the middle of each opening
        const m0: XY = [(i0[0] + i1[0]) / 2, (i0[1] + i1[1]) / 2]
        const t: XY = [(i1[0] - i0[0]), (i1[1] - i0[1])], tl = Math.hypot(t[0], t[1])
        const u: XY = [t[0] / tl * 0.09, t[1] / tl * 0.09], nn: XY = [(o0[0] + o1[0]) / 2 - m0[0], (o0[1] + o1[1]) / 2 - m0[1]], nl = Math.hypot(nn[0], nn[1])
        const w: XY = [nn[0] / nl * 0.15, nn[1] / nl * 0.15]
        block(q.pc, [m0[0] - u[0] + w[0], m0[1] - u[1] + w[1]], [m0[0] + u[0] + w[0], m0[1] + u[1] + w[1]], [m0[0] - u[0], m0[1] - u[1]], [m0[0] + u[0], m0[1] + u[1]], o.base(sm), gz, 'fe')
      }
    }
  }
}

/** Resample a polyline to an arc-length function, with an inner line `d` to the left (or right). */
function pathOf(pts: XY[], d: number, left: boolean) {
  const seg: number[] = [0]
  for (let i = 1; i < pts.length; i++) seg.push(seg[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
  const L = seg[seg.length - 1]
  const at = (s: number): [XY, XY] => {
    let i = 1
    while (i < pts.length - 1 && seg[i] < s) i++
    const t = (s - seg[i - 1]) / (seg[i] - seg[i - 1] || 1)
    const a = pts[i - 1], b = pts[i], p: XY = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    // a smoothed normal from the neighbouring points
    const pa = pts[Math.max(0, i - 2)], pb = pts[Math.min(pts.length - 1, i + 1)]
    const dx = pb[0] - pa[0], dy = pb[1] - pa[1], l = Math.hypot(dx, dy) || 1
    const nrm: XY = left ? [-dy / l, dx / l] : [dy / l, -dx / l]
    return [p, [p[0] + nrm[0] * d, p[1] + nrm[1] * d]]
  }
  return { at, L }
}

const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const ccw = (r: XY[]) => (area(r) > 0 ? r : [...r].reverse())

/** Window bays on every wall of ring r at least minLen long. */
function bays(p: Part, r: XY[], gs: [number, number][], pitch: number, w: number, minLen = 5) {
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < minLen) continue
    const n = Math.max(1, Math.floor((L - 1) / pitch)), off = (L - n * pitch) / 2 + (pitch - w) / 2
    for (let k = 0; k < n; k++) for (const [z0, z1] of gs) panel(p, a, b, off + k * pitch, off + k * pitch + w, z0, z1, 0.05)
  }
}
const groups = (z0: number, z1: number, h: number, f = 0.7): [number, number][] => {
  const out: [number, number][] = []
  for (let z = z0; z + h <= z1 + 0.01; z += h) out.push([z + h * (1 - f) / 2, z + h - h * (1 - f) / 2])
  return out
}
/** A plain mass: walls, a parapet lip and a flat roof of `roof`. */
function mass(q: Q, r: XY[], z1: number, roof: Part) {
  const i = inset(r, 0.5)
  walls(q.pc, r, 0, z1 - 0.5)
  walls(q.pc, r, z1 - 0.5, z1, i)
  cap(roof, i, z1)
}

// ---- plan, from OSM (this frame) ----
const BOX = ccw([[8.0, -35.1], [-22.8, -35.1], [-23.0, 25.3], [7.5, 25.7]])
const BOXLOW = ccw([[12.7, -35.1], [-30.8, -34.9], [-30.5, 25.3], [12.8, 25.9]])
const EAST: XY[] = [[19.4, 33.4], [24.5, 23.3], [30.9, 17.7], [33.3, 6.4], [34.0, -4.8], [32.8, -15.2], [31.3, -23.8], [27.5, -34.4], [23.0, -44.5], [16.9, -53.1], [9.6, -61.0], [1.5, -67.3], [-3.1, -70.7], [-8.2, -73.3]]
const RING = ccw([[19.4, 33.4], [22.2, 27.9], [24.5, 23.3], [28.1, 25.2], [30.9, 17.7], [33.3, 6.4], [34.0, -4.8], [32.8, -15.2], [31.3, -23.8], [27.5, -34.4], [23.0, -44.5], [16.9, -53.1], [9.6, -61.0], [1.5, -67.3], [-3.1, -70.7], [-8.2, -73.3], [-10.0, -70.0], [-4.6, -67.1], [1.1, -63.1], [6.8, -58.6], [11.9, -53.3], [16.2, -48.3], [19.3, -43.0], [16.8, -41.5], [14.4, -40.1], [15.3, -38.8], [11.8, -36.2], [7.6, -40.9], [3.1, -44.3], [-1.5, -46.4], [-6.7, -47.5], [-11.9, -47.5], [-17.3, -46.3], [-21.8, -44.2], [-24.0, -42.4], [-26.1, -40.9], [-29.7, -37.0], [-30.8, -34.9], [-31.6, -33.1], [-34.4, -27.5], [-36.2, -22.7], [-37.4, -17.8], [-38.2, -13.0], [-38.9, -7.9], [-38.8, -2.6], [-38.3, 2.5], [-37.3, 7.7], [-35.8, 12.8], [-34.2, 17.6], [-32.1, 22.8], [-30.5, 25.3], [-29.7, 26.6], [-26.1, 30.4], [-21.8, 34.0], [-17.1, 35.9], [-12.6, 37.0], [-7.3, 37.4], [-1.7, 36.2], [2.4, 34.4], [6.5, 31.5], [11.1, 26.6], [14.8, 29.5], [13.9, 30.8], [16.6, 32.1]])
const TOWER: [XY[], number, boolean][] = [
  [[[22.2, 27.9], [25.7, 29.9], [25.0, 31.4], [26.4, 31.4], [26.3, 43.7], [33.5, 43.8], [33.5, 45.8], [15.7, 46.0], [15.7, 53.7], [8.2, 53.9], [8.1, 72.7], [5.4, 72.6], [5.3, 64.4], [5.0, 54.5], [2.6, 51.8], [8.5, 46.9], [15.0, 39.5], [19.4, 33.4]], 80, false],
  [[[5.3, 64.4], [-7.4, 64.5], [-9.6, 60.1], [-0.8, 54.5], [2.6, 51.8], [5.0, 54.5]], 70, false],
  [[[-7.1, 73.6], [5.4, 73.7], [5.4, 72.6], [5.3, 64.4], [-7.4, 64.5]], 86, false],
  [[[8.0, 73.8], [8.1, 72.7], [8.2, 53.9], [15.7, 53.7], [15.7, 46.0], [33.5, 45.8], [35.4, 45.8], [35.4, 49.5], [35.4, 59.0], [33.7, 59.0], [29.8, 58.8], [20.6, 67.8], [20.6, 72.4], [20.6, 73.9]], 86, false],
  [[[26.3, 43.7], [33.5, 43.8], [35.4, 43.9], [35.4, 36.9], [35.3, 31.2], [26.4, 31.4]], 86, false],
  [[[20.6, 72.4], [23.9, 72.5], [23.9, 74.0], [35.5, 74.1], [35.4, 62.1], [33.7, 62.0], [33.7, 59.0], [29.8, 58.8], [20.6, 67.8]], 80, true],
  [[[28.1, 25.2], [24.5, 23.3], [22.2, 27.9], [25.7, 29.9]], 60, false],
]

// the elliptical colonnade wall: centre, semi-axes, depth, and its arc
const ELL = { cx: -8.2, cy: -5.1, A: 34.6, B: 46.4, d: 3.0, t0: (48 * Math.PI) / 180, t1: (313 * Math.PI) / 180 }
/**
 * The gallery ring's corners that OSM puts on (or a few cm either side of)
 * the colonnade's inner line, where its glazing stands: pulled in so the
 * ring's wall stands at least 0.35 m behind that glass and never on it.
 */
function setBack(r: XY[]): XY[] {
  const { cx, cy, A, B, d, t0, t1 } = ELL, a = A - d, b = B - d
  return r.map(([x, y]) => {
    const u = (x - cx) / a, v = (y - cy) / b, rr = Math.hypot(u, v)
    let t = Math.atan2(v, u); if (t < 0) t += 2 * Math.PI
    if (t < t0 + 0.04 || t > t1 - 0.04) return [x, y] as XY // the arc's ends: in its end piers
    const R = Math.hypot(a * Math.cos(t), b * Math.sin(t)), want = 1 - 0.35 / R
    return rr > want ? ([cx + ((x - cx) * want) / rr, cy + ((y - cy) * want) / rr] as XY) : ([x, y] as XY)
  })
}

function build(D: boolean): Array<{ part: Part; material: Swatch }> {
  const q: Q = { pc: new Part(), win: new Part(), glass: new Part(), roof: new Part(), green: new Part() }

  // ---- the gallery ring and the concourse, 30 m, inside the walls ----
  // (its east edge stands back 8.6 m behind the concourse arcade, so the arcade's openings look into
  // the glazed concourse; the thin south tail of OSM's ring is the arcade wall itself)
  const P8 = pathOf(EAST, 8.6, false)
  const segAt = (i: number) => EAST.slice(0, i + 1).reduce((a, v, k) => (k ? a + Math.hypot(v[0] - EAST[k - 1][0], v[1] - EAST[k - 1][1]) : 0), 0)
  const east8 = EAST.map((_, i) => P8.at(segAt(i))[1]).filter((_, i) => EAST[i][1] > -40)
  const RING2 = ccw([...east8, ...setBack([[15.3, -38.8], [11.8, -36.2], [7.6, -40.9], [3.1, -44.3], [-1.5, -46.4], [-6.7, -47.5], [-11.9, -47.5], [-17.3, -46.3], [-21.8, -44.2], [-24.0, -42.4], [-26.1, -40.9], [-29.7, -37.0], [-30.8, -34.9], [-31.6, -33.1], [-34.4, -27.5], [-36.2, -22.7], [-37.4, -17.8], [-38.2, -13.0], [-38.9, -7.9], [-38.8, -2.6], [-38.3, 2.5], [-37.3, 7.7], [-35.8, 12.8], [-34.2, 17.6], [-32.1, 22.8], [-30.5, 25.3], [-29.7, 26.6], [-26.1, 30.4], [-21.8, 34.0], [-17.1, 35.9], [-12.6, 37.0], [-7.3, 37.4], [-1.7, 36.2], [2.4, 34.4], [6.5, 31.5], [11.1, 26.6], [14.8, 29.5]] as XY[])])
  walls(q.pc, RING2, 0, 29.0)
  cap(q.roof, RING2, 29.0)
  // the ring's glazing toward the concourse
  bays(q.win, RING2, groups(1.0, 28.0, D ? 4.0 : 9.0, 0.8), 4.4, 3.4, 10)

  // ---- the library block: 34 m lower storeys, 38 m block, the rooftop garden ----
  mass(q, BOXLOW, 34 + G(-10), q.roof)
  mass(q, BOX, 38 + G(-8), q.roof)
  {
    const zt = 38 + G(-8)
    // the garden: planted beds over most of the roof, the Level 9 pavilion's glazed front
    const beds: XY[][] = D
      ? [[[-21, -33], [-12, -33], [-12, -20], [-21, -20]], [[-9, -33], [5.5, -33], [5.5, -22], [-9, -22]], [[-21, -16], [-12, -16], [-12, -2], [-21, -2]], [[-21, 6], [-12, 6], [-12, 23], [-21, 23]], [[-8, 10], [5.5, 10], [5.5, 23], [-8, 23]]]
      : [[[-21, -33], [5.5, -33], [5.5, -20], [-21, -20]], [[-21, -16], [-12, -16], [-12, 23], [-21, 23]], [[-8, 10], [5.5, 10], [5.5, 23], [-8, 23]]]
    for (const b of beds) {
      const r = ccw(b)
      walls(q.pc, r, zt, zt + 0.6)
      cap(q.green, r, zt + 0.6)
    }
    if (D) {
      // trees: a dozen small crowns over the beds
      for (const [x, y] of [[-18, -30], [-15, -24], [-5, -30], [1, -26], [-18, -12], [-15, -5], [-18, 10], [-15, 18], [-4, 14], [2, 20]] as XY[]) {
        const r: XY[] = Array.from({ length: 6 }, (_, i) => [x + 1.4 * Math.cos((i / 6) * 2 * Math.PI), y + 1.4 * Math.sin((i / 6) * 2 * Math.PI)])
        walls(q.green, r, zt + 2.2, zt + 4.0)
        cap(q.green, r, zt + 4.0)
        walls(q.pc, r.map(([a, b]) => [x + (a - x) * 0.12, y + (b - y) * 0.12] as XY), zt + 0.6, zt + 2.2)
      }
    }
    // the block's windows: a grid of storey pairs on its free faces above the ring
    bays(q.win, BOX, groups(30.0, zt - 0.6, D ? 4.0 : 8.0, D ? 0.6 : 0.75), 4.4, D ? 2.4 : 3.0, 8)
  }

  // ---- the elliptical colonnade wall, west, 40 m ----
  {
    const { cx, cy, A, B, d, t0, t1 } = ELL
    // arc length by sampling
    const N = 400, sTab: number[] = [0]
    const E = (t: number, k: number): XY => [cx + (A - k) * Math.cos(t), cy + (B - k) * Math.sin(t)]
    for (let i = 1; i <= N; i++) {
      const a = E(t0 + ((t1 - t0) * (i - 1)) / N, 0), b = E(t0 + ((t1 - t0) * i) / N, 0)
      sTab.push(sTab[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]))
    }
    const L = sTab[N]
    const tOf = (s: number) => {
      let i = 1
      while (i < N && sTab[i] < s) i++
      const f = (s - sTab[i - 1]) / (sTab[i] - sTab[i - 1])
      return t0 + ((t1 - t0) * (i - 1 + f)) / N
    }
    const at = (s: number): [XY, XY] => { const t = tOf(s); return [E(t, 0), E(t, d)] }
    const gAt = (s: number) => G(at(s)[0][0])
    arcade(q, at, L, {
      pitch: 4.4, pier: D ? 1.4 : 1.6, D,
      base: gAt,
      top: (s) => 40 + gAt(s),
      // a double-height colonnade, six storeys of 3.9 m, the open top storey from 32.6 m
      levels: (s) => { const g = gAt(s); return [7.8, 12.5, 16.4, 20.3, 24.2, 28.1, 32.0].map((z) => z + g) },
      glazedTo: (s) => 32.0 + gAt(s),
    })
  }

  // ---- the concourse wall, east: an arcade rising to a tall leaning end at the plaza ----
  {
    const { at, L } = pathOf(EAST, 2.6, false)
    // the wall's inner side is toward the library (right of the path as drawn north to south)
    const topAt = (s: number) => 22 + 20 * Math.pow(s / L, 1.6) + G(at(s)[0][0])
    arcade(q, at, L, {
      pitch: 4.4, pier: D ? 1.3 : 1.5, D,
      base: (s) => G(at(s)[0][0]),
      top: topAt,
      levels: (s) => { const g = G(at(s)[0][0]); return [7.8, 13.2, 18.6, 24, 29.4, 34.8].map((z) => z + g) },
      // the tail beyond the concourse (south of y -40) is an open frame
      glazedTo: (s) => (at(s)[0][1] < -40 ? 0 : Math.min(topAt(s) - 4, 26 + G(at(s)[0][0]))),
    })
    // the concourse's glass roof, from the ring's roof down to the wall
    const n = D ? 24 : 12
    const P8b = pathOf(EAST, 8.6, false)
    for (let k = 0; k < n; k++) {
      const s0 = (k / n) * L, s1 = ((k + 1) / n) * L
      const [, a0] = at(s0), [, a1] = at(s1), [, b0] = P8b.at(s0), [, b1] = P8b.at(s1)
      if (b1[1] < -38) continue
      const z0 = Math.min(26.5, topAt(s0) - 1.5), z1 = Math.min(26.5, topAt(s1) - 1.5)
      quadAway(q.glass, [a0[0], a0[1], z0], [a1[0], a1[1], z1], [b1[0], b1[1], 29.0], [b0[0], b0[1], 29.0], [a0[0], a0[1], 0])
    }
  }

  // ---- the federal office tower ----
  for (const [r0, h, glassy] of TOWER) {
    const r = ccw(r0)
    mass(q, r, h, q.roof)
    const gs = groups(30.4, h - 2.0, D ? 3.8 : 3.8 * 3, D ? 0.62 : 0.78)
    bays(q.win, r, gs, glassy ? 2.6 : 3.6, glassy ? 2.2 : (D ? 1.9 : 2.3), 4)
  }

  return [
    { part: q.pc, material: PRECAST },
    { part: q.win, material: WIN },
    { part: q.glass, material: GLASS },
    { part: q.roof, material: ROOF },
    { part: q.green, material: GARDEN },
  ]
}

async function write(file: string, parts: { part: Part; material: Swatch }[], maxTri: number, maxBytes: number) {
  const used = parts.filter((x) => x.part.triangles > 0)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb('Vancouver Public Library, Central Branch', used, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(false), 5000, 250_000)
  await write(`${ID}.detail.glb`, build(true), 40_000, 1536 * 1024)
}
