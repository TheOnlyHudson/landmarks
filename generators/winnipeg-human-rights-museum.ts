/**
 * Canadian Museum for Human Rights (85 Israel Asper Way, The Forks; Antoine
 * Predock, 2008-14) — procedural geometry, CC0-1.0, no textures.
 * bun generators/winnipeg-human-rights-museum.ts
 *
 * Writes two levels of detail in one frame:
 *  - models/winnipeg-human-rights-museum.glb, the low model (budget 5,000);
 *  - models/winnipeg-human-rights-museum.detail.glb, drawn from zoom 16: the
 *    glass cloud in finer facets with its mullion bands, the Tower of Hope's
 *    open steel crown with its rings and diagonals, slit windows in the
 *    stone, and the roots' terraced stairs.
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * centroid of the OSM outline way/131229325 (49.8907430, -97.1309654),
 * bearing 0.
 *
 * Identity, in order: the glass "cloud", a swirling shell of light blue
 * glass in overlapping, outward-leaning layers wrapping the west and the
 * middle of the building, in four tall bands standing almost as high as
 * the stone core, their top edge curving over the flat roof; the Tower of Hope, a slender tapering blue glass
 * shaft rising from it to an open steel crown at 100 m, lit at night; the
 * rough Tyndall-stone "mountain" masses on the north-east and the stone
 * "roots", sloping grass-topped wings with stone walls reaching out to the
 * ground on every side.
 *
 * Evidence
 *  - plan and heights: OSM, all tagged: outline way/131229325 (8 levels,
 *    limestone); the glass body way/131229326 (57 m, glass); the tower
 *    way/306556703 (57-80 m, a hexagon 13 m across; roof to 100 m) and its
 *    glass base way/1383041213 (65 m); the stone masses way/308812811 and
 *    way/308812812 (57 m), way/308812813 (9 levels, drawn 60 m),
 *    way/308812814 (54 m, skillion), way/308812815 (38 m), way/1381564357
 *    (48 m), way/1381564362 (45 m), way/295122849 (18 m); the roots, sloping
 *    skillion parts way/1381564358 (14 m), way/1381564359 (17 m),
 *    way/1381564360 (16 m), way/1381564361 (30 m), way/1382370277 (24 m);
 *    the south entrance block way/250706846 and canopy way/1383041214.
 *  - published: Tower of Hope 100 m (Wikipedia "Canadian Museum for Human
 *    Rights"); Tyndall stone roots, a glass cloud of about 1,300 panes,
 *    the tower lit at night.
 *  - terrain: Mapterhorn z15 is flat (within 3 m); the roots' grass berms
 *    are part of the building, drawn here.
 *  - colours: the cloud a pale silvery blue-green glass (#b9d5d7) with
 *    light mullion lines, the tower a deeper blue (#4a83b6), the Tyndall
 *    stone a pale cool grey-buff (#dcd7c8), from Soloviev and Linsdell.
 *  - photos: the cloud's layered, outward-leaning glass bands, the tower's
 *    glass shaft and steel crown and the roots from Quintin Soloviev's
 *    aerial (2024, from the west) and Robert Linsdell's views from the
 *    north-east; the night look from Ethan Sahagun's photos.
 *  - estimated: the cloud's section (it leans out from about 9 m and is
 *    drawn in four swirling bands, each turned a few degrees, to 56-67 m, the top edge curving over the roof at 52 m); the
 *    tower's taper (glass to 86 m, the steel crown to 100 m); the roots'
 *    slopes rise toward the building's middle.
 *
 * Night: the cloud (`window-3`) and the tower (`window-2`) glow, the steel
 * crown and the stone are floodlit (_FLOODLIGHT).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Canadian Museum for Human Rights (Winnipeg, MB).jpg, Quintin Soloviev,
 *    CC BY 4.0
 *  - Canadian Museum for Human Rights, The Forks, Winnipeg (502209), (501337),
 *    (501436), (502201) .jpg, Robert Linsdell, CC BY 2.0
 *  - Canadian Museum for Human Rights at night, and ... skyline at night,
 *    Ethan Sahagun, CC BY 4.0
 *  - Human Rights Museum from the Esplanade Riel.jpg, Samsmachado, CC BY 3.0
 *  - CMHR - Canadian Museum for Human Rights (16763497237).jpg, Erik Araújo,
 *    CC BY-SA 2.0
 *  - Canadian Museum for Human Rights.2.jpg, Milorad Dimić, CC BY-SA 4.0
 * No commercial imagery, no 3D tiles; no lidar in Canada.
 *
 * Doubts: the cloud's real geometry is a free-form of curved glass the
 * bands only approximate; OSM's tower heights (80 m, roof to 100 m) are
 * read as the glass to 86 m and the crown to the published 100 m; the
 * slope direction of OSM's skillion roots is not tagged and is taken as
 * rising toward the core.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant, type Swatch } from './palette'
import { type XY, walls, cap, inset, triangulate, panel } from './chi-aon-center'
import { member } from './brisbane-story-bridge'

const ID = 'winnipeg-human-rights-museum'
const ANCHOR: [number, number] = [49.8907430, -97.1309654]
const BEARING = 0

// OSM rings below were read about (-97.1309383, 49.8905897); move them to the anchor
const S = (r: number[][]): XY[] => r.map(([x, y]) => [x + 1.95, y - 16.95] as XY)

const litStone = (p: V3, n: V3) => (n[2] < 0.6 && p[2] > 2 ? 0.6 : 0)
const STONE = { ...finish('cmhr-tyndall', 0xdcd7c8), floodlight: litStone }
const GRASS = finish('cmhr-roof-grass', 0x98a67c)
const CLOUD = windowVariant(3, 0xb9d5d7)
const TOWER = windowVariant(2, 0x4a83b6)
const STEEL = { ...finish('cmhr-steel', 0xc8ccd0), floodlight: () => 1 }
const ROOF = { ...PALETTE.roof, color: 0xcdd1d1 }

type Q = { stone: Part; grass: Part; cloud: Part; tower: Part; steel: Part; roof: Part }

const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const ccw = (r: XY[]) => (area(r) > 0 ? r : [...r].reverse())

const CORE: XY = [9.9, -4.0] // the building's middle, toward which the roots rise

/** A stone mass with a flat roof, or sloping from zLow to zHigh toward CORE (skillion). */
function mass(q: Q, r0: XY[], z1: number, zLow = z1, top: Part = q.roof, lean = 0) {
  const r = ccw(r0)
  if (lean > 0 && zLow === z1) {
    // a battered stone mass: walls leaning in by `lean` to a smaller flat top
    const t = inset(r, lean)
    walls(q.stone, r, 0, z1, t)
    cap(top, t, z1)
    return
  }
  const d = r.map((p) => Math.hypot(p[0] - CORE[0], p[1] - CORE[1]))
  const dmin = Math.min(...d), dmax = Math.max(...d)
  const zAt = (i: number) => (dmax - dmin < 1e-6 ? z1 : zLow + (z1 - zLow) * ((dmax - d[i]) / (dmax - dmin)))
  for (let i = 0; i < r.length; i++) {
    const j = (i + 1) % r.length
    q.stone.quad([r[i][0], r[i][1], 0], [r[j][0], r[j][1], 0], [r[j][0], r[j][1], zAt(j)], [r[i][0], r[i][1], zAt(i)])
  }
  for (const [a, b, c] of triangulate(r)) top.tri([r[a][0], r[a][1], zAt(a)], [r[b][0], r[b][1], zAt(b)], [r[c][0], r[c][1], zAt(c)])
}

