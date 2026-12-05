/**
 * West Block of the Parliament of Canada, Parliament Hill, Ottawa (1859–65 by
 * Thomas Stent and Augustus Laver; the Mackenzie Tower and north wing 1878;
 * renovated 2011–2018, its courtyard roofed in glass for the interim House of
 * Commons chamber) — original procedural geometry, CC0-1.0.
 * bun generators/ott-west-block.ts
 *
 * Writes two levels of detail in the same frame (as tokyo-skytree.ts):
 *  - models/ott-west-block.glb, the low model (≤ 6,500 triangles);
 *  - models/ott-west-block.detail.glb, drawn from zoom 16: every window as
 *    its own light, dormers on the slopes, chimneys, tower lucarnes,
 *    pinnacles and iron cresting.
 *
 * Also the small Gothic Revival kit for the Ottawa Hill group
 * (ott-west-block, ott-east-block, and the château roofs of
 * ott-chateau-laurier and ott-supreme-court): the helpers below are exported
 * and the model is only built when this file is run directly. It sits on the
 * Centre Block's own helpers (dc-white-house.ts, dc-national-cathedral.ts)
 * and uses its stone and copper colours, so the Hill reads as one set.
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground at
 * the anchor. Bearing 329.2, the same as ott-parliament-centre-block: the
 * Wellington Street front of OSM way/68588556 runs at 59.2°, so +x runs
 * along it (east-north-east) and the front faces model south (compass 149°).
 * Anchor -75.7006402, 45.4233089: the area centroid of way/68588556.
 *
 * Identity (from the photos below):
 *  1. The Mackenzie Tower on the west range: a tall square sandstone shaft
 *     with octagonal corner turrets ending in spirelets, tall belfry
 *     lancets, and a very steep dark copper spire with two tiers of
 *     lucarnes and an iron finial. (Ken Lund 29442366923, 29955678182;
 *     WildComet)
 *  2. The two front corner towers on Wellington Street (south-west and
 *     south-east) and the north tower: square shafts that rise a storey over
 *     the ranges into a gable on every face under a cross-gabled steep roof
 *     with a flèche. (Ken Lund 29442366923, WildComet, Daniel Hu)
 *  3. The long three-storey Gothic Revival ranges of rough sandstone with
 *     pointed windows under steep roofs with gabled dormers, tall chimneys,
 *     and the gabled frontispieces at the middle of the south and east
 *     fronts. (WildComet, Daniel Hu)
 *  4. The 1878 north wing running towards the river, ending in two slim
 *     corner turrets with tall pyramidal roofs. (Jajoma001 north towers)
 *  5. The glass roof over the old courtyard (2018), a low vault on steel
 *     trusses (Takipoint123, inside), seen from above among the roofs.
 *
 * Colour. The renovation (2011–2018) re-roofed the block in new copper, which
 * is still dark purple-brown in every photo since 2018 (WildComet 2019,
 * Fabian Roudra Baroi 2023), unlike the green it had before (Daniel Hu
 * c. 2010). The roofs are drawn in the Centre Block's own `dark-copper`
 * (its pavilion roofs), the walls in its `nepean-sandstone` and the trim in
 * its `ohio-sandstone`, so the two blocks read as one set.
 *
 * Plan: OSM way/68588556 and its 70-odd building:parts, measured in the
 * turned frame and simplified to rectangles: south range x -33..48.5,
 * y -46..-34; east range x 34..48.5, y -40.6..20.6 with its frontispiece at
 * y -18..-3; north range y 15.8..20.6; west range x -33..-23; north wing
 * x -34.5..-16, y 13..63.6; courtyard (glass roof) x -23..34, y -34.5..15.8;
 * Mackenzie Tower x -38.7..-25.6, y 3.3..13.6; south-west tower
 * x -36.5..-28.9, y -45.9..-38.4; south-east tower x 28.6..36.2,
 * y -45.2..-37.4; north tower x 17.7..25.2, y 15.7..22.8; the wing's end
 * turrets 3 m square at its north corners; the pyramidal stair tower at
 * x -36.3..-32.5, y 28.6..32.6.
 *
 * Heights. No lidar in Canada. OSM's heights carry the note "heights are
 * estimated" and run high, as on the Centre Block, so they are used for
 * ratios only. Scaled from the photos with the Centre Block's front eaves
 * (15.5 m) as the ruler: ranges eave 14, roof deck 19 (OSM roof:height 5);
 * frontispieces gable 23; corner towers shaft 24, gables to 28, roof ridge
 * 31, flèche 35 (OSM 37); Mackenzie Tower shaft 42 (OSM's corner turrets
 * 45), spirelets 50, spire tip 63, finial 69 (OSM 80 to the finial,
 * reduced by the same ~15 % as the towers); north turrets to 33.
 *
 * Ground: Mapterhorn (tools/terrain.ts grid) is near flat round the block,
 * rising about 3 m towards the north wing; elevation 0, the uphill walls
 * sink into the lawn.
 *
 * Night: the sandstone is floodlit (most on the Mackenzie Tower), windows
 * glow, the glass roof stays dark.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - West Block, Parliament Hill, Ottawa, Ontario (29442366923), (30069044195),
 *    (29955678182), Ken Lund, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:West_Block,_Parliament_Hill,_Ottawa,_Ontario_(29442366923).jpg
 *    https://commons.wikimedia.org/wiki/File:West_Block,_Parliament_Hill,_Ottawa,_Ontario_(30069044195).jpg
 *    https://commons.wikimedia.org/wiki/File:West_Block,_Parliament_Hill,_Ottawa,_Ontario_(29955678182).jpg
 *  - West Block, Parliament of Canada (April 2019).jpg, WildComet, CC BY-SA
 *    4.0 (south-east) https://commons.wikimedia.org/wiki/File:West_Block,_Parliament_of_Canada_(April_2019).jpg
 *  - Parliament Hill West Block (front) - panoramio.jpg, Daniel Hu, CC BY
 *    3.0 (east) https://commons.wikimedia.org/wiki/File:Parliament_Hill_West_Block_(front)_-_panoramio.jpg
 *  - West Block North Towers.JPG, Jajoma001, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:West_Block_North_Towers.JPG
 *  - The Parliament of Canada, Ottawa 17.jpg, Fabian Roudra Baroi, CC BY-SA
 *    4.0 https://commons.wikimedia.org/wiki/File:The_Parliament_of_Canada,_Ottawa_17.jpg
 *  - House of Commons at West Block.jpg, Takipoint123, CC BY-SA 4.0 (the
 *    glass roof from inside) https://commons.wikimedia.org/wiki/File:House_of_Commons_at_West_Block.jpg
 * Facts: Wikipedia "West Block". No look-only sources. No commercial imagery.
 *
 * Doubts: the absolute heights (photo-scaled, see above); the river (north)
 * side and the north wing's west face are seen only obliquely; the inner
 * courtyard roofs under the glass are left out; the plan is squared up
 * (OSM's west range leans by about 2°).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cbox, grow, qf, rect, tf, ngon, ngonPrism, spire, pinnacle, type Rect, type Side } from './dc-national-cathedral'
import { hip } from './dc-white-house'

export { cbox, grow, qf, rect, tf, ngon, ngonPrism, spire, pinnacle, hip }
export type { Rect, Side }

// ===========================================================================
// Kit for the Hill group.

/** One build's parts, and whether it is the detail model. */
export type K = { D: boolean; stone: Part; trim: Part; win: Part; roof: Part; dark: Part; lit: Part }
export const newK = (D: boolean): K => ({ D, stone: new Part(), trim: new Part(), win: new Part(), roof: new Part(), dark: new Part(), lit: new Part() })

