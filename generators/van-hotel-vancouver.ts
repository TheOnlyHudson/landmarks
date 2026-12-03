/**
 * Fairmont Hotel Vancouver (900 West Georgia Street; John S. Archibald and
 * John Schofield, 1928-39) — procedural geometry, CC0-1.0, no textures.
 * bun generators/van-hotel-vancouver.ts
 *
 * Writes two levels of detail in one frame:
 *  - models/van-hotel-vancouver.glb, the low model (budget 6,500);
 *  - models/van-hotel-vancouver.detail.glb, drawn from zoom 16: window
 *    panels per bay and storey pair between proud stone piers with sill
 *    courses, quoins up every corner, string courses, gargoyle blocks under
 *    the tower's and wings' cornices, stone surrounds on every dormer, more
 *    dormers, hip and ridge rolls on the copper, and the corner finials.
 *  - in both, windows are broad panels grouped three storeys high (two in
 *    the detail model) with the stone left between them as piers and
 *    spandrels; the top-floor row of round arches stays a feature.
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * centroid of the OSM outline way/139571554 (49.2837535, -123.1210873),
 * frame turned to bearing 44.6 so the downtown grid lies on the axes: +y is
 * West Georgia Street (north-east, the forecourt), +x Hornby Street
 * (south-east), -x Burrard Street (north-west).
 *
 * Identity, in order: the very steep blue-green copper hipped roof on the
 * central tower, with rows of copper dormers, two big stone dormer gables
 * on its long faces and the tall stone chimney at its peak; the steep
 * copper pyramids of the turrets where the tower meets the wings; the
 * symmetrical plan, a central tower between two 60 m wings that step down
 * to 40 m at their outer edges, around a low forecourt on Georgia; the grey
 * limestone body, the row of round-arched windows at the top of the tower.
 *
 * Evidence
 *  - plan and heights: OSM, all tagged: outline way/139571554 (15 m, the
 *    base over the whole lot and the forecourt on Georgia); tower
 *    way/360433184 (80 m); roof way/360433185 (80-105 m, hipped,
 *    x -18.4..17.3, y -9.6..11.6); chimney way/361647572 (111 m); wings
 *    way/360433180 and way/360433181 (40 m) with way/360433182 and
 *    way/360433183 (60 m) inside them; the outer pavilions ways
 *    361647573-576 (45 and 50 m); the turret roofs ways 361655262-265
 *    (60-72 m, pyramidal).
 *  - published: 111 m to the tip, 110.6 m architectural, 17 floors of
 *    guest rooms (Wikipedia "Hotel Vancouver"); copper pitched roof with
 *    dormers, gargoyles, carved stone over a steel frame.
 *  - terrain: Mapterhorn z15 slopes under 2 m across the site.
 *  - photos: the roof's pitch, dormer rows, the stone dormer gables, the
 *    chimney and the turrets from Rabich 2022 (1924) and Xicotencatl; the
 *    plan, the stepped wings, the forecourt and its roof garden and the
 *    arched gallery from Ken Walker's view from above (2007); the copper
 *    colour (a light blue-green verdigris) and the grey limestone from
 *    Rabich, dronepicr and Jc1599. The copper is sampled from Rabich's
 *    1924 photo (#6b96a2 to #82abb2 on the lit slopes, #516c76 in shade)
 *    and drawn as a deeper verdigris, #6e9ea0.
 *  - estimated: the turrets are drawn with eaves at 76 m and apexes at
 *    92 m, where Rabich's and Xicotencatl's photos put them (level with
 *    the tower's parapet; OSM's 60-72 m pyramids sit lower);
 *    storey heights (3.4 m) and bay widths from the photos; the dormers'
 *    positions and sizes.
 *
 * Night: hotel windows glow; the tower and roof above 60 m are floodlit
 * (_FLOODLIGHT), as the photos at night show.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Vancouver (BC, Canada), Hotel Vancouver -- 2022 -- 1924.jpg, and
 *    Art Gallery -- 2022 -- 1923.jpg, Dietmar Rabich, CC BY-SA 4.0
 *  - Hotel Vancouver 01.JPG, Xicotencatl, CC BY-SA 4.0
 *  - Hotel vanc 2007.jpg, Ken Walker, CC BY 2.5 (from above)
 *  - The Fairmont Hotel Vancouver (42914562450).jpg, The Fairmont Hotel
 *    Vancouver, Canada (29787411187).jpg, dronepicr, CC BY 2.0
 *  - Vancouver - roofs of Cathedral Place & the Fairmont Vancouver.jpg,
 *    Joe Mabel, CC BY-SA 3.0
 *  - The Fairmont Vancouver from Robson Square.jpg, Jc1599, CC BY 4.0
 *  - Fairmont Vancouver Hotel (2651640206).jpg, TravelingOtter, CC BY-SA 2.0
 *  - Fairmont Hotel Vancouver light up with heart (49780148117).jpg,
 *    GoToVan, CC BY 2.0 (night)
 * No commercial imagery, no 3D tiles; no lidar in Canada.
 *
 * Doubts: the back (south-west) side is seen only from far off; the
 * turret heights depart from OSM on the photos' evidence; gargoyles and
 * carved ornament are left out; the copper roof's own sign ("Hotel
 * Vancouver" lettering) is left out.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { type XY, rect, walls, cap, inset, panel } from './chi-aon-center'

const ID = 'van-hotel-vancouver'
const ANCHOR: [number, number] = [49.2837535, -123.1210873]
const BEARING = 44.6

const lit = (p: V3, n: V3) => (p[2] > 58 ? (n[2] > 0.75 ? 0.35 : 1) : 0)
const STONE = { ...finish('hv-limestone', 0xd3cfc4), floodlight: lit }
const COPPER = { ...finish('hv-copper', 0x6e9ea0), floodlight: lit }
const WIN = PALETTE.window
const ROOF = PALETTE.roof
const DOOR = { ...PALETTE.entrance, color: 0x3f6f5c } // the dark green canopies

type Q = { stone: Part; copper: Part; win: Part; roof: Part; door: Part }

const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const ccw = (r: XY[]) => (area(r) > 0 ? r : [...r].reverse())
const mirror = (r: XY[]) => ccw(r.map(([x, y]) => [-x, y] as XY))

/** Window bays on every wall of ring r at least minLen long. */
function windows(p: Part, r: XY[], gs: [number, number][], pitch: number, w: number, minLen = 6, keep?: (a: XY, b: XY) => boolean) {
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < minLen || (keep && !keep(a, b))) continue
    const n = Math.max(1, Math.floor((L - 1.5) / pitch)), off = (L - n * pitch) / 2 + (pitch - w) / 2
    for (let k = 0; k < n; k++) for (const [z0, z1] of gs) panel(p, a, b, off + k * pitch, off + k * pitch + w, z0, z1, 0.05)
  }
}
/**
 * The facade of a wall run: broad window panels grouped `per` storeys high, one per bay, with
 * the wall between them left as piers and spandrels. The detail model also stands the piers
 * 0.25 m proud and runs a stone sill course under every group.
 */
