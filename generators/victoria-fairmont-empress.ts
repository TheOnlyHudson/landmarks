/**
 * The Fairmont Empress, Victoria (Francis Rattenbury for the Canadian
 * Pacific Railway, 1904-1908; wings 1910-1914 and 1929; Château style) —
 * original procedural geometry, CC0-1.0.
 * bun generators/victoria-fairmont-empress.ts
 *
 * Also the small château kit for my hotel models (banff-springs-hotel.ts
 * imports it): exported helpers, the model built only when this file is run
 * directly. Writes models/<id>.glb (low) and models/<id>.detail.glb (zoom
 * 16: a window per bay and storey, more dormers and chimneys).
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground at
 * the anchor. Bearing 8.5: the walls (OSM relation/1371841) run at 8.5/98.5,
 * so the 1908 harbour front faces model west (-x) over the Inner Harbour.
 * Anchor -123.3673475, 48.4218241: the area centroid of the relation's outer
 * ring. Elevation 0.
 *
 * Ground (fixed after "the Empress is buried"): Mapterhorn (tools/terrain.ts
 * grid, GRID below) is not flat. The map stands y = 0 in the dip of the
 * north-west customers' driveway (OSM way/669421765), but the harbour
 * terrace along the 1908 front is 2.3-2.9 m higher, the south (Belleville)
 * and east sides 3-3.7 m. Everything was drawn from y = 0, so the drawn
 * ground covered the lowest window row nearly all round (472 of 1930 window
 * triangles in the low model, 655 of 5022 in the detail one, up to 2.4 m
 * deep) and the harbour front's base and ivy started under the lawn. Now
 * the hotel is drawn over its terrace and lifted LIFT = 2.5 m with its
 * walls' feet left at y = 0 (the stone base course runs down to them), and
 * each wall's window rows start 0.8 m over that wall's own ground where it
 * stands above the terrace (BlockOpt.ground; groundOf). Heights below are
 * over the terrace. Also: the chimney stacks stop under their stone caps
 * (the kit drew both tops at one height, which flickered) and the gables
 * lose the wall strip hidden 0.1 m behind the cornice. banff-springs-hotel
 * uses the kit without these options and is unchanged.
 *
 * Identity (photos below):
 *  1. The harbour front: a seven-storey brick-and-stone range between two
 *     taller pavilions with very steep hipped roofs, big stepped gables on
 *     their harbour faces and copper-capped turrets at their corners, three
 *     steep gables over the centre (Another Believer 10/14, Adam Jones).
 *  2. The ivy over the lower harbour walls: up to about the two-thirds of
 *     the wall (15-16 m) on the harbour faces of the centre range and
 *     pavilions, climbing the piers higher in places, thinner at the corners,
 *     the windows and stone trim left clear (Adam Jones 2014; Karl Stevens's
 *     night photo). Drawn by ivyWall: a closed layer 0.12 m off the brick,
 *     ragged at the top, holed round every window, in three tones.
 *  3. Steep grey-green copper and slate roofs with rows of dormers and tall
 *     brick chimneys over every wing (Heather Harvey, dronepicr).
 *  4. The later wings (1910-14 south-east, 1929 angled north wing) at the
 *     same eave line, in the same brick.
 *
 * Plan: the OSM outer ring (57 vertices), decomposed into rectangles in this
 * frame: harbour range x -46.7..-26, y -41..-9.5; pavilions x -46.9..-33.5 at
 * y -51.9..-41 and -9.5..1.5; main body x -26..-12.1; south-east wing x
 * -12.1..4.4, y -76.8..-38.3; east block to x 17.9; north-west annex
 * x -42.3..-18.6, y 13.4..36.1; north centre and the angled 1929 wing on its
 * spine (-11.2, 66.5)-(48.4, 47.0); the low entrance and conservatory blocks
 * on the south.
 *
 * Heights. No lidar. OSM: 35.4 m (relation height), 8 levels. Photo-scaled
 * from Another Believer's square-on harbour view with the range's 31.5 m
 * length (OSM) as the ruler: eaves 22 (range and wings 19-21), centre ridge
 * 30.5 with a row of tall gabled dormers, pavilions eaves 27 with steep
 * pyramidal roofs to 48 at their points (their pyramids
 * rise above OSM's 35.4, which does not include the pavilion points; this
 * is the one height above OSM, kept because every photo shows the
 * pavilions' roofs well above the centre), turrets at all four pavilion corners to 37, gables 30.
 * Estimated: the later wings' heights (photos from the harbour), dormer and
 * chimney counts.
 *
 * Colour, from daylight photos pulled to the palette: dark brown-red brick #8c5d50,
 * sandstone trim #d9d0c0, dark slate roofs #5d6467, turret caps the Parliament's
 * copper #86c0ab (to pair with victoria-bc-parliament), ivy #5f8c45 (was
 * #4f6845, which read as one dark panel; the tones come from the layer's
 * tilted normals, not more materials). Night:
 * floodlit walls, windows glow.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Empress Hotel, Victoria (2012) - 01/10/14.JPG, Another Believer, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Empress_Hotel,_Victoria_(2012)_-_10.JPG
 *  - Empress Hotel - Victoria BC - Canada - 01.jpg, Adam Jones, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Empress_Hotel_-_Victoria_BC_-_Canada_-_01.jpg
 *  - Empress Hotel, Victoria - Nov 17, 2016.jpg, Heather Harvey, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:Empress_Hotel,_Victoria_-_Nov_17,_2016.jpg
 *  - Fairmont empress Hotel Vancouver island (44723159301).jpg, dronepicr, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Fairmont_empress_Hotel_Vancouver_island_(44723159301).jpg
 *  - Fairmont Empress, Victoria, British Columbia, Canada 06.jpg, Michal Klajban, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Fairmont_Empress,_Victoria,_British_Columbia,_Canada_06.jpg
 *  - Empress Hotel 1/3/4.jpg, Xue Dong, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Empress_Hotel_3.jpg
 *  - Empress Hotel at Night.jpg, Karl Stevens, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Empress_Hotel_at_Night.jpg
 * OSM relation/1371841 (ODbL). Facts: Wikipedia "The Empress (hotel)". No
 * look-only sources. No commercial imagery.
 *
 * Doubts: no OSM building:parts, so the massing of the inner and later
 * wings is read from the outline and photos; the ivy's extent varies by year
 * (2012 photos show far less than 2014); heights photo-scaled; the
 * ivy's piers and spandrels follow the window grid more regularly than the
 * real growth. Window panels on walls another block covers are dropped
 * (dropHidden).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { triangulate } from './chi-aon-center'

// ===========================================================================
// A small château kit (also used by banff-springs-hotel.ts): blocks on any
// four-cornered plan with steep hipped roofs, dormers, gables, chimneys,
// corner turrets, and storeys of windows.

export type XY = [number, number]
/** How high the ivy climbs on a covered wall. */
export let IVY = 11
export type Ch = { D: boolean; wall: Part; trim: Part; roof: Part; cap: Part; win: Part; accent: Part }
export const newCh = (D: boolean): Ch => ({ D, wall: new Part(), trim: new Part(), roof: new Part(), cap: new Part(), win: new Part(), accent: new Part() })

