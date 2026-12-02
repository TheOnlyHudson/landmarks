/**
 * Muttart Conservatory (9626 96A Street NW; Peter Hemingway, 1976) —
 * procedural geometry, CC0-1.0, no textures.
 * bun generators/edmonton-muttart-conservatory.ts
 *
 * Writes two levels of detail in one frame:
 *  - models/edmonton-muttart-conservatory.glb, the low model (budget 5,000):
 *    the four glass pyramids with their hips, a few bold rafters and purlins,
 *    their lantern caps, on the service block and its links;
 *  - models/edmonton-muttart-conservatory.detail.glb, drawn from zoom 16:
 *    the glazing grid of every face as real frame members (rafters down the
 *    fall line and purlins across it, about 2 m apart), the base curbs, the
 *    lanterns' louvres and the entrance.
 *
 * Map frame: x east, y north, z up, metres; origin at (53.5352, -113.4773),
 * the middle of the four pyramids; bearing 0 (the pyramids stand on the
 * diagonal, as OSM maps them).
 *
 * Identity, in order: four square glass pyramids, two large (Tropical, to
 * the north, and Temperate, to the south) and two small (Arid, east, and
 * Feature, west), set corner to corner in a cross on grass-covered berms;
 * their pale grey-blue glazing on a tight grid of light aluminium frames;
 * the low service and entrance block between them, buried in grass berms
 * (drawn as the block's sloping, grassed sides: the berms are the
 * building's, and the map's terrain only roughly shows them); the
 * pyramids lit in colours at night.
 *
 * Evidence
 *  - plan and heights: OSM, all tagged: the building multipolygon
 *    relation/17644228 (building=greenhouse; its outer ring way/1287216689
 *    is the four pyramids and the links between them); the parts
 *    way/714340898 Tropical (24 m, roof 20 m), way/714340901 Temperate
 *    (24 m), the central skylight pyramid way/714340902 (4 m), the grass
 *    roof way/714340904 and the concrete hall relation/9926433 between them,
 *    way/714340899 Arid (18 m, roof 14 m), way/714340900 Feature
 *    (18 m): squares about 28.5 m and 22.5 m on a side.
 *  - terrain: Mapterhorn z15 shows the berm, about 6 m over the lowest
 *    ground, under the whole group: the service block is drawn up to 5.5 m
 *    over the lowest ground, footed on the terrain, and the pyramids rise
 *    from it (apexes at OSM's 24 and 18 m over the lowest ground).
 *  - photos: the pyramids' slopes, the lantern caps, the grid of frames and
 *    the berms from Rhododendrites (2025), Sdkb (2026), WinterE229 and Mack
 *    Male; the night colours from Kurayba's "Muttart Conservatory in a
 *    Storm" (blue) and WinterE229.
 *  - estimated: the base curbs (1.2 m), the lantern caps (a truncated top
 *    about 2.4 m across), the glazing grid's spacing (about 2 m).
 *
 * Night: the glazing is `neon-muttart-glass`, glowing in its own pale
 * blue as the pyramids are lit in colour; the entrance glows.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Muttart Conservatory (40143p).jpg, (40159).jpg, Rhododendrites,
 *    CC BY-SA 4.0
 *  - Muttart Conservatory pyramids.jpg, Arid Pyramid at the Muttart
 *    Conservatory 1.jpg, Sdkb, CC BY-SA 4.0
 *  - Muttart Conservatories Edmonton Alberta Canada 01A.jpg, 11A.jpg,
 *    WinterE229, public domain; Muttart Conservatory Edmonton Alberta
 *    Canada 04A.jpg, WinterE229, CC0
 *  - Muttart Conservatory (4510060842).jpg, (25483296731).jpg, Mack Male,
 *    CC BY-SA 2.0
 *  - Muttart Conservatory in a Storm.jpg, Kurayba, CC BY-SA 2.0 (night)
 *  - Muttart Conservatory pyramids on September 24, 2026.jpg, Yuet Man Lee,
 *    CC BY-SA 4.0
 * No commercial imagery, no 3D tiles; no lidar in Canada.
 *
 * Doubts: the apex heights (OSM's plus about 3 m, from the photos' slopes)
 * are estimated; the real pyramids' apexes and lanterns are drawn alike; the
 * service block's shape under the berm is taken from the OSM outer ring;
 * the night colour is one pale blue, where the real lighting changes.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { type XY, walls, cap, inset, panel } from './chi-aon-center'
import { member } from './brisbane-story-bridge'

const ID = 'edmonton-muttart-conservatory'
const ANCHOR: [number, number] = [53.5352, -113.4773]
const BEARING = 0

const GLASS = finish('neon-muttart-glass', 0x93b1c4, 0.3)
const FRAME = finish('mc-frame', 0xdfe2e3)
const CONC = finish('mc-concrete', 0xcfc8bb)
const ROOF = PALETTE.roof
const WIN = PALETTE.window
const BERM = finish('mc-berm', 0x9caa7e)

const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const ccw = (r: XY[]) => (area(r) > 0 ? r : [...r].reverse())

const BASE = 5.5 // the service block's roof / the berm, over the lowest ground
// the pyramids' corners (OSM, cleaned to four corners) and apex heights over the lowest ground
const PYR: [string, XY[], number][] = [
  ['Tropical', [[1.3, 56.5], [-19.4, 36.3], [0.6, 16.0], [21.4, 36.3]], 27],
  ['Temperate', [[0.8, -53.7], [20.9, -33.6], [0.3, -13.2], [-19.8, -33.3]], 27],
  ['Arid', [[33.5, 16.7], [17.6, 0.9], [33.5, -14.7], [49.3, 1.2]], 21],
  ['Feature', [[-31.2, 17.6], [-47.4, 1.6], [-31.3, -14.4], [-15.1, 1.6]], 21],
]
const OUTER: XY[] = [[-19.4, 36.3], [-14.5, 41.2], [1.3, 56.6], [21.4, 36.3], [14.5, 29.6], [15.4, 28.9], [21.7, 22.7], [28.5, 15.9], [30.6, 14.0], [33.4, 16.8], [49.3, 1.2], [39.5, -8.7], [33.5, -14.7], [22.8, -4.2], [7.0, -19.8], [20.9, -33.6], [16.6, -38.0], [0.8, -53.7], [-19.9, -33.3], [-5.9, -19.4], [-21.0, -4.2], [-31.3, -14.4], [-47.4, 1.6], [-37.4, 11.5], [-31.2, 17.6], [-20.7, 7.1], [-17.2, 10.5], [-5.4, 22.2], [-14.2, 31.1]]

type Q = { glass: Part; frame: Part; conc: Part; roof: Part; win: Part; berm: Part }

/** Ground under the group: a simple bowl from the berm's edge (read from Mapterhorn), for the block's foot. */
const lerp = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

