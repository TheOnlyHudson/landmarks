/**
 * Alberta Legislature Building, Edmonton (Allan Merrick Jeffers and Richard
 * Blakey, 1907-1913; Beaux-Arts) — original procedural geometry, CC0-1.0.
 * bun generators/edmonton-alberta-legislature.ts
 *
 * Also the small kit for the four western legislatures (Edmonton, Winnipeg,
 * Regina, Victoria): exported helpers, the model built only when this file
 * is run directly. Writes models/<id>.glb (low, <= 4,500 triangles) and
 * models/<id>.detail.glb (drawn from zoom 16: window surrounds, pilasters,
 * balustrades, capitals, finer domes).
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground at
 * the anchor. Bearing 0: the building is laid out on the compass (OSM
 * way/42782487 edges at 0/90). Anchor -113.5066195, 53.5336271: the area
 * centroid of way/42782487. The main front with the portico faces north over
 * the plaza; the chamber is in the south arm.
 *
 * Identity (photos below):
 *  1. The dome stack over the crossing: a square attic, a balustraded
 *     terrace, an octagonal drum with corner buttresses and an arched window
 *     on each face, a ribbed dome with round-windowed dormers at its foot, a
 *     tall columned lantern and cupola (D. Benjamin Miller, Chris Woodrich 12,
 *     TagaSanPedroAko dome).
 *  2. The north portico: six giant Corinthian columns on a podium with a
 *     pediment and the broad flight of steps (D. Benjamin Miller, Chris
 *     Woodrich 05).
 *  3. The T plan in buff Glenbow sandstone on a granite base: a long
 *     east-west range with end pavilions carrying giant columns in antis
 *     under a flat attic, the south arm, three storeys of windows (round-
 *     headed below), cornice and parapet (TagaSanPedroAko NE view).
 *
 * Heights. No lidar in Canada; OSM has no heights here. Published: 57 m
 * overall (Wikipedia, "about 57 metres"). Photo-scaled from D. Benjamin
 * Miller's square-on north view, with the north range's length (OSM, 63 m
 * between the end pavilions) as the ruler: cornice 20.7 with a 1 m parapet,
 * granite base 2.6, column height 14.2, pediment 5.4; attic to 24.5, drum
 * 26.8-35.4, dome 35.8-45.4, lantern to 52.2, cupola and finial to 57.2.
 * Estimated: the south arm's chamber dome (OSM way/949845608, seen in no
 * photo: kept low), bay counts (photos), the end porticos' depth.
 *
 * Colour, from daylight photos pulled to the palette: Glenbow sandstone buff
 * #d8c49c, its trim #e6d8b8; the dome a grey-brown #aa9a85 (it is
 * terracotta, a greyish buff-brown in every daylight photo; the brief's
 * "greyish-green copper" is not what the photos show); flat roofs grey.
 * Night: the building is floodlit (stone `_FLOODLIGHT`, dome fully lit),
 * windows glow.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Alberta Legislature Building, June 7, 2024.jpg, D. Benjamin Miller, CC0
 *    https://commons.wikimedia.org/wiki/File:Alberta_Legislature_Building,_June_7,_2024.jpg
 *  - Alberta Legislature Building, Edmonton, Alberta, 2026-09-27 05/07/11/12.jpg,
 *    Chris Woodrich, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Alberta_Legislature_Building,_Edmonton,_Alberta,_2026-09-27_11.jpg
 *  - Alberta Legislature Building façade NE view 04-21-2023.jpg, dome
 *    04-21-2023.jpg, and Plaza 03-23-2023.jpg, TagaSanPedroAko, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Alberta_Legislature_Building_fa%C3%A7ade_NE_view_04-21-2023.jpg
 *  - Alberta legislature building grounds.jpg, Dr vulpes, CC BY 4.0
 *    https://commons.wikimedia.org/wiki/File:Alberta_legislature_building_grounds.jpg
 * OSM way/42782487 and parts 949845607-610 (ODbL). Facts: Wikipedia
 * "Alberta Legislature Building". No look-only sources. No commercial imagery.
 *
 * Doubts: all heights but the total are photo-scaled; the south and west
 * fronts are seen only obliquely (the south front's columns are inferred
 * from the plan and the NE photo); the chamber dome's form is a guess.
 *
 * Joins and flicker pass: the kit's window surrounds are solid frames 0.15 m
 * proud round the pane (`surround`; flat 0.12 m frames with `lean`), not filled
 * panels behind it; parapet roofs close the coping and cornice tops (they left
 * see-through slots); portico entablature and attic tops no longer stack
 * under their roofs; belts stand 0.2 m proud. Here: the drum's windows sit on
 * its faces and the buttresses on its corners (they were swapped, the windows
 * buried), the dormers stand between the ribs with their oculi on their
 * fronts, the lantern cornice is closed under and meets its columns, the
 * chamber drum stands on the south arm's roof, the south portico shows the
 * windows behind its columns (a loggia panel lay over them).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { box, gable, bays, faceX, faceY, sOf, qf } from './atl-georgia-state-capitol'
import { type XY, type Face, flatShape, onFace, lathe, disc, archShape, archBand, arc, extrudeShape, ccw, chamfer as chamferXY, rect as rectXY } from './sea-tacoma-union-station'

export { box, gable, bays, faceX, faceY, sOf, qf, flatShape, onFace, lathe, disc, archShape, arc, extrudeShape }
export type { XY, Face }

// ===========================================================================
// A small kit for the Canadian legislatures (Edmonton, Winnipeg, Regina,
// Victoria): Beaux-Arts blocks with storeys of windows, giant-order
// porticos, and dome stacks (drum, colonnade, dome, lantern, statue). It
// sits on the Georgia and Tacoma capitols' helpers. The model below is only
// built when this file is run directly.

/**
 * One build's parts: `D` is the detail model; `lean` draws window surrounds
 * as flat frames, to save bytes; `closed` caps the base and belt courses,
 * the column plinths and the balustrade rails, which are otherwise open
 * boxes that can be seen into from above.
 */
