/**
 * Vancouver House (1480 Howe Street; Bjarke Ingels Group with DIALOG,
 * 2016-20) — procedural geometry, CC0-1.0, no textures.
 * bun generators/van-vancouver-house.ts
 *
 * Writes two levels of detail in one frame:
 *  - models/van-vancouver-house.glb, the low model (budget 5,000): the
 *    tower in steps of two storeys, each a white slab and a white band
 *    between its two recessed glass storeys, with the balcony boxes' white
 *    fins staggered storey by storey like brickwork;
 *  - models/van-vancouver-house.detail.glb, drawn from zoom 16: a step,
 *    a slab and a row of staggered balcony fins for every storey.
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * centroid of the OSM outline way/742009401 (49.2748951, -123.1308775),
 * bearing 0 (the frame is the plain map frame; the tower's own rectangle
 * runs at about 44 degrees to it).
 *
 * Identity, in order: the tower rises from a triangle at its foot to a
 * rectangle at its top: every floor plate reaches a little further out
 * over the corner the plot leaves empty, so two of its faces are vertical
 * and the other two are stepped, slanting facets of stacked balconies that
 * curve out over the lower floors and stand vertical at the top; the
 * white-framed balcony boxes in a staggered, pixelated pattern over dark
 * glass on every face; the low podium inside the same outline.
 *
 * Evidence
 *  - plan and heights: OSM, all tagged: the outline way/742009401 (the
 *    lot, 9 levels, drawn as the low podium, 11 m, estimated from Lund's
 *    photos); the tower part way/1092241825 (157 m, 49 levels): its
 *    rectangle, corners R1 (-6.3, 28.8), R2 (14.4, 8.9), R3 (-15.7, -22.0),
 *    R4 (-36.4, -2.2).
 *  - published: 150.3 m architectural, 49 storeys; "starts as a triangle
 *    at ground level and gradually becomes a rectangle toward the top",
 *    the triangle set by the plot beside the Howe Street on-ramp of the
 *    Granville Bridge; box balconies on the east and west faces making a
 *    honeycomb texture (Wikipedia "Vancouver House"). Drawn to 150.3 m
 *    over the street at its foot (G = 2.5 m over the lowest ground).
 *  - which corner is cut: Ken Lund's photos from the Granville Bridge
 *    (south-east) show the left (west) edge curving out and the right edge
 *    vertical, and DXR's south-west view both edges vertical with the
 *    stepped facets between them: the empty corner at the foot is R4, the
 *    west corner; the base triangle is R1-R2-R3.
 *  - the growth: a slim sliver at the foot whose upper storeys bulge far
 *    out over it (Lund 01, W&J): each plate is the rectangle cut by a line
 *    parallel to R1-R3, at g times the triangle's depth from the corner R2:
 *    g = 0.45 at the foot (a narrow triangle), sweeping out through the
 *    middle storeys (a smoothstep from 8 m to 112 m) to the whole rectangle
 *    (g = 2) for the top 40 m.
 *  - colours: the frames a warm white (#efebe4) over dark glass (#4d5b69),
 *    from DXR 2024 and Ken Lund 2019.
 *  - estimated: storey height (3.0 m above a 10 m base), the balconies'
 *    depth (1.3 m recess), fin pitch (3.0 m, staggered every other storey).
 *
 * Night: the glass storeys are `window` and glow; the frames are unlit.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Vancouver House, Vancouver, British Columbia 01 to 06 - Nov 30,
 *    2019.jpg, Ken Lund, CC BY-SA 2.0
 *  - Vancouver House, southwest view 20240831 1.jpg, DXR, CC BY-SA 4.0
 *  - The Tower Rises, Vancouver House, Vancouver.jpg, W & J, CC BY-SA 2.0
 *  - Vancouver House - 22.jpg, Haatu, CC BY 2.0
 * No commercial imagery, no 3D tiles; no lidar in Canada.
 *
 * Doubts: no photo shows the plan from above, so the cut corner rests on
 * the photos' silhouettes; the narrow foot (g 0.45) also slants the SW
 * face's lower storeys, where DXR's photo is hidden by buildings; the growth curve is estimated; the podium's
 * height and shape are simplified to the outline at 11 m (OSM tags the
 * outline 9 levels); the balcony pattern is an abstraction of the real
 * staggered boxes.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant, type Swatch } from './palette'
import { type XY, walls, cap, inset } from './chi-aon-center'

const ID = 'van-vancouver-house'
const ANCHOR: [number, number] = [49.2748951, -123.1308775]
const BEARING = 0
const G = 2.5

const FRAME = finish('vh-frame', 0xefebe4)
const WIN = windowVariant(2, 0x4d5b69)
const ROOF = PALETTE.roof
const PODIUM = finish('vh-podium', 0xc9c8c4)

const R1: XY = [-6.3, 28.8], R2: XY = [14.4, 8.9], R3: XY = [-15.7, -22.0], R4: XY = [-36.4, -2.2]
const TOP = 150.3 + G
const OUTLINE: XY[] = [[-11.8, -29.0], [-9.2, -31.8], [-24.9, -47.5], [-6.8, -65.9], [16.8, 5.1], [33.5, 55.3], [27.0, 61.7], [-6.3, 28.8], [-39.8, -2.0]]

const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const ccw = (r: XY[]) => (area(r) > 0 ? r : [...r].reverse())
const lerp2 = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

// distance toward the cut corner R4, across the line R1-R3: 0 at R2, H_ at the line, 2 H_ at R4
const NRM: XY = (() => { const dx = R3[0] - R1[0], dy = R3[1] - R1[1], l = Math.hypot(dx, dy); let n: XY = [-dy / l, dx / l]; if ((R4[0] - R2[0]) * n[0] + (R4[1] - R2[1]) * n[1] < 0) n = [-n[0], -n[1]]; return n })()
const dist = (p: XY) => (p[0] - R2[0]) * NRM[0] + (p[1] - R2[1]) * NRM[1]
const H_ = dist(R1)
/**
 * The floor plate at growth g: the rectangle cut by a line parallel to R1-R3,
 * g * H_ from the corner R2 (g = 1 is the triangle R1-R2-R3, 2 the whole
 * rectangle; below 1 a smaller triangle in the corner R2).
 */
