/**
 * Hallgrímskirkja, Reykjavík — procedural, CC0-1.0, no textures.
 * bun generators/reykjavik-hallgrimskirkja.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/reykjavik-hallgrimskirkja.glb, the low model (≤ 5,000 triangles):
 *   the square concrete tower with its pointed portal, clock faces, the
 *   belfry with three lancets a side and the stepped spire and cross; the
 *   two wings across the front, drawn as rows of real 3D column fins (basalt
 *   columns) on the front, back and end faces, stepping down from the tower
 *   in the concave curve that is the church's signature, with the dark wing
 *   roofs rising between them; the nave with its buttress pilasters, tall
 *   lancets, low side aisles and dark gabled roof; the round choir with its
 *   white pointed concrete roof and the low ambulatory round it.
 * - models/reykjavik-hallgrimskirkja.detail.glb (≤ 40,000 triangles), drawn
 *   from zoom 16: the same, with rounded column fronts and chamfered column
 *   tops, ribbed spire tiers with their small openings, the tower's slot
 *   windows, clock rings, window tracery bars, the nave pilasters' caps,
 *   the aisle buttress blocks and ribs on the choir roof.
 *
 * Frame: built turned to the church's axis. The nave's long sides run at
 * 328.4° true (OSM relation/6184378 edges), so the placement bearing is
 * 328.4: +y runs from the choir to the tower (north-west, towards
 * Skólavörðustígur), and the tower's front faces +y. Origin = area centroid
 * of the OSM outline relation/6184378 (lng -21.9267106, lat 64.1417959).
 * The church is symmetric about x = 0 and is built as one half, mirrored.
 * y = 0 is the ground: the hilltop is flat to about 1 m across the
 * footprint (Mapterhorn z12; z13-15 tiles are missing here), elevation 0.
 *
 * Evidence
 * - OSM relation/6184378 (building=church, the outline) and its parts, in
 *   this frame: the tower relation/6184379 (45.2 m, x ±4.75, y 14.1–23.5)
 *   and its stepped top way/414884130…414884135 (52–73 m, square rings
 *   narrowing from 8.9 m to 0.4 m); the nave relation/6184382 (26.9 m,
 *   gabled, roof 9 m: walls 17.9 m; x ±8.2, y -27.4…14.2); the side aisles
 *   relation/6184482 and 6184483 (4.5 m, x 8.2–10.4, buttress notches every
 *   4.2 m); the choir relation/6184394 (dome, 29 m, roof 12; r 5.3 round
 *   centre y -32.2) and way/414884124 (32 m, pyramidal); the ambulatory
 *   relation/6184484 (4.5 m); the wings as some sixty strips 5–12.8 m and
 *   front/back pilasters stepping 45.2 / 29.7 / 24.3 / 19.5 / 16.2 / 14 /
 *   12.6 / 11.3 / 10.5 … 5 m out to x ±24.7, the wing fronts at y 26.8,
 *   their backs at y 14.2. © OpenStreetMap contributors.
 * - Published (Wikipedia "Hallgrímskirkja"): 74.5 m tall, Guðjón
 *   Samúelsson, built 1945–1986, the wings shaped after basalt columns.
 * - Photos (Wikimedia Commons / Flickr via Openverse), each looked at
 *   beside renders:
 *   "Reykjavik Hallgrimskirkja.jpg" (MartinPutz, CC BY-SA 3.0: the front
 *     square on; measured for the fin curve: about 31 fins a side 0.64 m
 *     wide, heights fitted to the 5 m wing ends and the 74.5 m cross:
 *     44 / 40 / 36.5 / 32.5 / 28 / 24.4 / 20.3 / 16.3 / 13.8 / 11.7 / 10.3 /
 *     9.1 / 8.2 / 7.5 / 6.8 / 6.3 m, then 5.8–5.0 to the ends, agreeing with
 *     OSM's outer strips; the tower 9.6 m wide, its flat face to about
 *     47 m, the belfry 47–56 m with three lancets, the stepped spire to
 *     73 m; the portal arch about 3.3 m wide and 15 m high),
 *   "Hallgrimskirkja mai 2026.jpg" (Steinninn, CC BY 4.0: drone view from
 *     the front-left: the square tower with clocks on each face, the dark
 *     wing roofs curving up to the tower between the front and back fin
 *     rows, the nave's pilasters and lancets, the aisle buttress blocks and
 *     the white pointed choir roof),
 *   "Hallgrímskirkja Side.jpg" (Prosthetic Head, CC BY-SA 3.0: the wing's
 *     end face of about 12 columns, the nave side, its lancets and roof),
 *   "Hallgrímskirkja 2018 HDR.jpg" (DimaXmarxist, CC0: front-left, the
 *     tower's side fins and the nave),
 *   "Hallgrímskirkja, Reykjavík, Iceland, 20230506 1701 5375.jpg" (Jakub
 *     Hałun, CC BY-SA 4.0: front-right oblique),
 *   "Hallgrímskirkja in 2019.jpg" (Steve Jurvetson, CC BY 2.0: front),
 *   "Hallgrimskirkja East Elevation HDR 01" (Jack Torcello, CC BY-SA 2.0,
 *     Flickr 7077074915: the long side from the east),
 *   "Hallgrimskirkja" (tristanf, CC BY 2.0, Flickr 450481383: belfry
 *     lancets and the spire's column ribs close up),
 *   "Hallgrímskirkja at night.jpg" (DomStapleton, public domain: the
 *     floodlit front, lit clock and belfry).
 *
 * Measured / published / estimated: footprint, nave, aisles, choir and
 * wing extents from OSM; total height published; the fin curve, tower
 * stages and portal estimated from the frontal photo as above; the choir
 * roof's ogive profile estimated from the drone photo (OSM: 29–32 m); the
 * nave's ten bays from OSM's buttress notches.
 *
 * Colours: the concrete reads warm pale grey (#a29d93–#a8a499 in overcast
 * photos), pulled to palette lightness 0xd7d4cc; the roofs are dark grey
 * metal (#383a3c), pulled to 0x6e747a; windows the palette slate; doors and
 * the clock faces `entrance` (they glow at night, as the clocks do).
 *
 * Doubts: no licensed photo shows the choir end straight on, so the
 * ambulatory and the choir's lower drum follow OSM only; the wing roofs'
 * height next to the tower (24 m) is read from one drone photo; the
 * tower's flat-face height (47 m) is between OSM's 45.2 m and the photo
 * fit.
 *
 * Night: the church is floodlit from below: the concrete carries
 * _FLOODLIGHT, strongest low on the front; belfry openings glow (window),
 * the clocks glow (entrance). *
 * Fix pass (2026-12, loose and open parts): the belfry is capped, so the
 * spire's first tier (a little narrower) stands on it instead of hanging
 * over a 0.25 m ring slit into the open belfry. The nave walls and the back
 * gable run up into the roof's planes (they stopped 0.08-0.35 m short of
 * it, a slit into the open-topped nave) and the roof's overhang has an
 * underside. The choir drum is capped under the foot of its roof (a 0.2 m
 * ring was open there). The detail model's aisle buttress blocks have
 * sides down to the aisle roof and, at the west end where they run past
 * the aisle, a soffit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archPts, at, box, hipRoof, lathe, prism, qf, tf, tubePath, fanPlane, writeModel, type P2, type PF, type XY } from './prague-st-vitus-cathedral'

type M = { con: Part; roof: Part; win: Part; door: Part; D: boolean }

// ---------------------------------------------------------------- layout
const TX = 4.8 // tower half width
const TY0 = 16.4, TY1 = 26.0 // tower back and front faces
const TYC = (TY0 + TY1) / 2
const CORE = 47, BELL = 56, SPIRE = 73, CROSS = 74.5
const WX1 = 24.7 // wing ends
const WF = 26.8, WB = 14.2, FD = 0.8 // wing front, back, fin depth
const NX = 8.2, NY0 = -27.4, NY1 = TY0, EAVE = 17.9, RIDGE = 26.9
const AX = 10.4 // aisle outer face
const CH: XY = [0, -32.2], CHR = 5.5
const WROOF_MAX = 15.5

/** Front fin heights by distance out from the tower face (photo fit, see header). */
const CURVE: [number, number][] = [
  [0, 44.5], [0.3, 43.7], [0.95, 40.2], [1.57, 36.5], [2.2, 32.5], [2.8, 28.2], [3.4, 24.4], [4.0, 20.3], [4.6, 16.3],
  [5.4, 13.8], [6.1, 11.7], [6.8, 10.3], [7.4, 9.1], [8.0, 8.2], [8.6, 7.5], [9.3, 6.8], [10.2, 6.3], [12, 5.8], [15, 5.4], [20, 5.0],
]
function hf(o: number) {
  if (o <= CURVE[0][0]) return CURVE[0][1]
  for (let i = 1; i < CURVE.length; i++) {
    const [a, ha] = CURVE[i - 1], [b, hb] = CURVE[i]
    if (o <= b) return ha + ((o - a) / (b - a)) * (hb - ha)
  }
  return CURVE[CURVE.length - 1][1]
}
const hr = (o: number) => hf(o) - 0.7

