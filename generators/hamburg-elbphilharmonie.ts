/**
 * Elbphilharmonie, Hamburg (Herzog & de Meuron, 2007-2016, on Werner
 * Kallmorgen's Kaispeicher A of 1963): original procedural geometry, CC0-1.0.
 * bun generators/hamburg-elbphilharmonie.ts
 * Writes models/hamburg-elbphilharmonie.glb (Low) and
 * models/hamburg-elbphilharmonie.detail.glb (High: every glass bay, the pane
 * joints, rounder shapes and a finer roof).
 *
 * Model frame: x east, y north, z up, metres, bearing 0. Origin = 9.98421 E,
 * 53.54129 N. z is the height above German sea level (NHN): y = 0 is the
 * water round the quay, the lowest ground under the footprint. The quay the
 * brick stands on is about 8.5 m up, so below it the walls are a plain
 * concrete plinth.
 *
 * What makes it the Elbphilharmonie, and how each is drawn
 * 1. The wave roof: eight concave bowls between sharp ridges, rising to
 *    points on the walls from 109 m at the western tip to about 80 m, white,
 *    with the three roof openings and a thin dark rim along the glass.
 * 2. The glass: a grid of tall rectangular panes; in High, curved panes that
 *    swell out and open an almond-shaped slit along a joint, and U-shaped
 *    loggias with a belly of glass, a pale hood and a window set back. Low
 *    keeps the glass flat, with the windows as rectangles and flat hoods. The
 *    printed dots and reflections on the real glass are not drawn.
 * 3. The red brick Kaispeicher below, with its grid of small square windows,
 *    the slots with their concrete landings and the big window on the west end.
 * 4. The recessed Plaza gap between brick and glass.
 * 5. The two arches that open the Plaza into the glass: the broad shallow
 *    vault on the Elbe side with its columns and the tall rounded one towards
 *    the city, both smooth white shells running down to the Plaza floor,
 *    framed in dark.
 *
 * Sources
 * - OSM way/24981342 (outline) and building:part ways 525401027, 527238886,
 *   527238887, (c) OpenStreetMap contributors, ODbL: the four corners, and
 *   527238886 as the line of the recessed Plaza walls.
 * - Digitales Hoehenmodell Hamburg, bDOM (surface model, 1 m, 2022),
 *   (c) Freie und Hansestadt Hamburg, LGV, dl-de/by-2-0, tile
 *   dom1_32_565_5932: the roof's bowls and ridges.
 *   https://suche.transparenz.hamburg.de/dataset/digitales-hoehenmodell-hamburg-bdom
 * - DOP orthophoto 2025, same publisher and licence
 *   (https://geodienste.hamburg.de/wms_dop_zeitreihe_unbelaubt): the roof's
 *   ridges and openings.
 * - Published (https://de.wikipedia.org/wiki/Elbphilharmonie,
 *   https://en.wikipedia.org/wiki/Elbphilharmonie): about 110 m high, the
 *   eastern side about 30 m lower, the Plaza at 37 m, 26 floors.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Elbphilharmonie from south, 2024", Tdn70, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie_from_south,_2024.jpg
 *   "Elbphilharmonie from north, 2024", Tdn70, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie_from_north,_2024.jpg
 *   "Elbphilharmonie from south-2025-msu-4907-", Matthias Suessen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie_from_south-2025-msu-4907-.jpg
 *   "Elbphilharmonie msu 2018 N-7526", Matthias Suessen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie_msu_2018_N-7526.jpg
 *   "Elbphilharmonie Hamburg August 2023", Niels Johannes, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie_Hamburg_August_2023.jpg
 *   "Hubschrauberflug Hamburg", Mario Lang, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Hubschrauberflug_Hamburg.jpg
 *   "\"Cap San Diego\" & Elbphilharmonie elbseitig (Hamburg, 2019)",
 *     JoachimKohler-HB, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:%22Cap_San_Diego%22_%26_Elbphilharmonie_elbseitig_(Hamburg,_2019).jpg
 *   "Hamburg, Elbphilharmonie -- 2023 -- 6565" and "-- 6568", Dietmar Rabich,
 *     CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Elbphilharmonie_--_2023_--_6565.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Elbphilharmonie_--_2023_--_6568.jpg
 *   "Elbphilharmonie Hamburg" (2016, under construction), Thomas Wolf,
 *     www.foto-tw.de, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie_Hamburg.jpg
 *   "Elbphilharmonie South facade 2017", sophiabrandenburg, CC0
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie_South_facade_2017.jpg
 *   "Hamburg, Elbphilharmonie -- 2023 -- 6569" and "-- 6602", Dietmar
 *     Rabich, CC BY-SA 4.0 (the loggias, slits and swelling panes close up)
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Elbphilharmonie_--_2023_--_6569.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Elbphilharmonie_--_2023_--_6602.jpg
 *   "Elbphilharmonie, Februar 2015-4962", Raimond Spekking, CC BY-SA 4.0
 *     (the pane grid and almond slits)
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie,_Februar_2015-4962.jpg
 *   "Elbphilharmonie - Hamburg 03", H. Zell, CC BY-SA 3.0 (the Elbe arch)
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie_-_Hamburg_03.jpg
 *   "Elbphilharmonie-Nacht-(Hamburg)-msu-2021-4955-", Matthias Suessen,
 *     CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie-Nacht-(Hamburg)-msu-2021-4955-.jpg
 *
 * Measured / published / estimated
 * - Measured on the surface model: the ridge lines, and each bowl's depth and
 *   curve (fitted, 0.3 to 0.7 m rms). The west wall's roofline.
 * - Measured by fitting a camera to roof corners and peaks in "from south,
 *   2024", "from south-2025" and "from north, 2024" (4-6 px rms) and
 *   flattening each wall: the other three rooflines, brick top 36 m, glass
 *   from 39.3 m, quay 8-9 m, the slots, brick windows, arches and loggias, to
 *   about 1 m; which panes carry a slit and which are lit at night (south and west).
 * - Estimated: the pane size (about 2.15 by 3.35 m, from the photos' joints),
 *   how far panes swell and loggias reach back, which way each slit opens,
 *   the slits behind the cranes, the lit rooms of the north and east walls, the east wall's
 *   windows and entrance (one oblique photo, half hidden), the depth of both
 *   arch vaults, the north plinth's posts.
 * - Left out: the three harbour cranes on the quay (separate structures), the
 *   quay itself and its stairs, the roof's round aluminium discs, railings.
 * - Night: the lit panes of the south and west walls follow "from
 *   south-2025", as do the lit slot landings; the Plaza band and arches glow
 *   and the brick is washed from its foot. The north and east walls' lit
 *   rooms are invented.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

type XY = [number, number]
type UZ = [number, number]

const QUAY = 8.5, BRICK = 36, GLASS = 39.3

// ===== Plan: the four corners (OSM way/24981342) ============================
const SW: XY = [-62.6, 7.6], SE: XY = [50.1, -46], NE: XY = [43.5, 36.9], NW: XY = [-63.9, 28.6]
/** The recessed Plaza walls (OSM way/527238886), one corner per outline corner. */
const iSW: XY = [-53.1, 5.3], iSE: XY = [47.1, -42.8], iE: XY = [41.7, 11.7], iNE: XY = [41.5, 34], iNW: XY = [-59.1, 26.5]

/** A wall's frame: u runs left to right seen from outside; d is out of the wall. */
function wallFrame(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  const N: V3 = [t[1], -t[0], 0]
  const P = (u: number, z: number, d = 0): V3 => [a[0] + t[0] * u + N[0] * d, a[1] + t[1] * u + N[1] * d, z]
  return { L, N, P }
}
type Wall = ReturnType<typeof wallFrame> & { top: UZ[] }

// ===== Roof data (surface model) ============================================
/**
 * The roofline along each wall as [u, height], u from the wall's left end:
 * traced against the sky on the flattened photos (west: surface model), with a
 * sharp point wherever two of its curves meet.
 */
