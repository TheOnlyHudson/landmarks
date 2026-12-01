/**
 * Edifício Martinelli (Giuseppe Martinelli; Vilmos Fillinger, 1924–1934),
 * Avenida São João 35, Centro, São Paulo: original procedural geometry,
 * CC0-1.0, no textures.
 *   bun generators/sao-paulo-martinelli.ts
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground
 * under the footprint. Anchor = OSM way/191607150's Nominatim centre,
 * lng -46.6352373, lat -23.5455242. Bearing 0: the plan is the OSM ring,
 * turned into metres about the anchor.
 *
 * Identity, in order: the great salmon-pink block, the first skyscraper in
 * São Paulo, its wings standing apart over deep light courts so that from
 * the street it reads as a row of towers; the vertical rhythm of window
 * bays between pink piers; the heavy base storeys under a cornice; the pale
 * attic storeys and red cornice under the steep dark pavilion roofs with
 * their dormers; the rooftop
 * villa (the "palacete" Martinelli built for his family) standing over the
 * middle.
 *
 * Evidence
 *  - Plan: OSM way/191607150 (building=yes, height 87.2, levels 30), every
 *    node: a long block with three wings on the south-west over light
 *    courts and shallow light wells on the north-east.
 *  - Heights: 105 m and 30 storeys (pt.wikipedia "Edifício Martinelli",
 *    "telhado 105 m"; 1934); OSM 87.2. Read here as: the main cornice at
 *    76 m (the red band), the towers' pavilion roofs to 87 m (OSM's
 *    87.2), the villa's belvedere to 105 m. Storey heights and the
 *    base cornice (8 storeys, 24 m) from m5, m18 and m24.
 *  - The map's terrain here is Mapterhorn z12 only (z13–z15 404) and
 *    rises about 20 m from the west end (the Anhangabaú side) to the east
 *    (Rua São Bento). y = 0 is the lowest ground; every height above is
 *    taken over the ground at the block's middle, which the terrain puts
 *    13 m above the west end (estimated), so the base is taller on the
 *    west, as the real building is over the valley.
 *  - The roof: m9 and m30 show the red cornice, the dark grey mansards
 *    with oval dormers, and the villa: a pink block with its own red
 *    cornice and mansard and a small belvedere on top (m9). Its plan is
 *    estimated (no aerial photo was found): 18 × 12 m in the middle of the
 *    block, turned with it.
 *  - Colour: the salmon pink of m24 and m5 (restored 2010s), pulled to the
 *    palette's lightness, #e6bcaa; the paler attic storeys #f1dccf (m24,
 *    m30); the cornice red #b86a55 (m30); the
 *    mansard slate grey #6e737b (m9, m30).
 *  - Photos (EVIDENCE):
 *    - m5 Mauro Cateb, "Edifício Martinelli - A.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Martinelli_-_A.jpg
 *    - m9 Diego Torres Silvestre from Sao Paulo, Brazil, "Martinelli Building (6965657403).jpg",
 *      CC BY 2.0. https://commons.wikimedia.org/wiki/File:Martinelli_Building_(6965657403).jpg
 *    - m18 "MARCO AURELIO ESPARZ…" (Panoramio), "Edifício Martinelli 05.jpg",
 *      CC BY-SA 3.0.
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Martinelli_05.jpg
 *    - m24 Wilfredor, "Edifício Martinelli, São Paulo (0001 103).jpg", CC0.
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Martinelli,_S%C3%A3o_Paulo_(0001_103).jpg
 *    - m30 Wilfredor, "Upper floors of the Edifício Martinelli, São
 *      Paulo.jpg", CC0. https://commons.wikimedia.org/wiki/File:Upper_floors_of_the_Edif%C3%ADcio_Martinelli,_S%C3%A3o_Paulo.jpg
 *    - m33 Werner Haberkorn / Fotolabor (Museu Paulista), "Prédio Martinelli
 *      e Banco do Estado", 1940s, public domain — the massing from the
 *      Anhangabaú. https://commons.wikimedia.org/wiki/File:Werner_Haberkorn_-_Pr%C3%A9dio_Martinelli_e_Banco_do_Estado_-_S%C3%A3o_Paulo_Fotolabor_1041.jpg
 *  No look-only sources. No commercial imagery. No lidar here.
 *
 * Invented or simplified: the mansard runs round the whole roof (the real
 * ones crown the wings and ends, with lower flat roofs between); the
 * finials, balustrades, arched attic windows and the clock are left out;
 * windows are grouped three storeys to a panel in each bay. Doubts: the
 * villa's plan and position; the absolute heights on the coarse, steep
 * terrain.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, capPoly, ccw, cornice, offset, save, wall } from './atl-flatiron-building'
import { face } from './phl-independence-hall'
import { gridGround } from './sao-paulo-copan'

const ID = 'sao-paulo-martinelli'
const NAME = 'Edifício Martinelli'
const ANCHOR = { lng: -46.6352373, lat: -23.5455242 }

/** OSM way/191607150 in metres about the anchor. */
const OSM: XY[] = [
  [-12.49, 24.90], [-15.56, 20.00], [-13.43, 18.67], [-10.48, 16.85], [-8.42, 15.56], [-5.24, 20.66], [-3.34,
  19.55], [-1.29, 18.35], [1.18, 16.91], [3.38, 15.63], [0.29, 10.71], [3.01, 9.01], [5.19, 7.65], [7.56,
  6.18], [10.77, 11.32], [14.08, 9.38], [16.77, 7.82], [19.14, 6.42], [15.81, 1.08], [18.21, -0.41], [20.66,
  -1.93], [22.91, -3.34], [26.37, 2.21], [29.47, 0.40], [35.72, -3.25], [36.25, -6.21], [33.73, -11.07],
  [29.47, -19.27], [25.74, -26.47], [23.51, -30.76], [11.01, -24.00], [15.20, -16.79], [8.24, -12.75], [3.93,
  -20.16], [-5.04, -15.32], [-0.69, -7.87], [-7.69, -3.79], [-12.14, -11.47], [-21.34, -6.50], [-15.25, 3.95],
  [-22.71, 8.28], [-33.13, 14.33], [-31.92, 16.72], [-30.41, 19.73], [-28.81, 22.94], [-27.32, 25.91],
  [-25.56, 29.40], [-24.01, 29.79], [-21.82, 30.34], [-14.48, 26.07],
]

