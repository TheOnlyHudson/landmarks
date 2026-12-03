/**
 * Royal Ontario Museum, Toronto (100 Queen's Park; the 1914 west wing by
 * Darling & Pearson, the 1933 east wing and rotunda by Chapman & Oxley, the
 * 1982 Curatorial Centre, and the Michael Lee-Chin Crystal by Daniel
 * Libeskind, 2007) — procedural geometry, CC0-1.0.
 * bun generators/tor-royal-ontario-museum.ts
 *
 * Uses the masonry kit in tor-old-city-hall.ts and archWin / densify from
 * tor-gooderham-building.ts.
 *
 * Writes two levels of detail in one frame:
 *  - models/tor-royal-ontario-museum.glb, the low model (~3,300 triangles);
 *  - models/tor-royal-ontario-museum.detail.glb (~11,000), drawn from zoom
 *    16: the same massing with mullion lines across the Crystal's glass
 *    slashes and a second slash on its big faces, stone reveals on every
 *    historic window (jambs, sills, keystones or lintels), more windows,
 *    a string course, and the rotunda drum's pilastered arcade.
 *
 * Map frame: x east, y north, z up, metres; origin at the area centroid of
 * OSM way/4942687 (43.6676965, -79.3946988), turned to bearing 343 so
 * Queen's Park runs along +x and Bloor St W along +y. The ground falls
 * from Queen's Park (east) to Philosopher's Walk (west), and a service
 * ramp at the south-west corner is the lowest ground under the footprint
 * (Mapterhorn), so y = 0 is there and each part stands on its own grade
 * read from the terrain grid: the east wing on Queen's Park (+7.0 m), the
 * Crystal on Bloor (+6.0), the courtyard block (+4.5), the west wing on
 * Philosopher's Walk (+3.8); every wall runs down to y 0.
 *
 * Identity, in order: the Crystal, a cluster of five leaning aluminium
 * prisms bursting out over Bloor St, their sloped tops and sharp prows,
 * crossed by dark glazed slashes; the buff stone historic wings either side
 * and behind it: the 1914 west wing with its gabled end on Bloor and big
 * arched window, the 1933 east wing on Queen's Park with its central
 * gabled range, the round-arched Weston portal and the rotunda's low
 * octagonal dome behind it; the concrete Curatorial Centre to the south.
 *
 * Evidence
 *  - plan and the Crystal: OSM way/4942687 (outline) and its 30
 *    building:parts way/992716625-656 and way/992753871: the Crystal's
 *    prisms way/992716632-640 with their skillion tops (height, roof
 *    height and roof direction followed: 27-39 m tops, the prows over
 *    Bloor St lifted 6 m, the shard over the west wing from 25 m), its
 *    6 m base way/992753871; the stone wings and the rotunda
 *    way/992716646-656 (18 m ranges, 24 m central ranges with 4 m gabled
 *    roofs, 26 m centre block, rotunda to 30 m with a 3 m pyramid); the
 *    west wing way/992716631 and the courtyard block way/992716630 (25 m);
 *    the Curatorial Centre way/992716629 (28 m, concrete); the Queen's
 *    Park steps way/992716642-645.
 *  - the Crystal: drawn as four big convex prisms plus the shard lying on
 *    the west wing's roof (OSM way/992716635, 25-36 m), each a hull of a
 *    few points with steep faces and a sharp top, over a low filler on
 *    OSM's prism rings (way/992716632-640) so the footprint is covered.
 *    The main prow stands beside the west wing and rises to a sharp tip at
 *    56 m that overhangs Bloor St by ~7 m; the middle prow to 46 m, the
 *    east prism to 40, the rear one to 45. These heights and the prisms'
 *    leans are estimated from Sokolov's, Stark566's and Wladyslaw's photos
 *    (the main tip about 1.9 times the west wing's ridge); OSM's prisms
 *    top out at 39 m and were not followed for the tips. Each large face
 *    carries a dark glass slash about 2.5-3 m wide.
 *  - heights of the historic wings: OSM's, measured from each part's own
 *    grade (see above). The west wing's gabled roof (eave 20, ridge 26.5)
 *    is from Sokolov's photo, OSM giving it 25 m flat.
 *  - colours: stone buff-tan #c4b096..#b8a78f; the Crystal's aluminium a
 *    light silver (#d9dde0) with dark glass slashes (#3d4752, window-2); the historic roofs dark
 *    red-brown tile (OSM roof:colour #8b4513); the Curatorial Centre grey
 *    concrete.
 *
 * Night: the Crystal's glazed slashes and the historic windows glow; the
 * stone fronts are floodlit.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Royal Ontario Museum in Fall 2021.jpg, Maksim Sokolov, CC BY-SA 4.0
 *    (north-west, Bloor St: the west wing's gable and the Crystal)
 *  - Royal Ontario Museum (August 2017).jpg, Stark566, CC0 (the Crystal)
 *  - Exterior of the Michael Lee-Chin Crystal, September 2008.jpg,
 *    Wladyslaw (Disk.), CC BY-SA 3.0 (the Crystal from the north-east)
 *  - Weston (east) entrance ROM 2023 jeh.jpg, Jim.henderson, CC BY 4.0
 *    (the Queen's Park portal)
 *  - ROMCrystal3.jpg, Raysonho @ Open Grid Scheduler, CC0
 *  - Royal Ontario Museum from bloor st.jpg, Shanmeichen, CC0
 * No commercial imagery, no 3D tiles, no 3D city model; no lidar in Canada.
 *
 * Doubts: the Crystal is an abstraction in four prisms, not Libeskind's
 * exact facets; the slashes are placed one per face (two in the detail
 * model), not traced. The south (Curatorial Centre) and the courtyard
 * roofs are unphotographed and drawn plain. The historic wings' windows
 * follow the photos' rhythm, simplified. The OSM rings were taken about
 * (43.6679838, -79.3946937) and are moved onto the anchor by OFF.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { type XY, rectR, walls, cap, onWall, gable, course, hip, writeModel } from './tor-old-city-hall'
import { densify, archWin } from './tor-gooderham-building'
import { area, triangulate } from './chi-aon-center'

const flood = (p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : p[2] < 26 ? 0.8 : 0.3)
const STONE = { ...finish('rom-stone', 0xccb99d), floodlight: flood }
const ALU = finish('rom-aluminium', 0xd9dde0)
const SLASH = windowVariant(2, 0x3d4752)
const TILE = finish('rom-roof-tile', 0x9c5f4b)
const CONCRETE = finish('rom-concrete', 0xb3b1ab)
const WIN = PALETTE.window

const ccw = (r: XY[]) => (area(r) < 0 ? [...r].reverse() : r)
const cen = (r: XY[]): XY => [r.reduce((s, p) => s + p[0], 0) / r.length, r.reduce((s, p) => s + p[1], 0) / r.length]

// ---- OSM parts, bearing-343 frame ----
type Prism = { r: XY[]; h: number; min: number; roof: number; dir: number; prow?: number }
const CRYSTAL: Prism[] = [
  { r: [[-56.8, 39.2], [-34.3, 26.6], [-15.1, 26.9], [-32.2, 31.4], [-23.7, 36.8], [-27.4, 37.4], [-33.0, 38.3], [-45.3, 40.3]], h: 33, min: 0, roof: 33, dir: 353 }, // 632
  { r: [[-38.5, -7.8], [-55.6, -41.6], [-38.9, -37.0], [-19.6, -32.0], [-15.7, -7.3], [-15.9, -7.4], [-18.7, -8.0], [-28.2, 12.7]], h: 36, min: 0, roof: 11, dir: 82 }, // 633
  { r: [[-28.2, 12.7], [-18.7, -8.0], [-15.9, -7.4], [-34.3, 26.6], [-56.8, 39.2], [-47.2, 17.9], [-34.4, 17.8], [-32.5, 14.6]], h: 33, min: 0, roof: 28, dir: 223 }, // 634
  { r: [[-65.6, -38.8], [-60.1, -40.2], [-55.6, -41.6], [-38.5, -7.8], [-28.2, 12.7], [-32.5, 14.6], [-38.9, 4.3], [-62.3, -33.0]], h: 36, min: 25, roof: 11, dir: 285 }, // 635
  { r: [[-13.1, 2.8], [-12.0, 18.8], [-15.1, 26.9], [-34.3, 26.6], [-15.9, -7.4], [-15.7, -7.3], [-9.8, -5.7], [-9.3, 4.3]], h: 33, min: 0, roof: 10, dir: 50 }, // 636
  { r: [[2.6, 9.2], [-4.5, 6.0], [14.6, -20.5], [17.4, 6.0], [10.1, 12.4]], h: 36, min: 0, roof: 8, dir: 360 }, // 637
  { r: [[-2.0, 34.0], [-6.0, 42.0], [-8.7, 47.5], [-20.1, 39.3], [-23.7, 36.8], [-32.2, 31.4], [-15.1, 26.9], [-12.0, 18.8]], h: 27, min: 6, roof: 8, dir: 236, prow: 1 }, // 638
  { r: [[8.6, 54.9], [0.6, 47.9], [-6.0, 42.0], [-2.0, 34.0], [-12.0, 18.8], [-13.1, 2.8], [-9.3, 4.3], [-4.5, 6.0], [2.6, 9.2]], h: 39, min: 6, roof: 18, dir: 273, prow: 1 }, // 639
  { r: [[17.4, 38.7], [23.1, 38.8], [24.2, 38.8], [26.0, 47.2], [8.6, 54.9], [2.6, 9.2], [10.1, 12.4], [17.9, 15.6]], h: 39, min: 6, roof: 33, dir: 72, prow: 1 }, // 640
]
const CRYSTAL_BASE: XY[] = [[17.4, 38.7], [-6.8, 39.1], [-15.0, 39.2], [-19.5, 39.3], [-20.1, 39.3], [-23.7, 36.8], [-32.2, 31.4], [-15.1, 26.9], [-12.0, 18.8], [-13.1, 2.8], [-9.3, 4.3], [-4.5, 6.0], [2.6, 9.2], [10.1, 12.4], [17.9, 15.6]]
const COURT: XY[] = [[-60.3, -85.4], [-66.1, -85.2], [-66.3, -101.4], [-39.2, -101.4], [-39.2, -95.7], [-33.7, -95.9], [-33.3, -50.4], [11.0, -50.7], [11.1, -41.2], [17.8, -41.3], [17.6, -21.3], [17.9, 15.6], [10.1, 12.4], [17.4, 6.0], [14.6, -20.5], [-4.5, 6.0], [-9.3, 4.3], [-9.8, -5.7], [-15.7, -7.3], [-19.6, -32.0], [-38.9, -37.0], [-39.4, -78.9], [-45.7, -78.7], [-45.6, -85.5]]
const CURATORIAL: XY[] = [[-33.7, -95.9], [-33.6, -102.0], [1.5, -101.7], [11.2, -101.6], [11.2, -95.7], [11.0, -50.7], [-33.3, -50.4]]
const SOUTH_LOW: XY[][] = [[[17.8, -101.6], [17.8, -95.6], [14.1, -95.7], [14.1, -101.6]], [[14.1, -95.7], [11.2, -95.7], [11.2, -101.6], [14.1, -101.6]]]

/** The rings' own origin, 43.6679838 -79.3946937, in the anchor's frame. */
const OFF: XY = [9.68, 30.26]
const G = { east: 7.0, crystal: 6.0, court: 4.5, west: 3.8 }

