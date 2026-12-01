/**
 * Edifício Copan (Oscar Niemeyer, engineer Joaquim Cardozo; built
 * 1957–1966), Avenida Ipiranga 200, República, São Paulo: original
 * procedural geometry, CC0-1.0, no textures.
 *   bun generators/sao-paulo-copan.ts
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground
 * under the footprint. Anchor = OSM way/8100248's Nominatim centre,
 * lng -46.6445331, lat -23.5465943. Bearing 0: the plan is the OSM ring
 * itself, turned into metres about the anchor.
 *
 * Identity, in order: the S-shaped wave of the slab in plan; the north
 * front's continuous horizontal concrete brise-soleil, which makes the
 * whole wave read as fine horizontal banding; the two service-floor bands
 * across it, where the louvres stop and a darker strip shows; the flat roof
 * line; the blank, pale end walls; the glazed shop floors of the galeria
 * along the street.
 *
 * Evidence
 *  - Plan: OSM way/8100248 (building=apartments, height 118.44, levels
 *    37), every node, simplified to 0.35 m. The round lobes on the south
 *    side are in the OSM ring and are kept: they are the stair and lift
 *    towers against the back of the slab (estimated: no licensed photo of
 *    the back was found). The low commercial block behind (way/421215413,
 *    19.7 m) is a separate OSM building and is left to the map.
 *  - Height: 115 m to the roof (pt.wikipedia "Edifício Copan", infobox
 *    "telhado"); OSM 118.44. The map's Mapterhorn terrain here is z12 only
 *    (z13–z15 return 404, about 30 m a pixel) and falls about 18 m from
 *    the east end (Av. Ipiranga) to the west end. y = 0 is the lowest
 *    ground (the west end); the roof is drawn 124 m above it: OSM's 118.4
 *    above the ground at the centroid, which the terrain puts 5.4 m above
 *    the west end (estimated). The east end sinks into the slope.
 *  - The brise-soleil: c2 and c8 show one louvre per floor. Drawn as proud
 *    concrete ribs 3.1 m tall on a 4.6 m period (about one band to three
 *    storeys, so the wall reads light, as in the photos), standing 0.8 m
 *    off a dark window wall.
 *  - The service bands: c2 and c8 show two breaks in the louvres, about
 *    a sixth and two fifths of the way down from the roof (measured from
 *    the photos, perspective allowed for: about 102 m and 72 m here).
 *  - The base: c3 and c24 show the shop floors of the galeria, glazed,
 *    two storeys under the louvres. Drawn as window panels following the
 *    map's ground along every wall, the louvres starting 7 m above it.
 *  - Colour: the louvres' grey-beige concrete (c1, c2, c3), pulled to the
 *    palette's lightness, #dcd4c4.
 *  - Photos (EVIDENCE):
 *    - c1 Dornicke (Lucas B. Salles), "Edifício Copan, SP.jpg", public
 *      domain. https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Copan,_SP.jpg
 *    - c2 Francisco Anzola, "Copan Building (233116673).jpeg", CC BY 3.0.
 *      https://commons.wikimedia.org/wiki/File:Copan_Building_(233116673).jpeg
 *    - c3 Pablo Trincado, "Edifício Copan - frente.jpg", CC BY 2.0.
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Copan_-_frente.jpg
 *    - c8 Mark Hillary, "Copan 2.jpg", CC BY 2.0.
 *      https://commons.wikimedia.org/wiki/File:Copan_2.jpg
 *    - c24 CORRETOR-CARVALHO, "Edifício Copan - panoramio.jpg", CC BY-SA 3.0.
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Copan_-_panoramio.jpg
 *  No look-only sources. No commercial imagery. No lidar here.
 *
 * Invented or simplified: the back (south) front, unphotographed, is
 * plain concrete with window panels grouped two storeys a band; the stair
 * lobes stop at the roof; the galeria's curved marquee and pilotis, the
 * roof plant and antennas are left out; one louvre per two storeys.
 * Doubts: the back and the stair lobes; the roof height over the sloping
 * site (the terrain is coarse); the service bands' exact floors.
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, ccw, capPoly, save } from './atl-flatiron-building'

const ID = 'sao-paulo-copan'
const NAME = 'Edifício Copan'
const ANCHOR = { lng: -46.6445331, lat: -23.5465943 }

/** OSM way/8100248 in metres about the anchor, as OSM orders it (clockwise). */
const OSM: XY[] = [
  [-53.00, -32.82], [-50.77, -26.96], [-48.21, -20.22], [-43.18, -6.98], [-42.63, -5.66], [-41.07, -1.89],
  [-40.26, -0.63], [-39.39, 0.60], [-38.48, 1.78], [-37.52, 2.93], [-36.51, 4.05], [-35.46, 5.11], [-34.36,
  6.12], [-33.78, 6.62], [-33.22, 7.10], [-32.04, 8.01], [-30.82, 8.89], [-29.56, 9.72], [-28.28, 10.48],
  [-26.96, 11.20], [-25.61, 11.85], [-24.24, 12.45], [-22.85, 12.99], [-21.42, 13.47], [-19.98, 13.89],
  [-18.53, 14.26], [-17.06, 14.56], [-15.58, 14.79], [-14.09, 14.97], [-12.60, 15.08], [-11.10, 15.13],
  [-9.60, 15.12], [-8.06, 15.04], [13.24, 11.81], [13.98, 11.72], [14.73, 11.65], [15.47, 11.61], [16.22,
  11.58], [16.97, 11.58], [17.72, 11.60], [18.47, 11.64], [19.22, 11.71], [19.96, 11.79], [20.71, 11.89],
  [21.44, 12.03], [22.18, 12.17], [22.90, 12.35], [23.62, 12.54], [24.35, 12.76], [25.06, 12.99], [25.77,
  13.24], [26.46, 13.52], [27.15, 13.82], [27.83, 14.13], [28.50, 14.47], [29.16, 14.82], [29.81, 15.19],
  [30.44, 15.59], [31.07, 16.00], [31.69, 16.43], [32.29, 16.87], [32.88, 17.33], [33.86, 18.18], [49.18,
  34.28], [53.24, 38.56], [66.58, 26.45], [63.19, 22.84], [63.56, 21.91], [64.27, 21.96], [64.98, 21.74],
  [65.55, 21.29], [65.91, 20.65], [66.01, 19.92], [65.82, 19.20], [65.38, 18.61], [64.76, 18.23], [64.04,
  18.10], [63.31, 18.25], [62.70, 18.66], [62.28, 19.26], [62.13, 19.97], [61.99, 20.37], [61.02, 20.55],
  [47.33, 5.99], [46.27, 4.95], [45.17, 3.96], [44.04, 3.01], [42.87, 2.09], [41.68, 1.22], [40.45, 0.39],
  [39.20, -0.40], [37.91, -1.14], [36.61, -1.83], [35.28, -2.49], [33.92, -3.10], [32.55, -3.65], [31.16,
  -4.16], [29.75, -4.62], [28.33, -5.03], [26.89, -5.39], [25.44, -5.70], [23.98, -5.96], [22.51, -6.17],
  [21.04, -6.32], [19.56, -6.43], [18.08, -6.48], [16.60, -6.48], [15.87, -6.43], [15.27, -6.48], [15.36,
  -9.30], [15.50, -9.69], [20.63, -10.25], [21.36, -10.36], [22.00, -10.71], [22.53, -11.23], [22.91, -11.86],
  [23.11, -12.57], [23.12, -13.31], [22.94, -14.02], [22.58, -14.65], [22.07, -15.17], [21.44, -15.52],
  [20.74, -15.70], [20.01, -15.69], [5.79, -12.00], [5.14, -11.66], [4.70, -11.08], [4.52, -10.36], [4.64,
  -9.64], [5.03, -9.02], [5.63, -8.62], [6.35, -8.50], [7.02, -8.59], [9.97, -8.85], [10.31, -8.63], [10.67,
  -6.11], [10.47, -5.74], [-9.28, -2.72], [-10.01, -2.65], [-10.75, -2.62], [-11.49, -2.62], [-12.23, -2.64],
  [-12.97, -2.71], [-13.71, -2.81], [-14.43, -2.93], [-15.15, -3.10], [-15.87, -3.28], [-16.57, -3.50],
  [-17.27, -3.76], [-17.95, -4.05], [-18.62, -4.37], [-19.28, -4.71], [-19.92, -5.08], [-20.54, -5.48],
  [-21.14, -5.91], [-21.73, -6.37], [-22.29, -6.85], [-22.83, -7.35], [-23.35, -7.88], [-23.84, -8.43],
  [-24.31, -9.01], [-24.75, -9.61], [-25.04, -10.03], [-23.53, -10.73], [-23.11, -10.57], [-22.49, -10.18],
  [-21.77, -10.06], [-21.04, -10.19], [-20.42, -10.59], [-19.98, -11.18], [-19.78, -11.87], [-19.86, -12.60],
  [-20.19, -13.24], [-20.74, -13.72], [-21.43, -13.96], [-22.17, -13.95], [-22.84, -13.66], [-23.37, -13.15],
  [-23.87, -12.94], [-26.64, -13.11], [-33.86, -32.89], [-31.87, -33.66], [-31.73, -33.45], [-31.18, -32.95],
  [-30.51, -32.70], [-29.81, -32.72], [-29.19, -33.03], [-28.73, -33.56], [-28.51, -34.25], [-28.55, -34.99],
  [-28.87, -35.66], [-29.40, -36.17], [-30.06, -36.46], [-30.76, -36.45], [-31.40, -36.17], [-31.87, -35.65],
  [-35.24, -36.35], [-36.12, -39.06], [-49.12, -34.26],
]
/** OSM nodes 0–64: the north front, west to east. */
const NORTH_END = 64

