/**
 * Château de Chambord, Chambord (Loir-et-Cher): procedural, CC0-1.0, no
 * textures.
 *   bun generators/chambord-chateau.ts
 * writes models/chambord-chateau.glb (low) and
 * models/chambord-chateau.detail.glb (detail, drawn from z16).
 * Uses the kit exported by versailles-palace.ts.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 318.4 (the
 * main north-west front faces the model's +y, the long enclosure runs along
 * x). Origin: the centroid of the OSM outline way/240990589 at 1.5171805,
 * 47.6161044.
 *
 * Modelled: the keep (donjon), a 45 m square with its four round towers
 * (20 m across), three storeys of windows between pilaster strips, the roof
 * terrace with its balustrade; on the terrace the roofscape "forest": the
 * steep slate roofs of the four quarters, the conical roofs of the towers
 * with their lanterns, the tall stone chimney stacks with slate inlays, the
 * stone dormers with gables, the small domed stair turrets, and the central
 * lantern over the double-helix stair (buttressed stages, the upper lantern
 * and its dome, the fleur-de-lys finial to 56 m); the north-west ranges to
 * the corner towers with their ground-floor arcades and dormers; the two
 * great corner towers with bell-shaped slate roofs and lanterns; the side
 * wings (the chapel wing and the Logis royal) with tall hipped roofs; the
 * low one-storey enclosure on the south-east with its two low round towers
 * and terrace roofs. The positions of every chimney, dormer, turret and
 * lantern come from OSM's building:parts, which map this roof in detail.
 * The moat, the gardens and the court's paving are not modelled.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11 with the API map call: outline
 *   way/240990589; parts way/446330002 (Donjon, 21 m), way/963301092 (low
 *   enclosure, 7 m), way/963301089..091, 093..096 (wings, corner towers'
 *   roofs: pyramidal, 30 and 40 m), way/963301097..165 and
 *   way/963346633..664, way/963624815..836 (chimneys 38-41.5 m, dormers
 *   26-33 m, turrets 30-36 m, lanterns 35-46 m, central lantern 41-53 m),
 *   way/1447092929 (Tour des princes), way/1056869414 (chapel tower).
 * - Published: total height 56 m with the lantern's finial (Wikipedia,
 *   Château de Chambord); keep 44 m square; enclosure 156 x 117 m.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   p1 Benh LIEU SONG, "Chambord Castle Northwest facade.jpg", CC BY-SA 3.0
 *     (the main front, frontal: heights scaled at 7.7 px/m from the keep's
 *     65 m width: keep cornice 22.5, ranges' eaves 18.8, corner towers'
 *     cornice 19.5, cone tops 36, lanterns 45);
 *     https://commons.wikimedia.org/wiki/File:Chambord_Castle_Northwest_facade.jpg
 *   a1 Carsten Steger, "Aerial image of Château de Chambord (view from the
 *     northwest).jpg", CC BY-SA 4.0;
 *     https://commons.wikimedia.org/wiki/File:Aerial_image_of_Ch%C3%A2teau_de_Chambord_(view_from_the_northwest).jpg
 *   a2 Carsten Steger, "Aerial image of Château de Chambord (view from the
 *     southeast).jpg", CC BY-SA 4.0 (plan, low enclosure, roofs);
 *     https://commons.wikimedia.org/wiki/File:Aerial_image_of_Ch%C3%A2teau_de_Chambord_(view_from_the_southeast).jpg
 *   a3 Lieven Smits, "Chambord castle, aerial view.jpg", CC BY-SA 3.0;
 *     https://commons.wikimedia.org/wiki/File:Chambord_castle,_aerial_view.jpg
 *   p2 Krzysztof Golik, "South-West facade of the Castle of Chambord 01.jpg",
 *     CC BY-SA 4.0;
 *     https://commons.wikimedia.org/wiki/File:South-West_facade_of_the_Castle_of_Chambord_01.jpg
 *   p3 Krzysztof Golik, "South-East facade of the Castle of Chambord.jpg",
 *     CC BY-SA 4.0;
 *     https://commons.wikimedia.org/wiki/File:South-East_facade_of_the_Castle_of_Chambord.jpg
 *   p4 Telemaque MySon, "Chambord Castle Roof.jpg", CC BY-SA 3.0, and p5
 *     Latch Gordon, "Chateau de Chambord, roof.jpg", CC BY-SA 3.0 (chimneys
 *     with slate lozenges and discs, dormers, turrets).
 * - Terrain: Mapterhorn z15. The court and the ground round the château
 *   are level, 2.4 m above the lowest ground under the footprint (the
 *   moat's edge along the Logis royal on the north-east), so everything
 *   stands on GROUND = 2.4 and the wall feet run down to y = 0. Elevation 0.
 *
 * Numbers: heights from OSM parts, checked against p1 (OSM's 21 m keep
 *   terrace is used; p1 gives 22.5 m to the balustrade top). Window counts
 *   per face and the slate inlay patterns are estimated from p1, p4, p5.
 * Doubts: the court-side faces of the keep and wings are simplified; the
 *   quarters' roofs are drawn as steep hips (OSM: pairs of skillions).
 *
 * Closed up (2026-12, both levels), after a ray test from inside every
 * volume and a list of open edges: the round towers were open on top under
 * their cones' and bells' eaves (now capped, the bells closed underneath),
 * the cones were open round the lanterns' feet, the lantern caps and domes
 * open underneath, the central lantern's stages open at their seams (each is
 * now closed top and bottom); the parapets of the keep, its towers, the
 * galleries and the low enclosure were open behind (and the enclosure's lead
 * terrace a loose plate inside an open box); the ranges' roofs open under
 * their eaves (soffits now); dormers open behind and under their roofs'
 * back ends; the turrets' roofs 5 cm inside their ledges; the cornice bands
 * of the towers left notches at every facet (now run to the corners) and
 * the wings' cornice notches at their corners; the west gallery stood 0.1 m
 * off the chapel wing. The enclosure's ranges overlapped each other and the
 * Logis royal, their parapets running across the terraces and flickering on
 * the wing's windows: parapets and windows now follow only their open
 * stretches, and the east range stops at the wing. Pilasters and columns:
 * the keep's middle pilaster stood on the main doors (it starts on the first
 * string course there), and four of the central lantern's eight windows
 * stood behind its arms (now four, between them; the arms are centred on
 * their diagonals, which they missed by 1.1 m, so their pinnacles stand on
 * them). Floating: the east corner tower's chimneys start on its cap and
 * the lanterns sit on closed cones. The chimney inlays stand 0.05 proud
 * (they flickered at 0.03); the low model's chimneys are single blocks to
 * keep within the byte budget.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { lathe } from './chi-aon-center'
import { K, type XY } from './versailles-palace'

const { box, wall, wpoly, wbox, rectS, arched, prism, hipRoof, qOut, tOut } = K

const MAT = {
  stone: { ...finish('tuffeau', 0xefe8da), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.3 : 0.9) },
  slate: finish('chambord-slate', 0x646f82),
  win: PALETTE.window,
  terrace: finish('lead-terrace', 0x7c828a),
  gilt: finish('gilt', 0xd8b153, 0.6),
}

/** The court and the parterres stand 2.4 m above the lowest ground under the footprint (the moat's edge by the Logis royal), Mapterhorn. */
const GROUND = 2.4

