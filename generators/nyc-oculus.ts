/**
 * The Oculus (World Trade Center Transportation Hub; Santiago Calatrava,
 * opened 2016): procedural, CC0-1.0, no textures.
 *   bun generators/nyc-oculus.ts
 * writes models/nyc-oculus.glb (low) and models/nyc-oculus.detail.glb.
 *
 * Model frame (as mesh.ts): x = model east, y = model north, z up, metres.
 * The long axis runs along y; the placement turns it to bearing 128°, the
 * axis of the OSM outline. Anchor: area centroid of way/278033606. z = 0 is
 * the plaza.
 *
 * What it is: a hall about 107 × 35 m (OSM's eye-shaped outline; 350 × 115 ft
 * published) under 114 steel ribs. Each rib rises from the plaza up the
 * glazed hall wall and sweeps out into one of the wings: straight planes of
 * ribs from the skylight up and out to tips up to ~36 m from the spine and
 * ~52 m high. From the ends the building is a narrow white trunk opening
 * into a wide V with the skylight's U-shaped notch at its root. The wings
 * are not mirror images: the building is symmetric under a half turn, each
 * wing reaching furthest and highest towards one end (see WING below).
 *
 * Evidence
 * - OSM way/278033606: building=train_station, height 47; the hall's
 *   eye-shaped outline, ±16.5 m × ±55 m in the model frame.
 * - Published (cited by Parametric Architecture, Arch2O, nyc-map.com and
 *   Metals in Construction, Spring 2017): hall ~350 ft long and 115 ft
 *   wide; wings rising 160–168 ft (49–51 m) above grade; 114 rafters, the
 *   largest 138 ft (42 m) long; a 330 ft (100 m) operable skylight.
 * - USGS NAIP Plus orthophoto (public domain), 0.1 m, turned into the model
 *   frame: the comb of the wings spans about −43 … +30 m across mid-length;
 *   with the tips' lean in the photo taken out, ±34–36 m from the spine.
 * - Lidar, USGS 3DEP "NY_NewYorkCity" (public domain). Its GPS times date the
 *   flight to 27 March 2014, while the Oculus was being built: two crawler
 *   cranes stand over it and only the lower ribs are up (to 40 m mid-length,
 *   20 at the ends, inside ±14 m). Used only for the hall's position (its
 *   centre is 1.2 m model-east, 0.75 m model-north of the anchor) and the
 *   skylight's level (slot 28 m mid-length, rims 13–15 at the ends); not
 *   for the wings.
 * - Photos, Wikimedia Commons (all evidence-licensed):
 *   - Harvey Barrison, "WTC Hub December 2016 from above vc.jpg",
 *     CC BY-SA 2.0 (from above: the wings' long ribs running from the
 *     skylight to the tips, overhanging the plaza on both sides; the narrow
 *     trunk at the end; tips ~2.2 × the hall's half-width out);
 *   - Marco Almbauer, "The WTC Transportation Hub.jpg", public domain, and
 *     Ronnie Macdonald, "WTC Hub October 2026 vc.jpg", CC BY 4.0 (from the
 *     ends: a solid white trunk, ±7 m at the doors, flaring into the V of
 *     the wings, tips ~±25 m out and ~27 m up at the end; the skylight's
 *     U notch; the doors under a canopy);
 *   - Kidfly182, "3 World Trade Center & The Oculus 001.jpg", CC BY-SA 4.0,
 *     and "WTC Oculus Exterior 059.jpg", CC BY 4.0 (the ribs as separate
 *     slender members with sky between; glass, a white band, then free ribs);
 *   - Matt Rice, "World Trade Center Oculus.jpg", CC BY-SA 4.0 (the side);
 *   - Anthony Quintano, "Oculus World Trade Center Snowstorm 2020
 *     (50732619068).jpg", CC BY 2.0 (night: glass between the ribs, lit,
 *     up to ~12 m; the ribs curving out overhead);
 *   - Rhododendrites, "Oculus (41323p).jpg", CC BY-SA 4.0 (inside: the
 *     ribs rising to the skylight);
 *   - Opencooper, "World Trade Center station - Oculus, roof base
 *     detail.JPG", CC0 (the skylight's raised white rim);
 *   - Ronnie Macdonald, "WTC Hub October 2026 vc.jpg", CC BY 4.0; Bob P. B.,
 *     "WTC Hub November 2025 vc.jpg", CC BY 4.0; Leandro Neumann Ciuffo, "WTC
 *     Hub December 2022 vc.jpg", CC BY 2.0; Benoît Prieur, "Exterior of the
 *     WTC Transportation Hub May 2023.JPG", CC0 (the east end and its
 *     corners: the −x wing much the larger from there; the flanks rising
 *     upright and curving out into the wings).
 *
 * LOOK-ONLY: seven renders of a detailed third-party 3D model of the Oculus
 * (end, end close-up, oblique, side elevation, plan, skylight), supplied by
 * the user; source and licence unknown. Used to read the form: the half-turn
 * symmetry of the wings, the wings as straight planes of ribs, the hall wall
 * meeting them in a broad curve, the stiffener along each wing. Every one of
 * those is also seen in the open photos above, and every number here comes
 * from the open evidence or is an estimate; none is measured off the renders.
 *
 * Drawn as: per rib, an outer member from the plaza up the hall wall, round
 * a broad curve and out along the wing's underside to the tip, and an inner
 * member from the skylight rim straight to the same tip;
 * between ribs, the hall's glass wall, a white band and its glazed roof up
 * to the skylight rims; the skylight in a slot between them; at each end a
 * solid white face (the end rib filled in) with the doors under a canopy.
 * The low model fills each rib's two members in as one white blade, every
 * second rib (3.0 m pitch); the detail model draws both members of all 57
 * ribs a side (1.5 m pitch at the plaza) with the sky between them, and the
 * stiffener running along each wing.
 *
 * Estimated: the wings' tips along the axis (WING: 17 → 36 m reach and
 * 31 → 52.5 m high from the short end to the tall one, from the published
 * maximum, the east-end photos and the NAIP comb), the half-turn skew's
 * size, the hall wall's height before it curves out (38% of the tip's), the
 * wing's thickness, the members' sizes, the glazing line (12 m) and band,
 * the hall roof's line and the skylight level (31 m mid-length), how far
 * the end ribs lean out over the end faces (5 m), and the ribs lying in
 * cross-sections sheared at the ends rather than truly fanned.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { polyTris } from './berlin-oberbaum-bridge'
import { writeModel, type Slot } from './pretoria-union-buildings'

type XY = [number, number]
const ID = 'nyc-oculus', NAME = 'The Oculus'
const X0 = 1.2, Y0 = 0.75 // hall centre relative to the anchor (lidar)
const YB = 48 // half-length at the plaza (the end faces)
const LEAN = 5 // the end ribs lean out along the axis by this much at their tips

// The hall, along y (at the plaza): foot half-width, skylight rim height,
// glazing line. Symmetric.
const HALL: number[][] = [
  // y    b     zs    g
  [-YB, 7.2, 13.0, 6],
  [-43, 8.8, 17.0, 7.5],
  [-37, 10.4, 21.0, 9],
  [-30, 12.0, 24.5, 10.5],
  [-22, 13.3, 27.5, 11.5],
  [-12, 14.2, 30.0, 12],
  [0, 14.5, 31.0, 12],
  [12, 14.2, 30.0, 12],
  [22, 13.3, 27.5, 11.5],
  [30, 12.0, 24.5, 10.5],
  [37, 10.4, 21.0, 9],
  [43, 8.8, 17.0, 7.5],
  [YB, 7.2, 13.0, 6],
]
// The wings are not mirror images: the building is symmetric under a half
// turn about its centre. Each wing reaches furthest and rises highest towards
// one end and tapers towards the other, the two wings opposite ways: the
// −x wing towards the east (+y, Church Street) end, the +x wing towards the
// west. Open evidence: every photo from the east end shows the wing on the
// viewer's right (−x) much the larger; the overhead photo from the west shows
// the far (east) end's left (−x) wing running out in a long tail; the NAIP
// comb on the −x side widens to the east; and the +x wing stays clear of
// 3 WTC, which stands close on that side at the east end. The shape of the
// skew (look-only, see the header) follows renders of a detailed third-party
// model the user supplied: side elevation and plan.
// Indexed by s, the distance along the axis towards the wing's own tall end:
// tip reach and tip height.
const WING: number[][] = [
  // s    xt    zt
  [-YB, 17.0, 31.0],
  [-40, 20.0, 35.0],
  [-30, 24.0, 40.0],
  [-18, 28.0, 45.5],
  [-6, 31.0, 49.0],
  [6, 33.5, 51.0],
  [18, 35.5, 52.5],
  [30, 36.0, 52.0],
  [40, 34.5, 49.0],
  [YB, 32.0, 45.0],
]
/** Hermite spline through a table's rows (column 0 is the station). */
function interp(rows: number[][], y: number) {
  const a = Math.max(rows[0][0], Math.min(y, rows[rows.length - 1][0]))
  let i = 0
  while (i < rows.length - 2 && rows[i + 1][0] < a) i++
  const r0 = rows[i], r1 = rows[i + 1], h = r1[0] - r0[0], t = (a - r0[0]) / h
  const tan = (k: number, c: number) => {
    const p = rows[Math.max(0, k - 1)], n = rows[Math.min(rows.length - 1, k + 1)]
    return (n[c] - p[c]) / (n[0] - p[0] || 1)
  }
  const h00 = 2 * t ** 3 - 3 * t ** 2 + 1, h10 = t ** 3 - 2 * t ** 2 + t, h01 = -2 * t ** 3 + 3 * t ** 2, h11 = t ** 3 - t ** 2
  return (c: number) => h00 * r0[c] + h10 * h * tan(i, c) + h01 * r1[c] + h11 * h * tan(i + 1, c)
}
function at(y: number) {
  const v = interp(HALL, y)
  return { b: v(1), zs: v(2), g: v(3) }
}
/** The tip of the wing on `side` (+1 = +x) at station y. */
function tip(y: number, side: number) {
  const v = interp(WING, side < 0 ? y : -y)
  return { xt: v(1), zt: v(2) }
}
/** Half-width of the skylight slot: pinched shut towards the ends. */
const slotW = (y: number) => 1.6 * Math.sqrt(Math.max(0, 1 - (y / 46) ** 2))

