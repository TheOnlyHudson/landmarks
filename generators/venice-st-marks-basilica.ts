/**
 * St Mark's Basilica (Basilica di San Marco), Venice: procedural, CC0-1.0,
 * no textures.
 *   bun generators/venice-st-marks-basilica.ts
 * writes models/venice-st-marks-basilica.glb (low) and
 * models/venice-st-marks-basilica.detail.glb (detail, drawn from z16).
 *
 * Also exports the small kit the other Venice generators by the same builder
 * use (venice-st-marks-campanile.ts, venice-doges-palace.ts): faces, arcaded
 * walls, arch curves, lathes, roofs and the GLB writer. The build below only
 * runs when this file is executed directly.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 344.3 (the
 * west front of the basilica is the model's west face, its long axis the
 * model's x axis). Origin: the centroid of the OSM outline way/138800932 at
 * 12.3398191, 45.4345513. The west front is symmetric about y = -0.45 (the
 * centre of OSM's central portal recess), and so is everything on it.
 *
 * Modelled: the five domes on their brick drums (lead, the central one 4 m
 * higher), their open lanterns, ribbed onion caps and gold finials; the
 * Greek cross of brick arms with lead barrel roofs and round brick gable
 * ends, the square dome bays with their lead skirts; the marble lower
 * register round the west, north and south fronts; on the west front the
 * five deep round-arched portals (the central one wider and taller) with
 * gold mosaic lunettes, doors and polychrome column clusters, the terrace
 * with its balustrade (and the four bronze horses, detail), the upper
 * register's five arches (the four lateral ones with gold mosaic lunettes,
 * the central one with the great window) each crowned with an ogee gable and
 * a statue, and the six Gothic tabernacles (open aedicules with spires)
 * between and beside them; the same gables and tabernacles on the north and
 * south fronts of the narthex.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11 with the API map call: outline
 *   way/138800932 (building=church, height 13); the five domes way/397821850
 *   (W), 397821852 (centre, 45 m), 397821853 (S), 397821855 (N), 397821856
 *   (E) (height 41, dome roof 9 m) with their onion lanterns way/431003467
 *   (50.5), 431003481, 431003494, 431003508, 431003559 (46.5) and drum bases
 *   way/431003521, 431003534, 431003543, 431003552, 431003567 (30 m); the
 *   arms and bays way/431003574, 431003597, 431003602, 431003614,
 *   431003626, 431003634, 431003639, 431003644, 431003649, 431003661,
 *   431003666, 431003673, 431003692, 431003697, 431003733 (21-28 m); the
 *   central upper arch way/431003619 (13-26 m, round roof) and its gable
 *   way/431003581, way/431003685 (25-29 m). Portal recesses and centres
 *   (y = -18.75, -11.1, -0.45, 10.2, 18.05; 3 m deep) read off the outline.
 * - Published (Wikipedia "St Mark's Basilica"): length 76.5 m, width 62.6 m,
 *   outer dome height 43 m, five domes, five portals on the west front,
 *   sixteen windows in each dome's drum.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Matthias Kabel, "Venice St Marks Basilica frontview.jpg", CC BY-SA 3.0
 *     (the whole west front: portal spacing, register heights, gables);
 *     https://commons.wikimedia.org/wiki/File:Venice_St_Marks_Basilica_frontview.jpg
 *   2 Yair Haklai, "Facade of St. Mark's Basilica-Venice.jpg" and "West
 *     facade of St. Mark's Basilica-Venice.jpg", CC BY-SA 4.0 (lunettes,
 *     terrace, horses, tabernacles, colours);
 *     https://commons.wikimedia.org/wiki/File:Facade_of_St._Mark%27s_Basilica-Venice.jpg
 *     https://commons.wikimedia.org/wiki/File:West_facade_of_St._Mark%27s_Basilica-Venice.jpg
 *   3 Zairon, "Venezia Blick vom Campanile der Basilica di San Marco auf die
 *     Basilica di San Marco 1/2.jpg", CC BY-SA 4.0 (from the campanile: the
 *     domes, drums, lanterns, the lead roofs and brick arms);
 *     https://commons.wikimedia.org/wiki/File:Venezia_Blick_vom_Campanile_der_Basilica_di_San_Marco_auf_die_Basilica_di_San_Marco_1.jpg
 *   4 Gary Ullah (crop), "Basilica San Marco south-west corner.jpg", public
 *     domain (domes, onion lanterns, finials, brick gable ends);
 *     https://commons.wikimedia.org/wiki/File:Basilica_San_Marco_south-west_corner.jpg
 *   5 Wolfgang Moroder, "Basilica San Marco facciata sud Venezia.jpg", CC
 *     BY-SA 3.0 (south front gables, tabernacles and spires);
 *     https://commons.wikimedia.org/wiki/File:Basilica_San_Marco_facciata_sud_Venezia.jpg
 *   6 Zairon, "Venezia Basilica di San Marco Nordfassade 2.jpg", CC BY-SA
 *     4.0 (north front);
 *     https://commons.wikimedia.org/wiki/File:Venezia_Basilica_di_San_Marco_Nordfassade_2.jpg
 *   7 Armin Kleiner, "Venice, Piazza San Marco (from Museo Correr).jpg", CC
 *     BY-SA 4.0 (the whole from the west, with the campanile and palace);
 *     https://commons.wikimedia.org/wiki/File:Venice,_Piazza_San_Marco_(from_Museo_Correr).jpg
 *   8 Armin Kleiner, "Venice, San Marco Basilica, sw corner 1.jpg", CC BY-SA
 *     4.0 (corner porch, column clusters, polychrome marble).
 *     https://commons.wikimedia.org/wiki/File:Venice,_San_Marco_Basilica,_sw_corner_1.jpg
 *   9 Wolfgang Moroder, "Basilica di San Marco dal cortile del Palazzo
 *     Ducale Venezia.jpg", CC BY-SA 3.0 (the south dome over the palace).
 * - Terrain: Mapterhorn has only z13 here; the piazza is flat (0.1-0.6 m).
 *   Elevation 0.
 *
 * Numbers
 * - Measured from OSM: plan of every mass (kept inside the outline where it
 *   meets the palace), portal recesses, dome centres and radii (drum r 7.1,
 *   dome r 7.35), dome tops 41 / 45 m, lantern tops 46.5 / 50.5 (drawn with
 *   the finial to 47 / 51).
 * - Estimated from photo 1 (scale from the 6.6 m lateral portals, ~16 px/m,
 *   heights as multiples of the lower register): terrace floor 12.4 m,
 *   balustrade 13.4; lateral portals spring 8.0 m, central 7.3 m (r 5.05,
 *   its top reaching the balustrade); lateral upper arches r 2.7 / 3.4
 *   springing at 16.0 with ogee apex 23.6 and statues to 26; central upper
 *   arch r 4.4 / 5.4 springing at 17.2, apex 26.6 (OSM's gable part says
 *   25-29), St Mark to 29.2; tabernacle spires to 27.3; upper lateral arches
 *   at +/-9.4 and +/-16.8 m from the axis.
 * - Estimated from photos 3 and 4: the domes are taller than OSM's 9 m roofs
 *   suggest (lead about 0.78 of the width), so the drums are short: brick
 *   26-30 m (centre 27-34.2) with the lead skirts of the dome bays below
 *   them from 24 m; lantern and onion sizes; arm walls (lead-clad) to 21 m
 *   with barrel roofs to 24.2 and brick round gable ends.
 * - Low model: the same masses with plain lanterns, fewer column and lead
 *   details; crockets, balusters, ribs, horses and colonnettes are in the
 *   detail model only.
 * - Simplified: no sculpture beyond block statues, no crockets in the low
 *   model, mosaics as flat gold panels, columns as plain shafts.
 *
 * Doubts: the east end (apse, chapels) is hidden behind the palace in every
 *   photo and is kept plain; the north and south upper gables are fewer and
 *   simpler than the real ones.
 *
 * Flicker fix (2026-12): no two faces of different materials now lie within
 *   0.05 m facing the same way (only the 0.06 m window panes remain). The
 *   lower mass's west face is set 0.15 m behind the portal lunettes and doors
 *   (the marble back panel under them is gone, the portal wall runs 3.15 m
 *   deep, and the central door's head stops under its lunette); archivolts,
 *   gable mouldings, the gable lunettes and great window, the narthex flank
 *   lunettes and bands and the treasury/north blind arcades are solid pieces
 *   0.15-0.2 m proud in the detail model and flat panels that far out in the
 *   low one; the central gable's gold crown stands 0.12 m clear of the
 *   moulding and no longer crosses itself; the reveal colonnettes stand clear
 *   of the jambs; the low brick blocks lose their tops under the lead roofs
 *   (now 17.05 m, 0.15 m under the tabernacle floors), the narthex block is
 *   set 0.2 m in from the flank screens and their ends 0.2 m off it; the arm
 *   walls are lead on the long sides only (the ends sat 0.06 m behind the
 *   brick gables), the west arm's gable stands 0.2 m inside the west dome
 *   bay; drum windows sit 0.06 m off the drum's flat faces (16 a drum in both
 *   models, as published), the arm gable windows 0.06 m off the brick.
 *   Floating: each dome's eave now starts 0.15 m off its drum rim (it was
 *   0.25 m), and the low lanterns stand on the dome, a little wider, with the
 *   onion resting on them.
 *
 * Night: the west front and the domes are floodlit (night photos of the
 *   piazza); the great window, the doors and the drum windows glow.
 */