function facade(q: Q, r: XY[], z0: number, z1: number, D: boolean, minLen = 6, keep?: (a: XY, b: XY) => boolean) {
  const per = D ? 2 : 3, gs = groups(z0, z1, 3.4, per, D ? 0.7 : 0.8)
  const pitch = 4.4, w = D ? 2.8 : 3.0
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < minLen || (keep && !keep(a, b))) continue
    const n = Math.max(1, Math.floor((L - 1.5) / pitch)), off = (L - n * pitch) / 2
    for (let k = 0; k < n; k++) for (const [g0, g1] of gs) panel(q.win, a, b, off + k * pitch + (pitch - w) / 2, off + k * pitch + (pitch + w) / 2, g0, g1, 0.05)
    if (!D) continue
    const top = gs[gs.length - 1]?.[1] ?? z1
    for (let k = 0; k <= n; k++) {
      const c = off + k * pitch
      pier(q.stone, a, b, c - 0.35, c + 0.35, z0, top + 0.6, 0.25)
    }
    for (const [g0] of gs) pier(q.stone, a, b, off - 0.35, off + n * pitch + 0.35, g0 - 0.45, g0 - 0.1, 0.32)
  }
}
/** A stone strip standing `d` proud of wall a→b: front face and both ends, plus its top. */
function pier(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, d: number) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
  const P = (s: number, o: number, z: number): V3 => [a[0] + u[0] * s + n[0] * o, a[1] + u[1] * s + n[1] * o, z]
  s0 = Math.max(0, s0); s1 = Math.min(L, s1)
  p.quad(P(s0, d, z0), P(s1, d, z0), P(s1, d, z1), P(s0, d, z1))
  p.quad(P(s0, 0, z0), P(s0, d, z0), P(s0, d, z1), P(s0, 0, z1))
  p.quad(P(s1, d, z0), P(s1, 0, z0), P(s1, 0, z1), P(s1, d, z1))
  p.quad(P(s0, d, z1), P(s1, d, z1), P(s1, 0, z1), P(s0, 0, z1))
}
/** A square-section roll (ridge or hip roll) from a to b, `r` across. */
function roll(p: Part, a: V3, b: V3, r: number) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d)
  const t: V3 = [d[0] / l, d[1] / l, d[2] / l]
  const up: V3 = Math.abs(t[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
  const e1n: V3 = [t[1] * up[2] - t[2] * up[1], t[2] * up[0] - t[0] * up[2], t[0] * up[1] - t[1] * up[0]]
  const m1 = Math.hypot(...e1n), e1: V3 = [e1n[0] / m1, e1n[1] / m1, e1n[2] / m1]
  const e2: V3 = [t[1] * e1[2] - t[2] * e1[1], t[2] * e1[0] - t[0] * e1[2], t[0] * e1[1] - t[1] * e1[0]]
  const ring = (c: V3) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([u, v]) => [c[0] + (e1[0] * u + e2[0] * v) * r, c[1] + (e1[1] * u + e2[1] * v) * r, c[2] + (e1[2] * u + e2[2] * v) * r] as V3)
  const A = ring(a), B = ring(b)
  for (let k = 0; k < 4; k++) {
    const j = (k + 1) % 4
    p.tri(A[k], A[j], B[j]); p.tri(A[k], B[j], B[k])
  }
}
function groups(z0: number, z1: number, h: number, per: number, f = 0.62): [number, number][] {
  const out: [number, number][] = [], g = h * per
  for (let z = z0; z + g <= z1 + 0.01; z += g) out.push([z + g * (1 - f) * 0.5, z + g - g * (1 - f) * 0.5])
  return out
}
/** Walls to z1 with a projecting cornice band and a flat roof. */
function mass(q: Q, r: XY[], z0: number, z1: number, cornice = 1.2, top: Part | null = null) {
  const o = inset(r, -0.4), i = inset(r, 0.5)
  walls(q.stone, r, z0, z1 - cornice)
  for (let k = 0; k < r.length; k++) {
    const j = (k + 1) % r.length
    q.stone.quad([r[k][0], r[k][1], z1 - cornice], [r[j][0], r[j][1], z1 - cornice], [o[j][0], o[j][1], z1 - cornice], [o[k][0], o[k][1], z1 - cornice])
  }
  walls(q.stone, o, z1 - cornice, z1 - 0.25)
  walls(q.stone, o, z1 - 0.25, z1, i)
  cap(top ?? q.roof, i, z1)
}
function hipRoof(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) {
  const h = Math.min(x1 - x0, y1 - y0) / 2, cy = (y0 + y1) / 2, cx = (x0 + x1) / 2
  const A: V3 = [x0, y0, z0], B: V3 = [x1, y0, z0], C: V3 = [x1, y1, z0], D: V3 = [x0, y1, z0]
  if (x1 - x0 >= y1 - y0) {
    const R1: V3 = [x0 + h, cy, z1], R2: V3 = [x1 - h, cy, z1]
    p.quad(A, B, R2, R1); p.tri(B, C, R2); p.quad(C, D, R1, R2); p.tri(D, A, R1)
  } else {
    const R1: V3 = [cx, y0 + h, z1], R2: V3 = [cx, y1 - h, z1]
    p.tri(A, B, R1); p.quad(B, C, R2, R1); p.tri(C, D, R2); p.quad(D, A, R1, R2)
  }
}
function pyramid(p: Part, r: XY[], z0: number, tip: number) {
  const cx = r.reduce((s, v) => s + v[0], 0) / r.length, cy = r.reduce((s, v) => s + v[1], 0) / r.length
  for (let i = 0; i < r.length; i++) { const j = (i + 1) % r.length; p.tri([r[i][0], r[i][1], z0], [r[j][0], r[j][1], z0], [cx, cy, tip]) }
}
/** A round-headed opening flush on wall a→b. */
function arch(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, zs: number, seg = 8, out = 0.06) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
  const P = (s: number, z: number): V3 => [a[0] + u[0] * s + n[0] * out, a[1] + u[1] * s + n[1] * out, z]
  p.quad(P(s0, z0), P(s1, z0), P(s1, zs), P(s0, zs))
  const r = (s1 - s0) / 2, c = (s0 + s1) / 2
  for (let k = 0; k < seg; k++) {
    const t0 = Math.PI * (1 - k / seg), t1 = Math.PI * (1 - (k + 1) / seg)
    p.tri(P(c, zs), P(c + r * Math.cos(t1), zs + r * Math.sin(t1)), P(c + r * Math.cos(t0), zs + r * Math.sin(t0)))
  }
}
/**
 * A gabled dormer on a roof slope whose outward direction is (dx, dy), front
 * face at (x, y): front wall of `wall` with a window, cheeks, and a gabled
 * roof of `cover`. `back` is how far it runs into the roof.
 */
