/**
 * Auditório Ibirapuera — Oscar Niemeyer (designed 1950s, built 2002–05),
 * Parque Ibirapuera, São Paulo — original procedural geometry, CC0-1.0.
 * bun generators/sao-paulo-auditorio-ibirapuera.ts [out.glb]
 *
 * Map frame: x east, y north, z up, metres; origin at the OSM outline's
 * centroid (-46.6565658, -23.5855929) on the ground. Built turned to bearing
 * 320.6°: the model's +y runs along the building's axis to the tall
 * north-west end; its foot, with the entrance, is at -y (south-east, facing
 * the Oca).
 *
 * What makes it the Auditório: a single white wedge, trapezoidal in plan
 * and triangular in section: a sheer wall at the wide back (stage) end, and
 * one roof plane that runs down to the lawn at the narrow front end; out of
 * a cut in that slope, over the entrance, rises the red "Labareda" (flame)
 * canopy, a ribbon that ripples and then shoots up and out.
 *
 * Sources:
 * - Plan: OSM way/125450896, a trapezoid 84–86 m long, 52.7 m wide at the
 *   north-west end and 26.2 m at the south-east end. pt.wikipedia
 *   ("Auditório Ibirapuera"): a trapezoid in plan and a triangle in
 *   section; the high part is the wide end and the foot of the ramp at the
 *   grass is "two times smaller" — so the tall end is the wide (NW) one,
 *   which the camera positions of p2–p4 confirm (entrance and Labareda seen
 *   from the south-east, the tall end from the north).
 * - Height at the tall end: 26 m, estimated from p4 (the tall corner over
 *   the ambulance and the people at its foot) and from p5 (far, side-on);
 *   no published figure found.
 * - Stage door: en.wikipedia — an 18 m wide door at the back of the stage
 *   opens to the park; p4 shows it red, low in the tall end wall. Drawn
 *   18 × 7 m (height estimated).
 * - Entrance cut and Labareda: p2, p3, p6 — a cut about 16 m wide at the
 *   foot of the slope, narrowing to 10 m and running about 26 m up it, with
 *   dark glazing at its back; the red ribbon, about 10 m wide, leaves the cut
 *   at about 4 m, ripples once, and rises at about 45° to a squared tip
 *   about 14 m up, over the mouth of the cut (scaled in p3 against the
 *   tall end) (all estimated from the photos).
 *
 * Photos (Wikimedia Commons, all evidence):
 *   p1 "Brazil-Ibirapuera-Auditorium-1030452.jpg" — ermell, CC BY-SA 4.0 (the Labareda inside)
 *   p2 "Auditório Ibirapuera Parque do Ibirapuera São Paulo 2019-6180.jpg" — Paul R. Burley, CC BY-SA 4.0 (from SSE)
 *   p3 "Auditório Ibirapuera Parque do Ibirapuera São Paulo 2019-6188.jpg" — Paul R. Burley, CC BY-SA 4.0 (from SE)
 *   p4 "Auditório Ibirapuera Parque do Ibirapuera São Paulo 2019-6199.jpg" — Paul R. Burley, CC BY-SA 4.0 (from N)
 *   p5 "Auditório do Ibirapuera em Julho de 2025.jpg" — Boaventuravinicius, CC BY 4.0 (far)
 *   p6 "Ibirapuera Auditorium.jpg" — Flickr user ligs, CC BY 2.0 (night)
 *
 * Estimated: the height, the entrance cut, the Labareda's path; the stage
 * door's height. Left out: the low sign wall in front, the service block
 * to the north-east (way/521410565, a separate building).
 * Night: the walls are floodlit and the Labareda glows red from below (p6).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const wall = new Part(), roof = new Part(), red = new Part(), glass = new Part(), door = new Part()

const H = 26 // tall end (estimated)
// OSM corners in the model frame (x across, y along the axis to the tall end)
const YN = 37.5, YS = -46.97
const NW: [number, number] = [-25.92, YN], NE: [number, number] = [26.79, YN]
const SW: [number, number] = [-13.69, YS], SE: [number, number] = [12.47, YS]
const t = (y: number) => (y - YS) / (YN - YS)
const xL = (y: number) => SW[0] + (NW[0] - SW[0]) * t(y)
const xR = (y: number) => SE[0] + (NE[0] - SE[0]) * t(y)
const xC = (y: number) => (xL(y) + xR(y)) / 2
const zR = (y: number) => H * t(y) // the roof plane

// the entrance cut, up the middle of the slope
const YB = YS + 26 // its back
const hw = (y: number) => 8 + (5 - 8) * ((y - YS) / (YB - YS))
const nL = (y: number) => xC(y) - hw(y), nR = (y: number) => xC(y) + hw(y)
const P = (x: number, y: number, z: number): V3 => [x, y, z]

// roof plane: the part behind the cut, and the strips either side of it
roof.quad(P(xL(YB), YB, zR(YB)), P(xR(YB), YB, zR(YB)), P(xR(YN), YN, H), P(xL(YN), YN, H))
roof.quad(P(xL(YS), YS, 0), P(nL(YS), YS, 0), P(nL(YB), YB, zR(YB)), P(xL(YB), YB, zR(YB)))
roof.quad(P(nR(YS), YS, 0), P(xR(YS), YS, 0), P(xR(YB), YB, zR(YB)), P(nR(YB), YB, zR(YB)))
// the side walls: vertical triangles
wall.tri(P(SW[0], YS, 0), P(NW[0], YN, H), P(NW[0], YN, 0))
wall.tri(P(SE[0], YS, 0), P(NE[0], YN, 0), P(NE[0], YN, H))
// the tall end wall
wall.quad(P(NE[0], YN, 0), P(NW[0], YN, 0), P(NW[0], YN, H), P(NE[0], YN, H))
// the stage door, red, low in the tall end wall
{
  const xc = (NW[0] + NE[0]) / 2, y = YN + 0.06
  door.quad(P(xc + 9, y, 0), P(xc - 9, y, 0), P(xc - 9, y, 7), P(xc + 9, y, 7))
}
// the cut's side walls (vertical, facing into the cut) and its back
wall.tri(P(nL(YS), YS, 0), P(nL(YB), YB, 0), P(nL(YB), YB, zR(YB)))
wall.tri(P(nR(YS), YS, 0), P(nR(YB), YB, zR(YB)), P(nR(YB), YB, 0))
{
  const zg = 4.2, zb = zR(YB)
  glass.quad(P(nL(YB), YB, 0), P(nR(YB), YB, 0), P(nR(YB), YB, zg), P(nL(YB), YB, zg))
  // the back of the cut above the glass is lined red, like the ribbon
  red.quad(P(nL(YB), YB, zg), P(nR(YB), YB, zg), P(nR(YB), YB, zb), P(nL(YB), YB, zb))
}

// The Labareda: a red ribbon swept along its path in the axis plane, from
// the back of the cut out and up past the foot of the slope.
{
  const path: [number, number][] = [
    [YB, 4.2], [YB - 3, 4.3], [YB - 5.5, 5.4], [YB - 7, 6.1], [YB - 8.3, 5.6], [YB - 9.5, 5.4],
    [YB - 10.5, 6.2], [YB - 13, 8.6], [YB - 16, 11.8], [YB - 18.5, 14.2], [YB - 19.2, 14.8],
  ]
  const W = 5, T = 0.8
  const xs = (y: number) => xC(y)
  const secs: V3[][] = path.map(([y, z], i) => {
    // the ribbon's normal in the y–z plane, from the path's direction
    const [y0, z0] = path[Math.max(0, i - 1)], [y1, z1] = path[Math.min(path.length - 1, i + 1)]
    const dy = y1 - y0, dz = z1 - z0, l = Math.hypot(dy, dz)
    const ny = -dz / l, nz = dy / l // perpendicular
    const ny2 = ny * Math.sign(nz || 1), nz2 = Math.abs(nz) // keep it pointing up
    const x = xs(y)
    return [
      [x - W, y, z],
      [x + W, y, z],
      [x + W, y + ny2 * T, z + nz2 * T],
      [x - W, y + ny2 * T, z + nz2 * T],
    ]
  })
  red.sweep(secs)
}

const white = finish('auditorio-white', 0xf0eee9)
const lit = (p: V3, n: V3) => (n[2] > 0.9 ? 0.25 : 0.75)
const parts = [
  { part: wall, material: { ...white, floodlight: lit } },
  { part: roof, material: { ...finish('auditorio-roof', 0xdad7d0), floodlight: lit } },
  { part: red, material: { ...finish('labareda-red', 0xc4402f), floodlight: () => 0.9 } },
  { part: door, material: finish('stage-door-red', 0xb5473a) },
  { part: glass, material: PALETTE.window },
]
const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Auditório Ibirapuera', parts, {
  license: 'CC0-1.0', bearing: 320.6, elevation: 0, height: H,
  frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
  replaces: ['way/125450896'],
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = process.argv[2] ?? new URL('../models/sao-paulo-auditorio-ibirapuera.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