const sub2 = (a: XY, b: XY): XY => [a[0] - b[0], a[1] - b[1]]
const nrm = (v: XY): XY => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l] }

/** A block's plan: centre, unit axis along its length, half-length, half-width. */
export type Blk = { c: XY; u: XY; hl: number; hw: number }
export const rectBlk = (x0: number, x1: number, y0: number, y1: number): Blk =>
  x1 - x0 >= y1 - y0 ? { c: [(x0 + x1) / 2, (y0 + y1) / 2], u: [1, 0], hl: (x1 - x0) / 2, hw: (y1 - y0) / 2 } : { c: [(x0 + x1) / 2, (y0 + y1) / 2], u: [0, 1], hl: (y1 - y0) / 2, hw: (x1 - x0) / 2 }
/** A block between two points along its spine, `w` wide. */
export const spineBlk = (a: XY, b: XY, w: number): Blk => { const d = sub2(b, a), L = Math.hypot(d[0], d[1]); return { c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], u: nrm(d), hl: L / 2, hw: w / 2 } }
export const at = (k: Blk, s: number, t: number): XY => [k.c[0] + k.u[0] * s - k.u[1] * t, k.c[1] + k.u[1] * s + k.u[0] * t]
const corners = (k: Blk, ds = 0, dt = 0): XY[] => [at(k, -k.hl - ds, -k.hw - dt), at(k, k.hl + ds, -k.hw - dt), at(k, k.hl + ds, k.hw + dt), at(k, -k.hl - ds, k.hw + dt)]
const lift = (r: XY[], z: number): V3[] => r.map(([x, y]) => [x, y, z] as V3)

