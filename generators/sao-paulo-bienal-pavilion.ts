/**
 * Pavilhão da Bienal — Pavilhão Ciccillo Matarazzo, formerly Palácio das
 * Indústrias (1951–54, Oscar Niemeyer and Hélio Uchôa), Parque Ibirapuera,
 * São Paulo — original procedural geometry, CC0-1.0.
 * bun generators/sao-paulo-bienal-pavilion.ts [out.glb]
 *
 * Map frame: x east, y north, z up, metres; origin at the OSM outline's
 * centroid (-46.6545931, -23.5884772) on the ground. Built turned to bearing
 * 52.4°: the model's +y runs along the building's 250 m length to the
 * north-east end; +x faces south-east, toward the Marquise.
 *
 * What makes it the Bienal: a very long, flat white box, 250 × 50 m; a dark
 * glazed ground floor set back behind a row of round columns, so the upper
 * floors float over it; the upper floors' long faces covered in white
 * brise-soleil (vertical louvres) in a frame, under a solid white top band;
 * solid white ends.
 *
 * Sources:
 * - Plan: OSM way/27030314 (height 22.409, source pmsp): a rectangle
 *   49.9 m × 252 m, with a 29 × 11.4 m wing out of the south-east face,
 *   where an entrance canopy on struts reaches out toward the Marquise
 *   (p4, the struts and slab at the right).
 * - Height: OSM 22.4 m (pmsp), published.
 * - Section: p3 and p4: the ground floor is glazed about 3 m behind the
 *   column line, its glass about 6.5 m tall; the upper block's louvres run
 *   in two storey bands between a white bottom band and a white top band
 *   about 2.4 m deep (heights read from the photos, estimated).
 * - Columns: 10 m apart along both long faces (the bay rhythm in p3 and p4;
 *   estimated), drawn as plain round columns.
 * - Louvres: drawn as a broad slate band per 5 m bay and storey, with pale
 *   frame lines between, which is how the louvred face reads from far off
 *   (p2); the slats themselves are too fine to draw.
 *
 * Photos (Wikimedia Commons, all evidence):
 *   p1 "Detalhe do Pavilhão Ciccillo Matarazzo.JPG" — Ana Carolina Terzian, CC BY-SA 4.0
 *   p2 "Parque Ibirapuera com o Pavilhão da Bienal em 2025.jpg" — Boaventuravinicius, CC BY 4.0 (far, from the west)
 *   p3 "Pavilhão da Bienal São Paulo.jpg" — Luisa Panza, CC BY-SA 4.0 (the louvres over the glazed ground floor)
 *   p4 "Werner Haberkorn - Vista pontual do Palácio das Indústrias. no Parque do Ibirapuera. São Paulo-SP.jpg"
 *      — Werner Haberkorn / Fotolabor / Museu Paulista, public domain (1950s)
 *   p5 "Pavilhão da Bienal (Parque Ibirapuera), São Paulo, SP, Brasil. (32837397201).jpg" — paulisson miura, CC BY 2.0
 *
 * Estimated: storey heights, the column spacing and size, the entrance
 * canopy's height and struts. Left out: the Marquise (relation/2738162),
 * which meets the building's south-west corner; the ramps and the curved
 * mezzanines inside; the windows on the end walls, drawn as one band.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const white = new Part(), glass = new Part(), louvre = new Part(), trim = new Part(), roof = new Part()

const X0 = -26.0, X1 = 23.9, Y0 = -124.9, Y1 = 127.0 // the upper block (OSM)
const H = 22.4
const Z_UP = 6.5 // underside of the upper block
const SET = 3.0 // ground-floor glass behind the column line
const P = (x: number, y: number, z: number): V3 => [x, y, z]

/** An axis-aligned box, all six sides optional; walls to `w`, top to `t`. */
function box(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, w: Part, t: Part = w, bottom = true) {
  w.quad(P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1))
  w.quad(P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1))
  w.quad(P(x1, y1, z0), P(x0, y1, z0), P(x0, y1, z1), P(x1, y1, z1))
  w.quad(P(x0, y1, z0), P(x0, y0, z0), P(x0, y0, z1), P(x0, y1, z1))
  t.quad(P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1))
  if (bottom && z0 > 0.01) w.quad(P(x0, y0, z0), P(x0, y1, z0), P(x1, y1, z0), P(x1, y0, z0))
}