const TOP_S: UZ[] = [[0, 109.1], [1.4, 107.3], [3, 106.4], [5.1, 105.1], [7.7, 103.1], [10.9, 100.4], [14.5, 97.8], [18.5, 96], [22.7, 94.9], [26.7, 94.6], [30.3, 94.9], [33.5, 95.6], [36.1, 96.6], [38.2, 97.6], [39.8, 98.5], [41.2, 99.8], [42.6, 97.8], [44.2, 95.9], [46.1, 93.6], [48.5, 90.9], [51.4, 88.2], [54.8, 85.6], [58.6, 83.2], [62.7, 81.4], [66.8, 80.5], [70.9, 80.2], [74.7, 80.8], [78.1, 81.8], [81, 83], [83.4, 84.2], [85.3, 85.6], [86.9, 86.6], [88.3, 87.9], [89.6, 86.6], [91.2, 85.8], [93.3, 84.4], [95.9, 82.9], [99.1, 81.4], [102.7, 79.9], [106.5, 78.6], [110.4, 77.9], [114, 77.8], [117.2, 78.1], [119.8, 78.8], [121.9, 79.6], [123.5, 80.5], [124.8, 81.6]]
const TOP_E: UZ[] = [[0, 81.6], [2.9, 80.6], [4.8, 79.9], [7.2, 79.4], [10.1, 79], [13.5, 78.9], [17.2, 79], [21.1, 79.6], [25.1, 80.4], [28.8, 81.5], [32.2, 82.7], [35.1, 83.8], [37.5, 84.8], [39.4, 85.6], [41, 86.4], [42.3, 87.2], [43.7, 86], [45.3, 85.2], [47.4, 84.2], [49.9, 82.7], [53.1, 81], [56.7, 79.2], [60.7, 78.5], [64.8, 78.5], [68.7, 78.9], [72.4, 79.8], [75.5, 80.8], [78.1, 81.8], [80.1, 82.7], [81.8, 83.2], [83.16, 83.1]]
const TOP_N: UZ[] = [[0, 83.1], [1.4, 81.8], [3.3, 81.4], [5.9, 80.9], [9.2, 80.5], [13.1, 80.5], [17.3, 81.1], [21.2, 82.3], [24.5, 83.8], [27.1, 85.4], [29, 86.6], [30.4, 87.9], [31.8, 86.6], [33.3, 85.9], [35.1, 85], [37.3, 84.1], [40, 83.2], [43.1, 82.4], [46.7, 82], [50.5, 82], [54.5, 82.5], [58.5, 83.7], [62.3, 86.1], [65.9, 88.7], [69, 91.3], [71.7, 93.4], [73.9, 95.4], [75.7, 97.1], [77.2, 98.3], [78.6, 99.9], [80, 98.2], [81.8, 97.2], [84.2, 96.1], [87.4, 94.9], [91.2, 94.4], [95.1, 94.6], [98.9, 95.6], [102.1, 97], [104.5, 98.4], [106.3, 99.5], [107.72, 100.9]]
const TOP_W: UZ[] = [[0, 100.9], [4.3, 99], [6.5, 98.9], [9.1, 99.4], [14.1, 102.3], [16.1, 104], [18.5, 106.4], [21.04, 109.1]]

const south: Wall = { ...wallFrame(SW, SE), top: TOP_S }
const east: Wall = { ...wallFrame(SE, NE), top: TOP_E }
const north: Wall = { ...wallFrame(NE, NW), top: TOP_N }
const west: Wall = { ...wallFrame(NW, SW), top: TOP_W }
// End each profile exactly on its corner, so neighbouring walls meet.
for (const w of [south, east, north, west]) w.top[w.top.length - 1][0] = w.L

function interp(line: UZ[], u: number) {
  if (u <= line[0][0]) return line[0][1]
  for (let i = 1; i < line.length; i++) {
    const [u0, z0] = line[i - 1], [u1, z1] = line[i]
    if (u <= u1) return z0 + (z1 - z0) * (u - u0) / (u1 - u0)
  }
  return line[line.length - 1][1]
}

/**
 * The two arches in the glass: the bottom edge of the wall rises along them.
 * The Elbe one is broad and shallow (u 57.3-85, 5.45 m high, its top off
 * centre), the city one a tall half ellipse (u 27.5-37.2, 15.1 m high).
 */
let ARCH_S: UZ[] = [], ARCH_N: UZ[] = []
function setArches(n: number) {
  const half = (i: number) => -Math.cos(Math.PI * i / n)
  ARCH_S = Array.from({ length: n + 1 }, (_, i): UZ => {
    const x = half(i)
    return [70 + x * (x < 0 ? 12.7 : 15), GLASS + 5.45 * Math.max(0, 1 - x * x) ** 0.8]
  })
  ARCH_N = Array.from({ length: n + 1 }, (_, i): UZ => {
    const x = half(i)
    return [32.35 + 4.85 * x, GLASS + 15.1 * Math.sqrt(Math.max(0, 1 - x * x)) ** 0.9]
  })
}
const archOf = (w: Wall) => (w === south ? ARCH_S : w === north ? ARCH_N : undefined)
function bottomOf(w: Wall, u: number) {
  const a = archOf(w)
  return a && u > a[0][0] && u < a[a.length - 1][0] ? interp(a, u) : GLASS
}

// Interior ridge lines [x, y, z], from the surface model.
const R: Record<string, V3[]> = {
  SWN1: [[-58.3, 10.5, 106.2], [-54.3, 13.9, 103.5], [-50.3, 17.2, 101.6], [-46.3, 20.5, 100.3], [-42.3, 23.9, 99.6], [-38.1, 27, 99.6]],
  N1S2: [[-32.8, 26, 98.6], [-32, 20.8, 97.2], [-31.9, 15.5, 96.2], [-31.5, 10.3, 95.8], [-30, 5.3, 95.7], [-28.1, 0.4, 96.8], [-27.1, -4.7, 98.1]],
  N1X: [[-30.2, 27.9, 97.1], [-26.3, 24.3, 94.1], [-22, 21, 91.8], [-18.1, 17.4, 90.7], [-14, 14, 90.8], [-10.1, 10.4, 92.1]],
  XS1: [[-3.9, 2.6, 90.9], [-1.5, -1.7, 88.7], [1, -5.8, 86.9], [3.6, -9.9, 85.7], [5.9, -14.2, 85.1], [8.5, -18.3, 85.3], [11, -22.5, 85.9], [13.6, -26.6, 87.2]],
  N2X: [[10.7, 30.6, 86.6], [8, 26.6, 85.5], [5, 22.8, 85.3], [1.9, 19.1, 86.2], [-0.9, 15.2, 87.9], [-4, 11.5, 90.7]],
  XS2: [[-10.3, 4, 91], [-14.2, 0.5, 89.8], [-18, -3.1, 91.1], [-21.8, -6.6, 94.5]],
  N2E1: [[17.2, 30.5, 86.6], [20.4, 26.8, 85.1], [23.7, 23.1, 84], [26.9, 19.4, 83.4], [30.6, 16, 82.6], [33.5, 12, 83.2], [36.9, 8.5, 83.6], [40.2, 4.8, 84.5], [42.5, 0.2, 85.6]],
  E1S1: [[42.6, -6, 85.5], [39, -9.5, 84.1], [35.4, -13.1, 83.3], [31.9, -16.7, 83.1], [28.2, -20.1, 83.5], [24.5, -23.5, 84.6], [21, -27.1, 86.3]],
}
const SADDLE: V3 = [-6.6, 7, 93]

// ===== Geometry helpers =====================================================
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const crossV = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]