export type XY = [number, number]
export type Face = { o: XY; u: XY; n: XY; len: number }
/** A wall plane of a rect: origin, along-unit, outward normal (as the Centre Block). */
export function face(r: Rect, side: Side): Face {
  if (side === 's') return { o: [r.x0, r.y0], u: [1, 0], n: [0, -1], len: r.x1 - r.x0 }
  if (side === 'n') return { o: [r.x1, r.y1], u: [-1, 0], n: [0, 1], len: r.x1 - r.x0 }
  if (side === 'e') return { o: [r.x1, r.y0], u: [0, 1], n: [1, 0], len: r.y1 - r.y0 }
  return { o: [r.x0, r.y1], u: [0, -1], n: [-1, 0], len: r.y1 - r.y0 }
}
/** A face between two plan points, outward to the right of a→b. */
export function segFace(a: XY, b: XY): Face {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  return { o: a, u, n: [u[1], -u[0]], len: L }
}
export const fp = (f: Face, s: number, z: number, d = 0): V3 => [f.o[0] + f.u[0] * s + f.n[0] * d, f.o[1] + f.u[1] * s + f.n[1] * d, z]
export const N3 = (f: Face): V3 => [f.n[0], f.n[1], 0]
export function fpanel(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d = 0.05) {
  qf(p, fp(f, s0, z0, d), fp(f, s1, z0, d), fp(f, s1, z1, d), fp(f, s0, z1, d), N3(f))
}
/** A solid bar standing d out from a face: front, ends, top and bottom (back against the wall). */
export function fbar(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d: number) {
  const u: V3 = [f.u[0], f.u[1], 0], N = N3(f)
  qf(p, fp(f, s0, z0, d), fp(f, s1, z0, d), fp(f, s1, z1, d), fp(f, s0, z1, d), N)
  qf(p, fp(f, s0, z0, 0), fp(f, s0, z0, d), fp(f, s0, z1, d), fp(f, s0, z1, 0), [-u[0], -u[1], 0])
  qf(p, fp(f, s1, z0, 0), fp(f, s1, z0, d), fp(f, s1, z1, d), fp(f, s1, z1, 0), u)
  qf(p, fp(f, s0, z1, 0), fp(f, s1, z1, 0), fp(f, s1, z1, d), fp(f, s0, z1, d), [0, 0, 1])
  qf(p, fp(f, s0, z0, 0), fp(f, s1, z0, 0), fp(f, s1, z0, d), fp(f, s0, z0, d), [0, 0, -1])
}
function fan(p: Part, f: Face, pts: XY[], d: number) {
  for (let i = 1; i < pts.length - 1; i++) tf(p, fp(f, ...pts[0], d), fp(f, ...pts[i], d), fp(f, ...pts[i + 1], d), N3(f))
}
function lancetPts(s0: number, s1: number, z0: number, z1: number, seg: number): XY[] {
  const w = s1 - s0, h = (w * Math.sqrt(3)) / 2, spring = Math.max(z0, z1 - h)
  const pts: XY[] = [[s0, z0], [s1, z0], [s1, spring]]
  for (let k = 1; k <= seg; k++) { const t = (Math.PI / 3) * (k / seg); pts.push([s0 + w * Math.cos(t), spring + w * Math.sin(t)]) }
  for (let k = seg - 1; k >= 1; k--) { const t = (Math.PI / 3) * (k / seg); pts.push([s1 - w * Math.cos(t), spring + w * Math.sin(t)]) }
  pts.push([s0, spring])
  return pts
}
function roundPts(s0: number, s1: number, z0: number, z1: number, seg: number): XY[] {
  const r = (s1 - s0) / 2, spring = Math.max(z0, z1 - r), m = (s0 + s1) / 2
  const pts: XY[] = [[s0, z0], [s1, z0]]
  for (let k = 0; k <= seg; k++) { const t = (Math.PI * k) / seg; pts.push([m + r * Math.cos(t), spring + r * Math.sin(t)]) }
  return pts
}
/** A pointed (equilateral) lancet, flat on the face. */
export function flancet(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d = 0.05, seg = 2) {
  fan(p, f, lancetPts(s0, s1, z0, z1, seg), d)
}
/** A round-headed (semicircular) light, z0..z1 overall. */
export function fround(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d = 0.05, seg = 6) {
  fan(p, f, roundPts(s0, s1, z0, z1, seg), d)
}
/**
 * A stone surround as a frame: the band between an outer and an inner
 * outline of the same shape (and point count), so it lies beside the light
 * it frames, never under it. (A filled surround 2 cm behind the light
 * flickered on the map.)
 */
