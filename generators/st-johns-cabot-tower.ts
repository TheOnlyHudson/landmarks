/**
 * Cabot Tower, Signal Hill, St. John's (W. H. Greene, 1898-1900; Gothic
 * Revival signal station) — original procedural geometry, CC0-1.0.
 * bun generators/st-johns-cabot-tower.ts
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground at
 * the anchor. Bearing 12: the walls (OSM relation/7531386's outer way
 * 311420834) run at 12/102. Anchor -52.6820931, 47.5701430: the area
 * centroid of the outline.
 *
 * Identity (photos below):
 *  1. A square three-storey block of rough grey-brown stone on a red
 *     sandstone base course, with a corbelled string course and a
 *     crenellated parapet.
 *  2. The taller octagonal turret at its south-east corner, crenellated,
 *     with slit windows.
 *  3. Windows in groups of three (two groups on the long faces, one on the
 *     ends) on each storey; the
 *     signal masts on the roof.
 *
 * Plan (OSM): the block x -1.1..8.4, y -6.7..1.6 (9.5 by 8.3 m), the turret
 * an octagon of radius 2.6 m centred (7.0, -9.0).
 *
 * Ground. Mapterhorn smooths the summit into a cone: under the 10 m
 * footprint it rises 6 m from west to east, where the photos show the tower
 * on a near-level knob of bare rock with only a metre or two of outcrop
 * round it. Built between the two: y = 0 is the lowest drawn ground (the
 * west corner), the summit rock is drawn as a rough rock plinth up to 3 m,
 * where the tower's own floor stands; on the east side the base sinks about
 * 3 m into the drawn cone, as uphill walls do.
 * The plinth stands in for the summit rock the coarse terrain misses
 * (photos: "Cabot Tower on Signal Hill in St. John's, Newfoundland" and the view from the Southside Hills). Elevation 0.
 *
 * Heights. No lidar; OSM has none; no published height found. Photo-scaled
 * with the block's 9.5 m width (OSM) as the ruler and the people on the
 * terrace as a check: base course 1.2, storeys to 10.0, parapet to 11.0;
 * turret parapet 14.0. Masts about 10 m above the roof (photo).
 *
 * Colour, from daylight photos pulled to the palette: rough stone
 * #8f8c80, red sandstone base #a97f6e, trim #c9c0b0, summit rock #9a908a.
 * Night: the tower is floodlit from below (Cabot Tower at night photo).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Cabot Tower 2.JPG, Robthepiper, CC BY-SA 3.0 (south-west)
 *    https://commons.wikimedia.org/wiki/File:Cabot_Tower_2.JPG
 *  - Cabot Tower, north face, Signal Hill, ... .jpg and ... South facing
 *    side.jpg, Shhewitt, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Cabot_Tower,_north_face,_Signal_Hill,_St._John%27s,_Newfoundland.jpg
 *  - Cabot Tower on Signal Hill in St. John's, Newfoundland.jpg, KristaKals, CC BY-SA 3.0
 *  - Cabot Tower, St. John's, NL.JPG, Mollyaspen, CC BY-SA 3.0
 *  - Cabot Tower (8297298944).jpg, Paul from Hacketts Cove, CC BY 2.0
 *  - Cabot Tower from Southside Hills.jpg, Nilfanion, CC BY-SA 3.0
 *  - Cabot Tower at night.jpg, Lukester878, CC BY-SA 3.0
 *  - Cabot Tower on Signal Hill ... 2019-08-08 (01)/(02).jpg, Ryan Hodnett, CC BY-SA 4.0
 * OSM relation/7531386 (ODbL). Facts: Wikipedia "Cabot Tower (St. John's)".
 * No look-only sources. No commercial imagery.
 *
 * Fix pass: the turret's roof deck meets its parapet, which now has an
 * inner face down to the deck (the deck hung 0.35 m inside the parapet
 * ring); the turret's mast stands on that deck, not in the air at
 * parapet height; the north terrace wall runs down to the ground; the
 * windows' hood moulds are solid drips 0.16 m deep, not plates 5 cm off
 * the wall.
 *
 * Doubts: heights photo-scaled; the rock plinth is a stand-in for the
 * summit the map's terrain smooths away; the "low attached wing" of the
 * brief is the low stone terrace wall and steps on the north side, drawn as
 * a low wall (the visitor building is a separate OSM way, not drawn).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { box, flatShape, extrudeShape, archShape, lathe, type Face } from './edmonton-alberta-legislature'

const LNG = -52.6820931, LAT = 47.570143, BEARING = 12
const X0 = -1.12, X1 = 8.42, Y0 = -6.75, Y1 = 1.6
const F = 3.0 // the tower's floor on the summit rock
const BASE = F + 1.2, TOP = F + 10.0, PAR = F + 11.0
const TC: [number, number] = [7.0, -9.0], TR = 2.6, TTOP = F + 13.0, TPAR = F + 14.0

function build() {
  const stone = new Part(), base = new Part(), trim = new Part(), win = new Part(), rock = new Part(), roof = new Part()
  // ---- the summit rock: a rough faceted plinth under the whole footprint
  const rr: [number, number][] = [[-2.2, -7.8], [3.6, -8.2], [5.6, -12.4], [8.6, -12.6], [10.4, -9.6], [9.6, -6.0], [9.6, 2.6], [4.0, 3.0], [-2.0, 2.8], [-2.4, -2.0]]
  const rcx = 4.0, rcy = -4.4
  const lo = rr.map(([x, y]) => [x, y, 0] as V3)
  const mid = rr.map(([x, y], i) => [rcx + (x - rcx) * 0.97, rcy + (y - rcy) * 0.97, F * (0.6 + 0.15 * ((i * 7) % 3) / 2)] as V3)
  const hi = rr.map(([x, y]) => [rcx + (x - rcx) * 0.94, rcy + (y - rcy) * 0.94, F] as V3)
  rock.loft([lo, mid, hi])
  // no cap: the tower stands on it

  // ---- the block
  box(base, null, X0 - 0.2, Y0 - 0.2, X1 + 0.2, Y1 + 0.2, F - 0.3, BASE, 0.15)
  box(stone, null, X0, Y0, X1, Y1, BASE, PAR - 1.0, 0.1)
  // the corbelled string course under the parapet: a projecting band on blocks
  box(trim, null, X0 - 0.35, Y0 - 0.35, X1 + 0.35, Y1 + 0.35, TOP - 0.6, TOP, 0.1)
  for (let k = 0; k < 4; k++) {
    const sides: [number, number, number, number, number][] = [[X0, X1, Y0, 0, -1], [X0, X1, Y1, 0, 1], [Y0, Y1, X0, 1, -1], [Y0, Y1, X1, 1, 1]]
    const [a, b, c, ax, sg] = sides[k]
    for (let t = a + 0.5; t < b - 0.3; t += 0.9) {
      const [x, y] = ax === 0 ? [t, c + sg * 0.2] : [c + sg * 0.2, t]
      box(trim, null, x - 0.2, y - 0.2, x + 0.2, y + 0.2, TOP - 1.0, TOP - 0.6, 0)
    }
  }
  // the parapet: a wall ring with crenels
  const merlons = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, t = 0.45) => {
    box(stone, null, x0, y0, x1, y0 + t, z0, z1 - 0.6, 0.05)
    box(stone, null, x0, y1 - t, x1, y1, z0, z1 - 0.6, 0.05)
    box(stone, null, x0, y0, x0 + t, y1, z0, z1 - 0.6, 0.05)
    box(stone, null, x1 - t, y0, x1, y1, z0, z1 - 0.6, 0.05)
    for (const [ax, a, b, c] of [[0, x0, x1, y0], [0, x0, x1, y1 - t], [1, y0, y1, x0], [1, y0, y1, x1 - t]] as [number, number, number, number][]) {
      const n = Math.max(2, Math.round((b - a) / 1.3))
      for (let k = 0; k <= n; k += 1) {
        if (k % 2) continue
        const s = a + ((b - a) * k) / n, w = 0.55
        const s0 = Math.max(a, s - w / 2), s1 = Math.min(b, s + w / 2)
        if (ax === 0) box(stone, null, s0, c, s1, c + t, z1 - 0.6, z1, 0.03)
        else box(stone, null, c, s0, c + t, s1, z1 - 0.6, z1, 0.03)
      }
    }
  }
  merlons(X0 - 0.3, X1 + 0.3, Y0 - 0.3, Y1 + 0.3, TOP, PAR + 0.6)
  // the roof deck, sunk inside the parapet
  roof.quad([X0, Y0, TOP - 0.1], [X1, Y0, TOP - 0.1], [X1, Y1, TOP - 0.1], [X0, Y1, TOP - 0.1])

  // windows: a group of three narrow lights per face on each storey, a door on the north
  const faces: Array<{ f: Face; len: number }> = [
    { f: { o: [(X0 + X1) / 2, Y0, 0], n: [0, -1] }, len: X1 - X0 }, { f: { o: [(X0 + X1) / 2, Y1, 0], n: [0, 1] }, len: X1 - X0 },
    { f: { o: [X0, (Y0 + Y1) / 2, 0], n: [-1, 0] }, len: Y1 - Y0 }, { f: { o: [X1, (Y0 + Y1) / 2, 0], n: [1, 0] }, len: Y1 - Y0 },
  ]
  faces.forEach(({ f }, i) => {
    for (const [z0, z1] of [[BASE + 0.7, BASE + 2.2], [F + 4.4, F + 6.0], [F + 7.2, F + 8.8]]) {
      // two groups on the long north and south faces, one on the ends (photos)
      for (const g of i < 2 ? [-2.3, 2.3] : [0]) {
        for (const s of [-0.75, 0, 0.75]) flatShape(win, f, [[g + s - 0.27, z0], [g + s + 0.27, z0], [g + s + 0.27, z1], [g + s - 0.27, z1]], 0.06)
        extrudeShape(trim, f, [[g - 1.25, z1 + 0.05], [g + 1.25, z1 + 0.05], [g + 1.25, z1 + 0.3], [g - 1.25, z1 + 0.3]], 0, 0.16) // hood mould, a solid drip
      }
    }
    if (i === 1) flatShape(win, f, archShape(0, 1.2, F, F + 1.9, 6), 0.07)
  })

  // ---- the turret: octagon, slit windows, corbelled ring and crenels
  const [cx, cy] = TC
  const oct = (r: number, z: number): V3[] => Array.from({ length: 8 }, (_, k) => { const a = ((k + 0.5) / 8) * 2 * Math.PI; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, z] as V3 })
  base.loft([oct(TR + 0.2, F - 0.3), oct(TR + 0.2, BASE)])
  stone.loft([oct(TR, BASE), oct(TR, TTOP - 0.6)])
  trim.loft([oct(TR + 0.35, TTOP - 0.6), oct(TR + 0.35, TTOP)])
  trim.cap(oct(TR + 0.35, TTOP - 0.6).reverse(), true)
  stone.loft([oct(TR + 0.35, TTOP), oct(TR + 0.35, TPAR - 0.6)])
  // the turret's roof deck inside its parapet, and the parapet's inner face down to it
  roof.cap(oct(TR - 0.1, TTOP - 0.2), true)
  stone.loft([oct(TR - 0.1, TPAR - 0.6), oct(TR - 0.1, TTOP - 0.2)])
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * 2 * Math.PI, ap = TR * Math.cos(Math.PI / 8)
    const f: Face = { o: [cx + Math.cos(a) * ap, cy + Math.sin(a) * ap, 0], n: [Math.cos(a), Math.sin(a)] }
    if (k % 2 === 0) for (const [z0, z1] of [[F + 2.4, F + 3.6], [F + 5.4, F + 6.8], [F + 8.4, F + 9.8]]) flatShape(win, f, [[-0.2, z0], [0.2, z0], [0.2, z1], [-0.2, z1]], 0.06)
    // merlons on alternate faces
    const ap2 = (TR + 0.35) * Math.cos(Math.PI / 8), c = Math.cos(a), s = Math.sin(a)
    if (k % 2 === 1) {
      const x = cx + c * (ap2 - 0.2), y = cy + s * (ap2 - 0.2)
      box(stone, null, x - 0.4, y - 0.4, x + 0.4, y + 0.4, TPAR - 0.7, TPAR, 0.03)
    }
  }
  // the turret's parapet top ring
  const o1 = oct(TR + 0.35, TPAR - 0.6), o2 = oct(TR - 0.1, TPAR - 0.6)
  for (let k = 0; k < 8; k++) { const j = (k + 1) % 8; stone.quad(o1[k], o1[j], o2[j], o2[k]) }

  // ---- the signal masts on the roof (photo: two on the block, one on the turret)
  for (let [x, y, h] of [[1.2, -1.0, 10.5], [3.4, -4.6, 8.5], [cx, cy, 6.0]] as [number, number, number][]) {
    // (standing on the roof decks; the turret's from its deck, not from parapet height)
    const z0 = x === cx ? TTOP - 0.2 : TOP - 0.1
    if (x === cx) h += TPAR - 0.6 - z0
    lathe(trim, x, y, [[0.16, z0], [0.08, z0 + h], [0.01, z0 + h + 0.2]], 6)
    box(trim, null, x - 1.1, y - 0.06, x + 1.1, y + 0.06, z0 + h * 0.7, z0 + h * 0.7 + 0.12, 0)
  }
  // the low terrace wall and steps on the north side (photos)
  box(rock, null, X0 - 1.0, Y1 + 1.6, X1 - 1.0, Y1 + 2.1, 0, F + 0.9, 0.05) // down to the ground

  const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : p[2] < F ? 0.3 : 0.85)
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: stone, material: { ...finish('rough-stone', 0x8f8c80), floodlight: lit } },
    { part: base, material: { ...finish('red-sandstone', 0xa97f6e), floodlight: lit } },
    { part: trim, material: { ...finish('stone-trim', 0xc9c0b0), floodlight: lit } },
    { part: win, material: { name: 'window', color: 0x64798a, roughness: 0.35 } },
    { part: rock, material: finish('summit-rock', 0x9a908a, 0.95) },
    { part: roof, material: finish('roof-deck', 0x8e9296) },
  ]
  return parts
}

const parts = build()
const tris = parts.reduce((t, p) => t + p.part.triangles, 0)
if (tris > 4500) throw new Error(`triangles ${tris}`)
const glb = writeGlb('Cabot Tower', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: BEARING, elevation: 0, height: TOP + 10.7, anchor: [LNG, LAT] })
await Bun.write(new URL('../models/st-johns-cabot-tower.glb', import.meta.url).pathname, glb)
console.log(`models/st-johns-cabot-tower.glb: ${tris} triangles, ${glb.length} bytes`)