import { Part, writeGlb, cross, sub, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { earcut, extrude, smooth, type XY } from './dc-wwii-memorial'

export const TAU = Math.PI * 2
export type Mat = { part: Part; material: any }

// =================================================================== kit

/** A vertical face from a to b; its outward normal is on the right of a->b (CCW outlines). */
export type Face = { a: XY; t: XY; n: XY; L: number; at: (u: number, v: number, w?: number) => V3 }
export function face(a: XY, b: XY): Face {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  const n: XY = [t[1], -t[0]]
  return { a, t, n, L, at: (u, v, w = 0) => [a[0] + t[0] * u + n[0] * w, a[1] + t[1] * u + n[1] * w, v] }
}

/** A flat polygon on a face (u along it, v up), w out from it, facing out. */
export function flat(p: Part, f: Face, poly: XY[], w = 0, back = false) {
  const tris = earcut(poly)
  const nn: V3 = [f.n[0] * (back ? -1 : 1), f.n[1] * (back ? -1 : 1), 0]
  for (const [i, j, k] of tris) {
    const a = f.at(...poly[i], w), b = f.at(...poly[j], w), c = f.at(...poly[k], w)
    const g = cross(sub(b, a), sub(c, a))
    if (g[0] * nn[0] + g[1] * nn[1] + g[2] * nn[2] < 0) p.tri(a, c, b)
    else p.tri(a, b, c)
  }
}

/** A flat polygon in plan at height z, facing up (or down). */
export function plan(p: Part, poly: XY[], z: number, up = true) {
  for (const [i, j, k] of earcut(poly)) {
    const a: V3 = [...poly[i], z], b: V3 = [...poly[j], z], c: V3 = [...poly[k], z]
    if (up) p.tri(a, b, c)
    else p.tri(a, c, b)
  }
}

/** A polygon on a face extruded from w0 to w1 (sides and both caps). */
export function slab(p: Part, f: Face, poly: XY[], w0: number, w1: number, caps: [boolean, boolean] = [true, true]) {
  extrude(p, poly, w0, w1, (u, v, w) => f.at(u, v, w), { caps })
}

/** A box on a face. */
export function boxOn(p: Part, f: Face, u0: number, u1: number, v0: number, v1: number, w0: number, w1: number) {
  slab(p, f, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], w0, w1)
}

/** An axis-aligned box in plan. */
export function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false) {
  extrude(p, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, undefined, { caps: [bottom, true] })
}

/** A plan polygon extruded up. */
export function prismUp(p: Part, poly: XY[], z0: number, z1: number, bottom = false) {
  extrude(p, poly, z0, z1, undefined, { caps: [bottom, true] })
}

/** A semicircular arch head from (c - r, s) to (c + r, s). */
export function roundArc(c: number, r: number, s: number, n: number): XY[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = Math.PI - (i / n) * Math.PI
    return [c + r * Math.cos(a), s + r * Math.sin(a)] as XY
  })
}

/** A pointed (two-centred) arch over u0..u1 springing at s; k = radius / span (1 = equilateral). */
export function pointedArc(u0: number, u1: number, s: number, n: number, k = 1): XY[] {
  const w = u1 - u0, R = k * w, m = (u0 + u1) / 2
  const cl = u0 + R, cr = u1 - R
  const th = Math.acos((m - cl) / R) // angle of the apex from the left arc's centre
  const out: XY[] = []
  for (let i = 0; i <= n; i++) {
    const a = Math.PI - (i / n) * (Math.PI - th)
    out.push([cl + R * Math.cos(a), s + R * Math.sin(a)])
  }
  for (let i = n - 1; i >= 0; i--) {
    const a = Math.PI - (i / n) * (Math.PI - th)
    out.push([cr - R * Math.cos(a), s + R * Math.sin(a)])
  }
  return out
}

