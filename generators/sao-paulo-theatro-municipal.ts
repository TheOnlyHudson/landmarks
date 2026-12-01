/**
 * Theatro Municipal de São Paulo (Ramos de Azevedo, Cláudio and Domiziano
 * Rossi, 1903–1911), Praça Ramos de Azevedo, Centro, São Paulo: original
 * procedural geometry, CC0-1.0, no textures.
 *   bun generators/sao-paulo-theatro-municipal.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 35.7° (the
 * building's long axis; its front looks down the axis to 215.7°, onto the
 * Praça Ramos de Azevedo). Origin on the lowest ground under the
 * footprint. Anchor = OSM way/46927931's Nominatim centre, lng -46.6386378,
 * lat -23.5452804.
 *
 * Identity, in order: the front between its two tall corner pavilions
 * crowned by bronze statue groups (MVSICA and DRAMA), with the three
 * arched windows of the foyer over the arcade of doors and the grand stair;
 * the low arcaded wings and the arched carriage porches at either side;
 * the shallow green copper dome on its drum with oval windows over the
 * auditorium, and the long gabled copper roof of the stage house behind
 * it; the long side fronts of round-headed windows under a balustrade.
 *
 * Evidence
 *  - Plan: OSM way/46927931 (building=public, height 20.46) and its
 *    building:part way/421318690 (height 29.81: the auditorium drum and
 *    the stage house), every node, turned into the frame. The outline is
 *    43.6 m across and 88 m long, its pavilions 1.6 m proud of the front,
 *    the porches 5.6 m out at the sides. The drum is the round end of the
 *    part, 15.6 m in radius; the stage house its straight back half.
 *  - Front heights, measured on t1 (square on, 16 px/m from the pavilions'
 *    33 m): the stair 2.3 m; the balcony over the doors 7.4 m above the
 *    stair top; the main cornice 16.4 m; the frieze and balustrade to
 *    19.5 m; the pavilions' attics to 22 m and the statue groups to about
 *    27 m; the low wings' balustrade 7.6 m. OSM's 20.46 agrees with the
 *    balustrade over the street.
 *  - The dome and drum: t3 and t4 (from above, south-east): a drum about
 *    one storey over the balustrade with oval windows, a shallow dome
 *    (rise about half its radius) and a small lantern. Estimated: the
 *    drum to 24 m over the stair top, the dome to 30.5 m, the lantern to
 *    34 m. The stage house gable to 29.8 m (OSM part height) behind it (t4).
 *  - Colour: the grey-brown sandstone of t4 and t6, pulled to the palette's
 *    lightness (#d9c6a5); the copper roofs and dome of t3, t4 (palette
 *    copper); the bronze statues (t1, t5) as a dark green-grey #5a6259.
 *  - The map's terrain is Mapterhorn z12 only here (z13–z15 404), about
 *    30 m a pixel, and rises about 9 m from the front to the back and falls
 *    to the east. The front is the measured face, so every height is taken
 *    over the front stair's top (`F`): the street in front plus the stair.
 *    The back and the upper side sink into the rising ground.
 *  - Photos (EVIDENCE, Wikimedia Commons):
 *    - t1 Wilfredor, "Teatro Municipal de São Paulo 8.jpg", CC0.
 *      https://commons.wikimedia.org/wiki/File:Teatro_Municipal_de_S%C3%A3o_Paulo_8.jpg
 *    - t2 Wilfredor, "Teatro Municipal Side in São Paulo City cropped version.jpg", CC0.
 *      https://commons.wikimedia.org/wiki/File:Teatro_Municipal_Side_in_S%C3%A3o_Paulo_City_cropped_version.jpg
 *    - t3 Alana31415926, "Theatro Municipal de São Paulo visto do topo do Edifício Matarazzo.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Theatro_Municipal_de_S%C3%A3o_Paulo_visto_do_topo_do_Edif%C3%ADcio_Matarazzo.jpg
 *    - t4 Matheus Carvalho Teixeira, "Theatro Municipal de São Paulo visto a partir do Edifício Alexandre Mackenzie.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Theatro_Municipal_de_S%C3%A3o_Paulo_visto_a_partir_do_Edif%C3%ADcio_Alexandre_Mackenzie.jpg
 *    - t5 Donatas Dabravolskas, "Teatro Municipal de São Paulo - São Paulo - 20220726095955.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Teatro_Municipal_de_S%C3%A3o_Paulo_-_S%C3%A3o_Paulo_-_20220726095955.jpg
 *    - t6 Wilfredor, "Theatro Municipal de São Paulo under a cloudy sky.jpg", CC0.
 *      https://commons.wikimedia.org/wiki/File:Theatro_Municipal_de_S%C3%A3o_Paulo_under_a_cloudy_sky.jpg
 *    - tn Wilfredor, "Facade of the Theatro Municipal de São Paulo at night.jpg", CC0 (night look).
 *      https://commons.wikimedia.org/wiki/File:Facade_of_the_Theatro_Municipal_de_S%C3%A3o_Paulo_at_night.jpg
 *  No look-only sources. No commercial imagery. No lidar here.
 *
 * Simplified or invented: the plan is made symmetric about the axis (OSM's
 * is within 0.4 m of it); the green roofs behind the balustrade are drawn
 * as one mansard band round the roof with a flat copper deck inside; the
 * dome's ribs, the stage house's corner finials, the lettering, lamps,
 * masks and the smaller statues are left out; the statue groups are
 * blocky figures; the side windows follow a regular 4.3 m bay. Doubts:
 * the dome and lantern heights (no photo from the side at their level),
 * the back front (no photo), and the absolute heights on the coarse slope.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, at, capPoly, ccw, circle, cornice, offset, save, smoothWall, wall } from './atl-flatiron-building'
import { archOn, discOn, face, rectOn } from './phl-independence-hall'
import { lathe } from './chi-aon-center'

const ID = 'sao-paulo-theatro-municipal'
const NAME = 'Theatro Municipal de São Paulo'
const ANCHOR = { lng: -46.6386378, lat: -23.5452804 }
const BEARING = 35.7

// ───────────────────────── kit shared by the sao-paulo- civic models ─────────────────────────

/**
 * Bilinear ground from a `terrain.ts grid` table (rows north to south in
 * the turned frame, i.e. the first row is y = +half), heights in metres.
 */
