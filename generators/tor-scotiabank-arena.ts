/**
 * Scotiabank Arena (formerly the Air Canada Centre), Toronto (40 Bay St;
 * Brisbin Brook Beynon with HOK Sport, 1999, incorporating the 1941
 * Toronto Postal Delivery Building by Charles B. Dolphin) — procedural
 * geometry, CC0-1.0.
 * bun generators/tor-scotiabank-arena.ts
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * centroid of OSM way/19882585 (43.6434626, -79.3791680), turned to
 * bearing 343 so Bay St runs along +x, Lake Shore Blvd (and the Gardiner)
 * along the south side, Maple Leaf Square and the Galleria to the west, the
 * rail corridor to the north.
 *
 * Identity, in order: the big dark box of the arena under its gently
 * arched light-grey roof (the arch rising to the middle of the long
 * west front); the Art Deco Postal Delivery Building's buff stone front on
 * Bay St and Lake Shore, with tall window bays between fluted pilasters on
 * a black granite base, and the rounded north-east corner wrapped in two
 * horizontal ribbon windows; the west front's tall glass curtain wall over
 * the Gate 6 entrance canopy, with its giant screens and the red
 * "Scotiabank Arena" sign on the black parapet; the lower office and
 * service wings along the rail corridor.
 *
 * Evidence
 *  - plan: OSM way/19882585 (outline) and its parts: the bowl
 *    way/1104128156, the Postal Delivery Building's stone L on Bay St and
 *    Lake Shore way/1104128153, the slivers way/1104128154 and
 *    way/1104128155, the Galleria and south-west lobby way/1104128157, the
 *    west canopy way/1104128152, the north-west pieces way/1104128158 and
 *    way/1104128159, and the wings along the rail corridor
 *    way/1104128160-162 (2, 4 and 3 levels).
 *  - heights: estimated from photos, OSM's being contradicted by them (the
 *    stone front tagged 12 m, the bowl 22 m): the stone front's parapet
 *    21 m (Mark's Bay St view: 5 m base, 13 m window bays at 4.1 m wide,
 *    3 m attic, scaled by the people at its foot); the black box above it
 *    to 33 m at the corners, the roof arching to 36 m mid-way along the
 *    west front (Sikander's 2026 view, the box 0.64 of the stone's height
 *    above it; Balcer's aerial from the CN Tower for the roof's arch); the
 *    Galleria's glass to 25 m over a 6.5 m canopy (Paperfire's 2018 and
 *    Bishop's 2022 views from the west). Wings 9, 13 and 17 m from their
 *    OSM levels.
 *  - colours: stone buff (#cfc3ad in daylight), black cladding and granite
 *    (charcoal, the palette's darkest), roof light grey, the glass a dark
 *    blue-grey curtain wall, the sign red.
 *
 * Night: the glass and the Deco window bays glow, the sign is lit red, the
 * stone fronts are floodlit.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Air Canada Centre Bay Street Facade.jpg, Roland Tanglao, CC BY 2.0
 *  - Postal terminal now Air Canada Centre.jpg, Andy Burgess, CC BY 2.0
 *  - Scotiabank Arena from CIBC Square Park - 20260308.jpg, Sikander, CC BY-SA 4.0
 *  - Scotiabank Arena - 2018 (cropped).jpg, Paperfire, CC BY-SA 4.0 (west)
 *  - Scotiabank Arena summer 2022.jpg, Adam Bishop, CC BY-SA 4.0 (south-west)
 *  - Scotiabank Arena Exterior.jpg, SamKramer123, CC BY 4.0 (west, 2026)
 *  - Scotia Bank Arena 01.jpg, Fabian Roudra Baroi, CC BY-SA 4.0 (south, Lake Shore)
 *  - Air Canada Centre from CN Tower.jpg, Balcer, public domain (aerial,
 *    before the black recladding)
 * No commercial imagery, no 3D tiles, no 3D city model; no lidar in Canada.
 *
 * Doubts: every height is photo-scaled; the north side along the rail
 * corridor is seen only from the CN Tower and drawn plain; the screens
 * change, and are drawn as two plain dark panels; the Deco frieze and the
 * pilasters' fluting are left out.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, walls, cap, onWall, writeModel } from './tor-old-city-hall'
import { densify } from './tor-gooderham-building'
import { triangulate as tri2, area } from './chi-aon-center'

const ccw = (r: XY[]) => (area(r) < 0 ? [...r].reverse() : r)
const flood = (p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : p[2] < 22 ? 0.8 : 0.2)
const STONE = { ...finish('arena-stone', 0xd9cdb6), floodlight: flood }
const BLACK = finish('arena-black', 0x4a4f57)
const ROOF = finish('arena-roof', 0xc6c9cb)
const TRIM = PALETTE.trim
const SIGN = finish('neon-scotiabank-red', 0xd8343a)
const WIN = PALETTE.window

// the bowl and the parts, from OSM, in the bearing-343 frame
const BOWL: XY[] = [[49.1, 36.7], [48.6, 41.2], [44.8, 41.7], [42.2, 42.3], [38.1, 43.5], [33.5, 45.5], [29.6, 47.7], [-56.8, 30.7], [-39.2, -61.2], [68.3, -36.8], [68.6, 38.2]]
const STONE_L: XY[] = [[-2.3, -58.6], [-0.2, -66.0], [73.5, -42.5], [73.4, 52.6], [68.6, 50.6], [68.6, 38.2], [68.3, -36.8], [68.4, -41.4], [42.7, -49.8]]
const SOUTH_SLIVER: XY[] = [[-39.2, -61.2], [-38.3, -65.8], [-6.7, -59.5], [-2.3, -58.6], [42.7, -49.8], [68.4, -41.4], [68.3, -36.8]]
const NORTH_SLIVER: XY[] = [[29.6, 47.7], [27.6, 48.8], [18.0, 48.3], [17.9, 49.9], [-42.9, 38.1], [-43.3, 40.2], [-58.0, 37.1], [-57.9, 36.2], [-56.8, 30.7]]
const LOBBY: XY[] = [[-57.9, 36.2], [-61.2, 35.5], [-60.1, 29.8], [-61.7, 29.6], [-56.7, 5.9], [-59.3, 5.5], [-63.8, 4.6], [-65.5, -19.2], [-59.5, -49.2], [-58.8, -52.6], [-56.2, -65.0], [-54.5, -64.6], [-51.1, -63.9], [-41.8, -62.1], [-41.5, -63.9], [-41.1, -67.1], [-35.1, -66.1], [-35.0, -67.6], [-31.1, -66.9], [-6.4, -62.5], [-6.7, -59.5], [-38.3, -65.8], [-39.2, -61.2], [-56.8, 30.7]]
const CANOPY: XY[] = [[-65.3, 6.0], [-67.0, -19.4], [-61.0, -49.6], [-60.7, -50.8], [-60.3, -53.0], [-57.5, -66.8], [-55.8, -66.5], [-53.1, -66.0], [-50.5, -65.5], [-41.5, -63.9], [-41.8, -62.1], [-56.2, -65.0], [-58.8, -52.6], [-59.5, -49.2], [-65.5, -19.2], [-63.8, 4.6], [-59.3, 5.5], [-59.7, 7.2]]
const NW1: XY[] = [[-63.5, 36.9], [-62.6, 33.4], [-61.2, 35.5], [-59.7, 37.8]]
const NW2: XY[] = [[-62.6, 33.4], [-64.3, 30.5], [-62.5, 20.6], [-64.8, 20.3], [-64.1, 15.6], [-61.5, 16.1], [-59.7, 7.2], [-59.3, 5.5], [-56.7, 5.9], [-61.7, 29.6], [-60.1, 29.8], [-61.2, 35.5]]
const WING2: XY[] = [[-57.9, 36.2], [-58.0, 37.1], [-43.3, 40.2], [-42.9, 38.1], [17.9, 49.9], [16.3, 72.0], [10.8, 71.7], [-20.9, 72.4], [-19.9, 70.1], [-16.5, 71.2], [-10.4, 52.8], [-46.8, 40.6], [-47.8, 43.2], [-48.8, 41.9], [-58.1, 40.4], [-59.7, 37.8], [-61.2, 35.5]]
const WING3: XY[] = [[-52.8, 72.2], [-50.3, 60.7], [-19.9, 70.1], [-20.9, 72.4]]
const WING4: XY[] = [[-50.2, 50.2], [-47.8, 43.2], [-46.8, 40.6], [-10.4, 52.8], [-16.5, 71.2], [-19.9, 70.1], [-50.3, 60.7], [-53.3, 59.6], [-52.6, 57.3]]

const DECO = 21, EDGE = 33, RISE = 3, YC = -7, HY = 58
/** The roof's height: an arch along y, highest mid-way along the west front. */
const roofZ = (y: number) => EDGE + RISE * Math.max(0, 1 - ((y - YC) / HY) ** 2)