/** Height of a skillion top at (x, y): `dir` is the compass bearing the slope falls toward. */
function skillion(pr: Prism) {
  const a = ((pr.dir - 343) * Math.PI) / 180, d: XY = [Math.sin(a), Math.cos(a)]
  const pj = pr.r.map(p => p[0] * d[0] + p[1] * d[1]), lo = Math.min(...pj), hi = Math.max(...pj)
  const top = pr.h + G.crystal + 2, drop = Math.min(pr.roof, 0.45 * pr.h, pr.h - pr.min - 4)
  // the prows over Bloor St also rise toward their tips (y 35..55), as every photo from the street shows
  const tilt = (y: number) => (pr.prow ? (y > 32 ? 12 : 8) * Math.max(-1, Math.min(1, (y - 32) / 22)) : 0)
  return (p: XY) => top - drop * ((p[0] * d[0] + p[1] * d[1] - lo) / Math.max(1e-6, hi - lo)) + tilt(p[1])
}

/** A flat panel on wall a→b, `out` proud. */
const panel = (p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, out = 0.06) => {
  const { P } = onWall(a, b)
  p.quad(P(s0, z0, out), P(s1, z0, out), P(s1, z1, out), P(s0, z1, out))
}

/**
 * A glazed slash across a facet: the facet is the quad A B C D (A, B along
 * the foot, C, D the top, counter-clockwise from outside); the band runs
 * from u0 at the foot to u1 at the top, `w` (0..1 of the width) wide.
 */
