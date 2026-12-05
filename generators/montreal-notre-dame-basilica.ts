/**
 * Notre-Dame Basilica of Montreal (James O'Donnell, 1824–1829; towers 1841
 * and 1843; interior Victor Bourgeau 1872–1879) — original procedural
 * geometry, CC0-1.0. bun generators/montreal-notre-dame-basilica.ts
 *
 * Writes two levels of detail in one frame:
 *  - models/montreal-notre-dame-basilica.glb, the low model;
 *  - models/montreal-notre-dame-basilica.detail.glb (detailZoom 16): the
 *    same massing with window tracery (mullions, transoms, oculi and
 *    sub-lancets in the heads), hood moulds round every opening,
 *    crenellated side parapets with mid-bay pinnacles, set-off buttresses
 *    along the nave, crockets on the side gables, crocketed tower
 *    pinnacles, rounder statues and blind tracery on the front.
 *
 * Every window, the three portal arches and the three statue niches are
 * real openings: the walls are thin layers round a core set back by the
 * opening's depth (portals 2.4 m, niches 1.2 m, tower lancets 1.0 m, nave
 * windows 0.8 m), with jambs, sills and pointed soffits, dark backs to the
 * portals and niches. The towers' front corners carry three-stage
 * buttresses stepping back at the string courses (1.9, 1.3, 0.8 m).
 *
 * This file also holds the small kit shared by the Montreal historic group
 * (montreal-saint-josephs-oratory, montreal-mary-queen-of-the-world,
 * montreal-city-hall, montreal-bonsecours-market): merge it first.
 *
 * Map frame: bearing 116.5, the nave's long axis (min-area rectangle of the
 * OSM outline): +y runs from the west front on Place d'Armes back toward rue
 * Saint-Paul, so the front is the model's -y face (it faces compass 296.5),
 * +x is compass 206.5; the -x side faces rue Saint-Sulpice.
 * Anchor -73.555992, 45.504435: area centroid of OSM way/4320792.
 *
 * Identity: the twin square Gothic Revival towers with octagonal corner
 * shafts ending in pinnacles and crenellated tops; between them the
 * three-arched portico, the three statue niches and the crenellated
 * screen with its cross; long grey limestone sides with buttress shafts,
 * pinnacles and tall pointed windows; a low grey metal roof behind
 * parapets.
 *
 * Plan: OSM way/4320792 (46 x 103 m including the low rear annex), drawn
 * symmetric about x = 0: towers 8.9 m square (x ±11.5..20.4, OSM 9.2 and
 * 8.6), front at y = -53.3, nave walls x ±20.4 to y = 50, the low annex on
 * the rear (y 50..56) and the small side porch on +x at y -16.4..-10.6 as
 * OSM maps them.
 *
 * Heights. The ground falls about 5 m from Place d'Armes to the rear
 * (Mapterhorn, tools/terrain.ts grid, table below); y = 0 is the low rear,
 * the front ground gF = 5.8. Published: towers 69 m (Wikipedia, "60 m" is
 * given for the building, 69 m for the towers in most sources), taken from
 * the front ground to the pinnacle tips. Scaled from Ken Lund's square-on
 * photo of the front with the 69 m towers as the ruler (front ground =
 * 535 px, tips = 15 px): portico arches to gF+17, string courses gF+18.5,
 * +33, +46, +52; the screen's crenellation gF+35.5..38.5, its cross gF+42;
 * tower parapet gF+59.5, merlons to gF+63.5, pinnacles to gF+69. Window
 * sills and heads per stage read from the same photo. Estimated: the side
 * walls (cornice at 32.5 over the rear ground, from Ken Lund's side and
 * rear photos against the tower stages), the roof (hip to 36.8, hidden
 * from the square behind the screen, as photos show), the rear annex
 * (5 m, on the slanted rear line of the outline) and the side porch (10 m).
 *
 * Colours: cool mid-grey limestone from the daylight photos (#9d9e9b,
 * lighter dressed trim #b6b7b3; a first pass in buff was rejected as too
 * pale); the portals' shadow is #4c5157; the roof is light grey
 * standing-seam metal, as in the rear photo (not green copper as the
 * batch note guessed); doors dark oak.
 *
 * Night: the front and towers are floodlit, the sides softly; windows and
 * the portico glow (Diego Delso's night photo shows the portico lit).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Basilique Notre-Dame de Montréal, Vieux-Montreal, Montreal, Quebec
 *    (29773604820 and others), Ken Lund, CC BY-SA 2.0: front square on,
 *    the side on rue Saint-Sulpice, the rear end
 *    https://commons.wikimedia.org/wiki/File:Basilique_Notre-Dame_de_Montr%C3%A9al,_Vieux-Montreal,_Montreal,_Quebec_(29954826332).jpg
 *  - Notre-Dame Basilica (Montreal) P7180653.jpg, Intermedichbo-Milorad
 *    Dimić, CC BY-SA 4.0 (front, close)
 *  - Basílica de Notre-Dame, Montreal, Canadá, 2017-08-11, DD 20-22 HDR.jpg,
 *    Diego Delso, CC BY-SA 4.0 (front at night)
 * Facts: Wikipedia (Notre-Dame Basilica (Montreal)). OSM © OpenStreetMap
 * contributors. Terrain: Mapterhorn. No look-only sources.
 *
 * Doubts: no aerial photo found, so the roof's plan (a hip with a flat
 * top) is read from one rear street photo; the side windows' sizes and bay
 * count (8) are estimated; the rear annex is a plain block; the -x side is
 * drawn like the +x side, unphotographed.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cbox, grow, hip, panel, prism, qf, rect, tf, type Rect, type Side } from './dc-white-house'
import { lancet, roundArch } from './dc-national-cathedral'
import { ngon, ngonPrism, roundWin, spire } from './dc-smithsonian-castle'
import { lathe } from './chi-aon-center'

export { block, cbox, grow, hip, panel, qf, rect, tf, lancet, roundArch, ngon, ngonPrism, roundWin, spire, lathe }
export type { Rect, Side }

// ===========================================================================
// Kit for the Montreal historic group.

/**
 * Ground from a tools/terrain.ts grid table (rows z = -half..half south +,
 * columns x = -half..half), bilinear, as metres over `base`. Model frame:
 * the table's z is -y.
 */