/** The middles of the slab's blank west and east end walls. */
const ENDS: XY[] = [[-44.5, -36], [60, 32.5]]

const H = 124 // roof, above the west end's ground

/**
 * Mapterhorn z12 under the site, metres above its lowest point (the
 * `terrain.ts grid` table, 10 m steps from -70 to 70; rows run north to
 * south), less the 5 m the west end stands above that point.
 */
const TERRAIN = [
  [1.6, 1.7, 1.9, 2.2, 2.8, 3.6, 4.7, 6.3, 8.0, 10.8, 13.6, 16.5, 19.2, 21.7, 23.4],
  [1.0, 1.1, 1.5, 2.1, 3.1, 4.2, 5.5, 7.2, 9.1, 11.6, 14.2, 17.3, 20.1, 22.8, 24.9],
  [0.3, 0.6, 1.2, 2.0, 3.5, 5.0, 6.4, 8.2, 10.2, 12.4, 14.8, 17.9, 20.9, 23.8, 26.1],
  [0.0, 0.3, 1.2, 2.4, 4.4, 6.2, 7.8, 9.4, 11.1, 12.9, 15.0, 17.8, 20.7, 24.0, 26.5],
  [0.0, 0.4, 1.5, 3.0, 5.3, 7.2, 8.9, 10.3, 11.6, 13.1, 14.9, 17.4, 20.3, 23.6, 26.3],
  [0.4, 0.9, 2.3, 3.8, 6.1, 8.0, 9.5, 10.6, 11.6, 12.8, 14.3, 16.6, 19.3, 22.5, 25.2],
  [1.3, 1.9, 3.2, 4.7, 6.8, 8.6, 9.8, 10.6, 11.2, 12.1, 13.3, 15.4, 18.0, 21.0, 23.7],
  [2.5, 3.0, 4.2, 5.5, 7.5, 9.0, 9.9, 10.3, 10.6, 11.2, 12.1, 14.1, 16.5, 19.3, 22.0],
  [3.2, 3.7, 4.8, 6.0, 7.7, 9.0, 9.7, 10.0, 10.1, 10.5, 11.2, 12.8, 14.9, 17.5, 19.8],
  [4.0, 4.2, 5.2, 6.4, 7.8, 8.8, 9.5, 9.6, 9.6, 9.9, 10.3, 11.7, 13.4, 15.6, 17.6],
  [4.6, 4.5, 5.2, 6.1, 7.5, 8.6, 9.4, 9.6, 9.6, 9.7, 10.0, 11.0, 12.3, 14.0, 15.7],
  [5.2, 4.8, 5.2, 5.9, 7.4, 8.5, 9.4, 9.7, 9.8, 9.8, 9.9, 10.7, 11.7, 12.9, 14.1],
  [5.9, 5.1, 5.4, 5.9, 7.4, 8.5, 9.4, 9.8, 10.0, 10.1, 10.2, 10.8, 11.4, 12.2, 13.0],
  [6.9, 6.2, 6.3, 6.7, 7.8, 8.6, 9.2, 9.6, 9.9, 10.0, 10.2, 10.7, 11.1, 11.6, 12.2],
  [8.2, 7.6, 7.6, 7.7, 8.3, 8.8, 9.1, 9.3, 9.6, 9.9, 10.2, 10.5, 10.8, 11.1, 11.5],
]
const WEST_GROUND = 5.0