const circle = (cx: number, cy: number, r: number, n: number, a0 = 0): XY[] =>
  Array.from({ length: n }, (_, i) => [cx + r * Math.cos(a0 + (i / n) * 2 * Math.PI), cy + r * Math.sin(a0 + (i / n) * 2 * Math.PI)] as XY)

// Roof forest, from OSM building:parts (model frame, metres).
const CHIMNEYS: [number, number, number, number, number, number][] = [
  // x, y, w, d, z0, z1 — tall slender stacks on the keep terrace (stone, 21..38)
  [-27.9, 39.3, 1.5, 1.5, 21, 38], [-23.5, 3.2, 1.6, 1.4, 21, 38], [-18.0, -9.8, 1.5, 1.5, 21, 38], [-17.6, 31.0, 1.3, 1.6, 21, 38],
  [-14.3, 44.1, 1.2, 1.5, 21, 38], [-10.3, -0.1, 1.6, 1.3, 21, 38], [-6.6, 24.8, 1.6, 1.3, 21, 38], [9.2, 13.3, 1.6, 1.3, 21, 38],
  [17.3, -5.8, 1.2, 1.5, 21, 38], [20.6, 7.1, 1.3, 1.6, 21, 38], [20.8, 30.5, 1.3, 1.6, 21, 38], [21.0, 48.1, 1.4, 1.5, 21, 38],
  [27.2, 35.3, 1.6, 1.3, 21, 38], [30.6, -0.5, 1.5, 1.5, 21, 38],
  // corner tower east, side wings
  [64.8, 46.9, 2.2, 2.2, 19.5, 35], [66.1, 33.5, 1.7, 1.7, 19.5, 33], [74.7, 38.4, 2.1, 2.2, 19.5, 35], // from the tower's cap (they floated 0.5 m over it)
  [-62.4, 14.1, 3.6, 0.9, 18, 31], [-59.7, 25.2, 1.6, 1.4, 18, 31], [-59.3, 7.5, 2.6, 1.1, 18, 30], [55.0, 9.9, 1.7, 1.3, 18, 26],
  [58.8, 18.2, 4.0, 2.1, 18, 31], [56.1, 35.0, 2.5, 1.2, 18, 30], [61.8, 9.7, 2.5, 1.2, 18, 30],
]
// big stacks: a 4 m base block to 31.5 and a 2 m shaft to 41.5 (around the lantern and on the towers)
const BIGSTACKS: [number, number, number][] = [
  [-13.6, 13.1, 41.5], [-4.3, 33.8, 41.5], [7.4, 3.7, 41.5], [7.5, 33.7, 41.5],
  [-27.1, -0.9, 40], [-18.7, 47.9, 40], [21.7, -9.8, 40], [30.5, 39.8, 40],
]
// domed stair turrets: x, y, r, z1 (from 21)
const TURRETS: [number, number, number, number][] = [
  [-22.7, 35.8, 1.75, 36], [-15.1, -5.0, 1.75, 36], [18.1, 43.2, 1.75, 36], [25.8, 2.3, 1.75, 36],
  [-12.6, 23.6, 1.25, 35], [-3.0, 4.8, 1.25, 35], [5.8, 8.5, 1.25, 35], [15.8, 23.4, 1.25, 35],
]
// stone dormers: x, y, w, z0, z1, facing angle (radians, outward)
const DORMERS: [number, number, number, number, number, number][] = [
  // the big dormers at the foot of the keep towers' roofs
  [-24.5, -6.6, 5.0, 21, 36, Math.atan2(-3.4, -3.6)], [-24.5, 45.2, 5.0, 21, 36, Math.atan2(3.5, -3.6)],
  [27.5, -7.0, 5.0, 21, 36, Math.atan2(-3.5, 3.5)], [27.5, 44.9, 5.0, 21, 36, Math.atan2(3.5, 3.5)],
  [-25.4, 38.3, 3.4, 21, 33.5, Math.PI], [-17.3, -7.4, 3.4, 21, 33.5, -Math.PI / 2], [20.4, 45.5, 3.4, 21, 33.5, Math.PI / 2], [28.1, 0.2, 3.4, 21, 33.5, 0],
  // the dormers on the keep's faces
  // OSM maps one per face; the photos show them in symmetric pairs, so each is mirrored about the keep's axis
  [-16.0, 9.0, 4.2, 21, 35, Math.PI], [-16.0, 29.3, 4.2, 21, 35, Math.PI], [19.1, 9.0, 4.2, 21, 35, 0], [19.1, 29.3, 4.2, 21, 35, 0],
  [-8.6, 36.6, 4.2, 21, 35, Math.PI / 2], [11.7, 36.6, 4.2, 21, 35, Math.PI / 2], [-8.6, 1.7, 4.2, 21, 35, -Math.PI / 2], [11.6, 1.7, 4.2, 21, 35, -Math.PI / 2],
]