export type Kit = { D: boolean; stone: Part; trim: Part; roof: Part; win: Part; dome: Part; accent: Part; lean?: boolean; closed?: boolean }
export const newKit = (D: boolean): Kit => ({ D, stone: new Part(), trim: new Part(), roof: new Part(), win: new Part(), dome: new Part(), accent: new Part() })

/** A storey of windows: sill and head heights, width, and whether round-headed. */
export type Row = { z0: number; z1: number; w: number; arch?: boolean }

/** Windows along a face from world coordinates a..b, `n` bays, in each row. */
export function wins(K: Kit, f: Face, a: number, b: number, n: number, rows: Row[]) {
  const s0 = Math.min(sOf(f, a), sOf(f, b)), s1 = Math.max(sOf(f, a), sOf(f, b))
  for (const r0 of rows) {
    // the low model groups long runs into fewer, wider panels
    const r = r0
    const step0 = (s1 - s0) / n
    for (let k = 0; k < n; k++) {
      const sc = s0 + step0 * (k + 0.5)
      flatShape(K.win, f, r.arch ? archShape(sc, r.w, r.z0, r.z1 - r.w / 2, K.D ? 8 : 3) : [[sc - r.w / 2, r.z0], [sc + r.w / 2, r.z0], [sc + r.w / 2, r.z1], [sc - r.w / 2, r.z1]], 0.06)
    }
    // a pale stone surround round each window (detail model)
    if (K.D) for (let k = 0; k < n; k++) surround(K.trim, f, s0 + step0 * (k + 0.5), r, 0.25, K.lean ? 0.12 : 0.15, !K.lean)
  }
}

/**
 * A window's stone surround as a solid frame standing 0.15 m proud of the
 * wall, its opening the pane's own outline: jambs and head (an arch band on a
 * round-headed window) and a sill. Not a filled panel behind the pane, which
 * would lie within a few centimetres of both wall and pane and flicker.
 * `solid` false leaves out its sides: a flat frame 0.12 m out, clear of the
 * wall and of the pane (0.06), for a model short of bytes.
 */
export function surround(p: Part, f: Face, sc: number, r: Row, b = 0.25, d = 0.15, solid = true) {
  const relief = (p: Part, f: Face, poly: XY[], d: number) => (solid ? reliefShape(p, f, poly, d) : flatShape(p, f, poly, d))
  const w = r.w / 2, W = w + b
  if (r.arch) {
    relief(p, f, archBand(sc, r.z1 - w, w, W, r.z0, 8), d)
    relief(p, f, [[sc - W, r.z0 - b], [sc + W, r.z0 - b], [sc + W, r.z0], [sc - W, r.z0]], d)
  } else {
    relief(p, f, [[sc - W, r.z0], [sc - w, r.z0], [sc - w, r.z1], [sc + w, r.z1], [sc + w, r.z0], [sc + W, r.z0], [sc + W, r.z1 + b + 0.1], [sc - W, r.z1 + b + 0.1]], d)
    relief(p, f, [[sc - W, r.z0 - b - 0.05], [sc + W, r.z0 - b - 0.05], [sc + W, r.z0], [sc - W, r.z0]], d)
  }
}

/** A shape standing d proud of face f: its front and the sides that can be seen from above (undersides left out). */
export function reliefShape(p: Part, f: Face, poly: XY[], d: number) {
  const q = ccw(poly)
  flatShape(p, f, q, d)
  for (let i = 0; i < q.length; i++) {
    const a = q[i], b = q[(i + 1) % q.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 1e-6 || (a[0] - b[0]) / L < -0.6) continue // outward normal (dz, -ds) points down
    p.quad(onFace(f, a[0], a[1], 0), onFace(f, b[0], b[1], 0), onFace(f, b[0], b[1], d), onFace(f, a[0], a[1], d))
  }
}

/**
 * A rectangular slab on face f, s0..s1 along it, z0..z1, standing d0..d1 out:
 * front, ends and (optionally) top and underside. Where a roof is laid over
 * its top, `top` false leaves out the hidden face that would flicker under it.
 */
