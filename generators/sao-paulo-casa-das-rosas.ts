/**
 * Casa das Rosas — Espaço Haroldo de Campos de Poesia e Literatura,
 * Avenida Paulista 37, São Paulo: the mansion Ramos de Azevedo's office
 * designed (1928–1935) for his daughter, one of the last houses left on
 * the avenue, in its rose garden under the towers.
 *
 * Frame: built turned to bearing 43, so +x runs along Avenida Paulista
 * towards the south-east and +y faces the avenue (north-east).
 *
 * Sources:
 *  - OSM way/301601819 (the outline, 9.3 m). The plan is drawn on it: the
 *    main block, the corner pavilion standing forward on the avenue at its
 *    south-east end, the veranda along the front and the west side, the
 *    east bay and the service wing at the back.
 *  - Published: basement, ground floor, upper floor and attic; slate
 *    roofs, verandas on the ground floor and open terraces with pierced
 *    balustrades over them (pt.wikipedia, "Casa das Rosas").
 *  - Photos (Wikimedia Commons, all evidence):
 *    Casa_das_Rosas_fachada.jpg (Nancy Keiko, CC BY-SA 4.0), the avenue
 *    front with the pavilion on the left;
 *    Casa_das_Rosas_na_Avenida_Paulista.jpg and
 *    Casa_das_Rosas_vista_Lateral_em_2025.jpg (Boaventuravinicius, CC BY
 *    4.0), the front and the west side;
 *    Casa_das_Rosas_from_the_front_right_side.jpg and
 *    Casa_das_Rosas_from_the_Paulista_Cultural_Park's_Garden.jpg (João Z,
 *    CC BY-SA 4.0), the veranda's columns and the garden front;
 *    Casa_das_Rosas_seen_from_Avenida_Paulista,_São_Paulo.jpg (Wilfredor,
 *    CC BY-SA 4.0), the pavilion from the east;
 *    Casa_das_rosas_telhado.jpg (Cassio Sabacão, CC BY 4.0), the slate
 *    mansards and dormers;
 *    CASA_DAS_ROSAS_01.jpg (Renato Santiago Rodrigues, CC BY-SA 4.0), the
 *    side veranda and steps.
 *  - Estimated from the photos (no lidar here; OSM's 9.3 m is about the
 *    main cornice): the raised ground floor (1.2 m), the cornice at 10 m,
 *    the main mansard to 13.3 m, the pavilion's walls to 11.5 m and its
 *    steep roof to 17 m, the veranda's terrace at 6 m, the dormers.
 *  - No look-only sources.
 *
 * Colours: pale beige render and stone as palette `stone`, the cornices,
 * balustrades and columns as `trim`, the weathered brown-grey slate of the mansards,
 * the grey granite plinth.
 *
 * Night: the windows glow; the house is otherwise unlit.
 *
 * Left out: the pierced balustrade patterns (drawn as solid low walls),
 * the window surrounds and shutters, the iron crest on the pavilion roof,
 * the garden, the railings and gate piers on the avenue.
 *
 * Doubts: every height (above); the rear service wing is drawn plain
 * from the outline, no photo shows it well.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cap, inset, panel, rect, save, walls, type XY } from './chi-aon-center'

const ID = 'sao-paulo-casa-das-rosas'
const NAME = 'Casa das Rosas'
const ANCHOR: [number, number] = [-46.6451964, -23.5711268]
const BEARING = 43

const ZB = 1.2, ZC = 10 // ground floor level, main cornice

/** A mansard over ring r from z0: a steep lower slope in by d0 over h0, then a low upper slope in by d1 over h1. */
function mansard(slate: Part, top: Part, r: XY[], z0: number, d0: number, h0: number, d1: number, h1: number) {
  const a = inset(r, d0), b = inset(r, d0 + d1)
  walls(slate, r, z0, z0 + h0, a)
  walls(slate, a, z0 + h0, z0 + h0 + h1, b)
  cap(top, b, z0 + h0 + h1)
}

/** Window panels on each wall of ring r longer than minLen: n per wall, w wide, z0–z1. */
function windows(win: Part, r: XY[], z0: number, z1: number, w = 1.3, gap = 3.2, minLen = 3) {
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < minLen) continue
    const n = Math.max(1, Math.floor(L / gap)), step = L / n
    for (let k = 0; k < n; k++) panel(win, a, b, step * (k + 0.5) - w / 2, step * (k + 0.5) + w / 2, z0, z1, 0.05)
  }
}