export function gridGround(rows: number[][], half: number, step: number) {
  return ([x, y]: XY) => {
    const n = rows.length - 1
    const m = rows[0].length - 1
    const c = Math.min(m - 1e-6, Math.max(0, (x + half) / step)), r = Math.min(n - 1e-6, Math.max(0, (half - y) / step))
    const c0 = Math.floor(c), r0 = Math.floor(r), fc = c - c0, fr = r - r0
    const v = (i: number, j: number) => rows[Math.min(n, i)][Math.min(m, j)]
    return v(r0, c0) * (1 - fc) * (1 - fr) + v(r0, c0 + 1) * fc * (1 - fr) + v(r0 + 1, c0) * (1 - fc) * fr + v(r0 + 1, c0 + 1) * fc * fr
  }
}

/** The lowest ground along a ring's edges (sampled every 2 m). */
export function lowest(ring: XY[], g: (p: XY) => number) {
  let m = Infinity
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.ceil(L / 2))
    for (let j = 0; j <= k; j++) m = Math.min(m, g([a[0] + ((b[0] - a[0]) * j) / k, a[1] + ((b[1] - a[1]) * j) / k]))
  })
  return m
}

export const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** A solid parapet (or balustrade, drawn solid) round a ring, `t` thick, inside the ring's line. */
export function parapet(p: Part, ring: XY[], z0: number, z1: number, t = 0.35) {
  const inner = offset(ring, -t)
  wall(p, ring, z0, z1)
  p.loft([at([...inner].reverse(), z0), at([...inner].reverse(), z1)])
  const n = ring.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    p.quad([inner[i][0], inner[i][1], z1], [ring[i][0], ring[i][1], z1], [ring[j][0], ring[j][1], z1], [inner[j][0], inner[j][1], z1])
  }
}

/**
 * A flat shape in a vertical plane, extruded across it: `poly` is
 * counter-clockwise (u, z) points, u running along `dir` from `o`, and the
 * shape is extruded `d0`..`d1` along the plan normal to the left of `dir`.
 */
