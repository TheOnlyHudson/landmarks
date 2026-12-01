/**
 * Neo Química Arena (Arena Corinthians, "Itaquerão"; São Paulo; Coutinho,
 * Diegues, Cordeiro Arquitetos, opened 18 May 2014) — procedural,
 * CC0-1.0, no textures.  bun generators/sao-paulo-neo-quimica-arena.ts
 *
 * Map frame: x east, y north, z up, metres, bearing 0 (the pitch runs
 * north-south: the roof opening, inner way/327887612 of building
 * relation/4585475, is a 90.8 x 149.4 m rectangle squared to the grid).
 * Anchor -46.474243, -23.545318, the opening's centre.
 *
 * Identity, in order: the thick white roof slab over a rectangular
 * opening, arching up over the pitch's centreline, with trusses of posts
 * and lower chords under the opening's edges (jung3, lestenorte, metro); the tall west
 * building with its curved glass (LED) facade between white-tiled ends
 * (west, c1); the white east building (metro, estacao); the low,
 * single-tier end stands since the 2014 temporary seats were taken out
 * (breve, 2016 aerial); the plan tapering to the east (OSM).
 *
 * Plan, from OSM in this frame:
 *  - outline relation/4585475 outer way/218678632 (height 30): west face
 *    x -135 (an entrance block out to -150 at y -14..16), east face x 130;
 *    north edge y 110-114 over the western half, then sloping from y 95 at
 *    x 18 to y 81 at x 131; the south edge mirrors it (y -110..-113, then
 *    -93 at x 19 to -84 at x 130). Stepped at x 18 where the end stands
 *    stop.
 *  - roof part way/1554795631: x -122..123, the same taper (y 99..-98 on
 *    the west, 78..-81 on the east). The model carries the roof out to the
 *    two buildings' faces (x -135 and 130), as the photos show it flush.
 *  - opening: x -45.4..45.4, y -74.7..74.7.
 * Heights: ESTIMATED from the photos, scaled to OSM's 30 m: the roof
 * slab (4 m deep) centred 40 m up over the pitch's centreline, falling to
 * 28 m over the two buildings' faces (metro: the north end's edge arches
 * across the width); the trusses under the opening's edges 5 m deep; the west building's glass from 5 m to the roof, the tiers
 * (lower 1-12 m, boxes 12-16, upper 16-33 m west and 15-28 m east), the
 * end stands 1-18 m.
 *
 * Elevation 0: the map's terrain (Mapterhorn z12 only) reads 5-11 m round
 * the pitch and the west plaza and up to 20 m on the east hillside, with
 * the lowest ground under the footprint near the field; y = 0 is the field
 * and the west plaza (west, c1: the glass building stands on the plaza at
 * pitch level), and the east side sinks into the higher ground.
 *
 * terrain.ts check (z12): 5,800 of 27,600 m² of tops under the drawn
 * terrain, deepest 11.5 m, all on the east side: the 30 m terrain rises
 * about 15 m from the west plaza to the east hillside across the site and
 * buries the east stand's lower rows. Kept true to the photos (the field
 * is level from west to east).
 *
 * Evidence (all EVIDENCE):
 *  - OSM as above; leisure=stadium way/218678632 (Q1362236, capacity
 *    61,606, opened 2014-05-18).
 *  - Photos:
 *    - breve: Alexandre Breveglieri, "ARENA CORINTHIANS.jpg", CC BY 2.0:
 *      aerial from the south after 2014: roof, opening, end stands.
 *      https://commons.wikimedia.org/wiki/File:ARENA_CORINTHIANS.jpg
 *    - metro: Anderson Bueno Pereira, "Arena Corinthians Vista do
 *      Metrô.jpg", CC BY-SA 4.0: from the north: roof edge, the arched
 *      long edges, the east building.
 *      https://commons.wikimedia.org/wiki/File:Arena_Corinthians_Vista_do_Metr%C3%B4.jpg
 *    - estacao: Juan Benjamin Samaniêgo, "Arena Corinthians vista da
 *      Estação Corinthians–Itaquera.jpg", CC BY-SA 4.0: from the north-east.
 *      https://commons.wikimedia.org/wiki/File:Arena_Corinthians_vista_da_Esta%C3%A7%C3%A3o_Corinthians%E2%80%93Itaquera.jpg
 *    - west: Edson Lopes Jr / A2 FOTOGRAFIA, "Arena Corinthians West
 *      Building.jpg", CC BY 2.0: the glass facade and white-tiled end.
 *      https://commons.wikimedia.org/wiki/File:Arena_Corinthians_West_Building.jpg
 *    - c1: Jorge Morales Piderit, "Arena Corinthians 1.jpg", CC0: the west
 *      building's north-west corner at night, the roof edge.
 *      https://commons.wikimedia.org/wiki/File:Arena_Corinthians_1.jpg
 *    - lestenorte: Anderson Bueno Pereira, "Arena Corinthians - Setores
 *      Leste-Norte.jpg", CC BY-SA 4.0: inside: the roof edge truss, stands.
 *      https://commons.wikimedia.org/wiki/File:Arena_Corinthians_-_Setores_Leste-Norte.jpg
 *    - jung3: Mílton Jung, "Arena Corinthians" (Flickr 14474577522),
 *      CC BY 2.0: inside in 2014 (with the temporary end seats).
 *      https://www.flickr.com/photos/22155587@N02/14474577522
 *    - itaquera: ME/Portal da Copa/Juvenal Pereira, "Arena Itaquera.jpg",
 *      CC BY 3.0 BR: the stands under construction (the tiers' rake).
 *      https://commons.wikimedia.org/wiki/File:Arena_Itaquera.jpg
 *  - No lidar, NAIP or commercial imagery.
 *
 * Invented or simplified: the stands are straight rakes with square
 * corners; the LED glass wall is a flat window wall with a slight outward
 * lean; the roof's polycarbonate strip along the opening is a pale band on
 * the long sides; the north and south faces of the end stands are plain
 * walls; the west building's ends past the roof are plain
 * white-tiled boxes. Doubts:
 * every height but OSM's 30 m; the field's level against the plazas.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'
import { face, strip, rayHit } from './seoul-world-cup-stadium'
import { beam } from './sao-paulo-morumbis'

type XY = [number, number]

// The roof's outer plan in this frame (OSM way/1554795631, carried out to the buildings' faces).
const ROOF: XY[] = [[-135, 104], [-43, 106], [-13, 104], [130, 81], [130, -82], [-14, -97], [-44, -99], [-135, -98]]
const OPEN = { x: 45.4, y: 74.7 }
/** The roof's mid-slab height: highest over the pitch's centreline, falling to the two buildings (metro). */
const ZR = (x: number) => 28 + 12 * (1 - Math.min(1, (x / 135) ** 2))
const SLAB = 4

