/**
 * Oca — Pavilhão Lucas Nogueira Garcez (1951–54, Oscar Niemeyer), Parque
 * Ibirapuera, São Paulo — original procedural geometry, CC0-1.0.
 * bun generators/sao-paulo-oca.ts [out.glb]
 *
 * Map frame: x east, y north, z up, metres; origin at the OSM outline's
 * centroid (-46.6554216, -23.5868840) on the ground. Bearing 0.
 *
 * What makes it the Oca: one low, smooth white concrete dome sitting
 * straight on the lawn, with no drum or base; a ring of oval portholes cut
 * into its foot; a flat glazed cut on its north-west side, where the
 * entrance is.
 *
 * Sources:
 * - Plan: OSM way/27030322 (building, height 18.955, roof:shape dome,
 *   source pmsp): a circle of mean radius 38.1 m (bbox 76.7 × 76.6 m),
 *   with a straight-ish cut 34.7 m from the centre between bearings 313°
 *   and 336°: the entrance face.
 * - Height: OSM 18.955 m (pmsp, the city's survey) — published, used as
 *   the crown.
 * - Section: a spherical cap from the crown (19.0 m) down to 2.6 m (sphere
 *   radius 44.8 m, which alone would meet the ground at r 36.6 m), then a
 *   skirt that flares out to the OSM base circle (r 38.2 m) and meets the
 *   lawn at about 20°, as the foot of the shell does in photos p2 and p4.
 *   The flare is read from the photos (estimated).
 * - Portholes: photos p1, p2, p4: oval openings about 4.5 m wide and 3.5 m
 *   tall along the shell, their foot near the lawn; about six show on a
 *   half, so fourteen round the dome (estimated), spaced evenly outside
 *   the entrance.
 * - Entrance: photo p4 (from the west) shows a low glazed porch with a flat
 *   white roof at the foot of the shell, where OSM cuts the circle: glass
 *   3.3 m tall (estimated from the people beside it) in the cut plane.
 * - Colour: painted white concrete, a touch warm in sun (p2, p3).
 *
 * Photos (Wikimedia Commons, all evidence):
 *   p1 "At Ibirapuera Park 2023 132.jpg" — Mike Peel, CC BY-SA 4.0 (from the north-east)
 *   p2 "Oca - Ibirapuera.jpg" — Dornicke, public domain
 *   p3 "Oscar Niemeyer, Oca, Ibirapuera.jpg" — Sérgio Valle Duarte, CC BY 3.0 (from above, far)
 *   p4 "Oca (Parque do Ibirapuera).jpg" — Eugenio Hansen, OFS, CC BY-SA 4.0
 *   p5 "Oca (Parque do Ibirapuera) (3411500277).jpg" — Rodrigo Soldon, CC BY 2.0
 *
 * Estimated: the porthole count, size and spacing; the entrance's glazing.
 * Left out: the Marquise canopy that reaches toward the Oca (its own OSM
 * relation/2738162, not part of this model), the vents and lamps on the lawn.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const shell = new Part(), glass = new Part(), frame = new Part()

const A = 38.2 // base radius (OSM)
const H = 18.955 // crown (OSM)
// The section: a spherical cap from the crown down to a low skirt that
// flares out to the base circle, as the foot of the shell does in p2 and p4.
const AS = 36.6 // where the sphere alone would meet the ground
const R = (AS * AS + H * H) / (2 * H) // sphere radius
const ZC = H - R // sphere centre height (below ground)
const Z1 = 2.6 // the skirt starts here
const R1 = Math.sqrt(R * R - (Z1 - ZC) ** 2)
const S1 = -R1 / (Z1 - ZC) // the sphere's slope where the skirt starts
const S2 = -0.36 // the skirt meets the lawn at about 20°
/** Height of the shell at radius r, and its slope dz/dr. */
function profile(r: number): [number, number] {
  if (r <= R1) {
    const q = Math.sqrt(Math.max(1e-9, R * R - r * r))
    return [ZC + q, -r / q]
  }
  // cubic Hermite from (R1, Z1, S1) to (A, 0, S2)
  const L = A - R1, t = (r - R1) / L
  const h00 = 2 * t ** 3 - 3 * t ** 2 + 1, h10 = t ** 3 - 2 * t ** 2 + t, h01 = -2 * t ** 3 + 3 * t ** 2, h11 = t ** 3 - t ** 2
  const d00 = 6 * t ** 2 - 6 * t, d10 = 3 * t ** 2 - 4 * t + 1, d01 = -6 * t ** 2 + 6 * t, d11 = 3 * t ** 2 - 2 * t
  return [h00 * Z1 + h10 * L * S1 + h01 * 0 + h11 * L * S2, (d00 * Z1 + d10 * L * S1 + d11 * L * S2) / L]
}
// the entrance cut: a vertical plane 34.7 m out at bearing 324.5°
const CUT_BEARING = 324.5
const CUT_B = (CUT_BEARING * Math.PI) / 180
const CUT_D = 34.7
const CUT_N: [number, number] = [Math.sin(CUT_B), Math.cos(CUT_B)] // unit vector toward the cut, map x/y