/** Clip a ring to the band y0 <= y <= y1 (Sutherland-Hodgman, twice). */
function band(r: XY[], y0: number, y1: number): XY[] {
  const clip = (pts: XY[], keep: (p: XY) => boolean, cut: (a: XY, b: XY) => XY) => {
    const out: XY[] = []
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % pts.length]
      if (keep(p)) { out.push(p); if (!keep(q)) out.push(cut(p, q)) } else if (keep(q)) out.push(cut(p, q))
    })
    return out
  }
  const at = (y: number) => (a: XY, b: XY): XY => [a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]), y]
  return clip(clip(r, p => p[1] >= y0, at(y0)), p => p[1] <= y1, at(y1))
}
/** A roof over ring r whose height follows f(y), in bands `step` deep. */
function curvedCap(p: Part, r: XY[], f: (y: number) => number, step: number) {
  const ys = r.map(q => q[1]), lo = Math.min(...ys), hi = Math.max(...ys)
  for (let y = lo; y < hi; y += step) {
    const b = band(r, y, Math.min(hi, y + step))
    if (b.length < 3) continue
    for (const [i, j, k] of tri2(b)) p.tri([b[i][0], b[i][1], f(b[i][1])], [b[j][0], b[j][1], f(b[j][1])], [b[k][0], b[k][1], f(b[k][1])])
  }
}
/** Walls of ring r from z0 up to a top that follows f(y). */
function wallsTo(p: Part, r: XY[], z0: number, f: (y: number) => number) {
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], f(b[1])], [a[0], a[1], f(a[1])])
  }
}
/** A flat panel on wall a→b from s0 to s1 along it, z0 to z1 up, `out` proud. */
const panel = (p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, out = 0.06) => {
  const { P } = onWall(a, b)
  p.quad(P(s0, z0, out), P(s1, z0, out), P(s1, z1, out), P(s0, z1, out))
}

