/**
 * 1000 de La Gauchetière (1992, LeMoyne Lapointe Magne), Montréal —
 * procedural geometry, CC0-1.0, no textures.
 * bun generators/montreal-1000-de-la-gauchetiere.ts
 *
 * Map frame: x east, y north, z up, metres, turned to the street grid;
 * origin at the centroid of the OSM outline way/114875723 (45.4981965,
 * -73.5662515). The parts' faces run at 34.7° / 124.7°, so the catalog
 * bearing is 34.7 and the tower is square to this frame.
 *
 * Identity: the tallest tower in Montréal by its roof, 205 m; a square
 * shaft of pale granite piers and blue-green glass with notched, glazed
 * corners and stepped wings; the copper-green crown — a long hipped
 * "gable" seen end-on as a steep trapezoid of glass, its long slopes
 * copper with a glass strip down the middle, copper rails along the ridge
 * and a copper cap; the half-round glass bays on the two narrow faces under
 * the crown; the low podium over the bus terminal, with its glass-roofed
 * hall to the west.
 *
 * Evidence:
 * - OSM (a detailed part model, © OpenStreetMap contributors): the outline
 *   way/114875723 (office, 4 levels, height 26, stone) and its 46 parts
 *   way/1112189504–1112189549: the podium (17 m) and its gabled glass hall
 *   (26 m, roof 9 m); the shaft's wings (165 and 158 m), glazed corners
 *   (165 m), the half-round glass bays (138–153 m) over 138 m stone; the
 *   lower wings (58, 40, 32 m); the crown: skillion slopes from 170 to
 *   198 m (tagged copper with glass strips; the photos show them dark
 *   glass with copper-green ribs, which is what is drawn), the ridge rails (202 m) and cap
 *   (198–205 m). The bus terminal under the tower is way/114875721.
 *   OSM's heights are taken from the street at the tower (4 m over the
 *   lowest ground under the model, to the east), so 4 m is added.
 * - Published (Wikipedia "1000 de La Gauchetière"): 205 m, 51 floors,
 *   completed 1992; the copper roof.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   "1000 de la Gauchetière Vue Aérienne" (CanadianPhotographer, CC0; the
 *   crown end-on from Mount Royal: the trapezoid, the copper edges, the
 *   stepped corners);
 *   "1000 de La Gauchetière" (Hayden Soloviev, CC BY 4.0; the narrow face:
 *   the glass gable, the half-round bay, the granite grid);
 *   "1000 de la Gauchetière, Montreal, Quebec (29773573330)" (Ken Lund,
 *   CC BY-SA 2.0; at night: lit windows, the lit crown);
 *   "Edifice 1000 de La Gauchetiere Montreal 05" and "03" (Jeangagnon,
 *   CC BY-SA 3.0; the shaft and podium from the cathedral and from the
 *   south);
 *   "1000 de la Gauchetière and Château Champlain" (Daniel Case, CC BY-SA
 *   3.0; the broad face: the two copper slopes and their glass strip);
 *   "1000, rue de La Gauchetière (2017) photo 01" (Pierre5018, CC BY-SA
 *   4.0; the podium and the setbacks);
 *   "2022-07-15, Sun Life Building, Montreal 01" (Thomas1313, CC BY-SA 4.0;
 *   the tower beyond the Sun Life).
 * - Colour: the tower reads dark overall (the aerial and the broad-face
 *   photos): the granite piers tan (#b9a68f), the reflective glass a dark
 *   blue-green (#3f6370, `window-2`), the copper ribs verdigris (#5f8f7a); the crown's
 *   glass a darker blue (#34506a, `window-3`), as it reads against the sky.
 *
 * Estimated: the window grouping (panels a bay wide, three floors high,
 * between narrow granite piers and spandrels, the glass dominant as in the
 * photos); the podium's top drawn level at
 * 21 m over the lowest ground (the street falls about 9 m across the
 * block to the east, so the podium is lower on its west side, as built);
 * the gabled hall's glass roof.
 * Ground: Mapterhorn z15 falls about 9 m from the west to the east end of
 * the block; y = 0 is the lowest ground, to the east, and the walls run
 * into the slope on the west.
 *
 * Night: windows glow (`window-2`, the crown `window-3`, lit in the night photo); the hall's glass roof stays dark.
 *
 * Flicker fix (2026-12): the core block filling the shaft was a plain
 *   rectangle whose walls lay in the outer faces of the four glazed corners
 *   (granite against glass from the podium to 169 m); it is now notched at
 *   those corners, 0.3 m behind the glass.
 *
 * Doubts: OSM's part heights are followed as tagged; the crown's slopes are
 * simplified to two planes per side with their glass strip; the 4 m street
 * offset is read from the terrain at the tower.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'
import { triangulate } from './chi-aon-center'

export const ID = 'montreal-1000-de-la-gauchetiere'
type XY = [number, number]
const OFF = 4, STOREY = 3.9

// OSM parts in this frame (turned by -34.7°), counter-clockwise: id, height, min_height, kind, ring.
const PARTS: { id: string; h: number; min: number; kind: string; ring: XY[] }[] = [
  { id: 'way/114875723', h: 26, min: 0, kind: 'stone', ring: [[54.8, 35.0], [52.6, 35.3], [51.8, 37.5], [50.9, 38.7], [50.6, 39.2], [48.6, 40.3], [48.3, 42.2], [31.5, 41.7], [-23.1, 41.1], [-46.0, 40.9], [-46.9, 37.7], [-49.3, 36.1], [-50.8, 34.2], [-51.6, 32.4], [-50.9, 30.6], [-50.0, 28.7], [-50.6, 8.2], [-50.9, -1.7], [-51.1, -7.3], [-51.7, -27.0], [-51.7, -30.3], [-52.5, -32.1], [-52.6, -34.5], [-51.7, -36.2], [-51.2, -36.6], [-49.7, -38.0], [-47.9, -38.3], [-47.4, -42.3], [-34.1, -42.3], [25.8, -42.3], [40.1, -42.4], [42.4, -41.5], [43.7, -40.3], [44.6, -39.6], [44.7, -37.5], [46.7, -37.1], [50.8, -0.2]] },
  { id: 'way/1112189504', h: 17, min: 0, kind: 'stone', ring: [[-50.6, 8.2], [-27.7, 8.3], [-27.7, 13.6], [-27.7, 15.4], [-27.7, 20.5], [-27.7, 25.6], [-27.6, 31.6], [-26.3, 32.9], [-13.7, 32.9], [3.0, 32.8], [15.7, 32.9], [16.9, 31.5], [16.9, 25.4], [16.9, 24.7], [16.9, 20.1], [16.8, 13.3], [16.8, 7.3], [16.7, -0.0], [16.7, -7.0], [16.6, -12.8], [16.5, -20.1], [16.5, -25.4], [16.7, -31.0], [15.4, -32.3], [2.9, -32.4], [-14.3, -32.2], [-26.8, -32.3], [-28.0, -30.8], [-27.8, -24.9], [-27.8, -19.6], [-27.8, -12.7], [-27.8, -7.7], [-51.1, -7.3], [-51.7, -27.0], [-51.7, -30.3], [-52.5, -32.1], [-52.6, -34.5], [-51.7, -36.2], [-51.2, -36.6], [-49.7, -38.0], [-47.9, -38.3], [-47.4, -42.3], [-34.1, -42.3], [25.8, -42.3], [40.1, -42.4], [42.4, -41.5], [43.7, -40.3], [44.6, -39.6], [44.7, -37.5], [46.7, -37.1], [50.8, -0.2], [54.8, 35.0], [52.6, 35.3], [51.8, 37.5], [50.9, 38.7], [50.6, 39.2], [48.6, 40.3], [48.3, 42.2], [31.5, 41.7], [-23.1, 41.1], [-46.0, 40.9], [-46.9, 37.7], [-49.3, 36.1], [-50.8, 34.2], [-51.6, 32.4], [-50.9, 30.6], [-50.0, 28.7]] },
  { id: 'way/1112189505', h: 26, min: 0, kind: 'gabled', ring: [[-50.9, -1.7], [-51.1, -7.3], [-27.8, -7.7], [-27.7, -6.8], [-27.7, 0.4], [-27.7, 7.1], [-27.7, 8.3], [-50.6, 8.2]] },
  { id: 'way/1112189506', h: 202, min: 0, kind: 'copper', ring: [[-7.8, -5.4], [-20.9, -5.4], [-20.9, -8.2], [-7.9, -8.2]] },
  { id: 'way/1112189507', h: 202, min: 0, kind: 'copper', ring: [[-3.0, -8.2], [10.1, -8.3], [10.1, -5.5], [-3.0, -5.4]] },
  { id: 'way/1112189508', h: 202, min: 0, kind: 'copper', ring: [[-2.9, 5.8], [10.2, 5.8], [10.2, 8.7], [-2.9, 8.7]] },
  { id: 'way/1112189509', h: 202, min: 0, kind: 'copper', ring: [[-20.9, 5.8], [-7.8, 5.8], [-7.7, 8.7], [-20.9, 8.8]] },
  { id: 'way/1112189510', h: 205, min: 198, kind: 'copper', ring: [[-24.2, 5.8], [-24.2, -5.4], [-20.9, -5.4], [-7.8, -5.4], [-3.0, -5.4], [10.1, -5.5], [13.2, -5.5], [13.2, 5.8], [10.2, 5.8], [-2.9, 5.8], [-7.8, 5.8], [-20.9, 5.8]] },
  { id: 'way/1112189511', h: 198, min: 0, kind: 'glass', ring: [[-24.2, 5.8], [-24.2, -5.4], [-20.9, -5.4], [-7.8, -5.4], [-3.0, -5.4], [10.1, -5.5], [13.2, -5.5], [13.2, 5.8], [10.2, 5.8], [-2.9, 5.8], [-7.8, 5.8], [-20.9, 5.8]] },
  { id: 'way/1112189512', h: 198, min: 0, kind: 'glass-skillion', ring: [[-2.9, 5.8], [-2.9, 8.7], [-2.8, 20.1], [-7.7, 20.0], [-7.7, 8.7], [-7.8, 5.8]] },
  { id: 'way/1112189513', h: 198, min: 0, kind: 'glass-skillion', ring: [[-7.9, -19.7], [-3.1, -19.8], [-3.0, -8.2], [-3.0, -5.4], [-7.8, -5.4], [-7.9, -8.2]] },
  { id: 'way/1112189514', h: 198, min: 0, kind: 'copper-skillion', ring: [[-3.1, -19.8], [-3.1, -22.9], [10.1, -23.0], [10.1, -20.1], [10.1, -8.3], [-3.0, -8.2]] },
  { id: 'way/1112189515', h: 198, min: 0, kind: 'copper-skillion', ring: [[-21.0, -19.8], [-21.0, -22.7], [-8.0, -22.8], [-7.9, -19.7], [-7.9, -8.2], [-20.9, -8.2]] },
  { id: 'way/1112189516', h: 198, min: 0, kind: 'copper-skillion', ring: [[-2.8, 20.1], [-2.9, 8.7], [10.2, 8.7], [10.3, 19.9], [10.2, 23.2], [-2.8, 23.3]] },
  { id: 'way/1112189517', h: 198, min: 0, kind: 'copper-skillion', ring: [[-20.8, 20.2], [-20.9, 8.8], [-7.7, 8.7], [-7.7, 20.0], [-7.6, 23.3], [-20.7, 23.3]] },
  { id: 'way/1112189518', h: 165, min: 0, kind: 'stone', ring: [[-20.7, 23.3], [-7.6, 23.3], [-7.7, 20.0], [-2.8, 20.1], [-2.8, 23.3], [10.2, 23.2], [10.1, 26.9], [3.0, 26.9], [-13.7, 26.9], [-20.8, 26.9]] },
  { id: 'way/1112189519', h: 165, min: 0, kind: 'stone', ring: [[-21.2, -26.3], [-14.1, -26.3], [2.8, -26.3], [10.1, -26.3], [10.1, -23.0], [-3.1, -22.9], [-3.1, -19.8], [-7.9, -19.7], [-8.0, -22.8], [-21.0, -22.7]] },
  { id: 'way/1112189520', h: 198, min: 0, kind: 'glass-skillion', ring: [[13.3, 7.2], [13.3, 13.2], [13.3, 19.9], [10.3, 19.9], [10.2, 8.7], [10.2, 5.8], [13.2, 5.8]] },
  { id: 'way/1112189521', h: 198, min: 0, kind: 'glass-skillion', ring: [[-24.2, 7.1], [-24.2, 5.8], [-20.9, 5.8], [-20.9, 8.8], [-20.8, 20.2], [-24.2, 20.3], [-24.2, 16.3], [-24.2, 13.6]] },
  { id: 'way/1112189522', h: 198, min: 0, kind: 'glass-skillion', ring: [[10.1, -8.3], [10.1, -20.1], [13.1, -20.1], [13.1, -12.9], [13.2, -6.9], [13.2, -5.5], [10.1, -5.5]] },
  { id: 'way/1112189523', h: 198, min: 0, kind: 'glass-skillion', ring: [[-24.2, -12.7], [-24.2, -19.8], [-21.0, -19.8], [-20.9, -8.2], [-20.9, -5.4], [-24.2, -5.4], [-24.2, -6.8]] },
  { id: 'way/1112189524', h: 165, min: 0, kind: 'stone', ring: [[-27.7, 15.4], [-27.7, 13.6], [-24.2, 13.6], [-24.2, 16.3], [-24.2, 20.3], [-27.7, 20.5]] },
  { id: 'way/1112189525', h: 165, min: 0, kind: 'stone', ring: [[-27.8, -12.7], [-27.8, -19.6], [-26.8, -19.7], [-24.2, -19.8], [-24.2, -12.7]] },
  { id: 'way/1112189526', h: 158, min: 0, kind: 'stone', ring: [[-24.2, -6.8], [-25.5, -6.8], [-27.7, -6.8], [-27.8, -7.7], [-27.8, -12.7], [-24.2, -12.7]] },
  { id: 'way/1112189527', h: 158, min: 0, kind: 'stone', ring: [[-27.7, 8.3], [-27.7, 7.1], [-25.6, 7.1], [-24.2, 7.1], [-24.2, 13.6], [-27.7, 13.6]] },
  { id: 'way/1112189528', h: 165, min: 0, kind: 'stone', ring: [[13.1, -12.9], [13.1, -20.1], [16.5, -20.1], [16.6, -12.8]] },
  { id: 'way/1112189529', h: 165, min: 0, kind: 'stone', ring: [[16.8, 13.3], [16.9, 20.1], [13.3, 19.9], [13.3, 13.2]] },
  { id: 'way/1112189530', h: 158, min: 0, kind: 'stone', ring: [[13.1, -12.9], [16.6, -12.8], [16.7, -7.0], [14.6, -6.9], [13.2, -6.9]] },
  { id: 'way/1112189531', h: 158, min: 0, kind: 'stone', ring: [[13.3, 7.2], [14.8, 7.2], [16.8, 7.3], [16.8, 13.3], [13.3, 13.2]] },
  { id: 'way/1112189532', h: 153, min: 138, kind: 'glass', ring: [[-25.6, 7.1], [-25.6, 6.3], [-27.0, 3.4], [-27.7, 0.4], [-27.1, -3.0], [-25.4, -5.7], [-25.5, -6.8], [-24.2, -6.8], [-24.2, -5.4], [-24.2, 5.8], [-24.2, 7.1]] },
  { id: 'way/1112189533', h: 153, min: 138, kind: 'glass', ring: [[13.3, 7.2], [13.2, 5.8], [13.2, -5.5], [13.2, -6.9], [14.6, -6.9], [14.6, -5.9], [16.1, -3.4], [16.7, -0.0], [16.2, 3.4], [14.7, 6.1], [14.8, 7.2]] },
  { id: 'way/1112189534', h: 138, min: 0, kind: 'stone', ring: [[-27.7, 0.4], [-27.7, -6.8], [-25.5, -6.8], [-24.2, -6.8], [-24.2, -5.4], [-24.2, 5.8], [-24.2, 7.1], [-25.6, 7.1], [-27.7, 7.1]] },
  { id: 'way/1112189535', h: 138, min: 0, kind: 'stone', ring: [[13.2, 5.8], [13.2, -5.5], [13.2, -6.9], [14.6, -6.9], [16.7, -7.0], [16.7, -0.0], [16.8, 7.3], [14.8, 7.2], [13.3, 7.2]] },
  { id: 'way/1112189536', h: 165, min: 0, kind: 'glass', ring: [[-24.2, -22.6], [-21.0, -22.7], [-21.0, -19.8], [-24.2, -19.8]] },
  { id: 'way/1112189537', h: 165, min: 0, kind: 'glass', ring: [[13.1, -22.9], [13.1, -20.1], [10.1, -20.1], [10.1, -23.0]] },
  { id: 'way/1112189538', h: 165, min: 0, kind: 'glass', ring: [[10.2, 23.2], [10.3, 19.9], [13.3, 19.9], [13.3, 23.2]] },
  { id: 'way/1112189539', h: 165, min: 0, kind: 'glass', ring: [[-24.2, 20.3], [-20.8, 20.2], [-20.7, 23.3], [-24.1, 23.4]] },
  { id: 'way/1112189540', h: 58, min: 0, kind: 'stone', ring: [[-27.8, -24.9], [-26.6, -26.2], [-21.2, -26.3], [-21.0, -22.7], [-24.2, -22.6], [-24.2, -19.8], [-26.8, -19.7], [-27.8, -19.6]] },
  { id: 'way/1112189541', h: 58, min: 0, kind: 'stone', ring: [[15.5, -26.4], [16.5, -25.4], [16.5, -20.1], [13.1, -20.1], [13.1, -22.9], [10.1, -23.0], [10.1, -26.3]] },
  { id: 'way/1112189542', h: 58, min: 0, kind: 'stone', ring: [[10.1, 26.9], [10.2, 23.2], [13.3, 23.2], [13.3, 19.9], [16.9, 20.1], [16.9, 24.7], [16.9, 25.4], [15.8, 26.8]] },
  { id: 'way/1112189543', h: 58, min: 0, kind: 'stone', ring: [[-26.3, 26.9], [-27.7, 25.6], [-27.7, 20.5], [-24.2, 20.3], [-24.1, 23.4], [-20.7, 23.3], [-20.8, 26.9]] },
  { id: 'way/1112189544', h: 32, min: 0, kind: 'stone', ring: [[-13.7, 26.9], [3.0, 26.9], [3.0, 32.8], [-13.7, 32.9]] },
  { id: 'way/1112189545', h: 40, min: 0, kind: 'stone', ring: [[10.1, 26.9], [15.8, 26.8], [16.9, 25.4], [16.9, 31.5], [15.7, 32.9], [3.0, 32.8], [3.0, 26.9]] },
  { id: 'way/1112189546', h: 40, min: 0, kind: 'stone', ring: [[-26.3, 26.9], [-20.8, 26.9], [-13.7, 26.9], [-13.7, 32.9], [-26.3, 32.9], [-27.6, 31.6], [-27.7, 25.6]] },
  { id: 'way/1112189547', h: 32, min: 0, kind: 'stone', ring: [[-14.3, -32.2], [2.9, -32.4], [2.8, -26.3], [-14.1, -26.3]] },
  { id: 'way/1112189548', h: 40, min: 0, kind: 'stone', ring: [[2.8, -26.3], [2.9, -32.4], [15.4, -32.3], [16.7, -31.0], [16.5, -25.4], [15.5, -26.4], [10.1, -26.3]] },
  { id: 'way/1112189549', h: 40, min: 0, kind: 'stone', ring: [[-27.8, -24.9], [-28.0, -30.8], [-26.8, -32.3], [-14.3, -32.2], [-14.1, -26.3], [-21.2, -26.3], [-26.6, -26.2]] },
]
const part = (id: string) => PARTS.find((p) => p.id === `way/${id}`)!

function inside(p: XY, poly: XY[]): boolean {
  let c = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j]
    if ((yi > p[1]) !== (yj > p[1]) && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) c = !c
  }
  return c
}

function walls(p: Part, r: XY[], z0: number, z1: number) {
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  }
}
function cap(p: Part, r: XY[], z: number) {
  for (const [a, b, c] of triangulate(r)) p.tri([r[a][0], r[a][1], z], [r[b][0], r[b][1], z], [r[c][0], r[c][1], z])
}

/** Solids the window test checks against: plan ring and height range. */
type Solid = { ring: XY[]; z0: number; z1: number }

