/**
 * Ministerio del Interior (MININT), Plaza de la Revolución, Havana —
 * procedural, CC0-1.0, no textures.
 * bun generators/hav-minint.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 19°, the slab's axis.
 * Anchor at the area centroid of OSM way/23876196: -82.3862671,
 * 23.1256994. The model's -y face (facing 199°) is the front on the plaza.
 *
 * Evidence
 * - OSM (measured): way/23876196 (building=office, 9 levels): the slab
 *   x -35…34.2, y -6.8…10.4, and in front of it, x 3.4…25.3, y -20.4…
 *   -12.2, the block that carries the Che outline. (The assignment's
 *   way/319925513 does not exist near here; the buildings behind,
 *   way/403318782, way/403318781 and part way/23876197, are other MININT
 *   buildings and are not drawn.)
 * - Published: the Che outline by Enrique Ávila, welded steel, 1993; the
 *   handwritten "Hasta la Victoria Siempre" (Wikipedia, "Plaza de la
 *   Revolución").
 * - Photos (Wikimedia Commons; looked at and measured, not traced; the
 *   first is near-orthographic):
 *   front, Karl Oppolzer, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Havana_interior_ministry.jpg;
 *   front with flag, Martin Abegglen, CC BY-SA 2.0,
 *     https://commons.wikimedia.org/wiki/File:Ministry_of_the_Interior_of_Cuba_with_flag.jpg;
 *   from the plaza with the MINCOM, Mmoyaq, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:Plaza_de_la_Revoluci%C3%B3n,_Guevara_y_Cienfuegos.JPG;
 *   close-up and front, Luis Alvaz, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Relieve_escult%C3%B3rico_del_Che_Guevara_en_el_edificio_del_Ministerio_del_Interior_05.jpg,
 *     https://commons.wikimedia.org/wiki/File:Relieve_escult%C3%B3rico_del_Che_Guevara_en_el_edificio_del_Ministerio_del_Interior_03.jpg.
 *
 * Numbers
 * - Che block: 20 m face (the OSM front block, squared), scaled at
 *   34.25 px/m on the first photo: blank stone panel from 4 m (over the
 *   recessed ground floor) to 40 m.
 * - Slab: 9 storeys to 32 m (photo against the block): a pale concrete
 *   brise-soleil grid, drawn as pale wall with window panels two bays wide
 *   and three storeys tall, deep piers and spandrels between.
 *
 * Not modelled: the steel outline of Che Guevara and the handwritten
 * "Hasta la Victoria Siempre" on the block's face. The outline is Enrique
 * Ávila's 1993 artwork (after Alberto Korda's 1960 photograph), still in
 * copyright; a traced copy can't go into a CC0 model without a licence or a
 * confirmed freedom-of-panorama exception, so the face is left as the
 * blank stone panel it is mounted on. It can be added later if that is
 * cleared.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'

const stone = new Part(), concrete = new Part(), win = new Part(), shade = new Part(), roof = new Part()

function tri(p: Part, a: V3, b: V3, c: V3) { p.tri(a, b, c) }
function quad(p: Part, a: V3, b: V3, c: V3, d: V3) { tri(p, a, b, c); tri(p, a, c, d) }
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p) {
  quad(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
  quad(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
  quad(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
  quad(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
  if (top) quad(top, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
}

// ---------------------------------------------------------------------------
// The slab: concrete brise-soleil grid over dark glazing, nine storeys.

const SX0 = -35, SX1 = 34.2, SY0 = -6.8, SY1 = 10.4, SH = 32
box(concrete, SX0, SX1, SY0, SY1, 0, SH, roof)
/** A brise-soleil face: pale concrete with window panels two bays (6.8 m) wide and three storeys tall, wide piers and spandrels between. */
function grid(o: [number, number], t: [number, number], L: number, z0: number, z1: number) {
  const n: [number, number] = [t[1], -t[0]]
  const P = (u: number, off: number, z: number): V3 => [o[0] + t[0] * u + n[0] * off, o[1] + t[1] * u + n[1] * off, z]
  const bays = Math.max(1, Math.round(L / 6.8)), bw = L / bays, groups: [number, number][] = [[4.2, 12.4], [14.0, 22.2], [23.8, 30.6]]
  for (let b = 0; b < bays; b++) for (const [g0, g1] of groups) {
    if (g1 <= z0 || g0 >= z1) continue
    const u0 = b * bw + 1.0, u1 = (b + 1) * bw - 1.0
    quad(win, P(u0, 0.05, Math.max(g0, z0)), P(u1, 0.05, Math.max(g0, z0)), P(u1, 0.05, Math.min(g1, z1)), P(u0, 0.05, Math.min(g1, z1)))
  }
}
grid([SX0, SY0], [1, 0], 3.5 - SX0, 0, SH)
grid([23.5, SY0], [1, 0], SX1 - 23.5, 0, SH)
grid([SX1, SY1], [-1, 0], SX1 - SX0, 0, SH)

// ---------------------------------------------------------------------------
// The Che block: a blank stone panel on a recessed ground floor.

const CX0 = 3.5, CX1 = 23.5, CY0 = -19.5, CY1 = SY0, CH = 40, BASE = 4
box(stone, CX0, CX1, CY0, CY1, BASE, CH, roof)
box(shade, CX0 + 1.2, CX1 - 1.2, CY0 + 2.0, CY1, 0, BASE, null) // the recessed, glazed ground floor
quad(stone, [CX0, CY1, BASE], [CX1, CY1, BASE], [CX1, CY0, BASE], [CX0, CY0, BASE]) // soffit over it
for (const x of [CX0 + 0.6, (CX0 + CX1) / 2, CX1 - 0.6]) box(stone, x - 0.4, x + 0.4, CY0 + 0.2, CY0 + 1.0, 0, BASE, null) // pilotis
// Narrow window slits up the east side (photo).
for (let z = 6; z < CH - 3; z += 3.4) quad(win, [CX1 + 0.05, CY0 + 3, z], [CX1 + 0.05, CY1 - 1, z], [CX1 + 0.05, CY1 - 1, z + 1.1], [CX1 + 0.05, CY0 + 3, z + 1.1])

// ---------------------------------------------------------------------------
// Colours: the block's pale travertine-like stone; the slab's grid pale
// concrete over its deep cells; the ground floor in shadow; flat roofs grey.
const flood = (_p: V3, n: V3): number => (n[2] > 0.7 ? 0.2 : 0.7)
const parts = [
  { part: stone, material: { ...finish('minint-stone', 0xe2ded4), floodlight: flood } },
  { part: concrete, material: finish('minint-concrete', 0xe8e4da) },
  { part: win, material: windowVariant(2, 0x9fb0bd) }, // the slab's recessed glazing behind the brise-soleil reads light
  { part: shade, material: finish('ground-shade', 0x6f6a64) },
  { part: roof, material: PALETTE.roof },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 6500) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Ministerio del Interior', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  bearing: 19, osm: 'way/23876196', height: CH,
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL('../models/hav-minint.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
for (const { part, material } of parts) console.log(`  ${material.name}: ${part.triangles}`)