// ground floor: the glazed box set back under the upper block
box(X0 + SET, X1 - SET, Y0 + SET, Y1 - SET, 0, Z_UP, glass, white, false)
// the upper block, with a slight lip round its roof
box(X0, X1, Y0, Y1, Z_UP, H - 0.6, white, white)
box(X0, X1, Y0, Y1, H - 0.6, H, trim, roof)
// a lower roof inset, so the parapet reads
roof.quad(P(X0 + 1.2, Y0 + 1.2, H + 0.02), P(X1 - 1.2, Y0 + 1.2, H + 0.02), P(X1 - 1.2, Y1 - 1.2, H + 0.02), P(X0 + 1.2, Y1 - 1.2, H + 0.02))

// columns along both long faces, 10 m apart
{
  const r = 0.5, n = 8
  const col = (cx: number, cy: number) => {
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * 2 * Math.PI, a1 = ((i + 1) / n) * 2 * Math.PI
      const p = (a: number, z: number): V3 => [cx + r * Math.cos(a), cy + r * Math.sin(a), z]
      const nn = (a: number): V3 => [Math.cos(a), Math.sin(a), 0]
      white.tri(p(a0, 0), p(a1, 0), p(a1, Z_UP), undefined, undefined, undefined, [nn(a0), nn(a1), nn(a1)])
      white.tri(p(a0, 0), p(a1, Z_UP), p(a0, Z_UP), undefined, undefined, undefined, [nn(a0), nn(a1), nn(a0)])
    }
  }
  for (let y = Y0 + 6; y < Y1 - 4; y += 10) {
    col(X0 + 1.2, y)
    col(X1 - 1.2, y)
  }
}

// louvre bands on the long faces: two storey bands, a panel per 5 m bay,
// pale frame lines between, wider piers every 10 m
{
  const bands: [number, number][] = [[8.2, 13.6], [14.4, 19.6]]
  const off = 0.05
  for (const [face, x] of [[-1, X0 - off], [1, X1 + off]] as [number, number][]) {
    for (const [z0, z1] of bands) {
      for (let y = Y0 + 1.5; y < Y1 - 1.5 - 0.1; y += 5) {
        const ya = y + 0.25, yb = Math.min(y + 5, Y1 - 1.5) - 0.25
        if (face < 0) louvre.quad(P(x, yb, z0), P(x, ya, z0), P(x, ya, z1), P(x, yb, z1))
        else louvre.quad(P(x, ya, z0), P(x, yb, z0), P(x, yb, z1), P(x, ya, z1))
      }
    }
  }
  // the end walls: one ribbon of windows high up, as in p2
  for (const [face, y] of [[-1, Y0 - off], [1, Y1 + off]] as [number, number][]) {
    const xa = X0 + 4, xb = X1 - 4, z0 = 15.2, z1 = 18.2
    if (face < 0) glass.quad(P(xa, y, z0), P(xb, y, z0), P(xb, y, z1), P(xa, y, z1))
    else glass.quad(P(xb, y, z0), P(xa, y, z0), P(xa, y, z1), P(xb, y, z1))
  }
}

// the entrance canopy out of the south-east face, on two raking struts
{
  const xa = X1, xb = 53.2, ya = -44.9, yb = -33.5, z0 = 5.0, z1 = 5.8
  box(xa, xb, ya, yb, z0, z1, white, roof)
  for (const y of [ya + 2, yb - 2]) {
    // a strut from the ground near the canopy's tip up to its underside
    const s0: V3[] = [P(xb - 9, y - 0.35, 0), P(xb - 8.2, y - 0.35, 0), P(xb - 8.2, y + 0.35, 0), P(xb - 9, y + 0.35, 0)]
    const s1: V3[] = [P(xb - 2.2, y - 0.35, z0), P(xb - 1.4, y - 0.35, z0), P(xb - 1.4, y + 0.35, z0), P(xb - 2.2, y + 0.35, z0)]
    white.sweep([s0, s1])
  }
}

const parts = [
  { part: white, material: finish('bienal-white', 0xeeece6) },
  { part: glass, material: PALETTE.window },
  { part: louvre, material: windowLouvre() },
  { part: trim, material: PALETTE.trim },
  { part: roof, material: finish('bienal-roof', 0xd3d2cd) }, // the roof is pale concrete in p2
]
function windowLouvre() {
  // the louvred face reads as a grey band with light slats: a light slate
  return { name: 'window-2', color: 0x8c9aa5, roughness: 0.6 }
}
const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Pavilhão da Bienal', parts, {
  license: 'CC0-1.0', bearing: 52.4, elevation: 0, height: H,
  frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
  replaces: ['way/27030314'],
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = process.argv[2] ?? new URL('../models/sao-paulo-bienal-pavilion.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