// ---------------------------------------------------------------- pieces
/**
 * One basalt column standing on a wall: c is the centre of its back edge,
 * n the outward normal; w wide, d proud. Chamfered (low) or rounded
 * (detail) front, flat (low) or hipped (detail) top. Its back face is left
 * off, against the wall.
 */
function fin(m: M, c: XY, n: XY, w: number, d: number, z1: number) {
  const u: XY = [-n[1], n[0]]
  const P = (a: number, e: number): XY => [c[0] + u[0] * a + n[0] * e, c[1] + u[1] * a + n[1] * e]
  const h = w / 2
  const loc: [number, number][] = m.D
    ? [[-h, 0], [h, 0], [h, d - h * 0.75], [h * 0.7, d - h * 0.2], [0, d], [-h * 0.7, d - h * 0.2], [-h, d - h * 0.75]]
    : [[-h, 0], [h, 0], [h, d - h * 0.8], [h * 0.35, d], [-h * 0.35, d], [-h, d - h * 0.8]]
  const ring = loc.map(([a, e]) => P(a, e))
  const back = (p: XY, q: XY) => p === ring[0] && q === ring[1]
  prism(m.con, ring, 0, z1, !m.D, false, back)
  if (m.D) hipRoof(m.con, ring, z1, [P(0, d * 0.45)], z1 + Math.min(0.35, w * 0.45))
}

