/**
 * Old City Hall, Toronto (60 Queen St W; E. J. Lennox, 1889-99) —
 * procedural geometry, CC0-1.0.
 * bun generators/tor-old-city-hall.ts
 *
 * Also exports the small masonry kit (hipped and gabled roofs, turrets,
 * round-headed windows, wall bays, gabled wall dormers) shared with
 * tor-ontario-legislative-building.ts and tor-casa-loma.ts; its own build
 * runs only under `import.meta.main`.
 *
 * Writes two levels of detail in one frame:
 *  - models/tor-old-city-hall.glb, the low model (budget 6,500);
 *  - models/tor-old-city-hall.detail.glb, drawn from zoom 16: the same
 *    massing with a window per real opening, round heads on the arched
 *    storeys, the string courses, the roof dormers, copper cresting on the
 *    ridges and the tower's corner bartizans.
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * centroid of the outer ring of OSM relation/3116 (43.6526419,
 * -79.3817640), turned to bearing 343.5 so Queen Street (the front) runs
 * along -y and Bay Street along -x.
 *
 * Identity, in order: the tall square clock tower off-centre on the Queen
 * Street front, with its belfry arcade, four clock faces, corner bartizans
 * and steep pyramid; the quadrangle of four-storey Romanesque ranges round a
 * courtyard under steep dark slate roofs, with taller pavilions at the four
 * corners and at the middle of the Bay and Teraulay (east) fronts flanked by
 * turrets; the triple-arched porch and big gable right of the tower, and the
 * round conical-roofed tower beside it; mottled brown-buff sandstone with
 * darker bands, green copper on the ridges.
 *
 * Evidence
 *  - plan and heights: OSM relation/3116 (outer way/12906398, courtyard
 *    way/12906420) and its 67 building:parts, which carry heights and
 *    roof shapes: ranges eave 28 m, ridges 47.5 m (skillion pairs, roof
 *    height 19.5); corner pavilions eave 37, top 55; side pavilions eave 36,
 *    ridge 47.5, their turrets to 50; the clock tower shaft way/178252639 to
 *    78 m and its top way/969693598 78-103.6 m with a 15 m pyramid; the
 *    round tower way/969693660 to 47 m (13 m roof); the porch
 *    way/969693649-655 (arches to 8.5, top 13-14); steps 2 m; the north
 *    courtyard towers way/969693622-623 (to 58). The clock tower's 103.6 m
 *    is published (Wikipedia "Old City Hall (Toronto)").
 *  - the tower's stages, from Vågen's view from the north-west (scaled by
 *    the tower's 9.5 m width): belfry arches ~8 m tall from ~69 m, clock
 *    stage 80-88.6 m with dials ~3.6 m across, corner bartizans; the
 *    porch's three round arches, the gable over it, the round tower with a
 *    conical roof (OSM says pyramidal; every photo shows a cone), the
 *    storeys and their window shapes (DenSchub's frontal view; Sokolov's
 *    view from the west); the wall dormers on the pavilions and the dormers
 *    and chimneys on the range roofs (Vågen).
 *  - colours: sandstone #6e5e55..#7d6963 in overcast light, warmer in sun
 *    (DenSchub), pulled to the palette's lightness as a warm buff-brown with
 *    darker red-brown bands; slate #696465..#726d6a pulled light; copper
 *    cresting verdigris; the clock dials pale green (lit at night).
 *
 * Terrain (Mapterhorn) is near level (within 1.5 m); the ground at the
 * Queen St steps stands ~1 m up, so the flight is drawn from 1 to 2 m.
 *
 * Night: the stone is floodlit (Payne's night views), the windows glow,
 * and the clock dials glow pale green (neon-clock).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Frontal view of Old City Hall in Toronto.jpg, DenSchub, CC BY-SA 4.0
 *    (south, Queen St)
 *  - Old Toronto City Hall (view from the new City Hall).jpg, Maksim
 *    Sokolov, CC BY-SA 4.0 (west-north-west, raised)
 *  - Old Toronto City Hall August 2017 02.jpg, Arild Vågen, CC BY-SA 4.0
 *    (north-west, high)
 *  - Old Toronto City Hall and York County Court House on Albert St..jpg,
 *    Suwannee.payne, CC BY-SA 3.0 (north-east, Albert St)
 *  - Old Toronto City Hall and York County Court House at night 2.jpg,
 *    Suwannee.payne, CC BY-SA 3.0 (night, south-west)
 * No commercial imagery, no 3D tiles, no 3D city model; no lidar in Canada.
 *
 * Doubts: the east (Teraulay/James St) front is seen only obliquely; it is
 * drawn as the mirror of the west, as OSM's parts are. OSM's four chimneys
 * are tagged 47.5 m, the ridge height, which would hide them; they are drawn
 * 3 m above the ridges as the photos show. Storey heights are estimated
 * from the photos (four storeys under the 28 m eave). Dormers and cresting
 * are simplified.
 *
 * Flicker fix: the brownstone plinth round the outer fronts stood 0.03 m
 * proud of the walls, close enough for the map's depth buffer to fight
 * with them; it now stands 0.2 m proud, and the side pavilions' great
 * arched entrances start on its top (1.6 m), not behind it. The kit
 * exported above is unchanged.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { type XY, walls, cap, inset, onWall } from './chi-aon-center'

// ---------------------------------------------------------------------------
// Kit, shared by tor-old-city-hall, tor-ontario-legislative-building and
// tor-casa-loma.

export type { XY }
export { walls, cap, inset, onWall }

export const rectR = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** Walls of an axis-aligned box from z0 to z1, with an optional top. */
export function box(p: Part, top: Part | null, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) {
  const r = rectR(x0, y0, x1, y1)
  walls(p, r, z0, z1)
  if (top) cap(top, r, z1)
}
/** A closed box with a bottom too, for floating pieces (cornices, string courses). */
export function slab(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) {
  box(p, p, x0, y0, x1, y1, z0, z1)
  cap(p, rectR(x0, y0, x1, y1), z0, false)
}

