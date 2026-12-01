/**
 * Obelisco de São Paulo — Obelisco Mausoléu aos Heróis de 32 (1947–70,
 * inaugurated 1955; sculptor Galileo Ugo Emendabili, engineer Ulrich
 * Edler), Parque Ibirapuera, São Paulo — original procedural geometry,
 * CC0-1.0.
 * bun generators/sao-paulo-obelisco.ts [out.glb]
 *
 * Map frame: x east, y north, z up, metres; origin at the OSM outline's
 * centroid (-46.6547380, -23.5847401) on the ground. Built turned to bearing
 * 52.9°: the model's x is the shaft's wider (7.8 m) side, its y the
 * narrower (6.6 m) one.
 *
 * What makes it the Obelisco: a tall, plain, slightly tapering shaft of
 * pale travertine, rectangular rather than square, with a very low
 * pyramidal cap; its lower quarter carved on every face with large reliefs
 * of figures and inscriptions.
 *
 * Sources:
 * - Plan: OSM way/125451290 (building, height 72.075, man_made obelisk,
 *   roof:shape pyramidal, source pmsp): 7.8 × 6.6 m at the foot.
 * - Height: 72 m (pt/en.wikipedia; Wikidata Q2914792; OSM 72.075).
 * - Taper: the shaft narrows to about 0.76 of its foot at the top (p1, p2,
 *   measured on the photos), so the top is 5.9 × 5.0 m; the cap rises
 *   about 1.6 m (p1, estimated).
 * - Reliefs: p1, p2: they cover each face from about 2.5 m to about 26 m up
 *   (estimated against the 72 m height); drawn as one shallow raised panel
 *   per face in a slightly darker stone, the figures too fine to draw.
 * - Colour: travertine, a warm pale grey (p1–p3).
 *
 * Photos (Wikimedia Commons, all evidence):
 *   p1 "Obelisco de São Paulo 2019 04.jpg" — Mike Peel, CC BY-SA 4.0
 *   p2 "At Ibirapuera Park 2023 121.jpg" — Mike Peel, CC BY-SA 4.0 (from Av. Pedro Álvares Cabral)
 *   p3 "Obelisco de São Paulo - Brasil.jpg" — Davi Sanchez, CC BY 2.0 (far, from above)
 *   p4 "Obelisk of Sao Paulo.jpg" — Lucas B. Sales (Dornicke), public domain
 *
 * Left out: the mausoleum's arcaded terrace wall and the plaza round the
 * foot (not mapped as buildings; the terrain carries the ground).
 * Night: the shaft is floodlit from its foot.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'

const stone = new Part(), relief = new Part(), cap = new Part()

const H = 72, HX = 3.9, HY = 3.3, TOP = 0.76, CAP = 1.6
const ZS = H - CAP // top of the shaft
const at = (z: number) => 1 - (1 - TOP) * (z / ZS)
const ring = (z: number, out = 0): V3[] => {
  const s = at(z)
  return [[-HX * s - out, -HY * s - out, z], [HX * s + out, -HY * s - out, z], [HX * s + out, HY * s + out, z], [-HX * s - out, HY * s + out, z]]
}

// a low plinth step, then the shaft
stone.loft([ring(0, 0.6), ring(0.9, 0.6)])
stone.quad(ring(0.9, 0.6)[0], ring(0.9, 0.6)[1], ring(0.9)[1], ring(0.9)[0])
stone.quad(ring(0.9, 0.6)[1], ring(0.9, 0.6)[2], ring(0.9)[2], ring(0.9)[1])
stone.quad(ring(0.9, 0.6)[2], ring(0.9, 0.6)[3], ring(0.9)[3], ring(0.9)[2])
stone.quad(ring(0.9, 0.6)[3], ring(0.9, 0.6)[0], ring(0.9)[0], ring(0.9)[3])
stone.loft([ring(0.9), ring(ZS)])
// the cap
{
  const r = ring(ZS), apex: V3 = [0, 0, H]
  for (let i = 0; i < 4; i++) cap.tri(r[i], r[(i + 1) % 4], apex)
}
// relief panels on all four faces
{
  const z0 = 2.5, z1 = 26, inset = 0.6, d = 0.18
  const a = ring(z0), b = ring(z1)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    // the face's corners, pulled in along the face and pushed out from it
    const pull = (p: V3, q: V3): V3 => {
      const L = Math.hypot(q[0] - p[0], q[1] - p[1])
      return [p[0] + ((q[0] - p[0]) * inset) / L, p[1] + ((q[1] - p[1]) * inset) / L, p[2]]
    }
    const mx = (a[i][0] + a[j][0]) / 2, my = (a[i][1] + a[j][1]) / 2, ml = Math.hypot(mx, my)
    const push = (p: V3): V3 => [p[0] + (mx / ml) * d, p[1] + (my / ml) * d, p[2]]
    const q = [pull(a[i], a[j]), pull(a[j], a[i]), pull(b[j], b[i]), pull(b[i], b[j])]
    const o = q.map(push)
    relief.quad(o[0], o[1], o[2], o[3])
    // the panel's thin edges
    for (let k = 0; k < 4; k++) relief.quad(q[k], q[(k + 1) % 4], o[(k + 1) % 4], o[k])
  }
}

const flood = (p: V3) => Math.max(0.2, 0.9 - p[2] / 120)
const parts = [
  { part: stone, material: { ...finish('travertine', 0xd5cdbf), floodlight: flood } },
  { part: relief, material: { ...finish('travertine-relief', 0xc2b9aa), floodlight: flood } },
  { part: cap, material: { ...finish('travertine-cap', 0xcbc3b5), floodlight: flood } },
]
const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Obelisco de São Paulo', parts, {
  license: 'CC0-1.0', bearing: 52.9, elevation: 0, height: H,
  frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
  replaces: ['way/125451290'],
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = process.argv[2] ?? new URL('../models/sao-paulo-obelisco.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