/**
 * The map's ground from a `terrain.ts grid` table (rows north to south,
 * columns west to east, `step` metres apart from -half to half, in the
 * model's frame), less `base`, the ground at y = 0. Bilinear.
 */
export function gridGround(table: number[][], half: number, step: number, base: number) {
  const n = table.length - 1
  return (p: XY) => {
    const fx = Math.min(n - 1e-3, Math.max(0, (p[0] + half) / step)), fr = Math.min(n - 1e-3, Math.max(0, (half - p[1]) / step))
    const i = Math.floor(fx), j = Math.floor(fr), u = fx - i, v = fr - j, t = table
    const z = (t[j][i] * (1 - u) + t[j][i + 1] * u) * (1 - v) + (t[j + 1][i] * (1 - u) + t[j + 1][i + 1] * u) * v
    return Math.max(0, z - base)
  }
}
const ground = gridGround(TERRAIN, 70, 10, WEST_GROUND)

/** Douglas–Peucker on an open polyline. */
export function simplify(pts: XY[], tol: number): XY[] {
  if (pts.length < 3) return pts
  const [a, b] = [pts[0], pts[pts.length - 1]]
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
  let worst = 0, k = 0
  for (let i = 1; i < pts.length - 1; i++) {
    const d = Math.abs((b[0] - a[0]) * (a[1] - pts[i][1]) - (a[0] - pts[i][0]) * (b[1] - a[1])) / L
    if (d > worst) { worst = d; k = i }
  }
  if (worst <= tol) return [a, b]
  return [...simplify(pts.slice(0, k + 1), tol).slice(0, -1), ...simplify(pts.slice(k), tol)]
}