/** A face plane: o at its centre on the ground, u along it, n out. */
const face = (o: XY, u: XY, n: XY, z = 0): PF => ({ o: [o[0], o[1], z], u: [u[0], u[1], 0], n: [n[0], n[1], 0] })

/** A pointed (equilateral-ish) opening as a flush panel. */
function lancetPanel(p: Part, F: PF, a0: number, a1: number, z0: number, z1: number, d = 0.05, k = 0.9, seg = 3) {
  const w = a1 - a0, r = Math.max(0.5, k) * w, rise = Math.sqrt(r * r - (r - w / 2) ** 2)
  const zs = Math.min(z1 - rise, z1 - 0.01)
  fanPlane(p, F, [[a0, z0], [a1, z0], ...archPts(a0, a1, zs, k, seg).reverse()], d)
}

// ---------------------------------------------------------------- wing
function wing(m: M, s: number) {
  const X = (o: number) => s * (TX + o)
  const L = WX1 - TX
  // front and back rows of slim fins (about 0.64 m, as photographed)
  const nf = m.D ? 31 : 22
  const w = L / nf
  for (let i = 0; i < nf; i++) {
    const o = (i + 0.5) * w
    const z = hf(o)
    // the corner fins belong to the end face
    if (i === nf - 1) continue
    fin(m, [X(o), WF - FD], [0, 1], w * 0.86, FD, z)
    fin(m, [X(o), WB + FD], [0, -1], w * 0.86, FD, z)
  }
  // the end face: about a metre per column, all at the end height
  const ne = m.D ? 13 : 11
  const span = WF - WB, we = span / ne
  for (let i = 0; i < ne; i++) {
    const y = WB + (i + 0.5) * we
    fin(m, [s * (WX1 - FD), y], [s, 0], we * 0.86, FD, hf(L - 0.3))
  }
  // the body behind the fins and its dark roof, rising to the tower
  const nb = m.D ? 40 : 18
  const yb = WB + FD * 0.5, yf = WF - FD * 0.5
  const xe = L - FD * 0.5
  const os: number[] = []
  for (let i = 0; i <= nb; i++) os.push(xe * Math.pow(i / nb, 1.6))
  for (let i = 0; i < nb; i++) {
    const o0 = os[i], o1 = os[i + 1]
    const z0 = hr(o0), z1 = hr(o1)
    const a: V3 = [X(o0), yb, z0], b: V3 = [X(o1), yb, z1], c: V3 = [X(o1), yf, z1], d: V3 = [X(o0), yf, z0]
    qf((z0 + z1) / 2 > WROOF_MAX ? m.con : m.roof, a, b, c, d, [0, 0, 1])
    qf(m.con, [X(o0), yf, 0], [X(o1), yf, 0], [X(o1), yf, z1], [X(o0), yf, z0], [0, 1, 0])
    qf(m.con, [X(o0), yb, 0], [X(o1), yb, 0], [X(o1), yb, z1], [X(o0), yb, z0], [0, -1, 0])
  }
  const zEnd = hr(xe)
  qf(m.con, [X(xe), yb, 0], [X(xe), yf, 0], [X(xe), yf, zEnd], [X(xe), yb, zEnd], [s, 0, 0])
}

