/**
 * Edifício Itália (Circolo Italiano; Franz Heep, 1956–1965), Avenida
 * Ipiranga 344, República, São Paulo: original procedural geometry,
 * CC0-1.0, no textures.
 *   bun generators/sao-paulo-edificio-italia.ts
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground
 * under the footprint. Anchor = OSM way/251211619's Nominatim centre,
 * lng -46.6435766, lat -23.5455295. Bearing 0: the plans are the OSM
 * rings, turned into metres about the anchor.
 *
 * Identity, in order: the slender lens-shaped tower, rounded at both
 * ends, much taller than anything round it; the close grid of concrete
 * fins and spandrels over the whole skin, warm grey-brown; the Terraço
 * Itália at the top, a glazed restaurant floor set in under a thin roof;
 * the antenna mast on the roof; the low Circolo Italiano podium wrapped
 * round the west and north of the tower.
 *
 * Evidence
 *  - Plans: the tower, OSM way/251211619 (building:part, height 168,
 *    levels 46); the podium, way/421215400 (building:part, height 14.2),
 *    which wraps the tower's west and north; the outline over both,
 *    way/421215442. The Terraço parts way/457506927–932 (min_height 158,
 *    height 163–165) lie inside the tower's top.
 *  - Heights: 165 m (pt.wikipedia "Edifício Itália"), 46 storeys; OSM
 *    168 with the roof structures. The office floors stop at 158 m and
 *    the Terraço runs 158–165 m (OSM parts). The map's Mapterhorn terrain
 *    is z12 only here (z13–z15 return 404) and falls about 14 m from the
 *    south end to the north; y = 0 is the lowest ground (north). Every OSM
 *    height is taken above the ground at the tower's middle, which the
 *    terrain puts 7 m above the north end (estimated), so the roof is at
 *    172 m here; the south end sinks into the slope.
 *  - The top: i17 and i47 show the glazed Terraço floor set back under
 *    a thin roof slab, a small plant house on the roof, and the antenna
 *    lattice standing about a third of the tower's width over it
 *    (measured from i17 and i47: about 9 m). Drawn as a tapered grey mast.
 *  - The facade: i3, i12, i47: a close grid of fins and spandrels, one
 *    window a storey, about 1.3 m wide. Grouped here into panels three
 *    storeys tall and 2.6 m wide between concrete piers, as STYLE.md asks.
 *  - Colour: the warm grey-brown concrete (i1, i47), pulled to the
 *    palette's lightness, #d2c7b8; the windows the palette's slate.
 *  - The podium: i3 (the Circolo Italiano front, curved at the north,
 *    pale stone over a glazed ground floor) and i6.
 *  - Photos (EVIDENCE):
 *    - i1 Wilfredor, "Circolo Italiano Building in São Paulo.jpg", CC0.
 *      https://commons.wikimedia.org/wiki/File:Circolo_Italiano_Building_in_S%C3%A3o_Paulo.jpg
 *    - i3 Dornicke (Lucas B. Salles), "Edifício Itália, SP.jpg", public
 *      domain. https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_It%C3%A1lia,_SP.jpg
 *    - i6 Slyronit, "Edificio Italia, Sao Paulo.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Edificio_Italia,_Sao_Paulo.jpg
 *    - i12 Felipe Mostarda, "Itália Building in São Paulo (By Felipe
 *      Mostarda).JPG", CC BY-SA 3.0.
 *      https://commons.wikimedia.org/wiki/File:It%C3%A1lia_Building_in_S%C3%A3o_Paulo_(By_Felipe_Mostarda).JPG
 *    - i17 Andre Deak, "São Paulo - Terraço Itália.jpg", CC BY 2.0.
 *      https://commons.wikimedia.org/wiki/File:S%C3%A3o_Paulo_-_Terra%C3%A7o_It%C3%A1lia.jpg
 *    - i47 Kleber Narvaes, "EDIFÍCIO ITÁLIA.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:EDIF%C3%8DCIO_IT%C3%81LIA.jpg
 *  No look-only sources. No commercial imagery. No lidar here.
 *
 * Invented or simplified: the fin grid is grouped three storeys to a
 * panel; the antenna lattice is a tapered square mast, the dishes left
 * out; the podium's roof garden, its sign and the Fazzini horse are left
 * out; the podium's windows start at the map's ground on its uphill
 * (south) side. Doubts: the absolute roof height over the sloping, coarse
 * terrain; the plant house's size (estimated from i47).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, ccw, capPoly, offset, smoothWall, save, wall } from './atl-flatiron-building'
import { gridGround } from './sao-paulo-copan'

const ID = 'sao-paulo-edificio-italia'
const NAME = 'Edifício Itália'
const ANCHOR = { lng: -46.6435766, lat: -23.5455295 }

/** OSM way/251211619, the tower. */
const TOWER: XY[] = [
  [0.55, -20.56], [-1.22, -23.52], [-1.63, -24.13], [-2.12, -24.68], [-2.67, -25.17], [-3.28, -25.58], [-3.93,
  -25.92], [-4.62, -26.18], [-5.34, -26.35], [-6.07, -26.43], [-6.81, -26.43], [-7.54, -26.33], [-8.26,
  -26.15], [-8.95, -25.88], [-9.60, -25.53], [-10.21, -25.10], [-10.76, -24.61], [-11.24, -24.05], [-11.64,
  -23.43], [-11.98, -22.78], [-12.24, -22.09], [-12.40, -21.38], [-12.46, -20.65], [-12.76, -9.90], [-12.86,
  -6.12], [-12.95, -3.32], [-12.95, -2.58], [-12.94, -1.85], [-12.90, -1.11], [-12.84, -0.38], [-12.76, 0.36],
  [-12.64, 1.09], [-12.51, 1.81], [-12.36, 2.54], [-12.18, 3.26], [-11.98, 3.97], [-11.76, 4.68], [-11.51,
  5.37], [-11.25, 6.07], [-10.96, 6.74], [-10.65, 7.42], [-10.32, 8.08], [-9.97, 8.73], [-9.22, 9.98], [-2.94,
  20.11], [-0.81, 23.56], [-0.44, 24.19], [-0.02, 24.81], [0.47, 25.35], [1.03, 25.83], [1.64, 26.24], [2.31,
  26.57], [3.01, 26.82], [3.74, 26.96], [4.47, 27.03], [5.20, 26.98], [5.94, 26.85], [6.64, 26.63], [7.32,
  26.32], [7.94, 25.92], [8.51, 25.46], [9.02, 24.92], [9.46, 24.32], [9.81, 23.67], [10.08, 22.98], [10.26,
  22.26], [10.34, 20.78], [10.76, 11.18], [10.91, 7.22], [10.85, 4.23], [10.86, 2.89], [10.74, 1.47], [11.35,
  1.26], [12.07, 1.12], [12.56, 0.72], [13.48, -2.10], [13.52, -2.81], [13.19, -4.24], [12.90, -4.90], [10.56,
  -6.72], [9.92, -6.84], [9.22, -6.61], [8.68, -6.68], [7.90, -8.30],
]
/** OSM way/421215400, the podium round the tower's west and north. */
const PODIUM: XY[] = [
  [22.52, -19.62], [5.80, -23.29], [0.55, -20.56], [7.90, -8.30], [8.68, -6.68], [9.22, -6.61], [9.92, -6.84],
  [10.56, -6.72], [12.90, -4.90], [13.19, -4.24], [13.52, -2.81], [13.48, -2.10], [12.56, 0.72], [12.07,
  1.12], [11.35, 1.26], [10.74, 1.47], [10.86, 2.89], [10.85, 4.23], [10.91, 7.22], [10.76, 11.18], [10.34,
  20.78], [10.26, 22.26], [10.08, 22.98], [9.81, 23.67], [9.46, 24.32], [9.02, 24.92], [8.51, 25.46], [7.94,
  25.92], [7.32, 26.32], [6.64, 26.63], [5.94, 26.85], [5.20, 26.98], [4.47, 27.03], [3.74, 26.96], [3.01,
  26.82], [2.31, 26.57], [1.64, 26.24], [1.03, 25.83], [0.47, 25.35], [-0.02, 24.81], [-0.44, 24.19], [-0.81,
  23.56], [-2.94, 20.11], [-9.22, 9.98], [-9.97, 8.73], [-10.32, 8.08], [-10.65, 7.42], [-10.96, 6.74],
  [-11.25, 6.07], [-11.51, 5.37], [-11.76, 4.68], [-11.98, 3.97], [-12.18, 3.26], [-12.36, 2.54], [-12.51,
  1.81], [-12.64, 1.09], [-12.76, 0.36], [-12.84, -0.38], [-12.90, -1.11], [-12.94, -1.85], [-12.95, -2.58],
  [-12.95, -3.32], [-12.86, -6.12], [-18.23, -6.36], [-27.71, 3.74], [-8.13, 22.35], [-5.83, 24.54], [-3.78,
  26.49], [-1.83, 28.34], [-1.50, 28.67], [-1.33, 28.84], [-0.80, 29.29], [-0.22, 29.71], [0.39, 30.08],
  [0.71, 30.23], [1.02, 30.39], [1.69, 30.65], [2.39, 30.87], [3.10, 31.03], [3.53, 31.08], [3.83, 31.13],
  [4.56, 31.17], [5.30, 31.16], [6.03, 31.08], [6.77, 30.96], [7.48, 30.77], [8.18, 30.54], [8.86, 30.24],
  [9.51, 29.91], [10.13, 29.51], [10.72, 29.08], [11.27, 28.61], [11.77, 28.09], [12.22, 27.54], [12.62,
  26.96], [12.97, 26.34], [13.27, 25.71], [13.50, 25.06], [13.67, 24.40], [16.57, 9.98], [17.71, 4.32],
  [18.88, -1.51], [20.63, -10.25],
]