function fframe(p: Part, f: Face, outer: XY[], inner: XY[], d: number) {
  for (let i = 0; i < outer.length; i++) {
    const j = (i + 1) % outer.length
    qf(p, fp(f, ...outer[i], d), fp(f, ...outer[j], d), fp(f, ...inner[j], d), fp(f, ...inner[i], d), N3(f))
  }
}
/** A flat triangle gable standing on a face (a gable wall's top). */
export function fgable(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d = 0) {
  tf(p, fp(f, s0, z0, d), fp(f, s1, z0, d), fp(f, (s0 + s1) / 2, z1, d), N3(f))
}

/** Window rows across a face, n bays: each row a lancet, round head or square panel. */
export type Row = { z0: number; z1: number; w: number; kind: 'l' | 'r' | 's'; pair?: boolean }
export function bays(K: K, f: Face, n: number, rows: Row[], m = 0.8, s0 = 0, s1 = f.len) {
  const L = s1 - s0 - 2 * m
  for (let k = 0; k < n; k++) {
    const c = s0 + m + (L * (k + 0.5)) / n
    for (const r of rows) {
      const one = (a: number, b: number) => {
        if (r.kind === 'l') flancet(K.win, f, a, b, r.z0, r.z1, 0.05, K.D ? 2 : 1)
        else if (r.kind === 'r') fround(K.win, f, a, b, r.z0, r.z1, 0.05, K.D ? 6 : 3)
        else fpanel(K.win, f, a, b, r.z0, r.z1)
      }
      if (K.D && r.kind !== 's') {
        // a pale stone surround round the light (round the pair, for paired lights)
        // (paired lights rise higher at their outer edges than one light the pair's width,
        // so the frame's opening is raised to clear them)
        const h = 0.22, a = c - r.w / 2, b = c + r.w / 2
        const zt = r.pair ? r.z1 + (r.kind === 'l' ? 0.433 : 0.25) * r.w : r.z1
        if (r.kind === 'l') fframe(K.trim, f, lancetPts(a - h, b + h, r.z0 - 0.15, zt + h * 1.2, 2), lancetPts(a, b, r.z0, zt, 2), 0.05)
        else fframe(K.trim, f, roundPts(a - h, b + h, r.z0 - 0.15, zt + h, 6), roundPts(a, b, r.z0, zt, 6), 0.05)
      }
      if (r.pair && K.D) { const g = 0.25; one(c - r.w / 2, c - g / 2); one(c + g / 2, c + r.w / 2) }
      else one(c - r.w / 2, c + r.w / 2)
    }
  }
}
/**
 * Three storeys of a Gothic range. The low model groups the upper two into
 * one tall pointed panel per bay; the detail model draws each storey.
 */
export const rows3 = (K: K, eave: number): Row[] => {
  const s = eave / 14
  return K.D
    ? [{ z0: 1.4 * s, z1: 4.4 * s, w: 1.4, kind: 'l', pair: true }, { z0: 5.8 * s, z1: 8.6 * s, w: 1.4, kind: 'l', pair: true }, { z0: 10.0 * s, z1: 12.6 * s, w: 1.3, kind: 'l', pair: true }]
    : [{ z0: 1.4 * s, z1: 4.4 * s, w: 1.6, kind: 'l' }, { z0: 5.8 * s, z1: 12.6 * s, w: 1.8, kind: 'l' }]
}

/**
 * A gabled dormer in a roof slope that rises from z0 at the wall plane with
 * gradient g (up per metre in): front face set `d` inside the wall.
 */
export function dormer(K: K, f: Face, s: number, w: number, z0: number, g: number, d: number, h: number, body: Part) {
  const zb = z0 + g * d, zt = zb + h, zr = zt + w * 0.55
  const dt = (zt - z0) / g, dr = (zr - z0) / g
  const nO = N3(f)
  qf(body, fp(f, s - w / 2, zb, -d), fp(f, s + w / 2, zb, -d), fp(f, s + w / 2, zt, -d), fp(f, s - w / 2, zt, -d), nO)
  tf(body, fp(f, s - w / 2, zt, -d), fp(f, s + w / 2, zt, -d), fp(f, s, zr, -d), nO)
  fpanel(K.win, f, s - w * 0.3, s + w * 0.3, zb + 0.25, zt - 0.1, -d + 0.05)
  for (const e of [-1, 1]) {
    const up: V3 = [f.u[0] * e, f.u[1] * e, 0.9]
    qf(body, fp(f, s + (e * w) / 2, zt, -d), fp(f, s, zr, -d), fp(f, s, zr, -dr), fp(f, s + (e * w) / 2, zt, -dt), up)
  }
}