export function build() {
  const stone = new Part(), trim = new Part(), slate = new Part(), win = new Part(), granite = new Part(), roof = new Part()

  // --- Main block, behind the veranda.
  const body = rect(-8.6, -6.0, 6.3, 13.5)
  walls(granite, body, 0, ZB)
  walls(stone, body, ZB, ZC - 0.7)
  block(trim, trim, inset(body, -0.35), ZC - 0.7, ZC, 0.2) // cornice
  mansard(slate, roof, body, ZC, 0.7, 2.9, 1.3, 0.4)
  windows(win, body, ZB + 1.0, ZB + 3.6)
  windows(win, body, ZB + 4.7, ZB + 7.3)
  // dormers on the mansard's avenue and west slopes
  for (const x of [-5.5, -1.5]) {
    block(stone, slate, rect(x - 1.1, 11.4, x + 1.1, 13.1), ZC, ZC + 3.0, 0.4)
    panel(win, [x + 1.1, 13.1], [x - 1.1, 13.1], 0.45, 1.75, ZC + 0.5, ZC + 2.3, 0.05)
  }

  // --- The corner pavilion on the avenue, its steep slate roof.
  const pav = rect(-0.5, 10.5, 6.3, 17.6)
  walls(granite, pav, 0, ZB)
  walls(stone, pav, ZB, 11.5 - 0.7)
  block(trim, trim, inset(pav, -0.35), 11.5 - 0.7, 11.5, 0.2)
  mansard(slate, roof, pav, 11.5, 1.0, 4.6, 1.3, 0.9)
  windows(win, pav, ZB + 1.0, ZB + 3.6, 1.4, 3.2)
  windows(win, pav, ZB + 4.7, ZB + 7.6, 1.4, 3.2)
  // balcony on the pavilion's avenue face
  block(trim, trim, rect(0.8, 17.6, 5.0, 18.6), ZB + 4.2, ZB + 5.2, 0.15)
  // a dormer on the pavilion roof's avenue face, standing out of the steep slope
  block(stone, slate, rect(2.0, 16.0, 3.8, 17.4), 12.0, 14.8, 0.3)
  panel(win, [3.8, 17.4], [2.0, 17.4], 0.35, 1.45, 12.5, 14.2, 0.05)

  // --- The veranda: columns, the terrace slab, its balustrade; along the front and the west side.
  const ver: [XY[], XY[]][] = [
    [rect(-11.6, 13.5, -0.5, 16.6), []],
    [rect(-11.6, 0.0, -8.6, 13.5), []],
  ]
  for (const [r] of ver) {
    walls(granite, r, 0, ZB)
    cap(granite, r, ZB)
    block(trim, roof, r, 5.4, 6.1, 0.15)
    cap(trim, r, 5.4, false)
    // balustrade on the open edges
    const [x0, y0] = r[0], [x1, y1] = r[2]
    const bal = (a: XY, b: XY) => {
      const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L * 0.25, ny = dx / L * 0.25
      walls(trim, [[a[0] - nx, a[1] - ny], [b[0] - nx, b[1] - ny], [b[0] + nx, b[1] + ny], [a[0] + nx, a[1] + ny]] as XY[], 6.1, 7.0)
      cap(trim, [[a[0] - nx, a[1] - ny], [b[0] - nx, b[1] - ny], [b[0] + nx, b[1] + ny], [a[0] + nx, a[1] + ny]] as XY[], 7.0)
    }
    if (y1 > 15) bal([x0 + 0.25, y1 - 0.25], [x1, y1 - 0.25])
    bal([x0 + 0.25, y0 + 0.25], [x0 + 0.25, y1 - 0.25])
    // columns
    const cols: XY[] = []
    for (let k = 0; k <= 3; k++) {
      if (y1 > 15) cols.push([x0 + 0.6 + k * (x1 - x0 - 1) / 3, y1 - 0.6])
      else if (k < 3) cols.push([x0 + 0.6, y0 + 0.6 + k * (y1 - y0 - 1.2) / 3]) // the last one is the front's corner column
    }
    for (const [cx, cy] of cols) walls(trim, rect(cx - 0.3, cy - 0.3, cx + 0.3, cy + 0.3), ZB, 5.4)
  }
  // the steps up from the garden to the front veranda
  block(granite, granite, rect(-7.5, 16.6, -4.0, 18.2), 0, ZB * 0.5, 0.05)

  // --- The east bay: one storey with a balcony over it.
  const bay = rect(6.3, 1.8, 10.0, 6.9)
  walls(granite, bay, 0, ZB)
  walls(stone, bay, ZB, 5.6)
  block(trim, roof, bay, 5.6, 6.3, 0.15)
  windows(win, bay, ZB + 1.0, ZB + 3.6, 1.3, 2.6)

  // --- The service wing at the back.
  const back = rect(-4.8, -14.6, 7.0, -6.0)
  walls(granite, back, 0, ZB)
  walls(stone, back, ZB, 7.6)
  block(trim, trim, inset(back, -0.25), 7.6, 8.0, 0.15)
  mansard(slate, roof, back, 8.0, 0.6, 2.2, 1.0, 0.3)
  windows(win, back, ZB + 1.0, ZB + 3.4, 1.2, 3.2)
  windows(win, back, ZB + 4.2, ZB + 6.2, 1.2, 3.2)

  return [
    { part: stone, material: { ...PALETTE.stone, color: 0xece0c8 } },
    { part: trim, material: PALETTE.trim },
    { part: slate, material: finish('cr-slate', 0x716b67) },
    { part: win, material: { ...PALETTE.window, color: 0x6a6f74 } },
    { part: granite, material: finish('cr-granite', 0xa9a69f) },
    { part: roof, material: PALETTE.roof },
  ]
}

if (import.meta.main) await save(ID, NAME, ANCHOR, BEARING, build() as any, 5000)