/** An ogee (S-curved, pointed) arch over u0..u1 springing at s, rising `rise`. */
export function ogeeArc(u0: number, u1: number, s: number, rise: number, n: number, bulge = 0.55): XY[] {
  const m = (u0 + u1) / 2, h = (u1 - u0) / 2
  const half = (sign: number) => Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, mt = 1 - t
    // cubic Bezier: from the spring (tangent up and inward) to the apex (tangent vertical)
    const P = [[-h, 0], [-h, rise * bulge], [-h * 0.05, rise * 0.45], [0, rise]]
    const x = mt ** 3 * P[0][0] + 3 * mt * mt * t * P[1][0] + 3 * mt * t * t * P[2][0] + t ** 3 * P[3][0]
    const y = mt ** 3 * P[0][1] + 3 * mt * mt * t * P[1][1] + 3 * mt * t * t * P[2][1] + t ** 3 * P[3][1]
    return [m + sign * x, s + y] as XY
  })
  return [...half(1), ...half(-1).reverse().slice(1)]
}

export type Opening = { a: number; b: number; sill: number; head: XY[] }

/**
 * A wall on a face from u0 to u1, z0 to z1, w0 to w1 thick, with arched
 * openings cut right through it: built as piers, sills and spandrels (each a
 * simple polygon), so the reveals and soffits are real.
 */
export function arcadeWall(p: Part, f: Face, u0: number, u1: number, z0: number, z1: number, w0: number, w1: number, openings: Opening[]) {
  const ops = [...openings].sort((x, y) => x.a - y.a)
  let u = u0
  for (const o of ops) {
    if (o.a > u + 1e-3) slab(p, f, [[u, z0], [o.a, z0], [o.a, z1], [u, z1]], w0, w1)
    if (o.sill > z0 + 1e-3) slab(p, f, [[o.a, z0], [o.b, z0], [o.b, o.sill], [o.a, o.sill]], w0, w1)
    const top = Math.max(...o.head.map((q) => q[1]))
    if (z1 > top + 1e-3) smooth(p, (m) => slab(m, f, [...o.head, [o.b, z1], [o.a, z1]], w0, w1), 50)
    u = o.b
  }
  if (u1 > u + 1e-3) slab(p, f, [[u, z0], [u1, z0], [u1, z1], [u, z1]], w0, w1)
}

/** The opening's outline (sill, jambs and head) as a polygon. */
export function openingPoly(o: Opening): XY[] {
  return [[o.a, o.sill], [o.b, o.sill], ...[...o.head].reverse()]
}

/**
 * A surface of revolution about a vertical axis at c: rows [r, z] bottom to
 * top. Smooth-shaded unless `hard`; a zero radius closes the end.
 */
export function lathe(p: Part, prof: [number, number][], seg: number, c: XY, opts: { hard?: boolean; phase?: number; capTop?: boolean; capBottom?: boolean; crease?: number } = {}) {
  const ph = opts.phase ?? 0
  const build = (m: Part) => {
    const rings = prof.map(([r, z]) => Array.from({ length: seg }, (_, i) => {
      const a = ph + (i / seg) * TAU
      return [c[0] + Math.max(r, 1e-4) * Math.cos(a), c[1] + Math.max(r, 1e-4) * Math.sin(a), z] as V3
    }))
    m.loft(rings)
    if (opts.capTop && prof[prof.length - 1][0] > 1e-3) m.cap(rings[rings.length - 1], true)
    if (opts.capBottom && prof[0][0] > 1e-3) m.cap(rings[0], false)
  }
  if (opts.hard) build(p)
  else smooth(p, build, opts.crease ?? 60)
}

/** A round column: shaft flaring into its capital (a separate capital part if given). */
export function column(p: Part, c: XY, z0: number, z1: number, r: number, seg = 8, cap?: Part) {
  const ch = Math.min(0.5, (z1 - z0) * 0.12)
  if (!cap || cap === p) {
    lathe(p, [[r, z0], [r, z1 - ch], [r * 1.45, z1]], seg, c, { capTop: true, crease: 50 })
    return
  }
  lathe(p, [[r, z0], [r, z1 - ch]], seg, c)
  lathe(cap, [[r, z1 - ch], [r * 1.45, z1]], seg, c, { capTop: true, crease: 50 })
}

/** A gabled or hipped roof over an axis-aligned rectangle; ridge along x if `alongX`. */
export function hipRoof(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, h: number, alongX: boolean, hip = true) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  if (alongX) {
    const d = hip ? Math.min((y1 - y0) / 2, (x1 - x0) / 2) : 0
    const r0: V3 = [x0 + d, cy, z0 + h], r1: V3 = [x1 - d, cy, z0 + h]
    p.quad([x0, y0, z0], [x1, y0, z0], r1, r0)
    p.quad([x1, y1, z0], [x0, y1, z0], r0, r1)
    p.tri([x1, y0, z0], [x1, y1, z0], r1)
    p.tri([x0, y1, z0], [x0, y0, z0], r0)
  } else {
    const d = hip ? Math.min((x1 - x0) / 2, (y1 - y0) / 2) : 0
    const r0: V3 = [cx, y0 + d, z0 + h], r1: V3 = [cx, y1 - d, z0 + h]
    p.quad([x1, y0, z0], [x1, y1, z0], r1, r0)
    p.quad([x0, y1, z0], [x0, y0, z0], r0, r1)
    p.tri([x0, y0, z0], [x1, y0, z0], r0)
    p.tri([x1, y1, z0], [x0, y1, z0], r1)
  }
}

/** A pyramid roof over a rectangle (or a ring to an apex). */
export function pyramid(p: Part, ring: XY[], z0: number, apex: V3) {
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    p.tri([a[0], a[1], z0], [b[0], b[1], z0], apex)
  }
}

/**
 * A barrel (segmental) roof over a rectangle, the curve across the short
 * side; `ends` gets the round gable walls under it, down to z0 - endDrop.
 */
