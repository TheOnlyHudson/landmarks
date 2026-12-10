/**
 * Shared kit for the Hilton Hawaiian Village models, Honolulu: the plan
 * helpers, window panels, the Rainbow mosaic, the materials and the writer.
 * CC0-1.0.
 *
 * Every building of the resort is its own model (`hnl-hilton-*`,
 * `hnl-grand-waikikian`, `hnl-grand-islander`), each with its own generator.
 * They are all drawn in one shared "resort frame" and moved to their own
 * anchor when written, so that, placed on the map, each lands where it stands
 * in the resort and neighbours meet as they do in reality:
 *
 * Resort frame: placement bearing 332, so +x runs ENE along the towers' long
 * axes (OSM axes 58-67 deg) and +y NNW; metres from -157.83706, 21.283014
 * (the centroid of the resort outline, way/162195336). Each model's origin is
 * the centroid of its own OSM building outline, rounded so its anchor has
 * seven decimals; the writer subtracts that origin from every vertex, and the
 * placement keeps bearing 332.
 *
 * Site: flat (Mapterhorn relief ~1-3 m over the 350 m resort); y = 0 ground,
 * elevation 0 for every model.
 *
 * Heights: USGS 3DEP lidar HI_NOAAMauiOahu_2_B20 (NOAA Maui/Oahu topobathy,
 * flown c. 2019-2020), 1 m grid, above ground; footprints OSM except where a
 * generator says otherwise; USGS NAIP checked for plan and roofs. Window
 * panels: grouped balcony bays, about three storeys a panel in the low model,
 * two in the detail model.
 *
 * Materials, at most six a model: a wall colour per building (`wallFinish`),
 * window (a dark warm grey-brown, the shadowed balcony recesses), and four
 * mosaic colours shared as accents: rainbow-orange also the terracotta hipped
 * roofs and the Tapa mast bands, rainbow-green the Grand Waikikian crown,
 * rainbow-blue the Grand Islander's teal glass.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { triangulate, inset, walls, onWall, type XY } from './chi-aon-center'

export { walls, onWall, type XY }

// ---------------------------------------------------------------------------
// Plan helpers

export const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** An oriented rectangle: rect in a frame turned `deg` counter-clockwise. */
export const orect = (r0: number, r1: number, s0: number, s1: number, deg: number): XY[] => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a)
  return rect(r0, r1, s0, s1).map(([r, q]) => [r * c - q * s, r * s + q * c] as XY)
}

// ---------------------------------------------------------------------------
// Materials

/** The wall colours: each building's render, pulled to the palette. */
export const WALL = {
  /** Most towers and the low-rise: the resort's sand render. */
  sand: finish('hilton-sand', 0xe4d4b3),
  /** The Rainbow Tower is a warmer tan. */
  tan: finish('hilton-tan', 0xe2c9a0),
  /** Tapa and Kalia are whiter. */
  white: finish('hilton-white', 0xece6da),
  /** The Grand Islander is pinker. */
  pink: finish('hilton-pink', 0xe8cfc0),
}

/** Is p (resort frame) on one of the Rainbow Tower's mosaic walls? (the floodlit part at night) */
const onMosaic = (p: V3) => (p[0] < -196 || (p[0] > -112 && p[0] < -109)) && p[1] > -33 && p[1] < -7 && p[2] > 6
const lit = (p: V3) => (onMosaic(p) ? 1 : 0)

function materials(wall: Swatch) {
  return {
    wall: wall as MaterialSpec,
    win: { ...PALETTE.window, color: 0x6a6258 } as MaterialSpec,
    red: { ...finish('rainbow-orange', 0xdc6643), floodlight: lit } as MaterialSpec,
    yellow: { ...finish('rainbow-yellow', 0xe8cb55), floodlight: lit } as MaterialSpec,
    green: { ...finish('rainbow-green', 0x86b878), floodlight: lit } as MaterialSpec,
    blue: { ...finish('rainbow-blue', 0x4d8ccf), floodlight: lit } as MaterialSpec,
  }
}
type Mats = ReturnType<typeof materials>
export type Parts = Record<keyof Mats, Part>

// ---------------------------------------------------------------------------
// Geometry helpers