/** Mapterhorn z12 under the site (`terrain.ts grid`, 10 m steps, -40 to 40, rows north to south). */
const TERRAIN = [
  [4.8, 4.7, 4.1, 3.1, 2.0, 1.1, 0.3, 0.0, 0.1],
  [6.0, 5.9, 5.5, 4.7, 3.6, 2.9, 2.3, 2.2, 2.3],
  [7.2, 7.2, 6.9, 6.3, 5.4, 4.8, 4.4, 4.4, 4.5],
  [8.7, 9.0, 8.9, 8.4, 7.7, 7.1, 6.7, 6.7, 6.7],
  [10.3, 10.9, 11.0, 10.6, 10.1, 9.5, 9.1, 8.9, 8.8],
  [12.2, 13.0, 13.2, 13.0, 12.7, 12.1, 11.6, 11.1, 10.8],
  [13.8, 14.9, 15.4, 15.4, 15.3, 14.7, 14.1, 13.3, 12.7],
  [15.4, 16.8, 17.6, 17.9, 17.8, 17.3, 16.6, 15.5, 14.5],
  [16.9, 18.7, 19.8, 20.3, 20.4, 19.6, 18.7, 17.5, 16.3],
]
const RAW = gridGround(TERRAIN, 40, 10, 0)
const LOW = Math.min(...[...TOWER, ...PODIUM].map(RAW))
const ground = (p: XY) => Math.max(0, RAW(p) - LOW)