const SEG = 64
// rings by radius: coarse over the crown, fine in the skirt
const radii = [0, 5, 10, 14.5, 18.5, 22, 25, 27.5, 29.7, 31.6, 33.2, R1, 35.4, 36.2, 36.9, 37.5, A]

type Vtx = { p: V3; n: V3; cut: boolean }
function vtx(r: number, phi: number): Vtx {
  const [z, dz] = profile(r)
  const c = Math.cos(phi), s = Math.sin(phi)
  let p: V3 = [r * c, r * s, Math.max(0, z)]
  const l = Math.hypot(dz, 1)
  const n: V3 = [(-dz * c) / l, (-dz * s) / l, 1 / l]
  const d = p[0] * CUT_N[0] + p[1] * CUT_N[1]
  if (d > CUT_D) {
    p = [p[0] - (d - CUT_D) * CUT_N[0], p[1] - (d - CUT_D) * CUT_N[1], p[2]]
    return { p, n: [CUT_N[0], CUT_N[1], 0], cut: true }
  }
  return { p, n, cut: false }
}

const grid: Vtx[][] = radii.map((r) => Array.from({ length: SEG }, (_, i) => vtx(r, (i / SEG) * 2 * Math.PI)))
for (let k = 0; k < radii.length - 1; k++) {
  for (let i = 0; i < SEG; i++) {
    const j = (i + 1) % SEG
    const a = grid[k][i], b = grid[k][j], c = grid[k + 1][j], d = grid[k + 1][i]
    // ring 0 is the crown, one point: only one triangle per cell there
    const cells = k === 0 ? [[a, d, c]] : [[a, d, c], [a, c, b]]
    for (const [x, y, z] of cells) {
      const into = x.cut && y.cut && z.cut ? glass : shell
      into.tri(x.p, y.p, z.p, undefined, undefined, undefined, [x.n, y.n, z.n])
    }
  }
}