export function slab(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, top = true, bottom = true) {
  const P = (s: number, z: number, d: number) => onFace(f, s, z, d)
  const n: V3 = [f.n[0], f.n[1], 0], t: V3 = [-f.n[1], f.n[0], 0]
  qf(p, P(s0, z0, d1), P(s1, z0, d1), P(s1, z1, d1), P(s0, z1, d1), n)
  qf(p, P(s1, z0, d0), P(s1, z0, d1), P(s1, z1, d1), P(s1, z1, d0), t)
  qf(p, P(s0, z0, d0), P(s0, z0, d1), P(s0, z1, d1), P(s0, z1, d0), [-t[0], -t[1], 0])
  if (top) qf(p, P(s0, z1, d0), P(s1, z1, d0), P(s1, z1, d1), P(s0, z1, d1), [0, 0, 1])
  if (bottom) qf(p, P(s0, z0, d0), P(s1, z0, d0), P(s1, z0, d1), P(s0, z0, d1), [0, 0, -1])
}

/** A box turned to angle `a` (radians) about its centre (cx, cy): `hr` half-depth along a, `ht` half-width across; walls and a top. */
export function obox(p: Part, top: Part | null, cx: number, cy: number, a: number, hr: number, ht: number, z0: number, z1: number) {
  const c = Math.cos(a), s = Math.sin(a)
  const ring = (z: number): V3[] => [[-hr, -ht], [hr, -ht], [hr, ht], [-hr, ht]].map(([u, v]) => [cx + c * u - s * v, cy + s * u + c * v, z] as V3)
  p.loft([ring(z0), ring(z1)])
  if (top) top.cap(ring(z1), true)
}

/** Pilasters (flat relief strips) along a face between bays, z0..z1 (detail model). */
export function pilasters(K: Kit, f: Face, a: number, b: number, n: number, z0: number, z1: number, w = 0.7, d = 0.25) {
  const s0 = Math.min(sOf(f, a), sOf(f, b)), s1 = Math.max(sOf(f, a), sOf(f, b)), step = (s1 - s0) / n
  for (let k = 0; k <= n; k++) {
    const s = s0 + step * k
    extrudeShape(K.trim, f, [[s - w / 2, z0], [s + w / 2, z0], [s + w / 2, z1], [s - w / 2, z1]], 0, d)
  }
}

export type BlockOpt = {
  top: number // cornice top
  base?: number // top of the granite / rusticated base course
  belt?: number // a belt course
  parapet?: number // parapet or balustrade height above the cornice
  roofPart?: Part | null
}
/** A Beaux-Arts block: walls, base course, belt, cornice, parapet, flat roof. */
export function block(K: Kit, x0: number, y0: number, x1: number, y1: number, o: BlockOpt) {
  const top = o.top
  box(K.stone, null, x0, y0, x1, y1, 0, top - 1.2, 0.25)
  if (o.base) box(K.trim, null, x0 - 0.15, y0 - 0.15, x1 + 0.15, y1 + 0.15, 0, o.base, 0.2)
  // `closed`: a steep stone wash (60 deg) from the base course up to the
  // wall closes the slot between them; steep, so where the ground rises over
  // the base it is not a buried roof
  if (o.base && K.closed) K.trim.loft([
    chamferXY(rectXY(x0 - 0.15, y0 - 0.15, x1 + 0.15, y1 + 0.15), 0.2).map(([x, y]) => [x, y, o.base!] as V3),
    chamferXY(rectXY(x0, y0, x1, y1), 0.25).map(([x, y]) => [x, y, o.base! + 0.26] as V3),
  ])
  // (0.2 proud: at 0.12 it lay within 0.1 m of the loggia panels it crosses)
  if (o.belt && K.D) box(K.trim, K.closed ? K.trim : null, x0 - 0.2, y0 - 0.2, x1 + 0.2, y1 + 0.2, o.belt, o.belt + 0.5, 0.15)
  // the cornice, projecting and bevelled
  // (under a parapet the cornice's top is closed in trim, so its ledge is
  // not an open slot onto the ground below)
  box(K.trim, o.parapet ? K.trim : (o.roofPart === undefined ? K.roof : o.roofPart), x0 - 0.45, y0 - 0.45, x1 + 0.45, y1 + 0.45, top - 1.2, top, 0.35)
  if (o.parapet) {
    const p = o.parapet
    // a parapet ring standing on the cornice; the roof closes its whole top,
    // coping and all (it was laid inside the coping, leaving a see-through
    // slot round every roof)
    const rp = o.roofPart === undefined ? K.roof : o.roofPart
    box(K.stone, null, x0 - 0.15, y0 - 0.15, x1 + 0.15, y1 + 0.15, top, top + p, 0.15)
    box(K.trim, rp, x0 - 0.3, y0 - 0.3, x1 + 0.3, y1 + 0.3, top + p - 0.25, top + p, 0.1)
    if (K.D) balustrade(K, x0 - 0.15, y0 - 0.15, x1 + 0.15, y1 + 0.15, top + p - 0.25)
  }
}

