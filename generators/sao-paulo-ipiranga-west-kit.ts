/**
 * Shared massing kit for the São Paulo "ipiranga-west" models: Museu
 * Paulista, the Monumento à Independência, the Memorial da América Latina
 * buildings and SESC Pompeia. Boxes, bevelled ledges, polygon prisms, vaults,
 * shells, beams and the budget-checked GLB write. Facade faces and panels
 * come from `berlin-kit.ts`. Map frame of `mesh.ts`: x east, y north, z up,
 * metres. CC0-1.0.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { ccw, faceOf, type Face, type XY } from './berlin-kit'
import { earcut } from './berlin-chancellery'

export { faceOf, farch, fblock, fgable, fpanel, flen, ccw, type Face, type XY } from './berlin-kit'
export { earcut }

export type Rect = { x0: number; x1: number; y0: number; y1: number }
export const rect = (x0: number, x1: number, y0: number, y1: number): Rect => ({ x0, x1, y0, y1 })
export const grow = (r: Rect, d: number): Rect => ({ x0: r.x0 - d, x1: r.x1 + d, y0: r.y0 - d, y1: r.y1 + d })
const corners = (r: Rect, z: number): V3[] => [[r.x0, r.y0, z], [r.x1, r.y0, z], [r.x1, r.y1, z], [r.x0, r.y1, z]]

/** The four walls of a rectangle as faces, outward on the right: south, east, north, west. */
export function faces(r: Rect): { s: Face; e: Face; n: Face; w: Face } {
  return {
    s: faceOf([r.x0, r.y0], [r.x1, r.y0]),
    e: faceOf([r.x1, r.y0], [r.x1, r.y1]),
    n: faceOf([r.x1, r.y1], [r.x0, r.y1]),
    w: faceOf([r.x0, r.y1], [r.x0, r.y0]),
  }
}

/** A box: four walls plus top (and bottom if asked). */
export function box(p: Part, r: Rect, z0: number, z1: number, o: { top?: boolean; bottom?: boolean } = {}) {
  p.loft([corners(r, z0), corners(r, z1)])
  if (o.top !== false) p.cap(corners(r, z1), true)
  if (o.bottom) p.cap(corners(r, z0), false)
}

/** A box with chamfered vertical and top edges (bevel b), so it catches a highlight. */
export function bbox(p: Part, r: Rect, z0: number, z1: number, b = 0.4, bottom = false) {
  const ring = (d: number, c: number, z: number): V3[] => {
    const q = grow(r, -d)
    return [[q.x0 + c, q.y0, z], [q.x1 - c, q.y0, z], [q.x1, q.y0 + c, z], [q.x1, q.y1 - c, z], [q.x1 - c, q.y1, z], [q.x0 + c, q.y1, z], [q.x0, q.y1 - c, z], [q.x0, q.y0 + c, z]]
  }
  const a = ring(0, b, z0), m = ring(0, b, z1 - b), t = ring(b, b * 0.4, z1)
  p.loft([a, m, t])
  p.cap(t, true)
  if (bottom) p.cap(a, false)
}

/** A bevelled ledge round a rectangle at height z, d proud and h tall. */
export function ledge(p: Part, r: Rect, z: number, d: number, h: number, capTop = false) {
  const b = Math.min(d, h * 0.35)
  const a = corners(r, z), m0 = corners(grow(r, d), z + b), m1 = corners(grow(r, d), z + h - b), t = corners(grow(r, d - b), z + h)
  p.loft([a, m0, m1, t])
  if (capTop) p.cap(t, true)
  else p.loft([t, corners(r, z + h)])
}

/** A parapet wall t thick round a rectangle, from z0 to z1 (outer, inner faces and top). */
export function parapet(p: Part, r: Rect, z0: number, z1: number, t = 0.4) {
  const i = grow(r, -t)
  p.loft([corners(r, z0), corners(r, z1)])
  p.loft([corners(i, z0).reverse(), corners(i, z1).reverse()])
  const o = corners(r, z1), n = corners(i, z1)
  for (let k = 0; k < 4; k++) {
    const l = (k + 1) % 4
    p.quad(n[k], o[k], o[l], n[l])
  }
}

