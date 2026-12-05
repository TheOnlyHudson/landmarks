/**
 * Sharp Centre for Design, OCAD University, Toronto (100 McCaul St; Alsop
 * Architects with Robbie/Young + Wright, 2004) — procedural geometry,
 * CC0-1.0.
 * bun generators/tor-sharp-centre-for-design.ts
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * centroid of OSM way/27616814 (43.6529560, -79.3911837), turned to bearing
 * 343 so the box's long sides run along y (McCaul St lies to the -x side).
 *
 * Identity, in order: the white "tabletop" box, two tall storeys, held high
 * in the air; its bold black pixel-check pattern of big squares (and a few
 * window squares) on every face and on the underside; the multicoloured
 * steel legs in leaning pairs (black, purple, white, yellow, red); the
 * broad red stair tube running up at a slant from the old building into the
 * box's belly; the dark elevator core that carries the box's north end.
 *
 * Evidence
 *  - plan: OSM way/27616814 (the box, 86 x 31.6 m; published 84 x 31 m) and the two cores inside
 *    OCAD's main building, way/961216772 (13 x 6 m, the elevator core under
 *    the box's north half) and way/961216771 (6 x 8 m, at the main
 *    building's south end, where the red stair lands), both tagged 26 m.
 *    The older OCAD main building (way/225377144, a separate outline) is
 *    left to the map, as is the Victorian house beside it.
 *  - heights: the underside at 26 m is published (Wikipedia, "Sharp Centre
 *    for Design": the box raised 26 m above the ground on 12 steel legs).
 *    The box's depth is photo-scaled at 12 m (26-38 m): its end face is
 *    0.38-0.40 times as tall as it is wide (31.6 m) in Vågen's and
 *    Taxiarchos228's views, and its side stands 11.5 m or more against the
 *    four-storey main building in Mark's. OSM's 19-26 m is contradicted by
 *    every photo. The cores run up to the underside (OSM 26 m).
 *  - legs: six leaning pairs, their colours and how they splay from the
 *    photos (Vågen's from the north on McCaul; Mark's from Grange Park to
 *    the south; Mason's and Diestel's from below); foot positions estimated
 *    (no plan of them is published). The red stair's run is estimated from
 *    Mark's and Mason's views.
 *  - the pattern: squares on a 2.2 m module, single and doubled (bolder than the real ~1.5 m pixels, so they read at phone size), about a
 *    quarter of the surface black and a few glazed; a deterministic
 *    scatter with the photos' density, not the real layout square by square.
 *  - colours: box white (slightly warm), squares near-black (charcoal, the
 *    darkest the palette allows), legs and stair painted in their photo
 *    colours.
 *
 * Terrain (Mapterhorn) falls ~1.5 m from north-west to south-east over the
 * site; the legs and cores run to y 0 and the box itself is far above it.
 *
 * Night: the box is floodlit white-blue from below (Shawn M.'s and
 * Taxiarchos228's night views); its window squares glow.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Sharp Centre for Design August 2017 01.jpg, Arild Vågen, CC BY-SA 4.0
 *  - OCAD University - Toronto (26470705138).jpg, Mark, CC BY 2.0 (south)
 *  - Sharp Centre for Design, Toronto (4826996718).jpg, John Mason, CC BY 2.0
 *  - Sharp Center for Design with CN Tower (9162211250).jpg, Richie Diesterheft, CC BY 2.0
 *  - Sharp Centre for Design.jpg, Shawn M. Kent, CC BY-SA 4.0 (night)
 *  - Toronto - ON - Ontario College of Art & Design V1.jpg, Taxiarchos228,
 *    CC BY 3.0 (night)
 * No commercial imagery, no 3D tiles, no 3D city model; no lidar in Canada.
 *
 * Doubts: leg feet and the stair's ends are estimated from oblique photos;
 * the blue and light-blue legs are drawn in the purple or black of their
 * pairs (six materials); the square pattern is representative, not traced.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, walls, cap, writeModel } from './tor-old-city-hall'

const UNDER = 26, TOP = 38
const X0 = -15.8, X1 = 15.8, Y0 = -43.05, Y1 = 43.05

const glow = (p: V3, n: V3) => (p[2] > UNDER - 0.5 && n[2] < -0.5 ? 1 : p[2] > UNDER - 0.5 ? 0.55 : 0.2)
const WHITE = { ...finish('sharp-white', 0xf3f1ec), floodlight: glow }
const BLACK = finish('sharp-black', 0x4a4f57)
const RED = finish('sharp-red', 0xc9443a)
const YELLOW = finish('sharp-yellow', 0xe6b93a)
const PURPLE = finish('sharp-purple', 0x7a4d92)
const WIN = PALETTE.window

/** A deterministic scatter (mulberry32), one stream per face. */
function stream(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** A tube of `seg` sides, radius r, from A to B (a leg). */
function tube(p: Part, A: V3, B: V3, r: number, seg = 8) {
  const d: V3 = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], l = Math.hypot(...d)
  const u: V3 = [d[0] / l, d[1] / l, d[2] / l]
  let s: V3 = Math.abs(u[2]) < 0.9 ? [-u[1], u[0], 0] : [1, 0, 0]
  const sl = Math.hypot(...s); s = [s[0] / sl, s[1] / sl, s[2] / sl]
  const t: V3 = [u[1] * s[2] - u[2] * s[1], u[2] * s[0] - u[0] * s[2], u[0] * s[1] - u[1] * s[0]]
  const at = (P: V3, k: number): V3 => { const a = (k / seg) * 2 * Math.PI; return [P[0] + r * (Math.cos(a) * s[0] + Math.sin(a) * t[0]), P[1] + r * (Math.cos(a) * s[1] + Math.sin(a) * t[1]), P[2] + r * (Math.cos(a) * s[2] + Math.sin(a) * t[2])] }
  const nrm = (k: number): V3 => { const a = (k / seg) * 2 * Math.PI; return [Math.cos(a) * s[0] + Math.sin(a) * t[0], Math.cos(a) * s[1] + Math.sin(a) * t[1], Math.cos(a) * s[2] + Math.sin(a) * t[2]] }
  for (let k = 0; k < seg; k++) {
    const a0 = at(A, k), a1 = at(A, k + 1), b0 = at(B, k), b1 = at(B, k + 1)
    p.tri(a0, a1, b1, undefined, undefined, undefined, [nrm(k), nrm(k + 1), nrm(k + 1)])
    p.tri(a0, b1, b0, undefined, undefined, undefined, [nrm(k), nrm(k + 1), nrm(k)])
  }
}

