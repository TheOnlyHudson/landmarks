/**
 * Manitoba Legislative Building, Winnipeg (Frank Worthington Simon and Henry
 * Boddington III, 1913-1920; Neoclassical) — original procedural geometry,
 * CC0-1.0.
 * bun generators/winnipeg-manitoba-legislative.ts
 *
 * Writes models/winnipeg-manitoba-legislative.glb (low) and .detail.glb
 * (zoom 16), with the legislatures kit in edmonton-alberta-legislature.ts.
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground at
 * the anchor. Bearing 341.2: the H plan (OSM way/26378283) runs at
 * 71.2/161.2, so model +y is compass 341 and the north front on Broadway
 * faces model north. Anchor -97.1468525, 49.8844689: the outline's centroid.
 *
 * Identity (photos below):
 *  1. The tall square tower over the crossing: a stepped base, a stage of
 *     sixteen free-standing Ionic columns before a dark loggia, an attic with
 *     corner sculpture groups, the dark blue-grey copper dome and lantern, and
 *     the gilded Golden Boy running on top with his torch raised (Sharon Hahn
 *     Darlin, Tony Webster, ajbatac).
 *  2. The north portico: six Ionic columns, the sculpted pediment (Lady
 *     Manitoba with figures; a few blocks in the detail model), broad steps
 *     (Sharon Hahn Darlin).
 *  3. The H plan in pale Tyndall limestone: long north and south ranges of
 *     three storeys, the spine and cross wings, cornice and attic.
 *
 * Heights. No lidar. OSM: cornice/attic 19.9 m (building height), tower
 * base 27, second stage 34, colonnade stage 52, dome 65, lantern 70. Published:
 * 74 m to the top of the Golden Boy, the Golden Boy 5.25 m with its torch
 * (Wikipedia). Drawn: colonnade 34.2-50.2, entablature to 52, attic to 56.4,
 * dome 57.6-66.2, lantern to 68.8, the Golden Boy drawn at 6.5 m (bold, so
 * he reads at 200 px) to 75.3. Portico photo-scaled (columns 13 m on a 3.4 m
 * podium, steps down to the forecourt 2 m above the lowest ground, from
 * tools/terrain.ts). Estimated: bay counts (photos), the rear (south)
 * projection's elevations.
 *
 * Colour, from daylight photos pulled to the palette: Tyndall limestone
 * #e3d6bc, trim #efe6d2; the dome dark blue-grey copper #5a6273 (sampled
 * #354460, pulled lighter); the Golden Boy gilt #d8a93c. Night: floodlit
 * stone, the tower brightest (Ken Lund's dusk photos), windows glow.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Manitoba Legislative Building July 2024.jpg, Sharon Hahn Darlin, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Manitoba_Legislative_Building_July_2024.jpg
 *  - Manitoba Legislative Building, Winnipeg, Canada (35918422850).jpg and
 *    (25069380388).jpg, Tony Webster, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:Manitoba_Legislative_Building,_Winnipeg,_Canada_(35918422850).jpg
 *  - Golden Boy 2012.jpg, ajbatac, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Golden_Boy_2012.jpg
 *  - Manitoba Legislative Building 01.jpg, Jessica Losorata, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Manitoba_Legislative_Building_01.jpg
 *  - Manitoba Legislative Building, Winnipeg, Manitoba (29035117457),
 *    (29035123987), (43973268801).jpg, Ken Lund, CC BY-SA 2.0 (dusk)
 *    https://commons.wikimedia.org/wiki/File:Manitoba_Legislative_Building,_Winnipeg,_Manitoba_(29035123987).jpg
 *  - Manitoba Legislature December 2023.jpg, Reid Campbell, CC0
 *    https://commons.wikimedia.org/wiki/File:Manitoba_Legislature_December_2023.jpg
 *  - Manitoba Legislative Building (8032852747).jpg, Tony Hisgett, CC BY 2.0 (south side)
 *    https://commons.wikimedia.org/wiki/File:Manitoba_Legislative_Building_(8032852747).jpg
 * OSM way/26378283 and its parts (ODbL). Facts: Wikipedia "Manitoba
 * Legislative Building". No look-only sources. No commercial imagery.
 *
 * Doubts: the plan's courtyards and the south projection are simplified;
 * pediment sculpture is only blocks; the Golden Boy is drawn bold, not to
 * scale; storey heights photo-scaled.
 *
 * Joins and flicker pass: the south range's west-end windows are on its wall
 * (x -52.2; they hung 0.66 m off it); the tower's entablature and attic are
 * closed on top, so the attic, drum, dome and Golden Boy stand on them; the
 * terrace balustrade is at the entablature's edge; window surrounds are solid
 * frames (the kit). Hollows closed (a ray test from inside every block and
 * stage now escapes nowhere): the pediment has a back (it was open above the
 * north centre's parapet), the pediment figures and the portico's column
 * plinths are capped, the base course has a steep wash up to the wall and the
 * belt course and balustrade rails are capped (`closed` in the kit), and the
 * north centre block starts at x -19.5 so no baluster stands in its parapet.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import {
  newKit, block, wins, pilasters, portico, colonnade, dome, domeProfile, statue, writeLods, balustrade,
  box, faceX, faceY, lathe, disc, flatShape, archShape, type Row, type Kit, type XY,
} from './edmonton-alberta-legislature'

const LNG = -97.1468525, LAT = 49.8844689, BEARING = 341.2
const TOP = 18.6, PAR = 1.3 // cornice and attic: 19.9 m (OSM)
const ROWS: Row[] = [
  { z0: 1.3, z1: 3.9, w: 1.5 },
  { z0: 6.8, z1: 11.0, w: 1.6 },
  { z0: 12.6, z1: 15.4, w: 1.5 },
]
const C: XY = [0.2, -1.6] // the tower's axis (OSM ways 306967725, 306585907)

function build(D: boolean): Array<{ part: Part; material: MaterialSpec }> {
  const K = newKit(D)
  K.closed = true // capped base and belt courses, plinths and rails (they were open boxes)
  const opt = { top: TOP, base: 1.0, belt: 5.6, parapet: PAR }
  // the H: north and south ranges joined by the central spine
  block(K, -52.8, 27.0, 53.0, 48.0, opt)
  block(K, -52.2, -51.4, 53.0, -30.4, opt)
  block(K, -24.0, -30.5, 23.7, 27.1, opt)
  block(K, -33.1, -9.9, 33.1, 6.6, opt)
  // the north centre behind the portico and the south (rear) projection
  // (x0 -19.5, not -19.4: the north range's balustrade post stood 0.03 m inside its parapet face)
  block(K, -19.5, 46.0, 18.2, 52.7, { ...opt, top: TOP + 1.0 })
  block(K, -10.6, -64.0, 11.2, -51.0, opt)

  // windows: the two long fronts, the ends, the court faces
  for (const [x0, x1] of [[-52.8, -19.4], [18.2, 53.0]]) wins(K, faceY(48.0, 1), x0, x1, 10, ROWS)
  for (const [x0, x1] of [[-52.2, -10.6], [11.2, 53.0]]) wins(K, faceY(-51.4, -1), x0, x1, 12, ROWS)
  wins(K, faceY(-64.0, -1), -10.6, 11.2, 5, ROWS)
  for (const [x, s] of [[-52.8, -1], [53.0, 1]] as [number, 1 | -1][]) {
    wins(K, faceX(x, s), 27.0, 48.0, 5, ROWS)
    // (the south range's west end is at x -52.2, not the north range's -52.8)
    wins(K, faceX(x < 0 ? -52.2 : x, s), -51.4, -30.4, 5, ROWS)
  }
  for (const [y, s] of [[27.0, -1], [-30.4, 1]] as [number, 1 | -1][]) {
    wins(K, faceY(y, s), -52.8, -24.0, 7, ROWS)
    wins(K, faceY(y, s), 23.7, 53.0, 7, ROWS)
  }
  for (const [x, s] of [[-24.0, -1], [23.7, 1]] as [number, 1 | -1][]) {
    wins(K, faceX(x, s), 6.6, 27.0, 4, ROWS)
    wins(K, faceX(x, s), -30.5, -9.9, 4, ROWS)
    wins(K, faceX(x < 0 ? -33.1 : 33.1, s), -9.9, 6.6, 3, ROWS)
  }
  if (D) {
    pilasters(K, faceY(48.0, 1), -52.8, -19.4, 10, 5.6, TOP - 1.2, 0.6, 0.2)
    pilasters(K, faceY(48.0, 1), 18.2, 53.0, 10, 5.6, TOP - 1.2, 0.6, 0.2)
  }

  // the north portico: six Ionic columns, the sculpted pediment (Lady
  // Manitoba), the broad steps (OSM way/306726636 and the outline to y 63)
  portico(K, faceY(52.7, 1), -0.6, 27.5, { n: 6, zBase: 3.4, colH: 13.0, r: 0.85, depth: 4.2, ent: 2.5, ped: 4.2, steps: 6, floor: 2.0, wall: false })
  // the pediment's back, 1.5 m in: the kit leaves it open, and above the
  // north centre's parapet (20.9 m) it showed the pediment hollow from behind
  {
    const zt = 3.4 + 13.0 + 2.5, y = 52.7 - 1.5, xa = 0.6 + 13.75 + 0.2, xb = 0.6 - 13.75 - 0.2
    K.trim.tri([-xa, y, zt], [-xb, y, zt], [-0.6, y, zt + 4.2]) // facing south
  }
  wins(K, faceY(52.7, 1), -8.5, 7.3, 3, [{ z0: 2.9, z1: 7.6, w: 2.0, arch: true }, { z0: 9.2, z1: 13.4, w: 1.6 }])
  if (D) {
    // the pediment group: a central seated figure and reclining figures
    const f = faceY(52.7 + 4.3, 1), zb = 2.6 + 13.8 + 2.5
    for (const [s, w, h] of [[0.6, 2.2, 3.4], [-3.2, 2.0, 2.4], [4.4, 2.0, 2.4], [-7.4, 2.4, 1.4], [8.6, 2.4, 1.4]] as [number, number, number][])
      box(K.trim, K.trim, -s - w / 2, 52.7 + 3.9, -s + w / 2, 52.7 + 4.5, zb + 0.1, zb + h, 0.2) // (capped: they were open on top)
    void f
  }

  // ---- the tower (OSM parts: 306630621 to 27 m, 306967304 to 34 m,
  // 98900945 to 52 m, 306967725 the dome to 65 m, 306585907 to 70 m;
  // photo-scaled from Sharon Hahn's front view to the 74 m published total)
  const [cx, cy] = C
  box(K.stone, null, cx - 15.4, cy - 15.4, cx + 15.4, cy + 15.4, TOP, 27.0, 0.3)
  box(K.trim, K.roof, cx - 15.7, cy - 15.7, cx + 15.7, cy + 15.7, 26.3, 27.0, 0.3)
  // the second stage: a chamfered square with arched windows, to 34 m
  const ch = (h: number, c: number): XY[] => [[h - c, -h], [h, -h + c], [h, h - c], [h - c, h], [-h + c, h], [-h, h - c], [-h, -h + c], [-h + c, -h]].map(([x, y]) => [cx + x, cy + y] as XY)
  const prismR = (p: Part, r: XY[], z0: number, z1: number, cap?: Part) => {
    p.loft([r.map(([x, y]) => [x, y, z0] as V3), r.map(([x, y]) => [x, y, z1] as V3)])
    if (cap) cap.cap(r.map(([x, y]) => [x, y, z1] as V3), true)
  }
  prismR(K.stone, ch(11.2, 2.2), 27.0, 33.4)
  prismR(K.trim, ch(11.6, 2.3), 33.4, 34.2, K.roof)
  for (const [x, s] of [[cx - 11.2, -1], [cx + 11.2, 1]] as [number, 1 | -1][]) wins(K, faceX(x, s), cy - 7, cy + 7, 3, [{ z0: 28.2, z1: 32.6, w: 1.6, arch: true }])
  for (const [y, s] of [[cy - 11.2, -1], [cy + 11.2, 1]] as [number, 1 | -1][]) wins(K, faceY(y, s), cx - 7, cx + 7, 3, [{ z0: 28.2, z1: 32.6, w: 1.6, arch: true }])
  // the colonnade stage: a square core with tall windows, corner piers and
  // three Ionic columns standing free on each face, 34 to 52 m
  const H = 8.2, Z0 = 34.2, Z1 = 50.2
  box(K.stone, null, cx - H + 1.6, cy - H + 1.6, cx + H - 1.6, cy + H - 1.6, Z0, Z1, 0.2)
  // the shadowed loggia behind the columns: one dark panel per face
  for (const [x, s] of [[cx - H + 1.6, -1], [cx + H - 1.6, 1]] as [number, 1 | -1][]) wins(K, faceX(x, s), cy - 5.4, cy + 5.4, 1, [{ z0: Z0 + 0.8, z1: Z1 - 1.2, w: 10.4 }])
  for (const [y, s] of [[cy - H + 1.6, -1], [cy + H - 1.6, 1]] as [number, 1 | -1][]) wins(K, faceY(y, s), cx - 5.4, cx + 5.4, 1, [{ z0: Z0 + 0.8, z1: Z1 - 1.2, w: 10.4 }])
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) box(K.stone, null, cx + sx * (H - 1.4) - 1.4, cy + sy * (H - 1.4) - 1.4, cx + sx * (H - 1.4) + 1.4, cy + sy * (H - 1.4) + 1.4, Z0, Z1, 0.2)
  const seg = D ? 12 : 8
  for (const t of [-3.75, -1.25, 1.25, 3.75]) for (const [px, py] of [[cx + t, cy - H + 0.6], [cx + t, cy + H - 0.6], [cx - H + 0.6, cy + t], [cx + H - 0.6, cy + t]]) {
    lathe(K.trim, px, py, [[0.7, Z0], [0.62, Z0 + 0.5], [0.54, Z1 - 0.8], [0.72, Z1 - 0.3]], seg)
    box(K.trim, null, px - 0.7, py - 0.7, px + 0.7, py + 0.7, Z1 - 0.3, Z1, 0.05)
  }
  // (the entablature and the attic are closed on top: both were open boxes,
  // so the attic and the dome's drum stood over hollows, seen through)
  box(K.trim, K.trim, cx - H - 0.3, cy - H - 0.3, cx + H + 0.3, cy + H + 0.3, Z1, 52.0, 0.3)
  // the attic over it, with the four corner sculpture groups
  box(K.stone, null, cx - 7.6, cy - 7.6, cx + 7.6, cy + 7.6, 52.0, 56.2, 0.3)
  box(K.trim, K.roof, cx - 7.9, cy - 7.9, cx + 7.9, cy + 7.9, 55.6, 56.4, 0.3)
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    const x = cx + sx * 7.0, y = cy + sy * 7.0
    lathe(K.trim, x, y, [[1.1, 56.4], [0.9, 57.6], [0.6, 58.6], [0.01, 59.2]], D ? 8 : 5)
  }
  // the terrace balustrade at the entablature's edge (it stood against the
  // attic wall, its posts in the wall's face)
  if (D) balustrade(K, cx - 8.2, cy - 8.2, cx + 8.2, cy + 8.2, 52.0, 0.8, 0.8)
  // the dark copper dome: an octagonal drum, the ribbed dome, the lantern
  lathe(K.stone, cx, cy, [[7.0, 56.4], [7.0, 57.6]], 8, 22.5, 382.5)
  const prof = domeProfile(7.0, 57.6, 8.6, 1.9, D ? 10 : 6, 1.15)
  dome(K.dome, K.dome, cx, cy, prof, 8, 8, D ? 0.3 : 0.4, 0.25, 22.5)
  const zr = prof[prof.length - 1][1]
  lathe(K.dome, cx, cy, [[2.0, zr - 0.2], [2.0, zr + 1.4], [1.5, zr + 1.8], [1.1, zr + 2.6]], 8, 22.5, 382.5)
  disc(K.dome, cx, cy, 1.1, zr + 2.6, 8)
  // the Golden Boy: running, torch held high, a sheaf under his arm, drawn
  // drawn at 6.5 m, a little bold, so he reads at phone size (real figure 5.25 m with torch)
  statue(K.accent, cx, cy, zr + 2.6, 6.5, D, 'torch', Math.PI / 2)

  const wallLit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.6 + 0.4 * Math.min(1, p[2] / 50))
  return [
    { part: K.stone, material: { ...finish('tyndall-limestone', 0xe3d6bc), floodlight: wallLit } },
    { part: K.trim, material: { ...finish('limestone-trim', 0xefe6d2), floodlight: wallLit } },
    { part: K.dome, material: { ...finish('dark-copper', 0x5a6273), floodlight: () => 0.6 } },
    { part: K.accent, material: { ...finish('gilt', 0xd8a93c, 0.4), floodlight: () => 1 } },
    { part: K.roof, material: { ...PALETTE.roof, color: 0xa7aaab } },
    { part: K.win, material: PALETTE.window },
  ]
}

if (import.meta.main) await writeLods('winnipeg-manitoba-legislative', 'Manitoba Legislative Building', build, { bearing: BEARING, elevation: 0, height: 75, anchor: [LNG, LAT] }, 4500)
