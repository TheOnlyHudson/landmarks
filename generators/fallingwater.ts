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
 *   guest house's floor (Mapterhorn; see "Ground on the map").
 * Low model: the three main trays, the chimney and stone piers, the guest
 *   house; the canopied walk, the north-west terrace, the long third-level
 *   slab and the drive trellis are in the detail model only.
 * Look-only: none.
 * Doubts: Mapterhorn puts the hillside north of the house higher than the
 *   HABS north elevation shows; the guest house is drawn plain.
 *
 * Fixes (2026-12, "disconnected poles, flickering glass"):
 *  - Floating: the guest house hung 14 m over the model's base (its stone
 *    now runs down to y = 0, buried by the hillside on the map); the chimney,
 *    the bolsters, the east piers and the kitchen masses stopped 3–6 m over
 *    the base (now to y = 0: the rock ledges are the map's); the walk's
 *    canopy fell apart into five floating steps once joined only by one-sided
 *    curtains (solid risers now) and its posts reach the hillside (`hill`);
 *    the hanging stair's flat treads, its stray bar at stream level and its
 *    hangers ending in mid-air are now solid treads on sloping stringers
 *    hung from the tray's edge; the bedroom glass stood 0.45 m over the
 *    living room's ceiling and the study had no floor (both now sit on
 *    slabs); the drive trellis floated 0.1 m over its walls and ran through
 *    the bedroom wing (now on the slab, from the wing's north wall).
 *  - Flicker: every glass box had red frames drawn 3 cm in front of it and
 *    a slate top in the plane of the slabs; the glass is now set 0.3 m back
 *    under the slab edges with solid red bars standing 0.15 m off it, a
 *    concrete ceiling, and stone (not glass) on its unglazed sides. The
 *    terrace floors were flagstone 1 cm over a concrete top (that top is
 *    gone). Chimney, piers, entry walls, stair tower and slabs that shared
 *    faces with each other or with glass were moved apart (a few HABS px) or
 *    had their hidden heads sunk into the slab over them.
 *
 * Ground on the map (2026-12): Mapterhorn has z15 here and the site really
 *   is a ravine (the hill climbs 20 m from the stream to the guest house),
 *   so the z12 rule that lifts a whole model on a plinth (Havana Capitolio,
 *   Borobudur, Isfahan: a level site under a coarse DEM's bowl or hump) does
 *   not apply: elevation stays 0 and the main house keeps its HABS levels.
 *   Two parts sat under the drawn ground (`terrain.ts check` failed: 88.2
 *   m² of tops buried, 1.7 m at worst; 52.6 m² before the fixes above):
 *   - the hanging stair's foot: the real stair reaches the stream (DZ + 0.9)
 *     but the map's ground there is about 7 m, 2 m over the stream bed. The
 *     stair now stops at the lowest tread that clears the drawn ground by
 *     CLEAR = 0.3 m (`groundOf`): 7 of 14 treads in detail, 2 of 6 in low,
 *     the foot at 7.15 m, its hangers at the tray's edge as before.
 *   - the guest house: its floor (and the foot of its glass in the stone
 *     recess) was 18.0 m, an estimate from the same DEM, 0.4–1.5 m under
 *     the drawn hillside along its glass fronts. GUEST is now the highest
 *     drawn ground along both glass fronts plus CLEAR (19.7 m); its walls,
 *     roof, terrace and the walk's top step follow it; stone below.
 *   `groundOf` samples two patches of the z15 grid (stair, guest house).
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

/** The map's drawn ground in the model frame: Mapterhorn z15 samples from
 * `bun tools/terrain.ts grid -79.4679394 39.9062293 46 2 --bearing 313.2`
 * (2 m cells, metres over 390.29 m; its rows are -y), less the 4.3 m between
 * that datum and the model's y = 0 as `terrain.ts check` places it (4.3–4.6
 * m by its BURIED readings; the lower figure keeps the ground high). Two
 * patches only: under the hanging stair and under the guest house. */
const GROUND: { x0: number; gy0: number; rows: number[][] }[] = [
  { x0: 2, gy0: 6, rows: [[11.3, 11.4, 11.5, 11.4], [10.9, 11.1, 11.1, 11.1], [10.7, 10.9, 11.0, 10.9], [10.6, 11.1, 11.3, 11.5], [10.3, 11.3, 11.9, 12.3]] },
  {
    x0: -14,
    gy0: -32,
    rows: [
      [24.0, 24.0, 23.9, 23.9, 23.8, 23.6, 23.6, 23.8, 23.8, 24.0, 24.0, 24.0, 24.0, 24.0, 23.9, 23.7, 23.6, 23.5],
      [23.9, 23.7, 23.5, 23.4, 23.2, 23.2, 23.1, 23.2, 23.3, 23.6, 23.7, 23.7, 23.7, 23.6, 23.6, 23.5, 23.5, 23.5],
      [23.4, 23.2, 22.9, 22.8, 22.7, 22.6, 22.6, 22.6, 22.9, 23.2, 23.4, 23.4, 23.4, 23.4, 23.4, 23.4, 23.4, 23.3],
      [22.9, 22.7, 22.5, 22.4, 22.2, 22.2, 22.2, 22.3, 22.4, 22.7, 23.0, 23.1, 23.1, 23.1, 23.1, 23.1, 23.1, 23.1],
    ],
  },
]
const DATUM = 4.3
/** The drawn ground at model (x, y), bilinear in the patch that holds it. */
function groundOf(x: number, y: number): number {
  const gy = -y
  for (const { x0, gy0, rows } of GROUND) {
    const i = (gy - gy0) / 2, j = (x - x0) / 2
    if (i < 0 || j < 0 || i > rows.length - 1 || j > rows[0].length - 1) continue
    const i0 = Math.min(Math.floor(i), rows.length - 2), j0 = Math.min(Math.floor(j), rows[0].length - 2), fi = i - i0, fj = j - j0
    const v = rows[i0][j0] * (1 - fi) * (1 - fj) + rows[i0][j0 + 1] * (1 - fi) * fj + rows[i0 + 1][j0] * fi * (1 - fj) + rows[i0 + 1][j0 + 1] * fi * fj
    return v - DATUM
  }
  throw new Error(`no ground sample at ${x.toFixed(1)}, ${y.toFixed(1)}`)
}
/** The highest drawn ground over a rectangle (0.5 m samples). */
function groundMax(x0: number, x1: number, y0: number, y1: number): number {
  const nx = Math.max(1, Math.ceil((x1 - x0) / 0.5)), ny = Math.max(1, Math.ceil((y1 - y0) / 0.5))
  let m = -Infinity
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) m = Math.max(m, groundOf(x0 + ((x1 - x0) * i) / nx, y0 + ((y1 - y0) * j) / ny))
  return m
}
/** How far a floor or tread clears the drawn ground. */
const CLEAR = 0.3
// the guest house's floor: Mapterhorn z15 puts 17.6–21 m under its outline,
// and the floor (and the foot of its glass) stands just over the drawn
// ground along both glass fronts, so no floor is under the map's hillside
const GUEST = Math.max(groundMax(-2.5, 17, 27.6, 29.0), groundMax(-10.5, -3.5, 30.4, 31.0)) + CLEAR

/** An axis-aligned box with its top and bottom caps optional (the shared
 * `box` always caps its top, which stacks on whatever covers it). */
function cbox(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top = true, bottom = false) {
  const c: V3[] = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]
  const u = c.map(([x, y]) => [x, y, z1] as V3)
  quadN(p, c[0], c[1], u[1], u[0], [0, -1, 0])
  quadN(p, c[1], c[2], u[2], u[1], [1, 0, 0])
  quadN(p, c[2], c[3], u[3], u[2], [0, 1, 0])
  quadN(p, c[3], c[0], u[0], u[3], [-1, 0, 0])
  if (top) quadN(p, u[0], u[1], u[2], u[3], [0, 0, 1])
  if (bottom) quadN(p, c[0], c[1], c[2], c[3], [0, 0, -1])
}