/** A flat cap over any simple ring, facing up or down. */
export function polyCap(p: Part, ring: XY[], z: number, up: boolean) {
  const r = ccw(ring)
  for (const [a, b, c] of earcut(r)) {
    const A: V3 = [r[a][0], r[a][1], z], B: V3 = [r[b][0], r[b][1], z], C: V3 = [r[c][0], r[c][1], z]
    if (up) p.tri(A, B, C)
    else p.tri(A, C, B)
  }
}

/** A vertical prism over any simple ring (walls, top, optional bottom). */
export function prism(p: Part, ring: XY[], z0: number, z1: number, o: { top?: boolean; bottom?: boolean } = {}) {
  const r = ccw(ring)
  p.loft([r.map(([x, y]) => [x, y, z0] as V3), r.map(([x, y]) => [x, y, z1] as V3)])
  if (o.top !== false) polyCap(p, r, z1, true)
  if (o.bottom) polyCap(p, r, z0, false)
}

/** A circle of n points, counter-clockwise. */
export const circle = (cx: number, cy: number, r: number, n = 16, a0 = 0): XY[] =>
  Array.from({ length: n }, (_, i) => [cx + r * Math.cos(a0 + (2 * Math.PI * i) / n), cy + r * Math.sin(a0 + (2 * Math.PI * i) / n)] as XY)

/** A smooth-shaded vertical cylinder (walls, optional top cap). */
export function cylinder(p: Part, x: number, y: number, r: number, z0: number, z1: number, n = 16, top = false, r1 = r) {
  const slope = (r - r1) / (z1 - z0)
  for (let i = 0; i < n; i++) {
    const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n
    const nm = (a: number): V3 => { const l = Math.hypot(1, slope); return [Math.cos(a) / l, Math.sin(a) / l, slope / l] }
    const P = (a: number, rr: number, z: number): V3 => [x + rr * Math.cos(a), y + rr * Math.sin(a), z]
    p.tri(P(a0, r, z0), P(a1, r, z0), P(a1, r1, z1), undefined, undefined, undefined, [nm(a0), nm(a1), nm(a1)])
    p.tri(P(a0, r, z0), P(a1, r1, z1), P(a0, r1, z1), undefined, undefined, undefined, [nm(a0), nm(a1), nm(a0)])
  }
  if (top) for (let i = 0; i < n; i++) {
    const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n
    p.tri([x, y, z1], [x + r1 * Math.cos(a0), y + r1 * Math.sin(a0), z1], [x + r1 * Math.cos(a1), y + r1 * Math.sin(a1), z1])
  }
}

/** A flat ring (annulus) at height z between radii r0 < r1, facing up or down. */
export function annulus(p: Part, x: number, y: number, r0: number, r1: number, z: number, up: boolean, n = 16) {
  for (let i = 0; i < n; i++) {
    const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n
    const A: V3 = [x + r0 * Math.cos(a0), y + r0 * Math.sin(a0), z], B: V3 = [x + r1 * Math.cos(a0), y + r1 * Math.sin(a0), z]
    const C: V3 = [x + r1 * Math.cos(a1), y + r1 * Math.sin(a1), z], D: V3 = [x + r0 * Math.cos(a1), y + r0 * Math.sin(a1), z]
    if (up) p.quad(A, B, C, D)
    else p.quad(A, D, C, B)
  }
}

/**
 * A smooth curved sheet through a grid of points: rows[i][j], i along the
 * sweep, j across the profile. Normals come from the grid; the side whose
 * normal points to `out` (a point outside, e.g. high above) is the outside,
 * and both sides are drawn so the underside of a shell reads too.
 */