// ---------------------------------------------------------------- tower
function tower(m: M) {
  const D = m.D
  // the shaft
  box(m.con, -TX, TX, TY0, TY1, 0, CORE, false)
  // behind it, down to the wing backs, the shaft runs on to the height of the corner fins
  box(m.con, -TX, TX, WB, TY0 + 0.01, 0, CURVE[0][1], true)
  // the corner fins up the tower's front and back edges, the tallest of the curve
  for (const s of [-1, 1]) {
    for (const [y, n] of [[TY1, 1], [WB, -1]] as [number, number][]) {
      fin(m, [s * (TX - 0.35), y], [0, n], 0.7, 0.8, CURVE[0][1])
    }
  }
  // a plain parapet band where the shaft meets the belfry
  box(m.con, -TX - 0.15, TX + 0.15, TY0 - 0.15, TY1 + 0.15, CORE - 0.6, CORE, true)
  // the belfry, a little in, with three pointed openings a side
  const BH = TX - 0.35
  box(m.con, -BH, BH, TYC - BH, TYC + BH, CORE, BELL, true) // capped: the spire's first tier is a little narrower
  const faces: PF[] = [
    face([0, TYC + BH], [-1, 0], [0, 1]), face([0, TYC - BH], [1, 0], [0, -1]),
    face([BH, TYC], [0, 1], [1, 0]), face([-BH, TYC], [0, -1], [-1, 0]),
  ]
  for (const F of faces) {
    lancetPanel(m.win, F, -0.6, 0.6, CORE + 2.2, BELL - 1.0, 0.05, 0.9, D ? 4 : 2)
    for (const a of [-2.4, 2.4]) lancetPanel(m.win, F, a - 0.5, a + 0.5, CORE + 2.8, BELL - 1.9, 0.05, 0.9, D ? 4 : 2)
  }
  const shaft: PF[] = [
    face([0, TY1], [-1, 0], [0, 1]), face([0, TY0], [1, 0], [0, -1]),
    face([TX, TYC], [0, 1], [1, 0]), face([-TX, TYC], [0, -1], [-1, 0]),
  ]
  for (const F of shaft) {
    // the clock just under the belfry
    const zc = CORE - 2.9
    const n = D ? 20 : 12
    const pts: P2[] = Array.from({ length: n }, (_, i) => [1.15 * Math.cos((2 * Math.PI * i) / n), zc + 1.15 * Math.sin((2 * Math.PI * i) / n)])
    fanPlane(m.door, F, pts, 0.06)
    if (D) {
      tubePath(m.con, F, pts.map(([a, z]) => [a * 1.12, zc + (z - zc) * 1.12] as P2), 0.12, 0, 0.18, true)
      // hands
      tubePath(m.roof, F, [[0, zc], [0.15, zc + 0.75]], 0.05, 0.06, 0.12)
      tubePath(m.roof, F, [[0, zc], [-0.55, zc - 0.2]], 0.06, 0.06, 0.12)
    }
  }
  // the belfry's corner columns rising into the spire
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    box(m.con, sx > 0 ? BH - 0.9 : -BH, sx > 0 ? BH : -BH + 0.9, sy > 0 ? TYC + BH - 0.9 : TYC - BH, sy > 0 ? TYC + BH : TYC - BH + 0.9, BELL, BELL + 1.4, true)
  }
  // the stepped spire: square tiers narrowing to the top
  const NT = D ? 13 : 9
  for (let k = 0; k < NT; k++) {
    const t0 = k / NT, t1 = (k + 1) / NT
    const z0 = BELL + (SPIRE - BELL) * t0, z1 = BELL + (SPIRE - BELL) * t1
    const h = BH * (1 - 0.94 * Math.pow(t0, 0.92)) - 0.25
    box(m.con, -h, h, TYC - h, TYC + h, z0, z1, true)
    if (D && h > 1.3) {
      // the column ribs and the little openings between them on each tier
      const nr = Math.max(2, Math.round((2 * h) / 1.25))
      const fs: PF[] = [
        face([0, TYC + h], [-1, 0], [0, 1]), face([0, TYC - h], [1, 0], [0, -1]),
        face([h, TYC], [0, 1], [1, 0]), face([-h, TYC], [0, -1], [-1, 0]),
      ]
      for (const F of fs) {
        for (let r = 0; r <= nr; r++) {
          const a = -h + 0.2 + ((2 * h - 0.4) * r) / nr
          const P0 = at(F, a - 0.2, z0, 0), P1 = at(F, a + 0.2, z0, 0)
          const Q0 = at(F, a - 0.2, z1 + 0.35, 0.3), Q1 = at(F, a + 0.2, z1 + 0.35, 0.3)
          // a rib as a slim box proud of the tier face
          const R = (p: V3, e: number): V3 => [p[0] + F.n[0] * e, p[1] + F.n[1] * e, p[2]]
          qf(m.con, R(P0, 0.3), R(P1, 0.3), Q1, Q0, F.n)
          qf(m.con, P0, R(P0, 0.3), Q0, [Q0[0] - F.n[0] * 0.3, Q0[1] - F.n[1] * 0.3, Q0[2]], [-F.u[0], -F.u[1], 0])
          qf(m.con, R(P1, 0.3), P1, [Q1[0] - F.n[0] * 0.3, Q1[1] - F.n[1] * 0.3, Q1[2]], Q1, [F.u[0], F.u[1], 0])
          qf(m.con, Q0, Q1, [Q1[0] - F.n[0] * 0.3, Q1[1] - F.n[1] * 0.3, Q1[2]], [Q0[0] - F.n[0] * 0.3, Q0[1] - F.n[1] * 0.3, Q0[2]], [0, 0, 1])
          if (r < nr) {
            const am = a + (2 * h - 0.4) / nr / 2
            fanPlane(m.win, F, [[am - 0.14, z0 + 0.35], [am + 0.14, z0 + 0.35], [am + 0.14, z1 - 0.45], [am, z1 - 0.3], [am - 0.14, z1 - 0.45]], 0.04)
          }
        }
      }
    }
  }
  // the cross
  box(m.con, -0.12, 0.12, TYC - 0.12, TYC + 0.12, SPIRE, CROSS, true)
  box(m.con, -0.55, 0.55, TYC - 0.1, TYC + 0.1, CROSS - 0.65, CROSS - 0.4, true, true)

  // the portal on the front: a pointed arch frame, its tall window and the doors
  const F = face([0, TY1], [-1, 0], [0, 1])
  const pw = 1.65, z0 = 0, zt = 15
  const outer: P2[] = [[-pw - 0.6, z0], ...archPts(-pw - 0.6, pw + 0.6, zt - (pw + 0.6) * 1.75, 0.95, D ? 6 : 3), [pw + 0.6, z0]]
  tubePath(m.con, F, outer, 0.45, 0, D ? 0.9 : 0.7)
  if (D) tubePath(m.con, F, [[-pw - 0.1, z0], ...archPts(-pw - 0.1, pw + 0.1, zt - (pw + 0.1) * 1.75 - 0.4, 0.95, 6), [pw + 0.1, z0]], 0.18, 0, 0.45)
  lancetPanel(m.win, F, -pw + 0.2, pw - 0.2, 4.2, zt - 1.2, 0.05, 0.95, D ? 5 : 3)
  fanPlane(m.door, F, [[-1.3, 0], [1.3, 0], [1.3, 3.6], [-1.3, 3.6]], 0.05)
  if (D) {
    // tracery bars in the portal window, and the tower's narrow slot windows
    for (const a of [-0.55, 0.55]) tubePath(m.con, F, [[a, 4.2], [a, zt - 3.6]], 0.08, 0.04, 0.16)
    tubePath(m.con, F, [[-pw + 0.2, 3.9], [pw - 0.2, 3.9]], 0.18, 0.04, 0.2)
    for (const z of [18.5, 23, 27.5, 32, 36.5, 41]) fanPlane(m.win, F, [[-0.25, z], [0.25, z], [0.25, z + 1.1], [-0.25, z + 1.1]], 0.05)
  }
}

