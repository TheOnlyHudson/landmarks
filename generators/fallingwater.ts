/**
 * Fallingwater (Edgar J. Kaufmann House), Frank Lloyd Wright, 1936–39,
 * Mill Run, Pennsylvania — procedural, CC0-1.0.
 *
 *   bun generators/fallingwater.ts
 *
 * Writes models/fallingwater.glb (low) and models/fallingwater.detail.glb.
 *
 * Scope: the main house (the cream concrete terraces cantilevered over Bear
 * Run, the sandstone chimney and walls, the glazing in red steel frames, the
 * concrete bolsters and the hanging stair to the stream), the guest house
 * up the hill and the stepped concrete canopy over the walk between them
 * (all three are in OSM). Not the stream, the falls, the rocks or the
 * driveway bridge.
 *
 * Frame: origin at the centroid of OSM way/354728127 (-79.4679394 E
 * 39.9062293 N), turned to bearing 313.2: the house's own grid. Model +x is
 * the HABS drawings' "east" (compass 43.2, the long axis), +y their "north"
 * (up the hill, towards the guest house); the classic view of the falls is
 * from model -y. y = 0 is the pool below the falls, 4.4 m under the stream
 * bed the house stands on (sheet 7).
 *
 * Evidence
 *  - HABS PA-1690 (Library of Congress, public domain; 2010 Peterson Prize
 *    measured drawings): sheets 4–6 (first, second, third floor plans) and 7
 *    (south elevation), 8 (west/north), 9 (east), 10 (sections), all at
 *    1/4" = 1'-0". Every plan dimension here is read off them at 0.0547 m a
 *    pixel of the LOC 1024 px sheets, and every level off the south
 *    elevation (second-level terrace 9'-4", third 17'-0", roof 25', main
 *    tower 32'-6" over the main level).
 *  - OSM (OSM API, 2026-11): way/354728127 (main house, 35 × 20.7 m, used to
 *    register the HABS plans), way/354728128 (guest house), way/354728129
 *    (the canopied walk).
 *  - USGS 3DEP lidar PA_WesternPA_1_2019: the house is under tree canopy;
 *    the point cloud gives no usable roof heights (checked, not used).
 *    USGS NAIP: plan and roof colours, checked against OSM.
 *  - Photos (Wikimedia Commons):
 *    1 "Fallingwater 2007.jpg", Carol M. Highsmith, public domain — the
 *      classic view from downstream;
 *    2 "Fallingwater front.jpg" and "Fallingwater rear.jpg", Ruhrfisch, CC
 *      BY-SA 3.0 — the terraces, red frames, the hanging stair; the north side;
 *    3 "Fallingwater from bridge.jpg", Ruhrfisch, CC BY-SA 3.0 — the east
 *      terraces, chimney and stair;
 *    4 "Fallingwater, Mill Run, PA.jpg", Joshua G Chang, CC BY-SA 4.0;
 *    5 "Fallingwater walkway cover.jpg", "Fallingwater from the guest
 *      house.jpg", "Fallingwater from the driveway.jpg", AaronBarlow, CC BY-SA
 *      4.0 — the stepped canopy and the guest house.
 *  - Colours from 1–3: concrete cream-ochre #e4d2ac, sandstone #8f8473–#a59885,
 *    Cherokee red steel #8c3324; pulled to palette lightness.
 * Measured (HABS): every plan outline and level of the main house.
 * Estimated: the guest house (from OSM's outline, one storey, heights from
 *   photo 5) and the canopy's steps (from OSM's outline and photo 5); the
 *   guest house's ground (Mapterhorn, 19 m above the stream).
 * Low model: the three main trays, the chimney and stone piers, the guest
 *   house; the canopied walk, the north-west terrace, the long third-level
 *   slab and the drive trellis are in the detail model only.
 * Look-only: none.
 * Doubts: Mapterhorn puts the hillside north of the house higher than the
 *   HABS north elevation shows; the guest house is drawn plain.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { box, fan, quadN, saveLods, wallPanel, type Mat, type XY } from './chichen-itza-el-castillo'

/** HABS sheet pixel (1024 px sheets) → model metres (registered to OSM). */
const S = 0.0547
const hx = (px: number) => (px - 397.7) * S
const hy = (py: number) => (356.7 - py) * S
/** An axis-aligned HABS rectangle as model [x0, x1, y0, y1]. */
const R = (px0: number, px1: number, py0: number, py1: number): [number, number, number, number] => [hx(px0), hx(px1), hy(py1), hy(py0)]