/** Mapterhorn z12 under the site (`terrain.ts grid`, 10 m steps, -40 to 40, rows north to south). */
const TERRAIN = [
  [0.0, 3.7, 7.4, 11.1, 14.5, 17.6, 19.2, 20.0, 20.0],
  [1.5, 5.2, 8.9, 12.6, 16.1, 19.2, 21.0, 22.2, 22.6],
  [2.9, 6.6, 10.3, 14.1, 17.5, 20.6, 22.6, 24.1, 25.0],
  [3.7, 7.3, 10.9, 14.6, 18.1, 21.2, 23.4, 25.1, 26.3],
  [4.4, 7.9, 11.5, 15.1, 18.5, 21.7, 24.0, 25.9, 27.4],
  [5.0, 8.4, 11.9, 15.4, 18.6, 21.7, 24.2, 26.3, 27.9],
  [5.5, 8.9, 12.3, 15.7, 18.8, 21.7, 24.2, 26.3, 28.0],
  [6.0, 9.2, 12.6, 16.0, 18.9, 21.7, 24.0, 26.0, 27.7],
  [7.0, 10.0, 13.1, 16.3, 19.0, 21.6, 23.6, 25.4, 27.0],
]
const RAW = gridGround(TERRAIN, 40, 10, 0)
const LOW = Math.min(...OSM.map(RAW))
const ground = (p: XY) => Math.max(0, RAW(p) - LOW)

const LIFT = 13 // the block's middle stands 13 m over the west end on the map's ground
const BASE = LIFT + 24, CORNICE = LIFT + 76
/** The block's axes: its length runs to bearing 121°, its depth to 31°. */
const U: XY = [0.857, -0.515], VV: XY = [0.515, 0.857]

/** A closed ring without the nodes that lie within `tol` of the line through their neighbours. */
export function dropInline(ring: XY[], tol: number): XY[] {
  const r = [...ring]
  for (let changed = true; changed && r.length > 3;) {
    changed = false
    for (let i = 0; i < r.length; i++) {
      const a = r[(i - 1 + r.length) % r.length], p = r[i], b = r[(i + 1) % r.length]
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L > 0 && Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / L < tol) {
        r.splice(i, 1)
        changed = true
        break
      }
    }
  }
  return r
}