export function ground(rows: number[][], half: number, step: number, base = 0) {
  return (x: number, y: number) => {
    const fx = Math.max(0, Math.min(rows[0].length - 1.001, (x + half) / step))
    const fz = Math.max(0, Math.min(rows.length - 1.001, (-y + half) / step))
    const i = Math.floor(fz), j = Math.floor(fx), u = fx - j, v = fz - i
    const r = rows[i][j] * (1 - u) * (1 - v) + rows[i][j + 1] * u * (1 - v) + rows[i + 1][j] * (1 - u) * v + rows[i + 1][j + 1] * u * v
    return r - base
  }
}

/** Merlons along one wall top: blocks of width w every 2w, h tall. */
export function merlons(p: Part, side: Side, at: number, a0: number, a1: number, z: number, h: number, w: number, t = 0.5) {
  const n = Math.max(1, Math.round((a1 - a0) / (2 * w)))
  const step = (a1 - a0) / n
  for (let k = 0; k < n; k++) {
    const c = a0 + (k + 0.5) * step
    const ns = side === 'n' || side === 's'
    const sgn = side === 'n' || side === 'e' ? 1 : -1
    const o = at, i = at - sgn * t
    const r = ns ? rect(c - w / 2, c + w / 2, Math.min(o, i), Math.max(o, i)) : rect(Math.min(o, i), Math.max(o, i), c - w / 2, c + w / 2)
    cbox(p, r, z, z + h, { top: true })
  }
}

/** Vertical tracery bars inside a window a0..a1, z0..z1 (stopped under the head). */
export function tracery(p: Part, side: Side, at: number, a0: number, a1: number, z0: number, z1: number, lights: number, bar = 0.18, transoms: number[] = []) {
  const w = a1 - a0
  for (let k = 1; k < lights; k++) {
    const c = a0 + (w * k) / lights
    panel(p, side, at, c - bar / 2, c + bar / 2, z0, z1, 0.09)
  }
  for (const z of transoms) panel(p, side, at, a0 + 0.05, a1 - 0.05, z - bar / 2, z + bar / 2, 0.09)
}

/** An opening cut into a wall layer: centre, width, sill, head, head shape. */
export type Hole = { c: number; w: number; zb: number; zt: number; head?: 'pointed' | 'round' }

/**
 * A wall layer D deep on the plane `at` (facing `side`), from a0..a1 and
 * z0..z1, with real openings: the face goes round each hole, the jambs,
 * sill and arched soffit run D back into the wall, and the back of each
 * opening is a dark panel (`back`). The core behind must start D behind the
 * plane. Holes must not overlap along the wall unless they share the same
 * column (same c and w).
 */
export function archWall(face: Part, inner: Part, back: Part | null, side: Side, at: number, a0: number, a1: number, z0: number, z1: number, holes: Hole[], D: number, seg = 4, hood: Part | null = null, hw = 0.35) {
  const ns = side === 'n' || side === 's'
  const sgn = side === 'n' || side === 'e' ? 1 : -1
  const N: V3 = ns ? [0, sgn, 0] : [sgn, 0, 0]
  const U: V3 = ns ? [1, 0, 0] : [0, 1, 0]
  const P = (a: number, z: number, d = 0): V3 => (ns ? [a, at - sgn * d, z] : [at - sgn * d, a, z])
  const rectF = (p: Part, b0: number, b1: number, c0: number, c1: number) => { if (b1 - b0 > 1e-4 && c1 - c0 > 1e-4) qf(p, P(b0, c0), P(b1, c0), P(b1, c1), P(b0, c1), N) }
  // columns of holes
  const cols = new Map<string, Hole[]>()
  for (const h of holes) { const k = `${h.c.toFixed(3)}:${h.w.toFixed(3)}`; cols.set(k, [...(cols.get(k) ?? []), h]) }
  const spans = [...cols.values()].map((hs) => ({ l: hs[0].c - hs[0].w / 2, r: hs[0].c + hs[0].w / 2, hs: hs.sort((p, q) => p.zb - q.zb) })).sort((p, q) => p.l - q.l)
  let cur = a0
  for (const s of spans) {
    rectF(face, cur, s.l, z0, z1)
    let zc = z0
    for (const h of s.hs) {
      const l = s.l, r = s.r, w = r - l, c = (l + r) / 2
      rectF(face, l, r, zc, h.zb)
      const round = h.head === 'round'
      const hh = round ? w / 2 : (w * Math.sqrt(3)) / 2
      const zs = Math.max(h.zb, h.zt - hh)
      // the head curve, left half from (l, zs) up to the apex
      const left: [number, number][] = [], right: [number, number][] = []
      for (let k = 0; k <= seg; k++) {
        const t = round ? (Math.PI / 2) * (k / seg) : (Math.PI / 3) * (k / seg)
        const x = round ? c - (w / 2) * Math.cos(t) : l + w - w * Math.cos(t)
        const z = zs + (round ? (w / 2) * Math.sin(t) : w * Math.sin(t))
        left.push([x, z]); right.push([2 * c - x, z])
      }
      const apex = left[seg][1]
      // the face round the head
      for (let k = 0; k < seg; k++) {
        const [xa, za] = left[k], [xb, zb2] = left[k + 1]
        qf(face, P(l, za), P(xa, za), P(xb, zb2), P(l, zb2), N)
        const [ya, wa] = right[k], [yb, wb] = right[k + 1]
        qf(face, P(r, wa), P(ya, wa), P(yb, wb), P(r, wb), N)
      }
      // jambs, sill, soffit
      if (zs > h.zb) {
        qf(inner, P(l, h.zb), P(l, zs), P(l, zs, D), P(l, h.zb, D), U)
        qf(inner, P(r, h.zb), P(r, zs), P(r, zs, D), P(r, h.zb, D), [-U[0], -U[1], 0])
      }
      qf(inner, P(l, h.zb), P(r, h.zb), P(r, h.zb, D), P(l, h.zb, D), [0, 0, 1])
      for (const [half, flip] of [[left, 1], [right, -1]] as const) for (let k = 0; k < seg; k++) {
        const [xa, za] = half[k], [xb, zb2] = half[k + 1]
        const da = xb - xa, dz = zb2 - za
        const na = flip > 0 ? dz : -dz, nz = flip > 0 ? -da : da
        qf(inner, P(xa, za), P(xb, zb2), P(xb, zb2, D), P(xa, za, D), [U[0] * na, U[1] * na, nz])
      }
      if (hood) {
        // a hood mould round the head, standing 0.15 proud of the face
        const ring = [...left, ...[...right].reverse()]
        const out = (k: number): [number, number] => {
          const [x, z] = ring[k]
          const ca = x < c - 1e-6 ? (round ? c : l + w) : x > c + 1e-6 ? (round ? c : l) : c
          if (Math.abs(x - c) < 1e-6) return [x, z + hw]
          const da = x - ca, dz = z - zs, L = Math.hypot(da, dz) || 1
          return [x + (da / L) * hw, z + (dz / L) * hw]
        }
        for (let k = 0; k < ring.length - 1; k++) {
          const A = ring[k], B = ring[k + 1], Ao = out(k), Bo = out(k + 1)
          if (Math.hypot(A[0] - B[0], A[1] - B[1]) < 1e-6) continue
          qf(hood, P(A[0], A[1], -0.15), P(B[0], B[1], -0.15), P(Bo[0], Bo[1], -0.15), P(Ao[0], Ao[1], -0.15), N)
          const da = Bo[0] - Ao[0], dz = Bo[1] - Ao[1]
          qf(hood, P(Ao[0], Ao[1], 0), P(Bo[0], Bo[1], 0), P(Bo[0], Bo[1], -0.15), P(Ao[0], Ao[1], -0.15), [U[0] * -dz, U[1] * -dz, da])
        }
      }
      if (back) {
        const pts: [number, number][] = [[l, h.zb], [r, h.zb], ...[...right].map((q) => q), ...[...left].reverse()]
        for (let k = 1; k < pts.length - 1; k++) tf(back, P(pts[0][0], pts[0][1], D), P(pts[k][0], pts[k][1], D), P(pts[k + 1][0], pts[k + 1][1], D), N)
      }
      zc = apex
    }
    rectF(face, s.l, s.r, zc, z1)
    cur = s.r
  }
  rectF(face, cur, a1, z0, z1)
}

