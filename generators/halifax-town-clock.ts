/**
 * Halifax Town Clock (Old Town Clock), Citadel Hill, Halifax (1803, built
 * at Prince Edward's order; Palladian) — original procedural geometry,
 * CC0-1.0.
 * bun generators/halifax-town-clock.ts
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground at
 * the anchor. Bearing 338.5: the clock house (OSM way/305642674) is a 15.2 by
 * 11.5 m rectangle whose long walls face 68.5 (towards the harbour, model
 * +x, down Carmichael Street) and 248.5 (up the Citadel's glacis, model -x).
 * Anchor -63.5776215, 44.6474561: the area centroid of way/305642674.
 *
 * Identity (photos below):
 *  1. The three-stage white tower: a round colonnaded stage of eight columns
 *     under a cornice and balustrade, an octagonal clock stage with a dark
 *     dial on four faces, an octagonal belfry with round-headed openings,
 *     and the green-grey copper bell-shaped dome with a gilt ball.
 *  2. The plain white clapboard clock house under a low hipped grey roof,
 *     with a central door and a row of sash windows on each long side.
 *
 * Heights. No lidar; OSM: the colonnade stage 5-9 m and the upper tower
 * 9-17 m (roof 3.16 m), both measured from the uphill ground. The site
 * falls about 1.6 m from the glacis (west) to the harbour side (east)
 * across the footprint (tools/terrain.ts grid), so y = 0 is the east wall's
 * foot and every OSM height is raised by 1.2 m. Photo-scaled from the
 * Carmichael Street and Citadel photos with the house's 15.2 m front (OSM)
 * as the ruler: eaves 5.0, a low hip to 5.9; colonnade 6.6-9.8; clock stage
 * 9.8-13.0 (dials 1.6 m across); belfry 13.0-15.4; dome 15.4-18.2; ball to
 * 18.8. Estimated: window counts (photos), the dials' size.
 *
 * Colour, from daylight photos pulled to the palette: white clapboard
 * #f2efe8, grey roof #8d9196, verdigris dome #93bcae, dark blue-black dials
 * #34405a, gilt ball and hands.
 * Night: the tower is floodlit white and the dials glow (Town Clock,
 * Halifax, NS, May 2012 night photo), so the dials are `neon-clock`.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Halifax Town Clock seen from Carmichael Street.jpg, Danieljmacdonald, CC BY-SA 3.0 (east)
 *    https://commons.wikimedia.org/wiki/File:Halifax_Town_Clock_seen_from_Carmichael_Street.jpg
 *  - Halifax Town Clock (3609859570).jpg and (3609161703).jpg, CP Hoffman, CC BY-SA 2.0 (west, upslope)
 *    https://commons.wikimedia.org/wiki/File:Halifax_Town_Clock_(3609859570).jpg
 *  - Halifax - NS - Uhrturm.jpg, Wladyslaw, CC BY-SA 3.0 (the tower close)
 *    https://commons.wikimedia.org/wiki/File:Halifax_-_NS_-_Uhrturm.jpg
 *  - Old Town Clock Haliax, NS, Canada.JPG, Novaclicker, CC BY-SA 3.0 (from above)
 *    https://commons.wikimedia.org/wiki/File:Old_Town_Clock_Haliax,_NS,_Canada.JPG
 *  - Halifax Citadel Clock and Metro Centre.JPG, Figure8, CC BY-SA 3.0 (north-west)
 *  - Halifax Town Clock 2022.jpg, Hunter Bloor, CC BY-SA 4.0 (south-west)
 *  - Town Clock, Halifax, NS, May 2012.jpg, Skumar84, CC BY-SA 3.0 (night)
 * OSM relation/13640380 and parts 305642673, 305642674, 971383247 (ODbL).
 * Facts: Wikipedia "Halifax Town Clock". No look-only sources. No
 * commercial imagery.
 *
 * Fix pass: the tower's drum stands on the house roof's flat top (it
 * began 0.6 m inside the roof and touched nothing); the dials' white
 * surrounds are rings round the dials, both 5 cm off the face, instead of
 * a disc behind a disc; the hands are small gilt bars on the dial.
 *
 * Doubts: heights are OSM's plus photo scaling; the house's end walls are
 * seen only obliquely; one level of detail only (the whole model fits the
 * low budget with every stage, column and opening drawn).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { box, lathe, disc, flatShape, extrudeShape, archShape, ngonFaces, colonnade, type Face } from './edmonton-alberta-legislature'

const LNG = -63.5776215, LAT = 44.6474561, BEARING = 338.5
const HX = 5.75, HY = 7.6 // the house's half-extents (x across, y along)
const EAVE = 5.0, RIDGE = 5.9
const TC: [number, number] = [0.1, 0.3] // the tower's axis (OSM way/305642673)

function build() {
  const wall = new Part(), roof = new Part(), win = new Part(), copper = new Part(), dial = new Part(), gold = new Part()
  // ---- the clock house
  // walls as a ring subdivided every ~1.9 m, so the map's ground check
  // samples the foot of every wall
  const sub: V3[] = []
  const corners: [number, number][] = [[-HX, -HY], [HX, -HY], [HX, HY], [-HX, HY]]
  corners.forEach((c, i) => {
    const d = corners[(i + 1) % 4], L = Math.hypot(d[0] - c[0], d[1] - c[1]), n = Math.ceil(L / 1.9)
    for (let k = 0; k < n; k++) sub.push([c[0] + ((d[0] - c[0]) * k) / n, c[1] + ((d[1] - c[1]) * k) / n, 0])
  })
  wall.loft([sub, sub.map(([x, y]) => [x, y, EAVE] as V3)])
  box(wall, null, -HX - 0.25, -HY - 0.25, HX + 0.25, HY + 0.25, EAVE - 0.35, EAVE, 0.1) // eave board
  const ring = (dx: number, dy: number, z: number): V3[] => [[-dx, -dy, z], [dx, -dy, z], [dx, dy, z], [-dx, dy, z]]
  roof.loft([ring(HX + 0.45, HY + 0.45, EAVE), ring(3.4, 5.2, RIDGE)])
  roof.cap(ring(3.4, 5.2, RIDGE), true)
  const sides: Array<{ f: Face; len: number }> = [
    { f: { o: [HX, 0, 0], n: [1, 0] }, len: 2 * HY }, { f: { o: [-HX, 0, 0], n: [-1, 0] }, len: 2 * HY },
    { f: { o: [0, HY, 0], n: [0, 1] }, len: 2 * HX }, { f: { o: [0, -HY, 0], n: [0, -1] }, len: 2 * HX },
  ]
  const ground = (f: Face) => (f.n[0] < 0 ? 1.6 : f.n[0] > 0 ? 0 : 0.8) // the glacis rises to the west
  for (const { f, len } of sides) {
    const g = ground(f), long = Math.abs(f.n[0]) > 0
    const n = long ? 7 : 3
    for (let k = 0; k < n; k++) {
      const s = -len / 2 + (len * (k + 0.5)) / n
      if (long && k === 3) {
        // the central door, with a fanlight
        flatShape(win, f, [[s - 0.6, g], [s + 0.6, g], [s + 0.6, g + 2.2], [s - 0.6, g + 2.2]], 0.06)
        continue
      }
      flatShape(win, f, [[s - 0.45, g + 1.0], [s + 0.45, g + 1.0], [s + 0.45, g + 2.6], [s - 0.45, g + 2.6]], 0.06)
      if (f.n[0] > 0) flatShape(win, f, [[s - 0.45, 0.35], [s + 0.45, 0.35], [s + 0.45, 0.9], [s - 0.45, 0.9]], 0.06) // basement lights
    }
  }

  // ---- the tower
  const [cx, cy] = TC
  // the colonnade stage: a round drum, eight columns, cornice and balustrade
  // (standing on the hip roof's flat top, which runs out past it)
  lathe(wall, cx, cy, [[3.2, RIDGE], [3.2, 6.9], [2.2, 6.9]], 16)
  lathe(win, cx, cy, [[2.2, 6.9], [2.2, 9.4]], 16)
  colonnade(wall, cx, cy, 2.85, 8, 6.9, 9.4, 0.2, true, false, Math.PI / 8)
  lathe(wall, cx, cy, [[3.25, 9.4], [3.25, 9.8], [2.6, 9.8]], 16)
  disc(wall, cx, cy, 3.25, 9.4, 16, false)
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * 2 * Math.PI, x = cx + Math.cos(a) * 3.0, y = cy + Math.sin(a) * 3.0
    box(wall, null, x - 0.12, y - 0.12, x + 0.12, y + 0.12, 9.8, 10.5, 0)
  }
  lathe(wall, cx, cy, [[3.15, 10.5], [3.15, 10.7], [2.9, 10.7]], 16)
  // the octagonal clock stage, dials on the four faces towards the house's sides
  const oct = (r: number, z: number): V3[] => Array.from({ length: 8 }, (_, k) => { const a = ((k + 0.5) / 8) * 2 * Math.PI; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, z] as V3 })
  wall.loft([oct(2.45, 9.8), oct(2.45, 13.0)])
  wall.loft([oct(2.75, 12.6), oct(2.75, 13.0)])
  wall.cap(oct(2.75, 13.0), true)
  ngonFaces(cx, cy, 2.45, 8, -Math.PI / 8).forEach(({ f }, k) => {
    if (k % 2 === 0) {
      const ring: [number, number][] = Array.from({ length: 16 }, (_, j) => { const t = (j / 16) * 2 * Math.PI; return [0.8 * Math.cos(t), 11.4 + 0.8 * Math.sin(t)] })
      // the dial and its white surround as a ring round it, side by side
      // 5 cm off the face (not one stacked on the other)
      flatShape(dial, f, ring, 0.05)
      const outer: [number, number][] = ring.map(([x, z]) => [x * 0.95 / 0.8, 11.4 + (z - 11.4) * 0.95 / 0.8])
      for (let j = 0; j < 16; j++) flatShape(wall, f, [ring[j], outer[j], outer[(j + 1) % 16], ring[(j + 1) % 16]], 0.05)
      // the hands, gilt bars standing on the dial
      extrudeShape(gold, f, [[-0.05, 11.4], [0.05, 11.4], [0.05, 12.05], [-0.05, 12.05]], 0.05, 0.17)
      extrudeShape(gold, f, [[-0.05, 11.35], [0.45, 11.35], [0.45, 11.45], [-0.05, 11.45]], 0.05, 0.17)
    } else flatShape(win, f, archShape(0, 0.7, 10.4, 12.0, 6), 0.06)
  })
  // the belfry: a smaller octagon with round-headed openings, then the dome
  wall.loft([oct(2.0, 13.0), oct(2.0, 15.4)])
  ngonFaces(cx, cy, 2.0, 8, -Math.PI / 8).forEach(({ f }) => flatShape(win, f, archShape(0, 0.8, 13.4, 14.65, 6), 0.06))
  wall.loft([oct(2.25, 15.1), oct(2.25, 15.5)])
  wall.cap(oct(2.25, 15.5), true)
  // the bell-shaped dome: swelling, then pulled in to a waist and the ball
  lathe(copper, cx, cy, [[1.95, 15.5], [2.0, 15.85], [1.85, 16.5], [1.4, 17.2], [0.8, 17.7], [0.3, 17.95], [0.16, 18.05]], 16)
  lathe(gold, cx, cy, [[0.18, 18.15], [0.32, 18.35], [0.32, 18.6], [0.18, 18.8], [0.01, 18.85]], 10)

  const lit = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.8)
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: wall, material: { ...finish('white-clapboard', 0xf2efe8), floodlight: lit } },
    { part: roof, material: finish('grey-roof', 0x8d9196) },
    { part: win, material: { name: 'window', color: 0x64798a, roughness: 0.35 } },
    { part: copper, material: { ...finish('verdigris', 0x93bcae), floodlight: lit } },
    { part: dial, material: finish('neon-clock', 0x34405a) },
    { part: gold, material: { ...finish('gilt', 0xd4a83e, 0.4), floodlight: () => 1 } },
  ]
  return parts
}

const parts = build()
const tris = parts.reduce((t, p) => t + p.part.triangles, 0)
if (tris > 4500) throw new Error(`triangles ${tris}`)
const glb = writeGlb('Halifax Town Clock', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: BEARING, elevation: 0, height: 18.85, anchor: [LNG, LAT] })
await Bun.write(new URL('../models/halifax-town-clock.glb', import.meta.url).pathname, glb)
console.log(`models/halifax-town-clock.glb: ${tris} triangles, ${glb.length} bytes`)