/** A chimney stack with a capping band. */
export function chimney(K: K, x: number, y: number, z0: number, z1: number, w = 1.3, dp = 0.9) {
  cbox(K.stone, rect(x - w / 2, x + w / 2, y - dp / 2, y + dp / 2), z0, z1 - 0.5, { top: false })
  cbox(K.trim, rect(x - w / 2 - 0.15, x + w / 2 + 0.15, y - dp / 2 - 0.15, y + dp / 2 + 0.15), z1 - 0.5, z1, { bottom: true })
}

/** An iron finial: a slim dark spike (bold enough to read). */
export function finial(K: K, x: number, y: number, z0: number, z1: number, r = 0.18) {
  ngonPrism(K.dark, x, y, r * 1.8, 4, z0, z0 + 0.6, { top: true })
  spire(K.dark, ngon(x, y, r, 4, z0 + 0.6), [x, y, z1])
}

export type RangeOpt = {
  eave: number
  /** roof top: a flat deck at this height (with `inset`), else a ridge */
  top: number
  inset?: number
  faces?: Partial<Record<Side, number>>
  rows?: Row[]
  dormers?: Partial<Record<Side, number>>
  roof?: Part
  /** a cap over the deck (default: the roof part) */
  deck?: Part | false
  over?: number
}
/** A range: walls to the eaves, a trim band, and a steep roof up to a ridge or deck. */
export function range(K: K, r: Rect, o: RangeOpt) {
  const roofP = o.roof ?? K.roof, over = o.over ?? 0.3
  cbox(K.stone, r, 0, o.eave, { top: false })
  cbox(K.trim, grow(r, 0.22), o.eave - 0.6, o.eave, { top: false, bottom: true })
  const R = grow(r, over)
  const half = Math.min(R.x1 - R.x0, R.y1 - R.y0) / 2
  const inset = o.inset ?? half
  const top = o.inset === undefined ? Math.min(o.top, o.eave + half * 1.35) : o.top
  hip(roofP, R, o.eave, top, inset, o.deck === undefined ? roofP : o.deck)
  for (const [side, n] of Object.entries(o.faces ?? {}) as [Side, number][]) {
    bays(K, face(r, side), n, o.rows ?? rows3(K, o.eave))
    if (K.D) {
      // string courses and the piers between bays
      const f = face(r, side), m = 0.8, L = f.len - 2 * m
      // solid bands 0.2 proud (flat ones 3 cm over the windows flickered)
      for (const z of [o.eave * 0.37, o.eave * 0.67]) fbar(K.trim, f, 0.1, f.len - 0.1, z - 0.18, z + 0.18, 0.2)
      for (let k = 0; k <= n; k++) {
        const s = m + (L * k) / n
        const a = fp(f, s - 0.35, 0, 0), b = fp(f, s + 0.35, 0, 0.3)
        cbox(K.stone, rect(Math.min(a[0], b[0]), Math.max(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[1], b[1])), 0, o.eave - 0.6, { top: true })
      }
    }
  }
  if (K.D && o.inset === undefined) {
    // iron cresting along the ridge
    const lx = R.x1 - R.x0 > R.y1 - R.y0
    const cx = (R.x0 + R.x1) / 2, cy = (R.y0 + R.y1) / 2, l = Math.abs((R.x1 - R.x0) - (R.y1 - R.y0)) / 2
    if (l > 0.5) cbox(K.dark, lx ? rect(cx - l, cx + l, cy - 0.08, cy + 0.08) : rect(cx - 0.08, cx + 0.08, cy - l, cy + l), top - 0.05, top + 0.7, { top: true })
  }
  {
    const g = (top - o.eave) / Math.min(inset, half - 0.05)
    for (const [side, n0] of Object.entries(o.dormers ?? {}) as [Side, number][]) {
      const f = face(R, side), n = K.D ? n0 : Math.ceil(n0 / 2)
      for (let k = 0; k < n; k++) dormer(K, f, f.len * ((k + 0.5) / n), 1.5, o.eave, g, 1.0, 1.6, roofP)
    }
  }
}

/**
 * A frontispiece: a gabled bay standing proud of a range, its gable wall
 * rising over the eaves, with a gabled roof running back into the main roof.
 */