function slash(p: Part, A: V3, B: V3, C: V3, D: V3, u0: number, u1: number, w: number, lift = 0.08) {
  const n = norm(cross(sub(B, A), sub(D, A)))
  const at = (u: number, v: number): V3 => {
    const bot = lerp3(A, B, u), top = lerp3(D, C, u), q = lerp3(bot, top, v)
    return [q[0] + n[0] * lift, q[1] + n[1] * lift, q[2] + n[2] * lift]
  }
  const v0 = 0.04, v1 = 0.96
  const a0 = u0 + (u1 - u0) * v0, a1 = u0 + (u1 - u0) * v1
  p.quad(at(a0 - w / 2, v0), at(a0 + w / 2, v0), at(a1 + w / 2, v1), at(a1 - w / 2, v1))
}
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const norm = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

// ---- the Crystal: a few big convex prisms ----
/**
 * Points of the four big prisms (rings' frame, z absolute). Each is a
 * crystal: its foot on the ground (or the base), steep faces, and a sharp
 * top. 1, the middle prow over the Bloor St entrance; 2, the main prow
 * beside the west wing, its tip (56 m) thrust up and out over Bloor St; 3, the middle prism behind the prow, leaning south;
 * 4, the east prism leaning over the east wing.
 */
const PRISMS: V3[][] = [
  [[-12, 4, 0], [15, 6, 0], [19, 34, 0], [-12, 38, 0], [-6, 46, 0], [8, 54, 0], [19, 44, 0], [6, 56, 46], [-7, 14, 27], [14, 10, 24]],
  [[-56, 38, 0], [-54, 28, 0], [-44, 12, 0], [-20, 16, 0], [-14, 34, 0], [-30, 42, 0], [-46, 50, 12], [-24, 48, 10], [-36, 62, 56], [-28, 18, 27], [-48, 22, 30]],
  [[-36, -30, 0], [-14, -34, 0], [-8, 2, 0], [-32, 10, 0], [-34, -24, 30], [-16, -28, 26], [-24, 2, 45], [-12, -2, 36]],
  [[0, 6, 0], [16, -22, 0], [19, 14, 0], [24, 38, 0], [25, 46, 0], [6, 30, 0], [27, 49, 30], [24, 40, 40], [12, -12, 31], [8, 20, 42]],
]