export function sheet(p: Part, rows: V3[][], out: V3, inner: Part | null = p) {
  const R = rows.length, C = rows[0].length
  const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
  const nrm: V3[][] = rows.map((row, i) => row.map((q, j) => {
    const ta = sub3(rows[Math.min(R - 1, i + 1)][j], rows[Math.max(0, i - 1)][j])
    const tb = sub3(row[Math.min(C - 1, j + 1)], row[Math.max(0, j - 1)])
    let n: V3 = [ta[1] * tb[2] - ta[2] * tb[1], ta[2] * tb[0] - ta[0] * tb[2], ta[0] * tb[1] - ta[1] * tb[0]]
    const l = Math.hypot(...n) || 1
    n = [n[0] / l, n[1] / l, n[2] / l]
    const o = sub3(out, q)
    if (n[0] * o[0] + n[1] * o[1] + n[2] * o[2] < 0) n = [-n[0], -n[1], -n[2]]
    return n
  }))
  const neg = (n: V3): V3 => [-n[0], -n[1], -n[2]]
  for (let i = 0; i < R - 1; i++) for (let j = 0; j < C - 1; j++) {
    const a = rows[i][j], b = rows[i + 1][j], c = rows[i + 1][j + 1], d = rows[i][j + 1]
    const na = nrm[i][j], nb = nrm[i + 1][j], nc = nrm[i + 1][j + 1], nd = nrm[i][j + 1]
    p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
    p.tri(a, c, d, undefined, undefined, undefined, [na, nc, nd])
    if (inner) {
      inner.tri(a, c, b, undefined, undefined, undefined, [neg(na), neg(nc), neg(nb)])
      inner.tri(a, d, c, undefined, undefined, undefined, [neg(na), neg(nd), neg(nc)])
    }
  }
}

/** A flat end wall under a profile row (points left to right as seen from outside), down to z = base. */
export function endWall(p: Part, row: V3[], base: number) {
  for (let j = 0; j < row.length - 1; j++) {
    const a = row[j], b = row[j + 1]
    const A: V3 = [a[0], a[1], base], B: V3 = [b[0], b[1], base]
    if (a[2] - base < 1e-6 && b[2] - base < 1e-6) continue
    p.quad(A, B, b, a)
  }
}

/** A parabolic arch profile across span s (u from -s/2 to s/2) rising h, n segments. */
export const parabola = (s: number, h: number, n = 10): [number, number][] =>
  Array.from({ length: n + 1 }, (_, k) => { const u = -s / 2 + (s * k) / n; return [u, h * (1 - (2 * u / s) ** 2)] as [number, number] })

/** A segmental-to-semicircular arch: a circular arc across span s rising h (h <= s/2 gives a segment). */
export const arc = (s: number, h: number, n = 10): [number, number][] => {
  if (h >= s / 2 - 1e-6) {
    // A semi-ellipse when taller than a semicircle.
    return Array.from({ length: n + 1 }, (_, k) => { const a = Math.PI - (Math.PI * k) / n; return [(s / 2) * Math.cos(a), h * Math.sin(a)] as [number, number] })
  }
  const R = (s * s / 4 + h * h) / (2 * h), zc = h - R, a0 = Math.asin(s / 2 / R)
  return Array.from({ length: n + 1 }, (_, k) => { const a = -a0 + (2 * a0 * k) / n; return [R * Math.sin(a), zc + R * Math.cos(a)] as [number, number] })
}

/** A straight beam of rectangular section w × h (centred on the line, top at the line's z + h/2) from a to b. */
export function beam(p: Part, a: V3, b: V3, w: number, h: number) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1
  const sx = (-dy / L) * (w / 2), sy = (dx / L) * (w / 2)
  const sec = (c: V3): V3[] => [
    [c[0] + sx, c[1] + sy, c[2] - h / 2], [c[0] - sx, c[1] - sy, c[2] - h / 2], [c[0] - sx, c[1] - sy, c[2] + h / 2], [c[0] + sx, c[1] + sy, c[2] + h / 2],
  ]
  const A = sec(a), B = sec(b)
  // Four sides, each wound to face out.
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    p.quad(A[j], A[i], B[i], B[j])
  }
  p.quad(A[0], A[1], A[2], A[3])
  p.quad(B[0], B[3], B[2], B[1])
}

