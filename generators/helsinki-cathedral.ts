/**
 * Helsinki Cathedral (Helsingin tuomiokirkko) — procedural, CC0-1.0, no
 * textures.
 * bun generators/helsinki-cathedral.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/helsinki-cathedral.glb, the low model (≤ 5,000 triangles): the
 *   white Greek cross with its four porticoes of six columns and their
 *   pediments; the arms' low roofs and the half-round lunette attics; the
 *   raised square crossing with its parapet; the drum on its base ring, its
 *   twelve columns, entablature and attic; the tall green dome, lantern and
 *   gilded cross; the four corner towers with a pediment on each face, a
 *   small green dome and gilded lantern; the twelve zinc apostles on the
 *   pediments; the doors and windows; and the stone plinth the church
 *   stands on.
 * - models/helsinki-cathedral.detail.glb (≤ 40,000 triangles), drawn from
 *   zoom 16: the same, with column bases and flared Corinthian capitals
 *   with abaci, raking and horizontal pediment cornices, pilasters on the
 *   arms, a pierced balustrade round the crossing and the drum base,
 *   window surrounds, ribs on the dome and smoother domes, and statues
 *   with arms.
 *
 * Frame: built turned to the church's axes. The arms run at 357.6° true
 * (OSM way/1542850662 edges and the portico column rows), so the placement
 * bearing is 357.6: +y is the north portico, -y the south portico over
 * Senate Square, ±x the east and west porticoes. Origin = area centroid of
 * the outline way/1542850662 (lng 24.9521829, lat 60.1703787). The church
 * is symmetric in both axes and built from one quadrant's rules.
 *
 * Ground: the church stands on a level terrace; Mapterhorn z15 falls about
 * 5 m from the west portico to the east one across the footprint. y = 0 is
 * the lowest ground (east), and the church's floor is set 5.4 m up on a
 * plain stone plinth hugging the footprint (the terrace's retaining wall,
 * seen on the east side in the aerial), so the west portico isn't buried.
 * Elevation 0. The monumental stair to Senate Square is the city's, not
 * the building's, and is left out.
 *
 * Evidence
 * - OSM way/1542850662 (building=cathedral, 59 m) and its parts, in this
 *   frame (heights above the floor): the crossing way/1542850736 (24 m
 *   square, 28 m); the arms way/1542850726/729/732/733 (23 m wide, out to
 *   ±24.5, 23.6 m with a 3.5 m roof); the porticoes way/1542850723/724/
 *   725/747 (24.8 m wide, out to ±29.1, entablature at 16, pediment to
 *   20.7) on 0.75 m platforms way/1542850727/728/734/751, each with six
 *   2.1 m columns way/1542850664… (0.2–16 m) at x -10.2, -6.5, -2.8, 2.6,
 *   6.4, 10.3; the corner towers way/1542850680/708/721/735 (6.7 m square,
 *   30 m) with pediment roofs 26–29 m, domes 30–34 m and gilded onions to
 *   36 and crosses to 38; the lunettes way/1542850693/706/737/739 (half
 *   round, 24.7 m); the drum way/1542850744 (r 7.65 to 32 m), its twelve
 *   columns way/1542850687… (r 6.8, 32–41 m), entablature 41–43, cornice
 *   43–43.5 (r 8.25), attic 43.5–45.5; the dome way/1542850746 (r 6.85,
 *   45.5–53 m), lantern 52.5–57 and gilded onion and cross to 61 m.
 *   © OpenStreetMap contributors.
 * - Published (Wikipedia "Helsinki Cathedral"): 62 m tall, Carl Ludvig
 *   Engel, finished 1852 by Ernst Lohrmann; zinc statues of the twelve
 *   apostles at the corners and apexes of the pediments.
 * - Photos (Wikimedia Commons), each looked at beside renders:
 *   "Catedral Luterana de Helsinki, Finlandia, 2012-08-14, DD 14.JPG"
 *     (Diego Delso, CC BY-SA 3.0: the south and west porticoes from the
 *     south-west: the drum's columns and windows, a corner tower's
 *     pediment and arched window, the statues),
 *   "Helsinki July 2013-27a.jpg" (Alvesgaspar, CC BY-SA 3.0: the south
 *     front square on),
 *   "Lutheran Cathedral Helsinki.jpg" (Hans Hillewaert, CC BY-SA 3.0:
 *     south-west oblique),
 *   "Helsinki cathedral 2019.jpg" (Zache, CC BY-SA 4.0: south front),
 *   "Helsinki Cathedral 2.jpg" (Slyronit, CC BY-SA 4.0: from the south-east
 *     across the square),
 *   "Lutheran Cathedral in Helsinki - dome.JPG" (Pudelek, CC BY-SA 3.0: the
 *     drum and dome close up),
 *   "Sky-foto Möller - Aerial photograph of Helsinki Cathedral from above
 *     it in 1976.jpg" (Sky-foto Möller, CC BY 4.0: the plan, the arms' and
 *     towers' roofs, the lunettes, the terrace),
 *   "Helsinki ilmakuva tuomiokirkko.JPG" (Paasikivi, CC BY-SA 3.0: from
 *     the north-west, far),
 *   "Näkymä Säätytalon rappusilta kohti Tuomiokirkkoa … hkm.HKMS000005-
 *     000012jz.jpg" (Volker von Bonin, CC BY 4.0: the north side).
 *
 * Measured / published / estimated: plan and heights from OSM; total
 * height published; column capitals, window sizes, the corner towers'
 * pediments and attic, the lunettes' windows and the statues' size (about
 * 3 m) estimated from the photos; the plinth height (5.4 m) estimated from
 * the terrain and the aerial.
 *
 * Colours: walls white (photos near white; 0xf2efe7, a touch under pure
 * white); the domes green copper (#4f8a70–#587172 in sun and shade), the
 * palette patina; the arms' roofs pale grey-green metal (OSM #b4c9b3,
 * 0x9fb0a6); onions, balls and crosses gilt (0xd4b158); windows slate;
 * doors oak (as `entrance`, lit at night).
 *
 * Doubts: the north and west sides are seen only far off or in old
 * photos; the corner towers' attic between pediment and dome is
 * simplified; the arms' window layout is reduced to one bay a side.
 *
 * Night: the cathedral is floodlit white: the walls carry _FLOODLIGHT,
 * strongest on the porticoes and the drum; windows glow.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { at, box, hipRoof, fanPlane, lathe, obox, prism, qf, tf, tubePath, writeModel, type P2, type PF, type XY } from './prague-st-vitus-cathedral'

type M = { w: Part; roof: Part; dome: Part; gold: Part; win: Part; door: Part; D: boolean }

const F0 = 5.4 // floor on the plinth
const CR = 11.6 // crossing half
const AW = 11.5, AL = 24.5, AEAVE = 20.1, ARIDGE = 23.6 // arms
const PW = 12.4, PE = 29.1, PENT = 16, PCOR = 17.4, PAPEX = 20.7 // porticoes
const COLS = [-10.2, -6.5, -2.8, 2.6, 6.4, 10.3], COLY = 27.5, COLR = 1.02
const TW: XY = [13, 13], TH = 3.35 // corner towers
const face = (o: XY, u: XY, n: XY, z = 0): PF => ({ o: [o[0], o[1], z], u: [u[0], u[1], 0], n: [n[0], n[1], 0] })
const Z = (z: number) => F0 + z

/** Rotate a plan point by k quarter turns (the four arms). */
const rot = (p: XY, k: number): XY => {
  let [x, y] = p
  for (let i = 0; i < ((k % 4) + 4) % 4; i++) [x, y] = [-y, x]
  return [x, y]
}