/**
 * A hipped roof over x0..x1 × y0..y1 from the eave z0 to the ridge z1, with
 * eaves `o` beyond the walls. A square plan gives a pyramid. `ridge` forces a
 * ridge length (0 for a pyramid).
 */
export function hip(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, o = 0.4, ridge?: number) {
  x0 -= o; y0 -= o; x1 += o; y1 += o
  const w = x1 - x0, d = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  const A: V3 = [x0, y0, z0], B: V3 = [x1, y0, z0], C: V3 = [x1, y1, z0], D: V3 = [x0, y1, z0]
  if (w >= d) {
    const h = ridge !== undefined ? Math.max(0, ridge / 2) : (w - d) / 2
    const R1: V3 = [cx - h, cy, z1], R2: V3 = [cx + h, cy, z1]
    p.quad(A, B, R2, R1); p.tri(B, C, R2); p.quad(C, D, R1, R2); p.tri(D, A, R1)
  } else {
    const h = ridge !== undefined ? Math.max(0, ridge / 2) : (d - w) / 2
    const R1: V3 = [cx, cy - h, z1], R2: V3 = [cx, cy + h, z1]
    p.tri(A, B, R1); p.quad(B, C, R2, R1); p.tri(C, D, R2); p.quad(D, A, R1, R2)
  }
  cap(p, rectR(x0, y0, x1, y1), z0, false) // soffit
}

/**
 * A gabled roof over x0..x1 × y0..y1, ridge along `axis` at `rc` (default
 * the middle), from eave z0 to ridge z1, eaves `o` beyond the long walls and
 * `oe` beyond the gable ends. The gable triangles go to `wall` where `ends`
 * says so ([low end, high end]).
 */
export function gable(roof: Part, wall: Part | null, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number,
  axis: 'x' | 'y', o = 0.4, oe = 0.3, ends: [boolean, boolean] = [true, true], rc?: number) {
  if (axis === 'x') {
    const r = rc ?? (y0 + y1) / 2
    // slopes: south (-y) and north (+y), with eave overhang o
    const ks = o / Math.max(0.1, r - y0), kn = o / Math.max(0.1, y1 - r)
    const zs = z0 - (z1 - z0) * ks, zn = z0 - (z1 - z0) * kn
    const a = x0 - oe, b = x1 + oe
    roof.quad([a, y0 - o, zs], [b, y0 - o, zs], [b, r, z1], [a, r, z1])
    roof.quad([b, y1 + o, zn], [a, y1 + o, zn], [a, r, z1], [b, r, z1])
    roof.quad([a, y0 - o, zs], [a, r, z1], [b, r, z1], [b, y0 - o, zs]) // undersides
    roof.quad([b, y1 + o, zn], [b, r, z1], [a, r, z1], [a, y1 + o, zn])
    if (wall && ends[0]) wall.tri([x0, y1, z0], [x0, y0, z0], [x0, r, z1])
    if (wall && ends[1]) wall.tri([x1, y0, z0], [x1, y1, z0], [x1, r, z1])
  } else {
    const r = rc ?? (x0 + x1) / 2
    const kw = o / Math.max(0.1, r - x0), ke = o / Math.max(0.1, x1 - r)
    const zw = z0 - (z1 - z0) * kw, ze = z0 - (z1 - z0) * ke
    const a = y0 - oe, b = y1 + oe
    roof.quad([x0 - o, b, zw], [x0 - o, a, zw], [r, a, z1], [r, b, z1])
    roof.quad([x1 + o, a, ze], [x1 + o, b, ze], [r, b, z1], [r, a, z1])
    roof.quad([x0 - o, b, zw], [r, b, z1], [r, a, z1], [x0 - o, a, zw])
    roof.quad([x1 + o, a, ze], [r, a, z1], [r, b, z1], [x1 + o, b, ze])
    if (wall && ends[0]) wall.tri([x0, y0, z0], [x1, y0, z0], [r, y0, z1])
    if (wall && ends[1]) wall.tri([x1, y1, z0], [x0, y1, z0], [r, y1, z1])
  }
}

/** A pyramid or spire from ring r (counter-clockwise) at z0 to a tip. */
export function pyramid(p: Part, r: XY[], z0: number, tip: V3) {
  for (let i = 0; i < r.length; i++) {
    const j = (i + 1) % r.length
    p.tri([r[i][0], r[i][1], z0], [r[j][0], r[j][1], z0], tip)
  }
}
export const circleR = (cx: number, cy: number, r: number, seg: number, a0 = Math.PI / seg): XY[] =>
  Array.from({ length: seg }, (_, i) => [cx + r * Math.cos(a0 + (i / seg) * 2 * Math.PI), cy + r * Math.sin(a0 + (i / seg) * 2 * Math.PI)] as XY)