/** A face of a block: side 0..3 = -t (right of u), +s end, +t, -s end. */
export function sideFrame(k: Blk, side: number) {
  const c = corners(k), a = c[side], b = c[(side + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const u = nrm(sub2(b, a)), n: XY = [u[1], -u[0]]
  return { a, u, n, L, P: (s: number, z: number, d = 0.06): V3 => [a[0] + u[0] * s + n[0] * d, a[1] + u[1] * s + n[1] * d, z] }
}

export type BlockOpt = {
  base?: number // top of the stone base course
  bands?: number[] // stone string courses
  rows?: Array<[number, number]> // window rows (sill, head)
  bay?: number // window bay spacing
  ridge: number // roof top (a pointed hip if the slope reaches it first)
  slope?: number // roof rise per metre in
  dormers?: number // dormer spacing on the long sides (0 none)
  dormerScale?: number // dormer size (1: 1.5 m wide)
  ivy?: number // how high a covered wall's ivy climbs (default IVY)
  chimneys?: number // chimney count along the ridge
  roofZ?: number // eave (default: the walls' top)
  skip?: number[] // sides with no windows (party walls)
  wallPart?: (side: number, z: number) => Part // a wall part per side (ivy)
  ground?: number[] // per side: the ground over the block's z = 0; window rows start 0.8 m above it
}
/** A block: walls to `top`, base course, bands, window rows, a steep hipped roof with dormers and chimneys. */
export function block(K: Ch, k: Blk, top: number, o: BlockOpt) { return kitBlock(K, k, top, o) }
function kitBlock(K: Ch, k: Blk, top: number, o: BlockOpt) {
  const r = corners(k)
  for (let side = 0; side < 4; side++) {
    const f = sideFrame(k, side)
    const wp = o.wallPart ? o.wallPart(side, 0) : K.wall
    const bx = f.a[0] + f.u[0] * f.L, by = f.a[1] + f.u[1] * f.L
    // a covered wall (ivy) climbs to IVY; brick above it
    const zi = wp === K.wall ? 0 : Math.min(top, o.ivy ?? IVY)
    if (zi > 0) wp.quad([f.a[0], f.a[1], 0], [bx, by, 0], [bx, by, zi], [f.a[0], f.a[1], zi])
    if (zi < top) K.wall.quad([f.a[0], f.a[1], zi], [bx, by, zi], [bx, by, top], [f.a[0], f.a[1], top])
    if (o.skip?.includes(side)) continue
    const bay = o.bay ?? 3.4, n = Math.max(1, Math.floor((f.L - 1.0) / bay))
    for (const [r0, z1] of o.rows ?? []) for (let i = 0; i < n; i++) {
      if (zi > 0 && z1 < zi && !K.D) continue // the ivy hides the low windows at map scale
      // a row on a side whose ground stands higher starts above that ground (or goes)
      const z0 = o.ground ? Math.max(r0, o.ground[side] + 0.8) : r0
      if (z0 > r0 && z1 - z0 < (K.D ? 1.2 : 2.0)) continue
      const s = (f.L * (i + 0.5)) / n, w = Math.min(1.5, (f.L / n) * 0.45)
      K.win.quad(f.P(s - w / 2, z0), f.P(s + w / 2, z0), f.P(s + w / 2, z1), f.P(s - w / 2, z1))
    }
  }
  const ring = (d: number, z: number) => lift(corners(k, d, d), z)
  if (o.base) { K.trim.loft([ring(0.15, 0), ring(0.15, o.base)]); }
  for (const b of o.bands ?? []) K.trim.loft([ring(0.12, b), ring(0.12, b + 0.4)])
  // cornice
  const eave = o.roofZ ?? top
  K.trim.loft([ring(0.35, eave - 0.6), ring(0.35, eave)])
  K.trim.cap(ring(0.35, eave - 0.6).reverse(), true)
  // the hipped roof: steep slopes in to a ridge (or a point), a flat top if cut by `ridge`
  const slope = o.slope ?? 2.8
  const d = Math.min(k.hw - 0.05, (o.ridge - eave) / slope)
  const zr = eave + d * slope
  const top4 = lift(corners(k, -d, -d), zr)
  const bot4 = ring(0.3, eave)
  K.roof.loft([bot4, top4])
  K.roof.cap(top4, true)
  // dormers on the long sides: small gabled boxes standing on the slope
  if (o.dormers) for (const side of [0, 2]) {
    const f = sideFrame(k, side), n = Math.floor((f.L - 4) / o.dormers)
    for (let i = 0; i < n; i++) {
      const sc = o.dormerScale ?? 1, s = 2 + (f.L - 4) * ((i + 0.5) / n), w = 1.5 * sc, h = 1.6 * sc, zb = eave + 0.2
      const P = (ss: number, z: number, dd: number) => f.P(ss, z, dd)
      const dIn = 1.4 * sc // how far into the slope the dormer reaches
      // front face (wall) with a window, cheeks, a small gable roof
      K.trim.quad(P(s - w / 2, zb, -0.3), P(s + w / 2, zb, -0.3), P(s + w / 2, zb + h, -0.3), P(s - w / 2, zb + h, -0.3))
      K.trim.tri(P(s - w / 2, zb + h, -0.3), P(s + w / 2, zb + h, -0.3), P(s, zb + h + w * 1.1, -0.3))
      K.win.quad(P(s - w / 2 + 0.3, zb + 0.3, -0.24), P(s + w / 2 - 0.3, zb + 0.3, -0.24), P(s + w / 2 - 0.3, zb + h - 0.2, -0.24), P(s - w / 2 + 0.3, zb + h - 0.2, -0.24))
      K.roof.quad(P(s - w / 2 - 0.15, zb + h, -0.2), P(s, zb + h + w * 1.1 + 0.05, -0.2), P(s, zb + h + w * 1.1 + 0.05, -0.3 - dIn - 1), P(s - w / 2 - 0.15, zb + h, -0.3 - dIn))
      K.roof.quad(P(s, zb + h + w * 1.1 + 0.05, -0.2), P(s + w / 2 + 0.15, zb + h, -0.2), P(s + w / 2 + 0.15, zb + h, -0.3 - dIn), P(s, zb + h + w * 1.1 + 0.05, -0.3 - dIn - 1))
      for (const sd of [-1, 1]) K.trim.tri(P(s + (sd * w) / 2, zb, -0.3), P(s + (sd * w) / 2, zb + h, -0.3), P(s + (sd * w) / 2, zb + h, -0.3 - dIn))
    }
  }
  // chimneys: tall brick stacks along the ridge
  for (let i = 0; i < (o.chimneys ?? 0); i++) {
    const s = -k.hl + d + ((2 * (k.hl - d)) * (i + 0.5)) / (o.chimneys ?? 1)
    const [x, y] = at(k, s, 0.6)
    const cz = Math.max(zr, eave + 2) + (K.D ? 2.6 : 2.2)
    box(K.wall, x, y, 0.7, 0.45, zr - 2, cz, k.u)
    box(K.trim, x, y, 0.85, 0.6, cz - 0.3, cz, k.u)
  }
  return { eave, zr }
}

/** An axis-turned box (half-sizes along u and across). */
export function box(p: Part, x: number, y: number, hu: number, hv: number, z0: number, z1: number, u: XY = [1, 0]) {
  const k: Blk = { c: [x, y], u, hl: hu, hw: hv }
  const r = corners(k)
  p.loft([lift(r, z0), lift(r, z1)])
  p.cap(lift(r, z1), true)
}

/** A round corner turret with a tall copper cone and finial. */
export function turret(K: Ch, x: number, y: number, r: number, z0: number, z1: number, tip: number) {
  const n = K.D ? 12 : 8
  const ring = (rr: number, z: number): V3[] => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI; return [x + Math.cos(a) * rr, y + Math.sin(a) * rr, z] as V3 })
  K.wall.loft([ring(r, z0), ring(r, z1)])
  K.trim.loft([ring(r + 0.15, z1 - 0.4), ring(r + 0.15, z1)])
  const base = ring(r + 0.3, z1)
  for (let i = 0; i < n; i++) K.cap.tri(base[i], base[(i + 1) % n], [x, y, tip])
  K.cap.loft([ring(0.08, tip - 0.2), ring(0.03, tip + 1.0)])
}