export type PorticoOpt = {
  n: number // columns
  zBase: number // top of the podium / column bases
  colH: number // column height (shaft, base and capital)
  r: number // column radius
  depth: number // how far the columns stand out from the wall
  ent: number // entablature height
  ped?: number // pediment rise (0: flat attic instead)
  attic?: number // an attic over the entablature
  pairs?: boolean // coupled columns
  steps?: number // a flight of steps this deep in front
  floor?: number // the ground the steps come down to (default 0)
  wall?: boolean // a dark recessed loggia wall behind the columns
  atticRoofFrom?: number // where the attic's roof starts out from the wall (default -0.3)
}
/**
 * A giant-order portico on face f, centred at world coordinate sc along it,
 * w wide: columns with bases and capitals, entablature, pediment or attic,
 * a podium and steps.
 */
export function portico(K: Kit, f: Face, sc: number, w: number, o: PorticoOpt) {
  const s = sOf(f, sc), D = K.D, n = o.n
  const P = (ss: number, z: number, d: number): V3 => onFace(f, ss, z, d)
  const zc = o.zBase + o.colH, ze = zc + o.ent
  // podium under the columns, the steps in front
  extrudeShape(K.stone, f, [[s - w / 2, 0], [s + w / 2, 0], [s + w / 2, o.zBase], [s - w / 2, o.zBase]], -0.2, o.depth + 0.4)
  flatTop(K.stone, f, s - w / 2, s + w / 2, -0.2, o.depth + 0.4, o.zBase)
  if (o.steps) {
    const nS = D ? 8 : 3
    for (let k = 0; k < nS; k++) {
      const fl = o.floor ?? 0, d0 = o.depth + 0.4 + (o.steps * k) / nS, z = fl + (o.zBase - fl) * (1 - k / nS)
      extrudeShape(K.trim, f, [[s - w / 2 + 1, 0], [s + w / 2 - 1, 0], [s + w / 2 - 1, z], [s - w / 2 + 1, z]], d0 - 0.05, d0 + o.steps / nS)
      flatTop(K.trim, f, s - w / 2 + 1, s + w / 2 - 1, d0, d0 + o.steps / nS, z)
    }
  }
  // the dark loggia wall behind the columns
  if (o.wall !== false) flatShape(K.win, f, [[s - w / 2 + 1.2, o.zBase + 0.3], [s + w / 2 - 1.2, o.zBase + 0.3], [s + w / 2 - 1.2, zc - 0.3], [s - w / 2 + 1.2, zc - 0.3]], 0.05)
  // the columns
  const dc = o.depth - o.r - 0.3
  const pos: number[] = []
  const span = w - 2 * o.r - 1.0
  if (o.pairs) {
    const m = n / 2
    for (let k = 0; k < m; k++) {
      const c = s - span / 2 + (span * k) / (m - 1)
      pos.push(c - o.r * 1.25, c + o.r * 1.25)
    }
  } else for (let k = 0; k < n; k++) pos.push(s - span / 2 + (span * k) / (n - 1))
  for (const c of pos) {
    const C = P(c, 0, dc)
    const seg = D ? 12 : 8
    box(K.trim, K.closed ? K.trim : null, C[0] - o.r * 1.3, C[1] - o.r * 1.3, C[0] + o.r * 1.3, C[1] + o.r * 1.3, o.zBase, o.zBase + 0.6, 0.08)
    lathe(K.trim, C[0], C[1], [[o.r, o.zBase + 0.6], [o.r * 0.86, zc - 1.0]], seg)
    if (D) lathe(K.trim, C[0], C[1], [[o.r * 0.86, zc - 1.0], [o.r * 1.2, zc - 0.35]], seg)
    box(K.trim, null, C[0] - o.r * 1.35, C[1] - o.r * 1.35, C[0] + o.r * 1.35, C[1] + o.r * 1.35, zc - 0.35, zc, 0.06)
  }
  // entablature
  slab(K.trim, f, s - w / 2, s + w / 2, zc, ze, -0.3, o.depth + 0.2, false)
  flatTop(K.roof, f, s - w / 2, s + w / 2, -0.3, o.depth + 0.2, ze)
  if (D) extrudeShape(K.trim, f, [[s - w / 2 - 0.2, ze - 0.6], [s + w / 2 + 0.2, ze - 0.6], [s + w / 2 + 0.2, ze], [s - w / 2 - 0.2, ze]], o.depth + 0.2, o.depth + 0.55)
  let zt = ze
  if (o.attic) {
    slab(K.stone, f, s - w / 2 + 0.3, s + w / 2 - 0.3, ze, ze + o.attic, -0.3, o.depth - 0.1, false)
    flatTop(K.roof, f, s - w / 2 + 0.3, s + w / 2 - 0.3, o.atticRoofFrom ?? -0.3, o.depth - 0.1, ze + o.attic)
    zt = ze + o.attic
  }
  if (o.ped) gable(K.trim, K.roof, f, s - w / 2 - 0.2, s + w / 2 + 0.2, zt, zt + o.ped, o.depth + 0.3, 1.5, false)
}

