/**
 * St Mark's Campanile (Campanile di San Marco), Venice, with Sansovino's
 * Loggetta at its foot: procedural, CC0-1.0, no textures.
 *   bun generators/venice-st-marks-campanile.ts
 * writes models/venice-st-marks-campanile.glb (low) and
 * models/venice-st-marks-campanile.detail.glb (detail, drawn from z16).
 * Uses the kit exported by venice-st-marks-basilica.ts.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 340.2 (the
 * shaft's faces, from OSM). Origin: the centroid of the OSM outline
 * way/252637693 at 12.3390440, 45.4340365. The shaft's centre is at
 * (0.2, 0); the Loggetta stands against its east face (+x).
 *
 * Modelled: the stepped plinth; the 12 m square brick shaft to 50 m with its
 * corner pilasters, three lesenes and four recessed bays a face, the column
 * of small arched windows in white frames; the white arcaded band (four
 * blind round arches a face) and its cornice; the white belfry with four
 * round-arched openings a face cut right through, the dark bell chamber
 * behind, the columns between (detail), the band of lion heads (detail) and
 * the projecting cornice; the balustrade round the attic, the brick attic
 * with white corner pilasters and frames and the reliefs (the lion of St
 * Mark east and west, Venice as Justice north and south) as white panels;
 * its cornice; the green copper pyramidal spire with white marble ribs on
 * its hips; the gilt angel Gabriel on a small pedestal. The Loggetta: the
 * terrace with its balustrade and steps, the three-arched front with bronze
 * doors, paired columns and niches, the attic with relief panels and the
 * crowning balustrade, in its red, white and green marbles.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11 with the API map call: outline
 *   way/252637693 (height 98.6) and parts: shaft way/252637717 (0.8-50 m,
 *   the pilaster profile), arcade band way/810570623 (50-54.5), cornice
 *   way/810570624 (54.5-55.3, 12.7 m), belfry way/252637696 (55.3-66.7)
 *   with its openings way/813983655 (56.5-61, four a face, 1.85 m wide),
 *   cornice way/252637763 (63.8-64.6, 13 m), attic cornice way/398015281
 *   (73.8-74.6), plinth way/810570622 and steps way/252637766 (0.8 m). The
 *   Loggetta way/252637694 (height 9) with its body way/252637695
 *   (0.8-8.5 m, 5.5 x 15 m), terrace way/252637762 (0.8) and steps
 *   way/252637750.
 * - Published (Wikipedia "St Mark's Campanile"): height 98.6 m, the brick
 *   shaft 12 m a side and 50 m tall, eight windows; the spire, the belfry,
 *   the attic with the lions and Venice as Justice; the angel weathervane.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Wolfgang Moroder, "Campanile di San Marco con Loggia.jpg", CC BY-SA
 *     3.0 (east face with the Loggetta: pilasters, bays, the window column,
 *     the stages and their widths); https://commons.wikimedia.org/wiki/File:Campanile_di_San_Marco_con_Loggia.jpg
 *   2 Wolfgang Moroder, "Campanile della Basilica di San Marco a Venezia
 *     cima.jpg", CC BY-SA 3.0 (belfry, lion heads, attic, relief, spire and
 *     its white ribs, the angel; widths: attic 0.86, spire foot 0.66 of the
 *     belfry); https://commons.wikimedia.org/wiki/File:Campanile_della_Basilica_di_San_Marco_a_Venezia_cima.jpg
 *   3 Wolfgang Moroder, "Loggetta Sansovino a Venezia.jpg", CC BY-SA 3.0
 *     (the Loggetta's front, frontal);
 *     https://commons.wikimedia.org/wiki/File:Loggetta_Sansovino_a_Venezia.jpg
 *   4 Didier Descouens, "(Venice) Doge's Palace and campanile of St. Mark's
 *     Basilica facing the sea.jpg", CC BY-SA 4.0 (from the lagoon: stage
 *     heights, scaled at 7.3 px/m from the 98.6 m total: spire foot 73, attic
 *     foot 64, belfry floor 54.5, arcade band 48-50);
 *     https://commons.wikimedia.org/wiki/File:(Venice)_Doge%27s_Palace_and_campanile_of_St._Mark%27s_Basilica_facing_the_sea.jpg
 *   5 Martin Falbisoner, "Saint Mark's Campanile and Palazzo Ducale, Venice,
 *     September 2017 -2.jpg", CC BY-SA 4.0 (south side, colours);
 *     https://commons.wikimedia.org/wiki/File:Saint_Mark%27s_Campanile_and_Palazzo_Ducale,_Venice,_September_2017_-2.jpg
 *   6 Armin Kleiner, "Venice, Piazza San Marco (from Museo Correr).jpg", CC
 *     BY-SA 4.0 (west face and windows);
 *     https://commons.wikimedia.org/wiki/File:Venice,_Piazza_San_Marco_(from_Museo_Correr).jpg
 *   7 Zairon, "Venezia Basilica di San Marco Nordfassade 2.jpg", CC BY-SA
 *     4.0, and dconvertini, "Basilica di San Marco, Venezia, Italy -
 *     53008629015.jpg", CC BY-SA 2.0 (north-east views of the upper stages).
 * - Terrain: Mapterhorn has only z13 here; flat. Elevation 0.
 *
 * Numbers
 * - Measured from OSM: all stage heights to 74.6, the 12 m shaft, cornice
 *   widths, belfry openings, the Loggetta's plan and height.
 * - Published: 98.6 m to the angel's head.
 * - Estimated: spire foot 8.0 m wide (photo 2), its tip 95.6 m and the angel
 *   3.0 m (photo 4); attic 10.2 m wide; windows 0.9 x 1.7 m every 4.9 m from
 *   9.5 m (photo 1), in the first bay from the left on each face; belfry
 *   arches springing at 60.0 m; the Loggetta's arches (2.6 m wide, springing
 *   4.4 m) and attic (5.4-7.6 m) from photo 3.
 *
 * Doubts: which bay carries the window column differs a little face to face
 *   in the photos; all four faces are drawn alike. The reliefs are plain
 *   panels.
 *
 * Fix pass (flicker, floating, hollows): the shaft windows' white frames
 *   are rings round the panes, both in one plane 0.05 m off the brick (no
 *   frame under the pane); the three cornices have undersides (they hung
 *   open, and the attic and spire floated over the belfry); the Loggetta's
 *   doors and lunettes stand 0.08 m off its body, its attic reliefs 0.06 m
 *   off the attic, the niches 0.06 m off the piers; the north terrace
 *   balustrade runs along the terrace (it lay on the body's side wall); the
 *   end pairs of columns stand on the piers, clear of the doorways; the
 *   roof cap sits under the crowning balustrade instead of through it.
 *
 * Night: the whole tower is floodlit and the bell chamber is lit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { extrude, type XY } from './dc-wwii-memorial'
import {
  TAU, arcadeWall, box, boxOn, column, face, flat, lathe, ngon, pyramid, roundArc, slab, writeModel, type Face, type Mat, type Opening,
} from './venice-st-marks-basilica'

const C: XY = [0.2, 0] // the shaft's centre
const H = 6.0 // the shaft's half width

/** A frame between two outlines of the same vertex count (outer round inner), as quads in one plane. */
function ring(p: Part, f: Face, outer: XY[], inner: XY[], w: number) {
  for (let i = 0; i < outer.length; i++) {
    const j = (i + 1) % outer.length
    flat(p, f, [outer[i], outer[j], inner[j], inner[i]], w)
  }
}