/** A smooth-shaded vertical cylinder wall. */
export function cylinder(p: Part, cx: number, cy: number, r: number, z0: number, z1: number, seg: number, a0 = Math.PI / seg) {
  for (let k = 0; k < seg; k++) {
    const t0 = a0 + (k / seg) * 2 * Math.PI, t1 = a0 + ((k + 1) / seg) * 2 * Math.PI
    const A: XY = [cx + r * Math.cos(t0), cy + r * Math.sin(t0)], B: XY = [cx + r * Math.cos(t1), cy + r * Math.sin(t1)]
    const n0: V3 = [Math.cos(t0), Math.sin(t0), 0], n1: V3 = [Math.cos(t1), Math.sin(t1), 0]
    p.tri([A[0], A[1], z0], [B[0], B[1], z0], [B[0], B[1], z1], undefined, undefined, undefined, [n0, n1, n1])
    p.tri([A[0], A[1], z0], [B[0], B[1], z1], [A[0], A[1], z1], undefined, undefined, undefined, [n0, n1, n0])
  }
}
/** A cone from radius r at z0 to a point at z1, smooth-shaded, with its base closed. */
export function cone(p: Part, cx: number, cy: number, r: number, z0: number, z1: number, seg: number, a0 = Math.PI / seg) {
  const h = z1 - z0, l = Math.hypot(h, r)
  for (let k = 0; k < seg; k++) {
    const t0 = a0 + (k / seg) * 2 * Math.PI, t1 = a0 + ((k + 1) / seg) * 2 * Math.PI, tm = (t0 + t1) / 2
    const N = (t: number): V3 => [Math.cos(t) * h / l, Math.sin(t) * h / l, r / l]
    p.tri([cx + r * Math.cos(t0), cy + r * Math.sin(t0), z0], [cx + r * Math.cos(t1), cy + r * Math.sin(t1), z0], [cx, cy, z1], undefined, undefined, undefined, [N(t0), N(t1), N(tm)])
    p.tri([cx, cy, z0], [cx + r * Math.cos(t1), cy + r * Math.sin(t1), z0], [cx + r * Math.cos(t0), cy + r * Math.sin(t0), z0])
  }
}

/**
 * A window on wall a→b (ring counter-clockwise, so its outside is to the
 * right), s0..s1 along it, sill z0; a round head springing at zs (a real
 * semicircle), or square-headed at zs when `seg` is 0.
 */
export function arch(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, zs: number, seg = 8, out = 0.06) {
  const { P } = onWall(a, b)
  p.quad(P(s0, z0, out), P(s1, z0, out), P(s1, zs, out), P(s0, zs, out))
  if (seg <= 0) return
  const r = (s1 - s0) / 2, c = (s0 + s1) / 2
  for (let k = 0; k < seg; k++) {
    const t0 = Math.PI - (Math.PI * k) / seg, t1 = Math.PI - (Math.PI * (k + 1)) / seg
    p.tri(P(c, zs, out), P(c + r * Math.cos(t0), zs + r * Math.sin(t0), out), P(c + r * Math.cos(t1), zs + r * Math.sin(t1), out))
  }
}

/** One storey row of windows: sill, head (or springing line), round-headed or not. */
export type Row = { z0: number; z1: number; round?: boolean; w?: number }
/**
 * Window bays along wall a→b: `pitch` apart, centred, keeping `end` metres
 * of plain wall at each end, one window per row in every bay.
 */
export function bays(p: Part, a: XY, b: XY, rows: Row[], pitch: number, w: number, end = 1.5, seg = 6, s0 = 0, s1?: number) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), e = s1 ?? L
  const use = e - s0 - 2 * end
  if (use < w) return
  const n = Math.max(1, Math.floor((use - w) / pitch) + 1), span = (n - 1) * pitch
  const st = s0 + end + (use - span - w) / 2
  for (let k = 0; k < n; k++) for (const r of rows) {
    const ww = r.w ?? w, c = st + k * pitch + w / 2
    if (r.round) arch(p, a, b, c - ww / 2, c + ww / 2, r.z0, r.z1 - ww / 2, seg)
    else arch(p, a, b, c - ww / 2, c + ww / 2, r.z0, r.z1, 0)
  }
}

/** A string course: a band `h` tall standing `d` proud of ring r (counter-clockwise), at z. */
export function course(p: Part, r: XY[], z: number, h: number, d: number) {
  const o = inset(r, -d)
  walls(p, o, z, z + h)
  for (let k = 0; k < r.length; k++) {
    const j = (k + 1) % r.length
    p.quad([r[j][0], r[j][1], z + h], [r[k][0], r[k][1], z + h], [o[k][0], o[k][1], z + h], [o[j][0], o[j][1], z + h])
    p.quad([r[k][0], r[k][1], z], [r[j][0], r[j][1], z], [o[j][0], o[j][1], z], [o[k][0], o[k][1], z])
  }
}

/**
 * A gabled wall dormer on wall a→b (outside to the right): a wall `w` wide
 * rising from z0 to a peak at zp, with a gabled roof running `back` metres
 * into the main roof; an optional window in its face.
 */
