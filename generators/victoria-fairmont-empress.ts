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
 * ring. Elevation 0 (the site is within 3 m, tools/terrain.ts).
 *
 * Identity (photos below):
 *  1. The harbour front: a seven-storey brick-and-stone range between two
 *     taller pavilions with very steep hipped roofs, big stepped gables on
 *     their harbour faces and copper-capped turrets at their corners, three
 *     steep gables over the centre (Another Believer 10/14, Adam Jones).
 *  2. The ivy over the lower harbour walls: a dark ivy green up to about the
 *     two-thirds of the wall (15-16 m) on the harbour faces of the centre range
 *     and pavilions
 *     (Adam Jones 2014; Karl Stevens's night photo).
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
 * copper #86c0ab (to pair with victoria-bc-parliament), ivy #4f6845. Night:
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
 * (2012 photos show far less than 2014); heights photo-scaled; the low
 * model's ivy walls carry no windows (the ivy hides them at map scale).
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
}
/** A block: walls to `top`, base course, bands, window rows, a steep hipped roof with dormers and chimneys. */
export function block(K: Ch, k: Blk, top: number, o: BlockOpt) {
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
    for (const [z0, z1] of o.rows ?? []) for (let i = 0; i < n; i++) {
      if (zi > 0 && z1 < zi && !K.D) continue // the ivy hides the low windows at map scale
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
export function frontGable(K: Ch, k: Blk, side: number, s: number, w: number, eave: number, apex: number, win = true) {
  const f = sideFrame(k, side)
  const P = (ss: number, z: number, d: number) => f.P(ss, z, d)
  // the gable: a stone-capped wall standing proud a little, with its roof behind
  K.wall.quad(P(s - w / 2, eave - 0.6, 0.25), P(s + w / 2, eave - 0.6, 0.25), P(s + w / 2, eave, 0.25), P(s - w / 2, eave, 0.25))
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

function build(D: boolean): Array<{ part: Part; material: MaterialSpec }> {
  const K = newCh(D)
  const ivy = new Part()
  const rows = (top: number): Array<[number, number]> => {
    const out: Array<[number, number]> = []
    if (D) for (let z = 1.2; z < top - 2.5; z += 3.1) out.push([z, z + 1.8])
    else for (let z = 1.2; z < top - 4; z += 6.2) out.push([z, z + 4.8])
    return out
  }
  // ivy on the harbour (west) front of the 1908 range: the lower walls
  const std = (top: number, ridge: number, extra: Partial<BlockOpt> = {}): BlockOpt => ({ base: 1.2, bands: [top - 3.2], rows: rows(top), ridge, dormers: D ? 2.8 : 7, chimneys: D ? 5 : 2, bay: D ? 2.6 : 3.4, ...extra })

  // ---- the 1908 harbour range and its end pavilions
  const W = rectBlk(-46.7, -26.0, -41.0, -9.5)
  block(K, W, 22, std(22, 30.5, { wallPart: (s) => (s === 2 ? ivy : K.wall), ivy: 15, slope: 3.2, dormers: D ? 3.2 : 4.4, dormerScale: 1.6 }))
  // the main body behind
  block(K, rectBlk(-26.0, -12.1, -51.8, 4.0), 22, std(22, 30, { skip: [1, 3] }))
  // the two pavilions: taller, with steep pyramidal roofs, gables and turrets
  for (const [y0, y1] of [[-51.9, -41.0], [-9.5, 1.5]]) {
    const P = rectBlk(-46.9, -33.5, y0, y1)
    const r = block(K, P, 27, std(27, 48, { slope: 4.2, dormers: 0, ivy: 16, chimneys: D ? 2 : 1, wallPart: (s) => (s === 3 ? ivy : K.wall) }))
    // a big gable on the harbour face, and copper-capped turrets at the outer corners
    frontGable(K, P, 3, P.hw, 7.0, r.eave, r.eave + 8.5)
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
  for (const s of [8.0, 15.75, 23.5]) frontGable(K, W, 2, s, 5.0, 22, 30)

  const lit = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : 0.55)
  return [
    { part: K.wall, material: { ...finish('empress-brick', 0x8c5d50), floodlight: lit } },
    { part: K.trim, material: { ...finish('sandstone-trim', 0xd9d0c0), floodlight: lit } },
    { part: K.roof, material: finish('slate-roof', 0x5d6467) },
    { part: K.cap, material: finish('copper-patina', 0x86c0ab) },
    { part: K.win, material: { name: 'window', color: 0x64798a, roughness: 0.35 } },
    { part: ivy, material: { ...finish('ivy', 0x4f6845, 0.95), floodlight: lit } },
  ]
}

if (import.meta.main) await writeLods('victoria-fairmont-empress', 'Fairmont Empress', build, { bearing: BEARING, elevation: 0, height: 38.5, anchor: [LNG, LAT] })