/** The four faces of a square of half width h about C, CCW from the south. */
function faces(h: number): Face[] {
  const [cx, cy] = C
  const q: XY[] = [[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h]]
  return q.map((a, i) => face(a, q[(i + 1) % 4]))
}

function build(detail: boolean): Mat[] {
  const brick = new Part(), white = new Part(), copper = new Part(), gold = new Part(), win = new Part(), rose = new Part()
  const [cx, cy] = C

  // ------------------------------------------------------------ the plinth
  box(white, -6.2, 6.2, -6.4, 6.3, 0, 0.8)

  // ------------------------------------------------------------- the shaft
  const RECESS = 0.3
  box(brick, cx - H + RECESS, cx + H - RECESS, cy - H + RECESS, cy + H - RECESS, 0.8, 50)
  const CORNER = 1.3, LES = 0.85, BAY = (2 * H - 2 * CORNER - 3 * LES) / 4
  for (const f of faces(H)) {
    // corner pilasters (each face draws its left one, wrapping the corner) and the lesenes
    const strips: [number, number][] = [[0, CORNER], [f.L - CORNER, f.L]]
    for (let k = 1; k <= 3; k++) {
      const u0 = CORNER + k * BAY + (k - 1) * LES
      strips.push([u0, u0 + LES])
    }
    for (const [u0, u1] of strips) boxOn(brick, f, u0, u1, 0.8, 50, -RECESS, 0)
    // the column of windows in the first bay
    const wc = CORNER + BAY / 2
    for (let i = 0; i < 8; i++) {
      const z = 9.5 + i * 4.9
      // the white frame round the pane, both in one plane 0.05 m off the brick
      const frame: XY[] = [[wc - 0.65, z - 0.15], [wc + 0.65, z - 0.15], ...roundArc(wc, 0.65, z + 1.25, detail ? 8 : 4).reverse()]
      const pane: XY[] = [[wc - 0.42, z], [wc + 0.42, z], ...roundArc(wc, 0.42, z + 1.25, detail ? 8 : 4).reverse()]
      ring(white, f, frame, pane, -RECESS + 0.05)
      flat(win, f, pane, -RECESS + 0.05)
    }
  }

  // ------------------------------------------------- the white arcaded band
  for (const f of faces(H)) {
    // four blind arches over the four bays, recessed 0.2 m
    const ops: Opening[] = []
    for (let k = 0; k < 4; k++) {
      const u0 = CORNER + k * (BAY + LES), c = u0 + BAY / 2
      ops.push({ a: u0, b: u0 + BAY, sill: 50.6, head: roundArc(c, BAY / 2, 52.6, detail ? 8 : 5) })
    }
    arcadeWall(white, f, 0, f.L, 50, 54.5, -0.25, 0, ops)
    for (const o of ops) flat(white, f, [[o.a, o.sill], [o.b, o.sill], ...[...o.head].reverse()], -0.2)
    if (detail) for (const o of ops) slab(white, f, [...roundArc((o.a + o.b) / 2, BAY / 2 + 0.25, 52.6, 8), ...roundArc((o.a + o.b) / 2, BAY / 2, 52.6, 8).reverse()], 0, 0.12)
  }
  box(white, cx - H + 0.2, cx + H - 0.2, cy - H + 0.2, cy + H - 0.2, 50, 54.5)
  box(white, cx - 6.35, cx + 6.35, cy - 6.35, cy + 6.35, 54.5, 55.3, true)

  // ------------------------------------------------------------ the belfry
  // The bell chamber: a dark core seen through the openings.
  box(win, cx - 4.6, cx + 4.6, cy - 4.6, cy + 4.6, 55.3, 61.5)
  const BH = 5.85 // the belfry's half width
  for (const f of faces(BH)) {
    const ops: Opening[] = []
    const op = 1.85, col = 0.42
    const total = 4 * op + 3 * col, u0 = (f.L - total) / 2
    for (let k = 0; k < 4; k++) {
      const a = u0 + k * (op + col)
      ops.push({ a, b: a + op, sill: 56.6, head: roundArc(a + op / 2, op / 2, 60.0, detail ? 8 : 5) })
    }
    arcadeWall(white, f, 0, f.L, 55.3, 63.8, -1.2, 0, ops)
    // base course and the sill rail
    boxOn(white, f, -0.1, f.L + 0.1, 55.3, 56.6, 0, 0.15)
    if (detail) {
      for (let k = 1; k < 4; k++) {
        const u = u0 + k * (op + col) - col / 2, p = f.at(u, 0, -0.5)
        column(white, [p[0], p[1]], 56.6, 60.0, 0.17, 8)
      }
      // the lion heads between the arches
      for (let k = 1; k < 4; k++) {
        const u = u0 + k * (op + col) - col / 2
        boxOn(white, f, u - 0.3, u + 0.3, 61.3, 61.9, 0, 0.3)
      }
      // the bells
      for (let k = 0; k < 4; k++) {
        const a = u0 + k * (op + col) + op / 2, p = f.at(a, 0, -2.0)
        lathe(gold, [[0.0, 57.4], [0.75, 57.5], [0.55, 58.2], [0.4, 59.0], [0, 59.1]], 10, [p[0], p[1]])
      }
    }
    boxOn(white, f, -0.1, f.L + 0.1, 61.0, 61.25, 0, 0.12)
  }
  box(white, cx - 6.5, cx + 6.5, cy - 6.5, cy + 6.5, 63.8, 64.6, true)

  // ------------------------------------------------------------- the attic
  const AH = 5.1
  // the balustrade round the attic, on the belfry cornice
  for (const f of faces(6.3)) {
    if (detail) {
      boxOn(white, f, 0, f.L, 64.6, 64.75, -0.35, 0)
      boxOn(white, f, 0, f.L, 65.35, 65.5, -0.4, 0)
      for (let u = 0.4; u < f.L - 0.2; u += 0.45) {
        const p = f.at(u, 0, -0.18)
        lathe(white, [[0.09, 64.75], [0.12, 64.95], [0.06, 65.15], [0.08, 65.35]], 6, [p[0], p[1]])
      }
    } else boxOn(white, f, 0, f.L, 64.6, 65.5, -0.3, 0)
  }
  box(brick, cx - AH, cx + AH, cy - AH, cy + AH, 64.6, 73.8)
  for (const [i, f] of faces(AH).entries()) {
    // white corner pilasters and the frame round the brick panel
    boxOn(white, f, -0.05, 0.9, 64.6, 73.8, 0, 0.2)
    boxOn(white, f, f.L - 0.9, f.L + 0.05, 64.6, 73.8, 0, 0.2)
    boxOn(white, f, 0.9, f.L - 0.9, 72.6, 73.8, 0, 0.2)
    boxOn(white, f, 0.9, f.L - 0.9, 64.6, 65.6, 0, 0.12)
    // the relief: the lion (east, west) or Venice as Justice with lions (north, south)
    const lion = i === 1 || i === 3
    if (lion) slab(white, f, [[f.L / 2 - 2.0, 66.2], [f.L / 2 + 2.2, 66.2], [f.L / 2 + 2.2, 68.3], [f.L / 2 + 1.0, 69.6], [f.L / 2 - 0.6, 69.2], [f.L / 2 - 2.0, 68.0]], 0, 0.3)
    else {
      slab(white, f, [[f.L / 2 - 0.7, 66.0], [f.L / 2 + 0.7, 66.0], [f.L / 2 + 0.55, 69.0], [f.L / 2, 69.8], [f.L / 2 - 0.55, 69.0]], 0, 0.35)
      for (const s of [-1, 1]) slab(white, f, [[f.L / 2 + s * 1.0, 66.0], [f.L / 2 + s * 2.2, 66.0], [f.L / 2 + s * 2.2, 67.6], [f.L / 2 + s * 1.0, 68.0]], 0, 0.25)
    }
  }
  box(white, cx - 5.4, cx + 5.4, cy - 5.4, cy + 5.4, 73.8, 74.6, true)

  // ------------------------------------------------------------- the spire
  const SH = 4.0, TIP = 95.6
  const sq = ngon(cx, cy, SH * Math.SQRT2, 4, Math.PI / 4)
  box(white, cx - SH - 0.25, cx + SH + 0.25, cy - SH - 0.25, cy + SH + 0.25, 74.6, 75.3)
  pyramid(copper, sq, 75.3, [cx, cy, TIP])
  // white marble ribs on the four hips
  for (const [x, y] of sq) {
    const w = 0.45
    const d = Math.hypot(x - cx, y - cy), ux = (x - cx) / d, uy = (y - cy) / d
    const nx = -uy * w, ny = ux * w
    const a: V3 = [x + nx, y + ny, 75.3], b: V3 = [x - nx, y - ny, 75.3]
    const t: V3 = [cx + ux * 0.25, cy + uy * 0.25, TIP - 0.4]
    // a ridge standing a little proud of the hip
    const top: V3 = [x + ux * 0.15, y + uy * 0.15, 75.5]
    const tt: V3 = [t[0], t[1], t[2] + 0.15]
    white.tri(a, top, tt); white.tri(top, a, tt)
    white.tri(top, b, tt); white.tri(b, top, tt)
  }
  // pedestal and the gilt angel
  box(white, cx - 0.45, cx + 0.45, cy - 0.45, cy + 0.45, TIP - 0.6, TIP + 0.2)
  lathe(gold, [[0.38, TIP + 0.2], [0.5, TIP + 0.9], [0.32, TIP + 1.9], [0.22, TIP + 2.3], [0.2, TIP + 2.6], [0, TIP + 3.0]], detail ? 10 : 6, C)
  // the wings, spread toward the west (the angel turns with the wind)
  for (const s of [-1, 1]) {
    const w: XY[] = [[0, TIP + 1.2], [s * 0.15, TIP + 2.4], [s * 1.1, TIP + 2.9], [s * 0.9, TIP + 1.8]]
    const f = face([cx - 0.05, cy + 1], [cx - 0.05, cy - 1])
    slab(gold, f, w.map(([u, v]) => [1 + u, v] as XY), -0.08, 0.08)
  }

  // ----------------------------------------------------------- the Loggetta
  const X0 = 6.2, X1 = 11.7, Y0 = -7.6, Y1 = 7.35
  // the terrace in front, with its balustrade and steps
  box(rose, X0, 16.3, Y0, Y1, 0, 0.8)
  const front = face([16.3, Y0], [16.3, Y1])
  const balU: [number, number][] = [[0, 6.3], [9.15, 14.95]]
  for (const [u0, u1] of balU) {
    if (detail) {
      boxOn(white, front, u0, u1, 0.8, 0.95, -0.35, 0)
      boxOn(white, front, u0, u1, 1.75, 1.9, -0.4, 0)
      for (let u = u0 + 0.3; u < u1 - 0.15; u += 0.4) {
        const p = front.at(u, 0, -0.18)
        lathe(white, [[0.09, 0.95], [0.12, 1.15], [0.06, 1.4], [0.08, 1.75]], 6, [p[0], p[1]])
      }
    } else boxOn(white, front, u0, u1, 0.8, 1.9, -0.3, 0)
  }
  boxOn(white, face([X0 + 0.01, Y0], [16.3, Y0]), X1 - X0, 16.3 - X0 - 0.01, 0.8, 1.9, -0.3, 0)
  boxOn(white, face([16.3, Y1], [X0 + 0.01, Y1]), 0, 16.3 - X1, 0.8, 1.9, -0.3, 0)
  // steps down from the gate
  for (let k = 0; k < 3; k++) box(rose, 16.3 + k * 0.35, 16.3 + (k + 1) * 0.35, -1.6, 1.0, 0, 0.8 - k * 0.27)
  // the body: a block 0.8-8.5 with its front of three arches
  box(rose, X0, X1 - 0.6, Y0, Y1, 0.8, 7.6)
  const F = face([X1, Y0], [X1, Y1]) // the front, facing east; u runs north
  const L = F.L, pitch = L / 3
  const ops: Opening[] = [0, 1, 2].map((k) => {
    const c = pitch * (k + 0.5)
    return { a: c - 1.3, b: c + 1.3, sill: 0.8, head: roundArc(c, 1.3, 4.4, detail ? 8 : 5) }
  })
  arcadeWall(white, F, 0, L, 0.8, 5.4, -0.6, 0, ops)
  for (const o of ops) {
    flat(gold, F, [[o.a, o.sill], [o.b, o.sill], [o.b, 4.0], [o.a, 4.0]], -0.52) // bronze doors, 0.08 m off the body
    flat(win, F, [[o.a, 4.0], [o.b, 4.0], ...[...o.head].reverse()], -0.52)
  }
  // paired columns and niches on the four piers
  for (let k = 0; k <= 3; k++) {
    const u = k * pitch
    for (const du of k === 0 ? [0.3, 0.9] : k === 3 ? [-0.3, -0.9] : [-0.75, 0.75]) {
      const p = F.at(u + du, 0, 0.3)
      if (detail) column(rose, [p[0], p[1]], 1.2, 5.0, 0.22, 10, white)
      else column(rose, [p[0], p[1]], 1.2, 5.0, 0.24, 5)
    }
    if (detail && k > 0 && k < 3) {
      // a niche with its bronze statue between the paired columns
      flat(win, F, [[u - 0.4, 1.6], [u + 0.4, 1.6], ...roundArc(u, 0.4, 3.6, 6).reverse()], 0.06)
      const p = F.at(u, 0, 0.15)
      lathe(gold, [[0.2, 1.6], [0.24, 3.0], [0.14, 3.2], [0, 3.55]], 6, [p[0], p[1]])
    }
  }
  // entablature, attic with relief panels, crowning balustrade
  boxOn(white, F, -0.2, L + 0.2, 5.0, 5.4, 0, 0.55)
  boxOn(rose, F, 0, L, 5.4, 7.6, -0.6, 0.15)
  for (let k = 0; k < 3; k++) {
    const c = pitch * (k + 0.5)
    flat(white, F, [[c - 1.6, 5.75], [c + 1.6, 5.75], [c + 1.6, 7.2], [c - 1.6, 7.2]], 0.21)
  }
  boxOn(white, F, -0.2, L + 0.2, 7.6, 7.8, 0, 0.3)
  for (const f of [face([X1 + 0.15, Y0], [X1 + 0.15, Y1]), face([X0, Y0], [X1 + 0.15, Y0]), face([X1 + 0.15, Y1], [X0, Y1])]) {
    if (detail) {
      boxOn(white, f, 0, f.L, 8.3, 8.5, -0.35, 0)
      for (let u = 0.3; u < f.L - 0.15; u += 0.4) {
        const p = f.at(u, 0, -0.18)
        lathe(white, [[0.09, 7.8], [0.12, 8.0], [0.06, 8.15], [0.08, 8.3]], 6, [p[0], p[1]])
      }
    } else boxOn(white, f, 0, f.L, 7.8, 8.5, -0.3, 0)
  }
  extrude(rose, [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]], 7.6, 7.8, undefined, { caps: [false, true] })

  const lit = (p: V3, n: V3) => (n[2] > 0.8 ? 0.3 : p[2] > 74 ? 0.6 : 0.9)
  return [
    { part: brick, material: { ...finish('campanile-brick', 0xc27b5e), floodlight: lit } },
    { part: white, material: { ...finish('campanile-marble', 0xeee6da), floodlight: lit } },
    { part: copper, material: { ...finish('campanile-copper', 0x86b59d), floodlight: () => 0.5 } },
    { part: gold, material: { ...finish('campanile-gold', 0xd9b25c, 0.5), floodlight: () => 1 } },
    { part: win, material: PALETTE.window },
    { part: rose, material: { ...finish('loggetta-rosso', 0xc99d8e), floodlight: lit } },
  ]
}

if (import.meta.main) {
  const extras = { bearing: 340.2, elevation: 0, height: 98.6 }
  await writeModel('venice-st-marks-campanile.glb', "St Mark's Campanile", build(false), 5000, 250_000, extras)
  await writeModel('venice-st-marks-campanile.detail.glb', "St Mark's Campanile", build(true), 40_000, 1536 * 1024, extras)
}
void TAU