export function frontispiece(K: K, f: Face, s0: number, s1: number, proud: number, back: number, eave: number, gableTop: number, o: { window?: [number, number]; door?: boolean } = {}) {
  const a = fp(f, s0, 0, proud), b = fp(f, s1, 0, -back)
  const r = rect(Math.min(a[0], b[0]), Math.max(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[1], b[1]))
  cbox(K.stone, r, 0, eave, { top: false })
  // gable wall on the front, roof planes running back
  const fr: Face = { o: [f.o[0] + f.n[0] * proud, f.o[1] + f.n[1] * proud], u: f.u, n: f.n, len: f.len }
  const w = s1 - s0, m = (s0 + s1) / 2
  fgable(K.stone, fr, s0, s1, eave, gableTop)
  const bk = proud + back
  for (const e of [-1, 1]) {
    const edge = e < 0 ? s0 - 0.3 : s1 + 0.3
    const up: V3 = [f.u[0] * e, f.u[1] * e, 1]
    qf(K.roof, fp(fr, edge, eave - 0.3, 0.3), fp(fr, m, gableTop, 0.3), fp(fr, m, gableTop, -bk), fp(fr, edge, eave - 0.3, -bk), up)
  }
  // a back gable to close it where it stands over the main roof
  tf(K.roof, fp(fr, s0 - 0.3, eave - 0.3, -bk), fp(fr, s1 + 0.3, eave - 0.3, -bk), fp(fr, m, gableTop, -bk), [-f.n[0], -f.n[1], 0])
  cbox(K.trim, rect(r.x0 - 0.2, r.x1 + 0.2, r.y0 - 0.2, r.y1 + 0.2), eave - 0.6, eave, { top: false, bottom: true })
  // the big traceried window in the gable and the storeys under it
  const [w0, w1] = o.window ?? [eave * 0.42, eave * 0.95]
  flancet(K.win, fr, m - w * 0.22, m + w * 0.22, w0, w1, 0.05, K.D ? 3 : 2)
  if (K.D) {
    for (const k of [-1, 0, 1]) fbar(K.trim, fr, m + k * w * 0.09 - 0.09, m + k * w * 0.09 + 0.09, w0, w1 - w * 0.2, 0.25) // solid mullions, clear of the glass
    flancet(K.win, fr, m - w * 0.1, m + w * 0.1, gableTop - (gableTop - eave) * 0.7, gableTop - (gableTop - eave) * 0.25, 0.05, 2)
  }
  if (o.door) flancet(K.lit, fr, m - 1.4, m + 1.4, 0, 3.8, 0.05, 2)
  else bays(K, fr, 2, [{ z0: 1.4, z1: 4.4, w: 1.4, kind: 'l' }], 0.6, s0, s1) // across the bay's own front, not the whole wall
  finial(K, ...(fp(fr, m, 0).slice(0, 2) as XY), gableTop, gableTop + (K.D ? 2.2 : 1.6), 0.14)
}

/**
 * A gabled tower: a square shaft rising into a gable on every face, under a
 * cross-gabled steep roof with a flèche ("quadruple saltbox" in OSM).
 */
export function gableTower(K: K, r: Rect, shaft: number, gableTop: number, fleche: number, o: { rows?: Row[]; roof?: Part } = {}) {
  const roofP = o.roof ?? K.roof
  cbox(K.stone, r, 0, shaft, { top: false, c: 0.25 })
  cbox(K.trim, grow(r, 0.25), shaft - 0.6, shaft, { top: false, bottom: true })
  const cx = (r.x0 + r.x1) / 2, cy = (r.y0 + r.y1) / 2, wx = r.x1 - r.x0, wy = r.y1 - r.y0
  for (const side of ['s', 'n', 'e', 'w'] as Side[]) {
    const f = face(r, side)
    fgable(K.stone, f, 0, f.len, shaft, gableTop)
    flancet(K.win, f, f.len / 2 - f.len * 0.16, f.len / 2 + f.len * 0.16, shaft + 0.3, shaft + (gableTop - shaft) * 0.75, 0.05, K.D ? 2 : 1)
    bays(K, f, 1, o.rows ?? [{ z0: 1.4, z1: 4.6, w: 1.6, kind: 'l' }, { z0: 6.0, z1: shaft - 2.5, w: 1.6, kind: 'l' }], 0.5)
  }
  // a steep pyramid to `fleche`, with a gabled roof from each face's gable
  // running back into it
  const R = grow(r, 0.35)
  const hw = Math.min(R.x1 - R.x0, R.y1 - R.y0) / 2
  spire(roofP, [[R.x0, R.y0, shaft], [R.x1, R.y0, shaft], [R.x1, R.y1, shaft], [R.x0, R.y1, shaft]], [cx, cy, fleche])
  const zR = gableTop + 0.2
  const back = hw * ((zR - shaft) / (fleche - shaft)) + 0.15
  for (const side of ['s', 'n', 'e', 'w'] as Side[]) {
    const f = face(R, side), m = f.len / 2
    for (const e of [-1, 1]) {
      const edge = e < 0 ? 0 : f.len
      const up: V3 = [f.u[0] * e + f.n[0] * 0.2, f.u[1] * e + f.n[1] * 0.2, 1]
      qf(roofP, fp(f, edge, shaft, 0), fp(f, m, zR, 0), fp(f, m, zR, -back), fp(f, edge, shaft, -back * 0.25), up)
    }
  }
  void wx; void wy
  if (K.D) for (const side of ['s', 'n', 'e', 'w'] as Side[]) { const f = face(r, side); finial(K, ...(fp(f, f.len / 2, 0).slice(0, 2) as XY), gableTop, gableTop + 1.8, 0.12) }
}

/**
 * A pyramid-roofed tower: a square shaft, a steep pyramid (or a truncated
 * one under an iron crown), lucarnes on each face and corner turrets.
 */
