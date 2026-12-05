/**
 * Casa Loma, Toronto (1 Austin Terrace; E. J. Lennox for Sir Henry
 * Pellatt, 1911-14) — procedural geometry, CC0-1.0.
 * bun generators/tor-casa-loma.ts
 *
 * Uses the masonry kit in tor-old-city-hall.ts (merge that generator first).
 *
 * Writes two levels of detail in one frame:
 *  - models/tor-casa-loma.glb, the low model (budget 6,500);
 *  - models/tor-casa-loma.detail.glb, drawn from zoom 16: the same
 *    massing with denser merlons, a window per real opening, the porch's
 *    tracery-free pointed arch and balcony arcade, the round towers'
 *    machicolation corbels and more chimneys' crowns.
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * centroid of OSM way/198471666 (43.6781016, -79.4093982), turned to
 * bearing 341.5 so the entrance front on the forecourt faces +y (north,
 * Austin Terrace) and the garden front faces -y.
 *
 * Identity, in order: the tall square Norman tower over the light stone
 * entrance porch, with its corbelled, crenellated light-stone top and
 * corner bartizans; the round Scottish tower at the south-east corner,
 * machicolated, with a recessed upper stage under a red conical roof; the
 * round crenellated west tower; grey rubble-stone ranges with crenellated
 * light-stone parapets and steep red tile roofs; the cluster of tall pale
 * chimneys; the two-storey light-stone bay on the entrance front; the low
 * arcaded conservatory wing to the east with its glass roof.
 *
 * Evidence
 *  - plan: OSM way/198471666 (outline) and its building:parts
 *    way/663868463 and way/1011072455-553: the round west tower (r 5.0),
 *    the Scottish tower (r 4.75, its gallery r 5.8, its roof to 37 m), the
 *    Norman tower (8.4 x 8.0 m, to 24 m, corner bartizans), the ranges and
 *    their roof directions, the turrets, the porch, the conservatory wing
 *    (way/1011072542, with its rounded east end), the terraces.
 *  - heights: OSM gives the towers (Norman 22-24 m, Scottish 24 m body and
 *    37 m roof, west tower 23-27 m) and is followed for them; for the
 *    ranges it gives eaves of 11-16 m, which the photos contradict (three
 *    storeys and a parapet on the forecourt, the parapet at about two-thirds
 *    of the Norman tower's height in Lund's views): raised by 3-4 m to eaves
 *    of 14-17 m, ridges of 20-24 m (estimated).
 *  - terrain (Mapterhorn): the castle stands on a near-level shelf at the
 *    top of the escarpment (the ground under it within ~1.5 m; the drop is
 *    south of the footprint), so elevation is 0.
 *  - details from photos: the forecourt (north) front from Lund's,
 *    Mark's and Vellut's views; the Scottish tower close up (Simonparis9,
 *    Maestroso simplo at night); the east side and conservatory arcade
 *    (Laslovarga).
 *  - ground (fix, doorway partly covered): the map puts the model's y = 0
 *    0.3 m under the lowest ground under its footprint (the far south-east
 *    and south-west corners), and its drawn terrain rises ~1.1 m from there
 *    to the forecourt (terrain.ts check), so the forecourt stands ~1.4 m
 *    above the base. The porch's pointed carriage arch and its side arches
 *    started at 0.2 m, so the bottom 1.2 m of the doorway was under the
 *    ground. Worse, the left (west) half of the pointed arch was wound
 *    to face into the porch, so the map culled it and the doorway read as
 *    a half arch, as if covered; its triangles are now wound outward.
 *    Following STYLE.md, the openings now start at that side's
 *    real ground: the porch arches at 1.6 m (GROUND; the pointed arch keeps
 *    its 6.6 m apex), the ground-floor window row at 2.0 m, the garden
 *    terrace arches at 1.4 m and the conservatory arcade at 1.8 m. The
 *    walls still run down to y = 0, so nothing floats; elevation stays 0
 *    (nothing unmapped under the castle, no sunken base).
 *  - colours: walls grey-brown rubble (#8d8379 in shade), dressed stone
 *    pale buff (parapets, porch, bays, chimneys), roofs dark red tile,
 *    pulled to the palette's lightness.
 *
 * Night: windows glow; the towers and the entrance front are floodlit.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Casa Loma, Toronto, Ontario (29709454510, 29709455870, 29709456570,
 *    29709456890, 29969262336, 29889772712).jpg, Ken Lund, CC BY-SA 2.0
 *  - Casa Loma - Toronto (5044182454).jpg, Mark, CC BY 2.0
 *  - Casa Loma @ Toronto (5106240461).jpg, Guilhem Vellut, CC BY 2.0
 *  - Casa Loma Toronto de coté.jpg, Simonparis9, CC BY-SA 4.0
 *  - Casa Loma, Toronto Laslovarga03.JPG, Laslovarga, CC BY-SA 3.0
 *  - Casa Loma Exterior at night.JPG, Maestroso simplo, CC BY-SA 4.0
 *  - Casa Loma 2022.jpg, Evelyncyuzu, CC BY-SA 4.0
 * No commercial imagery, no 3D tiles, no 3D city model; no lidar in Canada.
 *
 * Doubts: almost every licensed photo shows the forecourt front; the
 * garden (south) front is drawn from OSM's plan with the same storeys and
 * windows, and its terraces are simplified. Range heights are estimated
 * (see above). Chimney positions are estimated from the photos.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, rectR, box, gable, arch, bays, course, wallDormer, bar, cylinder, cone, circleR, walls, cap, inset, onWall, writeModel, type Row } from './tor-old-city-hall'

const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : p[2] > 14 ? 0.9 : 0.6)
const STONE = { ...finish('cl-rubble', 0xb7a995), floodlight: lit }
const TRIM = { ...finish('cl-dressed', 0xe6dac3), floodlight: lit }
const ROOF = finish('cl-red-tile', 0xa8604f)
const WIN = PALETTE.window
const GLASS = PALETTE.glass

type Q = { stone: Part; trim: Part; roof: Part; win: Part; glass: Part }

/** The forecourt and most of the ring stand ~1.4 m above the drawn base (see Ground below), so the ground-floor sills start at 2.0. */
const GROUND = 1.6
const ROWS: Row[] = [{ z0: 2.0, z1: 4.6 }, { z0: 5.8, z1: 9.2 }, { z0: 10.6, z1: 13.4 }]