// The entrance: a low glazed porch with a flat white roof, set into the
// cut (p4, at the left of the dome): glass 3.3 m tall in the cut plane, its
// roof slab running back into the shell.
{
  const half = Math.sqrt(A * A - CUT_D * CUT_D) - 0.6
  const tx = -CUT_N[1], ty = CUT_N[0] // along the cut
  const P = (d: number, u: number, z: number): V3 => [CUT_N[0] * d + tx * u, CUT_N[1] * d + ty * u, z]
  const ZT = 3.3, D0 = 31.5, D1 = CUT_D + 0.15
  // glass face
  glass.quad(P(D1, half, 0), P(D1, -half, 0), P(D1, -half, ZT - 0.45), P(D1, half, ZT - 0.45))
  // roof slab: fascia, top, ends
  frame.quad(P(D1 + 0.35, half + 0.3, ZT - 0.45), P(D1 + 0.35, -half - 0.3, ZT - 0.45), P(D1 + 0.35, -half - 0.3, ZT), P(D1 + 0.35, half + 0.3, ZT))
  frame.quad(P(D0, -half - 0.3, ZT), P(D0, half + 0.3, ZT), P(D1 + 0.35, half + 0.3, ZT), P(D1 + 0.35, -half - 0.3, ZT))
  frame.quad(P(D1 + 0.35, -half - 0.3, ZT - 0.45), P(D0, -half - 0.3, ZT - 0.45), P(D0, half + 0.3, ZT - 0.45), P(D1 + 0.35, half + 0.3, ZT - 0.45))
  for (const u of [half + 0.3, -half - 0.3]) {
    const s = Math.sign(u)
    const q = [P(D0, u, ZT - 0.45), P(D1 + 0.35, u, ZT - 0.45), P(D1 + 0.35, u, ZT), P(D0, u, ZT)]
    if (s > 0) frame.quad(q[0], q[1], q[2], q[3])
    else frame.quad(q[3], q[2], q[1], q[0])
  }
  // mullions every 4 m and the side walls of the porch
  for (let u = -half + 4; u < half - 1; u += 4) {
    frame.quad(P(D1 + 0.06, u + 0.15, 0), P(D1 + 0.06, u - 0.15, 0), P(D1 + 0.06, u - 0.15, ZT - 0.45), P(D1 + 0.06, u + 0.15, ZT - 0.45))
  }
  for (const u of [half, -half]) {
    const q = [P(D0, u, 0), P(D1, u, 0), P(D1, u, ZT - 0.45), P(D0, u, ZT - 0.45)]
    if (u > 0) frame.quad(q[0], q[1], q[2], q[3])
    else frame.quad(q[3], q[2], q[1], q[0])
  }
}

// Portholes: oval openings in the shell's foot, as dark flush panels laid
// on the shell, 0.06 m proud.
{
  const N = 14, HW = 2.3, HH = 1.8, RP = 35.0, SEGS = 12
  for (let k = 0; k < N; k++) {
    const bearing = CUT_BEARING + 360 / N / 2 + (k * 360) / N
    // skip ones that would fall in the entrance cut
    const db = Math.abs(((bearing - CUT_BEARING + 540) % 360) - 180)
    if (db < 18) continue
    const phi0 = Math.PI / 2 - (bearing * Math.PI) / 180 // map angle from +x
    const at = (u: number, v: number): [V3, V3] => {
      // u along the ring, v up the slope (both metres)
      const [, dz0] = profile(RP)
      const r = RP - v / Math.hypot(1, dz0)
      const phi = phi0 + u / r
      const [z, dz] = profile(r)
      const l = Math.hypot(dz, 1)
      const n: V3 = [(-dz * Math.cos(phi)) / l, (-dz * Math.sin(phi)) / l, 1 / l]
      return [[r * Math.cos(phi) + n[0] * 0.06, r * Math.sin(phi) + n[1] * 0.06, z + n[2] * 0.06], n]
    }
    const [c, nc] = at(0, 0)
    for (let i = 0; i < SEGS; i++) {
      const a0 = (i / SEGS) * 2 * Math.PI, a1 = ((i + 1) / SEGS) * 2 * Math.PI
      const [p0, n0] = at(HW * Math.cos(a0), HH * Math.sin(a0)), [p1, n1] = at(HW * Math.cos(a1), HH * Math.sin(a1))
      glass.tri(c, p0, p1, undefined, undefined, undefined, [nc, n0, n1])
    }
  }
}

const parts = [
  { part: shell, material: finish('oca-white', 0xefeee9) },
  { part: glass, material: PALETTE.window },
  { part: frame, material: PALETTE.trim },
]
const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Oca', parts, {
  license: 'CC0-1.0', bearing: 0, elevation: 0, height: H,
  frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
  replaces: ['way/27030322'],
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = process.argv[2] ?? new URL('../models/sao-paulo-oca.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