export function build(): Array<{ part: Part; material: MaterialSpec }> {
  const granite = new Part(), glassWall = new Part(), crownGlass = new Part(), copper = new Part(), roof = new Part(), hallGlass = new Part()
  const solids: Solid[] = []
  const prism = (p: Part, r: XY[], z0: number, z1: number, top: Part | null = roof) => {
    walls(p, r, z0, z1); if (top) cap(top, r, z1); solids.push({ ring: r, z0, z1 })
  }

  // Podium over the bus terminal.
  const PODIUM = 21
  prism(granite, part('1112189504').ring, 0, PODIUM)
  // The glass-roofed hall to the west: walls to the podium, a glass gable roof along x.
  const hall = part('1112189505').ring
  const hx0 = Math.min(...hall.map((p) => p[0])), hx1 = Math.max(...hall.map((p) => p[0]))
  const hy0 = Math.min(...hall.map((p) => p[1])), hy1 = Math.max(...hall.map((p) => p[1])), hym = (hy0 + hy1) / 2
  prism(granite, [[hx0, hy0], [hx1, hy0], [hx1, hy1], [hx0, hy1]], 0, PODIUM, null)
  hallGlass.quad([hx0, hy0, PODIUM], [hx1, hy0, PODIUM], [hx1, hym, PODIUM + 9], [hx0, hym, PODIUM + 9])
  hallGlass.quad([hx1, hy1, PODIUM], [hx0, hy1, PODIUM], [hx0, hym, PODIUM + 9], [hx1, hym, PODIUM + 9])
  for (const x of [hx0, hx1]) {
    const s = x === hx0 ? -1 : 1
    const tri: V3[] = [[x, hy0, PODIUM], [x, hy1, PODIUM], [x, hym, PODIUM + 9]]
    if (s > 0) granite.tri(tri[0], tri[1], tri[2]); else granite.tri(tri[0], tri[2], tri[1])
  }

  // The shaft: every stone or glass part of the tower, the half-round bays
  // above their stone bases, and a core block up to where the crown starts.
  const CROWN0 = 170 + OFF, RIDGE = 198 + OFF
  for (const p of PARTS) {
    if (p.id === 'way/1112189504' || p.id === 'way/1112189505' || p.id === 'way/114875723') continue
    if (p.kind.includes('skillion') || p.kind === 'copper' || p.id === 'way/1112189511') continue
    const z0 = p.min ? p.min + OFF : 0, z1 = p.h + OFF
    prism(p.kind === 'glass' ? glassWall : granite, p.ring, z0, z1)
  }
  const core: XY[] = [[-24.2, -23.0], [13.3, -23.0], [13.3, 23.3], [-24.2, 23.3]]
  // The core is drawn notched at the four glazed corners, 0.3 m behind the
  // glass, so its walls never lie in the glass corners' outer faces (the
  // full rectangle above is kept for the window panels' layout).
  const coreDrawn: XY[] = [[-20.7, -23.0], [9.8, -23.0], [9.8, -19.8], [13.3, -19.8], [13.3, 19.6], [9.9, 19.6], [9.9, 23.3], [-20.4, 23.3], [-20.4, 19.9], [-24.2, 19.9], [-24.2, -19.5], [-20.7, -19.5]]
  prism(granite, coreDrawn, 0, CROWN0, null)

  // Window panels on the granite: one per bay (about 3.6 m) and three
  // floors, wherever the wall is not buried in a neighbouring solid.
  const hidden = (x: number, y: number, z: number) => solids.some((s) => z > s.z0 && z < s.z1 && inside([x, y], s.ring))
  const panelled = PARTS.filter((p) => p.kind === 'stone' && p.h >= 32 && p.id !== 'way/1112189504').map((p) => ({ ring: p.ring, z0: p.min ? p.min + OFF : 0, z1: p.h + OFF }))
  panelled.push({ ring: core, z0: 0, z1: CROWN0 })
  for (const s of panelled) {
    for (let i = 0; i < s.ring.length; i++) {
      const a = s.ring[i], b = s.ring[(i + 1) % s.ring.length]
      const len = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (len < 2.5) continue
      const t: XY = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], n: XY = [t[1], -t[0]]
      const bays = Math.max(1, Math.round(len / 3.6)), pitch = len / bays
      for (let k = 0; k < bays; k++) {
        const s0 = k * pitch + 0.32, s1 = (k + 1) * pitch - 0.32, sm = (s0 + s1) / 2
        for (let z = Math.max(s.z0, PODIUM) + 0.8; z + 3 * STOREY <= s.z1 - 1.2; z += 3 * STOREY) {
          const zm = z + 1.5 * STOREY
          if (hidden(a[0] + t[0] * sm + n[0] * 0.4, a[1] + t[1] * sm + n[1] * 0.4, zm)) continue
          const P = (ss: number, zz: number): V3 => [a[0] + t[0] * ss + n[0] * 0.05, a[1] + t[1] * ss + n[1] * 0.05, zz]
          glassWall.quad(P(s0, z + 0.45), P(s1, z + 0.45), P(s1, z + 3 * STOREY - 0.45), P(s0, z + 3 * STOREY - 0.45))
        }
      }
    }
  }

  // The crown: two long slopes from y = ±23.2 at 170 m up to ±8.5 at 198 m,
  // between vertical glass gables at the narrow ends; dark glass with
  // copper ribs up it at the parts' joints and edges (as the photos show
  // it; OSM tags the slopes' panels copper with glass strips); copper rails at 202 m along the
  // ridge either side of the glazed top to 205 m with its copper roof.
  const X0 = -24.2, X1 = 13.3, YB = 23.2, YT = 8.5
  const slope = (sgn: number) => {
    // The slope itself is dark glass ...
    const q: V3[] = [[X0, sgn * YB, CROWN0], [X1, sgn * YB, CROWN0], [X1, sgn * YT, RIDGE], [X0, sgn * YT, RIDGE]]
    if (sgn > 0) crownGlass.quad(q[1], q[0], q[3], q[2]); else crownGlass.quad(q[0], q[1], q[2], q[3])
    // ... with copper ribs standing 0.5 m proud up it, at the parts' joints.
    for (const [xa, xb] of [[X0, X0 + 1.4], [-21.6, -20.2], [-6.1, -4.6], [9.5, 10.9], [X1 - 1.4, X1]]) {
      const lift = (y: number, z: number, h: number): V3 => [0, y + sgn * h * 0.88, z + h * 0.47]
      const pts = (x: number, h: number): [V3, V3] => {
        const a = lift(sgn * YB, CROWN0, h), b = lift(sgn * YT, RIDGE, h)
        return [[x, a[1], a[2]], [x, b[1], b[2]]]
      }
      const [a0, b0] = pts(xa, 0.5), [a1, b1] = pts(xb, 0.5), [c0, d0] = pts(xa, 0), [c1, d1] = pts(xb, 0)
      if (sgn > 0) { copper.quad(a1, a0, b0, b1); copper.quad(c0, a0, b0, d0); copper.quad(a1, c1, d1, b1) }
      else { copper.quad(a0, a1, b1, b0); copper.quad(a0, c0, d0, b0); copper.quad(c1, a1, b1, d1) }
    }
  }
  slope(1); slope(-1)
  for (const [x, s] of [[X0, -1], [X1, 1]] as [number, number][]) {
    const q: V3[] = [[x, -YB, CROWN0], [x, YB, CROWN0], [x, YT, RIDGE], [x, -YT, RIDGE]]
    if (s > 0) { crownGlass.quad(q[0], q[1], q[2], q[3]) } else { crownGlass.quad(q[1], q[0], q[3], q[2]) }
    // Copper edges along the gable's sloped sides, bold so they read.
    for (const sg of [1, -1]) {
      const a: V3 = [x + s * 0.06, sg * YB, CROWN0], b: V3 = [x + s * 0.06, sg * YT, RIDGE]
      const inward = 1.6 * -sg
      const qq: V3[] = [a, b, [b[0], b[1] + inward, b[2]], [a[0], a[1] + inward, a[2]]]
      const nrmOK = (s > 0) === (sg > 0)
      if (nrmOK) copper.quad(qq[0], qq[1], qq[2], qq[3]); else copper.quad(qq[1], qq[0], qq[3], qq[2])
    }
  }
  // Ridge rails and cap.
  const railY = [[5.6, YT], [-YT, -5.6]]
  for (const [y0, y1] of railY) prism(copper, [[X0 + 3.3, y0], [X1 - 3.1, y0], [X1 - 3.1, y1], [X0 + 3.3, y1]], RIDGE - 0.5, 202 + OFF, copper)
  prism(crownGlass, [[X0, -5.6], [X1, -5.6], [X1, 5.6], [X0, 5.6]], RIDGE - 0.5, 205 + OFF, copper)
  // Under the gables' foot, a flat roof over the 165 m wings is already capped.

  return [
    { part: granite, material: finish('dlg-granite', 0xb9a68f) },
    { part: glassWall, material: windowVariant(2, 0x3f6370) },
    { part: crownGlass, material: windowVariant(3, 0x34506a) },
    { part: copper, material: finish('dlg-copper', 0x5f8f7a) },
    { part: roof, material: PALETTE.roof },
    { part: hallGlass, material: PALETTE.glass },
  ]
}

if (import.meta.main) {
  const parts = build()
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  const glb = writeGlb('1000 de La Gauchetière', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
    bearing: 34.7, elevation: 0, height: 205 + OFF,
  })
  if (triangles > 5000 || glb.length > 250_000) throw new Error(`over budget: ${triangles} triangles, ${glb.length} bytes`)
  const out = new URL(`../models/${ID}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