/** A flat triangle wound to face the side `out` points to; slivers dropped. */
function tri(part: Part, a: V3, b: V3, c: V3, out: V3) {
  let n = crossV(sub(b, a), sub(c, a))
  const l = Math.hypot(...n)
  if (l < 1e-3) return
  if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) { [b, c] = [c, b]; n = [-n[0], -n[1], -n[2]] }
  part.tri(a, b, c)
}
/** A planar convex polygon facing `out`. */
function poly(part: Part, pts: V3[], out: V3) {
  for (let i = 1; i < pts.length - 1; i++) tri(part, pts[0], pts[i], pts[i + 1], out)
}

/** A repeatable pseudo-random number in 0..1 for a bay. */
const hash = (a: number, b: number, c = 0) => {
  const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453
  return s - Math.floor(s)
}

// ===== Balcony hoods, [u, z, width, height], read off the flattened walls ===
const px = (list: number[][], w: number, h: number) => list.map(([x, y]): [number, number, number, number] => [x / 8, 112 - y / 8, w, h])
const HOODS = new Map<Wall, [number, number, number, number][]>([
  [south, [
    ...px([[66, 133], [33, 160], [101, 160], [175, 162], [274, 163], [72, 187], [136, 188], [210, 188], [244, 189], [343, 190], [37, 214], [106, 214], [205, 215], [309, 216], [66, 240], [176, 240], [314, 242], [33, 266], [101, 267], [210, 268], [274, 268], [71, 294], [141, 294], [66, 320], [136, 320], [38, 347], [101, 347], [239, 348], [66, 373], [106, 374], [205, 374], [71, 400], [141, 400], [33, 426], [136, 428], [176, 454]], 3, 2.9),
    [80.2, 67.6, 4.8, 4], [78.2, 57.8, 4.8, 4], [67.5, 52.4, 5, 3.8], [115.8, 74.6, 2.6, 2.4], [85.6, 45.4, 2.6, 2.4],
  ]],
  [north, [
    ...px([[642, 156], [682, 156], [648, 182], [712, 182], [786, 182], [612, 210], [678, 210], [747, 210], [572, 237], [642, 237], [713, 237], [788, 237], [682, 264], [747, 265], [712, 290], [754, 291], [718, 318], [781, 318], [682, 345], [746, 345], [712, 372], [752, 372], [718, 399], [785, 399], [682, 425], [746, 425], [783, 452], [818, 478], [812, 505]], 2.8, 2.5),
    [33.2, 62.6, 5, 4], [70.5, 68, 5, 4], [77, 58, 5, 4],
  ]],
  [west, px([[82, 133], [88, 160], [45, 187], [128, 187], [15, 213], [85, 213], [45, 240], [122, 240], [88, 266], [50, 322], [128, 320], [14, 347], [88, 347], [45, 373], [82, 373], [45, 400], [18, 427], [88, 427], [50, 454], [128, 454], [88, 480], [83, 507]], 3, 2.9)],
  [east, []],
])

/**
 * The panes with an open slit along their left joint (v), read off the
 * flattened photos: a row of panes per word, from the bottom, left to right.
 * - is above the roof. The south wall's panes behind the cranes are filled in
 * with the same mix.
 */
const SLITS = new Map<Wall, string>([
  [south, '........................................v.........v...v.v. ..v.v...v...v.........v...v...........v.v.v.....v.v.v..vv. ....v.v...v.v...v.............v...v...v.....v.vvv..vv..v.. ....v...v...v...v.....v.v.v.v...v...v.....vv....vv........ ....v.....v.....v...........v...........v.v...........v... ..v.....v...............v...........vv...v...........vv.v. ....v...v.....v.......................v..vv.v.vvv......v.. ....v.v.....v.........................v.v.....v...vv....v. ..v...v...v...v......................vv.......v.....v..... ....v...v...............................v.......v...v..... ....v...v...................v.....v...v.v.v.....v.....v... ..v...v.....v...v...........................v.....-----... ....v.....v.......v..........-------.......... ..v...v.....v.....v.......-------------.... ....v...v...v.v.....v... ..v...v...v.....v..... ....v.....----....... ......------------.. .... .. - -'],
  [north, '.v.v.v...v.v......................v...........v... .v.v.v.v...v.........v...v.v...v...v.......v...v.. ...v.v.............v.........v...v...v.v.v.v...v.. ...v.....v.........v.......v.........v.v.v.v...v.. .....v.............v.....................v...v.... .v.v...v.....v.....................vv..v...v...... ...v.......v...................................... .....v..........v........................v........ .v.....v........................vv.........v...... ...........v.................................v.... .....v.v...v.............................v........ ...........................................v...... .--------........................v.......v........ ------------....------------...........v.......... ------------------------------...........v........ --------------------------------.................. ----------------------------------.......----..... ------------------------------------.-----------.. - - - -'],
  [east, '.vvv.v.....v..vvv...v...v..v...v.v....v .vv....v.....v..vvv...v...vv.v...v.v..v ......v..v.v.v.v..v...v.v.v..v.v.v..v.. ....v....v...v...v......v......v.v.v... ......v.vv...v.....vv...v......v.v.v.v. ....v.v...v....v...v.vv.v.v..v...v....v ..v.......vv...v....v...v.v....v.v.v.v. ...vv.v...v.vvvv...v.vv.v...v....v..... .vvv.vv.v........v.v..v.v.v......v.v... ....vv....v.v....v...v.vv.v....v.v..... .....vv.......vv.....v.vv.v...........v ....................................... --------------..........------------... ------------------.... - - - - - - - -'],
])
/**
 * The panes lit at night (1), read off the flattened night photo of the south
 * and west walls; the other two walls' rooms are scattered by chance.
 */
const ROOMS = new Map<Wall, string>([
  [south, '0000000000000000000000000001111111111000000000000000001 00010100000111111110000001111001100111111001000111 000100000001011111111111111111111111111110001 00011111111111111111111110011111111111111 000101000000010000000000000111111101011111110001000001001 0000000000011111111111111111111111011111110001010000001 0100000000011111111111111111111111111111111000010011 000000000000000111110111111111111111101110001100000001 00000001001000011111111111111111111111111 000000000000000000000000000000000000000000010000001 000000000000000001000000000110000000110110000001000001111 0000000000000000000000000001100000011101111111111 000000000000000000100000000000000000000001111 000000000000000000000000000000000000000001 0 0 0 0 00001 0 0 0'],
  [west, '0 001 0 0 0 0 0000110101 0011 0 0 01111 0 0 0 0 1111 1111 1 0 0 0 0'],
])
/** A pane's height, and about its width. */
const PH = 3.35, PANE = 2.15

/** The roof openings seen on the orthophoto, in plan. */
const OPENINGS: { pts: XY[]; glass?: boolean }[] = [
  { pts: [[21.2, 13.5], [22.8, -13.6], [32, -13.2], [30.3, 14.2]] },
  { pts: [[-29.5, 18.2], [-28.5, 6.8], [-20.2, 3.2], [-25, 18.5]] },
  { pts: [[29.5, -29.5], [41.8, -39.2], [45.5, -33.2], [37, -33.5]], glass: true },
  ...([[16, 22.8, 2.6], [18, 18.2, 3], [16, 1.6, 3.2], [-17.5, 12, 3]] as number[][])
    .map(([x, y, s]) => ({ pts: [[x - s / 2, y - s / 2], [x + s / 2, y - s / 2], [x + s / 2, y + s / 2], [x - s / 2, y + s / 2]] as XY[] })),
]

/** The part of triangle `t` inside the convex, counter-clockwise polygon `clip`. */
function clipTo(t: XY[], clip: XY[]) {
  let out = t
  for (let i = 0; i < clip.length && out.length; i++) {
    const a = clip[i], b = clip[(i + 1) % clip.length]
    const side = (p: XY) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])
    const next: XY[] = []
    out.forEach((p, k) => {
      const q = out[(k + 1) % out.length], sp = side(p), sq = side(q)
      if (sp >= 0) next.push(p)
      if (sp * sq < 0) next.push([p[0] + (q[0] - p[0]) * sp / (sp - sq), p[1] + (q[1] - p[1]) * sp / (sp - sq)])
    })
    out = next
  }
  return out
}
const ccw = (p: XY[]) => {
  const area = p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
  return area > 0 ? p : [...p].reverse()
}