/** A gable wall rising from the eave on a block's side, centred at s, w wide. */
export function frontGable(K: Ch, k: Blk, side: number, s: number, w: number, eave: number, apex: number, win = true, strip = true) {
  const f = sideFrame(k, side)
  const P = (ss: number, z: number, d: number) => f.P(ss, z, d)
  // the gable: a stone-capped wall standing proud a little, with its roof behind
  // (`strip`: a band of wall under it, hidden 0.1 m behind the block's cornice)
  if (strip) K.wall.quad(P(s - w / 2, eave - 0.6, 0.25), P(s + w / 2, eave - 0.6, 0.25), P(s + w / 2, eave, 0.25), P(s - w / 2, eave, 0.25))
  K.wall.tri(P(s - w / 2, eave, 0.25), P(s + w / 2, eave, 0.25), P(s, apex, 0.25))
  for (const sd of [-1, 1]) {
    const A = P(s + (sd * w) / 2, eave, 0.32), B = P(s, apex + 0.2, 0.32), A2 = P(s + (sd * w) / 2, eave, -4), B2 = P(s, apex + 0.2, -4)
    if (sd < 0) K.roof.quad(A, B, B2, A2); else K.roof.quad(B, A, A2, B2)
  }
  if (win) K.win.quad(P(s - 0.6, eave + 0.6, 0.31), P(s + 0.6, eave + 0.6, 0.31), P(s + 0.6, eave + 2.4, 0.31), P(s - 0.6, eave + 2.4, 0.31))
}

export async function writeLods(id: string, title: string, build: (D: boolean) => Array<{ part: Part; material: MaterialSpec }>, extras: Record<string, unknown>, lowMax = 4500) {
  for (const D of [false, true]) {
    const parts = build(D).filter((p) => p.part.triangles > 0)
    const tris = parts.reduce((t, p) => t + p.part.triangles, 0)
    if (parts.length > 6) throw new Error(`${id}: ${parts.length} materials`)
    if (tris > (D ? 40000 : lowMax)) throw new Error(`${id}${D ? ' detail' : ''}: ${tris} triangles`)
    const glb = writeGlb(title, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras })
    if (glb.length > (D ? 1536 * 1024 : 250_000)) throw new Error(`${id}: ${glb.length} bytes`)
    const f = `${id}${D ? '.detail' : ''}.glb`
    await Bun.write(new URL(`../models/${f}`, import.meta.url).pathname, glb)
    console.log(`models/${f}: ${tris} triangles, ${glb.length} bytes`)
  }
}
export function polyCap(p: Part, r: XY[], z: number) {
  for (const [i, j, k] of triangulate(r)) p.tri([r[i][0], r[i][1], z], [r[j][0], r[j][1], z], [r[k][0], r[k][1], z])
}

