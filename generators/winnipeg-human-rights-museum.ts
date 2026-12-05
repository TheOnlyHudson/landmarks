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
 *
 * Flicker and hollowness fixes: the steel mullion lines lay 0.004 of the
 * radius (a few cm) off the glass; they are now solid chamfered rings
 * 0.2 m out, three a band on the detail model (none on the low model,
 * within its 250 KB), left out where the bands cross or a facet runs
 * radially. The cloud's edge along the tower's glass base is drawn 2.6 m
 * inside the base, which the bands crossed almost flat. The bands were
 * open shells you could see into and through: each is now closed, its
 * bottom ring capped facing down and its top ring capped (the top band
 * runs in to a low glass wall round the roof, 1 m inside the band, and
 * the roof is drawn out to it); the stone core under the cloud got its top
 * at 9 m. The battered stone masses lean only as far as their ring takes
 * without folding (safeLean); the first mass's thin east strip is its own
 * block (it was inside out). The crown's masts are capped.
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
    // a battered stone mass: walls leaning in by `lean` (as much of it as the
    // ring takes without its narrow parts folding over) to a smaller flat top
    const t = inset(r, safeLean(r, lean))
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

/**
 * The largest lean up to `lean` whose inset ring keeps every edge running
 * the way it did and still triangulates whole: a deeper inset folds a narrow
 * part of the ring over itself, which turned the walls there inside out and
 * left holes in the top.
 */
function safeLean(r: XY[], lean: number): number {
  for (let l = lean; l > 0.05; l -= 0.1) {
    const t = inset(r, l)
    const ok = t.every((p, i) => { const j = (i + 1) % t.length; return (t[j][0] - p[0]) * (r[j][0] - r[i][0]) + (t[j][1] - p[1]) * (r[j][1] - r[i][1]) > 0 })
    const tri = triangulate(t).reduce((a, [i, j, k]) => a + Math.abs(area([t[i], t[j], t[k]])), 0)
    if (ok && area(t) > 0 && Math.abs(tri - area(t)) < 0.01 * area(t)) return l
  }
  return 0
}