function dormer(wall: Part, cover: Part, win: Part, x: number, y: number, dx: number, dy: number, w: number, z0: number, h: number, back: number, pitch = 0.8) {
  const ux = -dy, uy = dx
  const F = (s: number, d: number, z: number): V3 => [x + ux * s + dx * d, y + uy * s + dy * d, z]
  const gh = (w / 2) * pitch * 2
  wall.quad(F(-w / 2, 0, z0), F(w / 2, 0, z0), F(w / 2, 0, z0 + h), F(-w / 2, 0, z0 + h))
  wall.tri(F(-w / 2, 0, z0 + h), F(w / 2, 0, z0 + h), F(0, 0, z0 + h + gh))
  win.quad(F(-w * 0.3, 0.06, z0 + 0.4), F(w * 0.3, 0.06, z0 + 0.4), F(w * 0.3, 0.06, z0 + h - 0.2), F(-w * 0.3, 0.06, z0 + h - 0.2))
  wall.quad(F(w / 2, 0, z0), F(w / 2, -back, z0), F(w / 2, -back, z0 + h), F(w / 2, 0, z0 + h))
  wall.quad(F(-w / 2, -back, z0), F(-w / 2, 0, z0), F(-w / 2, 0, z0 + h), F(-w / 2, -back, z0 + h))
  cover.quad(F(w / 2 + 0.2, 0.25, z0 + h), F(w / 2 + 0.2, -back, z0 + h), F(0, -back, z0 + h + gh), F(0, 0.25, z0 + h + gh))
  cover.quad(F(0, 0.25, z0 + h + gh), F(0, -back, z0 + h + gh), F(-w / 2 - 0.2, -back, z0 + h), F(-w / 2 - 0.2, 0.25, z0 + h))
  wall.tri(F(w / 2 + 0.2, 0.25, z0 + h), F(0, 0.25, z0 + h + gh), F(-w / 2 - 0.2, 0.25, z0 + h)) // gable lip
}