// ===========================================================================
// The Empress.

const LNG = -123.3673475, LAT = 48.4218241, BEARING = 8.5

/**
 * Mapterhorn under the hotel (tools/terrain.ts grid -123.3673475 48.4218241
 * 80 10 --bearing 8.5; rows z = -80..80, south +, columns x = -80..80;
 * metres over 5.26). The map stands the model's y = 0 0.3 m under the lowest
 * ground its walls touch, 5.28 m, in the north-west service yard where the
 * customers' driveway (OSM way/669421765) dips to 0.1-0.5 on this table, so
 * the table's values stand 0.29 m higher over y = 0.
 */
const GRID = [
  [2.4, 2.6, 2.6, 1.5, 1.6, 2.5, 3.4, 3.5, 3.5, 3.5, 3.6, 3.7, 3.8, 3.9, 4.2, 4.2, 4.7],
  [2.0, 2.3, 2.5, 2.5, 1.4, 1.9, 2.3, 2.3, 2.9, 3.4, 3.4, 3.4, 3.5, 3.6, 3.8, 4.0, 4.1],
  [1.8, 1.9, 2.1, 2.4, 1.3, 0.3, 0.4, 1.1, 2.2, 2.8, 3.0, 3.3, 3.4, 3.5, 3.5, 3.6, 3.8],
  [1.6, 1.9, 2.1, 2.3, 1.5, 0.5, 0.4, 0.9, 1.9, 2.2, 2.6, 3.1, 3.2, 3.2, 3.3, 3.2, 3.4],
  [1.3, 1.7, 2.0, 2.2, 1.7, 0.6, 0.1, 0.8, 1.4, 1.8, 2.3, 2.7, 3.0, 3.1, 3.1, 3.2, 3.2],
  [1.2, 1.6, 1.9, 2.2, 1.8, 0.7, 0.2, 0.7, 1.1, 1.6, 2.0, 2.5, 2.8, 3.0, 3.0, 2.9, 2.9],
  [1.0, 1.5, 1.7, 2.2, 1.9, 0.8, 0.5, 0.9, 1.1, 1.4, 1.8, 2.3, 2.6, 2.9, 2.8, 2.7, 2.5],
  [0.9, 1.2, 1.6, 2.2, 1.2, 0.9, 0.6, 1.0, 1.1, 1.4, 1.6, 1.9, 2.4, 2.8, 2.7, 2.6, 2.2],
  [0.8, 1.4, 1.9, 2.4, 1.5, 0.9, 0.9, 0.9, 1.1, 1.4, 1.9, 2.2, 2.3, 2.6, 2.7, 2.6, 2.0],
  [0.8, 1.3, 2.0, 2.4, 1.6, 1.6, 1.4, 1.2, 1.4, 1.8, 2.1, 2.3, 2.4, 2.4, 2.7, 2.6, 1.8],
  [0.8, 1.4, 2.0, 2.4, 2.2, 1.9, 1.7, 1.6, 1.7, 2.0, 2.2, 2.4, 2.5, 2.5, 2.6, 2.6, 1.5],
  [0.8, 1.4, 2.0, 2.3, 2.5, 2.3, 2.1, 1.9, 2.0, 2.3, 2.4, 2.6, 2.6, 2.7, 2.7, 2.1, 1.1],
  [0.7, 1.2, 1.9, 2.3, 2.5, 2.5, 2.4, 2.2, 2.4, 2.5, 2.7, 2.7, 2.8, 2.7, 2.6, 2.5, 1.0],
  [0.6, 1.2, 1.8, 2.2, 2.7, 2.6, 2.9, 2.2, 2.3, 2.5, 2.7, 2.8, 2.8, 2.8, 2.8, 2.1, 0.8],
  [0.6, 1.1, 1.8, 2.2, 2.8, 3.4, 3.4, 2.1, 1.8, 2.0, 2.2, 2.6, 3.0, 3.0, 2.8, 1.7, 0.6],
  [0.7, 1.1, 1.9, 2.2, 2.9, 3.1, 3.1, 1.2, 0.9, 0.8, 1.4, 2.4, 2.9, 2.9, 2.6, 1.3, 0.5],
  [0.7, 1.1, 1.5, 1.8, 2.0, 2.2, 1.9, 0.1, 0.0, 0.2, 0.7, 1.2, 2.0, 2.1, 1.5, 0.6, 0.3],
]
/** The ground over the model's y = 0 at a plan point (x east, y north). */
function groundAt(x: number, y: number) {
  const fx = Math.max(0, Math.min(15.999, (x + 80) / 10)), fz = Math.max(0, Math.min(15.999, (-y + 80) / 10))
  const i = Math.floor(fz), j = Math.floor(fx), u = fx - j, v = fz - i
  return 0.29 + GRID[i][j] * (1 - u) * (1 - v) + GRID[i][j + 1] * u * (1 - v) + GRID[i + 1][j] * (1 - u) * v + GRID[i + 1][j + 1] * u * v
}
/**
 * The hotel's ground floor: the harbour terrace, 2.5 m over y = 0 along the
 * 1908 front (the table's 2.2-2.4 at x -50..-40 plus 0.29). Every storey,
 * eave and roof is drawn over the terrace and lifted by this at the end;
 * the walls' feet stay at y = 0, so they run down into the driveway dip and
 * are buried a little elsewhere.
 */
