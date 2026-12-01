/**
 * SESC Pompeia sports towers, São Paulo — procedural, CC0-1.0, no
 * textures. bun generators/sao-paulo-sesc-pompeia.ts
 *
 * Lina Bo Bardi, 1977-86. At the back of the old factory, the two concrete
 * towers, "separated by a not buildable zone" over the buried Água Preta
 * stream and "connected by eight pedestrian walkways" (en.wikipedia), and
 * the water tower beside them. The factory sheds are their own model,
 * sao-paulo-sesc-pompeia-galpoes. Frame: x east, y north, bearing 0.
 * Anchor -46.682830, -23.526525, between the towers.
 *
 * From OSM, in this frame:
 * - way/519784031, tower A (sports): x -20.4..20.4, y -0.9..29.6, with a
 *   stair shaft x 3.3..14 out to y 33.9 on the north; 43.4 m;
 * - way/519785830, tower B (changing rooms): the skewed polygon south of
 *   the strip, x -11.2..12.7, y -34.4..-16.2; 49.4 m;
 * - the deck over the stream (way/727002130) between them, y -15..-2,
 *   which the walkways cross.
 * The water tower (not in OSM) stands in front of B's west face (p2, p5:
 * seen from the strip's west end and from Rua Barão do Bananal), about 6.4 m
 * across and 70 m high (ESTIMATED against A and B in p5), its top flared
 * into a ring of concrete fins (p6).
 * Walkways: eight, in pairs that meet at B's landings, from A's south face
 * (p2, p3, p4); heights read off p2 against A's 43.4 m: landings on B at
 * 8, 15, 21.5 and 28 m.
 * Windows: A's irregular "cave" openings with red frames, five by four on
 * the 30.5 m west face (p5), six by four on the 40.8 m faces (p2, p7); B's small
 * square windows in a grid (p2).
 *
 * Colours: board-marked grey concrete (pulled light), red window frames.
 * Night: the windows glow.
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 SESC Pompeia - São Paulo - 20220726143144.jpg — Joalpe, CC BY-SA 4.0
 *  p2 SESCPompeia.jpg — Thomas Hobbs, CC BY-SA 2.0
 *  p3 Lina Bo Bardi, SESC Pompéia (5391718290).jpg — paulisson miura, CC BY 2.0
 *  p4 Passarelas do Sesc Pompeia.jpg — PedroTorres2002, CC BY-SA 4.0
 *  p5 Estação SESC-Pompeia • Linha 6 Laranja • São Paulo Metro • construção em julho 2022 • 2.jpg — Geogast, CC BY 4.0
 *  p6 Sesc Pompéia (4760595204).jpg — Andreia Reis, CC BY 2.0 (water tower top)
 *  p7 Sesc Pompéia - panoramio.jpg — CORRETOR-CARVALHO, CC BY-SA 3.0
 * Look-only sources: none. Doubts: the water tower's position and height
 * are estimated from photos (no OSM outline); the walkways' exact heights
 * and plan angles; B's skewed outline is taken from OSM as it is.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { annulus, beam, blob, bbox, ccw, cylinder, faceOf, finishModel, fpanel, prism, rect, type Face, type XY } from './sao-paulo-ipiranga-west-kit'

const concrete = new Part(), red = new Part(), win = new Part()

const A = rect(-20.4, 20.4, -0.9, 29.6), AH = 43.4
const SHAFT = rect(3.3, 14.0, 29.6, 33.9)
const B: XY[] = ccw([[4.6, -16.2], [12.7, -21.3], [7.6, -29.4], [4.5, -27.4], [0, -34.4], [-11.2, -27.2], [-4.6, -16.9], [1.6, -16.9], [3.4, -18.1]])
const BH = 49.4

// Tower A, its roof parapet and the north stair shaft.
bbox(concrete, A, 0, AH, 0.35)
bbox(concrete, SHAFT, 0, AH + 2.0, 0.3)
// Cave windows: red frame, dark opening.
{
  const faces: [Face, number][] = [
    [faceOf([A.x0, A.y0], [A.x1, A.y0]), 6], [faceOf([A.x1, A.y1], [A.x0, A.y1]), 6],
    [faceOf([A.x1, A.y0], [A.x1, A.y1]), 5], [faceOf([A.x0, A.y1], [A.x0, A.y0]), 5],
  ]
  let seed = 1
  for (const [f, n] of faces) {
    const L = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1])
    for (let row = 0; row < 4; row++) for (let i = 0; i < n; i++) {
      const s = (L * (i + 0.5)) / n + (row % 2 ? 0.9 : -0.9), z = 11 + row * 8.4
      if (f.a[1] === A.y0 && f.b[1] === A.y0 && Math.abs(s + A.x0) < 10.5 && z < 36) continue // the walkways land here
      if (f.a[1] === A.y1 && f.b[1] === A.y1 && A.x1 - s > SHAFT.x0 - 1.6 && A.x1 - s < SHAFT.x1 + 1.6) continue // behind the stair shaft
      blob(red, f, s, z, 1.6, seed, 0.06)
      blob(win, f, s, z, 1.1, seed + 0.3, 0.1)
      seed += 1.7
    }
  }
}

// Tower B, skewed on its plot, with a grid of small square windows.
prism(concrete, B, 0, BH)
for (let i = 0; i < B.length; i++) {
  const a = B[i], b = B[(i + 1) % B.length], f = faceOf(a, b)
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 5 || (Math.abs(a[1] - b[1]) < 0.5 && a[1] > -17.5)) continue // short walls, and the north face the walkways land on
  const n = Math.max(1, Math.floor(L / 3.2))
  for (let k = 0; k < 13; k++) for (let j = 0; j < n; j++) {
    const s = (L * (j + 0.5)) / n + (k % 2 ? 0.4 : -0.4), z = 4.5 + k * 3.35
    fpanel(red, f, s - 0.75, s + 0.75, z - 0.75, z + 0.75, 0.06)
    fpanel(win, f, s - 0.5, s + 0.5, z - 0.5, z + 0.5, 0.1)
  }
}

// The water tower in front of B's west face, flared at the top into a ring of fins.
{
  const cx = -15.0, cy = -21.5, r = 3.2, top = 67
  cylinder(concrete, cx, cy, r, 0, top, 16)
  cylinder(concrete, cx, cy, r, top, top + 1.6, 16, false, r + 1.0)
  annulus(concrete, cx, cy, 0, r + 1.0, top + 1.6, true, 16)
  for (let k = 0; k < 12; k++) {
    const a = (2 * Math.PI * k) / 12, c = Math.cos(a), s = Math.sin(a)
    beam(concrete, [cx + c * (r + 0.4), cy + s * (r + 0.4), top + 1.9], [cx + c * (r + 1.8), cy + s * (r + 1.8), top + 2.6], 0.35, 0.5)
  }
  cylinder(concrete, cx, cy, 1.4, top + 1.6, top + 3.0, 12, true)
}

// The eight walkways, from A's south face to B's landings, crossing the deck.
{
  const yA = A.y0, yB = -16.9, xB = -1.5
  const ways: [number, number, number][] = [ // [x on A, height on A, height on B]
    [-1.5, 8, 8], [5.5, 10.5, 8], [-7.5, 13, 15], [3.5, 15, 15],
    [-1.5, 21.5, 21.5], [6.0, 27, 21.5], [-7.5, 24, 28], [3.5, 34, 28],
  ]
  for (const [xA, hA, hB] of ways) beam(concrete, [xA, yA - 0.2, hA], [xB, yB + 0.4, hB], 2.4, 1.4)
  // B's landings: concrete balconies on its north face.
  for (const h of [8, 15, 21.5, 28]) bbox(concrete, rect(xB - 2.2, xB + 2.2, yB - 0.2, yB + 2.0), h - 1.0, h + 0.6, 0.2, true)
}

await finishModel('sao-paulo-sesc-pompeia', 'SESC Pompeia (towers)', [
  { part: concrete, material: finish('sesc-concrete', 0xd3cec4) },
  { part: red, material: finish('sesc-red', 0xc4483c) },
  { part: win, material: PALETTE.window },
], { osm: 'way/519784031', footprint: [44.6, 72.7], height: 70 })