export function wallDormer(wall: Part, roof: Part, win: Part | null, a: XY, b: XY, s: number, w: number, z0: number, zp: number, back: number, winRow?: Row) {
  const { u, n, P } = onWall(a, b)
  const zs = zp - w * 0.6 // eave of the dormer's own roof: a steep gable
  const t = 0.5 // the wall's thickness proud of the facade
  const Q = (ss: number, z: number, out: number): V3 => P(ss, z, out)
  // face: pentagon, and its edges
  wall.quad(Q(s - w / 2, z0, t), Q(s + w / 2, z0, t), Q(s + w / 2, zs, t), Q(s - w / 2, zs, t))
  wall.tri(Q(s - w / 2, zs, t), Q(s + w / 2, zs, t), Q(s, zp, t))
  wall.quad(Q(s + w / 2, z0, t), Q(s + w / 2, z0, -back), Q(s + w / 2, zs, -back), Q(s + w / 2, zs, t))
  wall.quad(Q(s - w / 2, z0, -back), Q(s - w / 2, z0, t), Q(s - w / 2, zs, t), Q(s - w / 2, zs, -back))
  // roof slopes, a little proud of the face
  const e = 0.25
  roof.quad(Q(s + w / 2 + e, zs - 0.1, t + e), Q(s + w / 2 + e, zs - 0.1, -back), Q(s, zp, -back), Q(s, zp, t + e))
  roof.quad(Q(s, zp, t + e), Q(s, zp, -back), Q(s - w / 2 - e, zs - 0.1, -back), Q(s - w / 2 - e, zs - 0.1, t + e))
  roof.quad(Q(s + w / 2 + e, zs - 0.1, t + e), Q(s, zp, t + e), Q(s, zp, -back), Q(s + w / 2 + e, zs - 0.1, -back))
  roof.quad(Q(s, zp, t + e), Q(s - w / 2 - e, zs - 0.1, t + e), Q(s - w / 2 - e, zs - 0.1, -back), Q(s, zp, -back))
  void u; void n
  if (win && winRow) {
    const ww = winRow.w ?? w * 0.45
    const { P: P2 } = onWall(a, b)
    const zsp = winRow.round ? winRow.z1 - ww / 2 : winRow.z1
    // window panel on the dormer face
    const W = (ss: number, z: number): V3 => P2(ss, z, t + 0.06)
    win.quad(W(s - ww / 2, winRow.z0), W(s + ww / 2, winRow.z0), W(s + ww / 2, zsp), W(s - ww / 2, zsp))
    if (winRow.round) for (let k = 0; k < 6; k++) {
      const t0 = Math.PI - (Math.PI * k) / 6, t1 = Math.PI - (Math.PI * (k + 1)) / 6, r = ww / 2
      win.tri(W(s, zsp), W(s + r * Math.cos(t0), zsp + r * Math.sin(t0)), W(s + r * Math.cos(t1), zsp + r * Math.sin(t1)))
    }
  }
}

/**
 * A gabled roof dormer: front wall at (x, y) facing (dx, dy) (a unit axis
 * direction), w wide, sill z0, h tall to its eave, running `back` metres
 * into the roof; a window in its face.
 */
export function roofDormer(wall: Part, roof: Part, win: Part, x: number, y: number, dx: number, dy: number, w: number, z0: number, h: number, back: number, round = false) {
  const ux = -dy, uy = dx
  const F = (s: number, d: number, z: number): V3 => [x + ux * s + dx * d, y + uy * s + dy * d, z]
  const zp = z0 + h + w * 0.6
  wall.quad(F(-w / 2, 0, z0), F(w / 2, 0, z0), F(w / 2, 0, z0 + h), F(-w / 2, 0, z0 + h))
  wall.tri(F(-w / 2, 0, z0 + h), F(w / 2, 0, z0 + h), F(0, 0, zp))
  wall.quad(F(w / 2, 0, z0), F(w / 2, -back, z0), F(w / 2, -back, z0 + h), F(w / 2, 0, z0 + h))
  wall.quad(F(-w / 2, -back, z0), F(-w / 2, 0, z0), F(-w / 2, 0, z0 + h), F(-w / 2, -back, z0 + h))
  const e = 0.25
  roof.quad(F(w / 2 + e, e, z0 + h - 0.1), F(w / 2 + e, -back, z0 + h - 0.1), F(0, -back, zp), F(0, e, zp))
  roof.quad(F(0, e, zp), F(0, -back, zp), F(-w / 2 - e, -back, z0 + h - 0.1), F(-w / 2 - e, e, z0 + h - 0.1))
  const ww = w * 0.5, zt = z0 + h - 0.3 - (round ? ww / 2 : 0)
  win.quad(F(-ww / 2, 0.06, z0 + 0.5), F(ww / 2, 0.06, z0 + 0.5), F(ww / 2, 0.06, zt), F(-ww / 2, 0.06, zt))
  if (round) for (let k = 0; k < 6; k++) {
    const t0 = Math.PI - (Math.PI * k) / 6, t1 = Math.PI - (Math.PI * (k + 1)) / 6
    win.tri(F(0, 0.06, zt), F((ww / 2) * Math.cos(t0), 0.06, zt + (ww / 2) * Math.sin(t0)), F((ww / 2) * Math.cos(t1), 0.06, zt + (ww / 2) * Math.sin(t1)))
  }
}