function plate(g: number): XY[] {
  const lim = g * H_, ring: XY[] = [R1, R2, R3, R4], out: XY[] = []
  for (let i = 0; i < 4; i++) {
    const a = ring[i], b = ring[(i + 1) % 4], da = dist(a) - lim, db = dist(b) - lim
    if (da <= 0) out.push(a)
    if ((da < 0 && db > 0) || (da > 0 && db < 0)) out.push(lerp2(a, b, da / (da - db)))
  }
  return ccw(out)
}
/**
 * The growth with height: a narrow triangle in the corner R2 at the foot
 * (g 0.45), sweeping out fast through the middle storeys, the full rectangle
 * from about 112 m (Ken Lund 01: a slim sliver at the base, the upper third
 * far out over it).
 */
const growth = (z: number) => {
  const u = Math.max(0, Math.min(1, (z - 8) / 104))
  const sm = u * u * (3 - 2 * u)
  return 0.45 + 1.55 * Math.pow(sm, 0.85)
}

/** A prism of ring r from z0 to z1 with both caps. */
function prism(side: Part, top: Part | null, r: XY[], z0: number, z1: number, bottom: Part | null) {
  walls(side, r, z0, z1)
  if (top) cap(top, r, z1)
  if (bottom) cap(bottom, r, z0, false)
}
/** A thin fin standing out from wall a→b at s, `w` wide, `d` deep, z0..z1: front and both sides. */
function fin(p: Part, a: XY, b: XY, s: number, w: number, d: number, z0: number, z1: number, sides = true) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
  const P = (ss: number, o: number, z: number): V3 => [a[0] + u[0] * ss + n[0] * o, a[1] + u[1] * ss + n[1] * o, z]
  const s0 = s - w / 2, s1 = s + w / 2
  p.quad(P(s0, d, z0), P(s1, d, z0), P(s1, d, z1), P(s0, d, z1))
  if (!sides) return // the low model: the fin's face only, flush with the slab's edge
  p.quad(P(s0, 0, z0), P(s0, d, z0), P(s0, d, z1), P(s0, 0, z1))
  p.quad(P(s1, d, z0), P(s1, 0, z0), P(s1, 0, z1), P(s1, d, z1))
}

