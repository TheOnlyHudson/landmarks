/**
 * Ministerio de Comunicaciones (MINCOM, now Ministerio de la Informática y
 * las Comunicaciones), Plaza de la Revolución, Havana — procedural,
 * CC0-1.0, no textures.
 * bun generators/hav-mincom.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 68°, the long axis of
 * the outline. Anchor at the area centroid of OSM way/23876190:
 * -82.3844878, 23.1252391. The model's -y side (facing 248°) is the front
 * on the plaza, with the tall white panel in its middle.
 *
 * Evidence
 * - OSM (measured): way/23876190 (building=office, 9 levels, the MINCOM,
 *   on Avenida Independencia): the bent slab facing the plaza, curved at
 *   its west end. way/323524057 (6 levels, also tagged MINCOM) is the lower
 *   block behind it; it is not drawn and not replaced.
 * - Photos (Wikimedia Commons; looked at, measured, not traced):
 *   front, DnTrotaMundos, CC BY 3.0,
 *     https://commons.wikimedia.org/wiki/File:Mural_de_Camilo_Cienfuegos_en_Plaza_de_la_Revoluci%C3%B3n_-_panoramio.jpg;
 *   from the south, Elserbio00, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Camilo_Cienfuegos_Plaza_de_la_Revolucion.jpg;
 *   front, Carlos Reusser Monsalvez, CC BY 2.0,
 *     https://commons.wikimedia.org/wiki/File:Homenaje_a_Camilo_Cienfuegos_en_La_Habana.jpg.
 *
 * Numbers (estimated from the frontal photo against OSM's 19 m panel face)
 * - Slab: 9 storeys to 31 m; ribbon windows grouped here three storeys to
 *   a panel; ground floor recessed.
 * - The white tiled panel: 19.5 m wide on the front's middle, from 2 m to
 *   38 m, standing 7 m above the roof; a pale grid of joints. It stands
 *   0.85 m proud of the chord of the front (the OSM wall bows out 0.73 m
 *   behind it), so its two ends reach up to 0.85 m past the outline, as
 *   the real panel stands proud of the slab.
 *
 * Not modelled: the steel outline of Camilo Cienfuegos and "Vas bien,
 * Fidel" on the panel. It is Enrique Ávila's 2009 artwork, in copyright; a
 * traced copy can't go into a CC0 model without a licence or a confirmed
 * freedom-of-panorama exception, so the panel is left blank. The lattice
 * antenna mast behind is a separate structure and is left out.
 *
 * Night: the panel is floodlit (`_FLOODLIGHT`); windows glow.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'

type XY = [number, number]
const wall = new Part(), panel = new Part(), win = new Part(), shade = new Part(), roof = new Part(), joint = new Part()

function tri(p: Part, a: V3, b: V3, c: V3) { p.tri(a, b, c) }
function quad(p: Part, a: V3, b: V3, c: V3, d: V3) { tri(p, a, b, c); tri(p, a, c, d) }
function triangulate(ring: XY[]): [number, number, number][] {
  const idx = ring.map((_, i) => i), out: [number, number, number][] = []
  const area2 = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const inside = (p: XY, a: XY, b: XY, c: XY) => area2(a, b, p) > 1e-9 && area2(b, c, p) > 1e-9 && area2(c, a, p) > 1e-9
  let guard = 0
  while (idx.length > 3 && guard++ < 10000) {
    let clipped = false
    for (let k = 0; k < idx.length; k++) {
      const i0 = idx[(k + idx.length - 1) % idx.length], i1 = idx[k], i2 = idx[(k + 1) % idx.length]
      const ar = area2(ring[i0], ring[i1], ring[i2])
      if (ar <= 1e-9) { if (Math.abs(ar) <= 1e-9) { idx.splice(k, 1); clipped = true; break } continue }
      if (idx.some((j) => j !== i0 && j !== i1 && j !== i2 && inside(ring[j], ring[i0], ring[i1], ring[i2]))) continue
      out.push([i0, i1, i2]); idx.splice(k, 1); clipped = true; break
    }
    if (!clipped) throw new Error('triangulation failed')
  }
  if (idx.length === 3) out.push([idx[0], idx[1], idx[2]])
  return out
}

// The OSM outline in this frame, counter-clockwise from above.
const PLAN: XY[] = [
  [-32.7, -0.8], [-32.0, -1.3], [-22.2, -8.2], [-13.7, -12.5], [-3.4, -11.5], [5.3, -9.3], [32.5, -2.3], [29.0, 13.2],
  [-7.5, 3.1], [-21.9, 12.6], [-22.8, 13.3],
]
const H = 31
// The panel's face along the front, from (-13.7, -12.5) to (5.3, -9.3).
const PA: XY = [-13.7, -12.5], PB: XY = [5.3, -9.3]
const PL = Math.hypot(PB[0] - PA[0], PB[1] - PA[1]), PT: XY = [(PB[0] - PA[0]) / PL, (PB[1] - PA[1]) / PL], PN: XY = [PT[1], -PT[0]] // outward
const onPanel = (a: XY, b: XY) => {
  const d = (p: XY) => Math.abs((p[0] - PA[0]) * PN[0] + (p[1] - PA[1]) * PN[1]) < 1.2
  return d(a) && d(b)
}

// Walls with grouped window panels.
for (let i = 0; i < PLAN.length; i++) {
  const a = PLAN[i], b = PLAN[(i + 1) % PLAN.length]
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [t[1], -t[0]]
  quad(wall, [...a, 0], [...b, 0], [...b, H], [...a, H])
  if (onPanel(a, b) || L < 3) continue
  const P = (u: number, z: number): V3 => [a[0] + t[0] * u + n[0] * 0.05, a[1] + t[1] * u + n[1] * 0.05, z]
  const bays = Math.max(1, Math.round(L / 9)), bw = L / bays
  for (let k = 0; k < bays; k++) {
    const u0 = k * bw + 0.8, u1 = (k + 1) * bw - 0.8
    if (u1 - u0 < 1) continue
    quad(shade, P(u0, 0.4), P(u1, 0.4), P(u1, 3.4), P(u0, 3.4)) // recessed ground floor
    // Ribbon windows behind concrete louvre bands: each panel band spans
    // three storeys between piers, with a pale louvre strip across its middle.
    for (const [z0, z1] of [[4.6, 12.6], [13.8, 21.8], [23.0, 29.8]]) {
      quad(win, P(u0, z0), P(u1, z0), P(u1, z1), P(u0, z1))
      const zm = (z0 + z1) / 2
      const Q = (u: number, z: number): V3 => [a[0] + t[0] * u + n[0] * 0.1, a[1] + t[1] * u + n[1] * 0.1, z]
      quad(wall, Q(u0, zm - 0.6), Q(u1, zm - 0.6), Q(u1, zm + 0.6), Q(u0, zm + 0.6))
    }
  }
}
for (const [a, b, c] of triangulate(PLAN)) tri(roof, [...PLAN[a], H], [...PLAN[b], H], [...PLAN[c], H])

// The white panel: a slab 1.2 m deep on the front's middle, to 38 m.
{
  const D = 1.2, Z0 = 2, Z1 = 38
  const P = (u: number, d: number, z: number): V3 => [PA[0] + PT[0] * u - PN[0] * d, PA[1] + PT[1] * u - PN[1] * d, z]
  const f = 0.85 // proud of the slab's wall, which bows out 0.73 m at the middle (OSM)
  quad(panel, P(0, -f, Z0), P(PL, -f, Z0), P(PL, -f, Z1), P(0, -f, Z1)) // face
  quad(panel, P(PL, -f, Z0), P(PL, D, Z0), P(PL, D, Z1), P(PL, -f, Z1))
  quad(panel, P(0, D, Z0), P(0, -f, Z0), P(0, -f, Z1), P(0, D, Z1))
  quad(panel, P(PL, D, H), P(0, D, H), P(0, D, Z1), P(PL, D, Z1)) // back, above the roof
  quad(panel, P(0, -f, Z1), P(PL, -f, Z1), P(PL, D, Z1), P(0, D, Z1)) // top
  quad(shade, P(0, D, Z0), P(PL, D, Z0), P(PL, -f, Z0), P(0, -f, Z0)) // soffit
  // Its grid of tile joints, a few bold lines only.
  for (let k = 1; k < 4; k++) {
    const u = (PL * k) / 4
    quad(joint, P(u - 0.08, -f - 0.03, Z0), P(u + 0.08, -f - 0.03, Z0), P(u + 0.08, -f - 0.03, Z1), P(u - 0.08, -f - 0.03, Z1))
  }
  for (let z = Z0 + 6; z < Z1; z += 6) quad(joint, P(0, -f - 0.03, z - 0.08), P(PL, -f - 0.03, z - 0.08), P(PL, -f - 0.03, z + 0.08), P(0, -f - 0.03, z + 0.08))
}

const flood = (_p: V3, n: V3): number => (n[2] > 0.7 ? 0.2 : 1)
const parts = [
  { part: wall, material: finish('mincom-concrete', 0xe0dccf) },
  { part: panel, material: { ...finish('mincom-panel', 0xf4f2ec), floodlight: flood } },
  { part: win, material: windowVariant(2, 0xa9bccb) },
  { part: shade, material: finish('ground-shade', 0x6f6a64) },
  { part: roof, material: PALETTE.roof },
  { part: joint, material: finish('panel-joint', 0xd8d6cf) },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Ministerio de Comunicaciones', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  bearing: 68, osm: 'way/23876190', height: 38,
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL('../models/hav-mincom.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
for (const { part, material } of parts) console.log(`  ${material.name}: ${part.triangles}`)