/** Balusters (small square posts) and a rail round a rectangle at z (detail model). */
export function balustrade(K: Kit, x0: number, y0: number, x1: number, y1: number, z: number, h = 0.9, step = 0.9) {
  const run = (ax: number, ay: number, bx: number, by: number) => {
    const L = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.floor(L / step))
    for (let k = 0; k <= n; k++) {
      const t = k / n, x = ax + (bx - ax) * t, y = ay + (by - ay) * t
      box(K.trim, null, x - 0.12, y - 0.12, x + 0.12, y + 0.12, z, z + h, 0)
    }
  }
  run(x0, y0, x1, y0); run(x1, y0, x1, y1); run(x1, y1, x0, y1); run(x0, y1, x0, y0)
  for (const [ax, ay, bx, by] of [[x0, y0, x1, y0], [x1, y0, x1, y1], [x0, y1, x1, y1], [x0, y0, x0, y1]])
    box(K.trim, K.closed ? K.trim : null, Math.min(ax, bx) - 0.18, Math.min(ay, by) - 0.18, Math.max(ax, bx) + 0.18, Math.max(ay, by) + 0.18, z + h, z + h + 0.22, 0)
}

/** A horizontal top between d0 and d1 out from face f, s0..s1 along it. */
export function flatTop(p: Part, f: Face, s0: number, s1: number, d0: number, d1: number, z: number) {
  qf(p, onFace(f, s0, z, d0), onFace(f, s1, z, d0), onFace(f, s1, z, d1), onFace(f, s0, z, d1), [0, 0, 1])
}

/** A ring of columns about (cx, cy) at radius R, from z0 to z1 (pairs if `pair`). */
export function colonnade(p: Part, cx: number, cy: number, R: number, n: number, z0: number, z1: number, r: number, D: boolean, pair = false, a0 = 0) {
  const seg = D ? 10 : 6
  for (let k = 0; k < n; k++) {
    const a = a0 + (k / n) * 2 * Math.PI
    const at = (da: number) => [cx + Math.cos(a + da) * R, cy + Math.sin(a + da) * R] as XY
    const pts = pair ? [at(-(r * 1.3) / R), at((r * 1.3) / R)] : [at(0)]
    for (const [x, y] of pts) {
      lathe(p, x, y, D ? [[r * 1.15, z0], [r, z0 + 0.4], [r * 0.88, z1 - 0.6], [r * 1.15, z1 - 0.2]] : [[r, z0], [r * 0.9, z1 - 0.2]], seg)
      disc(p, x, y, r * 1.15, z1 - 0.2, seg)
    }
  }
}

/** A dome: a lathe of a (r, z) profile, with `ribs` bold ribs standing on it. */
export function dome(p: Part, rib: Part, cx: number, cy: number, prof: [number, number][], segs: number, ribs: number, ribW = 0.35, ribD = 0.3, a0 = 0) {
  lathe(p, cx, cy, prof, segs, a0, a0 + 360)
  for (let k = 0; k < ribs; k++) {
    const a = ((a0 + (360 * k) / ribs) * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a)
    const P = (r: number, z: number, w: number, d: number): V3 => [cx + c * (r + d) - s * w, cy + s * (r + d) + c * w, z]
    for (let i = 0; i + 1 < prof.length; i++) {
      const [r0, z0] = prof[i], [r1, z1] = prof[i + 1]
      if (r0 < 0.4 && r1 < 0.4) continue
      const out: V3 = [c * (z1 - z0), s * (z1 - z0), r0 - r1]
      qf(rib, P(r0, z0, -ribW, ribD), P(r0, z0, ribW, ribD), P(r1, z1, ribW, ribD), P(r1, z1, -ribW, ribD), out)
      qf(rib, P(r0, z0, ribW, -0.05), P(r1, z1, ribW, -0.05), P(r1, z1, ribW, ribD), P(r0, z0, ribW, ribD), [-s, c, 0])
      qf(rib, P(r0, z0, -ribW, -0.05), P(r1, z1, -ribW, -0.05), P(r1, z1, -ribW, ribD), P(r0, z0, -ribW, ribD), [s, -c, 0])
    }
  }
}
/** A dome profile: a quarter ellipse from radius R at z0 up h to the ring of radius rTop; `k` stilts it (>1 pointed). */
export function domeProfile(R: number, z0: number, h: number, rTop: number, n: number, k = 1): [number, number][] {
  const tEnd = Math.acos(Math.min(1, rTop / R))
  return Array.from({ length: n + 1 }, (_, i) => { const t = (tEnd * i) / n; return [R * Math.cos(t), z0 + h * Math.sin(t) ** (1 / k)] as [number, number] })
}

/** Round windows (oculi) or arched windows around a cylinder, facing out. */
export function ringWindows(p: Part, cx: number, cy: number, R: number, n: number, shape: XY[], a0 = 0, d = 0.06) {
  for (let k = 0; k < n; k++) {
    const a = a0 + (k / n) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a)
    const f: Face = { o: [cx + c * R, cy + s * R, 0], n: [c, s] }
    flatShape(p, f, shape, d)
  }
}