/** Convex hull faces (outward, counter-clockwise) of a small point set; faces lying on y 0 are dropped. */
export function hull(P: V3[]): [number, number, number][] {
  const out: [number, number, number][] = [], n = P.length
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) {
    const N = cross(sub(P[j], P[i]), sub(P[k], P[i]))
    if (Math.hypot(...N) < 1e-6) continue
    let pos = 0, neg = 0
    for (let m = 0; m < n; m++) {
      if (m === i || m === j || m === k) continue
      const d = N[0] * (P[m][0] - P[i][0]) + N[1] * (P[m][1] - P[i][1]) + N[2] * (P[m][2] - P[i][2])
      if (d > 1e-6) pos++; else if (d < -1e-6) neg++
    }
    if (pos && neg) continue
    if (pos === 0 && neg === 0) continue
    out.push(pos ? [i, k, j] : [i, j, k])
  }
  // coplanar quads give two overlapping triangulations; keep one per plane-and-area by dropping duplicates covering the same points
  const seen = new Set<string>()
  return out.filter(t => {
    const N = norm(cross(sub(P[t[1]], P[t[0]]), sub(P[t[2]], P[t[0]])))
    if (N[2] < -0.999 && P[t[0]][2] < 0.01 && P[t[1]][2] < 0.01 && P[t[2]][2] < 0.01) return false
    const key = N.map(v => v.toFixed(3)).join() + ':' + (N[0] * P[t[0]][0] + N[1] * P[t[0]][1] + N[2] * P[t[0]][2]).toFixed(2)
    // a plane holding 4+ points: keep the triangles of a fan from its first point only
    const onPlane = P.map((q, m) => [m, N[0] * (q[0] - P[t[0]][0]) + N[1] * (q[1] - P[t[0]][1]) + N[2] * (q[2] - P[t[0]][2])] as [number, number]).filter(([, d]) => Math.abs(d) < 1e-4).map(([m]) => m)
    if (onPlane.length > 3) {
      const first = Math.min(...onPlane)
      if (!t.includes(first)) return false
      if (seen.has(key + t.join())) return false
      seen.add(key + t.join())
    }
    return true
  })
}

