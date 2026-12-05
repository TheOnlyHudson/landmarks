/**
 * St. Lawrence Market (South Market), Toronto (92-95 Front St E; the
 * 1844-45 City Hall of Henry Bowyer Lane, its centre block kept when
 * John W. Siddall's market hall was built round it in 1902-04) —
 * procedural geometry, CC0-1.0.
 * bun generators/tor-st-lawrence-market.ts
 *
 * Uses the masonry kit in tor-old-city-hall.ts.
 *
 * Map frame: x east, y north, z up, metres; origin at the area centroid of
 * OSM way/24626769 (43.6486902, -79.3715537), turned to bearing 343 so the
 * Front St front faces +y, Lower Jarvis St runs along +x, the old
 * Market St side along -x and the Esplanade end faces -y. y = 0 is the
 * Esplanade grade at the south end; the ground rises 3.3 m to Front St
 * (Mapterhorn), so the north end's doors and plinth start at 3.3 m.
 *
 * Identity, in order: the long red-brick hall under a broad segmental
 * metal roof, with a glazed clerestory monitor along its ridge; the big
 * arched end over the Esplanade, clad in brown ribbed metal over the
 * brick; the round-arched, green-framed windows in bays between brick
 * pilasters; the gallery wrapping the south end on square columns; the
 * Front St front: the 1845 centre block with its rusticated stone ground
 * floor of three arches, two storeys of windows between stone pilasters,
 * the sign band, the copper-coped gable and two chimneys, flanked by
 * brick wings; the small pedimented entrance pavilions on the long sides.
 *
 * Evidence
 *  - plan: OSM way/24626769 (outline, 43.4 x 105.5 m with the Front St
 *    block 45.5 m wide and 8.8 m deep) and the monitor strip along the
 *    ridge, OSM way/1291184907 / way/304467236 (14.4 m wide, 19 m with a
 *    2 m gabled top, measured from Front St).
 *  - heights (above the Esplanade, y 0): side eaves 12.8 m (OSM 20 m with a
 *    10 m roof, from Front St at +3.3, and the photos); the arch's crown
 *    23.5 m and the monitor 22.5-25.2 m with a low gable to 26 m (OSM's
 *    19-21 m from Front St, raised a metre to clear the crown as the
 *    photos show it); Front St wings 22 m, the centre gable 28 m and its
 *    chimneys 31 m, scaled from the frontal photo (the centre block taken
 *    as 16 m wide, the width of OSM's strip plus its pilasters). The
 *    gallery slab at 4.0 m (the market floor), from the photos.
 *  - facades: Alaney2k's frontal view of the centre block; OldYorkGuy's
 *    and Canmenwalker's views of the Jarvis St side and the Front St
 *    corner; Payne's, Tokman's and booledozer's views of the Esplanade end
 *    and gallery; Swan's view of the west side's pavilion.
 *  - colours: brick #9d4f3c..#b0644c; stone and concrete buff-grey; roof
 *    grey-brown metal, the end's cladding darker brown; trims and window
 *    frames dark green; pulled to the palette's lightness.
 *
 * Night: the windows and the monitor glow; the Front St block is floodlit.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - St. Lawrence Market South Building, February 28 2026.jpg, Dillan Payne,
 *    CC BY-SA 4.0 (south-east: the arched end and gallery)
 *  - St. Lawrence Market Toronto.jpg, Roman Tokman, CC BY-SA 4.0 (the end)
 *  - South facade of the St Lawrence Market, 2014 10 25 (15443280408).jpg,
 *    booledozer, public domain
 *  - St Lawerence South Market Exterior 202112.jpg, Canmenwalker, CC BY 4.0
 *    (north-east, Front and Jarvis)
 *  - StLawrenceMarketFrontViewCropped.jpg, Alaney2k, CC BY 4.0 (Front St
 *    centre block)
 *  - The St Lawrence Market, 2014 05 20 -a.JPG, OldYorkGuy, CC BY-SA 3.0
 *    (the Jarvis St side)
 *  - St Lawrence Market from west.jpg, SimonP, CC BY-SA 3.0
 *  - St Lawrence Market -f.jpg, Geo Swan, public domain
 * No commercial imagery, no 3D tiles, no 3D city model; no lidar in Canada.
 *
 * Fix (see-through holes): the roof stopped at the monitor's walls, so the
 * strip between the south end's arch and the monitor (x +-7.2, y -53.4 to
 * -51.5) was open to the sky; the hall's north end was open between the
 * Front St wings' tops (19 m) and the arch (to 24.8 m); the centre block's
 * gable had no back (south) triangle, open above the hall roof; and the
 * eaves' overhangs were single faces, see-through from below. The arch now
 * runs across under the monitor, the north end has a clad arched face like
 * the south one, the gable has both ends, and the overhangs have undersides.
 * Both arched ends now take their tops from the roof's own chords (they
 * were sampled at other x and left slivers under the roof), and the vents'
 * feet follow the roof (vent(), local here) so they still sit on it.
 *
 * Doubts: the west side is seen only end-on; its entrance pavilion mirrors
 * the east one (Swan's photo shows one there). The Front St wings' height
 * and the centre block's width are estimated from photos. The interior
 * lower level's openings under the gallery are simplified to dark panels.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, rectR, box, walls, cap, onWall, course, gable, bar, writeModel } from './tor-old-city-hall'
import { densify, archWin as arch } from './tor-gooderham-building'

const front = (p: V3, n: V3) => (p[1] > 43 && n[2] < 0.7 ? 0.85 : n[2] > 0.7 ? 0.1 : 0.35)
const BRICK = { ...finish('slm-brick', 0xae614b), floodlight: front }
const STONE = { ...finish('slm-stone', 0xd8ccb4), floodlight: front }
const METAL = finish('slm-roof', 0x958a83)
const CLAD = finish('slm-cladding', 0x7f6858)
const GREEN = finish('slm-green', 0x4c8a6d)
const WIN = PALETTE.window

const XW = -21.6, XE = 21.8, YS = -53.0, YN = 44.5 // the hall
const FRONT = 3.3 // Front St grade over the Esplanade
const EAVE = 12.8, CROWN = 24.8, MX = 7.2, MTOP = 26.6
const GAL = 4.0 // the gallery's deck

/** The roof's height at x: a half-ellipse from the eaves to the crown, steep at the eaves as the end shows it. */
const xc = (XW + XE) / 2, half = (XE - XW) / 2, rise = CROWN - EAVE
const archZ = (x: number) => EAVE + rise * Math.sqrt(Math.max(0, 1 - ((x - xc) / half) ** 2))
const MZ0 = archZ(MX) - 0.2 // the monitor's walls start here

