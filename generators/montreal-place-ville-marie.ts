/**
 * Place Ville Marie (1962, I. M. Pei & Associates with Henry N. Cobb and
 * Affleck, Desbarats, Dimakopoulos, Lebensold, Sise), Montréal —
 * procedural geometry, CC0-1.0, no textures.
 * bun generators/montreal-place-ville-marie.ts
 *
 * Map frame: x east, y north, z up, metres, turned to the city's street
 * grid; origin at the centroid of the OSM outline way/108457145
 * (45.5015826, -73.5686283). The tower's faces run at 34.5° / 124.5°, so
 * the catalog bearing is 34.5 and the cross is square to this frame.
 *
 * Identity: the cruciform tower — four equal arms, 25 m wide, 86 m tip to
 * tip — rising sheer and plain to a flat top; the silvery aluminium skin
 * with its fine grid of dark windows; the arm ends drawn to a shallow
 * point; the tall glazed lobby under the overhanging arms; the low stone
 * podium round its foot, whose roof is the plaza; the rotating
 * beacon on the roof.
 *
 * Evidence:
 * - OSM: the building outline way/108457145 (office, 46 levels, height
 *   188.1) is the 90 m square of the tower and the podium round its foot; the
 *   cross itself is building:part way/19898461 (height 174): arms ±12.5 m
 *   wide, ends at ±43 m, with shallow facets at the ends.
 * - Published (Wikipedia "Place Ville Marie"): 188 m, 47 floors, completed
 *   1962; the rotating beacon on the roof since 1962 (relit 2017).
 *   The 188 m of the published height and the outline's tag is taken for
 *   the top; the part's 174 m is not followed: the photos show the grid running
 *   to a thin plain band at the top (drawn from 184 m).
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   "1 Place Ville-Marie, Montreal, Canadá, 2017-08-11, DD 41" (Diego
 *   Delso, CC BY-SA 4.0; an arm end from the plaza: the overhang, the
 *   lobby's tall glazing and columns, the stone podium either side);
 *   "Place Ville Marie (Montreal)" (Quintin Soloviev, CC BY 4.0; two arms
 *   and the re-entrant corner from below, the arm ends' central crease);
 *   "Place Ville Marie, Montreal, Quebec (29954001272)" (Ken Lund, CC BY-SA
 *   2.0; at night: lit windows over the whole shaft);
 *   "Place Ville-Marie (Unsplash)" (Emile Séguin, CC0; a face from a
 *   neighbouring tower: the grid, the colour, the plain top);
 *   "Place Ville Marie" (Ancien et moderne, CC BY-SA 3.0);
 *   "Place Ville-Marie 001" (Jeangagnon, CC BY-SA 3.0; the plaza);
 *   "Középen a Place Ville Marie ... Fortepan 73763" (Fortepan, CC BY-SA
 *   3.0; the cross from a distance in the 1960s).
 * - Colour: the aluminium reads pale silver-grey (#c0c3c3 to #d0d2d0 in
 *   daylight photos), drawn a neutral #bcbebf; the glass dark grey
 *   (#5c6870, `window-2`) as it reads against the aluminium in the
 *   Unsplash view; the podium's granite pale warm grey, drawn #d8ccb8.
 *
 * Estimated: the lobby's height (about 13 m, three floors, from the Delso
 * photo against the arm's 25 m width) and inset; the window grouping (the
 * real facade has a narrow bay; drawn as panels two bays wide and three
 * floors high, with aluminium piers and spandrels between); the podium's
 * height (about 9 m over the street); the beacon housing's size.
 * Ground: Mapterhorn z15 is flat within a metre over the site (the plaza
 * over the mall), so the tower stands at y = 0.
 *
 * Night: windows glow (`window-2`), the lobby (`entrance`), the beacon
 * (`lamp`).
 *
 * Fix pass: the parapet now has its flat top between the bevel and the
 * roof well; a 0.6 m slot was open there, and the roof, its well and the
 * beacon touched nothing.
 *
 * Doubts: OSM's 174 m part height and the published 188 m disagree; the
 * podium is drawn as one plain stone block to the outline's square;
 * the arm-end crease is shallow and estimated from one photo.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'
import { bead } from './bridge-kit'

export const ID = 'montreal-place-ville-marie'
type XY = [number, number]

const A = 12.5, E = 43, TIP = 1.0          // arm half-width, end, end crease depth
const LOBBY = 13, OFFICE = 184, TOP = 188  // heights
const STOREY = 3.98

/** The cross, counter-clockwise from the south arm's west corner, with the arm ends drawn to a point. */
function cross(inset = 0): XY[] {
  const a = A - inset, e = E - inset, t = TIP
  const arm = (k: number): XY[] => {
    // The south arm, turned k quarter turns counter-clockwise.
    const pts: XY[] = [[-a, -a], [-a, -e], [0, -e - t], [a, -e], [a, -a]]
    const c = Math.cos((k * Math.PI) / 2), s = Math.sin((k * Math.PI) / 2)
    return pts.map(([x, y]) => [x * c - y * s, x * s + y * c] as XY)
  }
  const out: XY[] = []
  for (let k = 0; k < 4; k++) out.push(...arm(k).slice(0, 4)) // the arm's re-entrant corner is the next arm's first point
  return out
}

