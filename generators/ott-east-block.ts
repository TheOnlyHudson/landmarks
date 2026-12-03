/**
 * East Block of the Parliament of Canada, Parliament Hill, Ottawa (1859–66
 * by Thomas Stent and Augustus Laver; the north-east wing closing the
 * courtyard 1910) — original procedural geometry, CC0-1.0.
 * bun generators/ott-east-block.ts
 *
 * Writes two levels of detail in the same frame (as tokyo-skytree.ts):
 *  - models/ott-east-block.glb, the low model;
 *  - models/ott-east-block.detail.glb, drawn from zoom 16: every window as
 *    its own light in a stone surround, string courses and piers, dormers,
 *    chimneys, lucarnes and the iron crowns.
 * Built with the Hill kit in ott-west-block.ts (merge that one first).
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground at
 * the anchor. Bearing 329.2, as the Centre Block and West Block: the
 * Wellington Street front of OSM relation/2187815 runs at 59°, so +x runs
 * along it, the Wellington front faces model south (compass 149°) and the
 * main front, on the Hill's lawn, faces model west (compass 239°).
 * Anchor -75.6974013, 45.4246510: the area centroid of relation/2187815.
 *
 * Identity (from the photos below):
 *  1. The great south-west tower at the lawn corner: a square sandstone
 *     shaft with a clock, a tall traceried window and corner shafts, under a
 *     steep green copper pyramid with lucarnes, truncated under a tall iron
 *     crown. (Wladyslaw; Ken Lund 29440272533, 29441407864; Ymblanter SE)
 *  2. The long symmetrical-looking lawn front: three storeys of pointed
 *     windows under steep green roofs with gabled dormers and tall chimneys,
 *     the big central gabled pavilion with its porch, and the smaller north
 *     tower with a pyramid roof and iron finial. (Wladyslaw, Ken Lund)
 *  3. The Wellington Street front with its tall gabled south-east tower.
 *     (Tullia; Ymblanter SE)
 *  4. The hollow courtyard plan, the 1910 four-storey north-east wing and
 *     its gabled tower. (Cbuske46 from the Peace Tower, look at the roofs)
 *
 * Plan: OSM relation/2187815 and its building:parts, measured in the turned
 * frame and simplified to rectangles: lawn (west) range x -34.6..-16.5,
 * y -27.3..45.2; south-west tower x -29.9..-18.1, y -38.8..-27.3; central
 * pavilion y -6.3..11.5 with the porch x -40.2..-34.4; north tower
 * x -33.1..-25.4, y 33.6..41.4; Wellington range x -20..35, y -43.4..-16.8;
 * south-east tower x 34.9..42.5, y -32.2..-24.6; east block x 19.3..42.3,
 * y -18.1..-7.2; NE wing x 11.5..29.1, y 16.9..28.8; its tower
 * x 8.9..16.6, y 36.4..43.9; north range x -31.3..2.1, y 45.2..54.
 *
 * Heights. No lidar in Canada. Scaled from the square-on lawn photo
 * (Wladyslaw), with the 93 m lawn front (OSM) as the ruler: eaves 14,
 * ridges 21.5 (OSM 19–21.5); central gable 26 (OSM 27); south-west tower
 * shaft 35, roof to the crown 47, iron crown 56 (OSM gives 42 to the roof
 * top, which the photos do not bear out); north tower shaft 24, roof 32,
 * finial 38 (OSM 31); NE wing 4 storeys, eaves 17, deck 23 (OSM 23); the
 * gabled towers 31–34 (OSM 31).
 *
 * Ground: Mapterhorn (tools/terrain.ts grid) is within 2 m over the block
 * (24–26 m above the lowest cell), falling to the canal well east of it;
 * elevation 0.
 *
 * Colours: the Centre Block's sandstone, trim and green copper (the East
 * Block's roofs are still the old verdigris in every photo).
 *
 * Night: the sandstone is floodlit, the south-west tower most; the clock
 * faces and windows glow.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Ottawa - ON - Parlamentsgebäude (East Block).jpg, Wladyslaw, CC BY-SA
 *    3.0 (west, square on) https://commons.wikimedia.org/wiki/File:Ottawa_-_ON_-_Parlamentsgeb%C3%A4ude_(East_Block).jpg
 *  - Ottawa East Block seen from the southeast.jpg, Ymblanter, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Ottawa_East_Block_seen_from_the_southeast.jpg
 *  - East Block, Parliament Hill, Ottawa, Ontario (29440272533), (29441407864),
 *    (29985719061), Ken Lund, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:East_Block,_Parliament_Hill,_Ottawa,_Ontario_(29440272533).jpg
 *    https://commons.wikimedia.org/wiki/File:East_Block,_Parliament_Hill,_Ottawa,_Ontario_(29441407864).jpg
 *    https://commons.wikimedia.org/wiki/File:East_Block,_Parliament_Hill,_Ottawa,_Ontario_(29985719061).jpg
 *  - Canadian Parliament, East Block, Ottawa.jpg, Tullia, CC BY-SA 3.0
 *    (south, Wellington Street) https://commons.wikimedia.org/wiki/File:Canadian_Parliament,_East_Block,_Ottawa.jpg
 *  - East Block, Parliament Hill.jpg, D. Gordon E. Robertson, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:East_Block,_Parliament_Hill.jpg
 *  - Chateau Laurier from the Peace Tower - image 1.jpg, Cbuske46, CC BY-SA
 *    4.0 (the roofs from above) https://commons.wikimedia.org/wiki/File:Chateau_Laurier_from_the_Peace_Tower_-_image_1.jpg
 * Facts: Wikipedia "East Block". No look-only sources. No commercial imagery.
 *
 * Doubts: the absolute heights (photo-scaled); the east and north faces
 * (towards the canal and the river) are seen only from far off and from the
 * Peace Tower, so their window rhythm is estimated; the Wellington front's
 * middle gable is placed from the Tullia photo, not measured; the plan is
 * squared up and the courtyard's one-storey infills are plain blocks.
 */