// Flat details on a wall flicker on the map when two of them are stacked a
// few centimetres apart (a trim disc under a window disc, tracery bars on
// the glass): the depth buffer can't tell them apart at map distance. So
// nothing here is stacked: rings are drawn as rings round their windows,
// and anything in front of glass is a solid piece standing well clear.

const SIDE_N: Record<Side, V3> = { n: [0, 1, 0], s: [0, -1, 0], e: [1, 0, 0], w: [-1, 0, 0] }
const onWall = (side: Side, at: number) => {
  const ns = side === 'n' || side === 's', n = SIDE_N[side], sgn = ns ? n[1] : n[0]
  return { n, ns, sgn, P: (a: number, z: number, d: number): V3 => (ns ? [a, at + sgn * d, z] : [at + sgn * d, a, z]) }
}

/** A flat ring r0..r1 (an annulus) set d off a wall: a stone surround round a round window, never under it. */
export function ringFace(p: Part, side: Side, at: number, a: number, z: number, r0: number, r1: number, seg: number, d = 0.05) {
  const { n, P } = onWall(side, at)
  for (let k = 0; k < seg; k++) {
    const t0 = (2 * Math.PI * k) / seg, t1 = (2 * Math.PI * (k + 1)) / seg
    const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1)
    qf(p, P(a + r0 * c0, z + r0 * s0, d), P(a + r1 * c0, z + r1 * s0, d), P(a + r1 * c1, z + r1 * s1, d), P(a + r0 * c1, z + r0 * s1, d), n)
  }
}

/** A solid stone ring r0..r1 standing d out from glass: tracery round an oculus. */
export function ringSolid(p: Part, side: Side, at: number, a: number, z: number, r0: number, r1: number, seg: number, d: number) {
  const { n, P } = onWall(side, at)
  ringFace(p, side, at, a, z, r0, r1, seg, d)
  for (let k = 0; k < seg; k++) {
    const t0 = (2 * Math.PI * k) / seg, t1 = (2 * Math.PI * (k + 1)) / seg, tm = (t0 + t1) / 2
    for (const [r, s] of [[r1, 1], [r0, -1]] as const) {
      const A = P(a + r * Math.cos(t0), z + r * Math.sin(t0), 0), B = P(a + r * Math.cos(t1), z + r * Math.sin(t1), 0)
      const C = P(a + r * Math.cos(t1), z + r * Math.sin(t1), d), D = P(a + r * Math.cos(t0), z + r * Math.sin(t0), d)
      const radial: V3 = onWall(side, at).ns ? [Math.cos(tm) * s, 0, Math.sin(tm) * s] : [0, Math.cos(tm) * s, Math.sin(tm) * s]
      void n; qf(p, A, B, C, D, radial)
    }
  }
}

/** Solid tracery bars d deep on the glass of a window a0..a1, z0..z1. */
export function traceryBars(p: Part, side: Side, at: number, a0: number, a1: number, z0: number, z1: number, lights: number, bar = 0.2, transoms: number[] = [], d = 0.25) {
  const w = a1 - a0
  for (let k = 1; k < lights; k++) { const c = a0 + (w * k) / lights; block(p, side, at, c - bar / 2, c + bar / 2, z0, z1, d) }
  for (const z of transoms) block(p, side, at, a0 + 0.05, a1 - 0.05, z - bar / 2, z + bar / 2, d)
}