/** A square bar from A to B, w across (struts, ridge cresting, finials). */
export function bar(p: Part, A: V3, B: V3, w: number, h = w) {
  const d: V3 = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], l = Math.hypot(...d)
  const u: V3 = [d[0] / l, d[1] / l, d[2] / l]
  let s: V3 = Math.abs(u[2]) < 0.9 ? [-u[1], u[0], 0] : [1, 0, 0]
  const sl = Math.hypot(...s); s = [s[0] / sl, s[1] / sl, s[2] / sl]
  const t: V3 = [u[1] * s[2] - u[2] * s[1], u[2] * s[0] - u[0] * s[2], u[0] * s[1] - u[1] * s[0]]
  const ring = (P: V3) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => [P[0] + (s[0] * a * w + t[0] * b * h) / 2, P[1] + (s[1] * a * w + t[1] * b * h) / 2, P[2] + (s[2] * a * w + t[2] * b * h) / 2] as V3)
  const r0 = ring(A), r1 = ring(B)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    p.quad(r0[j], r0[i], r1[i], r1[j])
  }
  p.quad(r1[0], r1[1], r1[2], r1[3]); p.quad(r0[3], r0[2], r0[1], r0[0])
}

/** Check the budget and write a GLB to models/. */
export async function writeModel(file: string, name: string, anchor: [number, number], bearing: number, parts: { part: Part; material: Swatch & { floodlight?: (p: V3, n: V3) => number } }[], maxTri: number, maxBytes: number) {
  const used = parts.filter(x => x.part.triangles > 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb(name, used, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor, bearing })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

// ---------------------------------------------------------------------------
// Old City Hall

const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : p[2] < 30 ? 0.9 : p[2] < 80 ? 0.75 : 0.6)
const STONE = { ...finish('och-sandstone', 0xc2a38e), floodlight: lit }
const BAND = { ...finish('och-brownstone', 0x9f7767), floodlight: lit }
const SLATE = finish('och-slate', 0x7b7a80)
const COPPER = finish('och-copper', 0x6fa68f)
const WIN = PALETTE.window
const DIAL = finish('neon-clock', 0xc4e2cf)

type Q = { stone: Part; band: Part; slate: Part; copper: Part; win: Part; dial: Part }

// storeys of the 28 m ranges: ground, second, third (round-headed), fourth (small arcade)
const ROWS: Row[] = [{ z0: 2.2, z1: 6.0 }, { z0: 8.4, z1: 12.8 }, { z0: 15.0, z1: 20.4, round: true }, { z0: 22.6, z1: 26.4, round: true }]
const PAV_ROWS: Row[] = [...ROWS, { z0: 29.6, z1: 34.6, round: true }]

/** Windows on the four walls of a box, skipping walls listed in `skip` (0 S, 1 E, 2 N, 3 W). */
function boxBays(q: Q, D: boolean, x0: number, y0: number, x1: number, y1: number, rows: Row[], skip: number[] = [], pitch = 3.8, end = 1.6) {
  const r = rectR(x0, y0, x1, y1)
  for (let i = 0; i < 4; i++) {
    if (skip.includes(i)) continue
    bays(q.win, r[i], r[(i + 1) % 4], D ? rows : rows.map(x => ({ ...x, round: false })), D ? pitch : pitch * 1.0, D ? 1.5 : 1.7, end, D ? 6 : 0)
  }
}