export type TowerOpt = {
  shaft: number
  tip: number
  /** truncate the pyramid at this height and put an iron crown on it */
  crownAt?: number
  crownTop?: number
  lucarnes?: { z: number; w: number; h: number; tiers?: number }
  turrets?: { r: number; z1: number; tip: number; n?: number; inset?: number }
  rows?: Row[]
  belfry?: [number, number]
  roof?: Part
  overhang?: number
  clock?: number
  finialTop?: number
}
export function pyramidTower(K: K, r: Rect, o: TowerOpt) {
  const roofP = o.roof ?? K.roof
  const cx = (r.x0 + r.x1) / 2, cy = (r.y0 + r.y1) / 2
  cbox(K.stone, r, 0, o.shaft, { top: false, c: 0.3 })
  cbox(K.trim, grow(r, 0.3), o.shaft - 0.7, o.shaft, { top: false, bottom: true })
  for (const side of ['s', 'n', 'e', 'w'] as Side[]) {
    const f = face(r, side), c = f.len / 2
    bays(K, f, 1, o.rows ?? [{ z0: 1.4, z1: 4.6, w: 1.6, kind: 'l' }], 0.5)
    if (o.belfry) for (const e of [-1, 1]) flancet(K.win, f, c + e * f.len * 0.13 - f.len * 0.1, c + e * f.len * 0.13 + f.len * 0.1, o.belfry[0], o.belfry[1], 0.05, K.D ? 2 : 1)
    if (o.clock) {
      const pts = ngon(0, 0, f.len * 0.2, K.D ? 12 : 8, 0)
      for (let k = 0; k < pts.length; k++) { const a = pts[k], b = pts[(k + 1) % pts.length]; tf(K.lit, fp(f, c, o.clock, 0.06), fp(f, c + a[0], o.clock + a[1], 0.06), fp(f, c + b[0], o.clock + b[1], 0.06), N3(f)) }
    }
  }
  const R = grow(r, o.overhang ?? 0.35)
  const hw = (R.x1 - R.x0) / 2, hd = (R.y1 - R.y0) / 2
  const g = (o.tip - o.shaft) / Math.min(hw, hd)
  if (o.crownAt) {
    const k = (o.crownAt - o.shaft) / (o.tip - o.shaft)
    hip(roofP, R, o.shaft, o.crownAt, Math.min(hw, hd) * k, roofP)
    const t = grow(R, -Math.min(hw, hd) * k)
    // iron crown: corner posts and a central spike
    const top = o.crownTop ?? o.crownAt + 4
    for (const [x, y] of [[t.x0, t.y0], [t.x1, t.y0], [t.x1, t.y1], [t.x0, t.y1]] as XY[]) {
      ngonPrism(K.dark, x, y, K.D ? 0.12 : 0.18, 4, o.crownAt, o.crownAt + (top - o.crownAt) * 0.45, { top: false })
      spire(K.dark, ngon(x, y, K.D ? 0.12 : 0.18, 4, o.crownAt + (top - o.crownAt) * 0.45), [x, y, o.crownAt + (top - o.crownAt) * 0.55])
    }
    const rr = Math.min(t.x1 - t.x0, t.y1 - t.y0) * 0.32
    ngonPrism(K.dark, cx, cy, rr, 4, o.crownAt, o.crownAt + (top - o.crownAt) * 0.4, { top: false, r1: rr * 0.5 })
    spire(K.dark, ngon(cx, cy, rr * 0.5, 4, o.crownAt + (top - o.crownAt) * 0.4), [cx, cy, top])
  } else {
    spire(roofP, [[R.x0, R.y0, o.shaft], [R.x1, R.y0, o.shaft], [R.x1, R.y1, o.shaft], [R.x0, R.y1, o.shaft]], [cx, cy, o.tip])
    if (o.finialTop) finial(K, cx, cy, o.tip - 0.4, o.finialTop, K.D ? 0.16 : 0.22)
  }
  if (o.lucarnes) {
    const L = o.lucarnes, tiers = L.tiers ?? 1
    for (let t = 0; t < tiers; t++) {
      const z = L.z + t * (L.h + 2.2), w = L.w * (1 - t * 0.35), h = L.h * (1 - t * 0.3)
      for (const side of ['s', 'n', 'e', 'w'] as Side[]) {
        const f = face(R, side)
        const d = (z - o.shaft) / g
        if (d < 0.2 || d > Math.min(hw, hd) - 0.5) continue
        dormer(K, f, f.len / 2, w, o.shaft, g, d - 0.05, h, roofP)
      }
      if (!K.D) break
    }
  }
  if (o.turrets) {
    const T = o.turrets, i = T.inset ?? 0
    for (const [x, y] of [[r.x0 + i, r.y0 + i], [r.x1 - i, r.y0 + i], [r.x1 - i, r.y1 - i], [r.x0 + i, r.y1 - i]] as XY[]) {
      ngonPrism(K.stone, x, y, T.r, T.n ?? 8, o.shaft - 6, T.z1, { top: false })
      cbox(K.trim, rect(x - T.r - 0.15, x + T.r + 0.15, y - T.r - 0.15, y + T.r + 0.15), T.z1 - 0.4, T.z1, { bottom: true })
      spire(roofP, ngon(x, y, T.r, T.n ?? 8, T.z1), [x, y, T.tip])
    }
  }
}

/** A conical turret (round tower) with a trim band and a cone roof. */
export function roundTurret(K: K, cx: number, cy: number, r: number, z0: number, z1: number, tip: number, o: { n?: number; roof?: Part; windows?: number; finialTop?: number; flare?: number } = {}) {
  const n = o.n ?? (K.D ? 16 : 12), roofP = o.roof ?? K.roof
  ngonPrism(K.stone, cx, cy, r, n, z0, z1, { top: false })
  ngonPrism(K.trim, cx, cy, r + 0.25, n, z1 - 0.6, z1, { top: false, bottom: true })
  const fl = o.flare ?? 0.35
  spire(roofP, ngon(cx, cy, r + fl, n, z1), [cx, cy, tip])
  roofP.cap(ngon(cx, cy, r + fl, n, z1), false)
  if (o.finialTop) finial(K, cx, cy, tip - 0.3, o.finialTop, 0.12)
}

export type Mat = { name: string; color: number; roughness?: number }
/** The Hill's shared colours (the Centre Block's). */
export const HILL = {
  stone: finish('nepean-sandstone', 0xdccab0),
  trim: finish('ohio-sandstone', 0xece1cd),
  green: finish('copper-patina', 0x7fa48f),
  darkCopper: finish('dark-copper', 0x6f6661),
  iron: finish('iron', 0x4d5157),
}