/**
 * The model at one level of detail. `detail` adds every glass bay and the pane
 * joints, a finer roof and rounder hoods, arches and lenses.
 */
function build(detail: boolean) {
const glass = new Part()  // the curtain wall
const dark = new Part()   // unlit bays, slots, brick windows, roof openings
const lit = new Part()    // bays and windows that are lit at night, the Plaza band
const brick = new Part()  // the Kaispeicher
const white = new Part()  // the roof, balcony hoods, arch vaults, soffits
const quay = new Part()   // cool grey: the plinth, Plaza floor, floor lines
setArches(detail ? 18 : 10)

const walls = [south, east, north, west]

// ----- The glass body -------------------------------------------------------
const samples = (w: Wall) => {
  // The low model takes every other point of the roofline, keeping the peaks.
  const line = detail || w === west ? w.top : w.top.filter(([, z], i) => i % 2 === 0 || i === w.top.length - 1 || (z > w.top[i - 1][1] && z > w.top[i + 1][1]))
  const us = [...line.map((p) => p[0]), ...(archOf(w) ?? []).map((p) => p[0])].sort((a, b) => a - b)
  return us.filter((u, i) => !i || u - us[i - 1] > 0.05)
}
// ----- The roof: eight bowls between the ridges -----------------------------
/** The stretch of a wall's top between two u, as roof edge points. */
const edge = (w: Wall, u0: number, u1: number): V3[] =>
  [u0, ...samples(w).filter((u) => u > u0 + 0.6 && u < u1 - 0.6), u1].map((u) => w.P(u, interp(w.top, u)))
const at = (w: Wall, u: number) => w.P(u, interp(w.top, u))
const vSW = at(south, 0), N1 = at(north, 78.6), N2 = at(north, 30.4), E1 = at(east, 42.3), S1 = at(south, 88.3), S2 = at(south, 41.2)
const ridge = (name: string, a: V3, b: V3): V3[] => [a, ...R[name], b]
const rSWN1 = ridge('SWN1', vSW, N1), rN1S2 = ridge('N1S2', N1, S2), rN1X = ridge('N1X', N1, SADDLE), rXS1 = ridge('XS1', SADDLE, S1)
const rN2X = ridge('N2X', N2, SADDLE), rXS2 = ridge('XS2', SADDLE, S2), rN2E1 = ridge('N2E1', N2, E1), rE1S1 = ridge('E1S1', E1, S1)
const back = (r: V3[]) => [...r].reverse()
// Each bowl's rim, counter-clockwise from above, as runs that end on the next run's start.
const bowls: V3[][][] = [
  [rSWN1, edge(north, 78.6, north.L), edge(west, 0, west.L)],
  [edge(south, 0, 41.2), back(rN1S2), back(rSWN1)],
  [rN1S2, back(rXS2), back(rN1X)],
  [edge(north, 30.4, 78.6), rN1X, back(rN2X)],
  [edge(south, 41.2, 88.3), back(rXS1), rXS2],
  [rXS1, back(rE1S1), back(rN2E1), rN2X],
  [rN2E1, edge(east, 42.3, east.L), edge(north, 0, 30.4)],
  [edge(south, 88.3, south.L), edge(east, 0, 42.3), rE1S1],
]
const roofTris: V3[][] = []
/**
 * Each bowl's lowest height and how sharply it rises to its rim, fitted to the
 * surface model (0.3 to 0.7 m rms): the height a fraction t of the way from the
 * middle to the rim point p is low + (p - low) * t ^ power.
 */
const FIT = [[96.2, 1.1], [95.4, 1.4], [90.3, 1.0], [82.1, 1.4], [81.8, 1.6], [79.2, 1.9], [79.7, 1.4], [80.4, 1.6]]
for (const [bowl, runs] of bowls.entries()) {
  const [low, power] = FIT[bowl]
  const rim = runs.flatMap((r) => r.slice(0, -1))
  // The area centroid, the bowl's middle.
  let A = 0, cx = 0, cy = 0
  rim.forEach((p, i) => {
    const q = rim[(i + 1) % rim.length], k = p[0] * q[1] - q[0] * p[1]
    A += k; cx += (p[0] + q[0]) * k; cy += (p[1] + q[1]) * k
  })
  cx /= 3 * A; cy /= 3 * A
  const steps = detail ? [1, 0.84, 0.64, 0.42, 0.2] : [1, 0.68, 0.36]
  const rings = steps.map((t) => rim.map((p): V3 => t === 1 ? p
    : [cx + (p[0] - cx) * t, cy + (p[1] - cy) * t, low + (p[2] - low) * t ** power]))
  const centre: V3 = [cx, cy, low]
  const verts: V3[] = [...rings.flat(), centre], faces: number[][] = []
  const n = rim.length
  for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = k * n + i, b = k * n + j, c = a + n, d = b + n
    faces.push([a, b, d], [a, d, c])
  }
  for (let i = 0; i < n; i++) faces.push([(rings.length - 1) * n + i, (rings.length - 1) * n + (i + 1) % n, verts.length - 1])
  // Smooth within the bowl, so only the ridges between bowls stay crisp.
  const sum = verts.map((): V3 => [0, 0, 0])
  const kept = faces.filter((f) => {
    const [a, b, c] = f.map((i) => verts[i])
    let m = crossV(sub(b, a), sub(c, a))
    if (Math.hypot(...m) < 1e-3) return false
    if (m[2] < 0) { m = [-m[0], -m[1], -m[2]]; [f[1], f[2]] = [f[2], f[1]] }
    for (const i of f) for (let q = 0; q < 3; q++) sum[i][q] += m[q]
    return true
  })
  const normals = sum.map((s): V3 => { const l = Math.hypot(...s) || 1; return [s[0] / l, s[1] / l, s[2] / l] })
  for (const f of kept) {
    const [a, b, c] = f.map((i) => verts[i])
    // Wound counter-clockwise from above, which is what the map keeps.
    white.tri(a, b, c, undefined, undefined, undefined, undefined)
    roofTris.push([a, b, c])
    const base = white.nrm.length - 9
    f.forEach((i, q) => { const m = normals[i]; white.nrm.splice(base + q * 3, 3, m[0], m[2], -m[1]) })
  }
}

// The openings, laid just over the roof they are cut into.
for (const o of OPENINGS) {
  const clip = ccw(o.pts)
  const minX = Math.min(...clip.map((p) => p[0])), maxX = Math.max(...clip.map((p) => p[0]))
  const minY = Math.min(...clip.map((p) => p[1])), maxY = Math.max(...clip.map((p) => p[1]))
  for (const t of roofTris) {
    if (Math.max(t[0][0], t[1][0], t[2][0]) < minX || Math.min(t[0][0], t[1][0], t[2][0]) > maxX) continue
    if (Math.max(t[0][1], t[1][1], t[2][1]) < minY || Math.min(t[0][1], t[1][1], t[2][1]) > maxY) continue
    const cut = clipTo(t.map((p): XY => [p[0], p[1]]), clip)
    if (cut.length < 3) continue
    const [a, b, c] = t
    const m = crossV(sub(b, a), sub(c, a))
    const lift = ([x, y]: XY): V3 => [x, y, a[2] - (m[0] * (x - a[0]) + m[1] * (y - a[1])) / m[2] + 0.12]
    // Shaded as one flat pane, not facet by facet.
    const part = o.glass ? glass : dark, q = cut.map(lift), level: V3 = [0, 0, 1]
    for (let i = 1; i < q.length - 1; i++) {
      const n = crossV(sub(q[i], q[0]), sub(q[i + 1], q[0]))
      if (Math.hypot(...n) > 1e-3) part.tri(q[0], q[i], q[i + 1], undefined, undefined, undefined, [level, level, level])
    }
  }
}

