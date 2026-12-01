/**
 * Monumento às Bandeiras (1921–53, Victor Brecheret), Praça Armando de
 * Salles Oliveira, at the Ibirapuera Park gate, São Paulo — original
 * procedural geometry, CC0-1.0. A model of a sculpture: the sculpture is
 * Brecheret's; this file only describes its masses.
 * bun generators/sao-paulo-monumento-as-bandeiras.ts [out.glb]
 *
 * Map frame: x east, y north, z up, metres; origin at the OSM outline's
 * centroid (-46.6606871, -23.5800516) on the ground. Built turned to bearing
 * 315°: the model's +y runs along the monument to its head, where the two
 * horsemen lead, toward the north-west.
 *
 * What makes it the Monumento às Bandeiras: a long, low, battered granite
 * pedestal; on it, two horsemen on a rock at the head, a dense column of
 * some thirty-odd striding figures hauling, and behind them a long canoe
 * (a monção) pushed by men leaning in at the tail; the whole a single
 * pale-grey granite mass, highest at the horsemen and falling away to the
 * canoe.
 *
 * Sources:
 * - Plan: OSM way/1068372310 (building, historic=monument): the pedestal,
 *   53.9 × 15.4 m, its long axis at 135°/315°.
 * - Size of the sculpture: pt.wikipedia ("Monumento às Bandeiras"): about
 *   11 m tall in all, 8.40 m wide and 43.80 m long, set on the south-east
 *   – north-west axis "in the direction the bandeiras went into the
 *   interior", so the horsemen lead to the north-west (that direction is
 *   from the text; no geotagged photo confirms it). Wikidata Q2916105
 *   agrees on 43.8 m and 8.4 m.
 * - Proportions along the length, from p1 (a side-on panorama, about 13 px
 *   per metre) and p3: pedestal about 2.4 m tall; the horsemen and their
 *   rock about 7.5 m long, the riders' heads at 11 m; the hauling figures
 *   about 22 m long, heads at about 8–8.5 m (0.8 of the riders' height in p1); the canoe about 12 m long,
 *   its top about 5.5 m, its stern raised; the pushers at the tail.
 * - Front: p2 (the horses' heads turned up and out, side by side).
 *
 * Photos (Wikimedia Commons, all evidence):
 *   p1 "Monumento a las Banderas, São Paulo, Brasil.jpg" — Wilfredor, CC0 (side-on panorama)
 *   p2 "Monumento às Bandeiras 01.jpg" — Dornicke (Lucas B. Salles), public domain (the horsemen)
 *   p3 "Monumento às Bandeiras 2.JPG" — Henrique Boney, CC BY-SA 3.0 (side)
 *   p4 "Monumento às Bandeiras .JPG" — Eugenio Hansen, OFS, CC BY-SA 4.0 (head, three-quarter)
 *
 * Estimated: every figure's place and size, the number of figures (drawn
 * 36 in three files; the real group is denser and less regular), the
 * canoe's section. Left out: the faces, arms, ropes and carving, the map
 * of the routes on the pedestal, the lamps round it.
 * Night: floodlit from the lamps round the pedestal.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'

const fig = new Part(), ped = new Part()

const P = (x: number, y: number, z: number): V3 => [x, y, z]
const ZP = 2.4 // top of the pedestal

/**
 * A box from (x, y, z0) to z1, tapering from bottom half-sizes (bx, by) to
 * top half-sizes (tx, ty), its top shifted by (dx, dy) — how a figure
 * leans or a neck reaches forward. Closed, outward.
 */
function block(part: Part, x: number, y: number, z0: number, z1: number, bx: number, by: number, tx: number, ty: number, dx = 0, dy = 0, bottom = false) {
  const b: V3[] = [P(x - bx, y - by, z0), P(x + bx, y - by, z0), P(x + bx, y + by, z0), P(x - bx, y + by, z0)]
  const t: V3[] = [P(x + dx - tx, y + dy - ty, z1), P(x + dx + tx, y + dy - ty, z1), P(x + dx + tx, y + dy + ty, z1), P(x + dx - tx, y + dy + ty, z1)]
  part.loft([b, t])
  part.cap(t, true)
  if (bottom) part.cap(b, false)
}

// ---- the pedestal: battered, with a top step ----
{
  const ring = (hx: number, hy: number, z: number): V3[] => [P(-hx, -hy, z), P(hx, -hy, z), P(hx, hy, z), P(-hx, hy, z)]
  ped.loft([ring(7.7, 26.95, 0), ring(6.9, 26.2, 1.7), ring(6.5, 25.8, 1.7), ring(6.2, 25.5, ZP)])
  ped.cap(ring(6.2, 25.5, ZP), true)
}