/** Write one GLB, checking its budget. */
export async function write(file: string, title: string, parts: Array<{ part: Part; material: MaterialSpec }>, extras: Record<string, unknown>, maxTris: number, maxBytes: number) {
  const used = parts.filter((p) => p.part.triangles > 0)
  const triangles = used.reduce((t, { part }) => t + part.triangles, 0)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb(title, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

/** Floodlight: walls lit, up-facing faces barely. */
export const floodWalls = (hot?: (p: V3) => boolean) => (p: V3, n: V3) => {
  if (n[2] > 0.6) return 0.15
  if (hot && hot(p)) return 1
  return 0.75
}

// ===========================================================================
// The West Block.

function build(D: boolean) {
  const K = newK(D)
  const glass = new Part()
  const EAVE = 14, DECK = 21.5
  const R3 = rows3(K, EAVE)

  // --- South range (Wellington Street front), between the corner towers.
  range(K, rect(-28.9, 28.6, -45.9, -34.5), { eave: EAVE, top: DECK, faces: { s: 16 }, dormers: { s: 10 } })
  // the corner pieces outside the towers, to the west and east ranges
  range(K, rect(-33.0, -28.9, -38.4, -34.5), { eave: EAVE, top: DECK })
  range(K, rect(36.2, 48.5, -40.6, -34.5), { eave: EAVE, top: DECK, faces: { s: 3 }, dormers: { s: 2 } })
  // the middle frontispiece of the south front
  frontispiece(K, face(rect(-28.9, 28.6, -45.9, -34.5), 's'), 28.9 - 4.9, 28.9 + 4.9, 0.8, 7, EAVE + 1.5, 24, { door: true })

  // --- East range (towards the Centre Block), with its middle frontispiece.
  range(K, rect(34.2, 48.5, -34.5, 20.6), { eave: EAVE, top: DECK, faces: { e: 15 }, dormers: { e: 9 } })
  frontispiece(K, face(rect(34.2, 48.5, -34.5, 20.6), 'e'), 16.5, 31.5, 1.5, 6, EAVE + 2, 25, { door: true })
  // the porch on the east frontispiece
  cbox(K.stone, rect(48.0, 50.5, -12.8, -8.2), 0, 3.6, { top: false })
  cbox(K.trim, rect(47.8, 52.6, -14.4, -6.7), 3.6, 4.4, { bottom: true })

  // --- North range and the north tower.
  range(K, rect(-23.0, 48.5, 13.0, 20.6), { eave: EAVE, top: DECK, faces: { n: 14 }, dormers: { n: 8 } })
  gableTower(K, rect(17.7, 25.2, 15.7, 22.8), 25, 29.5, 35.5)

  // --- West range (courtyard to the Mackenzie Tower).
  range(K, rect(-33.0, -23.0, -34.5, 15.8), { eave: EAVE, top: DECK, faces: { w: 9 }, dormers: { w: 5 } })

  // --- North wing (1878) to the river, its end blocks and turrets.
  range(K, rect(-34.5, -16.0, 15.8, 61.3), { eave: EAVE, top: DECK, faces: { w: 9, e: 8 }, dormers: { w: 6, e: 6 } })
  range(K, rect(-32.3, -18.9, 61.3, 63.6), { eave: EAVE, top: DECK - 1, inset: 1.1 })
  bays(K, face(rect(-32.3, -18.9, 61.3, 63.6), 'n'), 4, R3)
  for (const [x0, x1] of [[-37.2, -32.3], [-18.9, -14.0]]) {
    const r = rect(x0, x1, 61.2, 66.1)
    cbox(K.stone, r, 0, 18.5, { top: false, c: 0.25 })
    cbox(K.trim, grow(r, 0.25), 18, 18.6, { top: false, bottom: true })
    hip(K.roof, grow(r, 0.25), 18.6, 20.5, 1.2, K.roof)
    bays(K, face(r, 'n'), 1, R3, 0.8)
    const tx = x0 < -30 ? -34.8 : -16.4
    cbox(K.stone, rect(tx - 1.5, tx + 1.5, 62.2, 65.2), 18, 25, { top: false, c: 0.2 })
    spire(K.roof, [[tx - 1.75, 61.95, 25], [tx + 1.75, 61.95, 25], [tx + 1.75, 65.45, 25], [tx - 1.75, 65.45, 25]], [tx, 63.7, 34])
    if (D) finial(K, tx, 63.7, 33.6, 36, 0.12)
    for (const side of ['n', 'e', 'w'] as Side[]) { const f = face(rect(tx - 1.5, tx + 1.5, 62.2, 65.2), side); flancet(K.win, f, 0.9, 2.1, 20, 24, 0.05, 1) }
  }
  // the wing's stair tower on the west face and the annex on the east face
  pyramidTower(K, rect(-36.3, -32.5, 28.6, 32.6), { shaft: 20, tip: 27.5, rows: [{ z0: 15, z1: 18.5, w: 1.3, kind: 'l' }] })
  range(K, rect(-12.4, -5.0, 42.0, 49.4), { eave: 9.5, top: 14.5 })
  bays(K, face(rect(-12.4, -5.0, 42.0, 49.4), 'e'), 2, [{ z0: 1.4, z1: 4.0, w: 1.3, kind: 'l' }, { z0: 5.4, z1: 8.2, w: 1.3, kind: 'l' }])

  // --- South-west and south-east corner towers.
  gableTower(K, rect(-36.5, -28.9, -45.9, -38.4), 26, 31, 37.5)
  gableTower(K, rect(28.6, 36.2, -45.2, -37.4), 26, 31, 37.5)
  // the west range's own small pyramidal tower south of the Mackenzie Tower
  pyramidTower(K, rect(-35.3, -29.3, -12.7, -7.0), { shaft: 21, tip: 28.5, rows: [{ z0: 1.4, z1: 4.4, w: 1.4, kind: 'l' }, { z0: 15.5, z1: 19.5, w: 1.6, kind: 'l' }] })

  // --- The Mackenzie Tower.
  {
    const r = rect(-38.7, -25.6, 3.3, 13.6)
    pyramidTower(K, r, {
      shaft: 40, tip: 64, finialTop: 70,
      rows: [{ z0: 1.6, z1: 6.5, w: 2.6, kind: 'l' }, { z0: 9, z1: 14, w: 2.2, kind: 'l' }, { z0: 17, z1: 21.5, w: 2.0, kind: 'l' }],
      belfry: [25, 36.5],
      lucarnes: { z: 43, w: 2.8, h: 4.0, tiers: 2 },
      turrets: { r: 1.05, z1: 42.5, tip: 50, n: 8, inset: 0.6 },
      overhang: -0.4,
    })
    // string courses
    for (const z of [8, 16, 23.5]) cbox(K.trim, grow(r, 0.2), z - 0.5, z, { top: false, bottom: true })
  }

  // --- The glass roof over the old courtyard (2018): a low vault on trusses.
  {
    const x0 = -23.0, x1 = 34.2, y0 = -34.5, y1 = 13.0, z0 = 16.5, rise = 2.0
    const n = 6
    const ring = (t: number): V3[] => { const z = z0 + rise * Math.sin(Math.PI * t); const y = y0 + (y1 - y0) * t; return [[x0, y, z], [x1, y, z]] }
    for (let k = 0; k < n; k++) {
      const a = ring(k / n), b = ring((k + 1) / n)
      qf(glass, a[0], a[1], b[1], b[0], [0, 0, 1])
    }
    // the gable ends of the vault
    for (const [x, s] of [[x0, -1], [x1, 1]] as [number, number][]) {
      for (let k = 0; k < n; k++) {
        const a = ring(k / n), b = ring((k + 1) / n)
        const za = a[0][2], zb = b[0][2]
        qf(glass, [x, a[0][1], z0], [x, b[0][1], z0], [x, b[0][1], zb], [x, a[0][1], za], [s, 0, 0])
      }
    }
    // steel trusses across it, bold enough to read
    const ribs = D ? 9 : 5
    for (let i = 1; i < ribs; i++) {
      const x = x0 + ((x1 - x0) * i) / ribs
      for (let k = 0; k < n; k++) {
        const a = ring(k / n), b = ring((k + 1) / n)
        // a solid rib 0.35 deep over the glass (a flat strip 3 cm over it flickered)
        const pa: V3 = [x, a[0][1], a[0][2] + 0.35], pb: V3 = [x, b[0][1], b[0][2] + 0.35]
        qf(K.dark, [x - 0.25, pa[1], pa[2]], [x + 0.25, pa[1], pa[2]], [x + 0.25, pb[1], pb[2]], [x - 0.25, pb[1], pb[2]], [0, 0, 1])
        for (const e of [-0.25, 0.25]) qf(K.dark, [x + e, pa[1], a[0][2]], [x + e, pb[1], b[0][2]], [x + e, pb[1], pb[2]], [x + e, pa[1], pa[2]], [Math.sign(e), 0, 0])
      }
    }
  }

  // --- Chimneys along the ranges (tall stacks, read in every photo).
  const ch: [number, number][] = [[-18, -40.5], [-6, -40.5], [10, -40.5], [20, -40.5], [41.5, -26], [41.5, -6.5], [41.5, 6], [0, 18.2], [-12, 18.2], [33, 18.2], [-28, -24], [-28, -2], [-25.2, 26], [-25.2, 40], [-25.2, 54]]
  for (const [x, y] of D ? ch : ch.filter((_, i) => i % 2 === 0)) chimney(K, x, y, DECK - 2, DECK + 3.2)

  const flood = floodWalls((p) => p[0] < -24 && p[1] > 2 && p[1] < 15 && p[2] > 10)
  return [
    { part: K.stone, material: { ...HILL.stone, floodlight: flood } as MaterialSpec },
    { part: K.trim, material: { ...HILL.trim, floodlight: flood } as MaterialSpec },
    { part: K.win, material: PALETTE.window },
    { part: K.roof, material: HILL.darkCopper },
    { part: K.dark, material: HILL.iron },
    { part: glass, material: finish('glass', 0x8fa6b4) },
    { part: K.lit, material: PALETTE.entrance },
  ]
}

if (import.meta.main) {
  const extras = { anchor: [45.4233089, -75.7006402], bearing: 329.2, height: 70 }
  // The low model has no lit doors (six materials): fold them into windows.
  const low = build(false)
  const lowParts = low.filter((p) => p.material.name !== 'entrance')
  const lit = low.find((p) => p.material.name === 'entrance')!.part
  const win = lowParts.find((p) => p.material.name === 'window')!.part
  win.pos.push(...lit.pos); win.nrm.push(...lit.nrm); win.uv.push(...lit.uv)
  await write('ott-west-block.glb', 'West Block, Parliament of Canada', lowParts, extras, 6500, 250 * 1024)
  const det = build(true)
  const detParts = det.filter((p) => p.material.name !== 'entrance')
  const litD = det.find((p) => p.material.name === 'entrance')!.part
  const winD = detParts.find((p) => p.material.name === 'window')!.part
  winD.pos.push(...litD.pos); winD.nrm.push(...litD.nrm); winD.uv.push(...litD.uv)
  await write('ott-west-block.detail.glb', 'West Block, Parliament of Canada', detParts, extras, 40000, 1536 * 1024)
}