function build(D: boolean): Array<{ part: Part; material: Swatch }> {
  const frame = new Part(), win = new Part(), roof = new Part(), pod = new Part()

  // ---- the podium over the lot ----
  const lot = ccw(OUTLINE)
  walls(pod, lot, 0, 11)
  cap(roof, lot, 11)

  // ---- the tower: a step per storey (detail) or per two storeys (low) ----
  const H = 3.0, z0 = 10.0, per = D ? 1 : 2
  const n = Math.floor((TOP - 2.0 - z0) / (H * per))
  const step = (TOP - 2.0 - z0) / n
  const slab = D ? 0.9 : 1.1, rec = 1.3, pitch = D ? 3.0 : 4.0, fw = D ? 0.7 : 1.3
  // the base storeys inside the podium and above it, to the first step
  prism(win, null, inset(plate(growth(0)), rec), 0, z0, null)
  for (let k = 0; k < n; k++) {
    const za = z0 + k * step, zb = za + step
    const pl = plate(growth(za + step / 2)), core = inset(pl, rec)
    // the slab: the plate's outline, its underside exposed where it overhangs
    prism(frame, frame, pl, za, za + slab, frame)
    // the recessed glass storey(s)
    walls(win, core, za + slab, zb)
    // storeys in this step: the balcony boxes' fins staggered like brickwork, storey by storey;
    // the low model's second storey gets its own white slab band at the plate's edge
    for (let j = 0; j < per; j++) {
      const s0 = za + slab + j * H, s1 = j === per - 1 ? zb : za + (j + 1) * H
      if (j > 0) walls(frame, pl, s0 - 0.8, s0)
      const stagger = (k * per + j) % 2 ? pitch / 2 : 0
      for (let i = 0; i < core.length; i++) {
        const a = core[i], b = core[(i + 1) % core.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
        if (L < 2.5) continue
        for (let s = 1.0 + stagger; s < L - 0.8; s += pitch) fin(frame, a, b, s, fw, rec - 0.05, s0, s1, D)
      }
    }
  }
  // the roof: a parapet slab and the mechanical penthouse
  const topPlate = plate(2)
  prism(frame, roof, topPlate, TOP - 2.0, TOP, null)
  {
    // a penthouse block in the middle of the roof
    const c: XY = [(R1[0] + R3[0]) / 2, (R1[1] + R3[1]) / 2]
    const k = 0.32
    const r = ccw([R1, R2, R3, R4].map((v) => [c[0] + (v[0] - c[0]) * k, c[1] + (v[1] - c[1]) * k] as XY))
    prism(frame, roof, r, TOP, TOP + 3.5, null)
  }

  return [
    { part: frame, material: FRAME },
    { part: win, material: WIN },
    { part: roof, material: ROOF },
    { part: pod, material: PODIUM },
  ]
}

async function write(file: string, parts: { part: Part; material: Swatch }[], maxTri: number, maxBytes: number) {
  const used = parts.filter((x) => x.part.triangles > 0)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb('Vancouver House', used, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(false), 5000, 250_000)
  await write(`${ID}.detail.glb`, build(true), 40_000, 1536 * 1024)
}