/** Walls from z0 to z1 with a bevelled top edge and a flat top. */
export function block(P: Parts, r: XY[], z0: number, z1: number, bevel = 0.4, top: Part = P.wall) {
  const ins = inset(r, bevel)
  walls(P.wall, r, z0, z1 - bevel)
  walls(P.wall, r, z1 - bevel, z1, ins)
  flat(top, ins, z1)
}
export function flat(p: Part, r: XY[], z: number, up = true) {
  for (const [a, b, c] of triangulate(r)) {
    const A: V3 = [r[a][0], r[a][1], z], B: V3 = [r[b][0], r[b][1], z], C: V3 = [r[c][0], r[c][1], z]
    if (up) p.tri(A, B, C); else p.tri(A, C, B)
  }
}
/** A thin slab overhanging ring r by `over`, from z0 to z1 (a roof cap or eave). */
export function slab(P: Parts, r: XY[], z0: number, z1: number, over: number, top: Part = P.wall) {
  const o = inset(r, -over)
  walls(P.wall, o, z0, z1)
  flat(top, o, z1)
  flat(P.wall, o, z0, false)
}
/** A hipped roof over an oriented rectangle, eaves at z0, `over` past the walls. */
export function hip(p: Part, r0: number, r1: number, s0: number, s1: number, deg: number, z0: number, rise: number, over = 0.8) {
  r0 -= over; r1 += over; s0 -= over; s1 += over
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a)
  const T = (r: number, q: number, z: number): V3 => [r * c - q * s, r * s + q * c, z]
  const w = Math.min(r1 - r0, s1 - s0) / 2
  const zt = z0 + rise
  if (r1 - r0 >= s1 - s0) {
    const m = (s0 + s1) / 2, ra = r0 + w, rb = r1 - w
    p.quad(T(r0, s0, z0), T(r1, s0, z0), T(rb, m, zt), T(ra, m, zt))
    p.quad(T(r1, s1, z0), T(r0, s1, z0), T(ra, m, zt), T(rb, m, zt))
    p.tri(T(r1, s0, z0), T(r1, s1, z0), T(rb, m, zt))
    p.tri(T(r0, s1, z0), T(r0, s0, z0), T(ra, m, zt))
  } else {
    const m = (r0 + r1) / 2, sa = s0 + w, sb = s1 - w
    p.quad(T(r1, s0, z0), T(r1, s1, z0), T(m, sb, zt), T(m, sa, zt))
    p.quad(T(r0, s1, z0), T(r0, s0, z0), T(m, sa, zt), T(m, sb, zt))
    p.tri(T(r0, s0, z0), T(r1, s0, z0), T(m, sa, zt))
    p.tri(T(r1, s1, z0), T(r0, s1, z0), T(m, sb, zt))
  }
  // soffit
  p.quad(T(r0, s0, z0), T(r0, s1, z0), T(r1, s1, z0), T(r1, s0, z0))
}

export type Facade = {
  col: number // panel width target, m
  gap: number // pier between panels, m
  rows: number // number of storey groups
  sgap: number // spandrel between groups, m
  end?: number // solid wall kept at each end of a face, m
  minLen?: number
  maxLen?: number
  skip?: [number, number, number, number][] // resort-frame boxes whose panels are left out
  centre?: number // only the middle share of faces longer than 30 m
  out?: number
}
/** Window panels on every face of ring r, grouped in bays and storey groups. */
export function facade(p: Part, r: XY[], z0: number, z1: number, f: Facade) {
  const end = f.end ?? 1.2, out = f.out ?? 0.05
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    const { L, P } = onWall(a, b)
    if (L < (f.minLen ?? 5) || L > (f.maxLen ?? 1e9)) continue
    let s0 = end, s1 = L - end
    if (f.centre && L > 30) { const m = L / 2, h = (L * f.centre) / 2; s0 = m - h; s1 = m + h }
    const n = Math.max(1, Math.round((s1 - s0) / f.col)), w = (s1 - s0) / n
    const h = (z1 - z0) / f.rows
    for (let k = 0; k < n; k++) {
      const sa = s0 + k * w + f.gap / 2, sb = s0 + (k + 1) * w - f.gap / 2
      const cs = Array.from({ length: 11 }, (_, q) => P(sa + ((sb - sa) * q) / 10, 0))
      if (f.skip?.some(([x0, x1, y0, y1]) => cs.some((c) => c[0] > x0 && c[0] < x1 && c[1] > y0 && c[1] < y1))) continue
      for (let j = 0; j < f.rows; j++) {
        const za = z0 + j * h + f.sgap / 2, zb = z0 + (j + 1) * h - f.sgap / 2
        p.quad(P(sa, za, out), P(sb, za, out), P(sb, zb, out), P(sa, zb, out))
      }
    }
  }
}

/** Storey grouping by level of detail. */
export function lod(detail: boolean) {
  return {
    detail,
    /** storey groups: about three storeys a group in the low model, two in the detail */
    G: (storeys: number) => Math.max(1, Math.round(storeys / (detail ? 2 : 3))),
    bay: (w: number) => (detail ? w : w * 2),
    bay3: (w: number) => (detail ? w : w * 3),
    PG: detail ? 0.8 : 1.0,
    SG: detail ? 1.0 : 1.5,
  }
}
export type Lod = ReturnType<typeof lod>

// ---------------------------------------------------------------------------
// The Rainbow mosaic: on the face a→b, from s0 to s1 along it and z0 to z1.
// u runs 0-1 left to right as seen from outside, v 0-1 bottom to top.
//
// One great arc of rainbow bands bows to the viewer's left: it leaves the
// panel's right edge near the top and the bottom and comes within ~15% of
// the left edge at mid-height. Outside it the wall is red-orange below and
// a dark confetti ground in the top-left; inside it a dark field in the upper
// half over red-orange. A second, shorter arc crosses the very top.