const LIFT = 2.5
/** Per side of a block: the highest ground along that wall over the lifted floor (0 where lower). */
function groundOf(k: Blk): number[] {
  return [0, 1, 2, 3].map((side) => {
    const f = sideFrame(k, side)
    let m = 0
    for (let s = 0; s <= f.L + 0.01; s += Math.max(1, f.L / 20)) m = Math.max(m, groundAt(f.a[0] + f.u[0] * s, f.a[1] + f.u[1] * s) - LIFT)
    return m
  })
}

/** A repeatable 0..1 from an integer. */
const rnd = (i: number) => { const x = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return x - Math.floor(x) }

/**
 * Ivy on one wall of a block, as the photos show it: a layer 0.12 m off the
 * brick, closed at its edges, that climbs the piers between the windows and
 * fills the spandrels between storeys, leaving every window clear with a
 * 0.1 m brick reveal round it. Each pier climbs to its own height (so the
 * top edge is ragged, with tendrils up the piers), the end piers stand in
 * from the corners and stop lower (it thins at the corners), and the
 * spandrels only run up as far as the lower of their two piers. Its front
 * carries tilted normals in patches, so the one ivy material reads in
 * three tones of foliage at map scale. Window rows as the kit draws them
 * on that side (same bays, same ground rule).
 */
function ivyWall(ivy: Part, k: Blk, side: number, o: { climb: number; cap: number; base: number; rows: Array<[number, number]>; bay: number; ground: number; seed: number }, D: boolean) {
  const f = sideFrame(k, side), L = f.L
  const n = Math.max(1, Math.floor((L - 1.0) / o.bay)), w = Math.min(1.5, (L / n) * 0.45)
  const m = 0.1, DEPTH = 0.12, zb = Math.max(o.base, o.ground)
  const rows = o.rows.map(([r0, z1]): [number, number, number] => [r0, Math.max(r0, o.ground + 0.8), z1])
    .filter(([r0, z0, z1]) => !(z0 > r0 && z1 - z0 < (D ? 1.2 : 2.0))).map(([, z0, z1]) => [z0, z1] as [number, number])
  const R = (i: number) => rnd(o.seed * 101 + i)
  const out: V3 = [f.n[0], f.n[1], 0], along: V3 = [f.u[0], f.u[1], 0]
  const tone = (s: number, z: number): V3 => {
    // three foliage tones: facing out, tipped up to the sky (lighter), turned aside and down (darker)
    const t = Math.floor(R(Math.round(s * 1.3) * 31 + Math.round(z * 0.9) * 7) * 3)
    const v: V3 = t === 0 ? out : t === 1 ? [out[0] * 0.55, out[1] * 0.55, 0.83] : [out[0] * 0.6 + along[0] * 0.5, out[1] * 0.6 + along[1] * 0.5, -0.62]
    const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]
  }
  const face = (q: V3[], nn: V3[] | V3) => {
    const N = Array.isArray(nn[0]) ? (nn as V3[]) : [nn as V3, nn as V3, nn as V3, nn as V3]
    ivy.tri(q[0], q[1], q[2], [0, 0], [0, 0], [0, 0], [N[0], N[1], N[2]])
    ivy.tri(q[0], q[2], q[3], [0, 0], [0, 0], [0, 0], [N[0], N[2], N[3]])
  }
  /** A slab from s0 to s1, bottom z0, top z0..: tl at s0, tr at s1; `ends` closes its two ends. */
  const slab = (s0: number, s1: number, z0: number, tl: number, tr: number, ends: boolean, bottom: boolean) => {
    const P = (ss: number, z: number, d: number) => f.P(ss, z, d)
    face([P(s0, z0, DEPTH), P(s1, z0, DEPTH), P(s1, tr, DEPTH), P(s0, tl, DEPTH)], [tone(s0, z0), tone(s1, z0), tone(s1, tr), tone(s0, tl)])
    const ls = Math.hypot(s1 - s0, tr - tl) // the top, sloping with the ragged edge
    face([P(s0, tl, 0), P(s0, tl, DEPTH), P(s1, tr, DEPTH), P(s1, tr, 0)], [(-along[0] * (tr - tl)) / ls, (-along[1] * (tr - tl)) / ls, (s1 - s0) / ls])
    if (bottom) face([P(s0, z0, 0), P(s1, z0, 0), P(s1, z0, DEPTH), P(s0, z0, DEPTH)], [0, 0, -1])
    if (ends) {
      face([P(s0, z0, 0), P(s0, z0, DEPTH), P(s0, tl, DEPTH), P(s0, tl, 0)], [-along[0], -along[1], 0])
      face([P(s1, z0, DEPTH), P(s1, z0, 0), P(s1, tr, 0), P(s1, tr, DEPTH)], [along[0], along[1], 0])
    }
  }
  const sc = (i: number) => (L * (i + 0.5)) / n
  // the piers: n + 1, the end ones in from the corners and lower
  const piers = Array.from({ length: n + 1 }, (_, j) => {
    const edge = j === 0 || j === n
    const s0 = j === 0 ? 0.35 + 0.3 * R(j * 5 + 1) : sc(j - 1) + w / 2 + m
    const s1 = j === n ? L - 0.35 - 0.3 * R(j * 5 + 2) : sc(j) - w / 2 - m
    const h = o.climb * (edge ? 0.5 + 0.25 * R(j * 5 + 3) : 0.78 + 0.4 * R(j * 5 + 3)), lean = 1.6 * (R(j * 5 + 4) - 0.5)
    return { s0, s1, tl: Math.min(o.cap, h + lean), tr: Math.min(o.cap, h - lean) }
  })
  for (const p of piers) slab(p.s0, p.s1, zb, p.tl, p.tr, true, false)
  // the spandrels over each window column, up to the lower of its two piers
  for (let i = 0; i < n; i++) {
    const s0 = piers[i].s1, s1 = piers[i + 1].s0, reach = Math.min(piers[i].tr, piers[i + 1].tl)
    const bands: Array<[number, number]> = []
    let z = zb
    for (const [z0, z1] of rows) { if (z0 - m > z + 0.3) bands.push([z, z0 - m]); z = z1 + m }
    bands.push([z, o.cap])
    for (const [a, b] of bands) {
      if (a + 0.4 > reach) break
      if (b <= reach) { slab(s0, s1, a, b, b, false, a > zb + 0.01); continue }
      // the last one stops short, raggedly
      const tl = Math.max(a + 0.35, reach - 0.9 * R(i * 13 + Math.round(a))), tr = Math.max(a + 0.35, reach - 0.9 * R(i * 17 + Math.round(a) + 1))
      slab(s0, s1, a, tl, tr, false, a > zb + 0.01)
      break
    }
  }
}