// ----- The facade: panes, curved glass and loggias --------------------------
/** The part of a wall between two u and two heights, cut by roof and arches. */
function strip(part: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d = 0) {
  const lo = (u: number) => Math.max(z0, bottomOf(w, u)), hi = (u: number) => Math.min(z1, interp(w.top, u))
  let us = [u0, ...samples(w).filter((u) => u > u0 + 0.02 && u < u1 - 0.02), u1]
  // Where the roof or an arch crosses the pane's own edges, cut there too.
  const cuts: number[] = []
  for (let i = 0; i < us.length - 1; i++) for (const [f, z] of [[(u: number) => interp(w.top, u), z1], [(u: number) => interp(w.top, u), z0], [(u: number) => bottomOf(w, u), z0], [(u: number) => bottomOf(w, u), z1]] as [(u: number) => number, number][]) {
    const a = f(us[i]) - z, b = f(us[i + 1]) - z
    if (a * b < 0) cuts.push(us[i] + (us[i + 1] - us[i]) * a / (a - b))
  }
  us = [...us, ...cuts].sort((a, b) => a - b)
  for (let i = 0; i < us.length - 1; i++) {
    const a = us[i], b = us[i + 1], la = lo(a), lb = lo(b), ha = Math.max(la, hi(a)), hb = Math.max(lb, hi(b))
    tri(part, w.P(a, la, d), w.P(b, lb, d), w.P(b, hb, d), w.N)
    tri(part, w.P(a, la, d), w.P(b, hb, d), w.P(a, ha, d), w.N)
  }
}
/** A smooth-shaded sheet through a grid of points, facing `out`. */
function sheet(part: Part, grid: V3[][], out: V3 | ((centre: V3) => V3), flat?: (row: number, column: number) => boolean) {
  const rows = grid.length, n = grid[0].length, v = grid.flat(), sum = v.map((): V3 => [0, 0, 0])
  const faces: number[][] = []
  for (let r = 0; r < rows - 1; r++) for (let i = 0; i < n - 1; i++) {
    const a = r * n + i
    faces.push([a, a + 1, a + n + 1], [a, a + n + 1, a + n])
  }
  const kept = faces.filter((f) => {
    let m = crossV(sub(v[f[1]], v[f[0]]), sub(v[f[2]], v[f[0]]))
    if (Math.hypot(...m) < 1e-3) return false
    const o = typeof out === 'function' ? out([0, 1, 2].map((q) => (v[f[0]][q] + v[f[1]][q] + v[f[2]][q]) / 3) as V3) : out
    if (m[0] * o[0] + m[1] * o[1] + m[2] * o[2] < 0) { m = [-m[0], -m[1], -m[2]]; [f[1], f[2]] = [f[2], f[1]] }
    for (const i of f) for (let q = 0; q < 3; q++) sum[i][q] += m[q]
    return true
  })
  const normals = sum.map((s, i): V3 => {
    if (flat?.(Math.floor(i / n), i % n)) return out as V3
    const l = Math.hypot(...s) || 1
    return [s[0] / l, s[1] / l, s[2] / l]
  })
  for (const [a, b, c] of kept) part.tri(v[a], v[b], v[c], undefined, undefined, undefined, [normals[a], normals[b], normals[c]])
}