/** The outline of a pointed lancet a0..a1, z0..z1 as (along, up) points, sill first, round the head. */
function lancetOutline(a0: number, a1: number, z0: number, z1: number, seg: number): [number, number][] {
  const w = a1 - a0, h = (w * Math.sqrt(3)) / 2, spring = Math.max(z0, z1 - h)
  const pts: [number, number][] = [[a0, z0], [a1, z0], [a1, spring]]
  for (let k = 1; k <= seg; k++) { const t = (Math.PI / 3) * (k / seg); pts.push([a0 + w * Math.cos(t), spring + w * Math.sin(t)]) }
  for (let k = seg - 1; k >= 0; k--) { const t = (Math.PI / 3) * (k / seg); pts.push([a1 - w * Math.cos(t), spring + w * Math.sin(t)]) }
  return pts
}

/** A solid pointed door: its face d out from the plane, with its edges back to it, so it never lies on the panel behind. */
export function lancetSolid(p: Part, side: Side, at: number, a0: number, a1: number, z0: number, z1: number, d: number, seg: number) {
  outlineSolid(p, side, at, lancetOutline(a0, a1, z0, z1, seg), d)
}
/** The outline of a round-headed arch a0..a1, z0..z1 as (along, up) points, sill first. */
function roundOutline(a0: number, a1: number, z0: number, z1: number, seg: number): [number, number][] {
  const r = (a1 - a0) / 2, spring = Math.max(z0, z1 - r), am = (a0 + a1) / 2
  const pts: [number, number][] = [[a0, z0], [a1, z0]]
  for (let k = 0; k <= seg; k++) { const t = (Math.PI * k) / seg; pts.push([am + r * Math.cos(t), spring + r * Math.sin(t)]) }
  return pts
}
/** A solid round-headed slab (a window surround or a door) d out from the plane. */
export function archSolid(p: Part, side: Side, at: number, a0: number, a1: number, z0: number, z1: number, d: number, seg: number) {
  outlineSolid(p, side, at, roundOutline(a0, a1, z0, z1, seg), d)
}
function outlineSolid(p: Part, side: Side, at: number, pts: [number, number][], d: number) {
  const { n, ns, P } = onWall(side, at)
  const cx = pts.reduce((s, q) => s + q[0], 0) / pts.length, cz = pts.reduce((s, q) => s + q[1], 0) / pts.length
  for (let k = 1; k < pts.length - 1; k++) tf(p, P(pts[0][0], pts[0][1], d), P(pts[k][0], pts[k][1], d), P(pts[k + 1][0], pts[k + 1][1], d), n)
  for (let k = 0; k < pts.length; k++) {
    const A = pts[k], B = pts[(k + 1) % pts.length], ma = (A[0] + B[0]) / 2 - cx, mz = (A[1] + B[1]) / 2 - cz
    qf(p, P(A[0], A[1], 0), P(B[0], B[1], 0), P(B[0], B[1], d), P(A[0], A[1], d), ns ? [ma, 0, mz] : [0, ma, mz])
  }
}

/** A floodlight mask: walls lit, upward faces barely. */
export const flood = (k = 1) => (_p: V3, n: V3) => (n[2] > 0.6 ? 0.12 : k)

export type Mat = { part: Part; material: MaterialSpec }