/**
 * The pixel pattern on one face: a face spanned from origin O by unit
 * vectors U (along) and V (across), L x H metres, the outward normal N.
 * Cells of `m` metres; some squares doubled to 2 x 2 cells.
 */
function pattern(black: Part, win: Part, f: number, O: V3, U: V3, V: V3, N: V3, L: number, H: number, m: number, density: number, glazed: number, margin = 0.35) {
  const ni = Math.floor((L - 2 * margin) / m), nj = Math.floor((H - 2 * margin) / m)
  const o0 = (L - ni * m) / 2, p0 = (H - nj * m) / 2
  const used = new Set<string>(), rnd = stream(f * 7919 + 17)
  const P = (s: number, t: number): V3 => [O[0] + U[0] * s + V[0] * t + N[0] * 0.05, O[1] + U[1] * s + V[1] * t + N[1] * 0.05, O[2] + U[2] * s + V[2] * t + N[2] * 0.05]
  const sq = (p: Part, s0: number, t0: number, w: number) => p.quad(P(s0, t0), P(s0 + w, t0), P(s0 + w, t0 + w), P(s0, t0 + w))
  for (let i = 0; i < ni; i++) for (let j = 0; j < nj; j++) {
    const r = rnd()
    if (used.has(`${i},${j}`)) continue
    const s0 = o0 + i * m, t0 = p0 + j * m
    if (r < density * 0.25 && i + 1 < ni && j + 1 < nj && ![`${i + 1},${j}`, `${i},${j + 1}`, `${i + 1},${j + 1}`].some(k => used.has(k))) {
      // a doubled square
      used.add(`${i + 1},${j}`); used.add(`${i},${j + 1}`); used.add(`${i + 1},${j + 1}`)
      sq(black, s0 + 0.1, t0 + 0.1, 2 * m - 0.2)
    } else if (r < density) sq(black, s0 + 0.12, t0 + 0.12, m - 0.24)
    else if (r < density + glazed) sq(win, s0 + 0.12, t0 + 0.12, m - 0.24)
  }
}