function build() {
  const stone = new Part(), black = new Part(), roof = new Part(), trim = new Part(), sign = new Part(), win = new Part()

  // ---- the arena's box: black cladding to the arched roof ----
  const bowl = densify(BOWL, 4)
  wallsTo(black, bowl, 0, roofZ)
  curvedCap(roof, bowl, roofZ, 5)

  // ---- the Postal Delivery Building: stone L on Bay St and Lake Shore ----
  walls(stone, densify(STONE_L, 3), 0, DECO)
  cap(roof, STONE_L, DECO)
  walls(stone, densify(SOUTH_SLIVER, 3), 0, DECO)
  cap(roof, SOUTH_SLIVER, DECO)
  // black granite base
  {
    const r = densify(STONE_L, 3)
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L > 0.5) panel(black, a, b, 0, L, 0, 1.6, 0.05)
    }
  }
  // Bay St (x 73.5) from the Lake Shore corner north: tall window bays between pilasters, then the corner block
  {
    const a: XY = [73.5, -42.5], b: XY = [73.4, 52.6]
    const { L } = onWall(a, b)
    const pitch = 5.4, n = Math.floor((L - 16 - 4) / pitch)
    for (let k = 0; k < n; k++) {
      const c = 4 + (k + 0.5) * pitch
      panel(win, a, b, c - 2.05, c + 2.05, 5.2, 18.2)
      panel(trim, a, b, c - 2.2, c + 2.2, 1.6, 5.0, 0.05) // the shop and door fronts under them
    }
    // the north block: two ribbon windows that wrap the rounded corner onto its north face
    for (const [z0, z1] of [[7.8, 11.0], [13.2, 16.4]]) panel(win, a, b, L - 13.5, L + 0.01, z0, z1)
  }
  {
    const a: XY = [73.4, 52.6], b: XY = [68.6, 50.6]
    const { L } = onWall(a, b)
    for (const [z0, z1] of [[7.8, 11.0], [13.2, 16.4]]) panel(win, a, b, -0.01, L - 0.6, z0, z1)
  }
  // Lake Shore (the L's south face) from the corner west
  {
    const a: XY = [-0.2, -66.0], b: XY = [73.5, -42.5]
    const { L } = onWall(a, b)
    const pitch = 5.4, n = Math.floor((L - 8) / pitch)
    for (let k = 0; k < n; k++) {
      const c = 4 + (k + 0.5) * pitch
      panel(win, a, b, c - 2.05, c + 2.05, 5.2, 18.2)
      panel(trim, a, b, c - 2.2, c + 2.2, 1.6, 5.0, 0.05)
    }
  }

  // ---- the north sliver and the wings along the rail corridor ----
  walls(stone, NORTH_SLIVER, 0, 18)
  cap(roof, NORTH_SLIVER, 18)
  for (const [r, h] of [[WING2, 9], [WING4, 17], [WING3, 13], [NW1, 4], [NW2, 8]] as [XY[], number][]) {
    walls(stone, densify(r, 4), 0, h)
    cap(roof, r, h)
  }
  // ribbon windows on the wings' north faces
  for (const [a, b, h] of [[[16.3, 72.0], [-20.9, 72.4], 9], [[-20.9, 72.4], [-52.8, 72.2], 13]] as [XY, XY, number][]) {
    const { L } = onWall(a, b)
    for (let z = 2.2; z + 2.2 < h; z += 4) panel(win, a, b, 1.5, L - 1.5, z, z + 2.0)
  }

  // ---- the Galleria: a glass volume to 24 m along the west and round the south-west corner ----
  const GAL = 24
  walls(win, densify(LOBBY, 4), 0, GAL)
  cap(trim, LOBBY, GAL)
  // its fascia, floor lines and mullions, in pale metal
  for (let i = 0; i < LOBBY.length; i++) {
    const a = LOBBY[i], b = LOBBY[(i + 1) % LOBBY.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 6) continue
    panel(trim, a, b, 0, L, GAL - 1.4, GAL, 0.1)
    for (const z of [10.0, 16.8]) panel(trim, a, b, 0, L, z, z + 0.4, 0.1)
    for (let t = 4.5; t < L - 2; t += 9) panel(trim, a, b, t, t + 0.4, 6.8, GAL - 1.4, 0.1)
  }
  // the Gate 6 entrance canopy
  walls(trim, CANOPY, 5.8, 6.8)
  cap(trim, CANOPY, 6.8)
  cap(trim, CANOPY, 5.8, false)
  // the giant screens on the west face
  panel(black, [-63.8, 4.6], [-65.5, -19.2], 6.0, 22.4, 8.0, 21.6, 0.2)
  panel(black, [-65.5, -19.2], [-59.5, -49.2], 1.0, 9.5, 8.0, 21.6, 0.2)
  // the sign: red letters as one bar, on the bowl's black wall over the Galleria
  {
    const a: XY = [-56.8, 30.7], b: XY = [-39.2, -61.2]
    const { L, P } = onWall(a, b)
    const s0 = L * 0.3, s1 = L * 0.62, z0 = 26.2, z1 = 29.4
    const box: XY[] = [[P(s0, 0, 0.1)[0], P(s0, 0, 0.1)[1]], [P(s0, 0, 0.7)[0], P(s0, 0, 0.7)[1]], [P(s1, 0, 0.7)[0], P(s1, 0, 0.7)[1]], [P(s1, 0, 0.1)[0], P(s1, 0, 0.1)[1]]]
    walls(sign, ccw(box), z0, z1)
    cap(sign, ccw(box), z1)
  }

  return [
    { part: stone, material: STONE },
    { part: black, material: BLACK },
    { part: roof, material: ROOF },
    { part: trim, material: TRIM },
    { part: sign, material: SIGN },
    { part: win, material: WIN },
  ]
}

if (import.meta.main) {
  await writeModel('tor-scotiabank-arena.glb', 'Scotiabank Arena', [43.6434626, -79.379168], 343, build(), 6500, 250_000)
}