function pyramid(q: Q, ring0: XY[], top: number, D: boolean) {
  const ring = ccw(ring0)
  const c: XY = [ring.reduce((s, p) => s + p[0], 0) / 4, ring.reduce((s, p) => s + p[1], 0) / 4]
  const curb = 1.2, z0 = BASE + curb
  // the concrete curb the glass stands on
  const out = inset(ring, -0.3)
  walls(q.conc, out, BASE, z0)
  cap(q.conc, out, z0)
  // the glass faces up to the lantern, the lantern cap above
  const k = 1.3 / Math.hypot(ring[0][0] - c[0], ring[0][1] - c[1]) // lantern half-diagonal 1.3 m
  const zl = top - 1.4
  const B: V3[] = ring.map(([x, y]) => [x, y, z0] as V3)
  const T: V3[] = ring.map(([x, y]) => [c[0] + (x - c[0]) * k, c[1] + (y - c[1]) * k, zl] as V3)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    q.glass.quad(B[i], B[j], T[j], T[i])
  }
  // the lantern: a short metal box with a little pyramid cap
  const L = T.map(([x, y]) => [x, y] as XY)
  walls(q.frame, L, zl, zl + 0.8)
  const apex: V3 = [c[0], c[1], top]
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; q.frame.tri([L[i][0], L[i][1], zl + 0.8], [L[j][0], L[j][1], zl + 0.8], apex) }
  if (D) for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; panel(q.win, L[i], L[j], 0.2, Math.hypot(L[j][0] - L[i][0], L[j][1] - L[i][1]) - 0.2, zl + 0.15, zl + 0.65, 0.03) }

  // the frames: hips, rafters down each face, purlins across it, standing 0.12 m off the glass
  const off = 0.12
  const nrmOf = (i: number): V3 => {
    const j = (i + 1) % 4, a = B[i], b = B[j], t = T[i]
    const u: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v: V3 = [t[0] - a[0], t[1] - a[1], t[2] - a[2]]
    const n: V3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n)
    return [n[0] / l, n[1] / l, n[2] / l]
  }
  const w = D ? 0.14 : 0.32
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4, n = nrmOf(i)
    const P = (p: V3): V3 => [p[0] + n[0] * off, p[1] + n[1] * off, p[2] + n[2] * off]
    // hips (bold)
    member(q.frame, P(B[i]), P(T[i]), D ? 0.3 : 0.45, 0.3, n)
    const nr = D ? Math.round(Math.hypot(B[j][0] - B[i][0], B[j][1] - B[i][1]) / 1.5) : 7
    for (let r = 1; r < nr; r++) {
      const t = r / nr
      member(q.frame, P(lerp(B[i], B[j], t)), P(lerp(T[i], T[j], t)), w, 0.12, n)
    }
    const np = D ? Math.round((zl - z0) / 1.3) : 5
    for (let r = 1; r < np; r++) {
      const t = r / np
      member(q.frame, P(lerp(B[i], T[i], t)), P(lerp(B[j], T[j], t)), w, 0.12, n)
    }
    // the base sill
    member(q.frame, P(B[i]), P(B[j]), D ? 0.3 : 0.45, 0.3, n)
  }
}