const sub2 = (a: XY, b: XY): XY => [a[0] - b[0], a[1] - b[1]]
const nrm2 = (a: XY): XY => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l] }
const lerp2 = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const quadB = (a: XY, c: XY, b: XY, t: number): XY => [
  (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0],
  (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1],
]

type Section = {
  outer: XY[] // the outer member's outside edge, plaza → tip
  normals: XY[] // outward normals along it
  wall: XY[] // the hall wall under it, inset by the member's depth: plaza → band top
  jg: number // index in wall of the glazing line
  roof: XY[] // the hall's glazed roof, band top → rim's outer edge
  inner: XY[] // the inner member's top edge, tip → rim
  rim: XY[] // rim outer edge, crown, inner edge, slot floor
  sx: number
  zs: number
}

function section(y: number, detail: boolean, depth: number, side: number): Section {
  const s = { ...at(y), ...tip(y, side) }, sx = slotW(y), zs = s.zs
  // The wing is a straight plane of ribs from the skylight rim R out to the
  // tip; its top edge is the inner member, its underside runs parallel,
  // 3.2 m below at the root thinning to 1 m at the tip. The hall wall rises
  // from the plaza, leaning in a little, to about 38% of the tip's height,
  // then sweeps up and out in a broad curve into that underside, the white
  // surfaces either side of the trunk in the photos from the east end and the
  // reference renders; past the curve the wing overhangs open air.
  const R: XY = [sx + 0.6, zs + 0.6], TIP: XY = [s.xt, s.zt]
  const top = (x: number) => R[1] + ((TIP[1] - R[1]) * (x - R[0])) / (TIP[0] - R[0])
  const under = (x: number) => top(x) - (3.2 - 2.2 * Math.max(0, Math.min(1, (x - R[0]) / (TIP[0] - R[0]))))
  const xw = s.b - 1.5 * (s.b / 14.5) // the wall's top, leaning in
  const zk = under(xw), Wt: XY = [xw, Math.min(0.38 * s.zt, zk - 2)], xk = Math.min(s.b + 8, TIP[0] - 2), K2: XY = [xk, under(xk)]
  const wallAt = (z: number): XY => [s.b + ((xw - s.b) * z) / Wt[1], z]
  // The same number of samples at every station: wall to the glazing line,
  // to the band's top, on up the wall, round the knee, out along the underside.
  const n1 = detail ? 4 : 2, nw = detail ? 3 : 1, nk = detail ? 6 : 4, nu = detail ? 5 : 2
  const outer: XY[] = []
  for (let k = 0; k <= n1; k++) outer.push(wallAt((s.g * k) / n1))
  outer.push(wallAt(s.g + 2.5))
  for (let k = 1; k <= nw; k++) outer.push(wallAt(s.g + 2.5 + ((Wt[1] - s.g - 2.5) * k) / nw))
  const Ck: XY = [xw, zk]
  for (let k = 1; k <= nk; k++) outer.push(quadB(Wt, Ck, K2, k / nk))
  const U1: XY = [TIP[0] - 0.6, under(TIP[0] - 0.6)]
  for (let k = 1; k <= nu; k++) outer.push(lerp2(K2, U1, k / nu))
  outer.push(TIP)
  const normals = outer.map((_, i) => {
    const a = outer[Math.max(0, i - 1)], b = outer[Math.min(outer.length - 1, i + 1)]
    const d = nrm2(sub2(b, a))
    return [d[1], -d[0]] as XY
  })
  const jg = n1, kb = n1 + 1
  const wall = outer.slice(0, kb + 1).map((p, i) => [p[0] - normals[i][0] * depth, p[1] - normals[i][1] * depth] as XY)
  wall[0] = [wall[0][0], 0]
  const E: XY = [sx + 1.3, zs - 0.2], W = wall[kb]
  const nr = detail ? 5 : 3
  const roof: XY[] = []
  const Cr: XY = [(W[0] + E[0]) / 2 + 0.8, (W[1] + E[1]) / 2 + 1.2] // bowed out a little
  for (let k = 0; k <= nr; k++) roof.push(quadB(W, Cr, E, k / nr))
  const ni = detail ? 6 : 3
  const inner: XY[] = []
  for (let k = 0; k <= ni; k++) {
    const p = lerp2(TIP, R, k / ni)
    inner.push([p[0], p[1] - 0.4 * Math.sin((Math.PI * k) / ni)]) // nearly straight: the wings are planes of ribs
  }
  const rim: XY[] = [E, R, [sx, zs + 0.2], [sx, zs - 2.5]]
  return { outer, normals, wall, jg, roof, inner, rim, sx, zs }
}