// ---------------------------------------------------------------- nave
function nave(m: M) {
  const D = m.D
  // the gabled roof, a little over the walls, and the back gable; the walls and the gable run up into the roof's
  // planes (they stopped 0.08-0.35 m short of it, leaving a slit into the open-topped nave)
  const o = 0.35
  const zw = EAVE - 0.3 + ((RIDGE - EAVE + 0.3) * o) / (NX + o) // the roof's underside over the wall line
  box(m.con, -NX, NX, NY0, NY1, 0, zw, false)
  qf(m.roof, [NX + o, NY0 - o, EAVE - 0.3], [NX + o, NY1, EAVE - 0.3], [0, NY1, RIDGE], [0, NY0 - o, RIDGE], [1, 0, 1])
  qf(m.roof, [-NX - o, NY1, EAVE - 0.3], [-NX - o, NY0 - o, EAVE - 0.3], [0, NY0 - o, RIDGE], [0, NY1, RIDGE], [-1, 0, 1])
  qf(m.roof, [NX + o, NY0 - o, EAVE - 0.3], [-NX - o, NY0 - o, EAVE - 0.3], [-NX - o, NY0 - o, EAVE - 0.55], [NX + o, NY0 - o, EAVE - 0.55], [0, -1, 0])
  tf(m.con, [NX, NY0, zw], [-NX, NY0, zw], [0, NY0, RIDGE], [0, -1, 0])
  // the overhang's undersides
  for (const s of [-1, 1]) {
    qf(m.roof, [s * (NX + o), NY0 - o, EAVE - 0.3], [s * (NX + o), NY1, EAVE - 0.3], [s * NX, NY1, zw], [s * NX, NY0 - o, zw], [0, 0, -1])
    qf(m.roof, [s * NX, NY0 - o, zw], [s * NX, NY0, zw], [0, NY0, RIDGE], [0, NY0 - o, RIDGE], [0, 0, -1])
  }
  // ten bays: buttress pilasters between them, a tall lancet in each
  const nb = 10, bw = (NY1 - 1.2 - NY0) / nb
  for (const s of [-1, 1]) {
    const F = face([s * NX, 0], [0, s], [s, 0])
    for (let k = 0; k <= nb; k++) {
      const y = NY0 + bw * k
      box(m.con, s > 0 ? NX : -NX - 0.55, s > 0 ? NX + 0.55 : -NX, y - 0.35, y + 0.35, 0, EAVE + (D ? 0.9 : 0.4), true)
      if (D) box(m.con, s > 0 ? NX : -NX - 0.35, s > 0 ? NX + 0.35 : -NX, y - 0.2, y + 0.2, EAVE + 0.9, EAVE + 1.6, true)
      if (k === nb) continue
      const yc = y + bw / 2
      const a = s * yc
      lancetPanel(m.win, F, a - 0.75, a + 0.75, 5.6, EAVE - 2.0, 0.05, 0.9, D ? 4 : 2)
      if (D) tubePath(m.con, F, [[a, 5.6], [a, EAVE - 3.6]], 0.07, 0.04, 0.14)
    }
    // the low side aisle with its buttress blocks
    box(m.con, s > 0 ? NX : -AX, s > 0 ? AX : -NX, NY0, WB, 0, 4.5, true)
    if (D) {
      for (let k = 0; k <= nb; k++) {
        const y = NY0 + bw * k
        const x0 = s > 0 ? AX : -AX, x1 = s * (AX + 0.4)
        box(m.con, Math.min(x0, x1), Math.max(x0, x1), y - 0.35, y + 0.35, 0, 4.9, false)
        // sloped top of the block, running back up to the nave wall
        qf(m.con, [s * (AX + 0.4), y - 0.35, 4.9], [s * (AX + 0.4), y + 0.35, 4.9], [s * NX, y + 0.35, 7.5], [s * NX, y - 0.35, 7.5], [s, 0, 1])
        // its sides down to the aisle roof, and where it runs past the aisle's end a soffit (it was open below there)
        for (const [e, sy] of [[-0.35, -1], [0.35, 1]] as [number, number][]) {
          qf(m.con, [s * (AX + 0.4), y + e, 4.5], [s * (AX + 0.4), y + e, 4.9], [s * NX, y + e, 7.5], [s * NX, y + e, 4.5], [0, sy, 0])
        }
        if (k === 0) qf(m.con, [s * NX, y - 0.35, 4.5], [s * AX, y - 0.35, 4.5], [s * AX, y + 0.35, 4.5], [s * NX, y + 0.35, 4.5], [0, 0, -1])
      }
      // small windows in the aisle
      const Fa = face([s * AX, 0], [0, s], [s, 0])
      for (let k = 0; k < nb; k++) {
        const a = s * (NY0 + bw * (k + 0.5))
        fanPlane(m.win, Fa, [[a - 0.9, 2.0], [a + 0.9, 2.0], [a + 0.9, 3.4], [a - 0.9, 3.4]], 0.05)
      }
    }
  }
}