/** An irregular "cave" window: a lumpy 7-sided blob of radius r centred at (s, z) on a face. */
export function blob(p: Part, f: Face, s: number, z: number, r: number, seed: number, d = 0.06) {
  const L = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1]), ux = (f.b[0] - f.a[0]) / L, uy = (f.b[1] - f.a[1]) / L
  const P = (ss: number, zz: number): V3 => [f.a[0] + ux * ss + uy * d, f.a[1] + uy * ss - ux * d, zz]
  const n = 7, c = P(s, z)
  const rad = (i: number) => r * (0.78 + 0.32 * Math.abs(Math.sin(seed * 12.9898 + i * 78.233)))
  for (let i = 0; i < n; i++) {
    const a0 = (2 * Math.PI * i) / n + seed, a1 = (2 * Math.PI * (i + 1)) / n + seed
    p.tri(c, P(s + rad(i) * Math.cos(a0), z + rad(i) * Math.sin(a0)), P(s + rad((i + 1) % n) * Math.cos(a1), z + rad((i + 1) % n) * Math.sin(a1)))
  }
}

/**
 * Triangle total, budget checks and the GLB write every generator ends with.
 * With `detail` it writes models/<id>.detail.glb under the detail budget
 * (40,000 triangles, 1.5 MB) instead of the low model's.
 */
export async function finishModel(id: string, name: string, parts: Array<{ part: Part; material: any }>, extras: Record<string, unknown>, limit = 6500, detail = false) {
  const used = parts.filter(({ part }) => part.triangles > 0)
  const triangles = used.reduce((s, { part }) => s + part.triangles, 0)
  const cap = detail ? Math.min(limit, 40000) : limit
  if (triangles > cap) throw new Error(`${id}: triangle budget exceeded: ${triangles}`)
  if (used.length > 6) throw new Error(`${id}: ${used.length} materials, at most six`)
  const glb = writeGlb(name, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras })
  if (glb.length > (detail ? 1_536_000 : 256000)) throw new Error(`${id}: file budget exceeded: ${glb.length}`)
  const out = new URL(`../models/${id}${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
}

/**
 * A lathe: a smooth solid of revolution about a vertical axis at (x, y)
 * through a profile of [radius, z] points from bottom to top, n segments,
 * capped top and bottom where the radius is not zero.
 */
export function lathe(p: Part, x: number, y: number, prof: [number, number][], n = 12, a0 = 0) {
  const P = (a: number, r: number, z: number): V3 => [x + r * Math.cos(a), y + r * Math.sin(a), z]
  for (let k = 0; k < prof.length - 1; k++) {
    const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
    if (r0 < 1e-6 && r1 < 1e-6) continue
    const dz = z1 - z0, dr = r0 - r1, l = Math.hypot(dz, dr) || 1
    const nm = (a: number): V3 => [(Math.cos(a) * dz) / l, (Math.sin(a) * dz) / l, dr / l]
    for (let i = 0; i < n; i++) {
      const aa = a0 + (2 * Math.PI * i) / n, ab = a0 + (2 * Math.PI * (i + 1)) / n
      if (r0 > 1e-6) p.tri(P(aa, r0, z0), P(ab, r0, z0), P(ab, r1, z1), undefined, undefined, undefined, [nm(aa), nm(ab), nm(ab)])
      if (r1 > 1e-6) p.tri(P(aa, r0, z0), P(ab, r1, z1), P(aa, r1, z1), undefined, undefined, undefined, [nm(aa), nm(ab), nm(aa)])
    }
  }
  const capAt = (r: number, z: number, up: boolean) => {
    if (r < 1e-6) return
    for (let i = 0; i < n; i++) {
      const aa = a0 + (2 * Math.PI * i) / n, ab = a0 + (2 * Math.PI * (i + 1)) / n
      if (up) p.tri([x, y, z], P(aa, r, z), P(ab, r, z))
      else p.tri([x, y, z], P(ab, r, z), P(aa, r, z))
    }
  }
  capAt(prof[0][0], prof[0][1], false)
  capAt(prof[prof.length - 1][0], prof[prof.length - 1][1], true)
}