/**
 * One crystal: its hull in aluminium, and on every large face a dark glass
 * slash crossing it diagonally (a band between two lines parallel to one of
 * its edges), with mullion lines across it in the detail model.
 */
function prism(skin: Part, slashes: Part, bars: Part, P: V3[], D: boolean, seed: number) {
  const faces = hull(P)
  faces.forEach((t, f) => {
    const [A, B, C] = t.map(i => P[i])
    skin.tri(A, B, C)
    const N = norm(cross(sub(B, A), sub(C, A)))
    const ar = Math.hypot(...cross(sub(B, A), sub(C, A))) / 2
    if (ar < 60 || N[2] < -0.3) return
    // rotate which edge the band runs along, face by face
    const r = (f + seed) % 3, Q = [A, B, C], a = Q[r], b = Q[(r + 1) % 3], c = Q[(r + 2) % 3]
    const h = 2 * ar / Math.hypot(...sub(b, a)) // the face's height over edge a-b
    const bands = D && ar > 250 ? [0.3, 0.62] : [0.42]
    for (const v0 of bands) {
      const dv = Math.min(0.22, (D ? 2.2 : 2.8) / h)
      const at = (u: number, v: number): V3 => [a[0] + (b[0] - a[0]) * u + (c[0] - a[0]) * v + N[0] * 0.12, a[1] + (b[1] - a[1]) * u + (c[1] - a[1]) * v + N[1] * 0.12, a[2] + (b[2] - a[2]) * u + (c[2] - a[2]) * v + N[2] * 0.12]
      const v1 = v0 + dv
      slashes.quad(at(0, v0), at(1 - v0, v0), at(1 - v1, v1), at(0, v1))
      if (D) {
        // mullion lines across the strip, ~3 m apart, standing a little proud
        const L = (1 - v0) * Math.hypot(...sub(b, a)), n = Math.max(2, Math.floor(L / 3))
        for (let m = 1; m < n; m++) {
          const u0 = (m / n) * (1 - v0), u1 = (m / n) * (1 - v1), w = 0.18 / Math.hypot(...sub(b, a))
          const lift = (p: V3): V3 => [p[0] + N[0] * 0.06, p[1] + N[1] * 0.06, p[2] + N[2] * 0.06]
          bars.quad(lift(at(u0 - w, v0)), lift(at(u0 + w, v0)), lift(at(u1 + w, v1)), lift(at(u1 - w, v1)))
        }
      }
    }
  })
}