function column(m: M, c: XY, r: number, z0: number, z1: number) {
  const D = m.D, n = D ? 14 : 8
  if (D) {
    lathe(m.w, c[0], c[1], [[r * 1.3, z0], [r * 1.3, z0 + 0.3], [r * 1.12, z0 + 0.55], [r, z0 + 0.7]], n)
    lathe(m.w, c[0], c[1], [[r, z0 + 0.7], [r * 0.86, z1 - r * 1.3]], n, 0, true)
    // the Corinthian capital: a flared bell, then the square abacus
    lathe(m.w, c[0], c[1], [[r * 0.86, z1 - r * 1.3], [r * 1.05, z1 - r * 0.7], [r * 1.35, z1 - r * 0.3]], n, 0, true)
    obox(m.w, c, [1, 0], r * 1.4, r * 1.4, z1 - r * 0.3, z1, true)
  } else {
    lathe(m.w, c[0], c[1], [[r, z0], [r * 0.88, z1 - r * 0.6], [r * 1.25, z1]], n)
  }
}

/** A gabled roof over a plan rectangle, ridge along v (unit), from eave ze to ridge zr. */
function gable(p: Part, ends: Part | null, c: XY, v: XY, half: number, len0: number, len1: number, ze: number, zr: number, ov = 0.3) {
  const u: XY = [v[1], -v[0]]
  const P = (a: number, l: number, z: number): V3 => [c[0] + u[0] * a + v[0] * l, c[1] + u[1] * a + v[1] * l, z]
  qf(p, P(half + ov, len0, ze - ov * 0.4), P(half + ov, len1, ze - ov * 0.4), P(0, len1, zr), P(0, len0, zr), [u[0], u[1], 1])
  qf(p, P(-half - ov, len1, ze - ov * 0.4), P(-half - ov, len0, ze - ov * 0.4), P(0, len0, zr), P(0, len1, zr), [-u[0], -u[1], 1])
  if (ends) {
    tf(ends, P(half, len1, ze), P(-half, len1, ze), P(0, len1, zr - 0.15), [v[0], v[1], 0])
    tf(ends, P(half, len0, ze), P(-half, len0, ze), P(0, len0, zr - 0.15), [-v[0], -v[1], 0])
  }
}