const LIFT = 7 // OSM heights are over the tower's middle, 7 m above the north end
const BODY = 158 + LIFT, TERRACE = 165 + LIFT, PODIUM_TOP = 14.2 + LIFT

/** Points every `step` metres round a closed ring. */
export function resample(ring: XY[], step: number): XY[] {
  const segs = ring.map((a, i) => {
    const b = ring[(i + 1) % ring.length]
    return { a, b, L: Math.hypot(b[0] - a[0], b[1] - a[1]) }
  })
  const total = segs.reduce((s, x) => s + x.L, 0), n = Math.max(3, Math.round(total / step))
  const out: XY[] = []
  let k = 0, acc = 0
  for (let i = 0; i < n; i++) {
    const d = (i * total) / n
    while (acc + segs[k].L < d && k < segs.length - 1) acc += segs[k++].L
    const t = (d - acc) / (segs[k].L || 1)
    out.push([segs[k].a[0] + (segs[k].b[0] - segs[k].a[0]) * t, segs[k].a[1] + (segs[k].b[1] - segs[k].a[1]) * t])
  }
  return out
}

/** Whether a point lies inside a ring. */
function inside(p: XY, ring: XY[]) {
  let c = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j]
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) c = !c
  }
  return c
}

/** A panel on the wall a→b (outside to the right), inset by `m` at each end, between z0 and z1. */
function panel(p: Part, a: XY, b: XY, m: number, z0: number, z1: number, out = 0.06) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [t[1], -t[0]]
  const P = (s: number, z: number): V3 => [a[0] + t[0] * s + n[0] * out, a[1] + t[1] * s + n[1] * out, z]
  p.quad(P(m, z0), P(L - m, z0), P(L - m, z1), P(m, z1))
}