export function barrel(p: Part, ends: Part | null, x0: number, x1: number, y0: number, y1: number, z0: number, rise: number, alongX: boolean, n = 6, endDrop = 0) {
  const span = alongX ? y1 - y0 : x1 - x0
  const prof: XY[] = Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, a = Math.PI * (1 - t)
    return [span / 2 + (span / 2) * Math.cos(a), rise * Math.sin(a)] as XY
  })
  const P = (s: number, l: number, h: number): V3 => (alongX ? [l, y0 + s, z0 + h] : [x0 + s, l, z0 + h])
  const L0 = alongX ? x0 : y0, L1 = alongX ? x1 : y1
  for (let i = 0; i < n; i++) {
    const [s0, h0] = prof[i], [s1, h1] = prof[i + 1]
    if (alongX) p.quad(P(s0, L1, h0), P(s0, L0, h0), P(s1, L0, h1), P(s1, L1, h1))
    else p.quad(P(s0, L0, h0), P(s0, L1, h0), P(s1, L1, h1), P(s1, L0, h1))
  }
  if (ends) {
    const g: XY[] = [[0, z0 - endDrop], [span, z0 - endDrop], ...[...prof].reverse().map(([u, h]) => [u, z0 + h] as XY)]
    const f0 = alongX ? face([x0, y1], [x0, y0]) : face([x0, y0], [x1, y0])
    const f1 = alongX ? face([x1, y0], [x1, y1]) : face([x1, y1], [x0, y1])
    flat(ends, f0, g, 0)
    flat(ends, f1, g, 0)
  }
}

/** An n-gon in plan. */
export function ngon(cx: number, cy: number, r: number, n: number, phase = 0): XY[] {
  return Array.from({ length: n }, (_, i) => [cx + r * Math.cos(phase + (i / n) * TAU), cy + r * Math.sin(phase + (i / n) * TAU)] as XY)
}