/** An n-gon ring's faces as Face frames (for octagonal drums). */
export function ngonFaces(cx: number, cy: number, R: number, n: number, a0 = 0): Array<{ f: Face; len: number }> {
  const out: Array<{ f: Face; len: number }> = []
  for (let k = 0; k < n; k++) {
    const a = a0 + ((k + 0.5) / n) * 2 * Math.PI, apo = R * Math.cos(Math.PI / n)
    out.push({ f: { o: [cx + Math.cos(a) * apo, cy + Math.sin(a) * apo, 0], n: [Math.cos(a), Math.sin(a)] }, len: 2 * R * Math.sin(Math.PI / n) })
  }
  return out
}

/**
 * A bold statue on a pedestal: body, head, arms, at full height h with its
 * base at z0 (Golden Boy, Captain Vancouver). `pose` raises one arm (torch).
 */
export function statue(p: Part, cx: number, cy: number, z0: number, h: number, D: boolean, pose: 'torch' | 'stand' = 'stand', facing = 0) {
  const seg = D ? 10 : 6, k = h / 5
  const c = Math.cos(facing), s = Math.sin(facing)
  const at = (u: number, v: number): XY => [cx + c * u - s * v, cy + s * u + c * v]
  // legs and body as a tapered lathe, chest, head
  lathe(p, cx, cy, [[0.55 * k, z0], [0.42 * k, z0 + 1.0 * k], [0.55 * k, z0 + 2.0 * k], [0.62 * k, z0 + 3.0 * k], [0.36 * k, z0 + 3.5 * k], [0.01, z0 + 3.55 * k]], seg)
  lathe(p, cx, cy, [[0.01, z0 + 3.5 * k], [0.28 * k, z0 + 3.62 * k], [0.32 * k, z0 + 3.9 * k], [0.24 * k, z0 + 4.15 * k], [0.01, z0 + 4.25 * k]], seg)
  const arm = (from: XY, fz: number, to: XY, tz: number) => {
    const A: V3 = [from[0], from[1], fz], B: V3 = [to[0], to[1], tz]
    // a square bar
    const w = 0.17 * k
    box(p, null, Math.min(A[0], B[0]) - w, Math.min(A[1], B[1]) - w, Math.max(A[0], B[0]) + w, Math.max(A[1], B[1]) + w, Math.min(A[2], B[2]), Math.max(A[2], B[2]) + w, 0.02)
  }
  if (pose === 'torch') {
    // right arm raised high with a torch; left arm out holding a sheaf
    arm(at(0.45 * k, 0), z0 + 3.2 * k, at(0.7 * k, 0), z0 + 4.8 * k)
    lathe(p, ...at(0.7 * k, 0), [[0.12 * k, z0 + 4.8 * k], [0.3 * k, z0 + 5.3 * k], [0.01, z0 + 5.6 * k]], seg)
    arm(at(-0.45 * k, 0), z0 + 3.0 * k, at(-1.0 * k, 0.2 * k), z0 + 2.6 * k)
  } else {
    arm(at(0.5 * k, 0), z0 + 2.0 * k, at(0.55 * k, 0), z0 + 3.3 * k)
    arm(at(-0.5 * k, 0), z0 + 2.0 * k, at(-0.55 * k, 0), z0 + 3.3 * k)
  }
}

/** Write the low and detail GLBs, checking budgets. */
export async function writeLods(id: string, title: string, build: (D: boolean) => Array<{ part: Part; material: MaterialSpec }>, extras: Record<string, unknown>, lowMax = 4500, detailOnly = false) {
  for (const D of detailOnly ? [true] : [false, true]) {
    const parts = build(D).filter((p) => p.part.triangles > 0)
    if (parts.length > 6) throw new Error(`${id}: ${parts.length} materials`)
    const tris = parts.reduce((t, p) => t + p.part.triangles, 0)
    const max = D ? 40_000 : lowMax
    if (tris > max) throw new Error(`${id}${D ? ' detail' : ''}: ${tris} triangles > ${max}`)
    const glb = writeGlb(title, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras })
    if (glb.length > (D ? 1536 * 1024 : 250_000)) throw new Error(`${id}: ${glb.length} bytes`)
    const file = `${id}${D ? '.detail' : ''}.glb`
    await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(`models/${file}: ${tris} triangles, ${glb.length} bytes`)
  }
}

// ===========================================================================
// The Alberta Legislature.

const LNG = -113.5066195, LAT = 53.5336271
const TOP = 20.7, PAR = 1.0, BASE = 2.6, BELT = 8.0
const ROWS: Row[] = [
  { z0: 3.6, z1: 7.0, w: 1.6, arch: true },
  { z0: 8.9, z1: 12.3, w: 1.5 },
  { z0: 13.5, z1: 16.6, w: 1.5 },
]
const DC: XY = [-0.3, 7.7] // the dome's axis (OSM way/949845607 and 949845609)