// levels, south elevation (sheet 7), over the pool below the falls: the
// stream bed under the house (the falls' lip) is DZ above it (sheet 7: the
// falls drop about 4.4 m), and the pool is the lowest ground under the model
const DZ = 4.4
const L1 = DZ + 4.6 // main (living room) floor
const B1: [number, number] = [DZ + 4.1, DZ + 5.6] // first-level terrace band
const B2: [number, number] = [DZ + 7.15, DZ + 8.4] // second-level terrace band
const L2 = DZ + 7.6
const B3: [number, number] = [DZ + 10.1, DZ + 11.3] // third-level terrace band
const L3 = DZ + 10.6
const ROOF = DZ + 12.8
const GUEST = 18.0 // the guest house's floor over the pool (Mapterhorn z15: 17.6–21 m under its outline)

function build(detail: boolean): Mat[] {
  const conc = new Part() // cream concrete trays and slabs
  const stone = new Part() // sandstone masses
  const win = new Part()
  const red = new Part() // the red steel frames and posts
  const deck = new Part() // flagstone terrace floors (seen from above)

  /** A terrace tray: a solid band from b0 to b1 round the edge, its floor at f. */
  const tray = (r: [number, number, number, number], band: [number, number], floor: number, open: string = '') => {
    const [x0, x1, y0, y1] = r
    const t = 0.35
    box(conc, x0, x1, y0, y1, band[0], floor, true)
    fan(deck, [[x0 + t, y0 + t, floor + 0.01], [x1 - t, y0 + t, floor + 0.01], [x1 - t, y1 - t, floor + 0.01], [x0 + t, y1 - t, floor + 0.01]], true)
    // the parapet on each side not listed in `open` (n, s, e, w)
    if (!open.includes('s')) box(conc, x0, x1, y0, y0 + t, floor, band[1])
    if (!open.includes('n')) box(conc, x0, x1, y1 - t, y1, floor, band[1])
    if (!open.includes('w')) box(conc, x0, x0 + t, y0, y1, floor, band[1])
    if (!open.includes('e')) box(conc, x1 - t, x1, y0, y1, floor, band[1])
  }

  /** A glazed room: glass walls with red frames, between z0 and z1. */
  const glass = (r: [number, number, number, number], z0: number, z1: number, sides = 'nsew') => {
    const [x0, x1, y0, y1] = r
    box(win, x0, x1, y0, y1, z0, z1)
    const pitch = detail ? 0.9 : 2.2
    const faces: [XY, XY, number, XY][] = [[[x0, y0], [x1, y0], 0, [0, -1]], [[x1, y1], [x0, y1], 0, [0, 1]], [[x0, y1], [x0, y0], 0, [-1, 0]], [[x1, y0], [x1, y1], 0, [1, 0]]]
    const keys = 'snwe'
    faces.forEach(([a, b, , n], fi) => {
      if (!sides.includes(keys[fi])) return
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const m = Math.max(1, Math.round(L / pitch))
      for (let k = 0; k <= m; k++) {
        const t = k / m
        const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t
        wallPanel(red, x, y, n, 0.14, z0, z1, 0.03)
      }
      // sill, transom and head
      const cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2
      const bars = detail ? [z0, z0 + (z1 - z0) * 0.36, z0 + (z1 - z0) * 0.72, z1 - 0.14] : [z0, z0 + (z1 - z0) * 0.62, z1 - 0.14]
      for (const z of bars) wallPanel(red, cx, cy, n, L, z, z + 0.14, 0.035)
    })
  }

  // ---- stone: the main chimney, the west chimney, the kitchen and north walls, the east walls
  box(stone, ...R(300, 333, 322, 398), DZ - 1.2, DZ + 15.0) // main chimney (S1), elevation x 292–320
  box(stone, ...R(240, 266, 292, 332), DZ + 1.5, DZ + 13.75) // west (kitchen) chimney
  box(stone, ...R(175, 300, 205, 262), DZ + 1.5, B2[0]) // kitchen and servants' room: stone to the north,
  box(stone, ...R(180, 298, 262, 330), DZ + 1.5, L1) // glass to the south over a stone base
  glass(R(185, 298, 262, 326), L1, B2[0] - 0.4, 'sw')
  box(stone, ...R(388, 402, 255, 330), 0, B2[0]) // entry walls
  box(stone, ...R(512, 526, 255, 330), 0, B2[0])
  box(stone, ...R(565, 585, 330, 425), DZ - 1.2, DZ + 9.9) // east stone piers under the east terrace (elevation x 515–690)
  box(stone, ...R(655, 675, 345, 425), DZ - 1.2, DZ + 9.9)
  box(stone, ...R(415, 470, 230, 300), 0, ROOF - 0.4) // the stair tower to the third floor

  // ---- the first level: living room terraces over the stream, on bolsters
  tray(R(235, 600, 330, 545), B1, L1)
  for (const px of [367, 410, 452]) {
    const [x0, x1, y0, y1] = R(px - 6, px + 6, 380, 520)
    box(conc, x0, x1, y0, y1, DZ - 1.2, B1[0]) // standing on the rock ledge at the falls' lip
    // the bolster's rounded head: a wider cap under the slab
    box(conc, x0 - 0.25, x1 + 0.25, y0, y1, B1[0] - 0.6, B1[0])
  }
  glass(R(330, 590, 340, 450), L1, B2[0], 'sew')
  box(conc, ...R(300, 600, 255, 340), B2[0] - 0.4, B2[0]) // ceiling slab over the entry and loggia
  glass(R(410, 505, 262, 330), L1, B2[0] - 0.4, 'n')
  // the hanging stair from the living room down to the stream
  {
    const [x0, x1] = [hx(470), hx(520)]
    const yTop = hy(500), yBot = hy(585)
    const n = detail ? 14 : 6
    for (let k = 0; k < n; k++) {
      const ya = yTop - ((yTop - yBot) * k) / n, yb = yTop - ((yTop - yBot) * (k + 1)) / n
      const za = L1 - ((L1 - DZ - 0.9) * k) / n, zb = L1 - ((L1 - DZ - 0.9) * (k + 1)) / n
      quadN(conc, [x0, ya, za], [x1, ya, za], [x1, yb, za], [x0, yb, za], [0, 0, 1])
      quadN(conc, [x0, yb, za], [x1, yb, za], [x1, yb, zb], [x0, yb, zb], [0, -1, 0])
    }
    for (const x of [x0 - 0.12, x1]) box(red, x, x + 0.12, yBot, yTop, DZ + 0.9, DZ + 1.2)
    for (const x of [x0 - 0.12, x1]) box(red, x, x + 0.12, yBot + 0.1, yBot + 0.22, DZ + 0.9, L1)
  }

  // ---- the second level: the master terrace cantilevered south, the east terrace,
  // the bedrooms, the north-west terrace over the kitchen
  tray(R(318, 465, 395, 578), B2, L2, 'n')
  tray(R(535, 705, 345, 415), B2, L2, 'n')
  if (detail) tray(R(75, 245, 200, 300), [B2[0], B2[0] + 0.95], L2) // the north-west terrace over the kitchen (detail only: it clutters the low silhouette)
  glass(R(285, 535, 290, 398), L2, B3[0], 'sew')
  box(conc, ...R(245, 300, 205, 330), B2[0], L2) // floor over the kitchen
  glass(R(245, 300, 215, 300), L2, B3[0] - 0.4, 'nw')
  box(stone, ...R(270, 300, 290, 398), L2, B3[0])
  // the long third-level slab over the second floor (sheet 6), a thin canopy
  if (detail) box(conc, ...R(265, 735, 370, 425), DZ + 9.7, DZ + 10.1, true)
  // the concrete trellis over the drive north of the house (sheets 4–5), detail only
  if (detail) {
    const [, , y0, y1] = R(470, 690, 175, 330)
    for (let px = 478; px <= 688; px += 20) {
      const x = hx(px)
      box(conc, x - 0.13, x + 0.13, y0, y1, DZ + 7.25, DZ + 7.75, true)
    }
    box(conc, hx(470), hx(690), y1 - 0.3, y1, DZ + 7.75, DZ + 8.0, true)
    box(conc, hx(470), hx(690), y0, y0 + 0.3, DZ + 7.75, DZ + 8.0, true)
  }

  // ---- the third level: the gallery terrace and the study, the roof
  tray(R(325, 530, 285, 385), B3, L3, 'n')
  glass(R(235, 490, 225, 300), L3, ROOF - 0.4, 'sewn')
  box(conc, ...R(225, 500, 215, 310), ROOF - 0.4, ROOF, true) // roof slab with its overhang
  box(conc, ...R(232, 492, 222, 304), ROOF, ROOF + 0.15)

  // ---- the guest house (OSM way/354728128): stone walls, glass, a cream roof tray
  if (!process.env.MAINONLY) {
    const g = GUEST
    box(stone, -3.5, 18, 27.6, 35, g - 4, g + 3.0)
    box(stone, -11, -1.7, 30.4, 43.2, g - 4, g + 3.0)
    glass([-2.5, 17, 27.2, 29], g, g + 2.6, 's')
    glass([-10.5, -2.2, 29.9, 31], g, g + 2.6, 's')
    box(conc, -4.5, 19.0, 26.6, 36.0, g + 3.0, g + 3.6, true)
    box(conc, -12, -0.7, 29.4, 44.2, g + 3.0, g + 3.6, true)
    // the terrace in front (the guest house's south terrace and pool wall)
    box(conc, 2, 16, 24.2, 27.6, g - 0.9, g + 0.1, true)
    box(conc, 2, 16, 24.2, 24.55, g + 0.1, g + 0.9)
  }

  // ---- the stepped canopy over the walk (OSM way/354728129), on red posts;
  // detail only: in the low model it muddles the house's silhouette
  if (!process.env.MAINONLY && detail) {
    const A: XY[] = [[-3.5, 30.4], [-6.2, 28.3], [-7.9, 25.9], [-8.4, 23.3], [-7.8, 19.8], [-6.6, 17.1], [-4.4, 14.8], [-1.7, 13.7], [0.0, 13.7]]
    const B: XY[] = [[-3.5, 27.7], [-5.3, 26.0], [-6.1, 24.2], [-6.0, 21.3], [-4.7, 18.7], [-2.6, 16.9], [-0.3, 16.3], [3.7, 16.2], [5.5, 15.7], [6.3, 14.6], [6.6, 12.8], [6.2, 11.4], [4.3, 10.1]]
    // pair the two sides by arc length into a strip of n sections
    const rs = (p: XY[], n: number): XY[] => {
      const d = [0]
      for (let i = 1; i < p.length; i++) d.push(d[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]))
      return Array.from({ length: n }, (_, k) => {
        const s = (d[d.length - 1] * k) / (n - 1)
        let i = 0
        while (i < d.length - 2 && d[i + 1] < s) i++
        const t = (s - d[i]) / (d[i + 1] - d[i] || 1)
        return [p[i][0] + (p[i + 1][0] - p[i][0]) * t, p[i][1] + (p[i + 1][1] - p[i][1]) * t] as XY
      })
    }
    const n = detail ? 25 : 13
    const a = rs(A, n), b = rs(B, n)
    const z0 = GUEST + 2.6, z1 = DZ + 10.4 // guest end, house end
    const steps = 6
    for (let k = 0; k < n - 1; k++) {
      const st = Math.floor((k / (n - 1)) * steps)
      const z = z0 + ((z1 - z0) * st) / (steps - 1)
      const p = [a[k], a[k + 1], b[k + 1], b[k]]
      const top = p.map(([x, y]) => [x, y, z + 0.3] as V3), bot = p.map(([x, y]) => [x, y, z] as V3)
      quadN(conc, top[0], top[1], top[2], top[3], [0, 0, 1])
      quadN(conc, bot[0], bot[3], bot[2], bot[1], [0, 0, -1])
      for (let e = 0; e < 4; e += 2) {
        const i = e, j = e + 1
        const mx = (p[i][0] + p[j][0]) / 2 - (p[0][0] + p[2][0]) / 2, my = (p[i][1] + p[j][1]) / 2 - (p[0][1] + p[2][1]) / 2
        quadN(conc, bot[i], bot[j], top[j], top[i], [mx, my, 0])
      }
      // risers between steps
      const stn = Math.floor(((k + 1) / (n - 1)) * steps)
      if (stn !== st && k < n - 2) {
        const zn = z0 + ((z1 - z0) * stn) / (steps - 1)
        const lo = Math.min(z, zn), hi = Math.max(z, zn) + 0.3
        quadN(conc, [a[k + 1][0], a[k + 1][1], lo], [b[k + 1][0], b[k + 1][1], lo], [b[k + 1][0], b[k + 1][1], hi], [a[k + 1][0], a[k + 1][1], hi], [a[k + 1][0] - a[k][0], a[k + 1][1] - a[k][1], 0])
      }
      // a red post every few sections, on the inner side
      if (k % (detail ? 3 : 4) === 1) {
        const [px, py] = b[k]
        box(red, px - 0.07, px + 0.07, py - 0.07, py + 0.07, Math.max(0, z - 3.0), z)
      }
    }
  }

  return [
    { part: conc, material: { ...finish('fallingwater-concrete', 0xe8d8b6), floodlight: (_p: V3, n: V3) => (n[2] > 0.8 ? 0.1 : 0.7) } },
    { part: stone, material: finish('fallingwater-sandstone', 0xa8977c) },
    { part: win, material: PALETTE.window },
    { part: red, material: finish('fallingwater-red', 0xa04a3a) },
    { part: deck, material: finish('fallingwater-flagstone', 0xa8a294) },
  ]
}

if (import.meta.main) {
  const extras = { bearing: 313.2, osm: 'way/354728127' }
  await saveLods('fallingwater', 'Fallingwater', build(false), build(true), extras, 5000)
}
