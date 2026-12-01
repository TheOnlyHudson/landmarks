/**
 * SESC Pompeia factory sheds (galpões), São Paulo — procedural, CC0-1.0,
 * no textures. bun generators/sao-paulo-sesc-pompeia-galpoes.ts
 *
 * The 1938 brick sheds of the old drum factory, kept and opened up by Lina
 * Bo Bardi (1977-86) round a cobbled central street (en.wikipedia). The
 * concrete towers at the back are their own model, sao-paulo-sesc-pompeia.
 * Frame: x east, y north, bearing 0. Anchor -46.683501, -23.525910, the
 * middle of the sheds.
 *
 * From OSM, in this frame (all building=yes, no names):
 * - way/519784033, the west sheds: x -40.7..12.7 along the street, the
 *   main block y -32.5..62 and its north end to y 72, the south block
 *   y -68.4..-38 behind a cross passage (OSM 6.0 m);
 * - way/519784053, the east sheds: x 20.6..40.6 across the street,
 *   y -32.5..33.7, with a narrower north end (OSM 7.3 m);
 * - way/519784051, the north shed behind the main block, x -38.9..-2.7,
 *   y 61.6..81.5 (OSM 7.6 m);
 * - way/519784775, the south-east shed x 19.7..39.2, y -68.6..-39 (OSM
 *   6.5 m), and the small ways 519787429 and 519782801 beside it.
 * The sheds are long gabled halls side by side, their ridges along the
 * street, long brick walls with industrial windows facing it and gable ends
 * north and south (p1, p2, p3), under red tile roofs (p4, p5). Eaves
 * 5-5.5 m, ridges 7.8-8.5 m (OSM's 6-7.3 m read as averages over the
 * roofs); the hall widths (about 10-13 m) are ESTIMATED from the photos.
 *
 * Colours: red-brown brick, terracotta tiles, dark steel windows.
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Pompeia1 aussen.jpg — JanManu, CC BY-SA 3.0
 *  p2 Pom-aussen-Galpão.jpg — JanManu, CC BY-SA 3.0
 *  p3 Sesc pompeia.JPG — Nevinho, CC BY-SA 3.0
 *  p4 SESC Pompeia - São Paulo - 20220726143144.jpg — Joalpe, CC BY-SA 4.0
 *  p5 Pom-aussen-Sportturm.jpg — JanManu, CC BY-SA 3.0
 *  p6 SESC Pompeia - São Paulo - 20220726142155.jpg — Joalpe, CC BY-SA 4.0
 * Look-only sources: none. Doubts: no aerial view was found, so the number
 * of halls and their roof forms away from the street (skylights over the
 * leisure hall and the theatre) are estimated; the outer walls are plain.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { box, faceOf, finishModel, fpanel, prism, rect, type XY } from './sao-paulo-ipiranga-west-kit'

const brick = new Part(), tile = new Part(), win = new Part(), trim = new Part()

// OSM frame offset: the anchor sits at OSM-local (-20.5, 10).
const X = (x: number) => x + 20.5, Y = (y: number) => y - 10

/**
 * Gabled halls side by side across x0..x1 (n of them), running y0..y1 with
 * their ridges along y and gable ends north and south; eaves e, ridge r.
 * The long wall at x = street faces the street and gets the window rows.
 */