export function mosaic(P: Parts, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, K: number, detail: boolean) {
  const { P: W } = onWall(a, b)
  const out = 0.06
  const pt = (u: number, v: number): V3 => W(s0 + (s1 - s0) * u, z0 + (z1 - z0) * v, out)
  // horizontal position of the arc's outer (red) edge at height v
  const arc = (v: number) => 0.05 + 0.6 * Math.pow(Math.abs(2 * v - 1), 2)
  const bands = [0.2, 0.16, 0.15, 0.15] // red, yellow, green, blue widths (share of panel width)
  const bandMat = [P.red, P.yellow, P.green, P.blue]
  const outside = (v: number) => (v > 0.9 ? P.win : P.red)
  const inner = (v: number) => (v > 0.6 && v < 0.76 ? P.win : P.red)
  const quadUV = (p: Part, ua0: number, ub0: number, ua1: number, ub1: number, v0: number, v1: number) => {
    const c = (x: number) => Math.max(0, Math.min(1, x))
    ua0 = c(ua0); ub0 = c(ub0); ua1 = c(ua1); ub1 = c(ub1)
    if (ub0 - ua0 < 1e-3 && ub1 - ua1 < 1e-3) return
    if (ub0 - ua0 < 1e-3) p.tri(pt(ua0, v0), pt(ub1, v1), pt(ua1, v1))
    else if (ub1 - ua1 < 1e-3) p.tri(pt(ua0, v0), pt(ub0, v0), pt(ua1, v1))
    else p.quad(pt(ua0, v0), pt(ub0, v0), pt(ub1, v1), pt(ua1, v1))
  }
  for (let k = 0; k < K; k++) {
    const v0 = k / K, v1 = (k + 1) / K, vm = (v0 + v1) / 2
    const e0 = [arc(v0)], e1 = [arc(v1)]
    for (const w of bands) { e0.push(e0[e0.length - 1] + w); e1.push(e1[e1.length - 1] + w) }
    // outside the arc
    quadUV(outside(vm), 0, e0[0], 0, e1[0], v0, v1)
    for (let i = 0; i < 4; i++) {
      // the red band merges with the red ground below; keep it apart above
      const m = i === 0 && vm < 0.9 ? P.red : bandMat[i]
      quadUV(m, e0[i], e0[i + 1], e1[i], e1[i + 1], v0, v1)
    }
    quadUV(inner(vm), e0[4], 1, e1[4], 1, v0, v1)
  }
  if (detail) {
    // the dark ovals and confetti patches inside the arc, as bold blocks
    for (const [u0, u1, v0, v1, m] of [
      [0.66, 0.98, 0.36, 0.42, P.win], [0.7, 0.98, 0.18, 0.22, P.win],
    ] as [number, number, number, number, Part][]) {
      const lift = (u: number, v: number): V3 => W(s0 + (s1 - s0) * u, z0 + (z1 - z0) * v, out + 0.04)
      m.quad(lift(u0, v0), lift(u1, v0), lift(u1, v1), lift(u0, v1))
    }
  }
}

// ---------------------------------------------------------------------------
// Writer

export type HiltonModel = {
  id: string
  name: string
  /** The model's origin in the resort frame (its anchor), metres. */
  origin: [number, number]
  wall: Swatch
  /** Draws the building in the resort frame. */
  build: (P: Parts, L: Lod) => void
  /** Also write `<id>.detail.glb` (only where the detail model adds something). */
  detail: boolean
}

function render(m: HiltonModel, detail: boolean) {
  const mats = materials(m.wall)
  const P = Object.fromEntries(Object.keys(mats).map((k) => [k, new Part()])) as Parts
  m.build(P, lod(detail))
  // resort frame → the model's own frame. Part stores glTF (x, z, -y).
  const [ox, oy] = m.origin
  for (const part of Object.values(P)) {
    for (let i = 0; i < part.pos.length; i += 3) { part.pos[i] -= ox; part.pos[i + 2] += oy }
  }
  const keys = Object.keys(mats) as (keyof Mats)[]
  return keys.map((k) => {
    const material = { ...mats[k] }
    const light = material.floodlight
    if (light) material.floodlight = (p, n) => light([p[0] + ox, p[1] + oy, p[2]], n)
    return { part: P[k], material }
  }).filter((x) => x.part.triangles > 0)
}

async function write(m: HiltonModel, file: string, detail: boolean, maxTris: number, maxBytes: number) {
  const parts = render(m, detail)
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  if (parts.length > 6) throw new Error(`${file}: ${parts.length} materials`)
  const glb = writeGlb(m.name, parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
    bearing: 332, elevation: 0,
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes, ${parts.length} materials`)
  return triangles
}

export async function writeHilton(m: HiltonModel) {
  const low = await write(m, `${m.id}.glb`, false, 5000, 250_000)
  if (m.detail) {
    const hi = await write(m, `${m.id}.detail.glb`, true, 40_000, 1536 * 1024)
    if (hi === low) throw new Error(`${m.id}: the detail model adds nothing`)
  }
}