/** A grid of points (rows along y, columns across the profile) with smooth normals, outward = away from `inside`. */
function grid(p: Part, rows: V3[][], inside: (q: V3) => V3, flat = false) {
  const N = rows.length, M = rows[0].length
  const orient = (n: V3, q: V3): V3 => {
    const o = inside(q)
    if (n[0] * (q[0] - o[0]) + n[1] * (q[1] - o[1]) + n[2] * (q[2] - o[2]) < 0) n = [-n[0], -n[1], -n[2]]
    const l = Math.hypot(...n) || 1
    return [n[0] / l, n[1] / l, n[2] / l]
  }
  const cross3 = (u: V3, v: V3): V3 => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  const d3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
  const normal = (i: number, j: number): V3 =>
    orient(cross3(d3(rows[Math.min(N - 1, i + 1)][j], rows[Math.max(0, i - 1)][j]), d3(rows[i][Math.min(M - 1, j + 1)], rows[i][Math.max(0, j - 1)])), rows[i][j])
  for (let i = 0; i < N - 1; i++) for (let j = 0; j < M - 1; j++) {
    const a = rows[i][j], b = rows[i + 1][j], c = rows[i + 1][j + 1], d = rows[i][j + 1]
    if (flat) {
      const mid: V3 = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2]
      const nn = orient(cross3(d3(c, a), d3(d, b)), mid)
      p.tri(a, b, c, undefined, undefined, undefined, [nn, nn, nn]); p.tri(a, c, d, undefined, undefined, undefined, [nn, nn, nn])
      continue
    }
    const na = normal(i, j), nb = normal(i + 1, j), nc = normal(i + 1, j + 1), nd = normal(i, j + 1)
    p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
    p.tri(a, c, d, undefined, undefined, undefined, [na, nc, nd])
  }
}