function halls(x0: number, x1: number, y0: number, y1: number, n: number, e: number, r: number, street: number) {
  const w = (x1 - x0) / n, o = 0.4
  for (let i = 0; i < n; i++) {
    const a = x0 + w * i, b = a + w, m = (a + b) / 2
    box(brick, rect(a, b, y0, y1), 0, e, { top: false })
    const s0: V3[] = [[a - o, y1 + o, e - 0.25], [a - o, y0 - o, e - 0.25], [m, y0 - o, r], [m, y1 + o, r]]
    const s1: V3[] = [[b + o, y0 - o, e - 0.25], [b + o, y1 + o, e - 0.25], [m, y1 + o, r], [m, y0 - o, r]]
    for (const q of [s0, s1]) {
      tile.quad(q[0], q[1], q[2], q[3])
      tile.quad(q[1], q[0], q[3], q[2])
    }
    brick.tri([a, y0, e], [b, y0, e], [m, y0, r])
    brick.tri([b, y1, e], [a, y1, e], [m, y1, r])
    // Gable ends: a window pair and a round vent under the ridge.
    for (const f of [faceOf([a, y0], [b, y0]), faceOf([b, y1], [a, y1])]) {
      fpanel(win, f, w / 2 - 2.4, w / 2 - 0.6, 1.4, 4.0, 0.06)
      fpanel(win, f, w / 2 + 0.6, w / 2 + 2.4, 1.4, 4.0, 0.06)
      fpanel(win, f, w / 2 - 0.6, w / 2 + 0.6, e + 0.4, e + 1.3, 0.06)
    }
  }
  // The street wall: industrial windows between brick piers, a concrete band at the eaves.
  const f = street === x1 ? faceOf([x1, y0], [x1, y1]) : faceOf([x0, y1], [x0, y0])
  const L = y1 - y0, k = Math.max(1, Math.round(L / 4.6))
  for (let j = 0; j < k; j++) {
    const c = (L * (j + 0.5)) / k
    fpanel(win, f, c - 1.1, c + 1.1, 1.2, 3.4, 0.06)
  }
  fpanel(trim, f, 0, L, e - 0.35, e - 0.05, 0.04)
}

// West sheds, main block and north end, their long east wall on the street at x = -8.
halls(X(-59.8), X(-8.0), Y(-22.5), Y(71.8), 4, 5.0, 8.0, X(-8.0))
halls(X(-23.2), X(-7.4), Y(71.8), Y(80.6), 1, 5.0, 7.0, X(-7.4))
// The north shed (way/519784051) behind the main block, its north side cut on a slant.
halls(X(-59.4), X(-23.2), Y(72.2), Y(81.4), 3, 5.0, 7.4, X(-23.2))
{
  const r = ([[-23.3, 81.4], [-56.4, 91.5], [-59.1, 89.3], [-59.2, 81.4]] as XY[]).map(([x, y]) => [X(x), Y(y)] as XY)
  prism(brick, r, 0, 5.0, { top: false })
  prism(trim, r, 5.0, 5.4)
}
// West sheds, south block behind the cross passage.
halls(X(-60.9), X(-9.0), Y(-58.0), Y(-28.0), 4, 5.0, 7.8, X(-9.0))
// East sheds across the street, their long west wall on it at x = 0.
halls(X(0.2), X(19.6), Y(-22.5), Y(43.6), 2, 5.5, 8.5, X(0.2))
halls(X(7.4), X(20.1), Y(43.6), Y(54.4), 1, 5.5, 8.0, X(7.4))
// South-east shed and the small blocks beside it.
halls(X(-0.7), X(18.5), Y(-58.6), Y(-29.0), 2, 5.0, 7.8, X(-0.7))
{
  const small: [XY[], number][] = [
    [[[-0.7, -46.1], [-0.8, -55.6], [-9.0, -55.8], [-8.9, -46.2]], 4.6],
    [[[0.1, -58.6], [8.9, -58.6], [8.9, -62.1], [0.0, -62.0]], 3.2],
  ]
  for (const [ring, h] of small) {
    const r = ring.map(([x, y]) => [X(x), Y(y)] as XY)
    prism(brick, r, 0, h - 0.4, { top: false })
    prism(trim, r, h - 0.4, h)
  }
}

await finishModel('sao-paulo-sesc-pompeia-galpoes', 'SESC Pompeia (factory sheds)', [
  { part: brick, material: finish('sesc-brick', 0xc99077) },
  { part: tile, material: PALETTE.terracotta },
  { part: win, material: PALETTE.window },
  { part: trim, material: PALETTE.trim },
], { osm: 'way/519784033', footprint: [81, 143], height: 8.5 })