/** A line along a wall at one height, broken where the roof or an arch cuts it. */
function floorLine(part: Part, w: Wall, z: number, half: number) {
  let start: number | null = null
  for (let u = 0; u <= w.L + 0.4; u += 0.4) {
    const open = u <= w.L && z + 0.15 < interp(w.top, u) && z > bottomOf(w, u)
    if (open && start === null) start = u
    if (!open && start !== null) {
      const end = Math.min(w.L, u - 0.4)
      if (end - start > 0.5) poly(part, [w.P(start, z - half, 0.03), w.P(end, z - half, 0.03), w.P(end, z + half, 0.03), w.P(start, z + half, 0.03)], w.N)
      start = null
    }
    if (u < w.L && u + 0.4 > w.L) u = w.L - 0.4
  }
}
const arc = detail ? 6 : 4
for (const [k, w] of walls.entries()) {
  const cols = Math.round(w.L / PANE), pw = w.L / cols, rows = 22
  const slits = SLITS.get(w)?.split(' '), rooms = ROOMS.get(w)?.split(' ')
  const slitted = (i: number, j: number) => slits?.[j]?.[i] === 'v'
  /** Whether the room behind a pane is lit: from the photo, or in short runs. */
  const on = (i: number, j: number) => rooms ? rooms[j]?.[i] === '1'
    : hash(Math.floor((i + j * 2) / 3), j, k + 40) < 0.14 && hash(i, j, k + 41) < 0.85
  const zOf = (j: number) => GLASS + j * PH
  const covers = (u0: number, u1: number) => [u0, u1, ...samples(w).filter((u) => u > u0 && u < u1)]
  const whole = (i: number, j: number, span = 1) => i >= 0 && i + span <= cols
    && covers(i * pw, (i + span) * pw).every((u) => zOf(j + 1) <= interp(w.top, u) - 0.3 && zOf(j) >= bottomOf(w, u) - 0.01)

  // The loggias take whole panes: one for a small hood, two for a large one.
  const taken = new Set<string>(), loggias: { i: number; j: number; span: number }[] = []
  for (const [u, z, wide] of HOODS.get(w)!) {
    const span = wide > 3.6 ? 2 : 1, i = span === 2 ? Math.round(u / pw) - 1 : Math.floor(u / pw), j0 = Math.floor((z - GLASS) / PH)
    const j = [j0, j0 - 1, j0 + 1, j0 - 2].find((j) => i > 0 && i + span < cols && whole(i, j, span) && !Array.from({ length: span }, (_, n) => `${i + n},${j}`).some((c) => taken.has(c)))
    if (j === undefined) continue
    for (let n = 0; n < span; n++) taken.add(`${i + n},${j}`)
    loggias.push({ i, j, span })
  }

  // Each slit belongs to one of the two panes at its joint, which bows out.
  const bowed = new Map<string, 1 | -1>(), slit = new Set<string>()
  for (let j = 0; j < rows; j++) for (let i = 1; i < cols; i++) {
    if (!slitted(i, j)) continue
    const sides: [number, 1 | -1][] = hash(i, j, k) < 0.5 ? [[i, 1], [i - 1, -1]] : [[i - 1, -1], [i, 1]]
    // Nothing swells in the end panes, where it would scallop the corner.
    const free = sides.find(([c]) => c > 0 && c < cols - 1 && whole(c, j) && !taken.has(`${c},${j}`) && !bowed.has(`${c},${j}`))
    if (!free || taken.has(`${i},${j}`) || taken.has(`${i - 1},${j}`)) continue
    bowed.set(`${free[0]},${j}`, free[1])
    slit.add(`${i},${j}`)
  }

  if (!detail) {
    // The low model: one flat sheet of glass with its windows as rectangles.
    const us = samples(w)
    for (let n = 0; n < us.length - 1; n++) strip(glass, w, us[n], us[n + 1], GLASS, 112)
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      if (!on(i, j) || taken.has(`${i},${j}`)) continue
      const pair = i + 1 < cols && on(i + 1, j) && !taken.has(`${i + 1},${j}`)
      strip(lit, w, i * pw + 0.14, (i + (pair ? 2 : 1)) * pw - 0.14, zOf(j) + 0.22, zOf(j + 1) - 0.22, 0.05)
      if (pair) i++
    }
    // Every other floor line and every fourth joint, to give the wall its scale.
    for (let j = 2; j < rows; j += 2) floorLine(quay, w, zOf(j), 0.08)
    for (let i = 4; i < cols - 1; i += 4) {
      const u = i * pw, z0 = bottomOf(w, u) + 0.1, z1 = Math.min(interp(w.top, u - 0.08), interp(w.top, u + 0.08)) - 0.6
      poly(quay, [w.P(u - 0.08, z0, 0.025), w.P(u + 0.08, z0, 0.025), w.P(u + 0.08, z1, 0.025), w.P(u - 0.08, z1, 0.025)], w.N)
    }
    for (const l of loggias) {
      const u = (l.i + l.span / 2) * pw, r = l.span * pw * 0.44, z0 = zOf(l.j) + 0.3, z1 = zOf(l.j + 1) - 0.2, h = z1 - z0
      const shape = (sx: number, top: number, low: number, d: number): V3[] => [
        w.P(u - r * sx, top, d), w.P(u - r * sx * 0.8, low + h * 0.22, d), w.P(u, low, d), w.P(u + r * sx * 0.8, low + h * 0.22, d), w.P(u + r * sx, top, d)]
      poly(white, shape(1, z1, z0, 0.07), w.N)
      poly(on(l.i, l.j) ? lit : dark, shape(0.68, z1 - h * 0.3, z0 + h * 0.2, 0.09), w.N)
    }
    continue
  }

  // ---- Detail: every pane.
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const key = `${i},${j}`, u0 = i * pw, z0 = zOf(j)
    if (taken.has(key)) continue
    const dir = bowed.get(key)
    if (dir) {
      // One edge swells out and aside, opening an almond-shaped slit.
      const e = dir === 1 ? u0 : u0 + pw, open = 0.74, out = 0.5
      const ts = [0, 0.12, 0.3, 0.5, 0.7, 0.88, 1], swell = (t: number) => Math.max(0, Math.sin(Math.PI * t)) ** 0.95
      const edge = ts.map((t) => w.P(e + dir * open * swell(t), z0 + PH * t, out * swell(t)))
      const belly = ts.map((t) => w.P(e + dir * pw * 0.62, z0 + PH * t, out * 0.34 * swell(t)))
      // Flat along the pane's other three edges, so it meets its neighbours smoothly.
      sheet(on(i, j) ? lit : glass, ts.map((t, n) => [edge[n], belly[n], w.P(e + dir * pw, z0 + PH * t)]), w.N, (r, c) => r === 0 || r === ts.length - 1 || c === 2)
      const t3 = sub(w.P(1, 0), w.P(0, 0))
      const hint: V3 = [w.N[0] * open - t3[0] * dir * out * 0.5, w.N[1] * open - t3[1] * dir * out * 0.5, 0]
      const near = ts.map((t) => w.P(e - dir * 0.34 * swell(t), z0 + PH * t, 0.05))
      for (let n = 0; n < ts.length - 1; n++) {
        tri(dark, near[n], edge[n], edge[n + 1], hint)
        tri(dark, near[n], edge[n + 1], near[n + 1], hint)
      }
      continue
    }
    strip(on(i, j) ? lit : glass, w, u0, u0 + pw, z0, z0 + PH)
  }

  // The loggias: the glass bellies out below a deep U-shaped opening, with a
  // pale hood running back to the window behind.
  for (const l of loggias) {
    const a0 = l.i * pw, a1 = (l.i + l.span) * pw, z0 = zOf(l.j), z1 = zOf(l.j + 1)
    const uc = (a0 + a1) / 2, zm = (z0 + z1) / 2, r = (a1 - a0) * 0.46, top = z1 - 0.18, ry = (top - z0 - 0.22) * 0.72, cz = z0 + 0.22 + ry
    type Q = [number, number, number] // u, z, d
    const P = ([u, z, d]: Q) => w.P(u, z, d)
    const rim: Q[] = [[uc - r, top, 0.06]]
    for (let n = 0; n <= arc; n++) {
      const a = Math.PI * (1 + n / arc)
      rim.push([uc + r * Math.cos(a), cz + ry * Math.sin(a), 0.06 - 0.6 * Math.sin(a)])
    }
    rim.push([uc + r, top, 0.06], [uc, top + 0.18, 0.06])
    // The glass round it, out to the pane's edges.
    const angle = (u: number, z: number) => Math.atan2(z - zm, u - uc)
    const onFrame = ([u, z]: Q): Q => {
      const du = u - uc, dz = z - zm, t = Math.min((a1 - a0) / 2 / Math.max(1e-6, Math.abs(du)), (z1 - z0) / 2 / Math.max(1e-6, Math.abs(dz)))
      return [uc + du * t, zm + dz * t, 0]
    }
    const corners: Q[] = [[a0, z0, 0], [a1, z0, 0], [a1, z1, 0], [a0, z1, 0]]
    const turn = (from: number, to: number) => ((to - from) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI)
    for (let n = 0; n < rim.length; n++) {
      const p = rim[n], q = rim[(n + 1) % rim.length], o = onFrame(p), o2 = onFrame(q)
      const from = angle(o[0], o[1]), span = turn(from, angle(o2[0], o2[1]))
      const mid = corners.filter((c) => turn(from, angle(c[0], c[1])) < span).sort((x, y) => turn(from, angle(x[0], x[1])) - turn(from, angle(y[0], y[1])))
      const path = [o, ...mid, o2, q]
      for (let m = 0; m < path.length - 1; m++) tri(glass, P(p), P(path[m]), P(path[m + 1]), w.N)
    }
    const inner = rim.map(([u, z, d]): Q => [uc + (u - uc) * 0.8, z > top - 0.01 ? z - 0.1 : cz + (z - cz) * 0.8, d + 0.04])
    for (let n = 0; n < arc + 2; n++) {
      tri(white, P(rim[n]), P(rim[n + 1]), P(inner[n + 1]), w.N)
      tri(white, P(rim[n]), P(inner[n + 1]), P(inner[n]), w.N)
    }
    const rear = inner.map(([u, z]): Q => [uc + (u - uc) * 0.78, Math.min(top - 1.15, cz - 0.15 + (z - cz) * 0.78), -1.15])
    const heart = P([uc, cz, -0.4])
    for (let n = 0; n < inner.length; n++) {
      const m = (n + 1) % inner.length, f = [P(inner[n]), P(inner[m]), P(rear[m]), P(rear[n])]
      const centre: V3 = [0, 1, 2].map((q) => (f[0][q] + f[1][q] + f[2][q] + f[3][q]) / 4) as V3
      const hint: V3 = [heart[0] - centre[0] + w.N[0], heart[1] - centre[1] + w.N[1], heart[2] - centre[2]]
      // The upper part is the pale soffit; the bowl below is glass.
      const part = n >= inner.length - 3 || n === 0 || n === arc + 1 ? white : quay
      tri(part, f[0], f[1], f[2], hint)
      tri(part, f[0], f[2], f[3], hint)
    }
    poly(on(l.i, l.j) || hash(l.i, l.j, k) < 0.2 ? lit : dark, rear.slice(0, arc + 3).map(P), w.N)
  }

  // The joints between the panes, interrupted by slits and loggias.
  for (let i = 1; i < cols; i++) {
    let from: number | null = null
    for (let j = 0; j <= rows; j++) {
      const inside = loggias.some((l) => l.j === j && l.i < i && l.i + l.span > i)
      const draw = j < rows && !inside && !slit.has(`${i},${j}`) && zOf(j) < interp(w.top, i * pw)
      if (draw && from === null) from = zOf(j)
      if (!draw && from !== null) { strip(dark, w, i * pw - 0.045, i * pw + 0.045, from, zOf(j), 0.025); from = null }
    }
  }
  for (let j = 1; j < rows; j++) floorLine(dark, w, zOf(j), 0.045)
}
// The thin dark rim along the top of the glass, which draws the wave.
for (const w of walls) {
  const us = samples(w)
  for (let n = 0; n < us.length - 1; n++) {
    const a = us[n], b = us[n + 1], za = interp(w.top, a), zb = interp(w.top, b)
    poly(dark, [w.P(a, za - 0.55, 0.09), w.P(b, zb - 0.55, 0.09), w.P(b, zb, 0.09), w.P(a, za, 0.09)], w.N)
    // Closed back to the roof, so it never shows as a loose edge from above.
    poly(dark, [w.P(a, za, 0.09), w.P(b, zb, 0.09), w.P(b, zb, 0), w.P(a, za, 0)], [0, 0, 1])
  }
}