/** A wall quad from a to b (outside to the right of a→b), its foot and head at the given heights at each end. */
function wallQuad(p: Part, a: XY, b: XY, za0: number, zb0: number, za1: number, zb1: number, out = 0) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L]
  const A: XY = [a[0] + n[0] * out, a[1] + n[1] * out], B: XY = [b[0] + n[0] * out, b[1] + n[1] * out]
  p.quad([A[0], A[1], za0], [B[0], B[1], zb0], [B[0], B[1], zb1], [A[0], A[1], za1])
}

/** A mitred offset of an open polyline, to the right of its direction. */
function offsetLine(pts: XY[], d: number): XY[] {
  return pts.map((q, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]
    const e1 = i > 0 ? unit([q[0] - a[0], q[1] - a[1]]) : unit([b[0] - q[0], b[1] - q[1]])
    const e2 = i < pts.length - 1 ? unit([b[0] - q[0], b[1] - q[1]]) : e1
    const n1: XY = [e1[1], -e1[0]], n2: XY = [e2[1], -e2[0]], m = unit([n1[0] + n2[0], n1[1] + n2[1]])
    const k = d / Math.max(0.4, m[0] * n1[0] + m[1] * n1[1])
    return [q[0] + m[0] * k, q[1] + m[1] * k] as XY
  })
}
const unit = (v: XY): XY => {
  const l = Math.hypot(v[0], v[1]) || 1
  return [v[0] / l, v[1] / l]
}

/**
 * A proud horizontal band along an open polyline (outside to its right):
 * the outer face, the top, and the two end faces. Where the ground comes
 * within `clear` of the band's foot, that stretch is left out.
 */