/** Window bays on the wall a→b (outside on the right), in three-storey bands on the building's own floor grid. */
function bays(p: Part, a: XY, b: XY, z0: number, z1: number, gnd: (p: XY) => number) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 3) return
  const t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [t[1], -t[0]]
  const margin = 0.9, n_ = Math.max(1, Math.round((L - 2 * margin) / 3.3)), w = (L - 2 * margin) / n_
  for (let k = 0; k < n_; k++) {
    const s0 = margin + k * w + 0.85, s1 = margin + (k + 1) * w - 0.85
    if (s1 - s0 < 0.6) continue
    const P = (s: number, z: number): V3 => [a[0] + t[0] * s + n[0] * 0.06, a[1] + t[1] * s + n[1] * 0.06, z]
    const g = Math.max(gnd([a[0] + t[0] * s0, a[1] + t[1] * s0]), gnd([a[0] + t[0] * s1, a[1] + t[1] * s1]))
    for (let z = z0 + 1.2; z + 3 <= z1; z += 9.9) {
      const za = z, zb = Math.min(z + 7.8, z1)
      if (za < g + 2.5) continue // below the street here
      p.quad(P(s0, za), P(s1, za), P(s1, zb), P(s0, zb))
    }
  }
}

/** A mansard round a ring: from `z0` up to `z1`, stepping in by `inset`, oval dormers as flush panels. */
function mansard(slate: Part, top: Part, win: Part, ring: XY[], z0: number, z1: number, inset: number, cap = true) {
  const inner = offset(ring, -inset)
  for (let i = 0; i < ring.length; i++) {
    const j = (i + 1) % ring.length
    const b0: V3 = [ring[i][0], ring[i][1], z0], b1: V3 = [ring[j][0], ring[j][1], z0]
    const t0: V3 = [inner[i][0], inner[i][1], z1], t1: V3 = [inner[j][0], inner[j][1], z1]
    slate.quad(b0, b1, t1, t0)
    const L = Math.hypot(ring[j][0] - ring[i][0], ring[j][1] - ring[i][1])
    const n = Math.round(L / 3.3)
    if (n < 1 || L < 3) continue
    // the slope's outward normal, to lift the dormer off it
    const e: V3 = [b1[0] - b0[0], b1[1] - b0[1], 0], up: V3 = [t0[0] - b0[0], t0[1] - b0[1], t0[2] - b0[2]]
    const nn: V3 = [e[1] * up[2] - e[2] * up[1], e[2] * up[0] - e[0] * up[2], e[0] * up[1] - e[1] * up[0]]
    const nl = Math.hypot(...nn), off: V3 = [nn[0] / nl * 0.06, nn[1] / nl * 0.06, nn[2] / nl * 0.06]
    const P = (s: number, h: number): V3 => {
      const lo: V3 = [b0[0] + (b1[0] - b0[0]) * s, b0[1] + (b1[1] - b0[1]) * s, z0]
      const hi: V3 = [t0[0] + (t1[0] - t0[0]) * s, t0[1] + (t1[1] - t0[1]) * s, z1]
      return [lo[0] + (hi[0] - lo[0]) * h + off[0], lo[1] + (hi[1] - lo[1]) * h + off[1], lo[2] + (hi[2] - lo[2]) * h + off[2]]
    }
    for (let k = 0; k < n; k++) {
      const c = (k + 0.5) / n, hw = 0.55 / L
      // an upright oval as a hexagon
      const pts = [P(c - hw, 0.3), P(c, 0.18), P(c + hw, 0.3), P(c + hw, 0.62), P(c, 0.74), P(c - hw, 0.62)]
      for (let q = 1; q < pts.length - 1; q++) win.tri(pts[0], pts[q], pts[q + 1])
    }
  }
  if (cap) capPoly(top, inner, z1, true)
}

/** Plan point from the block's own axes: u along bearing 121°, v along 31°. */
const uv = (u: number, v: number): XY => [u * U[0] + v * VV[0], u * U[1] + v * VV[1]]
const rectUV = (u0: number, u1: number, v0: number, v1: number): XY[] => ccw([uv(u0, v0), uv(u1, v0), uv(u1, v1), uv(u0, v1)])

/**
 * The four towers the block rises in, read off the OSM ring in the block's
 * axes: the west end, and three wings running right through it, each with
 * its own pavilion roof (m24, m5).
 */
const TOWERS: [number, number, number, number][] = [
  [-37, -23.6, -4.7, 14.9],
  [-15.1, -4.5, -16.4, 15.1],
  [3.5, 13.6, -15.5, 15.3],
  [21.6, 36, -14.9, 15.5],
]