function build(D: boolean) {
  const stone = new Part(), alu = new Part(), tile = new Part(), conc = new Part(), win = new Part(), glass = new Part()

  /** A stone box on wall a→b (outside to the right): s0..s1 along, z0..z1 up, `d` proud. */
  const ledge = (a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, d: number) => {
    const { P } = onWall(a, b)
    const r = [P(s0, 0, 0), P(s0, 0, d), P(s1, 0, d), P(s1, 0, 0)].map(v => [v[0], v[1]] as XY)
    const rr = ccw(r)
    walls(stone, rr, z0, z1)
    cap(stone, rr, z1)
    cap(stone, rr, z0, false)
  }
  /**
   * A window with its stone reveal: the glass panel (round-headed or not),
   * and in the detail model a projecting sill, jambs and a hood or keystone
   * band; in the low model the sill only on the main fronts.
   */
  const opening = (a: XY, b: XY, s0: number, s1: number, z0: number, zs: number, seg: number, sill = D) => {
    archWin(win, a, b, s0, s1, z0, zs, seg)
    if (sill) ledge(a, b, s0 - 0.3, s1 + 0.3, z0 - 0.35, z0, 0.3)
    if (!D) return
    const top = seg > 0 ? zs + (s1 - s0) / 2 : zs
    ledge(a, b, s0 - 0.35, s0, z0, top, 0.18)
    ledge(a, b, s1, s1 + 0.35, z0, top, 0.18)
    if (seg > 0) ledge(a, b, (s0 + s1) / 2 - 0.3, (s0 + s1) / 2 + 0.3, top - 0.1, top + 0.55, 0.22) // keystone
    else ledge(a, b, s0 - 0.35, s1 + 0.35, zs, zs + 0.45, 0.22) // lintel
  }

  // ================= the historic east wing on Queen's Park =================
  const E = G.east
  // outer ranges (18 m) and the central gabled ranges (20 m eave, 24 m ridge)
  const ranges: [number, number, number, number, number][] = [
    [11.1, -101.6, 22.8, -41.2, 18], [33.0, -101.6, 38.3, -41.4, 18], // south half
    [17.5, -21.3, 22.9, 38.8, 18], [32.6, -21.4, 37.9, 38.7, 18], // north half
  ]
  for (const [x0, y0, x1, y1, h] of ranges) {
    walls(stone, densify(rectR(x0, y0, x1, y1), 6), 0, E + h)
    cap(conc, rectR(x0, y0, x1, y1), E + h)
  }
  for (const [x0, y0, x1, y1] of [[22.8, -101.6, 33.0, -41.3], [22.8, -21.3, 32.6, 38.8]]) {
    walls(stone, densify(rectR(x0, y0, x1, y1), 6), 0, E + 20)
    gable(tile, stone, x0, y0, x1, y1, E + 20, E + 24, 'y', 0.4, 0.3)
  }
  // cornices and a plinth course round the east wing's ranges
  for (const [x0, y0, x1, y1, h] of ranges) {
    course(stone, rectR(x0, y0, x1, y1), E + h - 0.8, 0.8, 0.35)
    course(stone, rectR(x0, y0, x1, y1), E - 0.2, 1.2, 0.15)
    if (D) course(stone, rectR(x0, y0, x1, y1), E + 11.2, 0.4, 0.18)
  }
  // the centre block (26 m) with the rotunda and its low octagonal dome
  walls(stone, densify(rectR(17.6, -41.5, 37.8, -21.3), 6), 0, E + 26)
  cap(conc, rectR(17.6, -41.5, 37.8, -21.3), E + 26)
  {
    const oct: XY[] = [[23.9, -25.2], [21.5, -27.6], [21.5, -35.0], [23.9, -37.5], [31.6, -37.6], [34.0, -35.3], [34.0, -27.7], [31.5, -25.3]]
    const o = ccw(oct)
    walls(stone, o, E + 25, E + 30)
    course(stone, o, E + 29.2, 0.8, 0.3)
    const c = cen(o)
    for (let i = 0; i < o.length; i++) {
      const a = o[i], b = o[(i + 1) % o.length]
      const ao: XY = [a[0] + (a[0] - c[0]) * 0.08, a[1] + (a[1] - c[1]) * 0.08], bo: XY = [b[0] + (b[0] - c[0]) * 0.08, b[1] + (b[1] - c[1]) * 0.08]
      tile.tri([ao[0], ao[1], E + 30], [bo[0], bo[1], E + 30], [c[0], c[1], E + 33.2])
      // the drum's arcade: two round arches in each face between stone pilasters
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      for (const sc of [L * 0.3, L * 0.7]) archWin(win, a, b, sc - 0.65, sc + 0.65, E + 26.0, E + 27.9, D ? 8 : 5)
      ledge(a, b, -0.05, 0.45, E + 25.5, E + 29.2, 0.3)
      if (D) ledge(a, b, L / 2 - 0.2, L / 2 + 0.2, E + 25.8, E + 29.2, 0.15)
    }
  }
  // the Weston portal: a projecting frontispiece on Queen's Park with its great round arch
  {
    const r: XY[] = [[37.7, -41.1], [42.2, -41.1], [42.2, -22.0], [37.8, -22.0]]
    walls(stone, r, 0, E + 23.5)
    cap(conc, r, E + 23.5)
    course(stone, r, E + 22.6, 0.9, 0.3)
    const a: XY = [42.2, -41.1], b: XY = [42.2, -22.0]
    const { L } = onWall(a, b)
    // the arch's tympanum (stone, a shade proud) round the triple window, the doors under it
    archWin(stone, a, b, L / 2 - 4.6, L / 2 + 4.6, E + 6.5, E + 13.5, D ? 16 : 10, 0.12)
    for (const s of [-2.4, 0, 2.4]) archWin(win, a, b, L / 2 + s - 0.95, L / 2 + s + 0.95, E + 6.8, E + 13.2, 0, 0.2)
    for (const s of [-2.6, 0, 2.6]) panel(win, a, b, L / 2 + s - 0.9, L / 2 + s + 0.9, E + 1.1, E + 4.6, 0.1)
    // the steps up to it
    for (let k = 0; k < 3; k++) {
      const x1 = 49.6 - k * 2.4
      const s: XY[] = [[42.2, -41.0], [x1, -41.0], [x1, -22.0], [42.2, -22.0]]
      walls(stone, s, 0, E + k * 0.5)
      cap(stone, s, E + k * 0.5)
    }
  }
  // the east front's windows: three storeys, round-headed in the top one, either side of the portal
  {
    const rows: [number, number, boolean][] = [[E + 1.5, E + 4.5, false], [E + 6.5, E + 10.5, false], [E + 12.0, E + 16.2, true]]
    for (const [a, b] of [[[38.3, -101.6], [38.3, -41.4]], [[37.9, -21.4], [37.9, 38.7]]] as [XY, XY][]) {
      const { L } = onWall(a, b)
      const pitch = D ? 4.0 : 5.0, n = Math.floor((L - 4) / pitch)
      for (let k = 0; k < n; k++) {
        const c = 2 + (k + 0.5) * ((L - 4) / n)
        for (const [z0, z1, round] of rows) opening(a, b, c - 1.0, c + 1.0, z0, round ? z1 - 1.0 : z1, round ? (D ? 8 : 5) : 0, true)
      }
    }
    // the north and south ends of the east wing
    for (const [a, b] of [[[37.9, 38.7], [17.4, 38.7]], [[11.1, -101.6], [38.3, -101.6]]] as [XY, XY][]) {
      const { L } = onWall(a, b)
      const n = Math.floor((L - 3) / (D ? 3.6 : 4.6))
      for (let k = 0; k < n; k++) {
        const c = 1.5 + (k + 0.5) * ((L - 3) / n)
        for (const [z0, z1, round] of rows) opening(a, b, c - 0.9, c + 0.9, z0, round ? z1 - 0.9 : z1, round ? (D ? 8 : 5) : 0)
      }
    }
  }

  // ================= the 1914 west wing on Philosopher's Walk =================
  {
    const W = G.west
    const x0 = -60.0, x1 = -39.0, y0 = -85.5, y1 = 18.0
    const body: XY[] = [[-47.2, 17.9], [-59.8, 18.1], [-59.9, 4.9], [-62.1, 3.4], [-62.2, -0.6], [-59.7, -2.1], [-59.7, -27.5], [-62.1, -28.9], [-62.3, -33.0], [-60.0, -34.6], [-60.1, -40.2], [-60.1, -59.7], [-62.6, -61.2], [-62.7, -65.3], [-60.2, -66.6], [-60.3, -85.4], [-45.6, -85.5], [-45.7, -78.7], [-39.4, -78.9], [-39.0, 4.3], [-34.4, 17.8]]
    walls(stone, densify(ccw(body), 6), 0, W + 20)
    course(stone, ccw(body), W + 19.2, 0.8, 0.35)
    course(stone, ccw(body), W + 4.6, 0.5, 0.2)
    gable(tile, stone, x0, y0, x1, y1, W + 20, W + 26.5, 'y', 0.5, 0.4)
    // the Bloor St gable: the great arched window with its stone surround, windows under it
    const a: XY = [x0, y1], b: XY = [x1, y1]
    // (the north face runs west→east here, so its outside is to the left: build it from b to a)
    const { L } = onWall(b, a)
    archWin(stone, b, a, L / 2 - 4.2, L / 2 + 4.2, W + 9.0, W + 15.0, D ? 16 : 10, 0.12)
    archWin(win, b, a, L / 2 - 3.2, L / 2 + 3.2, W + 9.4, W + 15.0, D ? 14 : 8, 0.2)
    for (const s of [-2.4, 0, 2.4]) panel(win, b, a, L / 2 + s - 0.8, L / 2 + s + 0.8, W + 3.2, W + 6.8, 0.1)
    // the long west front on the ravine: two storeys of paired windows
    const wa: XY = [-60.1, -40.2], wb: XY = [-60.1, -59.7]
    for (const [p, q] of [[[-59.7, -2.1], [-59.7, -27.5]], [wa, wb], [[-60.3, -66.6], [-60.3, -85.4]]] as [XY, XY][]) {
      const { L: l } = onWall(p, q)
      const n = Math.max(1, Math.floor(l / (D ? 3.6 : 4.2)))
      for (let k = 0; k < n; k++) {
        const c = ((k + 0.5) * l) / n
        opening(p, q, c - 0.9, c + 0.9, W + 6.0, W + 10.0, 0, true)
        opening(p, q, c - 0.9, c + 0.9, W + 12.5, W + 17.0 - 0.9, D ? 8 : 5)
      }
    }
  }

  // ================= the courtyard block, the Curatorial Centre, the south pieces =================
  walls(stone, densify(ccw(COURT), 8), 0, G.court + 25)
  cap(conc, ccw(COURT), G.court + 25)
  walls(conc, densify(ccw(CURATORIAL), 8), 0, G.court + 28)
  cap(conc, ccw(CURATORIAL), G.court + 28)
  {
    // its long bands of windows on the south and west
    for (const [a, b] of [[[-33.6, -102.0], [11.2, -101.6]], [[-33.3, -50.4], [-33.7, -95.9]]] as [XY, XY][]) {
      const { L } = onWall(a, b)
      for (const z of D ? [G.court + 7, G.court + 13, G.court + 19] : [G.court + 9, G.court + 17]) panel(win, a, b, 2, L - 2, z, z + 2.6)
    }
  }
  walls(stone, ccw(SOUTH_LOW[0]), 0, G.east + 5)
  cap(conc, ccw(SOUTH_LOW[0]), G.east + 5)
  walls(stone, ccw(SOUTH_LOW[1]), 0, G.east + 15)
  cap(conc, ccw(SOUTH_LOW[1]), G.east + 15)

  // ================= the Michael Lee-Chin Crystal =================
  {
    // a low filler over OSM's prism rings, so the whole footprint is drawn under the big prisms
    for (const pr of CRYSTAL) {
      if (pr.min >= 20) continue
      const r = ccw(pr.r)
      walls(alu, r, 0, G.crystal + 0.5)
      cap(alu, r, G.crystal + 0.5)
    }
    // the shard lying on the west wing's roof (OSM way/992716635, 25-36 m)
    const sw = CRYSTAL[3]
    const swr = ccw(sw.r), swc = cen(swr)
    prism(alu, glass, alu, [
      ...swr.map(p => [swc[0] + (p[0] - swc[0]) * 0.92, swc[1] + (p[1] - swc[1]) * 0.92, G.west + 25.5] as V3),
      [-60, -34, G.west + 31], [-33, 10, G.west + 40], [-44, -12, G.west + 37.5],
    ], D, 4)
    // the four big prisms: points of each convex crystal
    for (const [k, pts] of PRISMS.entries()) prism(alu, glass, alu, pts, D, k)
  }

  // the OSM rings above were taken about (43.6679838, -79.3946937); move them onto the anchor
  for (const p of [stone, alu, tile, conc, win, glass]) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] += OFF[0]; p.pos[i + 2] -= OFF[1] }

  return [
    { part: stone, material: STONE },
    { part: alu, material: ALU },
    { part: tile, material: TILE },
    { part: conc, material: CONCRETE },
    { part: win, material: WIN },
    { part: glass, material: SLASH },
  ]
}

if (import.meta.main) {
  const anchor: [number, number] = [43.6676965, -79.3946988]
  await writeModel('tor-royal-ontario-museum.glb', 'Royal Ontario Museum', anchor, 343, build(false), 6500, 250_000)
  await writeModel('tor-royal-ontario-museum.detail.glb', 'Royal Ontario Museum', anchor, 343, build(true), 40_000, 1536 * 1024)
}