/** Resample a closed ring to n points evenly by length. */
function resample(r: XY[], n: number): XY[] {
  const L: number[] = [0]
  for (let i = 1; i <= r.length; i++) { const a = r[i - 1], b = r[i % r.length]; L.push(L[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])) }
  const tot = L[r.length], out: XY[] = []
  for (let k = 0; k < n; k++) {
    const s = (tot * k) / n
    let i = 1
    while (L[i] < s) i++
    const t = (s - L[i - 1]) / (L[i] - L[i - 1] || 1), a = r[i - 1], b = r[i % r.length]
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
  }
  return out
}

function build(D: boolean): Array<{ part: Part; material: Swatch }> {
  const q: Q = { stone: new Part(), grass: new Part(), cloud: new Part(), tower: new Part(), steel: new Part(), roof: new Part() }

  // ---- the roots: sloping grass-topped stone wings ----
  const roots: [number[][], number, number][] = [
    [[[-71.2, 10.4], [-69.2, 2.1], [-55.3, -0.8], [-25.2, -0.2], [-30.4, 7.3], [-33.0, 17.5]], 14, 1.6],
    [[[-17.7, -7.5], [-4.9, -14.8], [3.1, -16.0], [2.2, -16.9], [1.1, -18.0], [-1.7, -20.9], [-20.1, -37.6], [-43.3, -51.5], [-46.4, -49.5]], 17, 1.6],
    [[[21.2, -17.1], [44.6, -15.6], [42.5, -22.5], [35.4, -34.2], [24.7, -51.8], [15.7, -53.8], [19.3, -32.9], [21.0, -18.6]], 16, 1.6],
    [[[-74.1, 35.8], [-78.7, 48.7], [-54.1, 55.2], [19.4, 65.6], [22.8, 63.7], [6.3, 47.0], [3.5, 55.2], [-12.0, 56.0], [-12.5, 50.1], [-25.2, 50.3], [-25.3, 44.4], [-32.1, 44.4], [-32.8, 34.3]], 30, 1.8],
    [[[21.2, -17.1], [44.6, -15.6], [47.9, -2.7], [53.3, 18.2], [44.7, -4.4], [34.8, -13.5]], 24, 16],
  ]
  for (const [r, h, lo] of roots) mass(q, S(r), h, lo, q.grass)

  // ---- the stone mountain on the north-east ----
  const stones: [number[][], number, number?][] = [
    [[[6.3, 47.0], [22.8, 63.7], [37.7, 55.1], [46.4, 42.7], [54.3, 31.3], [53.7, 24.3], [53.0, 24.8], [53.4, 30.8], [45.9, 41.4], [40.1, 49.0], [34.6, 50.3], [32.1, 50.9], [11.7, 43.5], [7.2, 44.1], [4.7, 36.8], [-10.5, 37.2], [-10.4, 50.1], [-12.5, 50.1], [-12.0, 56.0], [3.5, 55.2]], 38],
    [[[8.8, 25.1], [7.7, 36.8], [4.7, 36.8], [7.2, 44.1], [11.7, 43.5], [29.1, 41.1], [24.0, 32.8], [29.3, 28.3], [44.5, 40.4], [50.7, 31.0], [49.3, 27.3], [19.3, 25.6], [10.6, 25.2]], 57],
    [[[-25.2, 50.3], [-25.3, 44.4], [-25.4, 37.4], [-10.5, 37.2], [-10.4, 50.1], [-12.5, 50.1]], 57],
    [[[10.6, 25.2], [10.4, 33.4], [19.2, 33.7], [19.3, 25.6]], 60],
    [[[44.5, 40.4], [45.9, 41.4], [40.1, 49.0], [34.6, 50.3], [29.1, 41.1], [24.0, 32.8], [29.3, 28.3]], 54, 48],
    [[[29.1, 41.1], [34.6, 50.3], [32.1, 50.9], [11.7, 43.5]], 48],
    [[[49.3, 27.3], [53.0, 24.8], [53.4, 30.8], [50.7, 31.0]], 45],
    [[[46.4, 42.7], [54.3, 31.3], [54.5, 49.0]], 18],
    [[[-1.7, -20.9], [5.6, -24.2], [13.9, -28.0], [15.1, -22.1], [15.3, -18.4], [1.1, -18.0]], 6],
  ]
  for (const [r, h, lo] of stones) mass(q, S(r), h, lo ?? h, q.roof, h > 30 ? 2.2 : 0)
  if (D) {
    // coursing: shallow stone bands every 4 m up the mountain's walls
    for (const [r, h] of stones.slice(0, 4)) {
      const rr = ccw(S(r))
      for (let z = 4; z < h - 2; z += 4) {
        const lean = (2.2 * z) / h
        walls(q.stone, inset(rr, lean - 0.15), z, z + 0.4, inset(rr, lean + 0.0))
      }
    }
    // the great stairs up the south-west root (Soloviev's aerial): steps as blocks
    for (let k = 0; k < 24; k++) {
      const t0 = k / 24, t1 = (k + 1) / 24
      const a: XY = [-41.4 + (-12.5 + 41.4) * t0, -66.5 + (-31.0 + 66.5) * t0], b: XY = [-41.4 + (-12.5 + 41.4) * t1, -66.5 + (-31.0 + 66.5) * t1]
      const nx = -(b[1] - a[1]), ny = b[0] - a[0], nl = Math.hypot(nx, ny), w = 4.5
      const off: XY = [(nx / nl) * w, (ny / nl) * w]
      const z = 0.7 * (k + 1)
      const r: XY[] = ccw([a, b, [b[0] + off[0], b[1] + off[1]], [a[0] + off[0], a[1] + off[1]]])
      walls(q.stone, r, z - 0.7, z)
      cap(q.stone, r, z)
    }
    // slit windows in the stone: tall narrow panels on the mountain's long faces
    for (const [r, h] of stones.slice(0, 3)) {
      const rr = ccw(S(r))
      for (let i = 0; i < rr.length; i++) {
        const a = rr[i], b = rr[(i + 1) % rr.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
        if (L < 9) continue
        for (let s = 3; s < L - 2; s += 5.5) panel(q.cloud, a, b, s, s + 0.7, 12, h - 6, 0.05)
      }
    }
  }

  // ---- the glass cloud: three swirling, outward-leaning bands over the glass body ----
  const body = ccw(S([[44.7, -4.4], [34.8, -13.5], [21.2, -17.1], [2.2, -16.9], [-4.9, -14.8], [-17.7, -7.5], [-25.2, -0.2], [-30.4, 7.3], [-33.0, 17.5], [-32.9, 26.4], [-32.8, 34.3], [-32.1, 44.4], [-25.3, 44.4], [-25.4, 37.4], [-10.5, 37.2], [4.7, 36.8], [7.7, 36.8], [8.8, 25.1], [19.3, 25.6], [49.3, 27.3], [56.6, 22.5], [53.3, 18.2]]))
  const N = D ? 120 : 52
  const ring = resample(body, N)
  const c: XY = [ring.reduce((s, p) => s + p[0], 0) / N, ring.reduce((s, p) => s + p[1], 0) / N]
  // each band's edges tilt around the building (amplitude A, phase ph), so the layers swirl
  let A = 0, PH = 0
  const tf = (k: number, deg: number, z: number): V3[] => {
    const a = (deg * Math.PI) / 180, co = Math.cos(a), si = Math.sin(a)
    return ring.map(([x, y]) => {
      const dx = (x - c[0]) * k, dy = (y - c[1]) * k, th = Math.atan2(y - c[1], x - c[0])
      return [c[0] + dx * co - dy * si, c[1] + dx * si + dy * co, z + A * Math.sin(th - PH)] as V3
    })
  }
  // the core behind the glass, from the ground (stone) to the roots' level, and the recessed
  // inner glass wall the bands sweep around (seen between their tilted edges)
  walls(q.stone, ring, 0, 9)
  walls(q.cloud, tf(0.84, 0, 0).map(([x, y]) => [x, y] as XY), 9, 52)
  // each band: [z0, z1, scale at bottom, scale at top, turn at bottom, turn at top]
  const bands: [number, number, number, number, number, number, number, number][] = [
    [9, 22, 0.86, 1.08, -6, -2, 3.5, 0.4],
    [20, 34, 0.92, 1.12, 3, 7, -4.5, 1.6],
    [32, 46, 0.96, 1.13, -2, 3, 4.0, 3.0],
    [44, 62, 0.98, 1.07, 4, 1, 5.5, 4.4],
  ]
  for (const [z0, z1, k0, k1, t0, t1, amp, ph] of bands) {
    A = amp; PH = ph
    const steps = D ? 6 : 3
    const rings: V3[][] = []
    for (let s = 0; s <= steps; s++) {
      const u = s / steps, bulge = Math.sin(Math.PI * u) * 0.06
      rings.push(tf(k0 + (k1 - k0) * u + bulge, t0 + (t1 - t0) * u, z0 + (z1 - z0) * u))
    }
    q.cloud.loft(rings)
    // the band's lower lip, a ledge facing down where it overhangs the band below
    const lip = tf(k0 - 0.06, t0, z0)
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N
      q.cloud.quad(rings[0][j], rings[0][i], lip[i], lip[j])
    }
    if (!D) {
      // one pale mullion line round each band
      const u = 0.5, k = k0 + (k1 - k0) * u + 0.06 + 0.006
      q.steel.loft([tf(k, t0 + (t1 - t0) * u, z0 + (z1 - z0) * u), tf(k, t0 + (t1 - t0) * u, z0 + (z1 - z0) * u + 0.5)])
    }
    if (D) {
      // mullion bands: pale horizontal lines around each band
      for (const u of [0.2, 0.4, 0.6, 0.8]) {
        const r1 = tf(k0 + (k1 - k0) * u + Math.sin(Math.PI * u) * 0.06 + 0.004, t0 + (t1 - t0) * u, z0 + (z1 - z0) * u)
        const r2 = tf(k0 + (k1 - k0) * u + Math.sin(Math.PI * u) * 0.06 + 0.004, t0 + (t1 - t0) * u, z0 + (z1 - z0) * u + 0.35)
        q.steel.loft([r1, r2])
      }
    }
  }
  A = 0
  // the cloud's roof
  {
    const top = tf(1.0, 1, 52).map(([x, y]) => [x, y] as XY)
    cap(q.roof, top, 52)
  }

  // ---- the Tower of Hope ----
  {
    const hex = S([[10.9, 20.2], [19.6, 20.6], [21.4, 16.1], [19.0, 9.6], [12.3, 8.7], [8.0, 14.6]])
    const hc: XY = [hex.reduce((s, p) => s + p[0], 0) / 6, hex.reduce((s, p) => s + p[1], 0) / 6]
    const sc = (k: number, z: number): V3[] => ccw(hex).map(([x, y]) => [hc[0] + (x - hc[0]) * k, hc[1] + (y - hc[1]) * k, z] as V3)
    // the glass base block beside it, to 65 m
    mass(q, S([[10.9, 20.2], [10.6, 25.2], [19.3, 25.6], [19.6, 20.6]]), 65, 50, q.tower)
    // the glass shaft, tapering from 1.0 at 50 m to 0.62 at 86 m, a slanted top
    q.tower.loft([sc(1.0, 50), sc(0.86, 70), sc(0.62, 86)])
    cap(q.roof, sc(0.62, 86).map(([x, y]) => [x, y] as XY), 86)
    // the open steel crown, 86-100 m: six tapering masts, rings and diagonals
    const lo = sc(0.62, 86), hi = sc(0.3, 100)
    const w = D ? 0.45 : 0.7
    for (let i = 0; i < 6; i++) member(q.steel, lo[i], hi[i], w, w, [0, 0, 1])
    const rings = D ? [89, 92.5, 96] : [92]
    for (const z of rings) {
      const t = (z - 86) / 14, r = lo.map((p, i) => [p[0] + (hi[i][0] - p[0]) * t, p[1] + (hi[i][1] - p[1]) * t, z] as V3)
      for (let i = 0; i < 6; i++) member(q.steel, r[i], r[(i + 1) % 6], w * 0.8, w * 0.8, [0, 0, 1])
    }
    if (D) for (let i = 0; i < 6; i++) member(q.steel, lo[i], [(hi[(i + 1) % 6][0] + lo[(i + 1) % 6][0]) / 2, (hi[(i + 1) % 6][1] + lo[(i + 1) % 6][1]) / 2, 93], 0.3, 0.3, [0, 0, 1])
  }

  return [
    { part: q.stone, material: STONE },
    { part: q.grass, material: GRASS },
    { part: q.cloud, material: CLOUD },
    { part: q.tower, material: TOWER },
    { part: q.steel, material: STEEL },
    { part: q.roof, material: ROOF },
  ]
}

async function write(file: string, parts: { part: Part; material: Swatch }[], maxTri: number, maxBytes: number) {
  const used = parts.filter((x) => x.part.triangles > 0)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb('Canadian Museum for Human Rights', used, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(false), 5000, 250_000)
  await write(`${ID}.detail.glb`, build(true), 40_000, 1536 * 1024)
}