/** Drop window panels drawn on a wall that another block covers (party walls): hidden faces. */
function dropHidden(p: Part, blocks: Array<{ k: Blk; top: number }>) {
  const keep = (x: number, y: number, z: number) => !blocks.some(({ k, top }) => {
    const dx = x - k.c[0], dy = y - k.c[1], s = dx * k.u[0] + dy * k.u[1], t = -dx * k.u[1] + dy * k.u[0]
    return Math.abs(s) < k.hl - 0.03 && Math.abs(t) < k.hw - 0.03 && z < top
  })
  const pos: number[] = [], nrm: number[] = [], uv: number[] = []
  for (let t = 0; t < p.pos.length / 9; t++) {
    let cx = 0, cy = 0, cz = 0
    for (let v = 0; v < 3; v++) { cx += p.pos[t * 9 + v * 3] / 3; cz += p.pos[t * 9 + v * 3 + 1] / 3; cy -= p.pos[t * 9 + v * 3 + 2] / 3 }
    if (!keep(cx, cy, cz)) continue
    pos.push(...p.pos.slice(t * 9, t * 9 + 9)); nrm.push(...p.nrm.slice(t * 9, t * 9 + 9)); uv.push(...p.uv.slice(t * 6, t * 6 + 6))
  }
  p.pos = pos; p.nrm = nrm; p.uv = uv
}

