/**
 * Platina 220 (São Paulo, Tatuapé; Königsberger Vannucchi, completed 2022)
 * — procedural, CC0-1.0.  bun generators/sao-paulo-platina-220.ts
 *
 * A slender white tower, 172 m and 50 floors, its faces scattered with
 * dark windows in a random "pixel" pattern, standing out of a lower
 * grey-brown block with regular window rows that wraps its sides and back
 * to about 75 m. On the street front the white face runs to the ground,
 * flanked by the block.
 *
 * Frame: x along the plan's long side toward Rua Bom Sucesso (east-north-
 * east), y across it, z up, metres; placed at bearing 347.3 so x points to
 * 77.3 deg, the OSM outline's long edges. Anchor -46.5773757, -23.5426685,
 * the outline's centre.
 *
 * Sources:
 *  - OSM way/765992032 (height 172, building:levels 50, Q43685037): a
 *    near-rectangle 36.1 x 25.8 m (its west edge slants 2 m; a 2 m notch at
 *    the north-west corner is left out).
 *  - Published: 172 m, 50 floors (pt.wikipedia "Platina 220", Folha de
 *    S.Paulo 2022-08-30).
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    p1 "Platina 220 2.jpg", Vrsooo, CC BY-SA 4.0 (from the south-west:
 *       the white tower over the grey block);
 *    p4 "Platina 220 building in June 2024.jpg", Vrsooo, CC0 (night);
 *    p7 "Platina 220.jpg", Agent010, CC BY-SA 4.0 (the street front: the
 *       white face to the ground between grey flanks);
 *    p10 "Lateral Platina220.jpg", Vrsooo, CC BY-SA 4.0 (the long side:
 *       the brown-grey block with window rows, the white tower above);
 *    p12 "Tatuapé skyline.jpg", Vrsooo, CC BY-SA 4.0 (far view).
 *  - ESTIMATED from the photos: the block's top at 75 m (p1: 43% of the
 *    height); the white tower 30 m long and 18 m wide (p10 shows it at about
 *    72% of the block's side, p7 at 60% of the front, p1 about a fifth as
 *    wide as it is tall; the 30 x 18 m shaft splits the difference), flush
 *    with the street front; the
 *    pixel pattern drawn as single windows on a 3.2 m bay grid, about two
 *    bays in five, by a fixed hash (the real pattern isn't copied
 *    window by window); the block's windows as two-storey panels.
 *  - Left out: the entrance canopy and the shops' podium.
 *
 * Night: the windows glow.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { face } from './bridge-kit'

const H = 172, FLOOR = H / 50, H1 = 75
const BX: [number, number] = [-18.05, 17.4], BY: [number, number] = [-12.9, 12.9]   // the block (front set back 0.65 m)
const TX: [number, number] = [-12, 18.05], TY: [number, number] = [-9, 9]      // the white tower

const white = new Part(), block = new Part(), roof = new Part(), win = new Part(), win2 = new Part()

/** A box's four walls and top. */
function box(p: Part, [x0, x1]: [number, number], [y0, y1]: [number, number], z0: number, z1: number, top: Part) {
  face(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0])
  face(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], [1, 0, 0])
  face(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [0, 1, 0])
  face(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [-1, 0, 0])
  face(top, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1])
}

/** A window panel on a wall: from point `o` along unit `u` (s0..s1), z0..z1, 0.05 m out along `n`. */
function panel(p: Part, o: [number, number], u: [number, number], n: [number, number], s0: number, s1: number, z0: number, z1: number) {
  const P = (s: number, z: number): V3 => [o[0] + u[0] * s + n[0] * 0.05, o[1] + u[1] * s + n[1] * 0.05, z]
  face(p, P(s0, z0), P(s1, z0), P(s1, z1), P(s0, z1), [n[0], n[1], 0])
}

function hash(a: number, b: number, c: number) {
  let h = (a * 374761393 + b * 668265263 + c * 2246822519) >>> 0
  h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0
  return (h ^ (h >>> 16)) >>> 0
}