function build(D: boolean): Array<{ part: Part; material: Swatch }> {
  const q: Q = { stone: new Part(), copper: new Part(), win: new Part(), roof: new Part(), door: new Part() }
  const H = 3.4

  // ---- the base over the lot, 15 m ----
  const base = ccw([[-39.3, 28.3], [-39.1, 14.7], [-38.6, -28.7], [-28.3, -28.5], [-28.2, -39.0], [-39.3, -39.2], [-39.2, -51.2], [-14.4, -50.7], [-14.5, -46.2], [31.1, -45.2], [31.1, -28.0], [38.7, -27.7], [38.6, 29.2], [18.5, 29.4], [-19.8, 28.7]])
  mass(q, base, 0, 15, 1.0)
  // street openings: tall arched ground floor and a storey of windows
  for (let i = 0; i < base.length; i++) {
    const a = base[i], b = base[(i + 1) % base.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 8) continue
    const n = Math.floor((L - 2) / 4.6), off = (L - n * 4.6) / 2
    for (let k = 0; k < n; k++) {
      arch(q.win, a, b, off + k * 4.6 + 1.0, off + k * 4.6 + 3.6, 0.0, 5.0, D ? 8 : 4)
      panel(q.win, a, b, off + k * 4.6 + 1.1, off + k * 4.6 + 3.5, 8.8, 12.2, 0.05)
    }
  }
  // Georgia Street entrance canopy at the forecourt's middle, and the Burrard canopy
  for (const r of [rect(-7.0, 28.9, 7.0, 32.6), rect(-42.6, -2.0, -39.2, 8.0)]) {
    walls(q.door, r, 4.0, 5.0)
    cap(q.door, r, 5.0)
    cap(q.door, r, 4.0, false)
  }

  // ---- the wings: 40 m around the outer edges, 60 m inside ----
  for (const s of [1, -1]) {
    const S = (r: XY[]) => (s > 0 ? ccw(r) : mirror(r))
    const w40 = S([[18.5, 29.4], [19.0, -28.2], [38.7, -27.7], [38.6, 29.2]])
    const w60 = S([[18.6, 25.4], [18.9, -24.0], [34.9, -23.9], [35.6, 25.7]])
    mass(q, w40, 0, 40, 1.2)
    mass(q, w60, 40, 60, 1.4)
    // the pavilions at the middle of the outer faces, 50 m
    const pav = S([[35.1, -10.4], [38.7, -10.4], [38.6, 13.2], [35.5, 13.3]])
    mass(q, pav, 40, 50, 1.0)
    facade(q, w40, 15.6, 38.6, D, 6, (a, b) => Math.abs(a[0]) > 30 || Math.abs(b[0]) > 30 || Math.abs(a[1]) > 26 || Math.abs(b[1]) > 26)
    facade(q, w60, 40.4, 58.4, D, 6)
    // the inner (court) faces of the wings below 40 m, above the base
    const court = S([[18.5, 29.4], [18.6, 13.0]])
    facade(q, [court[0], court[1]].reverse() as XY[], 15.6, 38.6, D, 6, (a, b) => Math.abs(a[1] - b[1]) > 6)

    // the turret where the tower meets the wing: walls 60-71 m, steep pyramid to 86 m
    const tur = S([[18.7, -5.0], [28.8, -4.9], [28.5, 8.7], [18.7, 8.8]])
    mass(q, tur, 60, 76, 0.8)
    const to = inset(tur, -0.6)
    pyramid(q.copper, to, 76, 92)
    cap(q.copper, to, 76, false)
    // the small bay beside it: walls to 64 m, pyramid to 70 m
    const bay = S([[28.7, -2.9], [31.6, -0.4], [31.9, 4.0], [28.5, 7.1]])
    mass(q, bay, 60, 64, 0.6)
    pyramid(q.copper, inset(bay, -0.3), 64, 70)
    windows(q.win, tur, [[61.5, 66.8], [68.4, 73.6]], 3.0, 1.5, 4)
    if (D) {
      // finials on the turret's pyramid and string courses on the wings
      const c: XY = [s * 23.7, 1.9]
      walls(q.copper, [[c[0] - 0.25, c[1] - 0.25], [c[0] + 0.25, c[1] - 0.25], [c[0] + 0.25, c[1] + 0.25], [c[0] - 0.25, c[1] + 0.25]], 91, 95.5)
      walls(q.stone, inset(w40, -0.15), 22.0, 22.5)
      walls(q.stone, inset(w60, -0.15), 49.0, 49.5)
    }
  }

  // ---- the central tower, 80 m ----
  const tower = ccw([[-19.9, -5.2], [-19.9, 13.0], [18.7, 12.7], [18.9, -4.9]])
  const back = ccw([[-27.7, -11.3], [26.2, -11.4], [25.9, -5.0], [-27.5, -5.3]])
  mass(q, tower, 15, 80, 1.6)
  mass(q, back, 0, 80, 1.6)
  // machicolated band under the cornice: a deeper stone band
  walls(q.stone, inset(tower, -0.6), 74.6, 76.0)
  walls(q.stone, inset(back, -0.6), 74.6, 76.0)
  // windows: front face (Georgia, above the forecourt) and the back face
  facade(q, tower, 15.6, 66.0, D, 20, (a, b) => a[1] > 12 && b[1] > 12)
  facade(q, back, 15.6, 66.0, D, 20, (a, b) => a[1] < -11 && b[1] < -11)
  // the row of tall round-arched windows at the top of the tower, front and back
  for (const [a, b] of [[[18.7, 12.7], [-19.9, 13.0]], [[-27.7, -11.3], [26.2, -11.4]]] as [XY, XY][]) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = D ? 9 : 7, pitch = (L - 8) / n
    for (let k = 0; k < n; k++) arch(q.win, a, b, 4 + k * pitch + 0.7, 4 + (k + 1) * pitch - 0.7, 67.6, 71.6, D ? 8 : 5)
  }

  // ---- the great hipped copper roof, 80-105 m ----
  const rx0 = -18.4, rx1 = 17.3, ry0 = -9.6, ry1 = 11.6, rz0 = 80, rz1 = 105
  hipRoof(q.copper, rx0, ry0, rx1, ry1, rz0, rz1)
  cap(q.roof, rect(rx0, ry0, rx1, ry1), rz0 - 0.01, false)
  const slope = (rz1 - rz0) / ((ry1 - ry0) / 2) // rise per metre inward on the long faces
  // copper dormers: rows on the long (front and back) slopes and on the ends
  const rows = D ? [[83.2, [-12.6, -8.4, -4.2, 0, 4.2, 8.4, 12.6]], [89.6, [-7, -2.4, 2.4, 7]], [95.6, [-2.2, 2.2]]] : [[83.2, [-12.4, -6.2, 6.2, 12.4]], [90.2, [-4.6, 0, 4.6]]]
  for (const [z, xs] of rows as [number, number[]][]) {
    const d = (z - rz0) / slope // how far in from the eaves the dormer's front stands
    for (const x of xs) {
      const xx = x - 0.55
      dormer(D ? q.stone : q.copper, q.copper, q.win, xx, ry1 - d, 0, 1, D ? 1.9 : 2.3, z, 2.4, 2.6)
      dormer(D ? q.stone : q.copper, q.copper, q.win, xx, ry0 + d, 0, -1, D ? 1.9 : 2.3, z, 2.4, 2.6)
    }
  }
  for (const z of D ? [83.2, 89.6] : [84.0]) {
    const d = (z - rz0) / slope
    for (const y of D ? [-2.6, 3.6] : [1.0]) {
      dormer(D ? q.stone : q.copper, q.copper, q.win, rx0 + d, y, -1, 0, 1.9, z, 2.4, 2.6)
      dormer(D ? q.stone : q.copper, q.copper, q.win, rx1 - d, y, 1, 0, 1.9, z, 2.4, 2.6)
    }
  }
  // the two big stone dormer gables on each long face, rising from the wall plane
  // (Rabich 1924, Xicotencatl): tall two-light stone fronts with a steep gable, a pinnacle on
  // the apex and one on each shoulder, standing out of the copper slope
  for (const [y, dy] of [[ry1 + 1.2, 1], [ry0 - 1.6, -1]] as [number, number][]) {
    for (const x of [-7.6, 6.4]) {
      const W = 6.4, Hh = 10.0, pitchG = 1.25, gh = W * pitchG
      dormer(q.stone, q.copper, q.win, x, y, 0, dy, W, 80, Hh, 6.0, pitchG)
      // the second light above the first
      panel(q.win, [x - 1.6 * dy, y + 0.07 * dy], [x + 1.6 * dy, y + 0.07 * dy], 0, 3.2, 86.6, 89.0, 0.02)
      // pinnacles: shoulders and apex
      for (const [sx, z0, h, r0] of [[-W / 2, 80 + Hh, 3.2, 0.55], [W / 2, 80 + Hh, 3.2, 0.55], [0, 80 + Hh + gh - 0.6, 3.4, 0.5]] as [number, number, number, number][]) {
        const c: XY = [x + sx * -dy, y + 0.1 * dy]
        const r = rect(c[0] - r0, c[1] - r0, c[0] + r0, c[1] + r0)
        walls(q.stone, r, z0 - 1.2, z0 + 0.6)
        pyramid(q.stone, r, z0 + 0.6, z0 + h)
      }
    }
  }
  if (D) {
    // gargoyle blocks along the tower's cornice and string courses every two storeys
    for (const r of [tower, back]) {
      for (let i = 0; i < r.length; i++) {
        const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
        if (L < 8) continue
        for (let t = 1.5; t < L - 1; t += 3.0) pier(q.stone, a, b, t - 0.35, t + 0.35, 73.4, 74.6, 1.1)
      }
      for (const z of [21.4, 28.2, 35.0, 41.8, 48.6, 55.4, 62.2]) walls(q.stone, inset(r, -0.18), z, z + 0.4)
    }
    // quoins up every convex corner of the tower and the wings, and the wings' string courses
    const quoins = (r: XY[], z0: number, z1: number) => {
      for (let k = 0; k < r.length; k++) {
        const p0 = r[(k - 1 + r.length) % r.length], c = r[k], n0 = r[(k + 1) % r.length]
        if ((c[0] - p0[0]) * (n0[1] - c[1]) - (c[1] - p0[1]) * (n0[0] - c[0]) <= 0) continue
        const L1 = Math.hypot(c[0] - p0[0], c[1] - p0[1])
        if (L1 < 4 || Math.hypot(n0[0] - c[0], n0[1] - c[1]) < 4) continue
        let odd = false
        for (let z = z0; z + 1.1 <= z1; z += 1.7, odd = !odd) {
          pier(q.stone, p0, c, L1 - (odd ? 1.0 : 1.7), L1, z, z + 1.1, 0.18)
          pier(q.stone, c, n0, 0, odd ? 1.7 : 1.0, z, z + 1.1, 0.18)
        }
      }
    }
    quoins(tower, 15, 73)
    quoins(back, 15, 73)
    for (const s of [1, -1]) {
      const S = (r: XY[]) => (s > 0 ? ccw(r) : mirror(r))
      const w40 = S([[18.5, 29.4], [19.0, -28.2], [38.7, -27.7], [38.6, 29.2]])
      const w60q = S([[18.6, 25.4], [18.9, -24.0], [34.9, -23.9], [35.6, 25.7]])
      quoins(w40, 15, 38.4)
      quoins(w60q, 40, 58.2)
      for (const z of [25.0, 31.8]) walls(q.stone, inset(w40, -0.18), z, z + 0.4)
      // ridge rolls on the turret's hips
      const to = inset(S([[18.7, -5.0], [28.8, -4.9], [28.5, 8.7], [18.7, 8.8]]), -0.6)
      const tc: V3 = [to.reduce((a, v) => a + v[0], 0) / 4, to.reduce((a, v) => a + v[1], 0) / 4, 92]
      for (const v of to) roll(q.copper, [v[0], v[1], 76], tc, 0.22)
    }
    // ridge rolls on the main roof's hips and ridge
    {
      const h = (ry1 - ry0) / 2, cyy = (ry0 + ry1) / 2
      const R1: V3 = [rx0 + h, cyy, rz1], R2: V3 = [rx1 - h, cyy, rz1]
      roll(q.copper, R1, R2, 0.3)
      for (const [x, y, R] of [[rx0, ry0, R1], [rx0, ry1, R1], [rx1, ry0, R2], [rx1, ry1, R2]] as [number, number, V3][]) roll(q.copper, [x, y, rz0], R, 0.3)
    }
    for (const s of [1, -1]) {
      const w60 = s > 0 ? ccw([[18.6, 25.4], [18.9, -24.0], [34.9, -23.9], [35.6, 25.7]]) : mirror([[18.6, 25.4], [18.9, -24.0], [34.9, -23.9], [35.6, 25.7]])
      for (let i = 0; i < w60.length; i++) {
        const a = w60[i], b = w60[(i + 1) % w60.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
        for (let t = 1.5; t < L - 1; t += 3.2) pier(q.stone, a, b, t - 0.3, t + 0.3, 57.6, 58.6, 0.9)
      }
    }
  }
  // the corner finials of the roof and the turrets at the tower's corners
  const fin = D ? 0.35 : 0.5
  for (const [x, y] of [[rx0, ry0], [rx1, ry0], [rx1, ry1], [rx0, ry1]] as XY[]) {
    const r = rect(x - 0.9, y - 0.9, x + 0.9, y + 0.9)
    mass(q, r, 78, 82.0, 0.4)
    pyramid(q.copper, inset(r, -0.2), 82.0, 88)
    if (D) walls(q.copper, rect(x - fin / 2, y - fin / 2, x + fin / 2, y + fin / 2), 88.5, 92)
  }
  // the chimney: a square stone stack with arched openings and a crown, to 111 m
  {
    const c = rect(-3.1, -0.7, 1.0, 3.3)
    walls(q.stone, c, 96, 109.6)
    const o = inset(c, -0.35)
    walls(q.stone, o, 109.6, 110.4)
    walls(q.stone, o, 110.4, 111, inset(c, 0.3))
    cap(q.roof, inset(c, 0.3), 111)
    for (const [a, b] of [[c[0], c[1]], [c[1], c[2]], [c[2], c[3]], [c[3], c[0]]] as [XY, XY][]) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      arch(q.win, a, b, L / 2 - 0.8, L / 2 + 0.8, 105.0, 107.6, D ? 8 : 4)
    }
  }

  return [
    { part: q.stone, material: STONE },
    { part: q.copper, material: COPPER },
    { part: q.win, material: WIN },
    { part: q.roof, material: ROOF },
    { part: q.door, material: DOOR },
  ]
}

async function write(file: string, parts: { part: Part; material: Swatch }[], maxTri: number, maxBytes: number) {
  const used = parts.filter((x) => x.part.triangles > 0)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb('Fairmont Hotel Vancouver', used, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(false), 6500, 250_000)
  await write(`${ID}.detail.glb`, build(true), 40_000, 1536 * 1024)
}