/** A simple standing figure (the zinc apostles), about h tall. */
function statue(m: M, c: XY, z0: number, h: number, facing: XY) {
  const D = m.D, n = D ? 8 : 5
  box(m.w, c[0] - 0.45, c[0] + 0.45, c[1] - 0.45, c[1] + 0.45, z0, z0 + 0.35, true)
  const s = h / 3
  if (D) {
    lathe(m.w, c[0], c[1], [[0.48 * s, z0 + 0.35], [0.4 * s, z0 + 1.6 * s], [0.34 * s, z0 + 2.3 * s], [0.42 * s, z0 + 2.45 * s], [0.2 * s, z0 + 2.55 * s], [0, z0 + 2.56 * s]], n)
    lathe(m.w, c[0], c[1], [[0.001, z0 + 2.55 * s], [0.19 * s, z0 + 2.62 * s], [0.2 * s, z0 + 2.8 * s], [0.12 * s, z0 + 2.95 * s], [0, z0 + 3.0 * s]], n, 0, true)
  } else {
    lathe(m.w, c[0], c[1], [[0.5 * s, z0 + 0.35], [0.36 * s, z0 + 2.35 * s], [0.18 * s, z0 + 2.5 * s], [0.24 * s, z0 + 2.75 * s], [0, z0 + 3.0 * s]], n)
  }
  if (D) {
    // a raised arm, holding the apostle's attribute
    const u: XY = [-facing[1], facing[0]]
    const A: V3 = [c[0] + u[0] * 0.38 * s, c[1] + u[1] * 0.38 * s, z0 + 2.25 * s]
    const B: V3 = [c[0] + u[0] * 0.55 * s + facing[0] * 0.3 * s, c[1] + u[1] * 0.55 * s + facing[1] * 0.3 * s, z0 + 1.6 * s]
    const Cc: V3 = [B[0] + facing[0] * 0.15, B[1] + facing[1] * 0.15, z0 + 2.9 * s]
    for (const [P, Q] of [[A, B], [B, Cc]] as [V3, V3][]) {
      const d: V3 = [Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]]
      const L = Math.hypot(...d)
      // a thin square bar
      const e = 0.07 * s
      const sec = (C: V3): V3[] => [[C[0] - e, C[1] - e, C[2]], [C[0] + e, C[1] - e, C[2]], [C[0] + e, C[1] + e, C[2]], [C[0] - e, C[1] + e, C[2]]]
      const a = sec(P), b = sec(Q)
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4
        const mdl: V3 = [(a[i][0] + a[j][0]) / 2 - P[0], (a[i][1] + a[j][1]) / 2 - P[1], 0]
        qf(m.w, a[i], a[j], b[j], b[i], mdl)
      }
      void L
    }
  }
}