function build(D: boolean): Array<{ part: Part; material: MaterialSpec }> {
  const K = newKit(D)
  const opt: BlockOpt = { top: TOP, base: BASE, belt: BELT, parapet: PAR }
  // main east-west range, the end pavilions, the north centre and the south arm
  block(K, -31.2, 2.0, 31.8, 20.2, opt)
  block(K, -51.4, -5.9, -31.0, 22.3, { ...opt, top: TOP + 0.6 })
  block(K, 31.8, -5.4, 51.3, 22.1, { ...opt, top: TOP + 0.6 })
  block(K, -13.0, 2.0, 13.4, 20.9, opt)
  block(K, -14.5, -45.9, 15.0, 2.2, opt)
  // windows: north range, end pavilions, south arm
  for (const [x0, x1] of [[-31.2, -13.0], [13.4, 31.8]]) wins(K, faceY(20.2, 1), x0, x1, 4, ROWS)
  for (const [x0, x1] of [[-31.2, -14.5], [15.0, 31.8]]) wins(K, faceY(2.0, -1), x0, x1, 4, ROWS)
  for (const [x0, x1, y1, y0] of [[-51.4, -31.0, 22.3, -5.9], [31.8, 51.3, 22.1, -5.4]]) {
    wins(K, faceY(y1, 1), x0, x1, 4, ROWS)
    wins(K, faceY(y0, -1), x0, x1, 4, ROWS)
  }
  wins(K, faceX(-14.5, -1), -45.9, 2.0, 9, ROWS)
  wins(K, faceX(15.0, 1), -45.9, 2.0, 9, ROWS)
  wins(K, faceY(-45.9, -1), -14.5, 15.0, 6, ROWS)
  if (D) {
    pilasters(K, faceY(20.2, 1), -31.2, -13.0, 4, BELT + 0.5, TOP - 1.2)
    pilasters(K, faceY(20.2, 1), 13.4, 31.8, 4, BELT + 0.5, TOP - 1.2)
    pilasters(K, faceX(-14.5, -1), -45.9, 2.0, 9, BELT + 0.5, TOP - 1.2)
    pilasters(K, faceX(15.0, 1), -45.9, 2.0, 9, BELT + 0.5, TOP - 1.2)
  }

  // the north portico (OSM way/949845610): six Corinthian columns over the
  // podium, a pediment; wide steps down to the plaza (photo: D. Benjamin Miller)
  portico(K, faceY(20.9, 1), 0.2, 26.6, { n: 6, zBase: BASE, colH: 14.2, r: 0.8, depth: 9.0, ent: 3.3, ped: 5.4, steps: 6, wall: false })
  // behind the columns: three arched doors, then two storeys of windows
  wins(K, faceY(20.9, 1), -10.5, 10.9, 5, ROWS.slice(1))
  wins(K, faceY(20.9, 1), -6.5, 6.9, 3, [{ z0: BASE + 0.4, z1: 7.4, w: 2.2, arch: true }])
  // giant columns in antis on the end pavilions' outer faces, flat attic
  // (the attics' roofs start past the pavilions' cornice, whose top is at the
  // same height)
  portico(K, faceX(-51.4, -1), 8.2, 20.0, { n: 6, zBase: BASE, colH: 14.2, r: 0.75, depth: 3.2, ent: 3.3, attic: 1.2, atticRoofFrom: 0.45 })
  portico(K, faceX(51.3, 1), 8.4, 20.0, { n: 6, zBase: BASE, colH: 14.2, r: 0.75, depth: 3.2, ent: 3.3, attic: 1.2, atticRoofFrom: 0.45 })
  // the south front: four columns in antis under a flat attic, the windows
  // showing between them (a dark loggia panel was drawn over the windows)
  portico(K, faceY(-45.9, -1), 0.2, 18.0, { n: 4, zBase: BASE, colH: 14.2, r: 0.75, depth: 2.6, ent: 3.3, attic: 1.0, wall: false })

  // the chamber in the south arm (OSM way/949845608): a low drum and dome
  // (the drum stands on the arm's roof, TOP + PAR, not 1 m down inside it)
  lathe(K.stone, -0.6, -28.2, [[9.6, TOP + PAR], [9.6, TOP + 1.4]], D ? 32 : 20)
  lathe(K.roof, -0.6, -28.2, domeProfile(9.8, TOP + 1.4, 1.8, 0.5, D ? 6 : 3), D ? 32 : 20)

  // ---- the dome stack (photo-scaled from D. Benjamin Miller's front view and
  // Chris Woodrich's dome photo)
  const [cx, cy] = DC
  // the square attic behind the pediment
  box(K.stone, K.stone, cx - 11.5, cy - 11.5, cx + 11.5, cy + 11.5, TOP, 24.5, 0.3)
  // the terrace balustrade round the drum's foot
  const oct = (r: number, z: number) => Array.from({ length: 8 }, (_, k) => { const a = ((k + 0.5) / 8) * 2 * Math.PI; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, z] as V3 })
  const loftOct = (p: Part, r0: number, z0: number, r1: number, z1: number, cap = false) => {
    p.loft([oct(r0, z0), oct(r1, z1)])
    if (cap) p.cap(oct(r1, z1), true)
  }
  loftOct(K.stone, 10.8, 24.5, 10.8, 26.6, true)
  loftOct(K.trim, 11.0, 26.4, 11.0, 26.8)
  // the octagonal drum: corner buttresses, an arched window on each face,
  // a cornice; the dome springs above it
  const DR = 9.4, DZ0 = 26.8, DZ1 = 35.4
  loftOct(K.stone, DR, DZ0, DR, DZ1)
  // (the faces of the octagon `oct` are centred on k * 45 deg, so the
  // windows' frames are turned -22.5 deg to sit on them; they were set on the
  // corners, buried inside the drum, with the buttresses mid-face)
  for (const { f, len } of ngonFaces(cx, cy, DR, 8, -Math.PI / 8)) {
    const ww = Math.min(1.9, len * 0.36)
    flatShape(K.win, f, archShape(0, ww, DZ0 + 1.6, DZ1 - 2.6, D ? 8 : 6), 0.06)
    if (D) surround(K.trim, f, 0, { z0: DZ0 + 1.6, z1: DZ1 - 2.6 + ww / 2, w: ww, arch: true }, 0.35)
  }
  // corner buttresses with paired pilasters on the octagon's corners
  for (let k = 0; k < 8; k++) {
    const a = ((k + 0.5) / 8) * 2 * Math.PI
    obox(K.trim, K.trim, cx + Math.cos(a) * (DR + 0.1), cy + Math.sin(a) * (DR + 0.1), a, 0.9, 0.9, DZ0, DZ1 - 0.6)
  }
  loftOct(K.trim, DR + 0.6, DZ1 - 0.8, DR + 0.6, DZ1)
  loftOct(K.trim, DR + 0.6, DZ1, DR - 0.3, DZ1 + 0.4, true)
  // the dome: buff terracotta, eight bold ribs, oculus dormers round its foot
  const prof = domeProfile(8.4, DZ1 + 0.4, 9.6, 2.5, D ? 10 : 6, 1.1)
  dome(K.dome, K.trim, cx, cy, prof, D ? 32 : 16, 8, D ? 0.4 : 0.5, 0.35, 22.5)
  for (let k = 0; k < 8; k++) {
    // between the ribs (which stand over the drum's corners), over each face;
    // the dormer is turned to face out, its oculus on its front face (it
    // straddled a rib, square to the axes, the oculus up to 0.6 m off it)
    const a = (k / 8) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a)
    // a dormer with a round window, set into the dome's foot
    obox(K.dome, K.dome, cx + c * 8.1, cy + s * 8.1, a, 1.0, 1.0, DZ1 + 0.4, DZ1 + 2.6)
    const f: Face = { o: [cx + c * 9.1, cy + s * 9.1, 0], n: [c, s] }
    flatShape(K.win, f, arc(0, DZ1 + 1.5, 0.6, 0, 360, D ? 12 : 6).slice(0, -1), 0.06)
  }
  // the lantern: a ring of columns, a cornice, a small ribbed cupola and finial
  const LZ = prof[prof.length - 1][1]
  lathe(K.trim, cx, cy, [[2.9, LZ - 0.3], [2.9, LZ + 0.6]], 16)
  disc(K.trim, cx, cy, 2.9, LZ + 0.6, 16)
  lathe(K.stone, cx, cy, [[1.6, LZ + 0.6], [1.6, 52.2]], 12)
  // (the columns' capitals now meet the cornice's closed underside; the
  // cupola stood 0.2 m clear of them over an open ring)
  colonnade(K.trim, cx, cy, 2.4, 8, LZ + 0.6, 52.4, 0.3, D)
  disc(K.trim, cx, cy, 2.8, 52.2, 16, false)
  lathe(K.trim, cx, cy, [[2.8, 52.2], [2.8, 52.9], [2.0, 53.2], [2.0, 53.6]], 16)
  lathe(K.dome, cx, cy, [[2.0, 53.6], [1.6, 54.8], [0.9, 55.7], [0.35, 56.0]], 12)
  lathe(K.trim, cx, cy, [[0.35, 56.0], [0.3, 56.4], [0.12, 57.0], [0.01, 57.2]], 8)

  const wallLit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.55 + 0.45 * Math.min(1, p[2] / 40))
  return [
    { part: K.stone, material: { ...finish('glenbow-sandstone', 0xd8c49c), floodlight: wallLit } },
    { part: K.trim, material: { ...finish('sandstone-trim', 0xe6d8b8), floodlight: wallLit } },
    { part: K.dome, material: { ...finish('dome-terracotta', 0xaa9a85), floodlight: () => 1 } },
    { part: K.roof, material: { ...PALETTE.roof, color: 0xa9aaa6 } },
    { part: K.win, material: PALETTE.window },
  ]
}

if (import.meta.main) await writeLods('edmonton-alberta-legislature', 'Alberta Legislature Building', build, { bearing: 0, elevation: 0, height: 57.2, anchor: [LNG, LAT] }, 4500)