/** North edge of the outline (the back of the north stand) at x, from OSM. */
const northEdge = (x: number) => (x < 18 ? 112 : 95 - (14 * (x - 18)) / 112)
const southEdge = (x: number) => (x < 19 ? -111 : -93 + (9 * (x - 19)) / 111)

/** An axis-aligned box. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p) {
  face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  face(p, [[x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1]], [0, 1, 0])
  face(p, [[x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1]], [-1, 0, 0])
  face(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
  if (top) face(top, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
}

/** A rake: a sloping quad from a front line (z0) to a back line (z1), with its side walls and back wall to the ground. */
function rake(seat: Part, wall: Part, front: [XY, XY], back: [XY, XY], z0: number, z1: number, out: V3) {
  const [a, b] = front, [c, d] = back
  face(seat, [[a[0], a[1], z0], [b[0], b[1], z0], [d[0], d[1], z1], [c[0], c[1], z1]], [-out[0] * 0.4, -out[1] * 0.4, 1])
  face(wall, [[c[0], c[1], 0], [d[0], d[1], 0], [d[0], d[1], z1], [c[0], c[1], z1]], out)
}

export function build() {
  const white = new Part(), stone = new Part(), glass = new Part(), seats = new Part(), dark = new Part(), band = new Part()

  // --- Roof slab: top and underside sampled radially between the opening and the outer plan.
  // radial samples, plus every corner of the opening and of the outer plan so both stay sharp
  const rect: XY[] = [[-OPEN.x, -OPEN.y], [OPEN.x, -OPEN.y], [OPEN.x, OPEN.y], [-OPEN.x, OPEN.y]]
  const norm = (a: number) => (a + 2 * Math.PI) % (2 * Math.PI)
  const phis = [...Array.from({ length: 96 }, (_, k) => (k / 96) * 2 * Math.PI), ...[...rect, ...ROOF].map(([x, y]) => norm(Math.atan2(y, x)))]
    .sort((a, b) => a - b).filter((a, i, arr) => i === 0 || a - arr[i - 1] > 1e-3)
  const n = phis.length
  const rIn = phis.map((p) => rayHit(rect, p)), rOut = phis.map((p) => rayHit(ROOF, p))
  const ringAt = (f: number, dz: number) => phis.map((p, k) => {
    const r = rIn[k] + f * (rOut[k] - rIn[k]), x = Math.cos(p) * r, y = Math.sin(p) * r
    return [x, y, ZR(x) + dz] as V3
  })
  const F = [0, 0.12, 0.4, 0.7, 1]
  const tops = F.map((f) => ringAt(f, SLAB / 2)), bots = F.map((f) => ringAt(f, -SLAB / 2))
  for (let i = 0; i < F.length - 1; i++) {
    strip(i === 0 ? band : white, tops[i], tops[i + 1], () => [0, 0, 1], true)
    strip(white, bots[i], bots[i + 1], () => [0, 0, -1], true)
  }
  const OUTH = (q: V3): V3 => [q[0], q[1], 0]
  strip(white, bots[F.length - 1], tops[F.length - 1], OUTH, true, true) // outer fascia
  strip(white, bots[0], tops[0], (q) => [-q[0], -q[1], 0], true, true) // inner edge

  // --- Trusses under the opening's edges: lower chords 5 m under the slab, posts between (metro: the
  // north end's truss arching with the roof; lestenorte, jung3: the long sides).
  const chord = (a: XY, b: XY, m: number, side: V3) => {
    const pts = Array.from({ length: m + 1 }, (_, i) => { const x = a[0] + ((b[0] - a[0]) * i) / m, y = a[1] + ((b[1] - a[1]) * i) / m; return [x, y, ZR(x) - SLAB / 2 - 5] as V3 })
    beam(white, pts, 1.4, 1.6, [0, 0, 1])
    for (const q of pts) beam(white, [q, [q[0], q[1], ZR(q[0]) - SLAB / 2]], 0.8, 0.8, side)
  }
  for (const s of [-1, 1]) {
    chord([s * (OPEN.x + 1), -OPEN.y], [s * (OPEN.x + 1), OPEN.y], 6, [s, 0, 0])
    chord([-88, s * (OPEN.y + 1)], [80, s * (OPEN.y + 1)], 8, [0, s, 0])
  }

  // --- The west building: dark ground floor, the glass wall leaning out a little, white-tiled ends.
  const WX = -135, wy = 97
  const glassFoot = WX + 3
  face(dark, [[glassFoot, wy, 0], [glassFoot, -wy, 0], [glassFoot, -wy, 5], [glassFoot, wy, 5]], [-1, 0, 0])
  const gl = (y: number, z: number): V3 => [WX + 2.2 * (1 - z / 40) + 0.2, y, z]
  const gys = Array.from({ length: 9 }, (_, i) => -wy + (2 * wy * i) / 8)
  strip(glass, gys.map((y) => gl(y, 5)), gys.map((y) => [WX, y, ZR(WX) - SLAB / 2] as V3), () => [-1, 0, 0.05], false, true)
  // the white-tiled end walls and the building's inner face behind the stands
  for (const sy of [-1, 1]) {
    const y = sy * wy
    face(stone, [[WX, y, 0], [-88, y, 0], [-88, y, ZR(-88) - SLAB / 2], [WX, y, ZR(WX) - SLAB / 2]], [0, sy, 0])
  }
  // the ground-floor soffit over the recessed glazing
  face(stone, [[WX, -wy, 5], [glassFoot, -wy, 5], [glassFoot, wy, 5], [WX, wy, 5]], [0, 0, -1])
  // the west building's white-tiled ends, full height, running past the roof to the outline's ends (breve), and the west entrance block
  for (const sy of [-1, 1]) box(stone, WX, -88, sy > 0 ? wy : -111, sy > 0 ? 112 : -wy, 0, 29.5)
  // window bands on those ends (metro: the west building's north end)
  for (const sy of [-1, 1]) for (const [z0, z1] of [[8, 12], [17, 21]]) {
    const y = sy * (sy > 0 ? 112.05 : 111.05)
    face(dark, [[WX + 5, y, z0], [-93, y, z0], [-93, y, z1], [WX + 5, y, z1]], [0, sy, 0])
  }
  box(stone, -150, WX, -14, 16, 0, 7)

  // --- The east building: white panels with two window bands.
  const EX = 130, ey0 = -82, ey1 = 81
  face(white, [[EX, ey0, 0], [EX, ey1, 0], [EX, ey1, ZR(EX) - SLAB / 2], [EX, ey0, ZR(EX) - SLAB / 2]], [1, 0, 0])
  for (const [z0, z1] of [[9, 13], [19, 23]]) face(dark, [[EX + 0.05, ey0 + 6, z0], [EX + 0.05, ey1 - 6, z0], [EX + 0.05, ey1 - 6, z1], [EX + 0.05, ey0 + 6, z1]], [1, 0, 0])
  for (const y of [ey0, ey1]) face(white, [[80, y, 0], [EX, y, 0], [EX, y, ZR(EX) - SLAB / 2], [80, y, ZR(80) - SLAB / 2]], [0, Math.sign(y), 0])

  // --- Stands. West and east sides (two tiers with the box ring), end stands (one tier, out past the roof).
  const SY = 60
  for (const [sx, front, mid, back, zb] of [[-1, 42, 64, 88, 33], [1, 42, 62, 80, 28]] as const) {
    const X = (v: number) => sx * v
    const out: V3 = [sx, 0, 0]
    rake(seats, dark, [[X(front), -SY], [X(front), SY]], [[X(mid), -SY], [X(mid), SY]], 1, 12, out)
    face(dark, [[X(mid), -SY, 12], [X(mid), SY, 12], [X(mid), SY, 16], [X(mid), -SY, 16]], [-sx, 0, 0])
    rake(seats, stone, [[X(mid), -SY], [X(mid), SY]], [[X(back), -SY], [X(back), SY]], 16, zb, out)
    face(dark, [[X(front), -SY, 0], [X(front), SY, 0], [X(front), SY, 1], [X(front), -SY, 1]], [-sx, 0, 0])
    // the tiers' ends at the corners, where the end stands take over
    for (const sy of [-1, 1]) {
      const prof: Array<[number, number]> = [[front, 0], [front, 1], [mid, 12], [mid, 16], [back, zb], [back, 0]]
      face(stone, prof.map(([v, z]) => [X(v), sy * SY, z] as V3), [0, sy, 0])
    }
  }
  for (const sy of [-1, 1]) {
    const edge = sy > 0 ? northEdge : southEdge
    const xs = [-88, -44, 18, 80]
    for (let i = 0; i < xs.length - 1; i++) {
      const xa = xs[i], xb = xs[i + 1]
      const ya = edge(xa) - sy * 2, yb = edge(xb) - sy * 2
      rake(seats, stone, [[xa, sy * SY], [xb, sy * SY]], [[xa, ya], [xb, yb]], 1, 18, [0, sy, 0])
    }
    face(dark, [[-88, sy * SY, 0], [80, sy * SY, 0], [80, sy * SY, 1], [-88, sy * SY, 1]], [0, -sy, 0])
    // the stand's side walls against the buildings
    for (const [x, nx] of [[-88, -1], [80, 1]] as const) {
      const y1 = edge(x) - sy * 2
      face(stone, [[x, sy * SY, 0], [x, y1, 0], [x, y1, 18], [x, sy * SY, 1]], [nx, 0, 0])
    }
  }

  const lit = (_p: V3, nn: V3) => (nn[2] > 0.6 ? 0.1 : 0.5)
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: white, material: { ...finish('arena-white', 0xeeeeea), floodlight: lit } },
    { part: stone, material: finish('arena-tile', 0xd8d6d0) },
    { part: glass, material: { ...PALETTE.window, color: 0x8ea3b4 } },
    { part: seats, material: finish('arena-seat-grey', 0xa2a7ab) },
    { part: dark, material: windowVariant(2, 0x5a646c) },
    { part: band, material: { ...PALETTE.glass, color: 0xc4ced4 } },
  ]
  return parts
}

if (import.meta.main) {
  const parts = build()
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  if (triangles > 6500) throw new Error(`triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Neo Química Arena', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
    bearing: 0, elevation: 0, height: 42,
  })
  if (glb.length > 250_000) throw new Error(`size budget exceeded: ${glb.length}`)
  const out = new URL('../models/sao-paulo-neo-quimica-arena.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