function build() {
  const skin = new Part(), win = new Part(), roof = new Part(), stone = new Part()

  // --- The tower: smooth skin, resampled so each facet is one 2.6 m bay.
  const ring = resample(ccw(TOWER), 2.6)
  smoothWall(skin, ring, 0, BODY)
  // Window panels three storeys (10.5 m) a band, from over the podium.
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    for (let z = PODIUM_TOP + 1.5; z + 10.5 <= BODY - 1; z += 10.5) panel(win, a, b, 0.6, z + 1.0, z + 9.5)
  }
  // The Terraço: a glazed floor set 1 m in, under a thin roof slab that
  // comes back out to the skin; a plant house and the mast on top.
  const inner = offset(ring, -1.0)
  wall(skin, inner, BODY, TERRACE - 1.3) // a sill under the glass
  for (let i = 0; i < inner.length; i++) panel(win, inner[i], inner[(i + 1) % inner.length], 0, BODY + 0.9, TERRACE - 1.3, 0.04)
  capPoly(roof, ring, BODY, true) // the terrace floor's edge, round the glazing
  const lip = offset(ring, 0.3)
  wall(skin, lip, TERRACE - 1.3, TERRACE)
  capPoly(skin, lip, TERRACE - 1.3, false)
  capPoly(roof, lip, TERRACE, true)
  // the plant house: a box on the tower's axis (bearing 11°), well inside the lens
  const house = ccw([[-4, -7], [4, -7], [4, 9], [-4, 9]].map(([u, v]) => [0.5 + u * 0.982 + v * 0.191, 0.5 - u * 0.191 + v * 0.982] as XY))
  wall(skin, house, TERRACE, TERRACE + 3.2)
  capPoly(roof, house, TERRACE + 3.2, true)
  // The antenna: a square lattice drawn as a solid tapered mast, 9 m over the plant house.
  {
    const c: XY = [1.5, 2], z0 = TERRACE + 3.2, z1 = z0 + 9, r0 = 1.4, r1 = 0.35
    const sq = (r: number, z: number): V3[] => [[c[0] - r, c[1] - r, z], [c[0] + r, c[1] - r, z], [c[0] + r, c[1] + r, z], [c[0] - r, c[1] + r, z]]
    roof.loft([sq(r0, z0), sq(r1, z1)])
    roof.cap(sq(r1, z1), true)
  }

  // --- The podium: pale stone, glazed at the street.
  const pod = ccw(PODIUM)
  const towerEdge = offset(ring, 0.5)
  wall(stone, pod, 0, PODIUM_TOP)
  capPoly(roof, pod, PODIUM_TOP, true)
  for (let i = 0; i < pod.length; i++) {
    const a = pod[i], b = pod[(i + 1) % pod.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 3 || inside([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], towerEdge)) continue // against the tower
    const z0 = Math.max(PODIUM_TOP - 8.5, Math.max(ground(a), ground(b)) + 0.8) // start at the street on the uphill side
    if (PODIUM_TOP - 2 - z0 >= 2) panel(win, a, b, 0.6, z0, PODIUM_TOP - 2)
  }

  return [
    { part: skin, material: finish('italia-concrete', 0xd2c7b8) },
    { part: win, material: PALETTE.window },
    { part: roof, material: PALETTE.roof },
    { part: stone, material: PALETTE.stone },
  ]
}

if (import.meta.main) await save(ID, NAME, build(), { anchor: ANCHOR, bearing: 0 }, 5000)