function walls(p: Part, r: XY[], z0: number, z1: number) {
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  }
}

/** Fan a cross ring (star-shaped about the origin) into a flat cap. */
function capStar(p: Part, r: XY[], z: number, up = true) {
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    if (up) p.tri([0, 0, z], [a[0], a[1], z], [b[0], b[1], z])
    else p.tri([0, 0, z], [b[0], b[1], z], [a[0], a[1], z])
  }
}

function box(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) {
  walls(p, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1)
  p.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
}

export function build(): Array<{ part: Part; material: MaterialSpec }> {
  const alu = new Part(), win = new Part(), lobby = new Part(), stone = new Part(), roof = new Part(), lamp = new Part()
  const outer = cross()

  // Shaft: from the top of the lobby to the roof, with a bevelled parapet.
  walls(alu, outer, LOBBY, TOP - 0.5)
  const lip = cross(0.5)
  for (let i = 0; i < outer.length; i++) {
    const a = outer[i], b = outer[(i + 1) % outer.length], c = lip[(i + 1) % lip.length], d = lip[i]
    alu.quad([a[0], a[1], TOP - 0.5], [b[0], b[1], TOP - 0.5], [c[0], c[1], TOP], [d[0], d[1], TOP])
  }
  const well = cross(1.1)
  walls(alu, [...well].reverse(), TOP - 1.2, TOP)
  // The parapet's flat top, from the bevel in to the roof well (an open
  // gap without it).
  for (let i = 0; i < lip.length; i++) {
    const a = lip[i], b = lip[(i + 1) % lip.length], c = well[(i + 1) % well.length], d = well[i]
    alu.quad([a[0], a[1], TOP], [b[0], b[1], TOP], [c[0], c[1], TOP], [d[0], d[1], TOP])
  }
  capStar(roof, well, TOP - 1.2)
  // The underside of the overhang over the lobby.
  capStar(alu, outer, LOBBY, false)

  // Window panels: on every face, groups two bays wide and three floors
  // high, set 0.05 m proud, with aluminium piers and spandrels between.
  for (let i = 0; i < outer.length; i++) {
    const a = outer[i], b = outer[(i + 1) % outer.length]
    const len = Math.hypot(b[0] - a[0], b[1] - a[1])
    const t: XY = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], n: XY = [t[1], -t[0]]
    const bays = Math.max(1, Math.round(len / 6.2)), pitch = len / bays, pier = 1.7
    for (let k = 0; k < bays; k++) {
      const s0 = k * pitch + pier / 2, s1 = (k + 1) * pitch - pier / 2
      for (let z = LOBBY + 1.0; z + 3 * STOREY <= OFFICE + 0.5; z += 3 * STOREY) {
        const z0 = z + 0.9, z1 = z + 3 * STOREY - 0.9
        const P = (s: number, zz: number): V3 => [a[0] + t[0] * s + n[0] * 0.05, a[1] + t[1] * s + n[1] * 0.05, zz]
        win.quad(P(s0, z0), P(s1, z0), P(s1, z1), P(s0, z1))
      }
    }
  }

  // Lobby: tall glazing set back under the arms, with the columns at the
  // arm ends and along the sides.
  const glassRing = cross(2.6)
  walls(lobby, glassRing, 0, LOBBY)
  for (let k = 0; k < 4; k++) {
    const c = Math.cos((k * Math.PI) / 2), s = Math.sin((k * Math.PI) / 2)
    const at = (x: number, y: number): XY => [x * c - y * s, x * s + y * c]
    for (const [x, y] of [[-A + 0.9, -E + 0.9], [A - 0.9, -E + 0.9], [-A + 0.9, -A - 14], [A - 0.9, -A - 14]] as XY[]) {
      const [px, py] = at(x, y)
      box(alu, px - 0.8, py - 0.8, px + 0.8, py + 0.8, 0, LOBBY)
    }
  }

  // The podium: one continuous low block of stone to the outline's 90 m
  // square, around the tower's foot (its top is the plaza), with the mall's
  // glazed entrances along its faces.
  const PH = 9, SX = 45, SY = 44.8
  walls(stone, [[-SX, -SY], [SX, -SY], [SX, SY], [-SX, SY]], 0, PH)
  // Its top: the square less the cross — four corner squares and the four
  // strips beyond the arm ends.
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    const x0 = Math.min(sx * A, sx * SX), x1 = Math.max(sx * A, sx * SX), y0 = Math.min(sy * A, sy * SY), y1 = Math.max(sy * A, sy * SY)
    roof.quad([x0, y0, PH], [x1, y0, PH], [x1, y1, PH], [x0, y1, PH])
  }
  for (let k = 0; k < 4; k++) {
    const c = Math.cos((k * Math.PI) / 2), q = Math.sin((k * Math.PI) / 2)
    const at = (x: number, y: number): V3 => [x * c - y * q, x * q + y * c, PH]
    roof.quad(at(-A, -SY), at(A, -SY), at(A, -E), at(-A, -E))
    // A stone coping band and the entrances' glazing on each face.
    const f = (x: number, z: number): V3 => { const [px, py] = [x * c - (-SY - 0.05) * q, x * q + (-SY - 0.05) * c]; return [px, py, z] }
    for (const [u0, u1] of [[-40, -16], [16, 40]]) win.quad(f(u0, 1.2), f(u1, 1.2), f(u1, 5.2), f(u0, 5.2))
  }

  // The rotating beacon: a drum on the roof with its lamp.
  const drum = (r: number, z0: number, z1: number) => {
    const n = 12, ring = Array.from({ length: n }, (_, i) => [r * Math.cos((2 * Math.PI * i) / n), r * Math.sin((2 * Math.PI * i) / n)] as XY)
    walls(alu, ring, z0, z1); capStar(roof, ring, z1)
  }
  drum(3.2, TOP - 1.2, TOP + 2.5)
  drum(1.6, TOP + 2.5, TOP + 4.5)
  bead(lamp, [0, 0, TOP + 5.4], 1.1)

  return [
    { part: alu, material: finish('pvm-aluminium', 0xbcbebf, 0.6) },
    { part: win, material: windowVariant(2, 0x5c6870) },
    { part: lobby, material: PALETTE.entrance },
    { part: stone, material: finish('pvm-granite', 0xd8ccb8) },
    { part: roof, material: PALETTE.roof },
    { part: lamp, material: { name: 'lamp', color: 0xd9dcdc } },
  ]
}

if (import.meta.main) {
  const parts = build()
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  const glb = writeGlb('Place Ville Marie', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
    bearing: 34.5, elevation: 0, height: TOP,
  })
  if (triangles > 5000 || glb.length > 250_000) throw new Error(`over budget: ${triangles} triangles, ${glb.length} bytes`)
  const out = new URL(`../models/${ID}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