/** A hipped roof over a rectangle in the block's axes, its ridge along the longer side. */
function hip(p: Part, u0: number, u1: number, v0: number, v1: number, z: number, rise: number) {
  const du = u1 - u0, dv = v1 - v0, cu = (u0 + u1) / 2, cv = (v0 + v1) / 2, r = Math.abs(du - dv) / 2
  const at = (u: number, v: number, h: number): V3 => [...uv(u, v), h] as V3
  const A = du >= dv ? at(cu - r, cv, z + rise) : at(cu, cv - r, z + rise)
  const B = du >= dv ? at(cu + r, cv, z + rise) : at(cu, cv + r, z + rise)
  const c00 = at(u0, v0, z), c10 = at(u1, v0, z), c11 = at(u1, v1, z), c01 = at(u0, v1, z)
  const n = (du0: number, dv0: number): V3 => [...uv(du0, dv0), 1] as V3
  if (du >= dv) {
    face(p, [c00, c10, B, A], n(0, -1)); face(p, [c11, c01, A, B], n(0, 1))
    face(p, [c10, c11, B], n(1, 0)); face(p, [c01, c00, A], n(-1, 0))
  } else {
    face(p, [c10, c11, B, A], n(1, 0)); face(p, [c01, c00, A, B], n(-1, 0))
    face(p, [c00, c10, A], n(0, -1)); face(p, [c11, c01, B], n(0, 1))
  }
}

function build() {
  const pink = new Part(), win = new Part(), red = new Part(), slate = new Part(), roof = new Part(), attic = new Part()

  const ring = ccw(dropInline(OSM, 0.3)) // OSM's in-line nodes merged, so each wall is one face
  wall(pink, ring, 0, CORNICE - 9)
  wall(attic, ring, CORNICE - 9, CORNICE) // the pale attic storeys under the cornice (m24, m30)
  cornice(pink, ring, BASE, 1.2, 0.5, pink) // over the base storeys
  for (let i = 0; i < ring.length; i++) bays(win, ring[i], ring[(i + 1) % ring.length], 0, CORNICE - 1, ground)
  cornice(red, ring, CORNICE, 1.6, 0.7, roof) // the red cornice; the low roofs between the towers are flat

  // --- The towers' pavilion roofs: a steep mansard with oval dormers, then a hip.
  const Z0 = CORNICE + 1.6, ZM = Z0 + 4.5
  TOWERS.forEach(([u0, u1, v0, v1], k) => {
    if (k === 2) return // the middle wing carries the villa
    mansard(slate, roof, win, rectUV(u0 - 0.2, u1 + 0.2, v0 - 0.2, v1 + 0.2), Z0, ZM, 1.4, false)
    hip(slate, u0 + 1.2, u1 - 1.2, v0 + 1.2, v1 - 1.2, ZM, Math.min(u1 - u0, v1 - v0) * 0.65)
  })

  // --- The villa on the middle wing: two pink stages, each under a red
  // cornice, a mansard, and a belvedere with a pointed roof (m9).
  const [u0, u1, v0, v1] = TOWERS[2]
  const st1 = rectUV(u0 + 0.6, u1 - 0.6, v0 + 3, v1 - 3), S1 = LIFT + 86
  wall(pink, st1, Z0 - 0.5, S1)
  for (let i = 0; i < st1.length; i++) bays(win, st1[i], st1[(i + 1) % st1.length], Z0 - 2, S1 - 0.5, () => 0)
  cornice(red, st1, S1, 1.2, 0.5, roof)
  const st2 = rectUV(u0 + 2, u1 - 2, v0 + 8, v1 - 8), S2 = LIFT + 93
  wall(pink, st2, S1 + 1.2, S2)
  for (let i = 0; i < st2.length; i++) bays(win, st2[i], st2[(i + 1) % st2.length], S1 - 0.3, S2 - 0.5, () => 0)
  cornice(red, st2, S2, 1.2, 0.5, roof)
  mansard(slate, roof, win, offset(st2, 0.3), S2 + 1.2, S2 + 4.5, 1.4, true)
  const bu = (u0 + u1) / 2, bv = (v0 + v1) / 2
  const bel = rectUV(bu - 2.6, bu + 2.6, bv - 2.6, bv + 2.6)
  wall(pink, bel, S2 + 4.5, LIFT + 101)
  cornice(red, bel, LIFT + 101, 0.6, 0.35, roof)
  hip(slate, bu - 2.95, bu + 2.95, bv - 2.95, bv + 2.95, LIFT + 101.6, 3.4) // to 105 m

  return [
    { part: pink, material: finish('martinelli-pink', 0xe6bcaa) },
    { part: win, material: PALETTE.window },
    { part: red, material: finish('martinelli-cornice', 0xb86a55) },
    { part: slate, material: finish('martinelli-mansard', 0x6e737b) },
    { part: roof, material: PALETTE.roof },
    { part: attic, material: finish('martinelli-attic', 0xf1dccf) },
  ]
}

if (import.meta.main) await save(ID, NAME, build(), { anchor: ANCHOR, bearing: 0 }, 6500)