/** One arm with its portico, built facing -y then turned k quarter turns. */
function arm(m: M, k: number) {
  const D = m.D
  const R = (p: XY) => rot(p, k)
  const RV = (p: V3): V3 => { const q = rot([p[0], p[1]], k); return [q[0], q[1], p[2]] }
  const out = R([0, -1]), side = R([1, 0])
  // the arm walls from the crossing out to its end
  prism(m.w, [R([-AW, -CR]), R([AW, -CR]), R([AW, -AL]), R([-AW, -AL])], Z(0), Z(AEAVE), false)
  // cornice band
  prism(m.w, [R([-AW - 0.35, -CR]), R([AW + 0.35, -CR]), R([AW + 0.35, -AL - 0.35]), R([-AW - 0.35, -AL - 0.35])], Z(AEAVE - 1.1), Z(AEAVE - 0.4), true)
  // a plain attic over the cornice, and a low hipped roof behind it
  prism(m.w, [R([-AW, -CR]), R([AW, -CR]), R([AW, -AL]), R([-AW, -AL])], Z(AEAVE - 0.4), Z(AEAVE + 1.3), false)
  hipRoof(m.roof, [R([-AW, -CR + 0.01]), R([AW, -CR + 0.01]), R([AW, -AL]), R([-AW, -AL])], Z(AEAVE + 1.3), [R([0, -CR + 0.01]), R([0, -AL + AW * 0.8])], Z(ARIDGE))
  // the portico: platform, columns, entablature, pediment
  box(m.w, Math.min(R([-PW - 0.6, -AL])[0], R([PW + 0.6, -PE - 0.9])[0]), Math.max(R([-PW - 0.6, -AL])[0], R([PW + 0.6, -PE - 0.9])[0]),
    Math.min(R([-PW - 0.6, -AL])[1], R([PW + 0.6, -PE - 0.9])[1]), Math.max(R([-PW - 0.6, -AL])[1], R([PW + 0.6, -PE - 0.9])[1]), Z(0), Z(0.75), true)
  for (const x of COLS) column(m, R([x, -COLY]), COLR, Z(0.75), Z(PENT))
  // the outer columns have a partner behind, by the arm wall
  for (const x of [COLS[0], COLS[5]]) column(m, R([x, -AL - 1.4]), COLR, Z(0.75), Z(PENT))
  const ent = [R([-PW, -AL]), R([PW, -AL]), R([PW, -PE]), R([-PW, -PE])]
  prism(m.w, ent, Z(PENT), Z(PCOR), false, true)
  const cor = [R([-PW - 0.4, -AL]), R([PW + 0.4, -AL]), R([PW + 0.4, -PE - 0.4]), R([-PW - 0.4, -PE - 0.4])]
  prism(m.w, cor, Z(PCOR), Z(PCOR + 0.45), true, true)
  gable(m.roof, m.w, R([0, 0]), out, PW + 0.4, AL, PE + 0.4, Z(PCOR + 0.45), Z(PAPEX), 0.25)
  const Fp = face(R([0, -PE - 0.4]), R([-1, 0]), out)
  if (D) {
    // raking cornices round the tympanum
    tubePath(m.w, Fp, [[-PW - 0.3, PCOR + 0.6], [0, PAPEX - 0.05], [PW + 0.3, PCOR + 0.6]], 0.22, 0, 0.35)
    tubePath(m.w, face(R([0, -PE]), R([-1, 0]), out), [[-PW, PENT + 0.55], [PW, PENT + 0.55]], 0.12, 0, 0.18)
  }
  // the end wall in the portico: the door, a window over it, framed
  const Fe = face(R([0, -AL]), R([-1, 0]), out)
  fanPlane(m.door, Fe, [[-1.6, F0], [1.6, F0], [1.6, F0 + 6.2], [-1.6, F0 + 6.2]], 0.05)
  fanPlane(m.win, Fe, [[-1.4, F0 + 7.2], [1.4, F0 + 7.2], [1.4, F0 + 9.4], [-1.4, F0 + 9.4]], 0.05)
  if (D) {
    tubePath(m.w, Fe, [[-1.9, F0], [-1.9, F0 + 6.6], [1.9, F0 + 6.6], [1.9, F0]], 0.25, 0, 0.3)
    obox(m.w, R([0, -AL - 0.3]), side, 2.4, 0.3, Z(6.7), Z(7.0), true)
    for (const a of [-7.2, 7.2]) fanPlane(m.win, Fe, [[a - 1.0, F0 + 4.0], [a + 1.0, F0 + 4.0], [a + 1.0, F0 + 8.5], [a - 1.0, F0 + 8.5]], 0.05)
  }
  // the arm's side walls: one bay of windows each side, between the tower and the portico
  for (const s of [-1, 1]) {
    const Fs = face(R([s * AW, -20.2]), R([0, -s]), R([s, 0]))
    const pts = (a0: number, a1: number, z0: number, z1: number): P2[] => [[a0, z0], [a1, z0], [a1, z1], [a0, z1]]
    fanPlane(m.win, Fs, pts(-1.3, 1.3, F0 + 4.2, F0 + 10.0), 0.05)
    fanPlane(m.win, Fs, pts(-1.0, 1.0, F0 + 11.6, F0 + 13.8), 0.05)
    if (D) {
      tubePath(m.w, Fs, [[-1.55, F0 + 4.2], [-1.55, F0 + 10.25], [1.55, F0 + 10.25], [1.55, F0 + 4.2]], 0.22, 0, 0.25)
      obox(m.w, R([s * (AW + 0.3), -20.2]), R([0, 1]), 2.0, 0.3, Z(10.4), Z(10.8), true)
      // corner pilasters and one by the tower
      for (const y of [-AL + 0.45, -16.9]) obox(m.w, R([s * (AW + 0.18), y]), R([0, 1]), 0.45, 0.18, Z(0), Z(AEAVE - 1.1), false)
    }
  }
  // the half-round lunette attic on the arm roof, against the crossing
  const lc = R([0, -CR])
  const n = D ? 12 : 6
  const ring: V3[] = []
  for (let i = 0; i <= n; i++) {
    const t = Math.PI + (Math.PI * i) / n // half circle out along the arm
    const p = R([3.6 * Math.cos(t), -CR + 2.7 * Math.sin(t)])
    ring.push([p[0], p[1], 0])
  }
  const zl0 = Z(AEAVE + 0.5), zl1 = Z(24.3)
  for (let i = 0; i < n; i++) {
    const a = ring[i], b = ring[i + 1]
    const mm: V3 = [(a[0] + b[0]) / 2 - lc[0], (a[1] + b[1]) / 2 - lc[1], 0]
    qf(m.w, [a[0], a[1], zl0], [b[0], b[1], zl0], [b[0], b[1], zl1], [a[0], a[1], zl1], mm)
    tf(m.roof, [lc[0], lc[1], zl1 + 0.4], [a[0], a[1], zl1], [b[0], b[1], zl1], [0, 0, 1])
    // a window in each segment, the half-round thermal window read as panels
    if (i % 2 === (D ? 1 : 0) || D) {
      const sh = 0.18
      const A2: V3 = [a[0] + (b[0] - a[0]) * sh, a[1] + (b[1] - a[1]) * sh, 0], B2: V3 = [b[0] + (a[0] - b[0]) * sh, b[1] + (a[1] - b[1]) * sh, 0]
      const o = 0.05
      const N: V3 = [mm[0], mm[1], 0], l = Math.hypot(N[0], N[1]) || 1
      const off = (p: V3, z: number): V3 => [p[0] + (N[0] / l) * o, p[1] + (N[1] / l) * o, z]
      qf(m.win, off(A2, zl0 + 0.8), off(B2, zl0 + 0.8), off(B2, zl1 - 0.8), off(A2, zl1 - 0.8), mm)
    }
  }
  // three apostles on the pediment: the apex and the two ends
  statue(m, R([0, -PE - 0.1]), Z(PAPEX - 0.3), 3.0, out)
  for (const s of [-1, 1]) statue(m, R([s * (PW - 0.3), -PE - 0.1]), Z(PCOR + 0.45), 2.8, out)
  void RV
}