export function extrude(p: Part, o: XY, dir: XY, poly: XY[], d0: number, d1: number) {
  const L = Math.hypot(dir[0], dir[1]), u: XY = [dir[0] / L, dir[1] / L], nl: XY = [-u[1], u[0]]
  const P = ([s, z]: XY, d: number): V3 => [o[0] + u[0] * s + nl[0] * d, o[1] + u[1] * s + nl[1] * d, z]
  face(p, poly.map((q) => P(q, d0)), [-nl[0], -nl[1], 0])
  face(p, poly.map((q) => P(q, d1)), [nl[0], nl[1], 0])
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length]
    const ex = b[0] - a[0], ez = b[1] - a[1], l = Math.hypot(ex, ez) || 1
    // outward in (u, z) for a counter-clockwise polygon: (ez, -ex)
    const N: V3 = [u[0] * (ez / l), u[1] * (ez / l), -ex / l]
    face(p, [P(a, d0), P(b, d0), P(b, d1), P(a, d1)], N)
  }
}

/** A gabled roof over a plan rectangle in frame axes, its ridge along y (`alongY`) or x. */
export function gable(roof: Part, end: Part | null, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, alongY = true, eave = 0) {
  if (alongY) {
    const xm = (x0 + x1) / 2
    face(roof, [[x0 - eave, y0, z0], [x0 - eave, y1, z0], [xm, y1, z1], [xm, y0, z1]], [-1, 0, (x1 - x0) / 2 / (z1 - z0 || 1)])
    face(roof, [[x1 + eave, y1, z0], [x1 + eave, y0, z0], [xm, y0, z1], [xm, y1, z1]], [1, 0, (x1 - x0) / 2 / (z1 - z0 || 1)])
    if (end) {
      face(end, [[x0, y0, z0], [x1, y0, z0], [xm, y0, z1]], [0, -1, 0])
      face(end, [[x1, y1, z0], [x0, y1, z0], [xm, y1, z1]], [0, 1, 0])
    }
  } else {
    const ym = (y0 + y1) / 2
    face(roof, [[x0, y0 - eave, z0], [x1, y0 - eave, z0], [x1, ym, z1], [x0, ym, z1]], [0, -1, (y1 - y0) / 2 / (z1 - z0 || 1)])
    face(roof, [[x1, y1 + eave, z0], [x0, y1 + eave, z0], [x0, ym, z1], [x1, ym, z1]], [0, 1, (y1 - y0) / 2 / (z1 - z0 || 1)])
    if (end) {
      face(end, [[x0, y1, z0], [x0, y0, z0], [x0, ym, z1]], [-1, 0, 0])
      face(end, [[x1, y0, z0], [x1, y1, z0], [x1, ym, z1]], [1, 0, 0])
    }
  }
}

/** A closed box with a chamfered top edge, in frame axes. */
export function block(p: Part, top: Part | null, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, bev = 0.3) {
  const r = rect(x0, y0, x1, y1), b = Math.min(bev, (z1 - z0) / 2, (x1 - x0) / 4, (y1 - y0) / 4)
  wall(p, r, z0, z1 - b)
  const i = offset(r, -b)
  if (b > 0) p.loft([at(r, z1 - b), at(i, z1)])
  capPoly(top ?? p, b > 0 ? i : r, z1, true)
}

// ─────────────────────────────────────── the Theatro ───────────────────────────────────────