/** The hillside up to the guest house, over the pool, from the Mapterhorn
 * grid `bun tools/terrain.ts check` prints (model y → ground z): only to
 * stand the walk's posts on. */
function hill(y: number): number {
  const pts: XY[] = [[6.4, 9.4], [15.8, 15.9], [25.3, 17.8], [34.7, 19.7], [44.2, 22.1]]
  if (y <= pts[0][0]) return pts[0][1]
  for (let i = 1; i < pts.length; i++) if (y <= pts[i][0]) return pts[i - 1][1] + ((pts[i][1] - pts[i - 1][1]) * (y - pts[i - 1][0])) / (pts[i][0] - pts[i - 1][0])
  return pts[pts.length - 1][1]
}

function build(detail: boolean): Mat[] {
  const conc = new Part() // cream concrete trays and slabs
  const stone = new Part() // sandstone masses
  const win = new Part()
  const red = new Part() // the red steel frames and posts
  const deck = new Part() // flagstone terrace floors (seen from above)

  /** A terrace tray: a solid band from b0 to b1 round the edge, its floor at f.
   * The flagstone floor is the tray's top (no concrete face under it). */
  const tray = (r: [number, number, number, number], band: [number, number], floor: number, open: string = '') => {
    const [x0, x1, y0, y1] = r
    const t = 0.35
    cbox(conc, x0, x1, y0, y1, band[0], floor, false, true)
    quadN(deck, [x0, y0, floor], [x1, y0, floor], [x1, y1, floor], [x0, y1, floor], [0, 0, 1])
    // the parapet on each side not listed in `open` (n, s, e, w)
    if (!open.includes('s')) cbox(conc, x0, x1, y0, y0 + t, floor, band[1])
    if (!open.includes('n')) cbox(conc, x0, x1, y1 - t, y1, floor, band[1])
    if (!open.includes('w')) cbox(conc, x0, x0 + t, y0, y1, floor, band[1])
    if (!open.includes('e')) cbox(conc, x1 - t, x1, y0, y1, floor, band[1])
  }

  /** A glazed room between z0 and z1. The glazed sides (`sides`) are set
   * back IN under the slab edge, as the real glass is, with solid red bars
   * standing OUT in front of the glass (never a panel lying on it); the other
   * sides are stone walls on the line; the top is a concrete ceiling. */
  const glass = (r: [number, number, number, number], z0: number, z1: number, sides = 'nsew') => {
    const [x0, x1, y0, y1] = r
    const IN = 0.3, OUT = 0.15, W = 0.12
    const X0 = x0 + (sides.includes('w') ? IN : 0), X1 = x1 - (sides.includes('e') ? IN : 0)
    const Y0 = y0 + (sides.includes('s') ? IN : 0), Y1 = y1 - (sides.includes('n') ? IN : 0)
    quadN(conc, [X0, Y0, z1], [X1, Y0, z1], [X1, Y1, z1], [X0, Y1, z1], [0, 0, 1])
    const pitch = detail ? 0.9 : 2.2
    const walls: [XY, XY, XY, string][] = [[[X0, Y0], [X1, Y0], [0, -1], 's'], [[X1, Y0], [X1, Y1], [1, 0], 'e'], [[X1, Y1], [X0, Y1], [0, 1], 'n'], [[X0, Y1], [X0, Y0], [-1, 0], 'w']]
    walls.forEach(([a, b, n, key], wi) => {
      const glazed = sides.includes(key)
      quadN(glazed ? win : stone, [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], [n[0], n[1], 0])
      if (!glazed) return
      // a bar from s0 to s1 along the wall (from a), standing OUT off the glass
      const bar = (s0: number, s1: number, za: number, zb: number) => {
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
        const p0: XY = [a[0] + u[0] * s0, a[1] + u[1] * s0], p1: XY = [a[0] + u[0] * s1, a[1] + u[1] * s1]
        const q0: XY = [p0[0] + n[0] * OUT, p0[1] + n[1] * OUT], q1: XY = [p1[0] + n[0] * OUT, p1[1] + n[1] * OUT]
        cbox(red, Math.min(p0[0], p1[0], q0[0], q1[0]), Math.max(p0[0], p1[0], q0[0], q1[0]), Math.min(p0[1], p1[1], q0[1], q1[1]), Math.max(p0[1], p1[1], q0[1], q1[1]), za, zb)
      }
      // the frame stops 0.12 short of a stone jamb (so its end is not in the
      // stone wall's plane) and 0.12 under the ceiling (so its top is not in
      // the plane of the slab or floor over it)
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const s0 = sides.includes(walls[(wi + 3) % 4][3]) ? 0 : 0.12, s1 = L - (sides.includes(walls[(wi + 1) % 4][3]) ? 0 : 0.12)
      const zt = z1 - 0.12
      const m = Math.max(1, Math.round((s1 - s0) / pitch))
      for (let k = 0; k <= m; k++) {
        const s = s0 + ((s1 - s0 - W) * k) / m
        bar(s, s + W, z0, zt)
      }
      // sill, transom and head
      const bars = detail ? [z0, z0 + (zt - z0) * 0.36, z0 + (zt - z0) * 0.72, zt - 0.14] : [z0, z0 + (zt - z0) * 0.62, zt - 0.14]
      for (const z of bars) bar(s0, s1, z, z + 0.14)
    })
  }

  // ---- stone: the main chimney, the west chimney, the kitchen and north walls, the east walls.
  // Every mass runs down to the model's base: the rock ledges and the
  // hillside they stand on are the map's, not the model's.
  box(stone, ...R(300, 335, 322, 398), 0, DZ + 15.0) // main chimney (S1), elevation x 292–320
  box(stone, ...R(240, 266, 292, 332), 0, DZ + 13.75) // west (kitchen) chimney
  box(stone, ...R(175, 300, 205, 262), 0, B2[0]) // kitchen and servants' room: stone to the north,
  box(stone, ...R(180, 298, 262, 330), 0, L1) // glass to the south over a stone base
  glass(R(185, 240, 262, 326), L1, B2[0], 'sw') // up to the west chimney
  box(stone, ...R(240, 270, 262, 292), L1, B2[0]) // stone between the chimney and the bedroom wing's west wall
  cbox(stone, ...R(388, 402, 255, 330), 0, B2[0] - 0.2, false) // entry walls, their heads inside the slab
  cbox(stone, ...R(512, 526, 255, 330), 0, B2[0] - 0.2, false)
  // up to the long third-level slab (detail only); in the low model they stop
  // inside the east terrace's tray, not in the plane of its parapet tops
  const pierTop = detail ? DZ + 9.7 : B2[0] + 0.2
  box(stone, ...R(565, 585, 348, 425), 0, pierTop) // east stone piers under the east terrace (elevation x 515–690)
  box(stone, ...R(655, 675, 348, 425), 0, pierTop)
  cbox(stone, ...R(413, 470, 230, 306), 0, ROOF - 0.2, false) // the stair tower to the third floor, its head in the roof slab

  // ---- the first level: living room terraces over the stream, on bolsters
  tray(R(235, 600, 330, 545), B1, L1)
  for (const px of [367, 410, 452]) {
    const [x0, x1, y0, y1] = R(px - 6, px + 6, 380, 520)
    cbox(conc, x0, x1, y0, y1, 0, B1[0] - 0.6, false) // standing on the rock ledge at the falls' lip
    // the bolster's rounded head: a wider cap under the slab
    cbox(conc, x0 - 0.25, x1 + 0.25, y0, y1, B1[0] - 0.6, B1[0], false, true)
  }
  glass(R(338, 594, 340, 450), L1, B2[0], 'sew') // clear of the chimney and the east pier's faces
  box(conc, ...R(297, 600, 252, 340), B2[0] - 0.4, B2[0], true) // ceiling slab over the entry and loggia
  glass(R(408, 505, 262, 330), L1, B2[0] - 0.4, 'n')
  // the hanging stair from the living room down to the stream: solid
  // treads on two sloping red stringers, hung on rods from the tray's edge.
  // The real stair reaches the water; the map's coarse ground stands about
  // 2 m over the stream bed there, so the model stops at the lowest tread
  // that clears the drawn ground by CLEAR (the steps below would be buried)
  {
    const [x0, x1] = [hx(470), hx(520)]
    const yTop = hy(500), yBot = hy(585), zBot = DZ + 0.9
    const n = detail ? 14 : 6
    const zAt = (y: number) => L1 + ((zBot - L1) * (yTop - y)) / (yTop - yBot)
    let yEnd = yTop
    for (let k = 0; k < n; k++) {
      const ya = yTop - ((yTop - yBot) * k) / n, yb = yTop - ((yTop - yBot) * (k + 1)) / n
      const z = zAt(yb)
      if (z < groundMax(x0 - 0.12, x1 + 0.12, yb, ya) + CLEAR) break
      cbox(conc, x0, x1, yb, ya, z - 0.15, z, true, true)
      yEnd = yb
    }
    for (const [sx0, sx1] of [[x0 - 0.12, x0], [x1, x1 + 0.12]]) {
      const P = (x: number, y: number, dz: number): V3 => [x, y, zAt(y) + dz]
      const t0 = P(sx0, yTop, 0), t1 = P(sx1, yTop, 0), t2 = P(sx1, yEnd, 0), t3 = P(sx0, yEnd, 0)
      const b0 = P(sx0, yTop, -0.4), b1 = P(sx1, yTop, -0.4), b2 = P(sx1, yEnd, -0.4), b3 = P(sx0, yEnd, -0.4)
      quadN(red, t0, t1, t2, t3, [0, -1, 1])
      quadN(red, b0, b1, b2, b3, [0, 1, -1])
      quadN(red, b0, b3, t3, t0, [-1, 0, 0])
      quadN(red, b1, b2, t2, t1, [1, 0, 0])
      quadN(red, b2, b3, t3, t2, [0, -1, 0])
      // the hanger up into the tray's south edge (or the stair's foot, if
      // that is short of the edge)
      const yh = Math.max(hy(545) + 0.2, yEnd + 0.15)
      cbox(red, sx0, sx1, yh - 0.1, yh, zAt(yh) - 0.2, B1[0] + 0.1)
    }
  }

  // ---- the second level: the master terrace cantilevered south, the east terrace,
  // the bedrooms, the north-west terrace over the kitchen
  tray(R(318, 465, 395, 578), B2, L2, 'n')
  tray(R(535, 705, 345, 415), B2, L2, 'n')
  if (detail) tray(R(75, 245, 200, 300), [B2[0], B2[0] + 0.95], L2) // the north-west terrace over the kitchen (detail only: it clutters the low silhouette)
  // the bedrooms stand on the living room's ceiling (B2[0]), not 0.45 m over it
  glass(R(335, 535, 290, 398), B2[0], B3[0], 'se') // east of the chimney
  box(stone, ...R(300, 335, 290, 322), B2[0], B3[0]) // stone north of the chimney, to the bedroom wing's west wall
  box(conc, ...R(245, 300, 205, 290), B2[0], L2) // floor over the kitchen, up to the bedroom wing's west wall
  glass(R(245, 300, 215, 290), L2, B3[0], 'nw') // under the study's floor slab, north of the bedroom wing's west wall
  box(stone, ...R(270, 300, 290, 398), L1, B3[0]) // the bedroom wing's west wall, on the living room tray
  // the long third-level slab over the second floor (sheet 6), a thin canopy;
  // it stops short of the chimney's west face
  if (detail) box(conc, ...R(306, 735, 370, 425), DZ + 9.7, DZ + 10.1, true)
  // the concrete trellis over the drive north of the house (sheets 4–5),
  // detail only: its beams rest on the entry walls and the loggia slab
  if (detail) {
    const [, , y0, y1] = R(470, 690, 175, 290) // from the bedroom wing's north wall
    for (let px = 478; px <= 688; px += 20) {
      const x = hx(px)
      box(conc, x - 0.13, x + 0.13, y0, y1, B2[0], B2[0] + 0.5, true)
    }
    box(conc, hx(470), hx(690), y1 - 0.3, y1, B2[0] + 0.5, B2[0] + 0.75, true)
    box(conc, hx(470), hx(690), y0, y0 + 0.3, B2[0] + 0.5, B2[0] + 0.75, true)
  }

  // ---- the third level: the gallery terrace and the study, the roof
  // the study stands on its own floor slab, the gallery terrace south of it
  // (the terrace's parapet no longer runs through the study's glass)
  tray(R(325, 530, 303, 385), B3, L3, 'n')
  cbox(conc, ...R(231, 490, 218, 303), B3[0], L3, true, true) // the study's floor
  glass(R(231, 490, 218, 303), L3, ROOF - 0.4, 'sewn')
  box(conc, ...R(225, 500, 215, 310), ROOF - 0.4, ROOF, true) // roof slab with its overhang
  box(conc, ...R(232, 492, 222, 304), ROOF, ROOF + 0.15)

  // ---- the guest house (OSM way/354728128): stone walls, glass, a cream roof tray.
  // The stone runs down to the model's base (the hillside is the map's);
  // the glass sits in a recess in the stone, under the roof.
  if (!process.env.MAINONLY) {
    const g = GUEST
    box(stone, -3.5, 18, 29.0, 35, 0, g + 3.0)
    box(stone, -3.5, -2.5, 27.6, 29.0, 0, g + 3.0)
    box(stone, 17, 18, 27.6, 29.0, 0, g + 3.0)
    box(stone, -2.5, 17, 27.6, 29.0, 0, g)
    glass([-2.5, 17, 27.6, 29.0], g, g + 3.0, 's')
    box(stone, -11, -1.7, 31.0, 43.2, 0, g + 3.0)
    box(stone, -11, -10.5, 30.4, 31.0, 0, g + 3.0)
    box(stone, -10.5, -3.5, 30.4, 31.0, 0, g)
    glass([-10.5, -3.5, 30.4, 31.0], g, g + 3.0, 's')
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
    const zOf = (k: number) => z0 + ((z1 - z0) * Math.floor((k / (n - 1)) * steps)) / (steps - 1)
    for (let k = 0; k < n - 1; k++) {
      const z = zOf(k)
      const p = [a[k], a[k + 1], b[k + 1], b[k]]
      const top = p.map(([x, y]) => [x, y, z + 0.3] as V3), bot = p.map(([x, y]) => [x, y, z] as V3)
      quadN(conc, top[0], top[1], top[2], top[3], [0, 0, 1])
      quadN(conc, bot[0], bot[3], bot[2], bot[1], [0, 0, -1])
      for (let e = 0; e < 4; e += 2) {
        const i = e, j = e + 1
        const mx = (p[i][0] + p[j][0]) / 2 - (p[0][0] + p[2][0]) / 2, my = (p[i][1] + p[j][1]) / 2 - (p[0][1] + p[2][1]) / 2
        quadN(conc, bot[i], bot[j], top[j], top[i], [mx, my, 0])
      }
      // the house end is capped
      const fwd: V3 = [a[k + 1][0] - a[k][0], a[k + 1][1] - a[k][1], 0], back: V3 = [-fwd[0], -fwd[1], 0]
      const end = (zl: number, zh: number, nn: V3) => quadN(conc, [a[k + 1][0], a[k + 1][1], zl], [b[k + 1][0], b[k + 1][1], zl], [b[k + 1][0], b[k + 1][1], zh], [a[k + 1][0], a[k + 1][1], zh], nn)
      // where it drops, a solid riser joins the two slabs (the canopy is one
      // stepped slab); both faces drawn so it never shows its back
      if (k === n - 2) end(z, z + 0.3, fwd)
      else {
        const zn = zOf(k + 1)
        if (zn !== z) {
          end(Math.min(z, zn), Math.max(z, zn) + 0.3, fwd)
          end(Math.min(z, zn), Math.max(z, zn) + 0.3, back)
        }
      }
      // a red post every few sections, on the inner side, down to the walk
      if (k % (detail ? 3 : 4) === 1) {
        const [px, py] = b[k]
        box(red, px - 0.07, px + 0.07, py - 0.07, py + 0.07, Math.min(z - 2.2, hill(py) - 0.4), z)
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