function cornerTower(m: M, q: number) {
  const D = m.D
  const c = rot(TW, q)
  box(m.w, c[0] - TH, c[0] + TH, c[1] - TH, c[1] + TH, Z(0), Z(26), false)
  box(m.w, c[0] - TH - 0.25, c[0] + TH + 0.25, c[1] - TH - 0.25, c[1] + TH + 0.25, Z(25.6), Z(26.2), true, true)
  // the attic behind the pediments
  box(m.w, c[0] - TH + 0.5, c[0] + TH - 0.5, c[1] - TH + 0.5, c[1] + TH - 0.5, Z(26.2), Z(30), true)
  // a pediment with a raking roof on each face, an arched window under it
  for (let k = 0; k < 4; k++) {
    const n = rot([0, -1], k), u = rot([-1, 0], k)
    const F = face([c[0] + n[0] * TH, c[1] + n[1] * TH], u, n)
    const zb = Z(26.2), zt = Z(28.9)
    const A = at(F, -TH - 0.2, zb, 0.2), B = at(F, TH + 0.2, zb, 0.2), C = at(F, 0, zt, 0.2)
    tf(m.w, A, B, C, [n[0], n[1], 0])
    const back = (p: V3): V3 => [p[0] - n[0] * 2.2, p[1] - n[1] * 2.2, p[2]]
    qf(m.roof, A, C, back(C), back(A), [u[0] * -1 + n[0] * 0.2, u[1] * -1 + n[1] * 0.2, 1])
    qf(m.roof, C, B, back(B), back(C), [u[0] + n[0] * 0.2, u[1] + n[1] * 0.2, 1])
    if (D) tubePath(m.w, F, [[-TH - 0.1, 26.4 + F0], [0, 28.85 + F0], [TH + 0.1, 26.4 + F0]], 0.16, 0.2, 0.45)
    // the arched window, above the arm roofs
    const w = 1.0, z0 = Z(20.8), zs = Z(24.0)
    const arch: P2[] = []
    const ns = D ? 8 : 4
    for (let i = 0; i <= ns; i++) arch.push([w * Math.cos((Math.PI * i) / ns), zs + w * Math.sin((Math.PI * i) / ns)])
    fanPlane(m.win, F, [[-w, z0], [w, z0], ...arch.slice(0, -1).slice(1), [-w, zs]], 0.05)
    if (D) tubePath(m.w, F, [[-w - 0.2, z0], [-w - 0.2, zs], ...arch.map(([a, z]) => [a * 1.2, zs + (z - zs) * 1.2] as P2).reverse().slice(1, -1), [w + 0.2, zs], [w + 0.2, z0]], 0.15, 0, 0.22)
  }
  // the small green dome, gilded onion and cross
  const nd = D ? 16 : 10
  const prof: [number, number][] = []
  for (let i = 0; i <= (D ? 7 : 4); i++) {
    const t = (Math.PI / 2) * (i / (D ? 7 : 4))
    prof.push([3.0 * Math.cos(t), Z(30) + 3.4 * Math.sin(t)])
  }
  lathe(m.dome, c[0], c[1], [[3.1, Z(30)], ...prof], nd, 0, true)
  lathe(m.gold, c[0], c[1], [[0.35, Z(33.3)], [0.8, Z(34.3)], [0.55, Z(35.3)], [0.12, Z(36)], [0.1, Z(36.6)]], D ? 10 : 6, 0, true)
  box(m.gold, c[0] - 0.09, c[0] + 0.09, c[1] - 0.09, c[1] + 0.09, Z(36.4), Z(38), true)
  box(m.gold, c[0] - 0.5, c[0] + 0.5, c[1] - 0.08, c[1] + 0.08, Z(37.1), Z(37.35), true, true)
}