// ----- The Plaza ------------------------------------------------------------
/**
 * How deep each vault reaches, and how much narrower and lower it is at the
 * back, where it has come down almost to the floor.
 */
const VAULT = new Map<Wall, { deep: number; narrow: number; low: number }>([
  [south, { deep: 6.5, narrow: 0.72, low: 0.04 }],
  [north, { deep: 7.5, narrow: 0.24, low: 0.03 }],
])
const inner: [XY, XY, Wall][] = [
  [iSW, iSE, south], [iSE, iE, east], [iE, iNE, east], [iNE, iNW, north], [iNW, iSW, west],
]
/** The point on a Plaza wall straight behind the point u of the wall in front. */
function behind(w: Wall, a: XY, b: XY, u: number, z: number): V3 {
  const side = (p: V3) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])
  const s0 = side(w.P(u, z)), s1 = side(w.P(u, z, -1))
  return w.P(u, z, -s0 / (s0 - s1))
}
for (const [a, b, w] of inner) {
  // The Plaza's glazing, in the shadow of the glass above it; a vault opens it.
  const f = wallFrame(a, b), arch = archOf(w), head = BRICK + 1.3
  const along = (p: V3) => ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / f.L
  const spans: [number, number][] = arch
    ? [[0, along(behind(w, a, b, arch[0][0], BRICK))], [along(behind(w, a, b, arch[arch.length - 1][0], BRICK)), f.L]]
    : [[0, f.L]]
  for (const [from, to] of spans) {
    const n = Math.max(1, Math.round((to - from) / (detail ? 3.5 : 8))), step = (to - from) / n
    const quad = (part: Part, u0: number, u1: number, z0: number, z1: number, d = 0) => poly(part, [f.P(u0, z0, d), f.P(u1, z0, d), f.P(u1, z1, d), f.P(u0, z1, d)], f.N)
    quad(lit, from, to, BRICK, head)
    quad(dark, from, to, head, GLASS)
    for (let i = 1; i < n; i++) quad(dark, from + i * step - 0.12, from + i * step + 0.12, BRICK, head, 0.03)
  }
}
const up = (p: XY, z: number): V3 => [p[0], p[1], z]
const ringPairs: [XY, XY, XY, XY][] = [[SW, SE, iSE, iSW], [SE, NE, iNE, iSE], [NE, NW, iNW, iNE], [NW, SW, iSW, iNW]]
for (const [a, b, ib, ia] of ringPairs) {
  // The floor on the brick's roof and the soffit under the glass.
  const w = a === SW ? south : a === SE ? east : a === NE ? north : west
  if (w === east) { // its inner line has a bend in it
    for (const [part, z, face] of [[quay, BRICK, 1], [quay, GLASS, -1]] as [Part, number, number][]) {
      poly(part, [up(SE, z), up(NE, z), up(iNE, z), up(iE, z)], [0, 0, face])
      tri(part, up(SE, z), up(iE, z), up(iSE, z), [0, 0, face])
    }
    continue
  }
  poly(quay, [a, b, ib, ia].map((p) => up(p, BRICK)), [0, 0, 1])
  const arch = archOf(w)
  if (!arch) { poly(quay, [a, b, ib, ia].map((p) => up(p, GLASS)), [0, 0, -1]); continue }
  // ---- A vault: a smooth shell from the arch in the glass back and down to
  // the Plaza floor.
  const { deep, narrow, low } = VAULT.get(w)!
  const u0 = arch[0][0], u1 = arch[arch.length - 1][0], mid = (u0 + u1) / 2
  const ts = detail ? [0, 0.14, 0.3, 0.48, 0.66, 0.83, 1] : [0, 0.3, 0.62, 1]
  const ringAt = (t: number) => arch.map(([u, z]): [number, number, number] => [
    u + (mid + (u - mid) * narrow - u) * t ** 1.6,
    z + (BRICK + (z - GLASS) * low - z) * t ** 1.2,
    -deep * t,
  ])
  const rings = ts.map((t) => ringAt(t).map(([u, z, d]) => w.P(u, z, d)))
  const axis = w.P(mid, BRICK + 0.5, 0), depthOf = (p: V3) => (p[0] - axis[0]) * w.N[0] + (p[1] - axis[1]) * w.N[1]
  sheet(white, rings, (c) => {
    const to = w.P(mid, BRICK + 0.5, depthOf(c))
    return sub(to, c)
  })
  // Where the shell dips below the glass it is seen from the walkway too.
  for (let r = 0; r < rings.length - 1; r++) for (let i = 0; i < arch.length - 1; i++) {
    const q = [rings[r][i], rings[r][i + 1], rings[r + 1][i + 1], rings[r + 1][i]]
    if (Math.min(...q.map((p) => p[2])) > GLASS - 0.05) continue
    for (const [a, b, c] of [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]) {
      const centre = [0, 1, 2].map((k) => (a[k] + b[k] + c[k]) / 3) as V3
      tri(dark, a, b, c, sub(centre, w.P(mid, BRICK + 0.5, depthOf(centre))))
    }
  }
  // The soffit either side stops where the Plaza wall meets the vault.
  const c0 = behind(w, ia, ib, u0, GLASS), c1 = behind(w, ia, ib, u1, GLASS)
  poly(quay, [w.P(0, GLASS), w.P(u0, GLASS), c0, up(ia, GLASS)], [0, 0, -1])
  poly(quay, [w.P(u1, GLASS), w.P(w.L, GLASS), up(ib, GLASS), c1], [0, 0, -1])
  // The shadowed Plaza under the shell's two lower edges.
  for (const [k, c, towards] of [[0, c0, 1], [arch.length - 1, c1, -1]] as [number, V3, number][]) {
    const t = sub(w.P(towards, 0), w.P(0, 0)), hint: V3 = [t[0] + w.N[0] * 0.3, t[1] + w.N[1] * 0.3, 0]
    const edge = rings.map((r) => r[k])
    // Seen from the vault and from the walkway beside it, so both sides.
    for (const face of [hint, [-hint[0], -hint[1], 0] as V3]) {
      for (let i = 0; i < edge.length - 1; i++) tri(dark, c, edge[i], edge[i + 1], face)
      tri(dark, c, edge[edge.length - 1], [c[0], c[1], BRICK], face)
    }
  }
  // The floor carries on to the back, and the back wall closes the vault.
  const rear = ringAt(1).map(([u, z]) => w.P(u, z, -deep))
  poly(quay, [[c0[0], c0[1], BRICK], [c1[0], c1[1], BRICK], rear[rear.length - 1], rear[0]], [0, 0, 1])
  poly(white, rear, w.N)
  // The dark frame round the opening, square to the curve.
  const lip = arch.map(([u, z], i): UZ => {
    const [pu, pz] = arch[Math.max(0, i - 1)], [nu, nz] = arch[Math.min(arch.length - 1, i + 1)]
    const l = Math.hypot(nu - pu, nz - pz) || 1
    return [u - (nz - pz) / l * 0.4, Math.max(GLASS, z + (nu - pu) / l * 0.4)]
  })
  for (let i = 0; i < arch.length - 1; i++)
    poly(dark, [w.P(...arch[i], 0.07), w.P(...arch[i + 1], 0.07), w.P(...lip[i + 1], 0.07), w.P(...lip[i], 0.07)], w.N)
  if (w === south) {
    // The two white columns standing under the Elbe arch, up into the shell.
    const depth = 1.6, ring = ringAt(depth / deep).map(([u, z]): UZ => [u, z])
    for (const [u, lean] of [[64.5, -0.9], [76, 0.9]]) {
      const foot = w.P(u, BRICK, -depth), head = w.P(u + lean, interp(ring, u + lean) + 0.25, -depth)
      const circle = (p: V3): V3[] => Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * 2 * Math.PI
        return [p[0] + 0.55 * Math.cos(a), p[1] + 0.55 * Math.sin(a), p[2]]
      })
      white.loft([circle(foot), circle(head)])
    }
  }
}