box(white, TX, TY, 0, H, roof)
box(block, BX, BY, 0, H1, roof)
// A parapet lip round the tower's roof.
for (const [a, b, n] of [[[TX[0], TY[0]], [TX[1], TY[0]], [0, -1]], [[TX[1], TY[0]], [TX[1], TY[1]], [1, 0]], [[TX[1], TY[1]], [TX[0], TY[1]], [0, 1]], [[TX[0], TY[1]], [TX[0], TY[0]], [-1, 0]]] as [[number, number], [number, number], [number, number]][])
  face(white, [a[0], a[1], H], [b[0], b[1], H], [b[0], b[1], H + 1.2], [a[0], a[1], H + 1.2], [n[0], n[1], 0])

// The tower's four faces: origin, direction along, outward normal, length, and the lowest z with nothing in front.
const faces: { o: [number, number]; u: [number, number]; n: [number, number]; len: number; z0: number; id: number }[] = [
  { o: [TX[1], TY[0]], u: [0, 1], n: [1, 0], len: TY[1] - TY[0], z0: 7, id: 1 },      // the street front, to the ground
  { o: [TX[0], TY[0]], u: [1, 0], n: [0, -1], len: TX[1] - TX[0], z0: H1 + 1, id: 2 },
  { o: [TX[1], TY[1]], u: [-1, 0], n: [0, 1], len: TX[1] - TX[0], z0: H1 + 1, id: 3 },
  { o: [TX[0], TY[1]], u: [0, -1], n: [-1, 0], len: TY[1] - TY[0], z0: H1 + 1, id: 4 },
]
for (const f of faces) {
  const bays = Math.floor((f.len - 1.6) / 3.2), m = (f.len - bays * 3.2) / 2
  for (let fl = Math.ceil(f.z0 / FLOOR); fl < 49; fl++) {
    for (let b = 0; b < bays; b++) {
      if (hash(f.id, fl, b) % 5 > 1) continue
      const s0 = m + b * 3.2 + 0.4, z0 = fl * FLOOR + 0.5
      panel(win, f.o, f.u, f.n, s0, s0 + 2.4, z0, z0 + FLOOR - 0.9)
    }
  }
  // The shop front's glazing under the street face.
  if (f.id === 1) panel(win, f.o, f.u, f.n, 0.6, f.len - 0.6, 0.6, 6.2)
}

// The block's walls: two-storey window panels per bay, where the block shows.
const blockFaces: { o: [number, number]; u: [number, number]; n: [number, number]; len: number; skip?: [number, number] }[] = [
  { o: [BX[0], BY[0]], u: [1, 0], n: [0, -1], len: BX[1] - BX[0] },
  { o: [BX[1], BY[1]], u: [-1, 0], n: [0, 1], len: BX[1] - BX[0] },
  { o: [BX[0], BY[1]], u: [0, -1], n: [-1, 0], len: BY[1] - BY[0] },
  { o: [BX[1], BY[0]], u: [0, 1], n: [1, 0], len: BY[1] - BY[0], skip: [TY[0] - BY[0] - 0.8, TY[1] - BY[0] + 0.8] },
]
for (const f of blockFaces) {
  const bays = Math.floor((f.len - 1.2) / 3.6), m = (f.len - bays * 3.6) / 2
  for (let z = 2 * FLOOR; z + 2 * FLOOR <= H1 - 1; z += 2 * FLOOR) {
    for (let b = 0; b < bays; b++) {
      const s0 = m + b * 3.6 + 0.5, s1 = s0 + 2.6
      if (f.skip && s1 > f.skip[0] && s0 < f.skip[1]) continue
      panel(win2, f.o, f.u, f.n, s0, s1, z + 0.6, z + 2 * FLOOR - 0.6)
    }
  }
}

const glb = writeGlb('Platina 220', [
  { part: white, material: finish('white-cladding', 0xf1ebe1) },
  { part: block, material: finish('grey-brown-cladding', 0xa49a90) },
  { part: roof, material: PALETTE.roof },
  { part: win, material: PALETTE.window },
  { part: win2, material: { name: 'window-2', color: 0x6e7c86, roughness: 0.35 } },
], { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the outline centre', bearing: 347.3 })
await Bun.write(new URL('../models/sao-paulo-platina-220.glb', import.meta.url), glb)
console.log('sao-paulo-platina-220.glb', glb.length, 'bytes')