/** Write a GLB with the budget checks. */
export async function writeModel(file: string, name: string, parts: Mat[], maxTris: number, maxBytes: number, extras: Record<string, unknown> = {}) {
  const used = parts.filter((m) => m.part.triangles > 0)
  const triangles = used.reduce((n, { part }) => n + part.triangles, 0)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  if (used.length > 6) throw new Error(`${file}: too many materials: ${used.length}`)
  const glb = writeGlb(name, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length}`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

// ============================================================= the basilica

const Y0 = -0.45 // the west front's axis
const FRONT = -38.7 // face of the lower west front (pier fronts)
const RECESS = -35.7 // back of the portal recesses
const TERRACE = 12.4
const SCREEN = -35.0 // face of the upper register
const SCREEN_BACK = -33.6

type Dome = { c: XY; drum0: number; drum1: number; top: number; r: number; lr: number; bay: number }
const DOMES: Dome[] = [
  { c: [-11.8, Y0], drum0: 26.0, drum1: 30.0, top: 41, r: 7.1, lr: 1.6, bay: 8.0 }, // west
  { c: [7.0, -0.3], drum0: 27.0, drum1: 34.2, top: 45, r: 7.2, lr: 1.85, bay: 8.0 }, // centre
  { c: [6.7, 19.5], drum0: 26.0, drum1: 30.0, top: 41, r: 6.6, lr: 1.55, bay: 6.8 }, // north
  { c: [7.6, -20.5], drum0: 26.0, drum1: 30.0, top: 41, r: 6.6, lr: 1.55, bay: 6.6 }, // south
  { c: [25.0, -0.6], drum0: 26.0, drum1: 30.0, top: 41, r: 7.1, lr: 1.6, bay: 7.6 }, // east
]

function build(detail: boolean): Mat[] {
  const marble = new Part(), lead = new Part(), brick = new Part(), gold = new Part(), win = new Part(), poly = new Part()
  const SEG = detail ? 32 : 16
  // A panel standing proud of a wall from w0 to w1: a solid piece in the
  // detail model, a flat panel at w1 (clear of the wall) in the low one.
  const proud = (p: Part, f: Face, poly: XY[], w0: number, w1: number) => (detail ? slab(p, f, poly, w0, w1, [false, true]) : flat(p, f, poly, w1))

  // ---------------------------------------------------------- lower mass
  // The outline, simplified (OSM way/138800932), up to the terrace level.
  const outline: XY[] = [
    [FRONT, -24.2], [-17.1, -24.2], [-17.1, -32.2], [-11.1, -32.2], [-11.1, -31.5], [21.6, -31.6], [21.5, -21.8], [20.3, -20.9], [20.3, -15.5], [36.4, -15.4], [36.5, -6.4], [38.1, -4.2],
    [38.8, -1.8], [38.7, 1.5], [49.9, 2.1], [50.0, 11.2], [46.5, 11.1], [46.5, 13.0], [42.0, 13.1], [41.4, 15.3], [19.4, 15.0],
    [19.2, 24.9], [22.1, 25.0], [21.8, 31.4], [-6.4, 31.5], [-6.4, 26.6], [-8.5, 26.5], [-8.5, 24.6], [FRONT, 24.6],
  ]
  // The west narthex front is built as the portal wall below; the rest of
  // the outline is a plain mass to the terrace level.
  // (its west face set 0.15 m back behind the portal lunettes and doors)
  const back: XY[] = outline.map(([x, y]) => [x === FRONT ? RECESS + 0.15 : x, y] as XY)
  prismUp(marble, back, 0, TERRACE)
  // a cornice band round the flanks at the terrace
  for (let i = 0; i < back.length; i++) {
    const a = back[i], b = back[(i + 1) % back.length]
    if (a[0] === RECESS + 0.15 && b[0] === RECESS + 0.15) continue
    const f = face(a, b)
    if (f.L < 2 || !detail) continue
    boxOn(marble, f, 0, f.L, TERRACE - 0.6, TERRACE, 0, 0.3)
  }

  // -------------------------------------------------- the west front, lower
  const W = face([FRONT, 24.6], [FRONT, -24.2]) // u = 24.6 - y
  const U = (y: number) => 24.6 - y
  const portals = [
    { y: Y0, w: 10.1, s: 7.3 },
    { y: Y0 + 10.65, w: 6.5, s: 8.0 }, { y: Y0 - 10.65, w: 6.5, s: 8.0 },
    { y: Y0 + 18.4, w: 6.8, s: 8.0 }, { y: Y0 - 18.4, w: 6.8, s: 8.0 },
  ]
  const ops: Opening[] = portals.map((q) => {
    const c = U(q.y), r = q.w / 2
    return { a: c - r, b: c + r, sill: 0, head: roundArc(c, r, q.s, detail ? 12 : 8) }
  })
  arcadeWall(marble, W, 0, W.L, 0, TERRACE, -3.15, 0, ops)
  for (const [k, q] of portals.entries()) {
    const c = U(q.y), r = q.w / 2, o = ops[k]
    // the back of the recess: gold lunette over the door, on the marble core
    // 0.15 m behind (the core's face is the marble wall round the door)
    const lunette: XY[] = [[c - r, q.s - 1.4], [c + r, q.s - 1.4], ...[...roundArc(c, r, q.s, detail ? 12 : 8)].reverse()]
    flat(gold, W, lunette, -2.97)
    const dw = k === 0 ? 1.9 : 1.35, dh = k === 0 ? q.s - 1.4 - dw : 4.8 // the door's head stops under the lunette
    flat(win, W, [[c - dw, 0], [c + dw, 0], [c + dw, dh], ...roundArc(c, dw, dh, 6).reverse().slice(1, -1), [c - dw, dh]], -2.97)
    // the archivolt: a band round the opening, standing a little proud
    const ro = r + (k === 0 ? 0.9 : 0.55)
    const band: XY[] = [...roundArc(c, ro, q.s, detail ? 14 : 8), ...roundArc(c, r, q.s, detail ? 12 : 8).reverse()]
    proud(k === 0 ? marble : poly, W, band, 0, 0.25)
    // column clusters: in front of the piers, and (detail) lining the reveals
    for (const side of [-1, 1]) {
      const edge = side < 0 ? o.a : o.b
      const spots: [number, number][] = [[edge - side * 0.4, 0.3]]
      if (detail) spots.push([edge - side * 0.95, 0.3], [edge + side * 0.05, -0.7], [edge + side * 0.05, -1.6]) // reveal shafts stand clear of the jamb
      for (const [u, w] of spots) {
        const at = W.at(u, 0, w), cpt: XY = [at[0], at[1]]
        if (detail) {
          column(poly, cpt, 0.6, q.s * 0.55, 0.22, 10, marble)
          column(poly, cpt, q.s * 0.55 + 0.25, q.s, 0.19, 10, marble)
        } else column(poly, cpt, 0.6, q.s, 0.24, 5)
      }
    }
  }
  // the corner piers' columns and the plinth step along the front
  boxOn(marble, W, 0, W.L, 0, 0.6, 0, 0.35)
  // cornice under the terrace
  const cc = U(Y0)
  slab(marble, W, [[0, TERRACE - 0.9], [cc - 5.7, TERRACE - 0.9], [cc - 5.7, TERRACE], [0, TERRACE]], 0, 0.45, [false, true])
  slab(marble, W, [[cc + 5.7, TERRACE - 0.9], [W.L, TERRACE - 0.9], [W.L, TERRACE], [cc + 5.7, TERRACE]], 0, 0.45, [false, true])
  // the terrace floor and its balustrade
  plan(marble, [[FRONT, -24.2], [SCREEN, -24.2], [SCREEN, 24.6], [FRONT, 24.6]], TERRACE)
  if (detail) {
    // balusters between rails
    boxOn(marble, W, 0, W.L, TERRACE, TERRACE + 0.18, 0.05, 0.35)
    boxOn(marble, W, 0, W.L, TERRACE + 0.85, TERRACE + 1.0, 0.05, 0.4)
    for (let u = 0.6; u < W.L - 0.3; u += 0.55) lathe(marble, [[0.1, TERRACE + 0.18], [0.14, TERRACE + 0.4], [0.07, TERRACE + 0.6], [0.09, TERRACE + 0.85]], 6, W.at(u, 0, 0.2) as unknown as XY)
  } else {
    boxOn(marble, W, 0, W.L, TERRACE, TERRACE + 1.0, 0.05, 0.35)
  }

  // ------------------------------------------------- the west front, upper
  const S = face([SCREEN, 24.6], [SCREEN, -24.2])
  const SU = (y: number) => 24.6 - y
  // the screen wall itself, up to the gables' feet
  arcadeWall(marble, S, 0, S.L, TERRACE, 19.0, -1.4, 0, [])
  type Gable = { c: number; ri: number; ro: number; s: number; apex: number; statue: number; central?: boolean }
  const gables: Gable[] = [
    { c: SU(Y0), ri: 4.4, ro: 5.4, s: 17.2, apex: 26.6, statue: 2.6, central: true },
    ...[9.4, -9.4, 16.8, -16.8].map((d) => ({ c: SU(Y0 + d), ri: 2.7, ro: 3.4, s: 16.0, apex: 23.6, statue: 2.4 })),
  ]
  const gableOn = (f: Face, g: Gable, w0: number) => {
    const nA = detail ? 14 : 6
    // the archivolt ring with its ogee crown, as one slab
    const outer = ogeeArc(g.c - g.ro, g.c + g.ro, g.s, g.apex - g.s, nA, 0.62)
    const inner = roundArc(g.c, g.ri, g.s, nA).reverse()
    const foot = TERRACE + 1.0
    smooth(marble, (m) => slab(m, f, [[g.c - g.ro, foot], ...outer, [g.c + g.ro, foot], [g.c + g.ri, foot], ...inner, [g.c - g.ri, foot]], w0, w0 + 0.7), 50)
    // a coloured moulding inside the ring
    const mould = [...roundArc(g.c, g.ri + 0.55, g.s, nA), ...roundArc(g.c, g.ri, g.s, nA).reverse()]
    proud(poly, f, mould, w0 + 0.7, w0 + 0.88)
    // the infill behind: the screen up to the ring, with the lunette
    smooth(marble, (m) => slab(m, f, [[g.c - g.ro, g.s - 0.01], [g.c + g.ro, g.s - 0.01], ...[...outer].reverse()], w0 - 1.2, w0), 50)
    const lb = g.central ? 13.9 : TERRACE + 1.2
    const lun: XY[] = [[g.c - g.ri, lb], [g.c + g.ri, lb], ...roundArc(g.c, g.ri, g.s, nA).reverse()]
    // standing 0.15 m proud of the infill, as a solid panel
    proud(g.central ? win : gold, f, lun, w0, w0 + 0.15)
    if (g.central) {
      // the window's tracery grid: a few bold bars
      if (detail) {
        for (const du of [-2.1, 0, 2.1]) proud(marble, f, [[g.c + du - 0.1, lb], [g.c + du + 0.1, lb], [g.c + du + 0.1, g.s + Math.sqrt(Math.max(0, g.ri ** 2 - du * du))], [g.c + du - 0.1, g.s + Math.sqrt(Math.max(0, g.ri ** 2 - du * du))]], w0 + 0.15, w0 + 0.32)
        proud(marble, f, [[g.c - g.ri, g.s - 0.1], [g.c + g.ri, g.s - 0.1], [g.c + g.ri, g.s + 0.1], [g.c - g.ri, g.s + 0.1]], w0 + 0.15, w0 + 0.32)
      }
      // the gold-starred field of the crown and the winged lion
      proud(gold, f, ogeeArc(g.c - g.ro + 0.3, g.c + g.ro - 0.3, g.s + 0.6, g.apex - g.s - 1.0, nA, 0.62).concat(roundArc(g.c, g.ro - 0.45, g.s + 0.6, nA).reverse()), w0 + 0.7, w0 + 1.0) // (its curves no longer cross; clear of the moulding's edge, 0.12 m proud of its face)
      boxOn(gold, f, g.c - 1.3, g.c + 1.3, g.s + g.ro + 0.2, g.s + g.ro + 1.4, w0 + 0.7, w0 + 1.0)
    }
    // the statue on the apex
    const st = f.at(g.c, 0, w0 + 0.35)
    const top = g.apex + g.statue
    lathe(marble, detail ? [[0.45, g.apex - 0.1], [0.5, g.apex + g.statue * 0.62], [0.32, g.apex + g.statue * 0.72], [0.28, top - 0.25], [0, top]]
      : [[0.5, g.apex - 0.1], [0.45, g.apex + g.statue * 0.7], [0, top]], detail ? 8 : 5, [st[0], st[1]])
    if (detail) {
      // crockets: small leaves up both curves
      for (let i = 2; i < outer.length - 2; i += 2) {
        const [u, v] = outer[i]
        const s2 = f.at(u, 0, w0 + 0.35)
        lathe(marble, [[0.28, v - 0.05], [0.32, v + 0.25], [0, v + 0.6]], 5, [s2[0], s2[1]], { hard: true })
      }
    }
  }
  for (const g of gables) gableOn(S, g, 0)
  // the tabernacles between and beside the arches
  const tabernacle = (cx: number, cy: number, z0: number, sz = 2.3) => {
    const h = sz / 2
    box(marble, cx - h, cx + h, cy - h, cy + h, z0, 17.2)
    // the open aedicule: four corner colonnettes under arched heads
    if (detail) {
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) column(marble, [cx + sx * (h - 0.22), cy + sy * (h - 0.22)], 17.2, 20.2, 0.16, 8)
      for (const [a, b] of [[[cx - h, cy - h], [cx + h, cy - h]], [[cx + h, cy - h], [cx + h, cy + h]], [[cx + h, cy + h], [cx - h, cy + h]], [[cx - h, cy + h], [cx - h, cy - h]]] as [XY, XY][]) {
        const f = face(a, b)
        arcadeWall(marble, f, 0, f.L, 19.8, 21.1, -0.3, 0, [{ a: 0.42, b: f.L - 0.42, sill: 19.8, head: roundArc(f.L / 2, f.L / 2 - 0.42, 19.85, 6) }])
      }
    } else {
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) box(marble, cx + sx * (h - 0.2) - 0.2, cx + sx * (h - 0.2) + 0.2, cy + sy * (h - 0.2) - 0.2, cy + sy * (h - 0.2) + 0.2, 17.2, 20.2)
      box(marble, cx - h, cx + h, cy - h, cy + h, 20.2, 21.1)
    }
    plan(marble, [[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h]], 21.1)
    box(marble, cx - h - 0.15, cx + h + 0.15, cy - h - 0.15, cy + h + 0.15, 21.1, 21.5)
    // a statue inside
    if (detail) lathe(marble, [[0.38, 17.2], [0.4, 19.0], [0.25, 19.2], [0, 19.6]], 6, [cx, cy])
    // the spire: a square pyramid, lead and gilt, with a ball finial
    const sq = ngon(cx, cy, (h + 0.05) * Math.SQRT2, 4, Math.PI / 4)
    pyramid(lead, sq, 21.5, [cx, cy, 26.6])
    lathe(gold, [[0.05, 26.5], [0.26, 26.85], [0, 27.3]], detail ? 6 : 4, [cx, cy], { hard: !detail })
  }
  for (const y of [Y0 + 5.6, Y0 - 5.6, Y0 + 13.1, Y0 - 13.1, 23.6, -23.3]) tabernacle(SCREEN + 0.4, y, TERRACE)

  // ---------------------------------------- north and south narthex fronts
  // Lower register: blind arcades; upper: two ogee gables between tabernacles.
  const N1 = face([-8.5, 24.6], [FRONT, 24.6])
  const S1 = face([FRONT, -24.2], [-17.1, -24.2])
  for (const [f, cs] of [[N1, [7.5, 19.0]], [S1, [6.0, 15.7]]] as [Face, number[]][]) {
    slab(marble, f, [[0, 0], [f.L, 0], [f.L, TERRACE], [0, TERRACE]], 0, 0.6, [false, true])
    for (const c of cs) {
      const bd = [...roundArc(c, 3.4, 7.0, 8), ...roundArc(c, 3.1, 7.0, 8).reverse()]
      proud(poly, f, bd, 0.6, 0.8)
      proud(gold, f, [[c - 2.6, 7.0 - 1.0], [c + 2.6, 7.0 - 1.0], ...roundArc(c, 2.6, 7.0, 8).reverse()], 0.6, 0.75)
      flat(win, f, [[c - 1.2, 0], [c + 1.2, 0], [c + 1.2, 3.8], [c - 1.2, 3.8]], 0.66)
    }
  }
  // the treasury's south wall and the north wall beyond the narthex:
  // blind arcades in coloured marble, lunettes in gold over the doorways
  for (const f of [face([-11.1, -31.5], [21.6, -31.6]), face([21.8, 31.4], [-6.4, 31.5])]) {
    const n = Math.floor(f.L / 6.4), pitch = f.L / n
    for (let i = 0; i < n; i++) {
      const c = pitch * (i + 0.5), r = pitch * 0.36
      proud(poly, f, [[c - r - 0.35, 0.6], ...roundArc(c, r + 0.35, 6.5, 6), [c + r + 0.35, 0.6], [c + r, 0.6], ...roundArc(c, r, 6.5, 6).reverse(), [c - r, 0.6]], 0, 0.2)
      if (i % 2 === 0) proud(gold, f, [[c - r, 5.5], [c + r, 5.5], ...roundArc(c, r, 6.5, 6).reverse()], 0, 0.15)
    }
  }
  // upper: screen walls on the flanks of the narthex, with gables
  const N2 = face([-9.0, 24.6], [SCREEN + 1.2, 24.6]) // its end buried in the west screen, clear of the brick behind
  const S2 = face([SCREEN + 1.2, -24.2], [-17.6, -24.2])
  for (const [f, cs] of [[N2, [6.2, 17.6]], [S2, [4.9, 12.4]]] as [Face, number[]][]) {
    arcadeWall(marble, f, 0, f.L, TERRACE, 19.0, -1.4, 0, [])
    for (const c of cs) gableOn(f, { c, ri: 2.6, ro: 3.3, s: 16.0, apex: 23.2, statue: 2.2 }, 0)
  }
  tabernacle(-23.0, 23.9, TERRACE); tabernacle(-9.8, 23.9, TERRACE)
  tabernacle(-26.6, -23.6, TERRACE); tabernacle(-18.4, -23.6, TERRACE)

  // ------------------------------------------------------- upper masses
  // Behind the screen: the narthex roofs (lead, low) round the west arm.
  // (brick walls without top caps: the lead roof is the top; the narthex
  // block is set 0.2 m in behind the flank screen walls)
  const LOW_ROOF = 17.05 // 0.15 m under the tabernacles' floors
  const lowRoof = (x0: number, x1: number, y0: number, y1: number) => {
    extrude(brick, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], TERRACE, LOW_ROOF, undefined, { caps: [false, false] })
    plan(lead, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], LOW_ROOF)
  }
  lowRoof(SCREEN_BACK, -0.5, -24.0, 24.4)
  lowRoof(-17.1, 20.3, -31.5, -8.4)
  lowRoof(-0.5, 21.6, 7.5, 31.2)
  lowRoof(14.5, 36.4, -15.4, 15.0)
  // The arms of the cross: brick walls with lead barrel roofs, round gable ends.
  const ARM = 21
  const armW = (x0: number, x1: number, y0: number, y1: number, alongX: boolean) => {
    // the side walls are lead-clad like the roofs; the round gable ends are brick, down to the low roofs
    // (the long sides only: the ends are the brick gables, which used to
    // stand 0.06 m in front of lead end walls)
    const sides = alongX ? [face([x0, y0], [x1, y0]), face([x1, y1], [x0, y1])] : [face([x1, y0], [x1, y1]), face([x0, y1], [x0, y0])]
    for (const f of sides) flat(lead, f, [[0, LOW_ROOF], [f.L, LOW_ROOF], [f.L, ARM], [0, ARM]])
    barrel(lead, brick, x0 - (alongX ? 0 : 0.3), x1 + (alongX ? 0 : 0.3), y0 - (alongX ? 0.3 : 0), y1 + (alongX ? 0.3 : 0), ARM, 3.2, alongX, detail ? 10 : 6, ARM - LOW_ROOF)
  }
  armW(SCREEN_BACK, -4.0, Y0 - 7.9, Y0 + 7.9, true) // its east gable 0.2 m inside the west dome bay's wall
  armW(15.0, 36.5, -8.4, 7.4, true)
  armW(-0.5, 14.5, 7.4, 31.0, false)
  armW(-0.5, 14.5, -31.0, -8.4, false)
  // The round gable ends of the north and south arms in brick: their arch
  // window (a big lunette) as a flat window.
  for (const [y, s] of [[31.0, 1], [-31.0, -1]] as [number, number][]) {
    const f = s > 0 ? face([14.5, y], [-0.5, y]) : face([-0.5, y], [14.5, y])
    flat(win, f, [[4.5, 17.8], [10.5, 17.8], ...roundArc(7.5, 3.0, 19.2, 8).reverse()], 0.06)
  }

  // ------------------------------------------------------------- the domes
  for (const d of DOMES) {
    const [cx, cy] = d.c, h = d.bay
    // the square bay, raised above the arms, with a lead skirt up to the drum
    extrude(lead, [[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h]], ARM, d.drum0 - 2.0, undefined, { caps: [false, false] })
    const skirt: XY[] = ngon(cx, cy, h * Math.SQRT2, 4, Math.PI / 4)
    const sk = new Part()
    for (let i = 0; i < 4; i++) {
      const a = skirt[i], b = skirt[(i + 1) % 4]
      // each side slopes up to the drum ring's quarter
      const n = detail ? 8 : 2
      for (let k = 0; k < n; k++) {
        const t0 = k / n, t1 = (k + 1) / n
        const P = (t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, d.drum0 - 2.0]
        const ang = (t: number) => Math.atan2(a[1] + (b[1] - a[1]) * t - cy, a[0] + (b[0] - a[0]) * t - cx)
        const Q = (t: number): V3 => [cx + (d.r + 0.25) * Math.cos(ang(t)), cy + (d.r + 0.25) * Math.sin(ang(t)), d.drum0 + 0.3]
        sk.quad(P(t0), P(t1), Q(t1), Q(t0))
      }
    }
    lead.pos.push(...sk.pos); lead.nrm.push(...sk.nrm); lead.uv.push(...sk.uv)
    // the brick drum with its arched windows
    lathe(brick, [[d.r, d.drum0 - 0.5], [d.r, d.drum1]], SEG, d.c, { hard: !detail })
    if (detail) lathe(lead, [[d.r + 0.3, d.drum0 + 0.25], [d.r + 0.3, d.drum0 + 0.4], [d.r, d.drum0 + 0.45]], SEG, d.c, { hard: true })
    // the windows: one on each flat face of the drum (every other face in
    // the detail model), 0.06 m off it
    const nwin = 16, step = SEG / nwin
    for (let i = 0; i < nwin; i++) {
      const j = i * step
      const v0: XY = [cx + d.r * Math.cos((j / SEG) * TAU), cy + d.r * Math.sin((j / SEG) * TAU)]
      const v1: XY = [cx + d.r * Math.cos(((j + 1) / SEG) * TAU), cy + d.r * Math.sin(((j + 1) / SEG) * TAU)]
      const f = face(v0, v1) // counter-clockwise ring: outward on the right of v0 -> v1
      const pw = 0.18 * d.r, u0 = (f.L - pw) / 2, u1 = u0 + pw
      const zw = d.drum1 - 2.1
      flat(win, f, detail ? [[u0, zw], [u1, zw], ...roundArc((u0 + u1) / 2, pw / 2, zw + 1.3, 4).reverse().slice(1, -1), [u0, zw + 1.3]] : [[u0, zw], [u1, zw], [u1, zw + 1.6], [u0, zw + 1.6]], 0.06)
    }
    // the lead dome: a stilted helmet, nearly vertical at first
    const H = d.top - d.drum1, R = d.r + 0.25
    const prof: [number, number][] = []
    const rows = detail ? 14 : 6
    for (let i = 0; i <= rows; i++) {
      const t = i / rows, a = t * Math.PI / 2
      const r = R * Math.cos(a) ** 0.9 * (1 + 0.04 * Math.sin(a * 2))
      prof.push([i === rows ? 0 : r, d.drum1 + H * Math.sin(a) ** 0.8])
    }
    prof.unshift([d.r + 0.15, d.drum1 - 0.05]) // the eave's foot 0.15 m off the drum's rim (it sat 0.25 m off, floating)
    lathe(lead, prof, SEG, d.c)
    if (detail) {
      // the lead seams: 24 shallow ribs
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * TAU
        const path: V3[] = prof.slice(1, -2).map(([r, z]) => [cx + (r + 0.06) * Math.cos(a), cy + (r + 0.06) * Math.sin(a), z])
        for (let k = 0; k < path.length - 1; k++) {
          const p0 = path[k], p1 = path[k + 1]
          const tx = -Math.sin(a) * 0.07, ty = Math.cos(a) * 0.07
          lead.quad([p0[0] - tx, p0[1] - ty, p0[2]], [p0[0] + tx, p0[1] + ty, p0[2]], [p1[0] + tx, p1[1] + ty, p1[2]], [p1[0] - tx, p1[1] - ty, p1[2]])
        }
      }
    }
    // the lantern: an open ring of colonnettes, the ribbed onion, the gilt finial
    const z0 = d.top - 0.3, lr = d.lr
    if (detail) lathe(lead, [[lr + 0.15, z0], [lr + 0.15, z0 + 0.35], [0, z0 + 0.35]], 12, d.c, { hard: true })
    if (detail) {
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU
        column(lead, [cx + lr * 0.85 * Math.cos(a), cy + lr * 0.85 * Math.sin(a)], z0 + 0.35, z0 + 1.9, 0.12, 5)
      }
      lathe(win, [[lr * 0.55, z0 + 0.35], [lr * 0.55, z0 + 1.9]], 8, d.c, { hard: true })
    } else {
      // low: the lantern as a dark drum between lead posts
      // its foot dropped onto the dome's surface
      const rr = lr * 0.95 // (wider than before, 0.8, so the onion rests on it)
      let zf = d.top
      for (let k = 1; k < prof.length; k++) {
        const [ra, za] = prof[k - 1], [rb, zb] = prof[k]
        if ((ra - rr) * (rb - rr) <= 0 && ra !== rb) zf = za + ((rr - ra) / (rb - ra)) * (zb - za)
      }
      lathe(win, [[rr, zf - 0.05], [rr, z0 + 1.9]], 6, d.c, { hard: true })
      for (let i = 0; i < 0; i++) {
        const a = (i / 3) * TAU + 0.5
        box(lead, cx + lr * 0.8 * Math.cos(a) - 0.17, cx + lr * 0.8 * Math.cos(a) + 0.17, cy + lr * 0.8 * Math.sin(a) - 0.17, cy + lr * 0.8 * Math.sin(a) + 0.17, z0 + 0.35, z0 + 1.9)
      }
    }
    const oz = z0 + 1.9
    const onion: [number, number][] = [[lr + 0.1, oz], [lr * 1.25, oz + 0.7], [lr * 1.15, oz + 1.5], [lr * 0.6, oz + 2.3], [0.18, oz + 2.8], [0, oz + 2.95]]
    lathe(lead, onion, detail ? 16 : 8, d.c, { crease: 70 })
    // gilt finial: a stem, a ball, and the cross of balls (detail)
    const fz = oz + 2.9, ft = d.top + (d === DOMES[1] ? 6.0 : 6.0)
    lathe(gold, [[0.12, fz], [0.12, ft - 1.0], [0.3, ft - 0.8], [0.3, ft - 0.5], [0, ft - 0.3]], detail ? 6 : 4, d.c)
    box(gold, cx - 0.07, cx + 0.07, cy - 0.07, cy + 0.07, ft - 0.5, ft + 0.6)
    if (detail) {
      box(gold, cx - 0.6, cx + 0.6, cy - 0.07, cy + 0.07, ft - 0.05, ft + 0.12)
      box(gold, cx - 0.07, cx + 0.07, cy - 0.6, cy + 0.6, ft - 0.05, ft + 0.12)
      for (const [ox, oy] of [[0.6, 0], [-0.6, 0], [0, 0.6], [0, -0.6]]) lathe(gold, [[0, ft - 0.1], [0.14, ft + 0.03], [0, ft + 0.17]], 5, [cx + ox, cy + oy])
    }
  }

  if (detail) {
    // the four bronze horses on the terrace, in front of the great window
    for (const dy of [-3.4, -1.15, 1.15, 3.4]) {
      const cx = FRONT + 1.6, cy = Y0 + dy
      box(gold, cx - 0.9, cx + 0.9, cy - 0.3, cy + 0.3, TERRACE + 1.2, TERRACE + 2.0) // body
      for (const [ox, oy] of [[-0.7, -0.2], [-0.7, 0.2], [0.7, -0.2], [0.7, 0.2]]) box(gold, cx + ox - 0.08, cx + ox + 0.08, cy + oy - 0.08, cy + oy + 0.08, TERRACE + 0.3, TERRACE + 1.25)
      box(gold, cx - 1.3, cx - 0.75, cy - 0.15, cy + 0.15, TERRACE + 1.8, TERRACE + 2.6) // neck and head
      box(marble, cx - 0.5, cx + 0.5, cy - 0.35, cy + 0.35, TERRACE, TERRACE + 0.3)
    }
  }

  // floodlight: the west front and the domes are lit at night
  const lit = (p: V3, n: V3) => (n[2] > 0.8 ? 0.3 : p[0] < -30 ? 1 : p[2] > 27 ? 0.75 : 0.45)
  return [
    { part: marble, material: { ...finish('san-marco-marble', 0xeee4d6), floodlight: lit } },
    { part: lead, material: detail ? { ...finish('san-marco-lead', 0xb7b6af), floodlight: (p: V3, n: V3) => (p[2] > 30 && n[2] < 0.9 ? 0.6 : 0.2) } : finish('san-marco-lead', 0xb7b6af) },
    { part: brick, material: finish('san-marco-brick', 0xcf9b79) },
    { part: gold, material: detail ? { ...finish('san-marco-gold', 0xdab35e, 0.5), floodlight: () => 0.9 } : finish('san-marco-gold', 0xdab35e, 0.5) },
    { part: win, material: PALETTE.window },
    { part: poly, material: finish('san-marco-polychrome', 0xb9a09a) },
  ]
}

if (import.meta.main) {
  const extras = { bearing: 344.3, elevation: 0, height: 51 }
  await writeModel('venice-st-marks-basilica.glb', "St Mark's Basilica", build(false), 6500, 250_000, extras)
  await writeModel('venice-st-marks-basilica.detail.glb', "St Mark's Basilica", build(true), 40_000, 1536 * 1024, extras)
}
