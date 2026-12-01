/**
 * Saskatchewan Legislative Building, Regina (Edward and William Sutherland
 * Maxwell, 1908-1912; Beaux-Arts) — original procedural geometry, CC0-1.0.
 * bun generators/regina-saskatchewan-legislative.ts
 *
 * Writes models/regina-saskatchewan-legislative.glb (low) and .detail.glb
 * (zoom 16), with the legislatures kit in edmonton-alberta-legislature.ts.
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground at
 * the anchor. Bearing 0 (OSM way/71153155's edges run at 0/90). Anchor
 * -104.6151571, 50.4324732: the outline's centroid. The entrance front
 * faces south over the formal gardens; the north arm faces Wascana Lake.
 *
 * Identity (photos below):
 *  1. The dome: an octagonal drum with three columns in antis before a dark
 *     loggia on each face and rounded piers at the angles, an attic with a
 *     small pediment over each face, the near-black ribbed copper dome with
 *     oculi, and a tall dark lantern (daryl_mitchell dome and SE views).
 *  2. The cross plan in pale Tyndall stone: a 165 m east-west range of
 *     three storeys with end pavilions carrying giant columns in antis, the
 *     north arm to the lake and the south entrance block with a pedimented
 *     portico (Haydn Blackey, Daniel Paquet aerials).
 *
 * Heights. No lidar; OSM has no heights. Published: 53 m (Wikipedia, as the
 * tallest building in Regina 1912-1927). Photo-scaled from daryl_mitchell's
 * dome photo and Haydn Blackey's south view with the south block's width
 * (OSM, 42 m) as the ruler: cornice 17.6 and parapet 18.6 (pavilions 1.2 m
 * higher), podium to 20.6, drum 20.6-31.6, attic to 35, dome 35-46, lantern
 * and finial to 53. Estimated: bay counts, the portico's column count
 * (photos), the north arm's elevations (seen from far across the lake).
 *
 * Colour, from daylight photos pulled to the palette: Tyndall stone #e6dcc6,
 * trim #f0e9d9; the dome nearly black copper, pulled to charcoal #4f5759;
 * flat roofs grey. Night: floodlit stone, windows glow.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Legislative Building Dome (8237248754).jpg and - Southeast View
 *    (8236181469).jpg, daryl_mitchell, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:Legislative_Building_Dome_(8237248754).jpg
 *  - Saskatchewan Legislative Assembly - Regina (29125835427) and (30194708148),
 *    and ... across Wascana Lake, Haydn Blackey, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:Saskatchewan_Legislative_Assembly_-_Regina_(29125835427).jpg
 *  - Saskatchewan Legislative Building (1581756917), (1582664914) (aerials),
 *    Daniel Paquet, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:Saskatchewan_Legislative_Building_(1582664914).jpg
 *  - Legislature building from across the pond (4974170936).jpg, waferboard, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Legislature_building_from_across_the_pond_(4974170936).jpg
 * OSM way/71153155, relation/17775647 and parts 1296767953-964 (ODbL). Facts:
 * Wikipedia "Saskatchewan Legislative Building". No look-only sources. No
 * commercial imagery.
 *
 * Doubts: all heights but the total are photo-scaled; the dome is described
 * in the brief as green copper, but every daylight photo shows it near
 * black, so it is charcoal; the north (lake) front is seen only from far
 * away.
 *
 * Joins and flicker pass: the drum's loggias and columns sit on its faces and
 * the round piers on its corners (they were swapped, the loggias buried); the
 * attic pediments are solid gables run into the dome; the lantern's cap is
 * closed under and meets its columns; in the detail model the oculi sit
 * between the ribs; the low model's end windows are on its real end walls;
 * window surrounds are flat frames 0.12 m out (`lean`, for the 1.5 MB cap).
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import {
  newKit, block, wins, pilasters, portico, colonnade, dome, domeProfile, writeLods, balustrade, ngonFaces,
  box, faceX, faceY, lathe, disc, flatShape, extrudeShape, archShape, arc, type Row, type XY, type Face,
} from './edmonton-alberta-legislature'

const LNG = -104.6151571, LAT = 50.4324732
const TOP = 17.6, PAR = 1.0 // parapet top 18.6 m (photo-scaled, see header)
const ROWS: Row[] = [
  { z0: 1.6, z1: 4.6, w: 1.5, arch: true },
  { z0: 6.4, z1: 10.0, w: 1.6 },
  { z0: 11.4, z1: 14.8, w: 1.5 },
]
const C: XY = [-0.1, 2.4] // the dome's axis (OSM ways 1296767953-964)

function build(D: boolean): Array<{ part: Part; material: MaterialSpec }> {
  const K = newKit(D)
  K.lean = true // flat window surrounds: solid ones put the detail model over 1.5 MB
  const opt = { top: TOP, base: 1.2, belt: 5.4, parapet: PAR }
  // the long east-west range, its end pavilions and end bays
  block(K, -80.8, -8.9, 80.6, 12.9, opt)
  block(K, -72.4, -10.0, -60.1, 15.8, { ...opt, top: TOP + 1.2 })
  block(K, 60.2, -10.6, 72.5, 15.8, { ...opt, top: TOP + 1.2 })
  if (D) { block(K, -82.5, -2.8, -80.6, 6.8, opt); block(K, 80.4, -2.8, 82.7, 6.8, opt) }
  // the north arm towards Wascana Lake, and the south arm with the entrance
  block(K, -11.7, 12.0, 11.3, 23.9, opt)
  block(K, -16.7, 23.9, 16.0, 38.9, opt)
  block(K, -8.3, 38.9, 7.9, 42.1, opt)
  block(K, -15.5, -13.2, 15.6, -8.0, opt)
  block(K, -21.3, -31.0, 20.8, -13.2, { ...opt, top: TOP + 1.2 })
  if (D) {
    block(K, -16.8, -35.2, 16.8, -31.0, { ...opt, top: TOP + 1.2 })
    block(K, -15.5, -41.4, 15.6, -35.2, { ...opt, top: TOP + 1.2 })
  } else block(K, -16.2, -41.4, 16.2, -31.0, { ...opt, top: TOP + 1.2 })

  // windows
  for (const [x0, x1] of [[-60.1, -16.1], [16.4, 60.2]]) { wins(K, faceY(12.9, 1), x0, x1, 11, ROWS); wins(K, faceY(-8.9, -1), x0, x1, 11, ROWS) }
  for (const [x0, x1, y0, y1] of [[-72.4, -60.1, -10.0, 15.8], [60.2, 72.5, -10.6, 15.8]]) { wins(K, faceY(y1, 1), x0, x1, 3, ROWS); wins(K, faceY(y0, -1), x0, x1, 3, ROWS) }
  for (const [x0, x1] of [[-80.8, -72.4], [72.5, 80.6]]) { wins(K, faceY(12.9, 1), x0, x1, 2, ROWS); wins(K, faceY(-8.9, -1), x0, x1, 2, ROWS) }
  // (the end bays are built only in the detail model; the low one's end
  // windows were drawn on their missing walls, 1.8-2.2 m out in the air)
  wins(K, faceX(D ? -82.5 : -80.8, -1), -2.8, 6.8, 2, ROWS); wins(K, faceX(D ? 82.7 : 80.6, 1), -2.8, 6.8, 2, ROWS)
  wins(K, faceX(-16.7, -1), 23.9, 38.9, 4, ROWS); wins(K, faceX(16.0, 1), 23.9, 38.9, 4, ROWS)
  wins(K, faceY(38.9, 1), -16.7, -8.3, 2, ROWS); wins(K, faceY(38.9, 1), 7.9, 16.0, 2, ROWS); wins(K, faceY(42.1, 1), -8.3, 7.9, 4, ROWS)
  wins(K, faceX(-21.3, -1), -31.0, -13.2, 5, ROWS); wins(K, faceX(20.8, 1), -31.0, -13.2, 5, ROWS)
  if (D) {
    for (const [x0, x1] of [[-60.1, -16.1], [16.4, 60.2]]) { pilasters(K, faceY(12.9, 1), x0, x1, 11, 5.4, TOP - 1.2, 0.6, 0.2); pilasters(K, faceY(-8.9, -1), x0, x1, 11, 5.4, TOP - 1.2, 0.6, 0.2) }
  }
  // the south entrance portico: columns over the rusticated base, a pediment
  portico(K, faceY(-41.4, -1), 0, 24.0, { n: 6, zBase: 5.4, colH: 11.0, r: 0.75, depth: 3.0, ent: 2.6, ped: 3.6, steps: 6, wall: false, pairs: false })
  wins(K, faceY(-41.4, -1), -9.5, 9.5, 5, [{ z0: 1.6, z1: 4.6, w: 1.8, arch: true }, { z0: 6.4, z1: 10.0, w: 1.6 }, { z0: 11.4, z1: 14.8, w: 1.5 }])
  // columns in antis on the end pavilions' long faces
  for (const [x0, x1, y0, y1] of [[-72.4, -60.1, -10.0, 15.8], [60.2, 72.5, -10.6, 15.8]]) {
    portico(K, faceY(y1, 1), (x0 + x1) / 2, 11.6, { n: 4, zBase: 5.4, colH: 11.0, r: 0.6, depth: 1.6, ent: 2.6, attic: 0.8, wall: false })
    portico(K, faceY(y0, -1), (x0 + x1) / 2, 11.6, { n: 4, zBase: 5.4, colH: 11.0, r: 0.6, depth: 1.6, ent: 2.6, attic: 0.8, wall: false })
  }

  // ---- the dome (photo-scaled from daryl_mitchell's dome photo to the
  // published 53 m): a square podium, an octagonal drum with columns in
  // antis and rounded corner piers, an attic with pedimented dormers, the
  // dark ribbed dome with oculi, a tall dark lantern
  const [cx, cy] = C
  box(K.stone, K.roof, cx - 12.0, cy - 12.0, cx + 12.0, cy + 12.0, TOP, 20.6, 0.3)
  const R = 10.4, Z0 = 20.6, Z1 = 31.6
  const oct = (r: number, z: number): V3[] => Array.from({ length: 8 }, (_, k) => { const a = ((k + 0.5) / 8) * 2 * Math.PI; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, z] as V3 })
  K.stone.loft([oct(R, Z0), oct(R, Z1)])
  // the drum faces: a dark loggia, three columns in antis, a cornice
  // (`oct` has its faces centred on k * 45 deg, so the face frames are turned
  // -22.5 deg; the loggias were on the corners, buried in the drum, and the
  // corner piers stood mid-face)
  for (const { f, len } of ngonFaces(cx, cy, R, 8, -Math.PI / 8)) {
    flatShape(K.win, f, [[-len * 0.36, Z0 + 1.6], [len * 0.36, Z0 + 1.6], [len * 0.36, Z1 - 1.6], [-len * 0.36, Z1 - 1.6]], 0.05)
    for (const t of [-0.22, 0, 0.22]) {
      const s = t * len, P = (d: number): XY => [f.o[0] + -f.n[1] * s + f.n[0] * d, f.o[1] + f.n[0] * s + f.n[1] * d]
      const [x, y] = P(0.7)
      lathe(K.trim, x, y, D ? [[0.55, Z0 + 1.0], [0.48, Z0 + 1.4], [0.42, Z1 - 1.6], [0.58, Z1 - 1.2]] : [[0.5, Z0 + 1.0], [0.45, Z1 - 1.2]], D ? 10 : 6)
    }
  }
  // rounded corner piers standing proud at each angle
  for (let k = 0; k < 8; k++) {
    const a = ((k + 0.5) / 8) * 2 * Math.PI, x = cx + Math.cos(a) * (R - 0.2), y = cy + Math.sin(a) * (R - 0.2)
    lathe(K.stone, x, y, [[0.95, Z0], [0.95, Z1]], D ? 12 : 6)
  }
  K.trim.loft([oct(R + 0.9, Z1 - 1.2), oct(R + 0.9, Z1)])
  K.trim.cap(oct(R + 0.9, Z1), true)
  // the attic with a small pediment over each face
  const A1 = Z1 + 3.4
  K.stone.loft([oct(R - 0.4, Z1), oct(R - 0.4, A1)])
  // (each pediment is a solid gable run back into the dome: it was a flat
  // triangle 0.15 m off the attic, standing in the air above it)
  for (const { f, len } of ngonFaces(cx, cy, R - 0.4, 8, -Math.PI / 8)) {
    extrudeShape(K.trim, f, [[-len * 0.22, Z1 + 0.2], [len * 0.22, Z1 + 0.2], [0, A1 + 1.4]], -0.6, 0.15)
    if (D) flatShape(K.win, f, archShape(0, 0.9, Z1 + 0.6, Z1 + 1.9, 8), 0.2)
  }
  // the dome: near-black copper, sixteen ribs, two rows of oculi
  const prof = domeProfile(9.0, A1, 11.0, 2.1, D ? 12 : 7, 1.1)
  dome(K.dome, K.dome, cx, cy, prof, D ? 32 : 16, D ? 16 : 8, D ? 0.22 : 0.3, 0.2)
  for (const [t, n] of [[0.25, 8], [0.55, 8]] as [number, number][]) {
    const i = Math.round(t * (prof.length - 1)), [r, z] = prof[i]
    for (let k = 0; k < n; k++) {
      // (between the ribs: in the detail model's sixteen ribs they sat on one)
      const a = ((k + (D ? 0.25 : 0.5)) / n) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a)
      const f: Face = { o: [cx + c * (r + 0.15), cy + s * (r + 0.15), 0], n: [c, s] }
      flatShape(K.trim, f, arc(0, z, 0.45, 0, 360, D ? 10 : 6).slice(0, -1), 0.05)
    }
  }
  // the lantern: dark, columned, a cap and finial ball
  const zr = prof[prof.length - 1][1]
  lathe(K.dome, cx, cy, [[2.4, zr - 0.2], [2.4, zr + 0.5], [1.6, zr + 0.6]], 16)
  disc(K.dome, cx, cy, 1.6, zr + 0.6, 16)
  lathe(K.dome, cx, cy, [[1.3, zr + 0.6], [1.3, zr + 3.6]], 12)
  // (the cap's underside is closed and the columns reach it: the cap and
  // finial stood 0.2 m over the columns on an open ring)
  colonnade(K.dome, cx, cy, 1.7, 8, zr + 0.6, zr + 3.8, 0.22, D)
  disc(K.dome, cx, cy, 1.9, zr + 3.6, 12, false)
  lathe(K.dome, cx, cy, [[1.9, zr + 3.6], [1.9, zr + 4.1], [1.2, zr + 4.5], [0.7, zr + 5.2], [0.35, 52.4], [0.5, 52.7], [0.01, 53.0]], 12)

  const wallLit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.6 + 0.4 * Math.min(1, p[2] / 40))
  return [
    { part: K.stone, material: { ...finish('tyndall-stone', 0xe6dcc6), floodlight: wallLit } },
    { part: K.trim, material: { ...finish('tyndall-trim', 0xf0e9d9), floodlight: wallLit } },
    { part: K.dome, material: { ...finish('dark-copper', 0x4f5759), floodlight: () => 0.6 } },
    { part: K.roof, material: { ...PALETTE.roof, color: 0x9ea3a3 } },
    { part: K.win, material: PALETTE.window },
  ]
}

if (import.meta.main) await writeLods('regina-saskatchewan-legislative', 'Saskatchewan Legislative Building', build, { bearing: 0, elevation: 0, height: 53, anchor: [LNG, LAT] }, 4500)