// ---- the head: a rock, two horses, two riders ----
const YH = 18.5 // the middle of the horse group
block(fig, 0, YH, ZP, 5.9, 3.7, 4.2, 2.6, 3.2, 0, 0.2) // the rock under the horses
for (const s of [-1, 1]) {
  const x = s * 1.75
  // body, rising a little to the chest
  block(fig, x, YH - 0.2, 5.6, 7.9, 0.8, 2.3, 0.75, 2.0, 0, 0.2)
  // forelegs, a stride forward onto the rock's nose
  block(fig, x, YH + 2.0, 4.6, 6.4, 0.6, 0.5, 0.6, 0.6, 0, -0.2)
  // neck, reaching up and forward
  block(fig, x, YH + 2.0, 7.2, 9.3, 0.55, 0.8, 0.4, 0.55, 0, 1.0)
  // head, long and turned down a little at the muzzle
  block(fig, x, YH + 3.4, 8.7, 9.9, 0.35, 0.9, 0.3, 0.6, 0, 0.3)
  // rider: legs astride, torso, head
  block(fig, x, YH - 0.4, 7.6, 8.4, 0.85, 0.6, 0.6, 0.55)
  block(fig, x, YH - 0.4, 8.4, 10.2, 0.55, 0.45, 0.5, 0.4, 0, 0.15)
  block(fig, x, YH - 0.25, 10.2, 11.0, 0.3, 0.32, 0.25, 0.28)
}

// ---- the hauling column ----
{
  // a solid core under the legs, as the real figures stand close and
  // carved from one mass
  block(fig, 0, 4, ZP, 5.2, 3.3, 10.6, 3.0, 10.4)
  const files = [-2.6, 0, 2.6]
  let n = 0
  for (let k = 0; k < 12; k++) {
    const y = 13.6 - k * 1.85
    for (const [i, x] of files.entries()) {
      n++
      const wob = ((n * 37) % 7) / 7 - 0.5 // a fixed scatter, so the column isn't a grid
      const xx = x + wob * 0.5, yy = y + (((n * 13) % 5) / 5 - 0.5) * 0.6
      // taller toward the head, the middle file a touch higher
      const top = 8.1 + (k < 4 ? 0.3 : 0) - k * 0.04 + (i === 1 ? 0.25 : 0) + wob * 0.3
      const sh = top - 0.85
      // striding legs as one tapered block, the body leaning forward
      block(fig, xx, yy, ZP, ZP + 2.9, 0.5, 0.75, 0.45, 0.4, 0, 0.15)
      block(fig, xx, yy + 0.15, ZP + 2.9, sh, 0.5, 0.35, 0.62, 0.38, 0, 0.35)
      block(fig, xx, yy + 0.5, sh, top, 0.26, 0.28, 0.24, 0.26, 0, 0.12)
    }
  }
}

// ---- the canoe and its pushers ----
{
  // the hull: lofted sections along y, pointed at the bow, the stern raised
  const sec = (y: number, w: number, z0: number, z1: number): V3[] => [
    P(-w * 0.6, y, z0), P(w * 0.6, y, z0), P(w, y, (z0 + z1) / 2), P(w * 0.85, y, z1), P(-w * 0.85, y, z1), P(-w, y, (z0 + z1) / 2),
  ]
  const rings: [number, number, number, number][] = [
    [-7.0, 0.3, 4.4, 5.0], [-8.0, 1.2, 3.0, 5.3], [-10.0, 1.6, 2.4, 5.4], [-14.0, 1.7, 2.4, 5.5],
    [-17.0, 1.5, 2.4, 5.8], [-18.6, 0.9, 3.2, 6.4], [-19.2, 0.3, 4.6, 6.7],
  ]
  const ss = rings.map(([y, w, z0, z1]) => sec(y, w, z0, z1))
  // loft along y: each section's corners joined to the next
  for (let k = 0; k < ss.length - 1; k++) {
    const a = ss[k], b = ss[k + 1]
    for (let i = 0; i < 6; i++) {
      const j = (i + 1) % 6
      fig.quad(a[i], a[j], b[j], b[i])
    }
  }
  // close the bow and the stern
  const bow = ss[0], stern = ss[ss.length - 1]
  for (let i = 1; i < 5; i++) fig.tri(bow[0], bow[i + 1], bow[i])
  for (let i = 1; i < 5; i++) fig.tri(stern[0], stern[i], stern[i + 1])
  // the men under and beside the canoe, heads at its gunwale
  for (const [x, y] of [[-2.3, -9.5], [2.3, -10.5], [-2.3, -13.5], [2.3, -14.5]] as [number, number][]) {
    block(fig, x, y, ZP, 5.2, 0.5, 0.5, 0.55, 0.35, 0, 0.3)
    block(fig, x, y + 0.35, 5.2, 6.0, 0.26, 0.26, 0.24, 0.24)
  }
  // the pushers at the tail, leaning hard into the stern
  for (const x of [-1.2, 1.2]) {
    block(fig, x, -23.2, ZP, 3.2, 0.5, 0.7, 0.5, 0.5, 0, 0.8)
    block(fig, x, -22.4, 3.2, 4.9, 0.5, 0.4, 0.55, 0.35, 0, 1.6)
    block(fig, x, -20.6, 4.9, 5.6, 0.26, 0.3, 0.24, 0.26, 0, 0.3)
  }
}

const flood = (p: V3, n: V3) => (n[2] > 0.8 ? 0.3 : 0.85 - p[2] / 30)
const parts = [
  { part: fig, material: { ...finish('bandeiras-granite', 0xd3cdc1), floodlight: flood } },
  { part: ped, material: { ...finish('bandeiras-pedestal', 0xc0b9ab), floodlight: flood } },
]
const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Monumento às Bandeiras', parts, {
  license: 'CC0-1.0', bearing: 315, elevation: 0, height: 11.0,
  frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
  replaces: ['way/1068372310'],
  artist: 'Victor Brecheret',
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = process.argv[2] ?? new URL('../models/sao-paulo-monumento-as-bandeiras.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