const mid3 = (a: V3, b: V3): V3 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]
/** Distance from point p to triangle v. */
function distTri(p: V3, v: V3[]): number {
  const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
  const ab = sub3(v[1], v[0]), ac = sub3(v[2], v[0]), ap = sub3(p, v[0])
  const d1 = dot3(ab, ap), d2 = dot3(ac, ap)
  if (d1 <= 0 && d2 <= 0) return Math.hypot(...ap)
  const bp = sub3(p, v[1]), d3 = dot3(ab, bp), d4 = dot3(ac, bp)
  if (d3 >= 0 && d4 <= d3) return Math.hypot(...bp)
  const vc = d1 * d4 - d3 * d2
  if (vc <= 0 && d1 >= 0 && d3 <= 0) { const t = d1 / (d1 - d3); return Math.hypot(...sub3(p, [v[0][0] + ab[0] * t, v[0][1] + ab[1] * t, v[0][2] + ab[2] * t])) }
  const cp = sub3(p, v[2]), d5 = dot3(ab, cp), d6 = dot3(ac, cp)
  if (d6 >= 0 && d5 <= d6) return Math.hypot(...cp)
  const vb = d5 * d2 - d1 * d6
  if (vb <= 0 && d2 >= 0 && d6 <= 0) { const t = d2 / (d2 - d6); return Math.hypot(...sub3(p, [v[0][0] + ac[0] * t, v[0][1] + ac[1] * t, v[0][2] + ac[2] * t])) }
  const va = d3 * d6 - d5 * d4
  if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) { const t = (d4 - d3) / (d4 - d3 + (d5 - d6)); return Math.hypot(...sub3(p, [v[1][0] + (v[2][0] - v[1][0]) * t, v[1][1] + (v[2][1] - v[1][1]) * t, v[1][2] + (v[2][2] - v[1][2]) * t])) }
  const den = 1 / (va + vb + vc), b2 = vb * den, c2 = vc * den
  return Math.hypot(...sub3(p, [v[0][0] + ab[0] * b2 + ac[0] * c2, v[0][1] + ab[1] * b2 + ac[1] * c2, v[0][2] + ab[2] * b2 + ac[2] * c2]))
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
    [[[6.3, 47.0], [22.8, 63.7], [37.7, 55.1], [46.4, 42.7], [45.9, 41.4], [40.1, 49.0], [34.6, 50.3], [32.1, 50.9], [11.7, 43.5], [7.2, 44.1], [4.7, 36.8], [-10.5, 37.2], [-10.4, 50.1], [-12.5, 50.1], [-12.0, 56.0], [3.5, 55.2]], 38],
    [[[8.8, 25.1], [7.7, 36.8], [4.7, 36.8], [7.2, 44.1], [11.7, 43.5], [29.1, 41.1], [24.0, 32.8], [29.3, 28.3], [44.5, 40.4], [50.7, 31.0], [49.3, 27.3], [19.3, 25.6], [10.6, 25.2]], 57],
    [[[-25.2, 50.3], [-25.3, 44.4], [-25.4, 37.4], [-10.5, 37.2], [-10.4, 50.1], [-12.5, 50.1]], 57],
    [[[10.6, 25.2], [10.4, 33.4], [19.2, 33.7], [19.3, 25.6]], 60],
    [[[44.5, 40.4], [45.9, 41.4], [40.1, 49.0], [34.6, 50.3], [29.1, 41.1], [24.0, 32.8], [29.3, 28.3]], 54, 48],
    [[[29.1, 41.1], [34.6, 50.3], [32.1, 50.9], [11.7, 43.5]], 48],
    [[[49.3, 27.3], [53.0, 24.8], [53.4, 30.8], [50.7, 31.0]], 45],
    [[[46.4, 42.7], [54.3, 31.3], [54.5, 49.0]], 18],
    [[[-1.7, -20.9], [5.6, -24.2], [13.9, -28.0], [15.1, -22.1], [15.3, -18.4], [1.1, -18.0]], 6],
    // the first mass's thin strip along its east side (OSM), drawn on its own so the battered walls don't fold over it
    [[[46.4, 42.7], [54.3, 31.3], [53.7, 24.3], [53.0, 24.8], [53.4, 30.8], [45.9, 41.4]], 38],
  ]
  for (const [r, h, lo] of stones) mass(q, S(r), h, lo ?? h, q.roof, h > 30 ? 2.2 : 0)
  if (D) {
    // coursing: shallow stone bands every 4 m up the mountain's walls
    for (const [r, h] of stones.slice(0, 4)) {
      const rr = ccw(S(r)), L = safeLean(rr, 2.2)
      for (let z = 4; z < h - 2; z += 4) {
        const lean = (L * z) / h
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
  // (its edge along the tower's glass base, OSM's [8.8, 25.1]-[19.3, 25.6], is drawn 2.6 m inside the
  // base: the bands, scaled about the middle, crossed the base's wall there almost flat and flickered)
  const body = ccw(S([[44.7, -4.4], [34.8, -13.5], [21.2, -17.1], [2.2, -16.9], [-4.9, -14.8], [-17.7, -7.5], [-25.2, -0.2], [-30.4, 7.3], [-33.0, 17.5], [-32.9, 26.4], [-32.8, 34.3], [-32.1, 44.4], [-25.3, 44.4], [-25.4, 37.4], [-10.5, 37.2], [4.7, 36.8], [7.7, 36.8], [8.8, 22.5], [19.3, 23.0], [49.3, 27.3], [56.6, 22.5], [53.3, 18.2]]))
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
  cap(q.stone, ring, 9) // the stone core's top, seen between the bands (it was open)
  const inner = tf(0.84, 0, 0).map(([x, y]) => [x, y] as XY)
  walls(q.cloud, inner, 9, 52)
  // each band: [z0, z1, scale at bottom, scale at top, turn at bottom, turn at top]
  const bands: [number, number, number, number, number, number, number, number][] = [
    [9, 22, 0.86, 1.08, -6, -2, 3.5, 0.4],
    [20, 34, 0.92, 1.12, 3, 7, -4.5, 1.6],
    [32, 46, 0.96, 1.13, -2, 3, 4.0, 3.0],
    [44, 62, 0.98, 1.07, 4, 1, 5.5, 4.4],
  ]
  const glassBands: { rings: V3[][]; steps: number; z0: number; z1: number }[] = [], glassTris: { band: number; v: V3[] }[] = []
  let roofRing: XY[] = []
  for (const [z0, z1, k0, k1, t0, t1, amp, ph] of bands) {
    A = amp; PH = ph
    const steps = D ? 6 : 3
    const rings: V3[][] = []
    for (let s = 0; s <= steps; s++) {
      const u = s / steps, bulge = Math.sin(Math.PI * u) * 0.06
      rings.push(tf(k0 + (k1 - k0) * u + bulge, t0 + (t1 - t0) * u, z0 + (z1 - z0) * u))
    }
    q.cloud.loft(rings)
    // the band closed into a shell: its lower lip, facing down, closes in to
    // the inner glass wall (it stopped 2 m short, so the band's inside showed
    // through the gap); its top edge is closed over too, or, on the top band,
    // runs in to a low glass wall round the roof's edge that faces the roof
    const bot = rings[0], top = rings[steps]
    // (the lip is the band's whole bottom ring closed over, facing down:
    // inside the band below and the core it is hidden, so only the strip
    // between this band and the inner glass shows)
    {
      const r2d = bot.map(([x, y]) => [x, y] as XY)
      for (const [a, b, c2] of triangulate(r2d)) q.cloud.tri(bot[a], bot[c2], bot[b])
    }
    if (z1 < 52) {
      // the ledge: the band's whole top ring closed over (inside the next
      // band and the core it is hidden, so only the strip between this band
      // and the next shows); a ring of quads in to the inner wall folded
      // over where the plan isn't star-shaped about its middle (the north-
      // west lobe) and left holes
      const r2d = top.map(([x, y]) => [x, y] as XY)
      for (const [a, b, c2] of triangulate(r2d)) q.cloud.tri(top[a], top[b], top[c2])
    } else {
      // the band's innermost point above the roof's level (its section at
      // 52 m or a ring above it), and 1 m inside that the low wall and the roof's edge
      const at52: XY[] = []
      for (let i = 0; i < N; i++) {
        let P: XY = [rings[0][i][0], rings[0][i][1]]
        for (let s2 = 0; s2 < steps; s2++) {
          const a = rings[s2][i], b = rings[s2 + 1][i]
          if ((a[2] - 52) * (b[2] - 52) <= 0) { const t = (52 - a[2]) / (b[2] - a[2] || 1); P = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; break }
        }
        at52.push(P)
      }
      // (innermost measured along the section's own outward normal there)
      const nrm52 = at52.map((_, i) => { const a = at52[(i - 1 + N) % N], b = at52[(i + 1) % N], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] })
      for (let i = 0; i < N; i++) for (const rr of rings) {
        const P = at52[i], d = (rr[i][0] - P[0]) * nrm52[i][0] + (rr[i][1] - P[1]) * nrm52[i][1]
        if (rr[i][2] > 52 && d < 0) at52[i] = [P[0] + nrm52[i][0] * d, P[1] + nrm52[i][1] * d]
      }
      const rim = inset(at52, 1.0)
      roofRing = rim
      for (let i = 0; i < N; i++) {
        const j = (i + 1) % N
        q.cloud.quad([rim[j][0], rim[j][1], 52], [rim[i][0], rim[i][1], 52], [rim[i][0], rim[i][1], top[i][2]], [rim[j][0], rim[j][1], top[j][2]])
        q.cloud.quad(top[i], top[j], [rim[j][0], rim[j][1], top[j][2]], [rim[i][0], rim[i][1], top[i][2]])
      }
    }
    // pale mullion bands round each band (three on the detail model, was
    // four as flat lines, within its 1.5 MB; none on the low model, whose
    // single line lay on the glass and flickered, and as a solid ring
    // overran its 250 KB): solid steel rings standing 0.2 m out from the
    // glass, built on the glass's own facets (they lay 0.004 of the radius
    // off it, a few cm, and flickered). Drawn after every band, below.
    const band = glassBands.length
    for (let s2 = 0; s2 < steps; s2++) for (let i = 0; i < N; i++) {
      const j = (i + 1) % N
      glassTris.push({ band, v: [rings[s2][i], rings[s2][j], rings[s2 + 1][j]] }, { band, v: [rings[s2][i], rings[s2 + 1][j], rings[s2 + 1][i]] })
    }
    glassBands.push({ rings, steps, z0, z1 })
  }
  // the mullion rings, left out on facets that run nearly radially (the
  // notch by the tower, where every band's facet lies in one plane) or that
  // pass within 0.3 m of another band's glass (where the bands cross); the
  // cut ends are closed
  for (const [band, { rings, steps, z0, z1 }] of D ? glassBands.entries() : []) {
    const glassAt = (u: number): V3[] => {
      const f = Math.min(u, 0.9999) * steps, s0 = Math.floor(f), t = f - s0
      return rings[s0].map((p, i) => [p[0] + (rings[s0 + 1][i][0] - p[0]) * t, p[1] + (rings[s0 + 1][i][1] - p[1]) * t, p[2] + (rings[s0 + 1][i][2] - p[2]) * t] as V3)
    }
    for (const u of [0.25, 0.5, 0.75]) {
      const Gb = glassAt(u), Gt = glassAt(u + 0.35 / (z1 - z0))
      // chamfered: its top and bottom slope (22 degrees), so they never lie flat on a ledge or roof
      const out = (G: V3[], dz: number) => G.map((p, i) => {
        const a = G[(i - 1 + N) % N], b = G[(i + 1) % N], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1
        return [p[0] + (ty / l) * 0.2, p[1] - (tx / l) * 0.2, p[2] + dz] as V3
      })
      const Ob = out(Gb, 0.08), Ot = out(Gt, -0.08)
      const skip = Array.from({ length: N }, (_, i) => {
        const j = (i + 1) % N, ex = Gb[j][0] - Gb[i][0], ey = Gb[j][1] - Gb[i][1], rx = Gb[i][0] - c[0], ry = Gb[i][1] - c[1]
        if (Math.abs(ex * rx + ey * ry) / ((Math.hypot(ex, ey) || 1) * (Math.hypot(rx, ry) || 1)) > 0.9) return true
        const pts = [Ob[i], Ob[j], Ot[i], Ot[j], mid3(Ob[i], Ot[j]), mid3(Gb[i], Ob[j]), mid3(Gt[i], Ot[j])]
        return glassTris.some((t) => t.band !== band && pts.some((p) => distTri(p, t.v) < 0.3))
      })
      for (let i = 0; i < N; i++) {
        const j = (i + 1) % N, h = (N + i - 1) % N
        if (skip[i]) continue
        q.steel.quad(Ob[i], Ob[j], Ot[j], Ot[i])
        q.steel.quad(Ot[i], Ot[j], Gt[j], Gt[i])
        q.steel.quad(Ob[j], Ob[i], Gb[i], Gb[j])
        if (skip[h]) q.steel.quad(Gb[i], Ob[i], Ot[i], Gt[i])
        if (skip[j]) q.steel.quad(Ob[j], Gb[j], Gt[j], Ot[j])
      }
    }
  }
  A = 0
  // the cloud's roof
  {
    // drawn out to the top band's low inner wall (it was a ring of its own,
    // which near the notches stood outside the band and left gaps)
    cap(q.roof, roofRing, 52)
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
    for (let i = 0; i < 6; i++) member(q.steel, lo[i], hi[i], w, w, [0, 0, 1], true) // capped: their tops were open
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