function crossing(m: M) {
  const D = m.D
  box(m.w, -CR, CR, -CR, CR, Z(0), Z(28), false)
  box(m.roof, -CR + 0.05, CR - 0.05, -CR + 0.05, CR - 0.05, Z(27.9), Z(28), true)
  box(m.w, -CR - 0.3, CR + 0.3, -CR - 0.3, CR + 0.3, Z(27.2), Z(27.8), true, true)
  // the parapet (a pierced balustrade in detail)
  const ring: XY[] = [[-CR, -CR], [CR, -CR], [CR, CR], [-CR, CR]]
  for (let i = 0; i < 4; i++) {
    const a = ring[i], b = ring[(i + 1) % 4]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    const nN: XY = [d[1], -d[0]]
    const mid: XY = [(a[0] + b[0]) / 2 - nN[0] * 0.2, (a[1] + b[1]) / 2 - nN[1] * 0.2]
    if (!D) obox(m.w, mid, d, L / 2, 0.2, Z(28), Z(29), true)
    else {
      obox(m.w, mid, d, L / 2, 0.24, Z(28.85), Z(29.1), true, true)
      obox(m.w, mid, d, L / 2, 0.24, Z(28), Z(28.2), true)
      for (let k = 0; k <= 16; k++) {
        const p: XY = [a[0] + d[0] * (L * k) / 16 - nN[0] * 0.2, a[1] + d[1] * (L * k) / 16 - nN[1] * 0.2]
        obox(m.w, p, d, 0.11, 0.11, Z(28.2), Z(28.85), false)
      }
    }
  }
}