/** Mapterhorn z12 (`terrain.ts grid -46.6386378 -23.5452804 50 10 --bearing 35.7`), rows y = +50 … -50. */
const TERRAIN = [
  [15.7, 15.7, 16.0, 15.3, 15.0, 13.2, 11.3, 9.3, 7.2, 5.2, 3.7],
  [15.0, 15.3, 15.6, 15.7, 14.7, 13.6, 11.6, 9.4, 7.3, 5.5, 3.8],
  [13.8, 14.3, 14.8, 14.9, 14.4, 13.1, 11.3, 9.1, 6.8, 4.9, 3.6],
  [12.2, 13.0, 13.8, 13.9, 13.7, 12.4, 10.7, 8.2, 5.7, 3.8, 2.7],
  [10.9, 11.7, 12.5, 13.1, 12.8, 11.9, 9.7, 7.2, 4.8, 2.7, 1.5],
  [9.3, 10.3, 11.2, 12.1, 11.8, 10.8, 9.0, 6.5, 4.0, 1.9, 0.4],
  [7.5, 8.6, 9.9, 10.6, 10.9, 9.8, 8.4, 6.1, 3.5, 1.6, 0.0],
  [5.4, 6.7, 8.2, 9.3, 9.4, 9.0, 7.5, 5.9, 3.6, 1.4, 0.1],
  [3.6, 4.9, 6.4, 7.7, 7.9, 7.7, 6.8, 5.2, 3.5, 1.9, 0.5],
  [2.0, 3.5, 5.0, 6.1, 6.7, 6.6, 6.0, 4.7, 3.5, 2.2, 1.1],
  [1.6, 3.0, 4.3, 5.5, 6.1, 6.0, 5.4, 4.5, 3.3, 2.6, 1.8],
]

const C = -0.3 // the axis, from the outline's two long sides
const HW = 21.8 // half the main body's width
const YB = -38.4, YR = 44.7 // the main body's front (behind the front block) and back
const YF = -41.5, YP = -43.1 // the front block's centre and its pavilions' fronts
const PX0 = 7.7, PX1 = 15.4 // the pavilions span |x - C| from PX0 to PX1
const WING = -40.6 // the low wings' front
const PORCH = [27.4, -38.4, -32.1] as const // the porches' outer face and their y span