/** A flat blade: polygon `poly` (u across, z up) at y, `t` thick; `open[i]` hides edge i→i+1 (it lies on the hall). */
function blade(p: Part, poly: XY[], smooth: boolean[], open: boolean[], y: number, t: number, side: number) {
  const X = (u: number) => X0 + side * u
  const area = poly.reduce((s, a, i) => { const b = poly[(i + 1) % poly.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
  const ccw = area > 0
  for (const [a, b, c] of polyTris(poly)) {
    for (const [yy, ny] of [[y - t / 2, -1], [y + t / 2, 1]] as [number, number][]) {
      const n: V3 = [0, ny, 0]
      p.tri([X(a[0]), yy, a[1]], [X(b[0]), yy, b[1]], [X(c[0]), yy, c[1]], undefined, undefined, undefined, [n, n, n])
    }
  }
  const L = poly.length
  const edgeN = (i: number): XY => {
    const d = nrm2(sub2(poly[(i + 1) % L], poly[i]))
    return ccw ? [d[1], -d[0]] : [-d[1], d[0]]
  }
  const vertN = (i: number, e: number): XY => {
    if (!smooth[i]) return edgeN(e)
    const a = edgeN((i - 1 + L) % L), b = edgeN(i)
    return nrm2([a[0] + b[0], a[1] + b[1]])
  }
  for (let i = 0; i < L; i++) {
    if (open[i]) continue
    const j = (i + 1) % L, a = poly[i], b = poly[j]
    const na = vertN(i, i), nb = vertN(j, i)
    const A: V3 = [side * na[0], 0, na[1]], B: V3 = [side * nb[0], 0, nb[1]]
    const q = [[X(a[0]), y - t / 2, a[1]], [X(b[0]), y - t / 2, b[1]], [X(b[0]), y + t / 2, b[1]], [X(a[0]), y + t / 2, a[1]]] as V3[]
    p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [A, B, B])
    p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [A, B, A])
  }
}

/** A slender member along a polyline in one cross-section: `t` wide along y, `dep[i]` deep (inward of `nor[i]`). */
function member(p: Part, line: XY[], nor: XY[], dep: number[], y: number, t: number, side: number, capStart: boolean, capEnd: boolean) {
  const X = (u: number) => X0 + side * u
  const corners = line.map((q, i) => {
    const o: XY = [q[0], Math.max(0, q[1])], inn: XY = [q[0] - nor[i][0] * dep[i], Math.max(0, q[1] - nor[i][1] * dep[i])] // nothing below the plaza
    return [[X(o[0]), y - t / 2, o[1]], [X(o[0]), y + t / 2, o[1]], [X(inn[0]), y + t / 2, inn[1]], [X(inn[0]), y - t / 2, inn[1]]] as V3[]
  })
  const faceN = (i: number, k: number): V3 => {
    const n = nor[i]
    return [[side * n[0], 0, n[1]], [0, 1, 0], [-side * n[0], 0, -n[1]], [0, -1, 0]][k] as V3
  }
  for (let i = 0; i < line.length - 1; i++) {
    const r0 = corners[i], r1 = corners[i + 1]
    for (let k = 0; k < 4; k++) {
      const l = (k + 1) % 4, a = faceN(i, k), b = faceN(i + 1, k)
      p.tri(r0[k], r1[k], r1[l], undefined, undefined, undefined, [a, b, b])
      p.tri(r0[k], r1[l], r0[l], undefined, undefined, undefined, [a, b, a])
    }
  }
  const cap = (r: V3[], a: XY, b: XY) => {
    const d = nrm2(sub2(a, b)), n: V3 = [side * d[0], 0, d[1]]
    p.tri(r[0], r[1], r[2], undefined, undefined, undefined, [n, n, n]); p.tri(r[0], r[2], r[3], undefined, undefined, undefined, [n, n, n])
  }
  if (capStart) cap(corners[0], line[0], line[1])
  if (capEnd) cap(corners[corners.length - 1], line[line.length - 1], line[line.length - 2])
}

/** Lean the ends out along the axis, by up to LEAN at the tips of the end ribs. */
function shear(p: Part) {
  for (let i = 0; i < p.pos.length; i += 3) {
    const x = p.pos[i], z = p.pos[i + 1], y = -p.pos[i + 2] - Y0, a = Math.abs(y)
    const k = Math.min(1, Math.max(0, (a - 28) / (YB - 28))), w = k * k * (3 - 2 * k)
    const zt = tip(y, x >= X0 ? 1 : -1).zt
    p.pos[i + 2] = -(Y0 + y + Math.sign(y) * LEAN * w * Math.min(1, Math.max(0, z / zt)) ** 1.4)
  }
}

/** A square tube between two points, `w` across, its sides facing up/down and sideways. */
function tube(p: Part, a: V3, b: V3, w: number) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d)
  const t: V3 = [d[0] / l, d[1] / l, d[2] / l]
  let u: V3 = [t[1], -t[0], 0]; const lu = Math.hypot(...u) || 1; u = [u[0] / lu, u[1] / lu, 0]
  const v: V3 = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]]
  const h = w / 2, off = (q: V3, su: number, sv: number): V3 => [q[0] + h * (su * u[0] + sv * v[0]), q[1] + h * (su * u[1] + sv * v[1]), q[2] + h * (su * u[2] + sv * v[2])]
  const corners: [number, number][] = [[1, 1], [-1, 1], [-1, -1], [1, -1]]
  for (let k = 0; k < 4; k++) {
    const [s0, t0] = corners[k], [s1, t1] = corners[(k + 1) % 4]
    const n: V3 = [(s0 + s1) / 2 * u[0] + (t0 + t1) / 2 * v[0], (s0 + s1) / 2 * u[1] + (t0 + t1) / 2 * v[1], (s0 + s1) / 2 * u[2] + (t0 + t1) / 2 * v[2]]
    const q = [off(a, s0, t0), off(b, s0, t0), off(b, s1, t1), off(a, s1, t1)]
    p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [n, n, n]); p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [n, n, n])
  }
}