function drum(m: M) {
  const D = m.D, n = D ? 32 : 16
  // the base ring with its balustrade
  lathe(m.w, 0, 0, [[7.65, Z(28)], [7.65, Z(31.2)], [7.9, Z(31.2)], [7.9, Z(31.5)], [0, Z(31.5)]], n)
  if (D) {
    lathe(m.w, 0, 0, [[7.75, Z(32.2)], [7.75, Z(32.45)], [6.0, Z(32.45)]], n)
    for (let k = 0; k < 48; k++) {
      const t = (2 * Math.PI * k) / 48
      obox(m.w, [7.6 * Math.cos(t), 7.6 * Math.sin(t)], [Math.cos(t), Math.sin(t)], 0.1, 0.1, Z(31.5), Z(32.2), false)
    }
  } else lathe(m.w, 0, 0, [[7.75, Z(31.5)], [7.75, Z(32.3)], [6.0, Z(32.3)]], n)
  // the drum wall, its windows between the twelve columns
  lathe(m.w, 0, 0, [[5.9, Z(31.5)], [5.9, Z(41)]], n)
  for (let k = 0; k < 12; k++) {
    const t = (2 * Math.PI * (k + 0.5)) / 12 + Math.PI / 12 * 0
    const tc = (2 * Math.PI * k) / 12 + Math.PI / 12
    column(m, [6.8 * Math.cos(tc), 6.8 * Math.sin(tc)], 0.55, Z(32.3), Z(41))
    const F = face([5.9 * Math.cos(t + Math.PI / 12 - Math.PI / 12), 5.9 * Math.sin(t)], [-Math.sin(t), Math.cos(t)], [Math.cos(t), Math.sin(t)])
    F.o = [5.92 * Math.cos(t), 5.92 * Math.sin(t), 0]
    fanPlane(m.win, F, [[-0.75, Z(33.3)], [0.75, Z(33.3)], [0.75, Z(37.6)], [-0.75, Z(37.6)]], 0.05)
    fanPlane(m.win, F, [[-0.6, Z(38.4)], [0.6, Z(38.4)], [0.6, Z(40.0)], [-0.6, Z(40.0)]], 0.05)
    if (D) tubePath(m.w, F, [[-0.95, Z(33.3)], [-0.95, Z(37.85)], [0.95, Z(37.85)], [0.95, Z(33.3)]], 0.14, 0, 0.18)
  }
  // entablature, cornice, attic
  lathe(m.w, 0, 0, [[7.65, Z(41)], [7.65, Z(43)], [8.25, Z(43)], [8.25, Z(43.5)], [7.65, Z(43.5)], [7.65, Z(45.5)], [7.0, Z(45.5)]], n)
  lathe(m.w, 0, 0, [[6.9, Z(41)], [0, Z(41)]], n)
  // the dome
  const prof: [number, number][] = []
  const N = D ? 10 : 5
  for (let i = 0; i <= N; i++) {
    const t = (Math.PI / 2) * (i / N)
    prof.push([6.95 * Math.cos(t) + (i === N ? 0 : 0), Z(45.5) + 7.4 * Math.sin(t)])
  }
  prof[N] = [2.2, Z(52.75)]
  lathe(m.dome, 0, 0, [[7.0, Z(45.5)], ...prof.slice(0, N), [2.2, Z(52.7)]], n, 0, true)
  if (D) {
    for (let k = 0; k < 16; k++) {
      const t = (2 * Math.PI * k) / 16
      const pts = prof.slice(0, N)
      for (let i = 0; i < pts.length - 1; i++) {
        const [r0, z0] = pts[i], [r1, z1] = pts[i + 1]
        const e = 0.12
        const P = (r: number, z: number, s: number): V3 => [Math.cos(t) * (r + 0.08) - Math.sin(t) * e * s, Math.sin(t) * (r + 0.08) + Math.cos(t) * e * s, z]
        qf(m.dome, P(r0, z0, -1), P(r0, z0, 1), P(r1, z1, 1), P(r1, z1, -1), [Math.cos(t), Math.sin(t), 0.4])
      }
    }
  }
  // the lantern: a green ring and cap, gilded onion, ball and cross
  lathe(m.dome, 0, 0, [[2.25, Z(52.4)], [2.25, Z(53.3)], [1.35, Z(53.3)], [1.35, Z(55.4)], [1.55, Z(55.4)], [1.55, Z(55.8)], [0.6, Z(56.7)], [0, Z(56.9)]], D ? 16 : 8)
  lathe(m.gold, 0, 0, [[0.001, Z(56.6)], [0.75, Z(57.3)], [0.8, Z(57.8)], [0.4, Z(58.6)], [0.15, Z(59.1)], [0.0, Z(59.3)]], D ? 12 : 6, 0, true)
  box(m.gold, -0.12, 0.12, -0.12, 0.12, Z(59), Z(61.5), true)
  box(m.gold, -0.75, 0.75, -0.1, 0.1, Z(60.2), Z(60.5), true, true)
}