function build() {
  const sand = new Part(), trim = new Part(), copper = new Part(), win = new Part(), bronze = new Part(), deck = new Part()
  /** Iron-and-glass doors (t1): dark leaves under a glazed fanlight. */
  const doorOn = (a: XY, b: XY, c: number, hw: number, z0: number, zs: number) => {
    archOn(bronze, a, b, c, hw, z0, zs, 0.06)
    archOn(win, a, b, c, hw - 0.15, zs - 0.02, zs, 0.09, 8)
  }

  const RAW = gridGround(TERRAIN, 50, 10)
  const foot = rect(C - PORCH[0], YP, C + PORCH[0], YR)
  const LOW = lowest(foot, RAW)
  const ground = (p: XY) => RAW(p) - LOW
  const F = ground([C, YP - 4]) + 2.3 // the stair's top: the street in front plus 2.3 m (t1)
  const z = (h: number) => F + h

  const X = (x: number) => C + x
  const mirror = (f: (s: 1 | -1) => void) => { f(1); f(-1) }

  // ── The main body: the long block of the foyer, auditorium and stage. ──
  const body = rect(X(-HW), YB, X(HW), YR)
  wall(sand, body, 0, z(17.9))
  cornice(trim, body, z(17.9), 0.8, 0.5, trim)
  parapet(trim, body, z(18.7), z(19.5))
  // The copper roofs behind the balustrade: a mansard band, then a deck.
  const m0 = offset(body, -0.5), m1 = offset(body, -4.0)
  copper.loft([at(m0, z(18.7)), at(m1, z(20.9))])
  capPoly(deck, m1, z(20.9), true)

  // ── The front block between the pavilions, and the pavilions. ──
  const front: XY[] = ccw([[X(-PX1), YP], [X(-PX0), YP], [X(-PX0), YF], [X(PX0), YF], [X(PX0), YP], [X(PX1), YP], [X(PX1), YB + 0.5], [X(-PX1), YB + 0.5]])
  wall(sand, front, 0, z(17.9))
  cornice(trim, front, z(16.4), 0.5, 0.35, sand) // the main cornice under the frieze
  cornice(trim, front, z(17.9), 0.8, 0.5, trim)
  // The balustrade runs across the centre; the pavilions rise into attics.
  parapet(trim, rect(X(-PX0), YF, X(PX0), YF + 1.2), z(18.7), z(19.5), 0.3)
  copper.loft([at(rect(X(-PX0), YF + 0.4, X(PX0), YB + 0.5), z(18.7)), at(rect(X(-PX0) + 0.5, YF + 2.5, X(PX0) - 0.5, YB + 0.5), z(20.9))])
  capPoly(deck, rect(X(-PX0) + 0.5, YF + 2.5, X(PX0) - 0.5, YB + 4.5), z(20.9), true) // meets the body's deck
  mirror((s) => {
    const x0 = s > 0 ? X(PX0) : X(-PX1), x1 = s > 0 ? X(PX1) : X(-PX0)
    block(sand, trim, x0, YP, x1, YF + 3.5, z(18.7), z(21.6), 0.3)
    // The segmental pediment over the attic (t1): a low arch, extruded front to back.
    const w = x1 - x0, seg: XY[] = [[0, z(21.6)], [w, z(21.6)]]
    for (let k = 7; k >= 1; k--) seg.push([(w * k) / 8, z(21.6) + 1.7 * Math.sin((Math.PI * k) / 8)])
    extrude(trim, [x0, YP - 0.2], [1, 0], seg, 0, YF + 3.7 - YP)
    // The cartouche (trim) on the attic, and the statue group on top.
    discOn(trim, [x0, YP], [x1, YP], w / 2, z(20.4), 1.2, 0.1, 12)
    const cx = (x0 + x1) / 2, cy = YP + 1.8
    statueGroup(bronze, sand, cx, cy, z(23.4))
  })
  // The two small figures over the centre of the balustrade (t1).
  for (const dx of [-1.6, 1.6]) {
    block(sand, sand, X(dx) - 0.5, YF + 0.1, X(dx) + 0.5, YF + 1.1, z(19.5), z(20.1), 0.1)
    figure(bronze, X(dx), YF + 0.6, z(20.1), 0.42, 2.0)
  }

  // Doors and windows of the front (t1): three bays in the centre, one in each pavilion.
  const fa: XY = [X(-PX0), YF], fb: XY = [X(PX0), YF]
  for (const c of [PX0 - 5.13, PX0, PX0 + 5.13]) {
    doorOn(fa, fb, c, 1.25, F, z(3.7))
    archOn(trim, fa, fb, c, 1.55, z(8.5), z(12.4), 0.04)
    archOn(win, fa, fb, c, 1.3, z(8.7), z(12.4), 0.08)
  }
  mirror((s) => {
    const a: XY = s > 0 ? [X(PX0), YP] : [X(-PX1), YP], b: XY = s > 0 ? [X(PX1), YP] : [X(-PX0), YP]
    const w = PX1 - PX0
    doorOn(a, b, w / 2, 1.2, F, z(3.6))
    archOn(trim, a, b, w / 2, 1.5, z(8.5), z(12.4), 0.04)
    archOn(win, a, b, w / 2, 1.25, z(8.7), z(12.4), 0.08)
    // Paired giant columns flank each pavilion's window, storey over storey.
    for (const dx of [0.75, w - 0.75]) {
      const px = (s > 0 ? X(PX0) : X(-PX1)) + dx
      for (const [h0, h1] of [[0, 7.0], [7.8, 16.3]]) smoothWall(sand, circle([px, YP - 0.45], 0.5, 8), z(h0), z(h1))
    }
    // Columns between the centre bays.
    const cxs = X(s * 2.56)
    for (const [h0, h1] of [[0, 7.0], [7.8, 16.3]]) smoothWall(sand, circle([cxs, YF - 0.4], 0.42, 8), z(h0), z(h1))
  })
  // The balcony over the doors, across the front (t1).
  block(trim, trim, X(-PX1), YP - 1.0, X(PX1), YF + 0.2, z(7.0), z(7.8), 0.15)
  block(trim, trim, X(-PX1), YP - 1.0, X(PX1), YP - 0.7, z(7.8), z(8.6), 0.1)

  // ── The low arcaded wings beside the pavilions, and the carriage porches. ──
  mirror((s) => {
    const xa = X(s * PX1), xb = X(s * HW), xo = X(s * PORCH[0])
    const wing = s > 0 ? rect(xa, WING, xb, YB + 0.5) : rect(xb, WING, xa, YB + 0.5)
    const porch = s > 0 ? rect(xb - 0.5, PORCH[1], xo, PORCH[2]) : rect(xo, PORCH[1], xb + 0.5, PORCH[2])
    for (const r of [wing, porch]) {
      wall(sand, r, 0, z(7.2))
      cornice(trim, r, z(6.6), 0.6, 0.35, trim)
      parapet(trim, r, z(7.2), z(8.0), 0.3)
      capPoly(copper, offset(r, -0.3), z(7.0), true)
    }
    // Two arches on each wing's front, a big arch on each porch's front and side (t1, t6).
    const wa: XY = s > 0 ? [xa, WING] : [xb, WING], wb: XY = s > 0 ? [xb, WING] : [xa, WING]
    for (const c of [1.7, 4.7]) archOn(win, wa, wb, c, 1.05, F + 0.4, z(4.4), 0.06)
    const pa: XY = s > 0 ? [xb - 0.5, PORCH[1]] : [xo, PORCH[1]], pb: XY = s > 0 ? [xo, PORCH[1]] : [xb + 0.5, PORCH[1]]
    doorOn(pa, pb, 3.05, 1.6, Math.max(F, ground([xo, PORCH[1]])), z(3.9))
    const sa: XY = s > 0 ? [xo, PORCH[1]] : [xo, PORCH[2]], sb: XY = s > 0 ? [xo, PORCH[2]] : [xo, PORCH[1]]
    const gs = Math.max(F, ground([xo, (PORCH[1] + PORCH[2]) / 2]))
    if (gs + 2 < z(4.4)) doorOn(sa, sb, 3.15, 1.9, gs, z(4.4))
  })

  // ── Windows of the long sides and the back (t2, t4, t6). ──
  const bayRow = (a: XY, b: XY, from: number, to: number, loggia: (s: number) => boolean) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round((to - from) / 4.3), w = (to - from) / n
    for (let k = 0; k < n; k++) {
      const s = from + (k + 0.5) * w
      const p: XY = [a[0] + ((b[0] - a[0]) * s) / L, a[1] + ((b[1] - a[1]) * s) / L]
      const g = ground(p)
      if (g < z(1.0)) archOn(win, a, b, s, 0.85, z(1.4), z(5.0), 0.06, 8)
      if (loggia(s)) {
        if (g < z(7.5)) { archOn(trim, a, b, s, 1.5, z(7.6), z(11.6), 0.03, 8); archOn(win, a, b, s, 1.25, z(7.8), z(11.6), 0.07, 8) }
      } else if (g < z(8.0)) rectOn(win, a, b, s, 0.85, z(8.6), z(12.6), 0.06)
      if (g < z(14)) rectOn(win, a, b, s, 0.8, z(14.4), z(15.9), 0.06)
    }
  }
  // East side runs back from the porch to the rear; west side the other way.
  bayRow([X(HW), PORCH[2]], [X(HW), YR], 0, YR - PORCH[2], (s) => s > 14 && s < 46)
  bayRow([X(-HW), YR], [X(-HW), PORCH[2]], 0, YR - PORCH[2], (s) => s > YR - PORCH[2] - 46 && s < YR - PORCH[2] - 14)
  bayRow([X(HW), YR], [X(-HW), YR], 2, 2 * HW - 2, () => false)
  // The main body's front above the low wings.
  mirror((s) => {
    const a: XY = s > 0 ? [X(PX1), YB] : [X(-HW), YB], b: XY = s > 0 ? [X(HW), YB] : [X(-PX1), YB]
    archOn(trim, a, b, (HW - PX1) / 2, 1.35, z(8.6), z(12.2), 0.03, 8)
    archOn(win, a, b, (HW - PX1) / 2, 1.1, z(8.8), z(12.2), 0.07, 8)
    rectOn(win, a, b, (HW - PX1) / 2, 0.8, z(14.4), z(15.9), 0.06)
  })

  // ── The auditorium's drum and dome (t3, t4). ──
  const DC: XY = [X(-0.2), -0.8], DR = 13.0
  const drum = circle(DC, DR, 20, Math.PI / 20)
  smoothWall(sand, drum, z(18.0), z(24.2))
  lathe(trim, DC[0], DC[1], [[DR, z(24.2)], [DR + 0.45, z(24.4)], [DR + 0.45, z(24.9)], [DR - 0.2, z(25.0)]], 20)
  for (let k = 0; k < 10; k++) {
    const t = ((k + 0.5) / 10) * Math.PI * 2
    const a: XY = [DC[0] + DR * Math.cos(t - 0.08), DC[1] + DR * Math.sin(t - 0.08)]
    const b: XY = [DC[0] + DR * Math.cos(t + 0.08), DC[1] + DR * Math.sin(t + 0.08)]
    discOn(win, a, b, Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, z(22.2), 0.95, 0.12, 10)
  }
  const dome: XY[] = []
  for (let k = 0; k <= 6; k++) {
    const t = (k / 6) * (Math.PI / 2) * 0.86
    dome.push([(DR - 0.2) * Math.cos(t), z(25.0) + 6.6 * Math.sin(t)])
  }
  dome.push([2.3, z(31.6)])
  lathe(copper, DC[0], DC[1], dome, 20)
  const lan = circle(DC, 2.2, 10)
  smoothWall(trim, lan, z(31.5), z(33.3))
  lan.forEach((_, i) => {
    if (i % 2) return
    const a = lan[(i + 1) % lan.length], b = lan[i]
    archOn(win, a, b, Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, 0.35, z(31.9), z(32.6), 0.05, 4)
  })
  lathe(copper, DC[0], DC[1], [[2.5, z(33.3)], [2.0, z(34.0)], [0.9, z(34.6)], [0.25, z(35.0)], [0.0, z(35.6)]], 10)

  // ── The stage house: walls over the roof and a long gabled copper roof (t4). ──
  const SX = 15.6, SY0 = 11.4, SY1 = 36.9
  const stage = rect(X(-SX), SY0, X(SX), SY1)
  wall(sand, stage, z(18.0), z(24.0))
  cornice(trim, stage, z(23.4), 0.6, 0.35, null)
  gable(copper, sand, X(-SX), SY0, X(SX), SY1, z(24.0), z(29.8), true, 0.4)

  // ── The grand stair across the front (t1, t5): five broad steps. ──
  const steps = 5
  for (let k = 0; k < steps; k++) {
    const y0 = YP - 5.0 + k * 0.9, h = Math.max(0.3, z(0) - 2.3 + ((k + 1) * 2.3) / steps)
    block(sand, trim, X(-HW + 0.5), y0, X(HW - 0.5), YP + 0.05, 0, h, 0.05)
  }

  const flood = (p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : p[1] < YB ? 0.95 : 0.55)
  return [
    { part: sand, material: { ...finish('theatro-sandstone', 0xd6c8ad), floodlight: flood } },
    { part: trim, material: { ...PALETTE.trim, floodlight: flood } },
    { part: copper, material: PALETTE.copper },
    { part: win, material: PALETTE.window },
    { part: bronze, material: finish('theatro-bronze', 0x5a6259) },
    { part: deck, material: PALETTE.roof },
  ]
}

