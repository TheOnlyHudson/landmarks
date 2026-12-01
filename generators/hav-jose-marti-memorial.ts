/**
 * Memorial José Martí, Plaza de la Revolución, Havana — procedural,
 * CC0-1.0, no textures.
 * bun generators/hav-jose-marti-memorial.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 24°, the star's own
 * axis (one point of the tower's star aims at 204°, its opposite gap at the
 * statue and the plaza, 24°). Anchor at the area centroid of the OSM base
 * way/23876175: -82.3865132, 23.1226422.
 *
 * Evidence
 * - OSM (measured): base way/23876175 (2 levels): a star-shaped platform
 *   about 84 × 83 m with rounded arm ends; tower way/1203463943 (height
 *   120): a five-pointed star, points at radius 15 m, inner corners at 7 m;
 *   statue way/1408425950 (tourism=artwork, marble, by Juan José Sicre;
 *   artist tag Enrique Luis Varela) on the north terrace, x -7.3…-2,
 *   y 33.5…39.3 — not a building, so not in `replaces`.
 * - Published: tower 109 m (Wikipedia, "José Martí Memorial"), grey
 *   marble, built 1953–1958 on the Loma de los Catalanes; the seated Martí
 *   statue 18 m including its base.
 * - Photos (Wikimedia Commons; looked at, not traced):
 *   from the plaza, Eric Marshall, CC BY 3.0,
 *     https://commons.wikimedia.org/wiki/File:Jos%C3%A9_Mart%C3%AD_Memorial_-_panoramio.jpg;
 *   the statue, public domain,
 *     https://commons.wikimedia.org/wiki/File:Memorial_Jos%C3%A9_Mart%C3%AD,_Cuba.jpg;
 *   tower from the north, Luis Alvaz, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Monumento_a_Jos%C3%A9_Mart%C3%AD_en_La_Habana_01.jpg;
 *   tower close-up looking up an arm, Stan J. Klimas, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:Cuba_habana_revolution_star.JPG.
 *
 * Numbers
 * - Platform: OSM outline, top at 10 m above the lowest ground under it,
 *   in two terraces (estimated from the plaza photo; the map's z12 terrain
 *   puts the hilltop 6–8 m above the footprint's edges).
 * - Tower: 109 m (published) from the platform, to 119 (OSM's 120); star
 *   points taper from r 15 to about r 10.8 at the top (0.72, from the
 *   frontal photo's base and top widths); a projecting ledge on every point
 *   each 5.2 m (21 ledges counted on the photos), each a projecting plate whose
 *   underside and front are drawn darker, as they read in the photos; the points stop at 113.5,
 *   the inner core star rises to 119 with the mast to 123.5 (estimated).
 * - Statue: 18 m (published), seated, facing the plaza; plinth 7 m, the
 *   figure to 23.8 (a sixth of the tower, as in the photos), drawn as a
 *   few bold masses in a whiter marble than the tower.
 *
 * Doubts: the crown's exact steps are read from photos looking up; the
 * terraces and stairs of the platform are simplified to two tiers.
 * Terrain: Mapterhorn z12 here; see the report.
 *
 * Night: the tower is floodlit white (`_FLOODLIGHT` on the marble), the
 * statue too.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'

type XY = [number, number]
const marble = new Part(), ledge = new Part(), shadow = new Part(), base = new Part(), statue = new Part(), metal = new Part()

function tri(p: Part, a: V3, b: V3, c: V3) { p.tri(a, b, c) }
function quad(p: Part, a: V3, b: V3, c: V3, d: V3) { tri(p, a, b, c); tri(p, a, c, d) }
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
  quad(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
  quad(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
  quad(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
  quad(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
  quad(p, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
}
function loft(p: Part, a: V3[], b: V3[]) {
  for (let i = 0; i < a.length; i++) { const j = (i + 1) % a.length; quad(p, a[i], a[j], b[j], b[i]) }
}
function fan(p: Part, ring: V3[], c: V3, up = true) {
  for (let i = 0; i < ring.length; i++) {
    const j = (i + 1) % ring.length
    if (up) tri(p, c, ring[i], ring[j]); else tri(p, c, ring[j], ring[i])
  }
}

// ---------------------------------------------------------------------------
// The platform: OSM's star outline (in this frame, counter-clockwise),
// walled to 6 m, a second terrace inset to 10 m.

const BASE: XY[] = [[-29.6, 33.1], [-27.4, 34.7], [-24.8, 35.4], [-22.1, 35.4], [-19.6, 34.4], [-8.2, 22.8], [-7.2, 33.5], [-2.0, 33.7], [-0.6, 22.9], [14.0, 36.7], [16.2, 38.3], [18.8, 39.1], [21.5, 39.0], [24.1, 38.1], [26.2, 36.4], [27.6, 34.0], [28.1, 32.0], [27.9, 28.6], [23.1, 11.4], [23.4, 9.0], [24.7, 6.9], [38.2, -1.8], [40.3, -3.5], [41.7, -5.8], [42.3, -8.5], [42.0, -11.3], [40.8, -13.7], [38.8, -15.7], [36.3, -16.9], [33.6, -17.2], [17.0, -18.8], [14.8, -19.7], [13.6, -21.6], [11.6, -39.4], [10.4, -41.8], [8.4, -43.8], [5.9, -45.0], [3.2, -45.3], [0.5, -44.8], [-1.9, -43.3], [-3.6, -41.2], [-4.6, -38.7], [-9.9, -23.5], [-12.0, -21.5], [-14.8, -20.3], [-34.0, -23.0], [-36.7, -22.5], [-39.0, -21.0], [-40.8, -18.9], [-41.7, -16.4], [-41.8, -13.7], [-41.0, -11.1], [-39.4, -8.9], [-25.8, 1.1], [-24.5, 3.6], [-24.2, 5.9], [-31.9, 25.6], [-32.0, 28.3], [-31.2, 30.9]] // OSM's order; turned counter-clockwise below if needed
function inset(ring: XY[], d: number): XY[] {
  const n = ring.length
  return ring.map((p, i) => {
    const a = ring[(i + n - 1) % n], c = ring[(i + 1) % n]
    const l0 = Math.hypot(p[0] - a[0], p[1] - a[1]), l1 = Math.hypot(c[0] - p[0], c[1] - p[1])
    const n0: XY = [-(p[1] - a[1]) / l0, (p[0] - a[0]) / l0], n1: XY = [-(c[1] - p[1]) / l1, (c[0] - p[0]) / l1]
    const k = Math.max(0.35, 1 + n0[0] * n1[0] + n0[1] * n1[1])
    return [p[0] + (d * (n0[0] + n1[0])) / k, p[1] + (d * (n0[1] + n1[1])) / k]
  })
}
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
const area = (r: XY[]) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
if (area(BASE) < 0) BASE.reverse()
function terrace(ring: XY[], z0: number, z1: number) {
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    quad(base, [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  }
  // A pale coping band along the top edge.
  const inn = inset(ring, 0.8)
  for (let i = 0; i < ring.length; i++) {
    const j = (i + 1) % ring.length
    quad(ledge, [ring[i][0], ring[i][1], z1 + 0.03], [ring[j][0], ring[j][1], z1 + 0.03], [inn[j][0], inn[j][1], z1 + 0.03], [inn[i][0], inn[i][1], z1 + 0.03])
  }
  for (const [a, b, c] of triangulate(ring)) tri(base, [...ring[a], z1], [...ring[b], z1], [...ring[c], z1])
}
terrace(BASE, 0, 6)
const PT = 10 // platform top
// The upper terrace: a five-pointed star about the tower, inside the base.
const UPPER: XY[] = Array.from({ length: 10 }, (_, k) => {
  const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 === 0 ? 27 : 17
  return [-1.0 + r * Math.cos(a), -0.1 + r * Math.sin(a)] as XY
})
terrace(UPPER, 6, PT)

// ---------------------------------------------------------------------------
// The tower: a five-pointed star in plan, tapering, a ledge on every point
// each 5.2 m, the points stopping short of the core, which rises to the
// crown and mast.

const TC: XY = [-1.0, -0.1] // OSM tower part centre
const star = (ro: number, ri: number, z: number): V3[] => {
  const pts: V3[] = []
  for (let k = 0; k < 10; k++) {
    const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 === 0 ? ro : ri
    pts.push([TC[0] + r * Math.cos(a), TC[1] + r * Math.sin(a), z])
  }
  return pts
}
const R0 = 15, RI0 = 7, TAPER = 0.72, TOPPT = 113.5, CORE_TOP = 119
const rAt = (z: number) => 1 - (1 - TAPER) * ((z - PT) / (TOPPT - PT))
{
  // Stacked plates (the close-up looking up an arm): each band's face
  // leans out going up to a projecting plate whose shadowed underside and
  // front read as the dark lines in every photo; its top steps back in.
  const n = 20, dz = (TOPPT - PT) / n, OUT = 1.0
  let prev = star(R0, RI0, PT)
  for (let k = 0; k < n; k++) {
    const z1 = PT + (k + 1) * dz, s1 = rAt(z1)
    const R = R0 * s1, RI = RI0 * s1
    const face = star(R + OUT * 0.45, RI + 0.1, z1 - 0.55)
    loft(marble, prev, face)
    const lip = star(R + OUT, RI + 0.2, z1 - 0.15), lipTop = star(R + OUT, RI + 0.2, z1)
    loft(shadow, face, lip)
    loft(shadow, lip, lipTop)
    const back = star(R, RI, z1)
    loft(ledge, lipTop, back)
    prev = back
  }
  // Points end; cap the star, then the core rises.
  fan(marble, prev, [TC[0], TC[1], TOPPT])
  const cs = rAt(TOPPT)
  const core0 = star(R0 * cs * 0.55, RI0 * cs * 0.75, TOPPT), core1 = star(R0 * cs * 0.5, RI0 * cs * 0.7, CORE_TOP - 1)
  loft(marble, core0, core1)
  const lip = star(R0 * cs * 0.56, RI0 * cs * 0.78, CORE_TOP)
  loft(ledge, core1, lip)
  fan(ledge, lip, [TC[0], TC[1], CORE_TOP])
  // The mast and its little lantern.
  box(metal, TC[0] - 0.9, TC[0] + 0.9, TC[1] - 0.9, TC[1] + 0.9, CORE_TOP, CORE_TOP + 1.6)
  box(metal, TC[0] - 0.25, TC[0] + 0.25, TC[1] - 0.25, TC[1] + 0.25, CORE_TOP + 1.6, CORE_TOP + 4.5)
}

// ---------------------------------------------------------------------------
// The statue: Sicre's seated Martí on its plinth, facing the plaza (+y)
// at OSM's artwork position, about a sixth of the tower's height. Bold
// masses: plinth, the rock seat, the lap and knees projecting forward over
// the shins, the torso leaning forward, the bowed head. Drawn about 1.5×
// wider than OSM's small artwork way, to the photos' proportion.
{
  const cx = -4.6, cy = 35.8
  /** A loft between two axis-aligned rectangles [x0, x1, y0, y1, z], capped on top. */
  const block = (a: number[], b: number[], p = statue) => {
    const r = (q: number[]): V3[] => [[q[0], q[2], q[4]], [q[1], q[2], q[4]], [q[1], q[3], q[4]], [q[0], q[3], q[4]]]
    const A = r(a), B = r(b)
    loft(p, A, B)
    quad(p, B[0], B[1], B[2], B[3])
  }
  const R = (x0: number, x1: number, y0: number, y1: number, z: number) => [cx + x0, cx + x1, cy + y0, cy + y1, z]
  block(R(-5, 5, -4.4, 4.2, 0), R(-5, 5, -4.4, 4.2, 7), base) // plinth
  block(R(-4.4, 4.4, -3.8, 1.2, 7), R(-4.0, 4.0, -3.6, 0.6, 11)) // the rock he sits on
  block(R(-3.8, 3.8, 1.0, 3.9, 7), R(-3.5, 3.5, 1.4, 3.9, 12.2)) // shins, a little forward
  block(R(-4.0, 4.0, -3.0, 4.1, 11), R(-3.8, 3.8, -2.8, 4.3, 13.4)) // lap and knees, projecting
  block(R(-3.6, 3.6, -3.0, 0.6, 13.4), R(-2.9, 2.9, -1.6, 1.6, 20.2)) // torso, leaning forward
  block(R(-4.0, 4.0, 1.4, 4.0, 13.2), R(-3.7, 3.7, 1.6, 3.8, 14.4)) // the arm lying across the knee
  block(R(-1.1, 1.1, -0.6, 1.2, 20.2), R(-1.0, 1.0, -0.4, 1.4, 21.0)) // neck
  // Head, bowed forward: a rounded octagonal mass.
  const hx = cx, hy = cy + 0.9, hz = 21.0, r = 1.6
  const ring = (rr: number, zz: number, dy = 0): V3[] => Array.from({ length: 8 }, (_, k) => [hx + rr * Math.cos((k * Math.PI) / 4), hy + dy + rr * Math.sin((k * Math.PI) / 4), zz] as V3)
  loft(statue, ring(r * 0.75, hz), ring(r, hz + 1.1, 0.2))
  loft(statue, ring(r, hz + 1.1, 0.2), ring(r * 0.8, hz + 2.3, 0.1))
  fan(statue, ring(r * 0.8, hz + 2.3, 0.1), [hx, hy, hz + 2.8])
}

// ---------------------------------------------------------------------------
// Colours: the tower's grey marble (pale warm grey, pulled to the
// palette's lightness), its ledges' tops a shade paler and their
// undersides and fronts a darker grey, the dark lines of every photo; the platform a darker
// grey stone; the statue white marble; the mast dark metal.
const flood = (_p: V3, n: V3): number => (n[2] > 0.7 ? 0.3 : 1)
const parts = [
  { part: marble, material: { ...finish('marti-marble', 0xd3d1ca), floodlight: flood } },
  { part: ledge, material: { ...finish('marti-ledge', 0xe6e4dd), floodlight: flood } },
  { part: shadow, material: { ...finish('marti-ledge-shadow', 0x8f8e89), floodlight: flood } },
  { part: base, material: finish('marti-platform', 0xc4c1b8) },
  { part: statue, material: { ...finish('marti-statue', 0xf8f7f3), floodlight: () => 1 } },
  { part: metal, material: finish('mast-metal', 0x6d7075) },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Memorial José Martí', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  bearing: 24, osm: 'way/23876175', height: 123.5,
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL('../models/hav-jose-marti-memorial.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
for (const { part, material } of parts) console.log(`  ${material.name}: ${part.triangles}`)