/** The roof's cross-section: x samples from eave to eave (the overhangs, the slopes, the arch under the monitor) and their heights. */
const span: number[] = (() => {
  const N = 9, west: number[] = []
  for (let k = 0; k <= N; k++) west.push(XW - 0.5 + (half - MX + 0.5) * (k / N)) // XW-0.5 .. xc-MX
  const mid: number[] = []
  for (let k = 1; k < 6; k++) mid.push(xc - MX + (2 * MX * k) / 6)
  return [...west, ...mid, ...west.map(x => 2 * xc - x).reverse()]
})()
const prof = (x: number) => (Math.abs(x - xc) > half ? EAVE - 0.3 : archZ(x))
/** The roof as built: straight chords between the samples. */
function roofZ(x: number) {
  for (let k = 0; k < span.length - 1; k++) if (x <= span[k + 1] || k === span.length - 2) {
    const t = (x - span[k]) / (span[k + 1] - span[k])
    return prof(span[k]) + (prof(span[k + 1]) - prof(span[k])) * t
  }
  return EAVE
}
/** A vent stack whose foot follows the roof just under its surface (so it sits on it, not in the air). */
function vent(p: Part, x0: number, y0: number, x1: number, y1: number, z1: number) {
  const b0 = roofZ(x0) - 0.1, b1 = roofZ(x1) - 0.1
  p.quad([x0, y0, b0], [x1, y0, b1], [x1, y0, z1], [x0, y0, z1])
  p.quad([x1, y0, b1], [x1, y1, b1], [x1, y1, z1], [x1, y0, z1])
  p.quad([x1, y1, b1], [x0, y1, b0], [x0, y1, z1], [x1, y1, z1])
  p.quad([x0, y1, b0], [x0, y0, b0], [x0, y0, z1], [x0, y1, z1])
  p.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
}