function plinth(m: M) {
  const a = 13.6, b = PE + 1.6, cc = 17.6
  const q: XY[] = [[-a, -b], [a, -b], [a, -cc], [cc, -cc], [cc, -a], [b, -a], [b, a], [cc, a], [cc, cc], [a, cc], [a, b], [-a, b], [-a, cc], [-cc, cc], [-cc, a], [-b, a], [-b, -a], [-cc, -a], [-cc, -cc], [-a, -cc]]
  prism(m.w, q, 0, F0, true)
}

function build(D: boolean) {
  const m: M = { w: new Part(), roof: new Part(), dome: new Part(), gold: new Part(), win: new Part(), door: new Part(), D }
  plinth(m)
  crossing(m)
  for (let k = 0; k < 4; k++) arm(m, k)
  for (let q = 0; q < 4; q++) cornerTower(m, q)
  drum(m)
  const floodlight = (p: V3, n: V3) => (n[2] > 0.7 ? 0.25 : p[2] < F0 ? 0.3 : 0.9)
  return [
    { part: m.w, material: { ...finish('helsinki-white', 0xf2efe7), floodlight } },
    { part: m.roof, material: finish('helsinki-roof', 0xa9b7ae) },
    { part: m.dome, material: PALETTE.patina },
    { part: m.gold, material: finish('helsinki-gilt', 0xd4b158, 0.5) },
    { part: m.win, material: PALETTE.window },
    { part: m.door, material: { name: 'entrance', color: 0xb8925e, roughness: 0.8 } },
  ]
}

if (import.meta.main) {
  const extras = { name: 'Helsinki Cathedral', bearing: 357.6 }
  await writeModel('helsinki-cathedral.glb', 'Helsinki Cathedral', build(false), 6500, 250_000, extras)
  await writeModel('helsinki-cathedral.detail.glb', 'Helsinki Cathedral (detail)', build(true), 40_000, 1_500_000, extras)
}
