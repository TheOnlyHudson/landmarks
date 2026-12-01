/**
 * Auditório Simón Bolívar, Memorial da América Latina, São Paulo —
 * procedural, CC0-1.0, no textures. bun generators/sao-paulo-memorial-auditorio.ts
 *
 * Oscar Niemeyer, 1989; rebuilt after the 2013 fire. Twin concrete shells
 * side by side, "a re-reading of Pampulha" (pt.wikipedia, "Memorial da
 * América Latina"). Frame: x along the shells (placed at bearing 13, so x
 * points 103°, the glazed entrance ends at -x, the stage at +x), y across.
 * Anchor -46.662064, -23.526836, inside the OSM outline way/171487631.
 *
 * From the OSM outline, in this frame: the north side straight at y 33.6,
 * x -52..42; the south side slanting from y -43 (x -42) to -21 (x 48); the
 * west entrance canopy x -59..-46, y -19..6; the rounded stage end x 44..60,
 * y -4..14. Two equal parabolic shells side by side, each 38 m across and
 * 25 m high, meeting in a valley at half height (p1, p2: seen end-on, the
 * valley half way up); the south shell is shorter where the outline's south
 * side cuts in. Heights ESTIMATED from p1, p2 and the aerial p3 (OSM's
 * 7.8 m is not the shells' height). The third, smaller vault the article
 * mentions is not identified in any photo found and is left out.
 *
 * Colours: white concrete, dark glass in the shells' ends. Night: the ends
 * glow, the shells are floodlit.
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Auditório Simón Bolívar 01.jpg — Dornicke, public domain
 *  p2 Auditório Simón Bolívar 02.jpg — Dornicke, public domain
 *  p3 Memorial da América Latina em São Paulo Brasil.jpg — Ana Paula Hirama, CC BY-SA 2.0 (aerial)
 * Look-only sources: none. Doubts: shell height and the stage end are
 * estimated; the shells may taper toward the stage.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bbox, cylinder, endWall, finishModel, rect, sheet } from './sao-paulo-ipiranga-west-kit'

const white = new Part(), glass = new Part()

const S = 38, H = 25, C = 13.5, MID = 1.1

/** One shell centred at cy, from x0 to x1; its inner side stops in the valley at y = MID unless `full`. */
function shell(cy: number, x0: number, x1: number, full = false) {
  const z = (y: number) => H * (1 - (2 * (y - cy) / S) ** 2)
  const north = cy + S / 2, south = cy - S / 2
  const ya = cy > MID ? north : full ? north : MID, yb = cy > MID ? (full ? south : MID) : south
  const n = 16
  const prof = Array.from({ length: n + 1 }, (_, k) => { const y = ya + ((yb - ya) * k) / n; return [y, Math.max(0, z(y))] as [number, number] })
  const rows: V3[][] = [0, 1, 2, 3, 4].map((i) => prof.map(([y, zz]) => [x0 + ((x1 - x0) * i) / 4, y, zz] as V3))
  sheet(white, rows, [(x0 + x1) / 2, cy, 90])
  // Glazed ends, set 1.5 m back so the shell's edge reads; the west end seen from the west runs north to south.
  const back = (row: V3[], d: number) => row.map(([x, y, zz]) => [x + d, y, zz] as V3)
  endWall(glass, back(rows[0], 1.5), 0)
  endWall(glass, back([...rows[4]].reverse(), -1.5), 0)
}
shell(MID + C, -52, 16)
shell(MID + C, 16, 42, true)
shell(MID - C, -44, 16)

// The entrance canopy on the west (the outline's west block), a slab on two posts, and the rounded stage end.
bbox(white, rect(-59.6, -45.4, -19.6, 6.6), 4.4, 5.2, 0.25, true)
for (const y of [-15, 2]) bbox(white, rect(-58, -57, y - 0.5, y + 0.5), 0, 4.4, 0.2)
bbox(white, rect(40, 50, -4, 14), 0, 14, 0.4)
cylinder(white, 50, 5, 9, 0, 14, 16, true)

const lit = (p: V3, n: V3) => (n[2] > 0.8 ? 0.15 : 0.55)
await finishModel('sao-paulo-memorial-auditorio', 'Auditório Simón Bolívar', [
  { part: white, material: { ...finish('niemeyer-white', 0xf4f1ea), floodlight: lit } },
  { part: glass, material: { ...PALETTE.window, color: 0x4a4f57 } },
], { bearing: 13, osm: 'way/171487631', footprint: [119, 79], height: H })