/** Merlons along ring r (counter-clockwise) standing on z, `pitch` apart. */
function merlons(p: Part, r: XY[], z: number, h: number, w: number, pitch: number, t = 0.6, closed = true) {
  for (let i = 0; i < (closed ? r.length : r.length - 1); i++) {
    const a = r[i], b = r[(i + 1) % r.length], { L, P } = onWall(a, b)
    if (L < w + 0.4) continue
    const n = Math.max(1, Math.floor((L - w) / pitch) + 1), st = (L - (n - 1) * pitch - w) / 2
    for (let k = 0; k < n; k++) {
      const s0 = st + k * pitch, s1 = s0 + w
      const A = P(s0, z, 0.1), B = P(s1, z, 0.1), C = P(s1, z, 0.1 - t), D = P(s0, z, 0.1 - t)
      const up = (v: V3): V3 => [v[0], v[1], v[2] + h]
      p.quad(A, B, up(B), up(A)); p.quad(B, C, up(C), up(B)); p.quad(C, D, up(D), up(C)); p.quad(D, A, up(A), up(D))
      p.quad(up(A), up(B), up(C), up(D))
    }
  }
}
/** A parapet: a band from z to z+h flush on the wall top, its inner face and top, then merlons. */
function parapet(q: Q, r: XY[], z: number, D: boolean, h = 1.0, out = 0.25) {
  const o = inset(r, -out), i = inset(r, 0.5)
  walls(q.trim, o, z - 0.6, z + h)
  for (let k = 0; k < r.length; k++) {
    const j = (k + 1) % r.length
    q.trim.quad([r[k][0], r[k][1], z - 0.6], [r[j][0], r[j][1], z - 0.6], [o[j][0], o[j][1], z - 0.6], [o[k][0], o[k][1], z - 0.6])
    q.trim.quad([o[j][0], o[j][1], z + h], [o[k][0], o[k][1], z + h], [i[k][0], i[k][1], z + h], [i[j][0], i[j][1], z + h])
  }
  walls(q.trim, [...i].reverse() as XY[], z, z + h)
  merlons(q.trim, o, z + h, D ? 0.9 : 1.1, D ? 1.0 : 1.4, D ? 2.2 : 3.6, 0.75)
}
/** A round tower's machicolated, crenellated gallery from z0 to z1, radius r0 → r1. */
function gallery(q: Q, cx: number, cy: number, r0: number, r1: number, z0: number, z1: number, D: boolean) {
  const seg = D ? 20 : 14
  // corbel cone out, then the parapet drum, then merlons
  for (let k = 0; k < seg; k++) {
    const t0 = (k / seg) * 2 * Math.PI, t1 = ((k + 1) / seg) * 2 * Math.PI
    const P = (r: number, t: number, z: number): V3 => [cx + r * Math.cos(t), cy + r * Math.sin(t), z]
    q.trim.quad(P(r0, t0, z0), P(r0, t1, z0), P(r1, t1, z0 + 1.2), P(r1, t0, z0 + 1.2))
  }
  cylinder(q.trim, cx, cy, r1, z0 + 1.2, z1, seg)
  if (D) for (let k = 0; k < seg; k++) {
    // a corbel under each merlon: a bold block from the wall out to the parapet
    const t = ((k + 0.5) / seg) * 2 * Math.PI, c = Math.cos(t), sn = Math.sin(t)
    bar(q.trim, [cx + (r0 + 0.1) * c, cy + (r0 + 0.1) * sn, z0 - 1.4], [cx + (r0 + 0.1) * c, cy + (r0 + 0.1) * sn, z0 + 0.2], 0.6, 0.6)
  }
  const ring = circleR(cx, cy, r1, seg)
  merlons(q.trim, ring, z1, D ? 0.9 : 1.1, D ? 0.9 : 1.2, 99, 0.7)
  // the walk inside the parapet
  const inner = circleR(cx, cy, r1 - 0.6, seg)
  walls(q.trim, [...inner].reverse() as XY[], z1 - 1.0, z1)
  for (let k = 0; k < seg; k++) {
    const j = (k + 1) % seg
    q.trim.quad([ring[j][0], ring[j][1], z1], [inner[j][0], inner[j][1], z1], [inner[k][0], inner[k][1], z1], [ring[k][0], ring[k][1], z1])
  }
  cap(q.roof, inner, z1 - 1.0)
}
/** Windows round a round tower: n per row, facing out. */
function ringWindows(q: Q, cx: number, cy: number, r: number, rows: [number, number][], n: number, a0 = 0, span = 2 * Math.PI) {
  for (const [z0, z1] of rows) for (let k = 0; k < n; k++) {
    const t = a0 + (span * (k + 0.5)) / n
    const a: XY = [cx + r * Math.cos(t - 0.16), cy + r * Math.sin(t - 0.16)], b: XY = [cx + r * Math.cos(t + 0.16), cy + r * Math.sin(t + 0.16)]
    arch(q.win, a, b, 0.05, Math.hypot(b[0] - a[0], b[1] - a[1]) - 0.05, z0, z1, 0, 0.1)
  }
}
function chimney(q: Q, x: number, y: number, z0: number, z1: number, D: boolean) {
  cylinder(q.trim, x, y, 1.2, z0, z1, D ? 10 : 6)
  cylinder(q.trim, x, y, 1.5, z1, z1 + 1.1, D ? 10 : 6)
  cap(q.stone, circleR(x, y, 1.5, D ? 10 : 6), z1 + 1.1)
  // the crown's underside
  const r = circleR(x, y, 1.5, D ? 10 : 6)
  cap(q.trim, r, z1, false)
}