/** Budgets and the write, for a low model and optionally its detail model. */
export async function writeLod(file: string, name: string, parts: Mat[], extras: Record<string, unknown>, detail = false) {
  const used = parts.filter(({ part }) => part.triangles)
  const triangles = used.reduce((s, { part }) => s + part.triangles, 0)
  const maxTris = detail ? 40000 : 6500, maxBytes = detail ? 1536 * 1024 : 250 * 1024
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb(name, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes, ${triangles} triangles`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

// ===========================================================================
// Notre-Dame Basilica

const ID = 'montreal-notre-dame-basilica'

/** Mapterhorn, tools/terrain.ts grid -73.555992 45.504435 70 10 --bearing 116.5 (rows z = -70..70, south +). */
const TERRAIN = [
  [0.6, 0.6, 0.6, 0.3, 0.4, 0.3, 0.2, 0.1, 0.0, 0.0, 1.1, 1.1, 0.9, 0.7, 0.8],
  [0.8, 0.8, 0.8, 0.7, 0.8, 0.9, 0.7, 0.4, 0.3, 0.7, 1.0, 1.1, 0.9, 0.7, 0.8],
  [0.8, 0.9, 1.0, 0.9, 1.2, 1.6, 1.7, 1.4, 1.1, 1.3, 1.1, 1.1, 0.9, 0.8, 0.8],
  [1.3, 1.3, 1.3, 1.2, 1.4, 1.9, 1.8, 1.7, 1.6, 1.4, 1.2, 1.0, 0.9, 0.9, 1.0],
  [1.6, 1.7, 1.6, 1.5, 1.6, 2.1, 2.0, 1.9, 1.8, 1.6, 1.3, 1.0, 0.9, 1.0, 1.1],
  [1.8, 2.0, 2.0, 1.8, 1.8, 2.0, 2.0, 2.0, 1.9, 1.8, 1.3, 1.2, 1.1, 1.2, 1.2],
  [1.8, 1.9, 1.9, 2.0, 2.1, 2.2, 2.2, 2.1, 2.1, 1.9, 1.4, 1.3, 1.1, 1.2, 1.3],
  [1.8, 2.0, 2.1, 2.3, 2.4, 2.6, 2.5, 2.4, 2.4, 2.2, 1.6, 1.5, 1.2, 1.3, 1.3],
  [2.2, 2.3, 2.6, 2.7, 2.8, 3.0, 2.9, 2.8, 2.7, 2.4, 1.8, 1.6, 1.4, 1.5, 1.4],
  [2.4, 2.6, 2.9, 3.2, 3.2, 3.4, 3.3, 3.2, 3.1, 2.9, 2.1, 1.5, 1.6, 1.7, 1.6],
  [2.8, 2.9, 3.3, 3.7, 3.7, 3.8, 3.6, 3.4, 3.2, 2.9, 2.6, 2.0, 1.8, 1.9, 1.9],
  [3.9, 3.9, 4.0, 4.1, 4.1, 4.5, 4.6, 4.5, 4.3, 3.8, 3.2, 3.0, 3.0, 2.8, 2.7],
  [4.9, 4.8, 4.9, 4.9, 4.5, 5.5, 6.2, 5.7, 5.9, 5.3, 4.4, 5.1, 5.2, 4.8, 4.6],
  [5.9, 5.7, 5.7, 5.4, 5.0, 5.9, 6.2, 6.2, 6.3, 6.0, 5.3, 5.2, 5.0, 4.7, 4.4],
  [5.8, 5.7, 5.6, 5.4, 5.3, 5.2, 5.2, 5.2, 5.2, 5.2, 5.1, 5.0, 4.7, 4.5, 4.2],
]
// The lowest ground under the footprint is about 0.6 m over the table's zero.
const G = ground(TERRAIN, 70, 10, 0.6)

type M = { stone: Part; trim: Part; roof: Part; win: Part; door: Part; shadow: Part }

const XO = 20.4 // the nave's half width
/** How far a core stands behind the back panels of the openings cut in front of it. */
const GAP = 0.15
const YF = -53.3, YT = -41.3, YC = -52.6 // tower fronts, tower backs, the front between them
const YR = 50 // the rear wall
const TI = 11.5 // the towers' inner edge
const EAVE = 32.5, RIDGE = 36.8
const gF = Math.round(G(0, -56) * 10) / 10 // the front ground over y = 0

/** A buttress block standing d proud of a wall, with a sloped set-off on top. */
function setoff(p: Part, side: Side, at: number, a0: number, a1: number, z0: number, z1: number, d: number) {
  const ns = side === 'n' || side === 's', sgn = side === 'n' || side === 'e' ? 1 : -1
  const N: V3 = ns ? [0, sgn, 0] : [sgn, 0, 0]
  const P = (a: number, z: number, k: number): V3 => (ns ? [a, at + sgn * k, z] : [at + sgn * k, a, z])
  const U: V3 = ns ? [1, 0, 0] : [0, 1, 0]
  const zt = z1 + d * 0.9
  qf(p, P(a0, z0, d), P(a1, z0, d), P(a1, z1, d), P(a0, z1, d), N)
  qf(p, P(a0, z0, 0), P(a0, z0, d), P(a0, z1, d), P(a0, z1, 0), [-U[0], -U[1], 0])
  qf(p, P(a1, z0, 0), P(a1, z0, d), P(a1, z1, d), P(a1, z1, 0), U)
  tf(p, P(a0, z1, 0), P(a0, z1, d), P(a0, zt, 0), [-U[0], -U[1], 0])
  tf(p, P(a1, z1, 0), P(a1, z1, d), P(a1, zt, 0), U)
  qf(p, P(a0, z1, d), P(a1, z1, d), P(a1, zt, 0), P(a0, zt, 0), [N[0], N[1], 1])
}

function build(detail: boolean): M {
  const m: M = { stone: new Part(), trim: new Part(), roof: new Part(), win: new Part(), door: new Part(), shadow: new Part() }
  const seg = detail ? 8 : 3
  const hood = detail ? m.trim : null
  const D = 0.8 // the depth of the windows in the nave walls

  // ---- The nave: a core inset D, wall layers with real window openings,
  // cornice, parapet and the low hipped roof with its flat top.
  const NAVE = rect(-XO, XO, YT, YR)
  // the core stands 0.15 behind the openings' back panels (GAP), never on them
  cbox(m.stone, rect(-XO + D + GAP, XO - D - GAP, YT, YR - D - GAP), 0, EAVE, { top: false })
  cbox(m.trim, grow(NAVE, 0.35), EAVE - 0.6, EAVE, { top: false, bottom: true })
  cbox(m.stone, grow(NAVE, 0.15), EAVE, EAVE + 1.2, { top: m.trim })
  hip(m.roof, grow(NAVE, -0.6), EAVE + 1.2, RIDGE, 7.5, m.roof, 7.5)
  if (detail) {
    // side merlons, stopping short of the gabled bay (whose face is in the same plane)
    const gb = YT + 1.5 * ((YR - YT) / 8)
    for (const s of ['e', 'w'] as const) for (const [a0, a1] of [[YT + 1, gb - 4.8], [gb + 4.8, YR - 1]]) merlons(m.stone, s, s === 'e' ? XO + 0.15 : -XO - 0.15, a0, a1, EAVE + 1.2, 0.9, 1.0)
    merlons(m.stone, 'n', YR + 0.15, -XO + 1, XO - 1, EAVE + 1.2, 0.9, 1.0)
  }

  // Bays along the sides: buttress shafts with pinnacles; tall pointed
  // windows cut into the wall, small lancets under them.
  const NB = 8, bay = (YR - YT) / NB
  const GB = YT + 1.5 * bay // the gabled bay next to the towers
  for (const s of [-1, 1] as const) {
    const side: Side = s > 0 ? 'e' : 'w', at = s * XO
    const holes: Hole[] = []
    for (let k = 0; k < NB; k++) {
      const c = YT + (k + 0.5) * bay
      if (s > 0 && c > -18 && c < -9) continue // the side porch's bay
      holes.push({ c, w: 6.0, zb: 14.2, zt: 29.8 })
    }
    // two bands: the small lancets low down, the great windows over the sill course; both real openings
    const lows: Hole[] = holes.map((h) => { const g = G(at, h.c), zt = Math.min(Math.max(g + 8, 11.5), 13.0); return { c: h.c, w: 2.4, zb: Math.min(g + 2.6, zt - 4), zt } })
    archWall(m.stone, m.stone, m.win, side, at, YT, YR, 0, 13.5, detail ? lows : [], D, seg, hood) // the small lancets only up close
    archWall(m.stone, m.stone, m.win, side, at, YT, YR, 13.5, EAVE - 0.6, holes, D, seg, hood)
    for (let k = 0; k < NB; k++) {
      const c = YT + (k + 0.5) * bay
      if (s > 0 && c > -18 && c < -9) continue
      block(m.trim, side, at, c - 3.3, c + 3.3, 13.5, 14.2, 0.14) // the sill course
      if (detail) {
        // stone tracery standing clear of the glass: three lights, a transom, the oculus ring
        const back = at - s * D
        traceryBars(m.trim, side, back, c - 3.0, c + 3.0, 14.2, 29.8 - 5.2, 3, 0.2, [21.0])
        ringSolid(m.trim, side, back, c, 27.0, 0.75, 1.1, 12, 0.25)
      }
    }
    // buttress shafts on the bay lines, each with its pinnacle
    for (let k = 1; k < NB; k++) { // the corner shaft is the rear's
      const y = YT + k * bay
      const n = detail ? 8 : 6
      const gable = k === 1 || k === 2 // the gabled bay's flanking pinnacles, taller
      if (detail) setoff(m.stone, side, at, y - 1.0, y + 1.0, 0, 9.0, 1.3)
      ngonPrism(m.stone, s * (XO + 0.6), y, 1.0, n, 0, gable ? EAVE + 7 : EAVE + 1.6, { top: false })
      if (!gable) {
        ngonPrism(m.trim, s * (XO + 0.6), y, 1.2, n, EAVE + 1.2, EAVE + 1.9, { top: false, bottom: true })
        spire(m.trim, ngon(s * (XO + 0.6), y, 1.0, n, EAVE + 1.9), [s * (XO + 0.6), y, EAVE + 6.5])
      } else spire(m.trim, ngon(s * (XO + 0.6), y, 1.0, n, EAVE + 7), [s * (XO + 0.6), y, EAVE + 12])
      if (detail) {
        for (const z of [14.0, 22.0]) ngonPrism(m.trim, s * (XO + 0.6), y, 1.2, n, z - 0.4, z, { top: true, bottom: true })
        // mid-bay pinnacles on the parapet
        const ym = y - bay / 2
        if (!(Math.abs(ym - GB) < 1)) {
          ngonPrism(m.stone, s * (XO + 0.1), ym, 0.45, 6, EAVE + 1.2, EAVE + 3.0, { top: false })
          spire(m.trim, ngon(s * (XO + 0.1), ym, 0.45, 6, EAVE + 3.0), [s * (XO + 0.1), ym, EAVE + 5.2])
        }
      }
    }
    // The gabled bay next to the towers (Ken Lund's side photo).
    {
      const c = GB, hw = 4.2, z0 = EAVE + 1.2, z1 = EAVE + 9.5
      const xo = s * (XO + 0.15), xi = s * (XO - 2.5)
      tf(m.stone, [xo, c - hw, z0], [xo, c + hw, z0], [xo, c, z1], [s, 0, 0])
      tf(m.stone, [xi, c - hw, z0], [xi, c + hw, z0], [xi, c, z1], [-s, 0, 0])
      qf(m.roof, [xo, c - hw - 0.3, z0 - 0.2], [xi, c - hw - 0.3, z0 - 0.2], [xi, c, z1 + 0.3], [xo, c, z1 + 0.3], [0, -1, 1.2])
      qf(m.roof, [xo, c + hw + 0.3, z0 - 0.2], [xi, c + hw + 0.3, z0 - 0.2], [xi, c, z1 + 0.3], [xo, c, z1 + 0.3], [0, 1, 1.2])
      lancet(m.win, side, xo, c - 1.3, c + 1.3, z0 + 0.6, z0 + 5.6, 0.06, seg)
      if (detail) {
        // crockets as small knobs up the gable's edges, a finial at the top
        for (let k = 1; k < 5; k++) for (const e of [-1, 1]) {
          const t = k / 5
          ngonPrism(m.trim, xo + s * 0.1, c + e * hw * (1 - t), 0.25, 4, z0 + (z1 - z0) * t, z0 + (z1 - z0) * t + 0.5, { top: true })
        }
        ngonPrism(m.trim, xo, c, 0.3, 6, z1, z1 + 1.6, { top: true })
      }
    }
  }

  // The rear end: three great lancets cut into the wall, shafts between.
  archWall(m.stone, m.stone, m.win, 'n', YR, -XO, XO, 0, EAVE - 0.6, [-12.5, 0, 12.5].map((c) => ({ c, w: 6.0, zb: 9.5, zt: 29.5 })), D, seg, hood)
  if (detail) for (const c of [-12.5, 0, 12.5]) {
    traceryBars(m.trim, 'n', YR - D, c - 3.0, c + 3.0, 9.5, 29.5 - 5.2, 4, 0.2, [16, 22.5])
    ringSolid(m.trim, 'n', YR - D, c, 26.6, 0.8, 1.2, 12, 0.25)
  }
  for (const x of [-6.25, 6.25, -XO, XO]) {
    const n = detail ? 8 : 6
    if (detail) setoff(m.stone, 'n', YR, x - 1.0, x + 1.0, 0, 9.0, 1.3)
    ngonPrism(m.stone, x, YR + 0.6, 1.0, n, 0, EAVE + 1.6, { top: false })
    spire(m.trim, ngon(x, YR + 0.6, 1.0, n, EAVE + 1.6), [x, YR + 0.6, EAVE + 6.5])
  }
  {
    // the low rear annex on the slanted rear line of the OSM outline
    prism(m.stone, [[-10.4, YR], [18.6, YR], [18.6, 51.1], [-9.3, 56.2], [-10.4, 53.6]], 0, 5.0, m.roof)
    const P = rect(-2.4, 2.4, 54.4, 56.4) // the gabled door porch
    cbox(m.stone, P, 0, 3.8, { top: false })
    qf(m.roof, [P.x0 - 0.2, P.y0, 3.8], [P.x0 - 0.2, P.y1, 3.8], [0, P.y1, 5.6], [0, P.y0, 5.6], [-1, 0, 1])
    qf(m.roof, [P.x1 + 0.2, P.y0, 3.8], [P.x1 + 0.2, P.y1, 3.8], [0, P.y1, 5.6], [0, P.y0, 5.6], [1, 0, 1])
    tf(m.stone, [P.x0, P.y1, 3.8], [P.x1, P.y1, 3.8], [0, P.y1, 5.6], [0, 1, 0])
    roundArch(m.door, 'n', P.y1, -1.1, 1.1, 0, 3.2, 0.06, seg)
  }

  // The side porch on +x (OSM), a small gabled block.
  {
    const P = rect(XO, 25.3, -16.4, -10.6), z1 = 10, z2 = 13
    cbox(m.stone, P, 0, z1, { top: false })
    qf(m.roof, [P.x0, P.y0 - 0.2, z1], [P.x1 + 0.2, P.y0 - 0.2, z1], [P.x1 + 0.2, -13.5, z2], [P.x0, -13.5, z2], [0, -1, 1])
    qf(m.roof, [P.x0, P.y1 + 0.2, z1], [P.x1 + 0.2, P.y1 + 0.2, z1], [P.x1 + 0.2, -13.5, z2], [P.x0, -13.5, z2], [0, 1, 1])
    tf(m.stone, [P.x1, P.y0, z1], [P.x1, P.y1, z1], [P.x1, -13.5, z2], [1, 0, 0])
    const g = G(25.3, -13.5)
    lancet(m.door, 'e', P.x1, -14.7, -12.3, g, g + 4.2, 0.06, seg)
    lancet(m.win, 'e', P.x1, -14.4, -12.6, g + 5.2, z1 - 0.8, 0.06, seg)
  }

  // ---- The front screen between the towers: three deep portal arches,
  // the three statue niches above, the crenellated top and its cross.
  {
    const DP = 2.4, DN = 1.2 // the portal and niche depths
    const TOPS = gF + 35.5
    cbox(m.stone, rect(-TI, TI, YC + DP + GAP, YT), 0, TOPS, { top: m.roof })
    // close the top between the front wall and the core (else the screen is open from above)
    qf(m.roof, [-TI, YC + 0.6, TOPS], [TI, YC + 0.6, TOPS], [TI, YC + DP + GAP, TOPS], [-TI, YC + DP + GAP, TOPS], [0, 0, 1])
    const cs = [-7.0, 0, 7.0]
    archWall(m.stone, m.stone, m.shadow, 's', YC, -TI, TI, 0, gF + 18.0, cs.map((c) => ({ c, w: 5.4, zb: gF, zt: gF + 17 })), DP, seg, hood, 0.45)
    archWall(m.stone, m.stone, m.shadow, 's', YC, -TI, TI, gF + 18.0, TOPS, cs.map((c) => ({ c, w: 3.8, zb: gF + 20.5, zt: gF + 31 })), DN, seg, hood)
    cbox(m.trim, rect(-TI, TI, YC - 0.35, YC + 0.6), TOPS - 0.5, TOPS + 0.2, { top: true, bottom: true })
    merlons(m.stone, 's', YC, -TI + 0.2, TI - 0.2, TOPS + 0.2, 2.8, 1.25, 0.7)
    // the cross
    cbox(m.trim, rect(-0.2, 0.2, YC + 1.5, YC + 1.9), TOPS + 0.2, gF + 42, { top: true })
    cbox(m.trim, rect(-1.1, 1.1, YC + 1.5, YC + 1.9), gF + 39.6, gF + 40.2, { top: true, bottom: true })
    // string courses
    for (const z of [gF + 18.5, gF + 33]) cbox(m.trim, rect(-TI, TI, YC - 0.4, YC + 0.5), z - 0.55, z, { top: true, bottom: true })
    // the piers between the portals, standing proud
    for (const a of [-10.4, -3.5, 3.5, 10.4]) setoff(m.trim, 's', YC, a - 0.6, a + 0.6, 0, gF + 17.6, 0.7)
    // the doors at the back of the porch, and the statues in the niches
    for (const c of cs) {
      lancetSolid(m.door, 's', YC + DP, c - 1.7, c + 1.7, gF, gF + 6.8, 0.3, seg)
      if (detail) block(m.trim, 's', YC + DP - 0.3, c - 0.09, c + 0.09, gF, gF + 6.0, 0.15)
      const yS = YC + DN - 0.55
      cbox(m.trim, rect(c - 0.8, c + 0.8, yS - 0.5, yS + 0.5), gF + 20.5, gF + 21.6, { top: true })
      if (detail) {
        lathe(m.trim, c, yS, [[0.55, gF + 21.6], [0.5, gF + 23.5], [0.42, gF + 25.2], [0.28, gF + 25.5], [0.3, gF + 25.9], [0.22, gF + 26.3], [0, gF + 26.4]], 8)
      } else {
        ngonPrism(m.trim, c, yS, 0.55, 6, gF + 21.6, gF + 25.4, { top: true, r1: 0.42 })
        ngonPrism(m.trim, c, yS, 0.27, 6, gF + 25.4, gF + 26.2, { top: true })
      }
    }
    if (detail) {
      // blind tracery panels between the niches
      for (const c of [-3.5, 3.5, -10.0, 10.0]) {
        lancet(m.shadow, 's', YC, c - 0.55, c + 0.55, gF + 22.0, gF + 28.6, 0.05, 4) // ends where the cap begins
        lancet(m.trim, 's', YC, c - 0.75, c + 0.75, gF + 28.6, gF + 30.0, 0.03, 4)
      }
    }
  }

  // ---- The two towers: a core inset DT, wall layers with deep lancets,
  // stepped corner buttresses on the front and outer faces, octagonal
  // corner shafts running up into the pinnacles.
  const DT = 1.0
  for (const s of [-1, 1] as const) {
    const T = s < 0 ? rect(-XO, -TI, YF, YT) : rect(TI, XO, YF, YT)
    const cx = (T.x0 + T.x1) / 2, cy = (T.y0 + T.y1) / 2
    const TOP = gF + 59.5
    cbox(m.stone, grow(T, -DT - GAP), 0, TOP, { top: m.roof })
    const W = 3.0
    const low: Hole[] = [{ c: 0, w: W, zb: gF + 6.6, zt: gF + 15.5 }, { c: 0, w: W, zb: gF + 22.0, zt: gF + 31.5 }]
    const high: Hole[] = [{ c: 0, w: W, zb: gF + 35.2, zt: gF + 44.0 }, { c: 0, w: W, zb: gF + 52.8, zt: gF + 59.0 }]
    const outer: Side = s < 0 ? 'w' : 'e'
    const faces: [Side, number, number, number, Hole[]][] = [
      ['s', T.y0, T.x0, T.x1, [...low, ...high].map((h) => ({ ...h, c: cx }))],
      [outer, s < 0 ? T.x0 : T.x1, T.y0, T.y1, [...low, ...high].map((h) => ({ ...h, c: cy }))],
      ['n', T.y1, T.x0, T.x1, high.map((h) => ({ ...h, c: cx }))],
      [s < 0 ? 'e' : 'w', s < 0 ? T.x1 : T.x0, T.y0, T.y1, high.map((h) => ({ ...h, c: cy }))],
    ]
    for (const [side, at, a0, a1, hs] of faces) {
      const c = side === 's' || side === 'n' ? cx : cy
      // every face's lancets are real openings (flat glass on the face flickered)
      archWall(m.stone, m.stone, m.win, side, at, a0, a1, 0, TOP, hs, DT, side === 's' || side === outer ? seg : Math.min(seg, 2), hood)
      // the round window: a stone ring round it, a boss in the middle (detail), side by side, never stacked
      const rs = detail ? 16 : 10
      ringFace(m.trim, side, at, c, gF + 49.0, 1.35, 1.75, rs, 0.05)
      if (detail) {
        ringFace(m.win, side, at, c, gF + 49.0, 0.45, 1.35, rs, 0.05)
        roundWin(m.trim, side, at, c, gF + 49.0, 0.45, 10, 0.05)
        for (const h of hs) {
          const back = side === 's' ? at + DT : side === 'n' ? at - DT : side === 'e' ? at - DT : at + DT
          traceryBars(m.trim, side, back, c - W / 2, c + W / 2, h.zb, h.zt - 2.6, 2, 0.2, h.zt - h.zb > 8 ? [(h.zb + h.zt) / 2 - 0.5] : [])
        }
      } else roundWin(m.win, side, at, c, gF + 49.0, 1.35, rs, 0.05)
    }
    for (const z of [gF + 18.5, gF + 33, gF + 46, gF + 52]) cbox(m.trim, grow(T, 0.35), z - 0.6, z, { top: true, bottom: true })
    cbox(m.trim, grow(T, 0.5), TOP, TOP + 1.0, { top: m.roof, bottom: true })
    for (const side of ['s', 'n', 'e', 'w'] as const) {
      const ns = side === 's' || side === 'n'
      const at = side === 's' ? T.y0 - 0.5 : side === 'n' ? T.y1 + 0.5 : side === 'e' ? T.x1 + 0.5 : T.x0 - 0.5
      const [a0, a1] = ns ? [T.x0 + 1.3, T.x1 - 1.3] : [T.y0 + 1.3, T.y1 - 1.3]
      merlons(m.stone, side, at, a0, a1, TOP + 1.0, 2.6, 0.95, 0.6)
    }
    // stepped buttresses at the front corners, on the front and outer faces
    for (const x of [T.x0, T.x1]) {
      const steps: [number, number, number][] = [[0, gF + 18.0, 1.9], [gF + 18.5, gF + 32.5, 1.3], [gF + 33, gF + 45.5, 0.8]]
      for (const [z0, z1, d] of steps) setoff(m.stone, 's', T.y0, x - 1.1, x + 1.1, z0, z1, d)
    }
    {
      const xo = s < 0 ? T.x0 : T.x1
      const steps: [number, number, number][] = [[0, gF + 18.0, 1.9], [gF + 18.5, gF + 32.5, 1.3], [gF + 33, gF + 45.5, 0.8]]
      for (const y of [T.y0, T.y1]) for (const [z0, z1, d] of steps) setoff(m.stone, outer, xo, y - 1.1, y + 1.1, z0, z1, d)
    }
    // octagonal corner shafts and their pinnacles
    for (const [x, y] of [[T.x0, T.y0], [T.x1, T.y0], [T.x0, T.y1], [T.x1, T.y1]] as [number, number][]) {
      const n = detail ? 8 : 6
      ngonPrism(m.stone, x, y, 1.2, n, 0, gF + 63.0, { top: false })
      for (const z of detail ? [gF + 18.5, gF + 33, gF + 46, gF + 52] : [gF + 18.5, gF + 46]) ngonPrism(m.trim, x, y, 1.45, n, z - 0.6, z, { top: true, bottom: detail })
      ngonPrism(m.trim, x, y, 1.45, n, gF + 62.5, gF + 63.4, { top: false, bottom: true })
      spire(m.trim, ngon(x, y, 1.2, n, gF + 63.4), [x, y, gF + 69])
      if (detail) {
        for (let k = 1; k < 4; k++) {
          const z = gF + 63.4 + k * 1.3, r = 1.2 * (1 - (k * 1.3) / 5.6)
          for (let j = 0; j < 4; j++) {
            const a = (j / 4) * 2 * Math.PI + Math.PI / 8
            ngonPrism(m.trim, x + (r + 0.12) * Math.cos(a), y + (r + 0.12) * Math.sin(a), 0.16, 4, z - 0.2, z + 0.2, { top: true })
          }
        }
        ngonPrism(m.trim, x, y, 0.18, 6, gF + 69, gF + 69.8, { top: true })
      }
    }
  }
  return m
}

const SOFT = (p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : p[1] < -40 ? 1 : 0.45)

const materials = (m: M): Array<{ part: Part; material: MaterialSpec }> => [
  { part: m.stone, material: { ...finish('notre-dame-limestone', 0x9d9e9b), floodlight: SOFT } },
  { part: m.trim, material: { ...finish('notre-dame-trim', 0xb6b7b3), floodlight: SOFT } },
  { part: m.roof, material: finish('notre-dame-roof', 0xa9adb0) },
  { part: m.shadow, material: finish('notre-dame-shadow', 0x4c5157) },
  { part: m.win, material: PALETTE.window },
  { part: m.door, material: { ...PALETTE.entrance, color: 0x7d5f48 } },
]

if (import.meta.main) {
  const extras = { height: gF + 69, anchor: [45.504435, -73.555992], bearing: 116.5 }
  await writeLod(`${ID}.glb`, 'Notre-Dame Basilica', materials(build(false)), extras)
  await writeLod(`${ID}.detail.glb`, 'Notre-Dame Basilica', materials(build(true)), extras, true)
}