function build() {
  const brick = new Part(), stone = new Part(), metal = new Part(), clad = new Part(), green = new Part(), win = new Part()

  // ---- the hall's brick walls to the eave ----
  const hall = rectR(XW, YS, XE, YN)
  walls(brick, densify(hall, 3), 0, EAVE)
  course(green, hall, EAVE - 0.6, 0.6, 0.45) // the green eave flashing

  // ---- the segmental roof from eave to the monitor, and the arched ends ----
  // the arch runs on under the monitor, so the hall is closed even where the
  // monitor doesn't cover it (the strip at the south end, YS-0.4..YS+1.5)
  for (let k = 0; k < span.length - 1; k++) {
    const x0 = span[k], x1 = span[k + 1]
    metal.quad([x0, YS - 0.4, prof(x0)], [x1, YS - 0.4, prof(x1)], [x1, YN, prof(x1)], [x0, YN, prof(x0)])
    // the underside of the overhang over the south end, seen from the gallery
    metal.quad([x0, YS - 0.4, prof(x0)], [x0, YS + 0.1, prof(x0)], [x1, YS + 0.1, prof(x1)], [x1, YS - 0.4, prof(x1)])
  }
  // the underside of the side eaves' overhang
  for (const [x0, x1] of [[span[0], span[1]], [span[span.length - 2], span[span.length - 1]]]) {
    metal.quad([x0, YS - 0.4, prof(x0)], [x0, YN, prof(x0)], [x1, YN, prof(x1)], [x1, YS - 0.4, prof(x1)])
  }
  // the south end: the arched face above the eave, brown ribbed cladding
  {
    // the ends' tops follow the roof's own chords (the same x samples), so no
    // sliver opens between a face and the roof
    const ex = [XW, ...span.slice(1, -1), XE], ez = ex.map(roofZ)
    for (let k = 0; k < ex.length - 1; k++) {
      const x0 = ex[k], x1 = ex[k + 1]
      clad.quad([x0, YS, EAVE], [x1, YS, EAVE], [x1, YS, ez[k + 1]], [x0, YS, ez[k]])
      // the north end's arch, the same cladding, closing the hall where it
      // rises over the Front St wings (19 m; the arch reaches 24.8 m); under
      // the monitor it stops at the monitor's own north wall
      const inMon = x0 >= xc - MX - 1e-6 && x1 <= xc + MX + 1e-6
      const t0 = inMon ? MZ0 : ez[k], t1 = inMon ? MZ0 : ez[k + 1]
      clad.quad([x1, YN, EAVE], [x0, YN, EAVE], [x0, YN, t0], [x1, YN, t1])
    }
    // the sign: a long green board across the end
    green.quad([-9.5, YS - 0.08, 15.0], [9.5, YS - 0.08, 15.0], [9.5, YS - 0.08, 17.0], [-9.5, YS - 0.08, 17.0])
  }
  // ---- the clerestory monitor along the ridge ----
  {
    const z0 = MZ0
    const r = rectR(-MX + xc, YS + 1.5, MX + xc, YN)
    walls(green, r, z0, MTOP)
    gable(metal, metal, -MX + xc, YS + 1.5, MX + xc, YN, MTOP, MTOP + 0.8, 'y', 0.3, 0.2)
    // its glazing: a band along both sides
    for (const [a, b] of [[r[1], r[2]], [r[3], r[0]]] as [XY, XY][]) {
      const { L, P } = onWall(a, b)
      win.quad(P(0.5, z0 + 0.5, 0.05), P(L - 0.5, z0 + 0.5, 0.05), P(L - 0.5, MTOP - 0.35, 0.05), P(0.5, MTOP - 0.35, 0.05))
    }
    // the vents along the roof: small stacks on each slope
    for (const x of [-14.5, 14.5]) for (let k = 0; k < 8; k++) {
      const y = YS + 8 + k * 11.5, z = archZ(x)
      vent(clad, x + xc - 0.5, y - 0.5, x + xc + 0.5, y + 0.5, z + 1.8)
    }
  }

  // ---- the long sides: round-arched windows between brick pilasters ----
  const PITCH = 6.2
  for (const [a, b] of [[[XE, YS], [XE, YN]], [[XW, YN], [XW, YS]]] as [XY, XY][]) {
    const { L, P } = onWall(a, b)
    const n = Math.floor((L - 15) / PITCH) // leave the north end for the entrance pavilion
    for (let k = 0; k < n; k++) {
      const s = 2.5 + (k + 0.5) * PITCH
      // pilaster
      const p0 = P(s - PITCH / 2 - 0.6, 0, 0), p1 = P(s - PITCH / 2 + 0.6, 0, 0), p2 = P(s - PITCH / 2 + 0.6, 0, 0.45), p3 = P(s - PITCH / 2 - 0.6, 0, 0.45)
      walls(brick, [[p3[0], p3[1]], [p2[0], p2[1]], [p1[0], p1[1]], [p0[0], p0[1]]], 0, EAVE - 0.6)
      arch(win, a, b, s - 2.3, s + 2.3, 5.6, 12.0 - 2.3, 10)
      // the lower level's openings at the south, where the ground falls away
      const yAt = P(s, 0, 0)[1]
      if (yAt < -4) arch(win, a, b, s - 1.6, s + 1.6, 0.6, 3.2, 0)
    }
  }

  // ---- the Esplanade end's brick wall: arched windows over the gallery, a big arch in the middle ----
  {
    const a: XY = [XW, YS], b: XY = [XE, YS]
    for (const c of [4.6, 12.6, 30.8, 38.8]) arch(win, a, b, c - 2.3, c + 2.3, 5.6, 9.7, 10)
    arch(win, a, b, 21.7 - 3.0, 21.7 + 3.0, 5.0, 9.0, 12)
    for (const c of [6.0, 14.0, 21.7, 29.4, 37.4]) arch(win, a, b, c - 1.8, c + 1.8, 0.5, 3.0, 0)
  }

  // ---- the entrance pavilions on both sides, near Front St: pedimented ----
  for (const sgn of [1, -1]) {
    const xw = sgn > 0 ? XE : XW, y0 = 31.0, y1 = 41.0, d = 1.2
    const x0 = sgn > 0 ? xw - 0.5 : xw - d, x1 = sgn > 0 ? xw + d : xw + 0.5
    box(brick, null, x0, y0, x1, y1, 0, 14.0)
    // sign band and cornice
    const r = rectR(x0, y0, x1, y1)
    course(stone, r, 12.6, 1.6, 0.2)
    // its gabled roof runs back into the hall's roof; the pediment faces out
    const gx0 = sgn > 0 ? xw - 7 : x0 - 0.2, gx1 = sgn > 0 ? x1 + 0.2 : xw + 7
    gable(metal, stone, gx0, y0 - 0.2, gx1, y1 + 0.2, 14.2, 18.6, 'x', 0.35, 0.25, sgn > 0 ? [false, true] : [true, false])
    // green trim along the pediment's raking edges
    const xf = sgn > 0 ? x1 + 0.35 : x0 - 0.35
    bar(green, [xf, y0 - 0.5, 14.0], [xf, (y0 + y1) / 2, 18.75], 0.35, 0.35)
    bar(green, [xf, (y0 + y1) / 2, 18.75], [xf, y1 + 0.5, 14.0], 0.35, 0.35)
    // the big arched window and the door under it
    const face: [XY, XY] = sgn > 0 ? [[x1, y0], [x1, y1]] : [[x0, y1], [x0, y0]]
    arch(win, face[0], face[1], 2.3, 7.7, 6.2, 9.0, 10)
    arch(win, face[0], face[1], 3.6, 6.4, FRONT + 0.2, 5.6, 0)
  }

  // ---- the Esplanade gallery: a deck on square columns round the south end ----
  {
    const g = 4.6 // its depth
    const ring: XY[] = [[XW - g, YS - g], [XE + g, YS - g], [XE + g, -6], [XE, -6], [XE, YS], [XW, YS], [XW, -6], [XW - g, -6]]
    // deck slab
    walls(stone, ring, GAL - 0.7, GAL)
    cap(stone, ring, GAL)
    cap(stone, ring, GAL - 0.7, false)
    // the green railing as a low band on the outer edges
    for (const [a, b] of [[ring[0], ring[1]], [ring[1], ring[2]], [ring[7], ring[0]]] as [XY, XY][]) {
      const { L, P } = onWall(a, b)
      green.quad(P(0, GAL, 0.02), P(L, GAL, 0.02), P(L, GAL + 1.0, 0.02), P(0, GAL + 1.0, 0.02))
      green.quad(P(L, GAL, -0.02), P(0, GAL, -0.02), P(0, GAL + 1.0, -0.02), P(L, GAL + 1.0, -0.02))
      // columns along it
      const n = Math.round(L / 6.5)
      for (let k = 0; k <= n; k++) {
        const c = P((L * k) / n, 0, -0.4)
        box(stone, null, c[0] - 0.35, c[1] - 0.35, c[0] + 0.35, c[1] + 0.35, 0, GAL - 0.7)
      }
    }
  }

  // ---- the Front St block: brick wings and the 1845 centre block ----
  {
    const y0 = YN - 0.2, y1 = 53.3
    const WING = 19.0
    // the west wing (the centre block stands at the Jarvis St end of the front)
    for (const [x0, x1] of [[-23.0, 6.0]]) {
      box(brick, metal, x0, y0, x1, y1, 0, WING)
      course(green, rectR(x0, y0, x1, y1), WING - 0.5, 0.5, 0.35)
      const a: XY = [x1, y1], b: XY = [x0, y1] // the Front St face
      const { L } = onWall(a, b)
      for (let k = 0; k < 5; k++) {
        const s = (L * (k + 0.5)) / 5
        arch(win, a, b, s - 1.6, s + 1.6, FRONT + 1.0, FRONT + 5.0, 8)
        arch(win, a, b, s - 1.1, s + 1.1, FRONT + 7.6, FRONT + 10.4, 0)
        arch(win, a, b, s - 1.1, s + 1.1, FRONT + 12.4, FRONT + 15.2, 0)
      }
    }
    // the side faces of the wings above the hall's eave: one window column each
    for (const [a, b] of [[[22.5, y0], [22.5, y1]], [[-23.0, y1], [-23.0, y0]]] as [XY, XY][]) {
      const { L } = onWall(a, b)
      for (const [z0, z1] of [[FRONT + 7.6, FRONT + 10.4], [FRONT + 12.4, FRONT + 15.2]]) arch(win, a, b, L / 2 - 1.0, L / 2 + 1.0, z0, z1, 0)
    }
    // the centre block: 16 m wide, a little proud, its gable to the street
    const cx0 = 6.0, cx1 = 22.5, cy1 = 54.0, cm = (cx0 + cx1) / 2
    box(brick, null, cx0, y0, cx1, cy1, 0, 24.0)
    gable(metal, brick, cx0, y0, cx1, cy1, 24.0, 28.0, 'y', 0.3, 0.3) // both gable ends: the back one shows over the hall roof
    // copper coping on the gable's edges
    bar(green, [cx0 - 0.1, cy1 + 0.15, 23.9], [cm, cy1 + 0.15, 28.1], 0.5, 0.4)
    bar(green, [cm, cy1 + 0.15, 28.1], [cx1 + 0.1, cy1 + 0.15, 23.9], 0.5, 0.4)
    const a: XY = [cx1, cy1], b: XY = [cx0, cy1]
    // rusticated stone ground floor, stone pilasters, sign band
    stone.quad([cx1 + 0.05, cy1 + 0.06, 0], [cx0 - 0.05, cy1 + 0.06, 0], [cx0 - 0.05, cy1 + 0.06, FRONT + 6.2], [cx1 + 0.05, cy1 + 0.06, FRONT + 6.2])
    for (const s of [0.4, 4.8, 11.7, 16.1]) {
      const { P } = onWall(a, b)
      const q = [P(s - 0.55, 0, 0), P(s + 0.55, 0, 0), P(s + 0.55, 0, 0.3), P(s - 0.55, 0, 0.3)]
      walls(stone, q.map(v => [v[0], v[1]] as XY).reverse(), FRONT + 6.2, FRONT + 15.2)
    }
    green.quad([cx1 - 0.6, cy1 + 0.1, FRONT + 15.6], [cx0 + 0.6, cy1 + 0.1, FRONT + 15.6], [cx0 + 0.6, cy1 + 0.1, FRONT + 17.4], [cx1 - 0.6, cy1 + 0.1, FRONT + 17.4])
    // three arches: the middle one larger; windows over them
    arch(win, a, b, 1.3, 4.1, FRONT + 0.2, FRONT + 3.6, 10, 0.12)
    arch(win, a, b, 6.05, 10.45, FRONT + 0.2, FRONT + 3.9, 10, 0.12)
    arch(win, a, b, 12.4, 15.2, FRONT + 0.2, FRONT + 3.6, 10, 0.12)
    for (const s of [2.7, 6.6, 9.9, 13.8]) {
      arch(win, a, b, s - 0.75, s + 0.75, FRONT + 7.6, FRONT + 10.2, 0)
      arch(win, a, b, s - 0.75, s + 0.75, FRONT + 11.6, FRONT + 14.2, 0)
    }
    // chimneys on the gable's shoulders
    box(brick, brick, cx0 + 2.0, 50.0, cx0 + 3.8, 51.8, 23.0, 31.0)
    box(brick, brick, cx1 - 4.0, 47.5, cx1 - 2.4, 49.1, 23.0, 30.0)
  }

  return [
    { part: brick, material: BRICK },
    { part: stone, material: STONE },
    { part: metal, material: METAL },
    { part: clad, material: CLAD },
    { part: green, material: GREEN },
    { part: win, material: WIN },
  ]
}

if (import.meta.main) {
  await writeModel('tor-st-lawrence-market.glb', 'St. Lawrence Market', [43.6486902, -79.3715537], 343, build(), 6500, 250_000)
}