import { Part, type MaterialSpec } from './mesh'
import { PALETTE } from './palette'
import {
  newK, range, frontispiece, gableTower, pyramidTower, chimney, bays, face, rows3, write, floodWalls, HILL,
  cbox, grow, rect, hip, type K, type Side,
} from './ott-west-block'

function build(D: boolean) {
  const K: K = newK(D)
  const EAVE = 12.5, RIDGE = 19.5

  // --- The lawn (west) front.
  range(K, rect(-34.6, -16.5, -27.3, 45.2), { eave: EAVE, top: RIDGE, faces: { w: 22 }, dormers: { w: 12 } })
  // the central pavilion: a storey taller, steep hipped roof with cresting,
  // and a narrow gabled frontispiece with the door and the oriel over it
  range(K, rect(-35.4, -16.5, -6.3, 11.5), { eave: EAVE + 1.5, top: 26, inset: 6.5, faces: { w: 4 }, dormers: { w: 1 } })
  frontispiece(K, face(rect(-35.4, -16.5, -6.3, 11.5), 'w'), 17.8 / 2 - 3.2, 17.8 / 2 + 3.2, 0.9, 3, EAVE + 1.5, 22.5, { door: true, window: [5.6, 13.6] })
  // the porch: a stone canopy on piers before the central pavilion
  for (const y of [-0.5, 6.0]) cbox(K.stone, rect(-40.2, -39.0, y, y + 0.8), 0, 3.6, { top: false })
  cbox(K.trim, rect(-40.4, -34.6, -0.7, 7.0), 3.6, 5.0, { bottom: true })

  // the south-west tower
  pyramidTower(K, rect(-29.9, -18.1, -38.8, -27.3), {
    shaft: 35, tip: 49, crownAt: 45, crownTop: 60,
    rows: [{ z0: 1.6, z1: 5.2, w: 2.0, kind: 'l' }, { z0: 7, z1: 12.5, w: 2.0, kind: 'l' }, { z0: 15, z1: 25, w: 3.2, kind: 'l' }],
    clock: 30.8,
    lucarnes: { z: 37.5, w: 2.8, h: 3.6, tiers: 2 },
    overhang: 0.25,
  })
  // the north tower
  pyramidTower(K, rect(-33.1, -25.4, 33.6, 41.4), {
    shaft: 24, tip: 32, finialTop: 39,
    rows: [{ z0: 1.6, z1: 4.6, w: 1.6, kind: 'l' }, { z0: 6, z1: 12.5, w: 1.6, kind: 'l' }, { z0: 15.5, z1: 21.5, w: 2.2, kind: 'l' }],
    lucarnes: { z: 26, w: 1.8, h: 2.6 },
  })

  // --- The Wellington Street (south) front.
  range(K, rect(-18.1, 30.7, -43.4, -16.8), { eave: EAVE, top: RIDGE, inset: 5.5, faces: { s: 15 }, dormers: { s: 9 } })
  frontispiece(K, face(rect(-18.1, 30.7, -43.4, -16.8), 's'), 21.0, 29.0, 0.8, 6, EAVE + 1.0, 24.5)
  range(K, rect(30.7, 40.1, -43.2, -32.2), { eave: EAVE, top: RIDGE - 1.5, faces: { s: 3, e: 3 }, dormers: { s: 2 } })
  gableTower(K, rect(34.9, 42.5, -32.2, -24.6), 24, 28.5, 36)
  range(K, rect(36.0, 40.3, -24.6, -16.8), { eave: EAVE, top: RIDGE - 2, faces: { e: 2 } })

  // --- The east side (towards the canal).
  range(K, rect(19.3, 42.3, -18.1, -7.2), { eave: 17, top: 23, inset: 4, faces: { e: 4, n: 6 }, dormers: { e: 2 }, rows: rows4(K) })
  range(K, rect(30.6, 34.5, -7.2, 9.5), { eave: EAVE, top: RIDGE - 2.5, faces: { e: 5, w: 5 } })
  range(K, rect(24.8, 34.3, 9.5, 16.9), { eave: EAVE, top: RIDGE - 2.5, faces: { e: 2 } })
  // the 1910 north-east wing (four storeys) and its gabled tower
  range(K, rect(11.5, 29.1, 16.9, 28.8), { eave: 17, top: 23, inset: 4, faces: { e: 4, n: 3 }, dormers: { e: 2 }, rows: rows4(K) })
  range(K, rect(14.5, 23.2, 28.8, 38.4), { eave: EAVE, top: RIDGE - 2.5, faces: { e: 3, w: 3 } })
  gableTower(K, rect(8.9, 16.6, 36.4, 43.9), 23, 27.5, 33)

  // --- The north (river) range.
  range(K, rect(-34.6, 2.1, 45.2, 54.0), { eave: EAVE, top: RIDGE - 1, faces: { n: 11, e: 2 }, dormers: { n: 6 } })
  range(K, rect(-1.8, 8.9, 39.9, 45.2), { eave: EAVE, top: RIDGE - 3, faces: { e: 2 } })

  // --- Courtyard: the one-storey infills (OSM building:levels 1).
  for (const r of [rect(-14.6, 13.4, -16.8, -9.2), rect(5.0, 11.1, -1.9, 16.9), rect(-14.7, -10.8, -3.3, 8.9), rect(-15.3, -11.3, 35.1, 39.9)]) {
    cbox(K.stone, r, 0, 4.5, { top: K.roof })
  }

  // --- Chimneys (tall, grouped stacks on the ridges).
  const ch: [number, number][] = [[-25.5, -18], [-25.5, -12], [-25.5, 16], [-25.5, 25], [-12, -30], [2, -30], [14, -30], [-20, 49.6], [-8, 49.6], [30.8, -12.6], [20, 22.8], [-25.5, 30], [8, -30], [-14, 49.6]]
  for (const [x, y] of D ? ch : ch.slice(0, 10)) chimney(K, x, y, RIDGE - 3, RIDGE + 3.2, 1.4, 1.0)

  const flood = floodWalls((p) => p[0] < -17 && p[1] < -27 && p[2] > 12)
  return [
    { part: K.stone, material: { ...HILL.stone, floodlight: flood } as MaterialSpec },
    { part: K.trim, material: { ...HILL.trim, floodlight: flood } as MaterialSpec },
    { part: K.win, material: PALETTE.window },
    { part: K.roof, material: HILL.green },
    { part: K.dark, material: HILL.iron },
    { part: K.lit, material: PALETTE.entrance },
  ]
}

/** Four storeys: the low model groups the upper three. */
function rows4(K: K) {
  return K.D
    ? [{ z0: 1.4, z1: 4.2, w: 1.4, kind: 'l' as const, pair: true }, { z0: 5.6, z1: 8.0, w: 1.4, kind: 's' as const, pair: true }, { z0: 9.4, z1: 11.8, w: 1.4, kind: 's' as const, pair: true }, { z0: 13.2, z1: 15.6, w: 1.3, kind: 'l' as const, pair: true }]
    : [{ z0: 1.4, z1: 4.2, w: 1.6, kind: 'l' as const }, { z0: 5.6, z1: 15.6, w: 1.8, kind: 'l' as const }]
}
void bays; void grow; void hip; void (null as unknown as Side); void Part

if (import.meta.main) {
  const extras = { anchor: [45.424651, -75.6974013], bearing: 329.2, height: 60 }
  await write('ott-east-block.glb', 'East Block, Parliament of Canada', build(false), extras, 6500, 250 * 1024)
  await write('ott-east-block.detail.glb', 'East Block, Parliament of Canada', build(true), extras, 40000, 1536 * 1024)
}