function build() {
  const white = new Part(), black = new Part(), red = new Part(), yellow = new Part(), purple = new Part(), win = new Part()

  // ---- the box: white walls, underside and roof, with bevelled edges ----
  const b = 0.5
  const ring: XY[] = [[X0 + b, Y0], [X1 - b, Y0], [X1, Y0 + b], [X1, Y1 - b], [X1 - b, Y1], [X0 + b, Y1], [X0, Y1 - b], [X0, Y0 + b]]
  walls(white, ring, UNDER, TOP)
  cap(white, ring, UNDER, false)
  cap(white, ring, TOP)

  // ---- the pattern on all four faces and the underside ----
  const M = 2.2, H = TOP - UNDER
  pattern(black, win, 1, [X1, Y0 + b, UNDER], [0, 1, 0], [0, 0, 1], [1, 0, 0], Y1 - Y0 - 2 * b, H, M, 0.42, 0.1)
  pattern(black, win, 2, [X0, Y1 - b, UNDER], [0, -1, 0], [0, 0, 1], [-1, 0, 0], Y1 - Y0 - 2 * b, H, M, 0.42, 0.1)
  pattern(black, win, 3, [X0 + b, Y0, UNDER], [1, 0, 0], [0, 0, 1], [0, -1, 0], X1 - X0 - 2 * b, H, M, 0.42, 0.1)
  pattern(black, win, 4, [X1 - b, Y1, UNDER], [-1, 0, 0], [0, 0, 1], [0, 1, 0], X1 - X0 - 2 * b, H, M, 0.42, 0.1)
  pattern(black, win, 5, [X0, Y0 + b, UNDER], [0, 1, 0], [1, 0, 0], [0, 0, -1], Y1 - Y0 - 2 * b, X1 - X0, M, 0.36, 0)

  // ---- the elevator core under the north half, and the stair's landing core ----
  {
    const core: XY[] = [[-3.7, 19.0], [9.3, 18.9], [9.4, 24.9], [-3.6, 25.1]]
    walls(black, core, 0, UNDER)
    const land: XY[] = [[6.7, -8.2], [12.5, -8.2], [12.5, -0.3], [6.7, -0.3]]
    walls(black, land, 0, UNDER)
  }

  // ---- the red stair: a broad tube from the main building's roof into the box ----
  {
    const w = 2.6, h = 2.0 // its section
    const A: V3 = [4.0, -6.5, 15.5], B: V3 = [-6.0, -26.0, UNDER + 0.2]
    const d: V3 = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], l = Math.hypot(...d), u: V3 = [d[0] / l, d[1] / l, d[2] / l]
    const s: V3 = [-u[1] / Math.hypot(u[0], u[1]), u[0] / Math.hypot(u[0], u[1]), 0]
    const t: V3 = [u[1] * s[2] - u[2] * s[1], u[2] * s[0] - u[0] * s[2], u[0] * s[1] - u[1] * s[0]]
    const C = (P: V3, a: number, c: number): V3 => [P[0] + s[0] * a * w / 2 + t[0] * c * h / 2, P[1] + s[1] * a * w / 2 + t[1] * c * h / 2, P[2] + s[2] * a * w / 2 + t[2] * c * h / 2]
    const r0 = [C(A, 1, 1), C(A, -1, 1), C(A, -1, -1), C(A, 1, -1)], r1 = [C(B, 1, 1), C(B, -1, 1), C(B, -1, -1), C(B, 1, -1)]
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; red.quad(r0[j], r0[i], r1[i], r1[j]) }
    red.quad(r0[3], r0[2], r0[1], r0[0])
  }

  // ---- the legs: six leaning pairs, each from one foot splaying up to the underside ----
  const R = 0.55
  const legs: [XY, XY, XY, Part, Part][] = [
    // foot, top of first leg, top of second leg, their colours; south and
    // middle of the box, then along its McCaul St (east) edge
    [[-11.0, -35.0], [-14.0, -41.0], [-8.0, -28.0], black, black],
    [[-11.0, -17.0], [-14.0, -22.0], [-8.5, -11.0], purple, black],
    [[3.0, -34.0], [0.0, -40.5], [6.0, -28.0], black, white],
    [[14.0, -30.0], [14.8, -37.0], [13.5, -23.0], purple, red],
    [[14.2, -5.0], [15.0, -11.0], [13.6, 1.0], yellow, yellow],
    [[14.2, 22.0], [15.0, 16.0], [13.6, 28.0], black, purple],
  ]
  for (const [f, a, c, pa, pc] of legs) {
    tube(pa, [f[0], f[1], 0], [a[0], a[1], UNDER + 0.3], R)
    tube(pc, [f[0], f[1], 0], [c[0], c[1], UNDER + 0.3], R)
  }

  // the legs' round ends dip a little below the ground where they lean: cut them off at y 0
  for (const p of [white, black, red, yellow, purple, win]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i])

  return [
    { part: white, material: WHITE },
    { part: black, material: BLACK },
    { part: win, material: WIN },
    { part: red, material: RED },
    { part: yellow, material: YELLOW },
    { part: purple, material: PURPLE },
  ]
}

if (import.meta.main) {
  await writeModel('tor-sharp-centre-for-design.glb', 'Sharp Centre for Design', [43.652956, -79.3911837], 343, build(), 5000, 250_000)
}