function build(D: boolean): Array<{ part: Part; material: MaterialSpec }> {
  const K = newCh(D)
  const ivy = new Part()
  /**
   * The kit's block, with each side's rows over its own ground and the
   * chimneys drawn here: the kit's brick stack runs up to its stone cap's
   * top, so the two tops are coplanar and flicker; here the stack stops
   * under the cap and has no top of its own.
   */
  const blocks: Array<{ k: Blk; top: number }> = []
  const block = (K: Ch, k: Blk, top: number, o: BlockOpt) => {
    blocks.push({ k, top })
    const r = kitBlock(K, k, top, { ...o, chimneys: 0, ground: groundOf(k) })
    const n = o.chimneys ?? 0, d = (r.zr - r.eave) / (o.slope ?? 2.8)
    for (let i = 0; i < n; i++) {
      const s = -k.hl + d + ((2 * (k.hl - d)) * (i + 0.5)) / n
      const [x, y] = at(k, s, 0.6)
      const cz = Math.max(r.zr, r.eave + 2) + (K.D ? 2.6 : 2.2)
      const ring = (z: number): V3[] => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).map(([a, b]) => [...at(k, s + a * 0.7, 0.6 + b * 0.45), z] as V3)
      K.wall.loft([ring(r.zr - 2), ring(cz - 0.3)])
      box(K.trim, x, y, 0.85, 0.6, cz - 0.3, cz, k.u)
    }
    return r
  }
  const rows = (top: number): Array<[number, number]> => {
    const out: Array<[number, number]> = []
    if (D) for (let z = 1.2; z < top - 2.5; z += 3.1) out.push([z, z + 1.8])
    else for (let z = 1.2; z < top - 4; z += 6.2) out.push([z, z + 4.8])
    return out
  }
  const std = (top: number, ridge: number, extra: Partial<BlockOpt> = {}): BlockOpt => ({ base: 1.2, bands: [top - 3.2], rows: rows(top), ridge, dormers: D ? 2.8 : 7, chimneys: D ? 5 : 2, bay: D ? 2.6 : 3.4, ...extra })

  // ---- the 1908 harbour range and its end pavilions
  const W = rectBlk(-46.7, -26.0, -41.0, -9.5)
  block(K, W, 22, std(22, 30.5, { slope: 3.2, dormers: D ? 3.2 : 4.4, dormerScale: 1.6 }))
  // ivy on the harbour (west) front of the 1908 range, to about 15 m
  ivyWall(ivy, W, 2, { climb: 15, cap: 18.4, base: 1.2, rows: rows(22), bay: D ? 2.6 : 3.4, ground: groundOf(W)[2], seed: 1 }, D)
  // the main body behind
  block(K, rectBlk(-26.0, -12.1, -51.8, 4.0), 22, std(22, 30, { skip: [1, 3] }))
  // the two pavilions: taller, with steep pyramidal roofs, gables and turrets
  for (const [y0, y1] of [[-51.9, -41.0], [-9.5, 1.5]]) {
    const P = rectBlk(-46.9, -33.5, y0, y1)
    const r = block(K, P, 27, std(27, 48, { slope: 4.2, dormers: 0, chimneys: D ? 2 : 1 }))
    // their harbour faces' ivy, to about 16 m
    ivyWall(ivy, P, 3, { climb: 16, cap: 23.4, base: 1.2, rows: rows(27), bay: D ? 2.6 : 3.4, ground: groundOf(P)[3], seed: y0 < -45 ? 2 : 3 }, D)
    // a big gable on the harbour face, and copper-capped turrets at the outer corners
    frontGable(K, P, 3, P.hw, 7.0, r.eave, r.eave + 8.5, true, false)
    for (const yy of [y0, y1]) for (const xx of [-46.9, -33.5]) turret(K, xx, yy, 1.4, 19, 29, 37)
  }
  // ---- the south entrance block and conservatory (low)
  block(K, rectBlk(-41.3, -26.2, -56.0, -51.8), 6, { ridge: 6.3, rows: [[1.0, 4.2]], bay: 3.2 })
  block(K, rectBlk(-36.3, -31.0, -64.7, -56.0), 6, { ridge: 6.3, rows: [[1.0, 4.2]], bay: 3.2 })
  // ---- the 1910-14 south-east wing and the east block
  block(K, rectBlk(-12.1, 4.4, -76.8, -38.3), 21, std(21, 32))
  block(K, rectBlk(-12.1, 17.9, -38.3, 21.2), 21, std(21, 32))
  // ---- the north-west annex and links
  block(K, rectBlk(-42.3, -18.6, 13.4, 36.1), 19, std(19, 30))
  block(K, rectBlk(-41.6, -8.7, 1.5, 5.5), 17, { ridge: 17.3, rows: rows(17) })
  block(K, rectBlk(-18.6, -8.7, 4.0, 21.2), 19, std(19, 25))
  // ---- the north centre and the angled 1929 wing
  block(K, rectBlk(-9.8, 14.7, 21.2, 45.0), 21, std(21, 32))
  block(K, spineBlk([-11.2, 66.5], [48.4, 47.0], 20.5), 21, std(21, 33))
  block(K, rectBlk(-21.3, -9.8, 41.6, 57.4), 18, { ridge: 18.3, rows: rows(18) })
  // the central gables on the harbour range (photos: three steep gables)
  for (const s of [8.0, 15.75, 23.5]) frontGable(K, W, 2, s, 5.0, 22, 30, true, false)

  dropHidden(K.win, blocks)

  // onto the terrace: everything above the walls' feet goes up by LIFT
  for (const part of [K.wall, K.trim, K.roof, K.cap, K.win, ivy]) for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] > 0.001) part.pos[i] += LIFT

  const lit = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : 0.55)
  return [
    { part: K.wall, material: { ...finish('empress-brick', 0x8c5d50), floodlight: lit } },
    { part: K.trim, material: { ...finish('sandstone-trim', 0xd9d0c0), floodlight: lit } },
    { part: K.roof, material: finish('slate-roof', 0x5d6467) },
    { part: K.cap, material: finish('copper-patina', 0x86c0ab) },
    { part: K.win, material: { name: 'window', color: 0x64798a, roughness: 0.35 } },
    { part: ivy, material: { ...finish('ivy', 0x5f8c45, 0.95), floodlight: lit } },
  ]
}

if (import.meta.main) await writeLods('victoria-fairmont-empress', 'Fairmont Empress', build, { bearing: BEARING, elevation: 0, height: 38.5 + LIFT, anchor: [LNG, LAT] })