function build(D: boolean) {
  const q: Q = { stone: new Part(), band: new Part(), slate: new Part(), copper: new Part(), win: new Part(), dial: new Part() }
  const crest = (A: V3, B: V3) => bar(q.copper, [A[0], A[1], A[2] + 0.25], [B[0], B[1], B[2] + 0.25], D ? 0.5 : 0.7, 0.6)

  // ---- the four ranges round the courtyard: eave 28, ridge 47.5 ----
  const EAVE = 28, RIDGE = 47.5
  const ranges: [number, number, number, number, 'x' | 'y', number][] = [
    [-29.3, -37.7, 30.1, -13.4, 'x', -27.6], // south (Queen St)
    [-29.9, 24.8, 29.4, 41.6, 'x', 33.3], // north (Albert St)
    [-40.4, -26.1, -15.4, 29.5, 'y', -29.6], // west (Bay St)
    [15.4, -26.1, 40.4, 29.3, 'y', 29.9], // east
  ]
  for (const [x0, y0, x1, y1, ax, rc] of ranges) {
    box(q.stone, null, x0, y0, x1, y1, 0, EAVE)
    gable(q.slate, q.stone, x0, y0, x1, y1, EAVE, RIDGE, ax, 0.5, 0, [true, true], rc)
    if (ax === 'x') crest([x0, rc, RIDGE], [x1, rc, RIDGE]); else crest([rc, y0, RIDGE], [rc, y1, RIDGE])
  }
  // outer and courtyard walls' windows
  const S = (a: XY, b: XY, rows = ROWS, pitch = 3.8) => bays(q.win, a, b, D ? rows : rows.map(x => ({ ...x, round: false })), pitch, D ? 1.5 : 1.7, 1.6, D ? 6 : 0)
  S([-27.1, -37.7], [-15.1, -37.7]); S([14.8, -37.7], [27.8, -37.7]) // Queen St, either side of the tower and porch
  S([-40.4, 25.4], [-40.4, 13.8]); S([-40.4, -10.5], [-40.4, -21.8]) // Bay St
  S([40.4, -21.7], [40.4, -9.8]); S([40.4, 14.3], [40.4, 25.1]) // east
  S([27.4, 41.6], [8.7, 41.6]); S([-9.0, 41.6], [-27.7, 41.6]) // Albert St
  // the courtyard (its walls face inward)
  S([-15.4, -13.4], [-15.4, 24.8]); S([15.4, 24.8], [15.4, -13.4]); S([15.4, -13.4], [-15.4, -13.4]); S([-15.4, 24.8], [15.4, 24.8])
  // dormers on the ranges' outer slopes: a slope of 19.5 m over ~10 m, the dormer's face 2.5 m in from the eave
  {
    const zd = EAVE + 4.8, h = 2.8, w = D ? 2.6 : 3.0
    const xs = D ? [-21, -12, 18, 23] : [-21, 21]
    for (const x of xs) roofDormer(q.stone, q.slate, q.win, x, 41.6 - 2.3, 0, 1, w, zd, h, 3.5, D)
    for (const x of D ? [-24, 19, 24] : [21]) roofDormer(q.stone, q.slate, q.win, x, -37.7 + 2.3, 0, -1, w, zd, h, 3.5, D)
    for (const y of D ? [-17, 18, 22] : [-16, 20]) roofDormer(q.stone, q.slate, q.win, -40.4 + 2.3, y, -1, 0, w, zd, h, 3.5, D)
    for (const y of D ? [-17, 18, 22] : [-16, 20]) roofDormer(q.stone, q.slate, q.win, 40.4 - 2.3, y, 1, 0, w, zd, h, 3.5, D)
  }

  // ---- corner pavilions: eave 37, steep hipped roofs to 55, gabled wall dormers ----
  const pavs: [number, number, number, number][] = [[-44.0, -41.3, -27.1, -21.8], [27.8, -41.5, 44.1, -21.7], [-44.1, 25.4, -27.7, 44.4], [27.4, 25.1, 44.2, 44.2]]
  for (const [x0, y0, x1, y1] of pavs) {
    box(q.stone, null, x0, y0, x1, y1, 0, 37)
    hip(q.slate, x0, y0, x1, y1, 37, 55, 0.5, 1.5)
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
    crest([cx - 0.75, cy, 55], [cx + 0.75, cy, 55])
    bar(q.copper, [cx, cy, 55], [cx, cy, 58.5], 0.5)
    // windows: all but the walls facing into the ranges
    const south = y0 < 0, west = x0 < 0
    boxBays(q, D, x0, y0, x1, y1, PAV_ROWS, [south ? 2 : 0, west ? 1 : 3], 3.8, 2.2)
    // wall dormers on the two outer faces, rising through the eave
    const r = rectR(x0, y0, x1, y1)
    const faces = [south ? 0 : 2, west ? 3 : 1]
    for (const f of faces) {
      const a = r[f], b = r[(f + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      wallDormer(q.stone, q.slate, q.win, a, b, L / 2, 9.6, 34.0, 49.5, 5.5, { z0: 37.6, z1: 44.0, round: true, w: 3.0 })
    }
  }

  // ---- side pavilions on Bay St and the east front, flanked by turrets ----
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? -43.2 : 29.7, x1 = s < 0 ? -29.6 : 43.0, y0 = s < 0 ? -4.9 : -4.4, y1 = s < 0 ? 8.1 : 8.6
    box(q.stone, null, x0, y0, x1, y1, 0, 36)
    gable(q.slate, q.stone, x0, y0, x1, y1, 36, RIDGE, 'x', 0.5, 0.6, s < 0 ? [true, false] : [false, true])
    const yc = (y0 + y1) / 2
    crest([x0, yc, RIDGE], [x1, yc, RIDGE])
    const face: [XY, XY] = s < 0 ? [[x0, y1], [x0, y0]] : [[x1, y0], [x1, y1]]
    // the face: a great round-arched entrance and windows over it, a rose-like window in the gable
    const L = y1 - y0
    arch(q.win, face[0], face[1], L / 2 - 2.2, L / 2 + 2.2, 1.6, 4.5, D ? 10 : 6) // from the plinth's top
    bays(q.win, face[0], face[1], D ? PAV_ROWS.slice(1) : PAV_ROWS.slice(1).map(x => ({ ...x, round: false })), 3.6, D ? 1.6 : 1.8, 1.4, D ? 6 : 0)
    arch(q.win, face[0], face[1], L / 2 - 1.6, L / 2 + 1.6, 37.5, 41.0, D ? 8 : 4)
    // turrets: round, to 40, conical slate roofs to 50
    for (const ty of s < 0 ? [-7.65, 10.95] : [-7.1, 11.4]) {
      const tx = s < 0 ? -41.1 : 40.7
      cylinder(q.stone, tx, ty, 2.9, 0, 40, D ? 16 : 10)
      cone(q.slate, tx, ty, 3.25, 40, 50, D ? 16 : 10)
      bar(q.copper, [tx, ty, 49.6], [tx, ty, 52], 0.35)
      for (const [z0, z1] of D ? [[8.6, 12.6], [15.2, 20.0], [22.8, 26.4], [30.0, 34.2], [36.0, 38.8]] : [[15.2, 20.0], [30.0, 34.2]]) {
        // windows on the turret's outer half
        const n = D ? 4 : 3
        for (let k = 0; k < n; k++) {
          const t = (s < 0 ? Math.PI : 0) + ((k - (n - 1) / 2) * Math.PI) / (n + 0.6)
          const a: XY = [tx + 2.9 * Math.cos(t - 0.2), ty + 2.9 * Math.sin(t - 0.2)], b: XY = [tx + 2.9 * Math.cos(t + 0.2), ty + 2.9 * Math.sin(t + 0.2)]
          arch(q.win, a, b, 0.05, Math.hypot(b[0] - a[0], b[1] - a[1]) - 0.05, z0, z1, 0, 0.1)
        }
      }
    }
  }

  // ---- the Queen St front: clock tower, central gable, porch, round tower, steps ----
  // central cross block with its gable to the street
  box(q.stone, null, -8.0, -39.7, 10.8, -13.3, 0, 36)
  gable(q.slate, q.stone, -8.0, -39.7, 10.8, -13.3, 36, RIDGE, 'y', 0.5, 0.6, [true, false], 1.4)
  crest([1.4, -39.7, RIDGE], [1.4, -13.3, RIDGE])
  {
    const a: XY = [-8.0, -39.7], b: XY = [10.8, -39.7]
    // over the porch: a row of arched windows, then the gable's arcade of small arches
    bays(q.win, a, b, D ? [{ z0: 15.0, z1: 20.4, round: true }, { z0: 22.6, z1: 26.4, round: true }, { z0: 29.0, z1: 33.6, round: true }] : [{ z0: 15.0, z1: 20.4 }, { z0: 22.6, z1: 26.4 }, { z0: 29.0, z1: 33.6 }], D ? 2.6 : 3.4, D ? 1.4 : 1.8, 1.2, D ? 6 : 0)
    arch(q.win, a, b, 9.4 - 2.6, 9.4 + 2.6, 37.0, 39.8, D ? 10 : 6)
  }
  // the porch: three round arches on piers, 0-13 m, with a parapet
  {
    box(q.stone, q.band, -5.6, -43.5, 12.8, -39.7, 0, 13.0)
    const a: XY = [-5.6, -43.5], b: XY = [12.8, -43.5]
    for (let k = 0; k < 3; k++) {
      const c = 3.07 + k * 6.13
      arch(q.win, a, b, c - 2.3, c + 2.3, 2.0, 6.2, D ? 10 : 6)
    }
    course(q.band, rectR(-5.6, -43.5, 12.8, -39.7), 9.5, 0.6, 0.25)
    // dark brownstone plinth of the whole front
  }
  // steps up to the porch
  {
    // the ground in front rises ~1 m (Mapterhorn): the flight runs from 1.0 to 2.0 m
    const n = D ? 5 : 3
    for (let k = 0; k < n; k++) {
      const y0 = -50.2 + (k * 6.8) / n, z1 = 1.0 + ((k + 1) * 1.0) / n
      box(q.band, q.band, -10.5, y0, 14.0, -43.4, 0, z1)
    }
  }
  // the round tower, east of the porch: 0-34 m, conical roof to 47
  cylinder(q.stone, 12.5, -40.1, 3.4, 0, 34, D ? 16 : 12)
  course(q.band, circleR(12.5, -40.1, 3.4, D ? 16 : 12), 33.2, 0.8, 0.3)
  cone(q.slate, 12.5, -40.1, 3.9, 34, 47, D ? 16 : 12)
  bar(q.copper, [12.5, -40.1, 46.6], [12.5, -40.1, 49.5], 0.35)
  for (const [z0, z1] of [[15.2, 20.0], [22.8, 26.4], [28.5, 32.0]]) {
    for (let k = 0; k < (D ? 4 : 3); k++) {
      const t = -Math.PI / 2 + (k - (D ? 1.5 : 1)) * 0.75
      const a: XY = [12.5 + 3.4 * Math.cos(t - 0.22), -40.1 + 3.4 * Math.sin(t - 0.22)], b: XY = [12.5 + 3.4 * Math.cos(t + 0.22), -40.1 + 3.4 * Math.sin(t + 0.22)]
      arch(q.win, a, b, 0.05, Math.hypot(b[0] - a[0], b[1] - a[1]) - 0.05, z0, z1, 0, 0.1)
    }
  }

  // the clock tower: shaft to 80, belfry arcade, clock stage 80-88.6, pyramid to 103.6
  {
    const x0 = -15.1, y0 = -43.3, x1 = -5.6, y1 = -33.5, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
    box(q.stone, null, x0, y0, x1, y1, 0, 80.0)
    const r = rectR(x0, y0, x1, y1)
    // a window column on the faces clear of the building (shaft windows above the eaves)
    for (let i = 0; i < 4; i++) {
      const a = r[i], b = r[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const free = i === 0 ? 2.2 : 48 // only the south face is clear from the ground
      for (const [z0, z1] of [[8.4, 12.8], [15.0, 20.4], [22.6, 26.4], [36, 40], [44, 48], [52, 57]]) {
        if (z0 < free) continue
        arch(q.win, a, b, L / 2 - 0.9, L / 2 + 0.9, z0, z1 - 0.9, D ? 6 : 0)
      }
      // belfry: three tall round arches
      for (let k = 0; k < 3; k++) {
        const c = L / 2 + (k - 1) * 2.7
        arch(q.win, a, b, c - 0.95, c + 0.95, 68.8, 75.6, D ? 8 : 4)
      }
    }
    course(q.band, r, 66.8, 1.0, 0.3)
    course(q.band, r, 78.2, 0.8, 0.35)
    // clock stage, a little proud, with the dials
    const st = inset(r, -0.45)
    walls(q.stone, st, 79.0, 88.6)
    course(q.band, st, 88.0, 0.8, 0.3)
    for (let i = 0; i < 4; i++) {
      const a = st[i], b = st[(i + 1) % 4], { L, P } = onWall(a, b)
      const zc = 84.0, R = 1.85, n = D ? 20 : 12
      for (let k = 0; k < n; k++) {
        const t0 = (k / n) * 2 * Math.PI, t1 = ((k + 1) / n) * 2 * Math.PI
        q.dial.tri(P(L / 2, zc, 0.08), P(L / 2 + R * Math.cos(t0), zc + R * Math.sin(t0), 0.08), P(L / 2 + R * Math.cos(t1), zc + R * Math.sin(t1), 0.08))
      }
    }
    // pyramid with a flared foot, and a finial
    const foot = inset(r, -1.0)
    pyramid(q.slate, foot, 88.8, [cx, cy, 103.6])
    cap(q.slate, foot, 88.8, false)
    bar(q.copper, [cx, cy, 103.0], [cx, cy, 106.0], 0.4)
    // corner bartizans with pointed caps
    for (const [bx, by] of st) {
      cylinder(q.stone, bx, by, 0.95, 80.5, 90.4, D ? 10 : 6)
      cone(q.slate, bx, by, 1.15, 90.4, 94.2, D ? 10 : 6)
    }
  }

  // ---- north front: the projecting bay, and the two courtyard towers ----
  box(q.stone, q.slate, -9.0, 41.5, 8.7, 44.9, 0, 28)
  bays(q.win, [8.7, 44.9], [-9.0, 44.9], D ? ROWS : ROWS.map(x => ({ ...x, round: false })), 3.4, D ? 1.5 : 1.7, 1.2, D ? 6 : 0)
  for (const [x0, y0, x1, y1] of [[-21.9, 21.6, -15.8, 28.3], [15.4, 21.9, 21.7, 28.8]]) {
    box(q.stone, null, x0, y0, x1, y1, 0, 53)
    hip(q.slate, x0, y0, x1, y1, 53, 58, 0.4, 0)
    const r = rectR(x0, y0, x1, y1)
    for (let i = 0; i < 4; i++) {
      const a = r[i], b = r[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      for (let k = 0; k < 2; k++) arch(q.win, a, b, L / 2 - 2.2 + k * 2.6, L / 2 - 0.4 + k * 2.6, 48.2, 50.6, D ? 6 : 0)
    }
  }
  // courtyard pieces
  box(q.stone, q.slate, -9.3, 21.5, -1.3, 24.9, 0, 28)
  box(q.stone, q.slate, 4.8, 14.1, 15.5, 24.9, 0, 5)

  // chimneys, 3 m over the ridges
  for (const [x0, y0, x1, y1] of [[-32.1, -27.9, -29.3, -26.1], [30.1, -27.4, 32.3, -26.1], [29.4, 29.3, 32.3, 33.5], [-32.3, 29.5, -29.9, 33.1]]) {
    box(q.stone, q.band, x0, y0, x1, y1, 40, 50.5)
  }

  // ---- string courses and the plinth on the outer fronts ----
  {
    const outer: XY[] = [[-44.0, -41.3], [-27.1, -41.3], [-27.1, -37.7], [-15.1, -37.7], [-15.1, -43.3], [-5.6, -43.3], [-5.6, -43.5], [12.8, -43.5], [12.8, -37.7], [27.8, -37.7], [27.8, -41.5], [44.1, -41.5], [44.1, -21.7], [40.4, -21.7], [40.4, -4.4], [43.0, -4.4], [43.0, 8.6], [40.4, 8.6], [40.4, 25.1], [44.2, 25.1], [44.2, 44.2], [27.4, 44.2], [27.4, 41.6], [8.7, 41.6], [8.7, 44.9], [-9.0, 44.9], [-9.0, 41.6], [-27.7, 41.6], [-27.7, 44.4], [-44.1, 44.4], [-44.1, 25.4], [-40.4, 25.4], [-40.4, 8.1], [-43.2, 8.1], [-43.2, -4.9], [-40.4, -4.9], [-40.4, -21.8], [-44.0, -21.8]]
    course(q.band, outer, 0, 1.6, 0.2) // stands 0.2 m proud so its face never fights the wall's
    for (const z of D ? [7.0, 13.8, 21.4, 27.0] : [7.0, 21.4]) course(q.band, outer, z, D ? 0.7 : 0.9, D ? 0.22 : 0.25)
  }

  return [
    { part: q.stone, material: STONE },
    { part: q.band, material: BAND },
    { part: q.slate, material: SLATE },
    { part: q.copper, material: COPPER },
    { part: q.win, material: WIN },
    { part: q.dial, material: DIAL },
  ]
}

if (import.meta.main) {
  const anchor: [number, number] = [43.6526419, -79.381764]
  await writeModel('tor-old-city-hall.glb', 'Old City Hall', anchor, 343.5, build(false), 6500, 250_000)
  await writeModel('tor-old-city-hall.detail.glb', 'Old City Hall', anchor, 343.5, build(true), 40_000, 1536 * 1024)
}