function rib(p: Part, line: XY[], z0: number, z1: number, d: number, clear: number) {
  const o = offsetLine(line, d)
  let start = -1
  const flush = (i0: number, i1: number) => {
    if (i1 <= i0) return
    for (let i = i0; i < i1; i++) {
      p.quad([o[i][0], o[i][1], z0], [o[i + 1][0], o[i + 1][1], z0], [o[i + 1][0], o[i + 1][1], z1], [o[i][0], o[i][1], z1])
      p.quad([line[i][0], line[i][1], z1], [o[i][0], o[i][1], z1], [o[i + 1][0], o[i + 1][1], z1], [line[i + 1][0], line[i + 1][1], z1])
    }
    const ends: [XY, XY][] = [[line[i0], o[i0]], [o[i1], line[i1]]]
    for (const [a, b] of ends) p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  }
  for (let i = 0; i < line.length; i++) {
    const ok = ground(line[i]) + clear <= z0
    if (ok && start < 0) start = i
    if ((!ok || i === line.length - 1) && start >= 0) {
      flush(start, ok ? i : i - 1)
      start = -1
    }
  }
}

function build() {
  const concrete = new Part(), win = new Part(), roof = new Part()

  const north = simplify(OSM.slice(0, NORTH_END + 1), 0.35).reverse() // east to west: outside on the right
  const rest = simplify([...OSM.slice(NORTH_END), OSM[0]], 0.35).reverse() // the east end, the back, the west end
  // The whole ring, counter-clockwise: the north front east→west, then the rest west→east.
  const ring = ccw([...north, ...rest.slice(1, -1)])

  // --- Walls. The north front is the dark window wall behind the louvres
  // above the shop floors; everything else is concrete.
  const BASE = 7 // shop floors' height over the ground
  const isNorth = (a: XY, b: XY) => north.some((q, i) => i < north.length - 1 && q === a && north[i + 1] === b)
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    const ga = ground(a), gb = ground(b)
    if (isNorth(a, b)) {
      wallQuad(concrete, a, b, 0, 0, ga + BASE, gb + BASE)
      wallQuad(win, a, b, ga + BASE, gb + BASE, H, H)
    } else {
      wallQuad(concrete, a, b, 0, 0, H, H)
    }
    // the glazed shop floors, round the whole building except the blank ends
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L > 2.5) wallQuad(win, a, b, ga + 0.6, gb + 0.6, ga + BASE - 1.4, gb + BASE - 1.4, 0.06)
  }
  capPoly(roof, ring, H, true)

  // --- The louvres: proud concrete ribs along the north front, in three
  // runs split by the two service bands (darker gaps).
  const RH = 3.1, OUT = 0.8
  const runs: [number, number][] = [[10, 71], [74.5, 101], [104.5, H]]
  for (const [a, b] of runs) {
    const n = Math.max(1, Math.round((b - a) / 4.6)), per = (b - a) / n
    for (let k = 0; k < n; k++) {
      const top = a + (k + 1) * per
      rib(concrete, north, top - RH, top, OUT, BASE)
    }
  }

  // --- The back: window panels two storeys a band, between the lobes.
  const back = rest.slice(1, -1)
  for (let i = 0; i < back.length - 1; i++) {
    const a = back[i], b = back[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const mid: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    if (L < 4 || ENDS.some((e) => Math.hypot(mid[0] - e[0], mid[1] - e[1]) < 11)) continue // the blank end walls
    const t = unit([b[0] - a[0], b[1] - a[1]]), m = Math.min(1.2, L * 0.15)
    const A: XY = [a[0] + t[0] * m, a[1] + t[1] * m], B: XY = [b[0] - t[0] * m, b[1] - t[1] * m]
    const g = Math.max(ground(a), ground(b)) + BASE + 2
    for (let z = Math.ceil(g / 6) * 6; z + 6 <= H - 2; z += 6) wallQuad(win, A, B, z + 1.4, z + 1.4, z + 5, z + 5, 0.06)
  }

  return [
    { part: concrete, material: finish('copan-concrete', 0xdcd4c4) },
    { part: win, material: PALETTE.window },
    { part: roof, material: PALETTE.roof },
  ]
}

if (import.meta.main) await save(ID, NAME, build(), { anchor: ANCHOR, bearing: 0 }, 6500)