// ----- The Kaispeicher ------------------------------------------------------
for (const w of walls) {
  const q = w === north ? 9 : QUAY
  poly(quay, [w.P(0, 0), w.P(w.L, 0), w.P(w.L, q), w.P(0, q)], w.N)
  // In bands, so the night's wash from the foot has vertices to fade over.
  const bands = [q, 12, 17, 24, BRICK]
  for (let i = 0; i < bands.length - 1; i++)
    poly(brick, [w.P(0, bands[i]), w.P(w.L, bands[i]), w.P(w.L, bands[i + 1]), w.P(0, bands[i + 1])], w.N)
}
const panel = (part: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d = 0.06) =>
  poly(part, [w.P(u0, z0, d), w.P(u1, z0, d), w.P(u1, z1, d), w.P(u0, z1, d)], w.N)
/** A small box standing out of a wall, for the slots' landings. */
function ledge(w: Wall, u0: number, u1: number, z: number, h = 1.1, d = 1.3) {
  panel(dark, w, u0, u1, z, z + h, d)
  poly(dark, [w.P(u0, z + h, 0), w.P(u1, z + h, 0), w.P(u1, z + h, d), w.P(u0, z + h, d)], [0, 0, 1])
  poly(dark, [w.P(u0, z, 0), w.P(u1, z, 0), w.P(u1, z, d), w.P(u0, z, d)], [0, 0, -1])
  for (const [u, s] of [[u0, -1], [u1, 1]]) {
    const t = w.P(s, 0), o = w.P(0, 0)
    poly(dark, [w.P(u, z, 0), w.P(u, z, d), w.P(u, z + h, d), w.P(u, z + h, 0)], [t[0] - o[0], t[1] - o[1], 0])
  }
}
/** Rows of small square windows across the brick between `from` and `to`. */
function windows(w: Wall, from: number, to: number, rows: number[], step: number, wide = 1.05, high = 1.15) {
  const n = Math.max(1, Math.round((to - from) / step)), s = (to - from) / n
  rows.forEach((z, j) => {
    for (let i = 0; i < n; i++) {
      const u = from + (i + 0.5) * s
      panel(hash(i, j, from) < 0.07 ? lit : dark, w, u - wide / 2, u + wide / 2, z - high / 2, z + high / 2)
    }
  })
}
const SLOTS_S = [[12.4, 17.4], [43, 48], [73.3, 78.3], [103, 108]]
const SLOTS_N = [[13.6, 16.8], [43.8, 47], [74, 77.2]]
for (const [w, slots, foot] of [[south, SLOTS_S, QUAY], [north, SLOTS_N, 4]] as [Wall, number[][], number][]) {
  for (const [u0, u1] of slots) {
    panel(dark, w, u0, u1, foot, BRICK - 0.4, w === north && foot < 9 ? 0.08 : 0.06)
    for (let z = 12.4; z < 34; z += 4.15) panel(quay, w, u0 + 0.2, u1 - 0.2, z, z + (detail ? 0.9 : 0.6), 0.1)
  }
  const edges = [0.8, ...slots.flat(), w.L - 0.8]
  const rows = !detail ? [13.5, 20, 26.5, 33.2] : w === south ? [12.4, 16.6, 20.8, 25, 29.2, 33.4] : [13.6, 17.6, 21.6, 25.6, 29.6, 33.4]
  for (let i = 0; i < edges.length; i += 2) windows(w, edges[i], edges[i + 1], rows, w === south ? 4.15 : 4.3)
}
// The landings lit at night on the Elbe side.
for (const [slot, floors] of [[0, [29, 33.2]], [1, [16.6, 20.8]], [2, [16.6, 20.8, 25, 29.2, 33.2]]] as [number, number[]][])
  for (const z of floors) panel(lit, south, SLOTS_S[slot][0] + 0.4, SLOTS_S[slot][1] - 0.4, z + 0.35, z + 0.95, 0.12)
ledge(south, 8.6, 17.4, 25.6)
ledge(south, 40, 45.5, 13.4)
ledge(south, 71, 78.3, 28.6)
ledge(south, 101, 108, 31)
panel(dark, south, 20, 31.6, QUAY, 11.6)
// East: a close top row, four open rows, the ribbon and the main entrance.
windows(east, 3.5, 79.5, [33.2], detail ? 2.25 : 4.5, 0.9, 1.1)
windows(east, 5, 78, [29, 25, 21.4], 5.6)
windows(east, 25, 62, [16.6], 2.1, 1.1, 2.6)
windows(east, 6, 78, [13], 6)
for (let u = 14; u < 70; u += 8.3) {
  panel(lit, east, u, u + 5.6, QUAY, 11.4)
  panel(dark, east, u + 5.6, u + 8.3, QUAY, 11.4)
}
// West: the big window and a column of small ones.
panel(lit, west, 4.4, 12, 26.2, 31.8)
// Its frame and bars.
for (const u of [4.4, 6.9, 9.5, 11.75]) panel(dark, west, u, u + 0.25, 26.2, 31.8, 0.09)
for (const z of [26.2, 28.9, 31.55]) panel(dark, west, 4.4, 12, z, z + 0.25, 0.09)
windows(west, 15.2, 20.4, [16.6, 20.8, 25, 29.2, 33.4], 2.4, 0.9, 1)
// The plinth's piles on the water side.
for (let u = 5; u < north.L - 3; u += 6.6) panel(dark, north, u, u + 0.8, 0, 6.8, 0.1)

return { glass, dark, lit, brick, white, quay }
}

// ===== Materials ============================================================
/** Dark openings, and the glazing that glows at night: by day the glow
 * material sits close to the curtain wall's own colour. */
const DARK = 0x475360, LIT = 0x9fb5c6
/** Warm light washing the brick from its foot. */
const brickWash = (p: V3, n: V3) => Math.abs(n[2]) > 0.5 ? 0 : 0.35 + 0.6 * Math.max(0, 1 - (p[2] - QUAY) / 12)
/** The Plaza's soffit, lit from below. */
const soffitGlow = (p: V3, n: V3) => n[2] < -0.5 && p[2] > BRICK ? 0.55 : 0
/** The lit arch vaults; the balcony hoods' pale rims catch a little light. */
const whiteGlow = (p: V3, n: V3) => n[2] > 0.25 && p[2] > 55 ? 0 : p[2] < 55 ? 1 : p[2] < 101 ? 0.35 : 0

for (const detail of [false, true]) {
  const m = build(detail)
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: m.glass, material: { ...finish('glass', 0xaabfce, 0.4) } },
    { part: m.dark, material: { ...finish('glass-2', DARK, 0.3) } },
    { part: m.lit, material: { ...finish('window', LIT, 0.35) } },
    { part: m.brick, material: { ...finish('elphi-brick', 0xad654d), floodlight: brickWash } },
    { part: m.white, material: { ...finish('elphi-white', 0xe6e6e2, 0.7), floodlight: whiteGlow } },
    { part: m.quay, material: { ...finish('elphi-grey', 0x79838c), floodlight: soffitGlow } },
  ]
  const name = detail ? 'hamburg-elbphilharmonie.detail' : 'hamburg-elbphilharmonie'
  const glb = writeGlb('hamburg-elbphilharmonie', parts)
  await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
  console.log(`${name} ${parts.reduce((n, p) => n + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
}