/** A standing bronze figure: a tapered octagonal body and a head. */
export function figure(p: Part, cx: number, cy: number, z0: number, r: number, h: number) {
  const b = circle([cx, cy], r, 8), t = circle([cx, cy], r * 0.6, 8)
  p.loft([at(b, z0), at(t, z0 + h * 0.82)])
  lathe(p, cx, cy, [[r * 0.6, z0 + h * 0.82], [r * 0.45, z0 + h * 0.86], [r * 0.5, z0 + h * 0.93], [0, z0 + h]], 8)
}

/**
 * A statue group on a pavilion (t1): a pedestal, a standing winged figure
 * with a raised arm, and two seated figures at its feet.
 */
function statueGroup(bronze: Part, stone: Part, cx: number, cy: number, z0: number) {
  block(stone, stone, cx - 1.6, cy - 1.3, cx + 1.6, cy + 1.3, z0 - 1.1, z0, 0.15)
  figure(bronze, cx, cy, z0, 0.9, 4.4)
  block(bronze, bronze, cx + 0.3, cy - 0.3, cx + 0.75, cy + 0.15, z0 + 3.4, z0 + 6.0, 0.08) // the raised arm
  for (const dx of [-1.15, 1.15]) block(bronze, bronze, cx + dx - 0.55, cy - 0.8, cx + dx + 0.55, cy + 0.4, z0, z0 + 2.3, 0.25)
}

if (import.meta.main) await save(ID, NAME, build(), { anchor: ANCHOR, bearing: BEARING }, 6500)