function build(D: boolean) {
  const q: Q = { stone: new Part(), trim: new Part(), roof: new Part(), win: new Part(), glass: new Part() }
  const rows = (r: Row[]) => r
  const W = (a: XY, b: XY, r: Row[] = ROWS, pitch = 3.4, w = D ? 1.6 : 2.0, end = 1.2) => bays(q.win, a, b, rows(r), pitch, w, end, 0)

  // ---- the ranges: rubble walls, light crenellated parapets, steep red roofs ----
  const ranges: [number, number, number, number, number, number, 'x' | 'y', number][] = [
    // x0, y0, x1, y1, eave, ridge, ridge axis, ridge line
    [-24.4, -12.3, 7.3, 6.9, 15.0, 20.5, 'x', -2.5], // centre
    [5.6, -15.8, 21.3, 3.1, 16.5, 22.5, 'y', 12.8], // east
    [5.9, 3.1, 20.7, 24.9, 14.0, 19.0, 'y', 13.3], // north-east
    [-29.3, -21.0, -16.7, 8.1, 15.0, 20.0, 'y', -24.6], // west
  ]
  for (const [x0, y0, x1, y1, e, rdg, ax, rc] of ranges) {
    box(q.stone, null, x0, y0, x1, y1, 0, e)
    gable(q.roof, q.stone, x0 + 0.5, y0 + 0.5, x1 - 0.5, y1 - 0.5, e + 0.6, rdg, ax, 0.1, 0.1, [true, true], rc)
    parapet(q, rectR(x0, y0, x1, y1), e, D)
  }
  // windows on the free faces
  W([-16.7, -12.3], [5.6, -12.3]) // garden front of the centre
  W([5.6, -15.8], [21.3, -15.8], [...ROWS, { z0: 12.4, z1: 14.8 }]) // garden front of the east range
  W([21.3, -15.8], [21.3, 3.1], [...ROWS, { z0: 12.4, z1: 14.8 }]); W([20.7, 3.1], [20.7, 24.9]) // east faces
  W([20.7, 24.9], [5.9, 24.9]); W([5.9, 24.9], [5.9, 11.4]) // north-east range's forecourt faces
  W([-29.3, 8.1], [-29.3, -21.0]); W([-29.3, -21.0], [-16.7, -21.0]) // west range
  W([-2.2, 6.9], [-4.5, 6.9]); W([5.9, 6.9], [-2.2, 6.9], ROWS, 3.4)
  // gabled wall dormers on the forecourt front and the garden front
  wallDormer(q.stone, q.roof, q.win, [20.7, 24.9], [5.9, 24.9], 7.4, 6.4, 12.5, 21.0, 3.5, { z0: 14.6, z1: 17.6, w: 2.2 })
  wallDormer(q.stone, q.roof, q.win, [-16.7, -12.3], [5.6, -12.3], 6.0, 6.0, 13.5, 21.0, 3.5, { z0: 15.6, z1: 18.4, w: 2.2 })
  wallDormer(q.stone, q.roof, q.win, [-16.7, -12.3], [5.6, -12.3], 16.5, 6.0, 13.5, 21.0, 3.5, { z0: 15.6, z1: 18.4, w: 2.2 })

  // ---- the north-west block with the light two-storey bay, and the low north-west wing ----
  box(q.stone, null, -21.1, 2.1, -4.5, 11.4, 0, 15.5)
  cap(q.roof, rectR(-20.6, 2.6, -5.0, 10.9), 15.0)
  parapet(q, rectR(-21.1, 2.1, -4.5, 11.4), 15.5, D)
  {
    // the bay: x -19.5..-12, out 2 m, 4.5-13 m, pale dressed stone, big mullioned windows
    const x0 = -19.4, x1 = -12.2, y0 = 11.4, y1 = 13.4
    box(q.trim, q.trim, x0, y0, x1, y1, 4.0, 13.2)
    cap(q.trim, rectR(x0, y0, x1, y1), 4.0, false)
    merlons(q.trim, [[x1, y1], [x0, y1]], 13.2, 1.0, 1.0, 2.0, 0.6, false)
    const a: XY = [x1, y1], b: XY = [x0, y1]
    for (const [z0, z1] of [[5.0, 8.4], [9.4, 12.6]]) for (let k = 0; k < 3; k++) arch(q.win, a, b, 0.5 + k * 2.2, 2.3 + k * 2.2, z0, z1, 0)
    W([-12.2, 11.4], [-10.6, 11.4], ROWS, 3, 1.0, 0.3)
  }
  W([-4.5, 2.1], [-4.5, 11.4])
  box(q.stone, null, -32.5, 7.8, -20.3, 18.5, 0, 7)
  cap(q.roof, rectR(-32.0, 8.3, -20.8, 18.0), 6.6)
  parapet(q, rectR(-32.5, 7.8, -20.3, 18.5), 7, D, 0.8)
  W([-20.3, 18.5], [-32.5, 18.5], ROWS.slice(0, 1), 3.2); W([-32.5, 18.5], [-32.5, 7.8], ROWS.slice(0, 1), 3.2)
  box(q.stone, q.roof, -34.9, -4.1, -29.1, 7.4, 0, 5.5)
  merlons(q.trim, [[-34.9, 7.4], [-34.9, -4.1]], 5.5, 0.9, 1.0, 2.4, 0.6, false)

  // ---- the Norman tower and the entrance porch ----
  {
    const x0 = -10.6, y0 = 7.2, x1 = -2.2, y1 = 15.2, r = rectR(x0, y0, x1, y1)
    box(q.stone, null, x0, y0, x1, y1, 0, 23.6)
    // corbelled light-stone top, crenellated
    const o = inset(r, -0.7)
    for (let k = 0; k < 4; k++) {
      const j = (k + 1) % 4
      q.trim.quad([r[k][0], r[k][1], 23.6], [r[j][0], r[j][1], 23.6], [o[j][0], o[j][1], 24.6], [o[k][0], o[k][1], 24.6])
    }
    walls(q.trim, o, 24.6, 26.6)
    const i = inset(r, 0.2)
    for (let k = 0; k < 4; k++) {
      const j = (k + 1) % 4
      q.trim.quad([o[k][0], o[k][1], 26.6], [o[j][0], o[j][1], 26.6], [i[j][0], i[j][1], 26.6], [i[k][0], i[k][1], 26.6])
    }
    cap(q.roof, i, 25.8)
    walls(q.trim, [...i].reverse() as XY[], 25.8, 26.6)
    merlons(q.trim, o, 26.6, 1.3, D ? 1.1 : 1.4, D ? 2.1 : 3.0, 0.8)
    // corner bartizans
    for (const [bx, by] of r) {
      cylinder(q.trim, bx, by, 0.85, 20.5, 27.6, D ? 10 : 6)
    }
    // windows: pairs per storey on the faces above the roofs, a balcony bay high on the north face
    for (let k = 0; k < 4; k++) {
      const a = r[k], b = r[(k + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      for (const [z0, z1] of [[16.6, 19.2], [20.6, 22.8]]) {
        arch(q.win, a, b, L / 2 - 1.8, L / 2 - 0.4, z0, z1, 0); arch(q.win, a, b, L / 2 + 0.4, L / 2 + 1.8, z0, z1, 0)
      }
    }
    W([x1, y1], [x0, y1], [{ z0: 9.0, z1: 11.6 }, { z0: 12.8, z1: 15.0 }], 2.6, 1.3, 2.0)
    // the porch: pale stone, a big pointed arch to the forecourt, a balcony arcade over it
    const px0 = -10.5, px1 = -2.6, py0 = 14.2, py1 = 21.4
    box(q.trim, null, px0, py0, px1, py1, 0, 7.6)
    cap(q.roof, rectR(px0 + 0.4, py0, px1 - 0.4, py1 - 0.4), 7.2)
    merlons(q.trim, [[px1, py1], [px0, py1], [px0, py0]], 7.6, 1.0, 1.0, 2.0, 0.6, false)
    merlons(q.trim, [[px1, py0], [px1, py1]], 7.6, 1.0, 1.0, 2.0, 0.6, false)
    const a: XY = [px1, py1], b: XY = [px0, py1], { P } = onWall(a, b), c = (px1 - px0) / 2
    // pointed arch (two arcs) on the north face, flush; the left arc's
    // triangles are wound to face out like the right one's (they faced the
    // wall, so the map culled the arch's west half)
    const R = 2.0, zs = 3.6, rr = R * 1.6, n = D ? 8 : 5
    q.win.quad(P(c - R, GROUND, 0.06), P(c + R, GROUND, 0.06), P(c + R, zs, 0.06), P(c - R, zs, 0.06))
    const th = Math.acos((rr - R) / rr)
    for (let k = 0; k < n; k++) {
      const t0 = Math.PI - (th * k) / n, t1 = Math.PI - (th * (k + 1)) / n, cl = c - R + rr
      q.win.tri(P(c, zs, 0.06), P(cl + rr * Math.cos(t1), zs + rr * Math.sin(t1), 0.06), P(cl + rr * Math.cos(t0), zs + rr * Math.sin(t0), 0.06))
      const u0 = (th * k) / n, u1 = (th * (k + 1)) / n, cr = c + R - rr
      q.win.tri(P(c, zs, 0.06), P(cr + rr * Math.cos(u0), zs + rr * Math.sin(u0), 0.06), P(cr + rr * Math.cos(u1), zs + rr * Math.sin(u1), 0.06))
    }
    // side arches
    arch(q.win, [px0, py1], [px0, py0], 1.6, 4.6, GROUND, 3.6, D ? 8 : 4)
    arch(q.win, [px1, py0], [px1, py1], 2.6, 5.6, GROUND, 3.6, D ? 8 : 4)
    // corner turret-buttresses
    for (const x of [px0, px1]) {
      cylinder(q.trim, x, py1, 0.8, 0, 9.4, D ? 10 : 6)
      cone(q.trim, x, py1, 0.9, 9.4, 11.2, D ? 10 : 6)
    }
  }

  // ---- the Scottish tower (south-east): round, machicolated, recessed upper stage, red cone ----
  {
    const cx = 20.6, cy = -15.8, seg = D ? 20 : 14
    cylinder(q.stone, cx, cy, 4.75, 0, 23.0, seg)
    gallery(q, cx, cy, 4.75, 5.8, 23.0, 26.2, D)
    cylinder(q.stone, cx, cy, 3.7, 25.2, 30.0, seg)
    ringWindows(q, cx, cy, 3.7, [[26.8, 29.0]], D ? 8 : 6)
    // a corbelled light ring under the cone, as on the real tower
    for (let k = 0; k < seg; k++) {
      const t0 = (k / seg) * 2 * Math.PI, t1 = ((k + 1) / seg) * 2 * Math.PI
      const P = (r: number, t: number, z: number): V3 => [cx + r * Math.cos(t), cy + r * Math.sin(t), z]
      q.trim.quad(P(3.7, t0, 29.4), P(3.7, t1, 29.4), P(4.3, t1, 30.0), P(4.3, t0, 30.0))
    }
    cylinder(q.trim, cx, cy, 4.3, 30.0, 31.0, seg)
    cone(q.roof, cx, cy, 4.5, 31.0, 37.5, seg)
    bar(q.trim, [cx, cy, 37.1], [cx, cy, 38.8], 0.3)
    ringWindows(q, cx, cy, 4.75, [[2.2, 4.6], [6.4, 9.2], [11.0, 13.4], [17.0, 19.6]], D ? 5 : 4, -Math.PI * 0.95, Math.PI * 1.4)
  }
  // ---- the round west tower: crenellated, to 27 ----
  {
    const cx = -29.6, cy = -7.5
    cylinder(q.stone, cx, cy, 5.0, 0, 22.4, D ? 20 : 14)
    gallery(q, cx, cy, 5.0, 5.6, 22.4, 25.6, D)
    ringWindows(q, cx, cy, 5.0, [[2.0, 4.6], [6.4, 9.2], [11.0, 13.4], [16.4, 19.0]], D ? 5 : 4, Math.PI * 0.55, Math.PI * 0.9)
  }
  // ---- turrets ----
  {
    // south turret: octagonal to 17, red pyramid to 24.5
    const r = circleR(6.9, -14.7, 2.6, 8)
    walls(q.stone, r, 0, 17.0)
    const o = inset(r, -0.3)
    walls(q.trim, o, 16.2, 17.4)
    cap(q.trim, o, 17.4)
    for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; q.roof.tri([o[i][0], o[i][1], 17.4], [o[j][0], o[j][1], 17.4], [6.9, -14.7, 24.5]) }
    // corner turrets with red cones
    for (const [x, y, r0, z1, z2] of [[-28.8, -20.3, 1.2, 18.0, 21.0], [-18.0, -20.0, 1.8, 18.5, 22.0], [-29.9, 6.6, 1.1, 15.5, 19.0], [-30.0, 1.5, 1.1, 15.5, 19.0], [21.0, 6.4, 1.9, 17.0, 21.0]] as number[][]) {
      cylinder(q.stone, x, y, r0, 0, z1, D ? 10 : 7)
      cone(q.roof, x, y, r0 + 0.3, z1, z2, D ? 10 : 7)
    }
  }
  // ---- south bays, terrace, east conservatory wing, north-east bit ----
  for (const [x0, x1] of [[-14.1, -8.4], [-2.7, 2.8]]) {
    box(q.stone, q.roof, x0, -15.8, x1, -12.3, 0, 11)
    merlons(q.trim, [[x0, -15.8], [x1, -15.8]], 11, 0.9, 1.0, 1.9, 0.6, false)
    W([x0, -15.8], [x1, -15.8], ROWS.slice(0, 2), 2.4, 1.6, 0.6)
  }
  {
    // garden terrace under the east range: a stone base 5 m with arches
    box(q.stone, null, 5.4, -21.4, 15.8, -15.8, 0, 5.0)
    cap(q.roof, rectR(5.4, -21.4, 15.8, -15.8), 5.0)
    merlons(q.trim, [[5.4, -21.4], [15.8, -21.4]], 5.0, 0.9, 1.0, 2.0, 0.6, false)
    for (let k = 0; k < 3; k++) arch(q.win, [5.4, -21.4], [15.8, -21.4], 1.0 + k * 3.3, 3.2 + k * 3.3, 1.4, 3.2, D ? 8 : 4)
  }
  {
    // the conservatory: a pale arcaded wing with a glass roof, its east end rounded
    const ring: XY[] = [[21.3, -9.8], [32.2, -9.8], ...Array.from({ length: D ? 9 : 5 }, (_, k) => {
      const t = -Math.PI / 2 + (Math.PI * (k + 1)) / ((D ? 9 : 5) + 1)
      return [32.2 + 7.6 * Math.cos(t), -2.2 + 7.6 * Math.sin(t)] as XY
    }), [32.2, 5.4], [21.3, 5.4]]
    walls(q.trim, ring, 0, 7.0)
    merlons(q.trim, ring.slice(0, -1), 7.0, 0.8, 0.9, D ? 2.0 : 2.8, 0.5, false)
    for (let i = 0; i < ring.length - 1; i++) {
      const a = ring[i], b = ring[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const n = Math.max(1, Math.floor(L / 3.4))
      for (let k = 0; k < n; k++) { const s0 = (L / n) * k + 0.5, s1 = (L / n) * (k + 1) - 0.5; if (s1 - s0 > 1) arch(q.win, a, b, s0, s1, 1.8, 5.6 - (s1 - s0) / 2, D ? 8 : 4) }
    }
    cap(q.stone, inset(ring, 0.2), 6.6)
    // the glass lantern over the conservatory's dome
    const lan = circleR(29.0, -2.2, 3.6, 8)
    walls(q.trim, lan, 6.6, 7.6)
    for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; q.glass.tri([lan[i][0], lan[i][1], 7.6], [lan[j][0], lan[j][1], 7.6], [29.0, -2.2, 9.4]) }
  }
  box(q.stone, q.roof, 20.6, 15.4, 23.4, 24.1, 0, 11)

  // ---- the tall pale chimneys ----
  for (const [x, y, z0, z1] of D
    ? [[-20.0, -2.5, 18, 28.5], [-14.0, 4.4, 15, 27.0], [-1.0, -9.0, 17, 27.5], [4.0, 4.8, 17, 28.0], [12.8, -12.5, 20, 30.5], [17.0, 20.0, 16, 27.0], [-24.6, -16.0, 18, 27.5], [9.0, -2.0, 20, 29.5], [-24.6, 3.5, 18, 28.0], [16.0, 0.5, 20, 29.0]]
    : [[-20.0, -2.5, 18, 28.5], [-14.0, 4.4, 15, 27.0], [4.0, 4.8, 17, 28.0], [12.8, -12.5, 20, 30.5], [17.0, 20.0, 16, 27.0], [-24.6, -16.0, 18, 27.5], [9.0, -2.0, 20, 29.5]]) chimney(q, x, y, z0, z1, D)

  return [
    { part: q.stone, material: STONE },
    { part: q.trim, material: TRIM },
    { part: q.roof, material: ROOF },
    { part: q.win, material: WIN },
    { part: q.glass, material: GLASS },
  ]
}

if (import.meta.main) {
  const anchor: [number, number] = [43.6781016, -79.4093982]
  await writeModel('tor-casa-loma.glb', 'Casa Loma', anchor, 341.5, build(false), 6500, 250_000)
  await writeModel('tor-casa-loma.detail.glb', 'Casa Loma', anchor, 341.5, build(true), 40_000, 1536 * 1024)
}