function build(detail: boolean) {
  const stone = new Part(), slate = new Part(), win = new Part(), terrace = new Part(), gilt = new Part()
  const SEG = detail ? 24 : 12 // segments round a big tower

  /** A round tower: wall to zc, windows in rows on every other facet, a parapet. */
  function tower(cx: number, cy: number, r: number, zc: number, rows: [number, number][], opt: { skip?: (a: number) => boolean; parapet?: number } = {}) {
    const ring = circle(cx, cy, r, SEG, Math.PI / SEG)
    prism(stone, ring, 0, zc, true) // capped: roofs and parapets stand on it (it was open under the cone's eaves)
    const ext = (o: number) => o * Math.tan(Math.PI / SEG) + 0.02 // a band's run past each facet's end, so neighbours meet at the corner
    for (let i = 0; i < SEG; i++) {
      const a = ring[i], b = ring[(i + 1) % SEG], w = wall(a, b)
      const ang = Math.atan2((a[1] + b[1]) / 2 - cy, (a[0] + b[0]) / 2 - cx)
      if (opt.skip?.(ang)) continue
      // cornice band and, in detail, string courses between the storeys
      const endFacet = !!opt.skip && (opt.skip(ang - 2 * Math.PI / SEG) || opt.skip(ang + 2 * Math.PI / SEG)) // next to a bare facet: close its ends
      wbox(stone, w, -ext(0.45), w.L + ext(0.45), zc - 0.6, zc, 0, 0.45, endFacet ? 'ftbe' : 'ftb')
      if (detail) for (const z of [7.2, 14.2]) wbox(stone, w, -ext(0.2), w.L + ext(0.2), z - 0.3, z, 0, 0.2, 'ftb')
      if (i % (detail ? 2 : 2) === 0) for (const [z0, z1] of rows) wpoly(win, w, rectS(w.L / 2, Math.min(1.7, w.L * 0.55), z0, z1), 0.06)
    }
    if (opt.parapet) {
      const ring2 = circle(cx, cy, r - 0.3, SEG, Math.PI / SEG)
      for (let i = 0; i < SEG; i++) { const w = wall(ring2[i], ring2[(i + 1) % SEG]); wbox(stone, w, 0, w.L, zc, zc + opt.parapet, -0.35, 0, 'ftk') } // its back too: it was open from the terrace
    }
  }
  /** A conical (or bell) roof from radius r0 at z0 to a lantern at zl; the lantern with its dome to zt. */
  function cone(cx: number, cy: number, r0: number, z0: number, zl: number, rl: number, zt: number, bell = false) {
    const prof: XY[] = bell
      ? [[r0, z0], [r0 * 0.86, z0 + (zl - z0) * 0.22], [r0 * 0.55, z0 + (zl - z0) * 0.62], [rl * 1.25, zl]]
      : [[r0, z0], [rl * 1.2, zl]]
    lathe(slate, cx, cy, [[0, z0], ...prof, [0, zl]], detail ? 20 : 10) // closed on top (the lantern stood over an open ring) and under its eaves
    // the lantern: a ring of piers (an open stage), its cap and dome, the finial
    const n = detail ? 8 : 6
    if (detail) {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 2 * Math.PI
        const px = cx + rl * 0.85 * Math.cos(a), py = cy + rl * 0.85 * Math.sin(a)
        box(stone, px - 0.22, px + 0.22, py - 0.22, py + 0.22, zl, zl + (zt - zl) * 0.55, 'snew')
      }
      lathe(win, cx, cy, [[rl * 0.6, zl], [rl * 0.6, zl + (zt - zl) * 0.55]], 8)
      // the cap over the piers, closed underneath (it was open to look up into between the piers)
      lathe(stone, cx, cy, [[0, zl + (zt - zl) * 0.55], [rl * 1.15, zl + (zt - zl) * 0.55], [rl * 1.15, zl + (zt - zl) * 0.62], [0, zl + (zt - zl) * 0.62]], 10)
      lathe(slate, cx, cy, [[rl * 1.0, zl + (zt - zl) * 0.62], [rl * 0.75, zl + (zt - zl) * 0.8], [0, zl + (zt - zl) * 0.92]], 10)
      lathe(gilt, cx, cy, [[0, zl + (zt - zl) * 0.9], [0.15, zl + (zt - zl) * 0.9], [0.12, zt + 1.2], [0, zt + 1.3]], 4)
    } else {
      lathe(stone, cx, cy, [[rl, zl], [rl, zl + (zt - zl) * 0.6], [0, zl + (zt - zl) * 0.6]], n)
      lathe(slate, cx, cy, [[0, zl + (zt - zl) * 0.6], [rl * 1.05, zl + (zt - zl) * 0.6], [0, zt]], n)
    }
  }
  /** A chimney stack: shaft to z1 with a cornice cap and (detail) slate inlay lozenges. */
  function chimney(x: number, y: number, w: number, d: number, z0: number, z1: number) {
    const W = Math.max(w, 1.2) * (detail ? 1 : 1.15), D = Math.max(d, 1.2) * (detail ? 1 : 1.15)
    if (!detail) { box(stone, x - W / 2, x + W / 2, y - D / 2, y + D / 2, z0, z1, 'tsnew'); return } // low: one closed block (its open-bottomed cap is gone)
    box(stone, x - W / 2, x + W / 2, y - D / 2, y + D / 2, z0, z1 - 0.8, 'snew')
    box(stone, x - W / 2 - 0.25, x + W / 2 + 0.25, y - D / 2 - 0.25, y + D / 2 + 0.25, z1 - 0.8, z1, 'tbsnew')
    if (detail) {
      // a small pediment on top and slate lozenges on the faces
      box(stone, x - W / 4, x + W / 4, y - D / 4, y + D / 4, z1, z1 + 0.9, 'tsnew')
      const ring: XY[] = [[x - W / 2, y - D / 2], [x + W / 2, y - D / 2], [x + W / 2, y + D / 2], [x - W / 2, y + D / 2]]
      for (let k = 0; k < 4; k++) {
        const wl = wall(ring[k], ring[(k + 1) % 4])
        for (let z = z0 + 3; z < z1 - 2.5; z += 3.2) {
          const h = Math.min(1.1, wl.L * 0.4)
          wpoly(slate, wl, [[wl.L / 2, z - h], [wl.L / 2 + h * 0.6, z], [wl.L / 2, z + h], [wl.L / 2 - h * 0.6, z]], 0.05) // an inlay panel, 0.05 proud (0.03 flickered)
        }
      }
    }
  }
  function turret(x: number, y: number, r: number, z0: number, z1: number) {
    const n = detail ? 10 : 6
    lathe(stone, x, y, [[r, z0], [r, z1 - r * 1.6], [r * 1.15, z1 - r * 1.5], [r * 1.15, z1 - r * 1.3]], n)
    lathe(slate, x, y, [[0, z1 - r * 1.3], [r * 1.15, z1 - r * 1.3], [r * 0.75, z1 - r * 0.45], [0, z1]], n) // from the ledge's edge, closed under (a 5 cm ring was open)
    if (detail) lathe(stone, x, y, [[0, z1 - 0.05], [r * 0.3, z1 - 0.05], [r * 0.3, z1 + 1.0], [r * 0.45, z1 + 1.1], [0, z1 + 1.6]], 6) // seated in the roof's tip
    // two windows, each on one of the shaft's flat faces (they were on chords cutting into it)
    if (detail) for (const k of [0, n / 2]) {
      const a = (k / n) * 2 * Math.PI, b = ((k + 1) / n) * 2 * Math.PI
      const wl = wall([x + r * Math.cos(a), y + r * Math.sin(a)], [x + r * Math.cos(b), y + r * Math.sin(b)])
      wpoly(win, wl, rectS(wl.L / 2, wl.L * 0.6, z1 - r * 1.6 - 3, z1 - r * 1.6 - 0.8), 0.05)
    }
  }
  /** A stone dormer: a gabled stone front (window in it) on a short slate cheek, facing angle `a`. */
  function dormer(x: number, y: number, w: number, z0: number, z1: number, a: number) {
    const u: XY = [-Math.sin(a), Math.cos(a)], n: XY = [Math.cos(a), Math.sin(a)]
    const A: XY = [x - u[0] * w / 2 + n[0] * 1, y - u[1] * w / 2 + n[1] * 1], B: XY = [x + u[0] * w / 2 + n[0] * 1, y + u[1] * w / 2 + n[1] * 1]
    const wl = wall(A, B)
    const zg = z0 + (z1 - z0) * 0.62
    wbox(stone, wl, 0, w, z0, zg, -2.6, 0, 'ftek') // its back closed (it was open from behind)
    // the gable, and the roof's back end closed with a stone triangle (it was open)
    const g: XY[] = [[0, zg], [w, zg], [w / 2, z1]]
    wpoly(stone, wl, g, 0)
    tOut(stone, wl.P(0, zg, -2.6), wl.P(w, zg, -2.6), wl.P(w / 2, z1, -2.6), wl.P(w / 2, zg, -1.3))
    qOut(slate, wl.P(0, zg, 0), wl.P(w / 2, z1, 0), wl.P(w / 2, z1, -2.6), wl.P(0, zg, -2.6), wl.P(w / 2, zg, -1.3))
    qOut(slate, wl.P(w, zg, 0), wl.P(w / 2, z1, 0), wl.P(w / 2, z1, -2.6), wl.P(w, zg, -2.6), wl.P(w / 2, zg, -1.3))
    wpoly(win, wl, detail ? arched(w / 2, w * 0.42, z0 + 1.2, zg - 0.4, 6) : rectS(w / 2, w * 0.42, z0 + 1.2, zg - 0.6), 0.05)
    if (detail) {
      // flanking pinnacles and a finial
      // (closed underneath: their square bases overhang the dormer's corners)
      for (const s of [0.25, w - 0.25]) { const p = wl.P(s, 0, -0.25); lathe(stone, p[0], p[1], [[0, zg], [0.25, zg], [0.25, zg + 0.8], [0, zg + 2.4]], 4) }
      const p = wl.P(w / 2, 0, -0.2); lathe(stone, p[0], p[1], [[0, z1 - 0.3], [0.2, z1 - 0.3], [0.2, z1 + 0.6], [0, z1 + 1.8]], 4)
    }
  }

  // ------------------------------------------------------------ the keep
  const KX0 = -20.9, KX1 = 24.0, KY0 = -3.3, KY1 = 41.6, KZ = 21
  const towers: XY[] = [[KX0, KY0], [KX1, KY0], [KX1, KY1], [KX0, KY1]]
  box(stone, KX0, KX1, KY0, KY1, 0, KZ, 'tsnew')
  {
    const ring: XY[] = [[KX0, KY0], [KX1, KY0], [KX1, KY1], [KX0, KY1]]
    for (let k = 0; k < 4; k++) {
      const w = wall(ring[k], ring[(k + 1) % 4])
      wbox(stone, w, 9, w.L - 9, KZ - 0.7, KZ, 0, 0.5, 'ftb')
      wbox(stone, w, 9.4, w.L - 9.4, KZ, KZ + 1.3, -0.35, 0.05, 'ftke') // closed behind and at its ends, which now sit in the towers' parapets
      const nb = 4, s0 = 10.2, s1 = w.L - 10.2, p = (s1 - s0) / nb
      const door = k === 0 || k === 2
      for (let i = 0; i < nb; i++) {
        const s = s0 + (i + 0.5) * p
        for (const [z0, z1] of [[1.2, 5.6], [8.0, 12.6], [15.0, 19.4]]) wpoly(win, w, rectS(s, 1.9, z0, z1), 0.06)
      }
      // the pilaster strips, on the piers between the bays (both ends now); over the main door the middle one
      // starts on the first string course instead of standing on the door's glass
      if (detail) for (let i = 0; i <= nb; i++) {
        const s = s0 + i * p
        wbox(stone, w, s - 0.3, s + 0.3, door && i === 2 ? 6.9 : 0, KZ - 0.7, 0, 0.18, door && i === 2 ? 'fbe' : 'fe')
      }
      if (detail) for (const z of [7.2, 14.2]) wbox(stone, w, 9, w.L - 9, z - 0.3, z, 0, 0.2, 'ftb') // closed underneath
      // the main door at the foot of the north-west and south-east fronts
      if (k === 0 || k === 2) wpoly(win, w, arched(w.L / 2, 3.0, 0, 5.0, detail ? 8 : 3), 0.07)
    }
  }
  for (const [x, y] of towers) {
    const cx = x, cy = y
    tower(cx, cy, 9.9, KZ, [[1.2, 5.6], [8.0, 12.6], [15.0, 19.4]], {
      skip: (a) => {
        // facets inside the keep's square carry no windows
        const px = cx + 9.9 * Math.cos(a), py = cy + 9.9 * Math.sin(a)
        return px > KX0 + 0.5 && px < KX1 - 0.5 && py > KY0 + 0.5 && py < KY1 - 0.5
      }, parapet: 1.1,
    })
    // the tower roofs: a conical slate roof from 8 m radius to the lantern
    cone(cx, cy, 8.1, KZ, 35, 1.9, 46)
  }
  // the four quarters' steep roofs
  for (const [x0, x1] of [[-19, -3.5], [6.5, 22]]) for (const [y0, y1] of [[-1.3, 14.4], [24.0, 39.8]]) hipRoof(slate, x0, x1, y0, y1, KZ, 17, { inset: 5.5 })
  // the terrace of the cross between them
  // (the keep's top is capped at KZ by the box above)
  // the central lantern over the double-helix stair
  {
    const cx = 1.55, cy = 19.15, n = detail ? 16 : 8
    lathe(stone, cx, cy, [[5.75, KZ], [5.75, 30], [5.0, 30.6], [0, 30.6]], n)
    // the buttressed stage: four arms (the 'round 4' parts) round a core
    // (turned half a facet so a flat face looks along each axis, between the arms)
    lathe(stone, cx, cy, [[3.3, 30.6], [3.3, 41], [3.6, 41.4], [0, 41.4]], n, -Math.PI / n)
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * 2 * Math.PI + Math.PI / 4, dx = Math.cos(a), dy = Math.sin(a)
      const p0 = [cx + dx * 3.0, cy + dy * 3.0], p1 = [cx + dx * 4.8, cy + dy * 4.8]
      // centred on its diagonal (it stood 0.55-1.65 m off it, so its pinnacle hung off its side), the pinnacle on its top
      const w = wall([p0[0] + dy * 0.55, p0[1] - dx * 0.55], [p1[0] + dy * 0.55, p1[1] - dx * 0.55])
      wbox(stone, w, 0, w.L, 30.6, 40.2, -1.1, 0, 'ftbek')
      if (detail) { const t = [cx + dx * 4.35, cy + dy * 4.35]; lathe(stone, t[0], t[1], [[0.35, 40.2], [0.35, 41.2], [0, 43]], 4, Math.PI / 4 + a) }
    }
    // the core's windows: only between the arms (four of the eight stood behind an arm, which landed on the glass),
    // each on the flat face that looks along its axis
    if (detail) for (let k = 0; k < 4; k++) {
      const a = (k / 4) * 2 * Math.PI, h = Math.PI / n, wl = wall([cx + 3.3 * Math.cos(a - h), cy + 3.3 * Math.sin(a - h)], [cx + 3.3 * Math.cos(a + h), cy + 3.3 * Math.sin(a + h)])
      wpoly(win, wl, arched(wl.L / 2, Math.min(1.2, wl.L - 0.3), 32.5, 38.5, 6), 0.05)
    }
    // the dome and the upper lantern, the finial to 56 m
    // each stage closed on top and below, so stages with different facet counts leave no slivers at their seams
    lathe(slate, cx, cy, [[3.4, 41.4], [3.0, 43.5], [1.9, 45.6], [1.45, 46.2], [0, 46.2]], n)
    lathe(stone, cx, cy, [[0, 46.2], [1.4, 46.2], [1.4, 49.5], [1.7, 49.8], [0, 49.8]], detail ? 10 : 6)
    lathe(slate, cx, cy, [[1.5, 49.8], [0.9, 51.8], [0.55, 52.6], [0, 52.6]], detail ? 10 : 6)
    lathe(stone, cx, cy, [[0, 52.6], [0.65, 52.6], [0.65, 54.0], [0, 54.2]], detail ? 8 : 4)
    lathe(gilt, cx, cy, [[0, 54.1], [0.5, 54.1], [0.2, 55.2], [0.55, 55.6], [0, 56]], detail ? 8 : 4)
  }
  // the stacks are drawn 2.5 m taller than OSM's 38 m: p1 shows them rising to the lanterns' feet
  for (const [x, y, w, d, z0, z1] of CHIMNEYS) chimney(x, y, w * 1.1, d * 1.1, z0, z1 + (z0 === 21 ? 2.5 : 0))
  for (const [x, y, zt] of BIGSTACKS) {
    box(stone, x - 2, x + 2, y - 2, y + 2, KZ, 31.5, 'tsnew')
    chimney(x, y, 2.3, 2.3, 31.5, zt + 1.5)
  }
  for (const [x, y, r, z1] of TURRETS) turret(x, y, r, KZ, z1)
  for (const d of DORMERS) dormer(...d)

  // ----------------------------------------------- the north-west ranges
  for (const [x0, x1] of [[-58.8, -29.5], [32.5, 59.5]]) {
    const y0 = 36.6, y1 = 42.1, zc = 17.2
    box(stone, x0, x1, y0, y1, 0, zc, 'tsnew')
    hipRoof(slate, x0, x1, y0 - 0.4, y1 + 0.4, zc, 7.0)
    // the roof's soffit, facing down: under its 0.4 m eaves it was open into the range
    qOut(slate, [x0, y0 - 0.4, zc], [x1, y0 - 0.4, zc], [x1, y1 + 0.4, zc], [x0, y1 + 0.4, zc], [(x0 + x1) / 2, (y0 + y1) / 2, zc + 1])
    const w = wall([x1, y1], [x0, y1]) // the outer (north-west) front
    wbox(stone, w, 0, w.L, zc - 0.6, zc, 0, 0.45, 'ftb')
    const nb = 6, p = w.L / nb
    for (let i = 0; i < nb; i++) {
      const s = (i + 0.5) * p
      if (i < 3 === x0 > 0) wpoly(win, w, arched(s, 3.6, 0, 6.2, detail ? 8 : 3), 0.06) // the arcade bays toward the keep
      else wpoly(win, w, rectS(s, 1.7, 1.5, 5.4), 0.06)
      for (const [z0, z1] of [[7.8, 11.4], [12.6, 16.0]]) wpoly(win, w, rectS(s, 1.7, z0, z1), 0.06)
      dormer(...(w.P(s, 0, -1.4).slice(0, 2) as [number, number]), 2.8, zc, zc + 5.6, Math.PI / 2)
    }
    const wc = wall([x0, y0], [x1, y0])
    for (let i = 0; i < nb; i++) for (const [z0, z1] of [[7.8, 11.4], [12.6, 16.0]]) wpoly(win, wc, rectS((i + 0.5) * p, 1.7, z0, z1), 0.06)
  }
  // the court-side arcaded galleries (one storey, terrace on top)
  for (const [x0, x1] of [[-53.9, -27.8], [31.0, 51.0]]) { // the west one now runs into the chapel wing (a 0.1 m slit was left)
    const y0 = 29.3, y1 = 36.6
    box(stone, x0, x1, y0, y1, 0, 7, 'tsnew')
    const w = wall([x0, y0], [x1, y0]), nb = 5
    for (let i = 0; i < nb; i++) wpoly(win, w, arched((i + 0.5) * w.L / nb, 3.2, 0, 5.4, detail ? 8 : 3), 0.06)
    wbox(stone, w, 0, w.L, 7, 8, -0.3, 0, 'ftke') // the terrace's parapet, closed behind and at its ends, flush with the wall (its 5 cm lip was open below)
  }

  // ------------------------------------------- the great corner towers (north)
  for (const [cx, cy] of [[-68.6, 42.1], [67.2, 40.9]] as XY[]) {
    tower(cx, cy, 9.9, 19.5, [[1.5, 5.4], [7.8, 11.4], [12.6, 16.4]], { skip: (a) => Math.abs(Math.sin(a) + 0.95) < 0.2 || Math.cos(a) * Math.sign(-cx) > 0.6 && Math.sin(a) < 0.2 })
    cone(cx, cy, 10.3, 19.5, 36.5, 1.9, 46.5, true)
    // dormers round the bell roof, facing out
    for (const a of [Math.PI / 2 + (cx < 0 ? 0.5 : -0.5), cx < 0 ? Math.PI - 0.3 : 0.3]) dormer(cx + 7.0 * Math.cos(a), cy + 7.0 * Math.sin(a), 3.0, 19.5, 26.5, a)
  }

  // -------------------------------------------- the side wings (chapel wing and Logis royal)
  for (const [x0, x1, side] of [[-66.5, -53.7, -1], [52.2, 65.1, 1]] as [number, number, number][]) {
    const y0 = 6.8, y1 = 35.8, zc = 18
    box(stone, x0, x1, y0, y1, 0, zc, 'tsnew') // capped under its roof, so chimneys and dormers stand on stone
    hipRoof(slate, x0, x1, y0, y1, zc, 10)
    const ring: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    for (let k = 0; k < 4; k++) {
      const w = wall(ring[k], ring[(k + 1) % 4])
      wbox(stone, w, -0.45, w.L + 0.45, zc - 0.6, zc, 0, 0.45, 'ftb') // run 0.45 past the corners: at 0.3 a notch was left
      if (k === 2) continue
      const nb = Math.max(2, Math.round(w.L / 4.2)), p = w.L / nb
      for (let i = 0; i < nb; i++) {
        const s = (i + 0.5) * p
        for (const [z0, z1] of [[1.5, 5.4], [7.4, 11.4], [12.8, 16.6]]) wpoly(win, w, rectS(s, 1.7, z0, z1), 0.06)
        if ((k === 1 || k === 3) && i > 0 && i < nb - 1) dormer(...(w.P(s, 0, -1.8).slice(0, 2) as [number, number]), 2.4, zc, zc + 5, Math.atan2(w.n[1], w.n[0]))
      }
    }
    if (side < 0) {
      // the chapel's block against the west corner tower
      box(stone, -72.5, -53.7, 30.0, 40.0, 0, zc, 'tsnew')
      hipRoof(slate, -72.5, -53.7, 30.0, 40.0, zc, 9)
    } else box(stone, 52.4, 59.0, 40.8, 49.0, 0, 14, 'tsnew') // the stair tower by the east corner tower
  }

  // -------------------------------------------- the low enclosure on the south-east
  {
    const zc = 7.2
    // The three ranges overlap each other, the wings and the round towers. Each is a closed block with a lead
    // terrace on it; its parapet (closed behind, run past the corners) and windows are drawn only along the
    // stretches of its edges that are out in the open (they ran across the neighbouring terraces and into the
    // wings; the east range ran 1.8 m into the Logis royal, its parapet flickering on the wing's windows).
    const parts: [number, number, number, number][] = [[-66.5, -53.8, -47.5, 6.8], [52.2, 65.1, -48.5, 6.8], [-58.7, 56.8, -48.1, -35.0]]
    const rounds: XY[] = [[-69.0, -48.9], [66.4, -51.0]]
    const blocks: [number, number, number, number][] = [...parts, [-66.5, -53.7, 6.8, 35.8], [52.2, 65.1, 6.8, 35.8]]
    const covered = (q: XY, self: number) => blocks.some(([a0, a1, b0, b1], j) => j !== self && q[0] > a0 && q[0] < a1 && q[1] > b0 && q[1] < b1) ||
      rounds.some(([cx, cy]) => Math.hypot(q[0] - cx, q[1] - cy) < 10.2)
    parts.forEach(([x0, x1, y0, y1], self) => {
      box(stone, x0, x1, y0, y1, 0, zc, 'tsnew')
      box(terrace, x0 + 0.35, x1 - 0.35, y0 + 0.35, y1 - 0.35, zc, zc + 0.6, 'tsnew')
      const ring: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
      for (let k = 0; k < 4; k++) {
        const w = wall(ring[k], ring[(k + 1) % 4])
        const open = (sv: number) => !covered(w.P(sv, 0, 0.3).slice(0, 2) as XY, self)
        // the open stretches of this edge, in 0.25 m steps
        const runs: [number, number][] = []
        const N = Math.ceil(w.L / 0.25)
        for (let i = 0; i < N; i++) {
          const a = (i / N) * w.L, b = ((i + 1) / N) * w.L
          if (!open((a + b) / 2)) continue
          if (runs.length && Math.abs(runs[runs.length - 1][1] - a) < 1e-6) runs[runs.length - 1][1] = b
          else runs.push([a, b])
        }
        for (const [a, b] of runs) wbox(stone, w, a, b, zc, zc + 1.0, -0.35, 0, a > 0.01 || b < w.L - 0.01 ? 'ftke' : 'ftk')
        if (w.L < 14) continue
        const nb = Math.round(w.L / 7.2), p = w.L / nb
        for (let i = 0; i < nb; i++) if (open((i + 0.5) * p) && open((i + 0.5) * p - 0.8) && open((i + 0.5) * p + 0.8)) wpoly(win, w, rectS((i + 0.5) * p, 1.6, 1.4, 4.9), 0.06)
      }
    })
    // the gate in the middle of the south-east front: a small pediment
    const w = wall([-58.7, -48.1], [56.8, -48.1]), m = 58.7
    wbox(stone, w, m - 3.5, m + 3.5, 0, zc + 0.5, 0, 0.5, 'fte')
    // the pediment: a closed triangular slab back to the parapet (it was a single face, see-through from the terrace)
    {
      const c = w.P(m, zc + 1.2, 0.07), P = (sv: number, z: number, o: number) => w.P(sv, z, o)
      tOut(stone, P(m - 3.8, zc + 0.5, 0.5), P(m + 3.8, zc + 0.5, 0.5), P(m, zc + 2.6, 0.5), c)
      tOut(stone, P(m - 3.8, zc + 0.5, -0.35), P(m + 3.8, zc + 0.5, -0.35), P(m, zc + 2.6, -0.35), c)
      qOut(stone, P(m - 3.8, zc + 0.5, 0.5), P(m, zc + 2.6, 0.5), P(m, zc + 2.6, -0.35), P(m - 3.8, zc + 0.5, -0.35), c)
      qOut(stone, P(m + 3.8, zc + 0.5, 0.5), P(m, zc + 2.6, 0.5), P(m, zc + 2.6, -0.35), P(m + 3.8, zc + 0.5, -0.35), c)
      qOut(stone, P(m - 3.8, zc + 0.5, 0.5), P(m + 3.8, zc + 0.5, 0.5), P(m + 3.8, zc + 0.5, -0.35), P(m - 3.8, zc + 0.5, -0.35), c)
    }
    wpoly(win, w, arched(m, 2.6, 0, 4.6, detail ? 8 : 3), 0.56)
    // the two low round towers at the south corners, with flat terrace roofs
    for (const [cx, cy] of [[-69.0, -48.9], [66.4, -51.0]] as XY[]) {
      const ring = circle(cx, cy, 10.35, SEG, Math.PI / SEG)
      prism(stone, ring, 0, zc + 0.8, true) // capped (it was open under its parapet)
      lathe(terrace, cx, cy, [[9.9, zc + 0.8], [9.9, zc + 0.95], [0, zc + 0.95]], SEG) // a lead slab on the cap, its top 0.15 clear of the stone
      for (let i = 0; i < SEG; i++) {
        const w = wall(ring[i], ring[(i + 1) % SEG])
        wbox(stone, w, 0, w.L, zc + 0.8, zc + 1.8, -0.35, 0, 'ftk')
        if (i % 3 === 0) wpoly(win, w, rectS(w.L / 2, 1.5, 1.4, 4.9), 0.06)
      }
    }
  }

  // Everything was drawn from the court's ground; lift it to that ground, 2.4 m over the moat's edge
  // on the north-east (the lowest ground under the footprint), leaving the wall feet at y = 0.
  for (const p of [stone, slate, win, terrace, gilt]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 0.01) p.pos[i] += GROUND
  return [
    { part: stone, material: MAT.stone },
    { part: slate, material: MAT.slate },
    { part: win, material: MAT.win },
    { part: terrace, material: MAT.terrace },
    { part: gilt, material: MAT.gilt },
  ]
}

K.writeModel('chambord-chateau.glb', 'Château de Chambord', build(false), 6500, 250_000)
K.writeModel('chambord-chateau.detail.glb', 'Château de Chambord (detail)', build(true), 40_000, 1_500_000)
