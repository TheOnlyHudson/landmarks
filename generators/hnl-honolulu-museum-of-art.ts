/**
 * Honolulu Museum of Art (the Honolulu Academy of Arts), 900 South
 * Beretania Street, Honolulu (Bertram Goodhue Associates / Hardie
 * Phillip, 1927) — original procedural geometry, CC0-1.0, no textures.
 * bun generators/hnl-honolulu-museum-of-art.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, catalog bearing 21.5: the building's own
 * grid, model +y about NNE (mauka, towards Kinau Street), +x about ESE.
 * The front, on Beretania Street, faces -y. Anchor = the middle of the
 * plan: -157.848514, 21.30419.
 *
 * What makes it recognisable: a low, white-plastered courtyard complex of
 * one-storey ranges under broad, steep hipped roofs of weathered grey-brown
 * tile with deep eaves; on Beretania Street a long front range whose roof
 * sweeps down over an open lanai of square pale piers with the
 * name along the wall above them; inside, a string of courtyards.
 *
 * Evidence
 * - OSM: the multipolygon relation/14355002, outer way/62602962 and five
 *   courtyards, way/1078776873 to /1078776877, used as drawn (they fit the
 *   lidar within about 2 m).
 * - Lidar: USGS 3DEP USGS_LPC_HI_Oahu_2012_LAS_2015, 1 m grid, read in the
 *   model frame. The ground rises from about 2.2 m over ground_min on the
 *   front lawn to 3.4 m in the courtyards and 4.5-5.5 m along the north
 *   side. The drawn terrain puts its lowest point under the plan at the
 *   south-east corner, the front lawn 1.3 m above that and the north side
 *   4.5-5.8 m above; y = 0 is that lowest point. Roof ridges, where trees don't
 *   cover them, 12.5-14.5 m over the front lawn (the 13 m west range
 *   peaks at 12.5 m); the big
 *   monkeypod trees in front and in the courtyards hide much of the rest.
 * - Estimated from the photos against those heights: the floor 1.2 m over
 *   the front lawn, the eaves 5.8 m above the floor (1.5 m higher on the
 *   north ranges, which stand on the rising ground), overhanging 0.8 m; the
 *   roofs hipped at about 34 degrees, as the LFL16 photo shows them, which
 *   with those eaves meets the lidar ridges within about 1 m; the front
 *   range's eave lower, on a lintel 3.6 m over the lanai floor; the lanai
 *   3.8 m deep with eleven piers about 1.2 m square; the lower,
 *   flatter roofs over the passage and the north-west galleries.
 * - Colours from the photos: white plaster, grey-brown tile, dark
 *   windows and lattice vents.
 *
 * Photos (all evidence):
 *  - SOUTHEAST (FRONT) ELEVATION - Academy of Fine Arts ... HABS
 *    HI,2-HONLU,2-1.tif, Historic American Buildings Survey, public domain
 *    https://commons.wikimedia.org/wiki/File:SOUTHEAST_(FRONT)_ELEVATION_-_Academy_of_Fine_Arts,_900_South_Beretania_Street,_Honolulu,_Honolulu_County,_HI_HABS_HI,2-HONLU,2-1.tif
 *  - SOUTH END ELEVATION ... HABS HI,2-HONLU,2-3.tif, HABS, public domain
 *    https://commons.wikimedia.org/wiki/File:SOUTH_END_ELEVATION_-_Academy_of_Fine_Arts,_900_South_Beretania_Street,_Honolulu,_Honolulu_County,_HI_HABS_HI,2-HONLU,2-3.tif
 *  - COURTYARD, SHOWING TILE ROOFS ... HABS HI,2-HONLU,2-8.tif, HABS,
 *    public domain
 *    https://commons.wikimedia.org/wiki/File:COURTYARD,_SHOWING_TILE_ROOFS_-_Academy_of_Fine_Arts,_900_South_Beretania_Street,_Honolulu,_Honolulu_County,_HI_HABS_HI,2-HONLU,2-8.tif
 *  - Honolulu Academy of Arts.jpg, LFL16, CC BY-SA 2.0 (2007)
 *    https://commons.wikimedia.org/wiki/File:Honolulu_Academy_of_Arts.jpg
 *  - Honolulu Museum of Art - entrance veranda.JPG, Wmpearl, CC0 (2013)
 *    https://commons.wikimedia.org/wiki/File:Honolulu_Museum_of_Art_-_entrance_veranda.JPG
 *  No look-only sources. No commercial imagery.
 *
 * Elevation 0. The ground rises about 3 m from the front to the back, so
 * every wall runs down to y = 0 and the back walls stand in the slope.
 *
 * Low model: each range as a plastered block under its own hipped tile
 * roof with eaves, the courtyards left open, the front lanai with its
 * piers, the white lintel and floor, the windows on the outer walls.
 * Detail model adds: lattice vents in the lanai, the
 * name band over the lanai, the tiled lean-to arcades round the main
 * courtyard.
 *
 * Left out: the later Luce Pavilion and the art school across the street,
 * the trees, the courtyard fountains and paving.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'hnl-honolulu-museum-of-art'
const ANCHOR: [number, number] = [21.30419, -157.848514]
const BEARING = 21.5

// y = 0 is the lowest drawn ground under the plan (the south-east corner);
// the front lawn is 1.3 m above it
const LAWN = 1.3, FLOOR = LAWN + 1.2, EAVE = FLOOR + 5.8, NORTH = EAVE + 1.5, OV = 0.8
// the roof pitch, from the LFL16 photo (m6): about 34 degrees
const PITCH = Math.tan((34 * Math.PI) / 180)
// ranges: x0, x1, y0, y1, eave, cap on the roof's rise
type R = [number, number, number, number, number, number]
const RANGES: R[] = [
  [-26, 20.7, -46.8, -36.7, EAVE - 1.2, 9], // front range, its roof swept down over the lanai
  [-53.6, -26, -36.8, -28, EAVE, 9], // south-west
  [20.7, 48.6, -34.9, -27.8, EAVE, 9], // south-east
  [-24.6, -7.7, -36.7, -17.3, EAVE, 9], // between the south courts
  [9.4, 28.3, -36.7, -17.4, EAVE, 9],
  [35.6, 48.6, -34.7, -17.5, EAVE, 9],
  [-53.6, -39.1, -36.8, -17.3, EAVE, 9],
  [-53.6, 48.6, -19.0, -7.0, EAVE, 9], // the long cross range
  [48.6, 63.5, -18.9, -1.9, EAVE, 9], // east block
  [-66.7, -53.6, -7.4, 27.2, EAVE, 9], // west range
  [-53.6, -24.1, -7.4, 14.0, EAVE - 0.8, 4], // north-west galleries, lower
  [-12.5, -8.5, -7.0, 8.0, FLOOR + 3.6, 1.6], // passage between the courts
  [42.5, 49.2, -7.0, 16.0, EAVE, 9], // east strip
  [-36.4, -15.9, 8.0, 21.7, NORTH, 9], // the north ranges stand on the higher ground
  [-66.7, -36.4, 14.0, 27.4, NORTH, 9],
  [-15.9, 64.6, 8.0, 26.6, NORTH, 9], // north range
]
const LANAI = { x0: -26, x1: 20.7, y0: -46.8, y1: -43.0, piers: 11 }

type M = { wall: Part; roof: Part; glass: Part; stone: Part; shade: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = 'b') {
  if (!skip.includes('t')) face(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  if (!skip.includes('b')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  if (!skip.includes('s')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  if (!skip.includes('n')) face(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
  if (!skip.includes('w')) face(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
  if (!skip.includes('e')) face(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
}
/** A hipped roof over x0..x1, y0..y1 from z (eaves) rising at PITCH, rise capped. */
function hip(m: M, x0: number, x1: number, y0: number, y1: number, z: number, cap: number) {
  const w = Math.min(x1 - x0, y1 - y0), h = Math.min((w / 2) * PITCH, cap), t = h / ((w / 2) * PITCH) // fraction of the half-width the slopes climb
  const along = x1 - x0 >= y1 - y0, inset = (w / 2) * t
  const A: V3 = [x0, y0, z], B: V3 = [x1, y0, z], C: V3 = [x1, y1, z], D: V3 = [x0, y1, z]
  if (t >= 0.999) {
    const R0: V3 = along ? [x0 + w / 2, (y0 + y1) / 2, z + h] : [(x0 + x1) / 2, y0 + w / 2, z + h]
    const R1: V3 = along ? [x1 - w / 2, (y0 + y1) / 2, z + h] : [(x0 + x1) / 2, y1 - w / 2, z + h]
    if (along) {
      face(m.roof, [A, B, R1, R0], [0, -1, 1]); face(m.roof, [C, D, R0, R1], [0, 1, 1])
      face(m.roof, [D, A, R0], [-1, 0, 1]); face(m.roof, [B, C, R1], [1, 0, 1])
    } else {
      face(m.roof, [B, C, R1, R0], [1, 0, 1]); face(m.roof, [D, A, R0, R1], [-1, 0, 1])
      face(m.roof, [A, B, R0], [0, -1, 1]); face(m.roof, [C, D, R1], [0, 1, 1])
    }
  } else {
    // the rise is capped: slopes stop at a flat top
    const T: V3[] = [[x0 + inset, y0 + inset, z + h], [x1 - inset, y0 + inset, z + h], [x1 - inset, y1 - inset, z + h], [x0 + inset, y1 - inset, z + h]]
    face(m.roof, [A, B, T[1], T[0]], [0, -1, 1]); face(m.roof, [B, C, T[2], T[1]], [1, 0, 1])
    face(m.roof, [C, D, T[3], T[2]], [0, 1, 1]); face(m.roof, [D, A, T[0], T[3]], [-1, 0, 1])
    face(m.roof, T, [0, 0, 1])
  }
  // the eave soffit
  face(m.wall, [A, B, C, D], [0, 0, -1])
}

