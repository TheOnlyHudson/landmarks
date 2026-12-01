/**
 * Biblioteca Latino-Americana Victor Civita, Memorial da América Latina,
 * São Paulo — procedural, CC0-1.0, no textures.
 * bun generators/sao-paulo-memorial-biblioteca.ts
 *
 * Oscar Niemeyer, 1989. "Two vaults resting on a long central beam, 90 m
 * long" between supports outside the building; "the vault of smaller
 * radius marks the entrance, clad in black glass" (pt.wikipedia, "Memorial
 * da América Latina"). Frame: x along the beam (placed at bearing 4.4, so
 * x points 94°), y across it; the Praça Cívica is on the +y (north) side.
 * Anchor -46.665689, -23.527961, the middle of the OSM outline
 * way/301417281.
 *
 * From the OSM outline, in this frame:
 * - blade pylons about 2.4 x 5.5 m at x -44.7 and +45.2 (90 m apart, as
 *   published), on y ≈ 1.1, the beam between them;
 * - the west vault x -30..-2, the east vault x 10.5..31, both spanning
 *   y -16..15 across the beam, which rests on their crowns (p1: the
 *   vaults seen side-on from the plaza, the beam just above their tops);
 * - between them, set back to y 9 (the outline's notch), the black-glass
 *   entrance.
 * Heights from p1 and p2, scaled by the 7 m Mão: vault crowns 7.6 m, under
 * the beam (7.6-12.2 m), pylons 22 m; the east pylon's top is cut on a
 * slant (p1). OSM's 4.1 m is an average over the vaults.
 *
 * Colours: white concrete, black glass. Night: glazing lit, concrete
 * floodlit.
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Memorial da América Latina 02.JPG — Dornicke, public domain
 *  p2 Biblioteca Latino Americana.jpg — Cfortsilva, CC BY-SA 4.0
 *  p3 Memorial da América Latina 01.JPG — Dornicke, public domain
 *  p4 Memorial da América Latina em São Paulo Brasil.jpg — Ana Paula Hirama, CC BY-SA 2.0 (aerial)
 *  p5 Foto Panorâmica Biblioteca Latino-Americana.jpg — Gigi Perez, CC BY-SA 4.0
 * Look-only sources: none. Doubts: heights estimated; the south side is
 * not seen in any photo found and mirrors the north.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { arc, bbox, endWall, finishModel, rect, sheet } from './sao-paulo-ipiranga-west-kit'

const white = new Part(), glass = new Part()

const BY = 1.1, B0 = 7.6, B1 = 12.2

/** A barrel vault along x0..x1 spanning y0..y1 (across the beam), crown h, glazed ends. */
function vault(x0: number, x1: number, y0: number, y1: number, h: number, shell: Part, ends: Part) {
  const s = y1 - y0, cy = (y0 + y1) / 2
  const prof = arc(s, h, 12).map(([u, z]) => [cy - u, z] as [number, number]) // north to south
  const rows: V3[][] = [0, 1, 2, 3].map((i) => prof.map(([y, z]) => [x0 + ((x1 - x0) * i) / 3, y, z] as V3))
  sheet(shell, rows, [(x0 + x1) / 2, cy, 80])
  // West end seen from the west runs north to south (left to right); east end the other way.
  endWall(ends, rows[0], 0)
  endWall(ends, [...rows[3]].reverse(), 0)
}

vault(-30, -2, -16, 15.3, B0, white, glass)
vault(10.5, 31, -16, 13.5, B0, white, glass)
// The black-glass entrance between them, set back from the plaza (the outline's notch).
vault(-2, 10.5, -14, 9.0, B0 - 1.4, glass, glass)

// The 90 m beam on its two blade pylons.
bbox(white, rect(-44.7, 45.2, BY - 1.1, BY + 1.1), B0, B1, 0.3, true)
for (const [x, top, slant] of [[-44.7, 22, 0], [45.2, 22, 3.5]] as [number, number, number][]) {
  const x0 = x - 1.2, x1 = x + 1.2, y0 = BY - 2.75, y1 = BY + 2.75
  const b: V3[] = [[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]]
  // The slanted top falls towards the plaza (+y).
  const t: V3[] = [[x0, y0, top], [x1, y0, top], [x1, y1, top - slant], [x0, y1, top - slant]]
  white.loft([b, t])
  white.quad(t[0], t[1], t[2], t[3])
}

const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : 0.6)
await finishModel('sao-paulo-memorial-biblioteca', 'Biblioteca Latino-Americana', [
  { part: white, material: { ...finish('niemeyer-white', 0xf4f1ea), floodlight: lit } },
  { part: glass, material: { ...PALETTE.window, color: 0x4a4f57 } },
], { bearing: 4.4, osm: 'way/301417281', footprint: [92.4, 31.6], height: 22 })