function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skipBottom = true) {
  const c: V3[] = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]
  const faces: [number[], V3][] = [[[4, 5, 6, 7], [0, 0, 1]], [[0, 1, 5, 4], [0, -1, 0]], [[1, 2, 6, 5], [1, 0, 0]], [[2, 3, 7, 6], [0, 1, 0]], [[3, 0, 4, 7], [-1, 0, 0]]]
  if (!skipBottom) faces.push([[0, 3, 2, 1], [0, 0, -1]])
  for (const [f, n] of faces) {
    p.tri(c[f[0]], c[f[1]], c[f[2]], undefined, undefined, undefined, [n, n, n])
    p.tri(c[f[0]], c[f[2]], c[f[3]], undefined, undefined, undefined, [n, n, n])
  }
}

function build(detail: boolean): Slot[] {
  const steel = new Part(), win = new Part(), sky = new Part(), door = new Part()
  // 114 rafters (published): 57 a side. The low model has every second one, filled in as blades.
  const nRib = detail ? 57 : 29, T = detail ? 0.8 : 1.7, depth = detail ? 0.9 : 1.0
  const ribYs = Array.from({ length: nRib }, (_, k) => -YB + T / 2 + ((2 * YB - T) * k) / (nRib - 1))

  // --- The hall: glass wall, white band, glazed roof, rim lips, skylight ---
  const stations = [-YB, ...ribYs.slice(1, -1), YB]
  const secsOf = (side: number) => stations.map((y) => section(y, detail, depth, side))
  const secsBy: Record<number, Section[]> = { 1: secsOf(1), [-1]: secsOf(-1) }
  for (const side of [1, -1]) {
    const secs = secsBy[side]
    const P = (u: number, y: number, z: number): V3 => [X0 + side * u, Y0 + y, z]
    const inside = (q: V3): V3 => [X0, q[1], Math.min(q[2], 6)]
    const rowsOf = (f: (s: Section) => XY[]) => secs.map((s, i) => f(s).map(([u, z]) => P(u, stations[i], z)))
    grid(win, rowsOf((s) => s.wall.slice(0, s.jg + 1)), inside)
    grid(steel, rowsOf((s) => s.wall.slice(s.jg)), inside)
    grid(sky, rowsOf((s) => s.roof), inside)
    grid(steel, rowsOf((s) => s.rim.slice(0, 3)), (q) => [X0 + side * (Math.abs(q[0] - X0) - 1.5), q[1], q[2] - 1.5], true)
    grid(steel, rowsOf((s) => s.rim.slice(2)), (q) => [X0 + side * (Math.abs(q[0] - X0) + 2), q[1], q[2]], true)
    grid(sky, rowsOf((s) => [[s.sx, s.zs - 2.5], [s.sx * 0.5, s.zs - 2.0], [0, s.zs - 1.8]]), (q) => [q[0], q[1], q[2] - 5])
  }
  if (detail) for (let k = 2; k < ribYs.length - 2; k += 2) {
    const y = ribYs[k], sx = slotW(y), zs = at(y).zs
    if (sx < 0.3) continue
    box(steel, X0 - sx, X0 + sx, Y0 + y - 0.15, Y0 + y + 0.15, zs - 1.85, zs - 1.5)
  }

  // --- Ribs ---
  for (const y of ribYs) {
    for (const side of [1, -1]) {
      const s = section(y, detail, depth, side)
      const no = s.outer.length, ni = s.inner.length - 1
      if (!detail) {
        // One white blade: outer member, tip, inner member, rim, then along the hall (hidden).
        const poly: XY[] = [...s.outer, ...s.inner.slice(1), s.rim[0], ...s.roof.slice(1, -1).reverse(), ...s.wall.slice(0, -1).reverse()]
        const smooth = poly.map(() => false), open = poly.map(() => false)
        for (let i = 1; i < no - 1; i++) smooth[i] = true
        for (let i = no; i < no + ni - 1; i++) smooth[i] = true
        for (let i = no + ni; i < poly.length; i++) open[i] = true
        blade(steel, poly, smooth, open, Y0 + y, T, side)
      } else {
        // Outer member: deep at the plaza, slimmer at the tip.
        const zt = tip(y, side).zt
        const dep = s.outer.map((q) => 1.6 - 0.9 * (q[1] / zt))
        member(steel, s.outer, s.normals, dep, Y0 + y, T, side, false, true)
        // Inner member, rim to tip, its depth hanging below its top edge.
        const line = s.inner.slice().reverse()
        const nor = line.map((_, i) => {
          const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], d = nrm2(sub2(b, a))
          return [-d[1], d[0]] as XY // up and out
        })
        const depIn = line.map((_, i) => 1.8 - 1.0 * (i / (line.length - 1)))
        member(steel, line, nor, depIn, Y0 + y, T, side, false, false)
      }
    }
  }
  // Detail: the stiffener running along each wing about 60% of the way out
  // (the dark arcs on the reference renders), a tube from rib to rib.
  if (detail) for (const side of [1, -1]) {
    const pts = ribYs.map((y) => {
      const s = section(y, detail, depth, side), q = lerp2(s.inner[s.inner.length - 1], s.inner[0], 0.6)
      return [X0 + side * q[0], Y0 + y, q[1] - 0.6] as V3
    })
    for (let k = 0; k < pts.length - 1; k++) tube(steel, pts[k], pts[k + 1], 0.45)
  }

  // --- Ends: the end rib filled in as one solid white face (photos from both
  // ends: a narrow trunk opening into the V of the wings, the skylight's U
  // notch at its root), the doors under a canopy at its foot ---
  for (const f of [-1, 1]) {
    const y = f * YB, i = f < 0 ? 0 : stations.length - 1, s = secsBy[1][i], sl = secsBy[-1][i]
    // The two halves differ: the wings are skewed.
    const half = (q: Section): XY[] => [...q.outer, ...q.inner.slice(1), q.rim[2]]
    const ring: XY[] = [...half(s), ...half(sl).reverse().map(([u, z]) => [-u, z] as XY)]
    const n: V3 = [0, f, 0], Y = Y0 + y, tri = (p: Part, q: V3[]) => p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [n, n, n])
    for (const [a, b, c] of polyTris(ring)) tri(steel, [[X0 + a[0], Y, a[1]], [X0 + b[0], Y, b[1]], [X0 + c[0], Y, c[1]]])
    const w = s.outer[0][0] - 1.0, Yd = Y + f * 0.05
    const d: V3[] = [[X0 - w, Yd, 0], [X0 + w, Yd, 0], [X0 + w, Yd, 4.5], [X0 - w, Yd, 4.5]]
    tri(door, [d[0], d[1], d[2]]); tri(door, [d[0], d[2], d[3]])
    const ya = f > 0 ? Y : Y - 2.4, yb = f > 0 ? Y + 2.4 : Y
    box(steel, X0 - w - 0.5, X0 + w + 0.5, ya, yb, 4.6, 5.1, false)
    if (detail) for (let k = 1; k < 5; k++) {
      const u = -w + (2 * w * k) / 5
      box(steel, X0 + u - 0.1, X0 + u + 0.1, f > 0 ? Yd : Yd - 0.12, f > 0 ? Yd + 0.12 : Yd, 0, 4.5)
    }
  }
  for (const part of [steel, win, sky, door]) shear(part)

  // Night: the white steel is floodlit from the plaza, fading up the wings.
  const flood = (p: V3, n: V3) => (n[2] > 0.85 ? 0.15 : Math.max(0.2, 0.9 - p[2] / 60))
  return [
    { part: steel, material: { ...finish('oculus-steel', 0xf3f1ec), floodlight: flood } },
    { part: win, material: windowVariant(2, 0x9bb0c0) },
    { part: sky, material: { ...PALETTE.glass, color: 0x8598aa } }, // the hall roof and skylight
    { part: door, material: { ...PALETTE.entrance, color: 0x9fb2c0 } }, // glazed doors, lit at night
  ]
}

if (import.meta.main) {
  const extras = { bearing: 128.0, osm: 'way/278033606', height: 52.5 }
  await writeModel(`${ID}.glb`, NAME, build(false), extras, 6500, 250_000)
  await writeModel(`${ID}.detail.glb`, NAME, build(true), extras, 40_000, 1_536_000)
}