// ---------------------------------------------------------------- choir
function choir(m: M) {
  const D = m.D, n = D ? 24 : 14
  lathe(m.con, CH[0], CH[1], [[CHR, 0], [CHR, 17], [CHR + 0.3, 17], [CHR + 0.3, 17.5], [0, 17.5]], n) // capped under the roof's foot
  // the white pointed concrete roof
  const prof: [number, number][] = []
  const N = D ? 9 : 5
  for (let i = 0; i <= N; i++) {
    const t = i / N
    const r = (CHR + 0.1) * Math.sqrt(1 - t) * (1 - 0.15 * t)
    prof.push([Math.max(r, 0), 17.5 + 13 * Math.pow(t, 0.9)])
  }
  prof[prof.length - 1] = [0, 30.5]
  lathe(m.con, CH[0], CH[1], prof, n, 0, true)
  lathe(m.con, CH[0], CH[1], [[0.18, 30.2], [0.18, 32], [0, 32]], 6)
  if (D) {
    // ribs on the choir roof
    for (let k = 0; k < 12; k++) {
      const t = (2 * Math.PI * k) / 12
      const pts: V3[] = prof.slice(0, -1).map(([r, z]) => [CH[0] + Math.cos(t) * (r + 0.12), CH[1] + Math.sin(t) * (r + 0.12), z])
      for (let i = 0; i < pts.length - 1; i++) {
        const A = pts[i], B = pts[i + 1], tn: V3 = [-Math.sin(t) * 0.12, Math.cos(t) * 0.12, 0]
        const nn: V3 = [Math.cos(t), Math.sin(t), 0.3]
        qf(m.con, [A[0] - tn[0], A[1] - tn[1], A[2]], [A[0] + tn[0], A[1] + tn[1], A[2]], [B[0] + tn[0], B[1] + tn[1], B[2]], [B[0] - tn[0], B[1] - tn[1], B[2]], nn)
      }
    }
    // tall windows round the choir drum
    for (let k = 0; k < 7; k++) {
      const t = Math.PI * (1.15 + (0.7 * k) / 6)
      const F = face([CH[0] + Math.cos(t) * CHR, CH[1] + Math.sin(t) * CHR], [-Math.sin(t), Math.cos(t)], [Math.cos(t), Math.sin(t)])
      lancetPanel(m.win, F, -0.55, 0.55, 6.5, 15.5, 0.08, 0.9, 3)
    }
  }
  // the low ambulatory round it
  lathe(m.con, CH[0], CH[1], [[8.4, 0], [8.4, 4.5], [0, 4.5]], D ? 24 : 14)
}

// ---------------------------------------------------------------- model
function build(D: boolean) {
  const m: M = { con: new Part(), roof: new Part(), win: new Part(), door: new Part(), D }
  tower(m)
  for (const s of [-1, 1]) wing(m, s)
  nave(m)
  choir(m)
  const floodlight = (p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : Math.max(0.35, 1 - p[2] / 90) * (n[1] > 0.3 ? 1 : 0.75))
  return [
    { part: m.con, material: { ...finish('hallgrims-concrete', 0xd6d4ce), floodlight } },
    { part: m.roof, material: finish('hallgrims-roof', 0x6e747a) },
    { part: m.win, material: PALETTE.window },
    { part: m.door, material: PALETTE.entrance },
  ]
}

if (import.meta.main) {
  const extras = { name: 'Hallgrímskirkja', bearing: 328.4 }
  await writeModel('reykjavik-hallgrimskirkja.glb', 'Hallgrímskirkja', build(false), 5000, 250_000, extras)
  await writeModel('reykjavik-hallgrimskirkja.detail.glb', 'Hallgrímskirkja (detail)', build(true), 40_000, 1_500_000, extras)
}