function build(D: boolean): Array<{ part: Part; material: Swatch }> {
  const q: Q = { glass: new Part(), frame: new Part(), conc: new Part(), roof: new Part(), win: new Part(), berm: new Part() }

  // ---- the service block and links, up to the berm's top, its walls from the lowest ground ----
  // (the block is buried in grass berms: its sides slope out to the lowest ground, grassed)
  const outer = ccw(OUTER)
  walls(q.berm, inset(outer, -5), 0, BASE, outer)
  cap(q.berm, outer, BASE)
  // the entrance pavilion in the north-west notch (Sdkb, WinterE229): a concrete front with glazing
  {
    const r = ccw([[-17.2, 10.5], [-5.4, 22.2], [-10.0, 26.8], [-21.8, 15.1]])
    walls(q.conc, r, 0, BASE + 0.4)
    cap(q.roof, r, BASE + 0.4)
    panel(q.win, r[3], r[0], 0.6, Math.hypot(r[0][0] - r[3][0], r[0][1] - r[3][1]) - 0.6, 0.3, 4.4, 0.05)
  }

  for (const [, ring, h] of PYR) pyramid(q, ring, h, D)
  // the small glass skylight pyramid over the central hall (OSM way/714340902, 4 m over the roof)
  {
    const r = ccw([[-3.2, 1.3], [0.6, 5.2], [4.8, 1.3], [1.0, -2.7]])
    const c: V3 = [0.55, 1.3, BASE + 4]
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; q.glass.tri([r[i][0], r[i][1], BASE], [r[j][0], r[j][1], BASE], c) }
  }

  return [
    { part: q.glass, material: GLASS },
    { part: q.frame, material: FRAME },
    { part: q.conc, material: CONC },
    { part: q.roof, material: ROOF },
    { part: q.win, material: WIN },
    { part: q.berm, material: BERM },
  ]
}

async function write(file: string, parts: { part: Part; material: Swatch }[], maxTri: number, maxBytes: number) {
  const used = parts.filter((x) => x.part.triangles > 0)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb('Muttart Conservatory', used, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(false), 5000, 250_000)
  await write(`${ID}.detail.glb`, build(true), 40_000, 1536 * 1024)
}