function build(det: boolean): M {
  const m: M = { wall: new Part(), roof: new Part(), glass: new Part(), stone: new Part(), shade: new Part() }
  for (const [x0, x1, y0, y1, z, cap] of RANGES) {
    const lanai = y0 === LANAI.y0
    box(m.wall, x0, x1, lanai ? LANAI.y1 : y0, y1, 0, z, lanai ? 'bts' : 'bt')
    // the back wall of the lanai, in the shade of the roof
    if (lanai) face(m.shade, [[x0, LANAI.y1, 0], [x1, LANAI.y1, 0], [x1, LANAI.y1, z], [x0, LANAI.y1, z]], [0, -1, 0])
    hip(m, x0 - OV, x1 + OV, y0 - OV, y1 + OV, z - 0.2, cap)
  }
  // ---- the front lanai: a floor on the lawn, piers, the roof swept over it
  {
    const { x0, x1, y0, y1, piers } = LANAI
    box(m.stone, x0, x1, y0, y1, 0, FLOOR, 'b')
    const step = (x1 - x0) / (piers - 1)
    for (let i = 0; i < piers; i++) {
      const x = x0 + 0.6 + i * (step - 1.2 / (piers - 1))
      box(m.wall, x - 0.6, x + 0.6, y0 + 0.1, y0 + 1.1, FLOOR, EAVE - 2.2, 'bt')
    }
    // the white lintel along the front that carries the eave, the name on it
    box(m.wall, x0, x1, y0 + 0.05, y0 + 1.1, EAVE - 2.2, EAVE - 1.4, 't')
    if (det) for (let x = -17; x < 9; x += 1.1) face(m.roof, [[x, y0, EAVE - 2.0], [x + 0.6, y0, EAVE - 2.0], [x + 0.6, y0, EAVE - 1.6], [x, y0, EAVE - 1.6]], [0, -1, 0])
    // the doors at the back of the lanai
    for (const x of [-12, -1.5]) face(m.glass, [[x, y1 - 0.04, FLOOR], [x + 2.4, y1 - 0.04, FLOOR], [x + 2.4, y1 - 0.04, FLOOR + 2.8], [x, y1 - 0.04, FLOOR + 2.8]], [0, -1, 0])
    if (det) {
      // lattice grilles in the back wall of the lanai
      for (const x of [-20, -6, 6, 15]) face(m.stone, [[x, y1 - 0.05, FLOOR + 1.6], [x + 1.4, y1 - 0.05, FLOOR + 1.6], [x + 1.4, y1 - 0.05, FLOOR + 3.0], [x, y1 - 0.05, FLOOR + 3.0]], [0, -1, 0])
      for (let x = x0 + 3; x < x1 - 2; x += 8) face(m.glass, [[x, y1 - 0.04, FLOOR + 1.4], [x + 1.2, y1 - 0.04, FLOOR + 1.4], [x + 1.2, y1 - 0.04, FLOOR + 2.4], [x, y1 - 0.04, FLOOR + 2.4]], [0, -1, 0])
    }
  }
  {
    // windows on the outer walls of the ranges, in both models so the museum shows at night (they start higher towards the back, where the ground rises)
    for (const [x0, x1, y0, y1, z] of RANGES) {
      if (z < EAVE - 1) continue
      const zb = (y: number) => FLOOR + 0.9 + Math.max(0, (y + 20) / 47) * 3.0
      for (let x = x0 + 3; x + 1.4 < x1 - 2; x += 6) {
        face(m.glass, [[x, y0 - 0.04, zb(y0)], [x + 1.4, y0 - 0.04, zb(y0)], [x + 1.4, y0 - 0.04, zb(y0) + 1.8], [x, y0 - 0.04, zb(y0) + 1.8]], [0, -1, 0])
        face(m.glass, [[x, y1 + 0.04, zb(y1)], [x + 1.4, y1 + 0.04, zb(y1)], [x + 1.4, y1 + 0.04, zb(y1) + 1.8], [x, y1 + 0.04, zb(y1) + 1.8]], [0, 1, 0])
      }
      for (let y = y0 + 3; y + 1.4 < y1 - 2; y += 6) {
        face(m.glass, [[x0 - 0.04, y, zb(y)], [x0 - 0.04, y + 1.4, zb(y)], [x0 - 0.04, y + 1.4, zb(y) + 1.8], [x0 - 0.04, y, zb(y) + 1.8]], [-1, 0, 0])
        face(m.glass, [[x1 + 0.04, y, zb(y)], [x1 + 0.04, y + 1.4, zb(y)], [x1 + 0.04, y + 1.4, zb(y) + 1.8], [x1 + 0.04, y, zb(y) + 1.8]], [1, 0, 0])
      }
    }
  }
  if (det) {
    // tiled lean-to arcades round the main courtyard, on square piers
    const C = { x0: -8.5, x1: 42.4, y0: -6.8, y1: 8.0 }, d = 2.6, zt = EAVE - 1.4, zl = FLOOR + 2.9
    face(m.roof, [[C.x0, C.y1, zt], [C.x1, C.y1, zt], [C.x1, C.y1 - d, zl], [C.x0, C.y1 - d, zl]], [0, -1, 1])
    face(m.wall, [[C.x0, C.y1, zt - 0.02], [C.x1, C.y1, zt - 0.02], [C.x1, C.y1 - d, zl - 0.02], [C.x0, C.y1 - d, zl - 0.02]], [0, 1, -1])
    face(m.roof, [[13.6, C.y0, zt], [C.x1, C.y0, zt], [C.x1, C.y0 + d, zl], [13.6, C.y0 + d, zl]], [0, 1, 1])
    face(m.wall, [[13.6, C.y0, zt - 0.02], [C.x1, C.y0, zt - 0.02], [C.x1, C.y0 + d, zl - 0.02], [13.6, C.y0 + d, zl - 0.02]], [0, -1, -1])
    for (let x = C.x0 + 3; x < C.x1 - 1; x += 3.6) {
      box(m.wall, x - 0.25, x + 0.25, C.y1 - d, C.y1 - d + 0.5, FLOOR, zl, 'bt')
      if (x > 14) box(m.wall, x - 0.25, x + 0.25, C.y0 + d - 0.5, C.y0 + d, FLOOR, zl, 'bt')
    }
  }
  return m
}

const MAXH = NORTH + 7
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.wall, material: finish('plaster-white', 0xf0ece2) },
    { part: m.roof, material: finish('tile-grey-brown', 0x7f7166) },
    { part: m.glass, material: PALETTE.window },
    { part: m.stone, material: finish('stone-floor', 0xcfc7b8) },
    { part: m.shade, material: finish('plaster-shade', 0x8f8a80) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Honolulu Museum of Art', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MAXH,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
