/**
 * Art Gallery of Alberta (2 Sir Winston Churchill Square; Randall Stout,
 * 2007-10) — procedural geometry, CC0-1.0, no textures.
 * bun generators/edmonton-art-gallery-of-alberta.ts
 *
 * Writes two levels of detail in one frame:
 *  - models/edmonton-art-gallery-of-alberta.glb, the low model (budget
 *    5,000);
 *  - models/edmonton-art-gallery-of-alberta.detail.glb, drawn from zoom 16:
 *    the "borealis" ribbon in finer steps with its panel seams and rolled
 *    edges, the atrium's diagonal glazing grid as real frames, the zinc
 *    panel joints on the gallery blocks, the cube's window and the
 *    entrance canopy.
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * centroid of the OSM outline way/221525672 (53.5450, -113.4886 as given;
 * the outline's centre is within 2 m of it), bearing 0.
 *
 * Identity, in order: the long swooping ribbon of brushed stainless steel,
 * starting low as a pointed tip at the south-east, running along the south
 * front, flaring out over the glass atrium at the corner on Churchill
 * Square and curling up into a crest above it before coming down onto the
 * roof; the glass atrium under it, glazed on a diagonal grid; the dark
 * zinc-clad gallery blocks behind, with the raised zinc cube and its
 * single square window on the north-west.
 *
 * Evidence
 *  - plan: OSM outline way/221525672 (no height, no parts): the atrium is
 *    the angled south-west corner (x -31..-13, y -29..13), the gallery
 *    block the rest.
 *  - published: designed by Randall Stout, opened 2010; the stainless
 *    steel "borealis" ribbon about 190 m long (Wikipedia "Art Gallery of
 *    Alberta").
 *  - terrain: Mapterhorn z15 is level within 1.5 m under the footprint.
 *  - photos: the ribbon's path, flare and crest, the atrium and the zinc
 *    blocks from Chris Woodrich (2026), Sdkb, Stella Blu and IQRemix's
 *    Flickr views (CC BY-SA 2.0); the night look from IQRemix's dusk view.
 *  - estimated: every height (no OSM or published heights): the gallery
 *    block 21 m, the cube 28 m, the atrium 20 m, the ribbon's crest 31 m,
 *    from the photos against the entrance doors and storeys; the ribbon's
 *    path and widths from the photos.
 *
 * Night: the atrium glazing glows (`window`), the ribbon is floodlit
 * (_FLOODLIGHT), as in the dusk photos.
 *
 * Photos (EVIDENCE):
 *  - Art Gallery of Alberta, Edmonton, Alberta, 2026-09-27.jpg, Chris
 *    Woodrich, CC BY-SA 4.0 (Commons)
 *  - Art Gallery of Alberta exterior.jpg, Sdkb, CC BY-SA 4.0 (Commons)
 *  - AGA on Churchill Square.jpg, Stella Blu, CC BY 2.0 (Commons)
 *  - Art Gallery of Alberta (August 29, 2026).jpg, Yuet Man Lee,
 *    CC BY-SA 4.0 (Commons)
 *  - Edmonton - Art Gallery of Alberta (15015846212), Art Gallery of
 *    Alberta (23624003515, 23256096259, 26554042415), IQRemix, CC BY-SA 2.0
 *    (Flickr, via Openverse)
 *  - Art Gallery of Alberta (3846731788, 4305500886), mastermaq,
 *    CC BY-SA 2.0 (Flickr, via Openverse)
 * No commercial imagery, no 3D tiles; no lidar in Canada.
 *
 * Flicker fix (2026-12): the raised cube's west face lay in the atrium's
 *   west glass, and its east face nearly in the atrium's east wall; it now
 *   stands 0.3 m out from both. The atrium frames on the wall it shares
 *   with the gallery block ran inside the block's zinc wall, 1 cm off it;
 *   they are now drawn only above the block's roof. The zinc joint ribs ran
 *   to old heights (21 and 28 m), standing above the walls' tops (15 and
 *   27 m), and crossed the cube's window; they now stop at the tops and
 *   0.15 m short of the window. The ribbon's first seam, in the plane of
 *   its tip's end cap, is left out.
 *
 * Doubts: all heights are estimated from photos; the ribbon is a single
 * swept band where the real one splits into overlapping sheets in places;
 * the north and east sides are seen only in passing.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { type XY, walls, cap, inset, panel } from './chi-aon-center'
import { member } from './brisbane-story-bridge'

const ID = 'edmonton-art-gallery-of-alberta'
const ANCHOR: [number, number] = [53.5450, -113.4886]
const BEARING = 0

const STEEL = { ...finish('aga-stainless', 0xcfd2d4, 0.3), floodlight: (p: V3) => (p[2] > 3 ? 0.9 : 0) }
const ZINC = finish('aga-zinc', 0x8d9298)
const WIN = PALETTE.window
const ROOF = PALETTE.roof
const FRAMEC = finish('aga-mullion', 0xb9bdc0)

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const nrm = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))

const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const ccw = (r: XY[]) => (area(r) > 0 ? r : [...r].reverse())

// plan (OSM way/221525672)
const BLOCK: XY[] = ccw([[7.1, 19.2], [7.6, 16.3], [13.4, 16.8], [14.2, 11.0], [17.6, 11.3], [18.1, 4.2], [25.4, 5.0], [25.2, 6.4], [29.4, 6.8], [32.6, -22.1], [22.8, -23.1], [23.4, -26.2], [16.2, -27.1], [15.9, -25.5], [-13.0, -28.7], [-13.6, 12.5], [-13.3, 17.1]])
const ATRIUM: XY[] = ccw([[-13.0, -28.7], [-16.5, -29.2], [-19.8, -27.7], [-23.7, -25.2], [-27.3, -6.5], [-31.0, -6.3], [-30.3, 13.2], [-13.6, 12.5]])
// The cube's west face stands 0.3 m out from the atrium's glass, its east
// face 0.3 m east of the atrium's east wall (inside the block below 15 m).
const CUBE: XY[] = ccw([[-31.22, -4.0], [-13.06, -4.0], [-13.33, 14.5], [-30.55, 14.5]])
const CUBE_WIN = { s0: 9.0, s1: 13.5, z0: 19.5, z1: 24.0 }

/** Catmull-Rom through the key points. */
function spline(P: V3[], n: number): V3[] {
  const out: V3[] = []
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t
      out.push([0, 1, 2].map((c) => 0.5 * (2 * p1[c] + (-p0[c] + p2[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3)) as V3)
    }
  }
  out.push(P[P.length - 1])
  return out
}
const smooth = (v: number[], n: number) => spline(v.map((x) => [x, 0, 0] as V3), n).map((p) => p[0])

// the ribbon: its centre line [x, y, z], its width, and how far its upper edge flares outward (0..1)
const KEY: V3[] = [[25, -31.5, 19], [17, -33.5, 14.5], [6, -35, 11], [-6, -35.5, 9], [-18, -34, 8], [-29, -27, 8], [-34, -16, 9.5], [-35, -6, 13.5], [-29, -9, 20], [-22, -14, 28], [-14, -19, 34], [-5, -21, 31], [6, -16, 24.5], [13, -8, 16.5]]
const WID = [1.0, 6.0, 8.0, 9.0, 9.0, 9.0, 8.5, 7.5, 6.0, 5.0, 5.5, 5.0, 4.0, 2.0]
const FLARE = [0.9, 0.8, 0.7, 0.6, 0.6, 0.7, 0.8, 0.9, 0.5, 0.2, 0.4, 0.3, 0.2, 0.1]
const CEN: XY = [-8, -8]

function ribbon(p: Part, seam: Part | null, D: boolean) {
  const n = D ? 28 : 12
  const C = spline(KEY, n), W = smooth(WID, n), F = smooth(FLARE, n)
  const T = 0.5 // thickness
  const edges = C.map((c, i) => {
    const tan = nrm(sub(C[Math.min(i + 1, C.length - 1)], C[Math.max(i - 1, 0)]))
    const outH = nrm([c[0] - CEN[0], c[1] - CEN[1], 0])
    // the band's across-direction: up, flared outward, square to the path
    let up = nrm(add([0, 0, 1], mul(outH, 1.1 * F[i])))
    up = nrm(sub(up, mul(tan, up[0] * tan[0] + up[1] * tan[1] + up[2] * tan[2])))
    const nn = nrm(crs(tan, up))
    const w = W[i]
    // a gentle curl across the band: the upper edge rolls outward
    const lo = add(c, mul(up, -w * 0.35)), hi = add(add(c, mul(up, w * 0.65)), mul(outH, 0.12 * w))
    return { lo, hi, nn }
  })
  for (let i = 0; i < edges.length - 1; i++) {
    const a = edges[i], b = edges[i + 1]
    const off = (v: V3, e: typeof a, s: number) => add(v, mul(e.nn, (s * T) / 2))
    const faces: [V3, V3, V3, V3][] = [
      [off(a.lo, a, 1), off(b.lo, b, 1), off(b.hi, b, 1), off(a.hi, a, 1)],
      [off(a.hi, a, -1), off(b.hi, b, -1), off(b.lo, b, -1), off(a.lo, a, -1)],
      [off(a.hi, a, 1), off(b.hi, b, 1), off(b.hi, b, -1), off(a.hi, a, -1)],
      [off(a.lo, a, -1), off(b.lo, b, -1), off(b.lo, b, 1), off(a.lo, a, 1)],
    ]
    const mid = mul(add(add(a.lo, a.hi), add(b.lo, b.hi)), 0.25)
    for (const [q0, q1, q2, q3] of faces) {
      const f = crs(sub(q1, q0), sub(q2, q0)), m = mul(add(add(q0, q1), add(q2, q3)), 0.25)
      if ((f[0] * (m[0] - mid[0]) + f[1] * (m[1] - mid[1]) + f[2] * (m[2] - mid[2])) >= 0) p.quad(q0, q1, q2, q3)
      else p.quad(q0, q3, q2, q1)
    }
    if (seam && i % 4 === 0 && i > 0) { // (none at the tip: it would lie in the end cap)
      // a panel seam across the band, on both faces
      for (const s of [1, -1]) member(seam, off(a.lo, a, s * 1.05), off(a.hi, a, s * 1.05), 0.12, 0.06, a.nn)
    }
  }
  // the tip's end cap and the roof end
  for (const e of [edges[0], edges[edges.length - 1]]) {
    const q = [add(e.lo, mul(e.nn, T / 2)), add(e.hi, mul(e.nn, T / 2)), add(e.hi, mul(e.nn, -T / 2)), add(e.lo, mul(e.nn, -T / 2))]
    p.quad(q[0], q[1], q[2], q[3]); p.quad(q[0], q[3], q[2], q[1])
  }
  // the posts that carry the low run of the ribbon along the south front to the ground
  for (const i of [2 * n, 4 * n]) member(p, [edges[i].lo[0], edges[i].lo[1], 0], edges[i].lo, 0.7, 0.7, [1, 0, 0])
}

function build(D: boolean): Array<{ part: Part; material: Swatch }> {
  const zinc = new Part(), steel = new Part(), win = new Part(), roof = new Part(), fr = new Part()

  // ---- the zinc gallery block and the raised cube ----
  walls(zinc, BLOCK, 0, 15)
  cap(roof, inset(BLOCK, 0.4), 15)
  // the zinc cube, raised over the atrium's north half on the glass (photos: left of the atrium)
  walls(zinc, CUBE, 9, 27)
  cap(roof, CUBE, 27)
  cap(zinc, CUBE, 9, false)
  // the cube's window: a single square on its west face
  panel(win, CUBE[3], CUBE[0], CUBE_WIN.s0, CUBE_WIN.s1, CUBE_WIN.z0, CUBE_WIN.z1, 0.05)
  // bands of glazing at the street on the south front
  panel(win, [-13.0, -28.7], [15.9, -25.5], 1.0, 28.0, 0.0, 5.0, 0.05)
  if (D) {
    // zinc panel joints: shallow horizontal and vertical ribs
    for (const r of [BLOCK, CUBE]) {
      for (let i = 0; i < r.length; i++) {
        const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
        if (L < 4) continue
        // ribs run to the walls' tops (block 15 m, cube 27 m), not above them
        const z1 = r === CUBE ? 27 : 15, z0 = r === CUBE ? 21 : 5.5
        // on the cube's west face, ribs stop 0.15 m short of the window
        const W = r === CUBE && i === 3 ? CUBE_WIN : null, m = 0.15
        const rib = (s0: number, s1: number, za: number, zb: number) => {
          if (W && s1 > W.s0 - m && s0 < W.s1 + m && zb > W.z0 - m && za < W.z1 + m) {
            if (s1 - s0 > zb - za) { if (W.s0 - m > s0) rib(s0, W.s0 - m, za, zb); if (s1 > W.s1 + m) rib(W.s1 + m, s1, za, zb) }
            else { if (W.z0 - m > za) rib(s0, s1, za, W.z0 - m); if (zb > W.z1 + m) rib(s0, s1, W.z1 + m, zb) }
            return
          }
          panel(fr, a, b, s0, s1, za, zb, 0.06)
        }
        for (let z = z0 + 2.4; z < z1 - 0.5; z += 2.4) rib(0.2, L - 0.2, z, z + 0.12)
        for (let s = 3; s < L - 1; s += 3) rib(s, s + 0.12, z0, z1 - 0.2)
      }
    }
  }

  // ---- the glass atrium, its roof sloping up toward the block ----
  walls(win, ATRIUM, 0, 20)
  cap(roof, ATRIUM, 20)
  panel(win, [-13.0, -28.7], [-13.6, 12.5], 0, 41, 15, 20, 0.05)
  {
    // diagonal glazing grid (detail: real frames; low: a few bold ones)
    const step = D ? 2.6 : 4.4, w = D ? 0.18 : 0.3
    for (let i = 0; i < ATRIUM.length; i++) {
      const a = ATRIUM[i], b = ATRIUM[(i + 1) % ATRIUM.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 3) continue
      const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: V3 = nrm([u[1], -u[0], 0])
      const P = (s: number, z: number): V3 => [a[0] + u[0] * s + n[0] * 0.1, a[1] + u[1] * s + n[1] * 0.1, z]
      const H = 20
      // The east wall is shared with the gallery block (0-15 m): its frames
      // are drawn only above the block's roof, not inside the block's wall.
      const shared = Math.abs(a[0] + 13.0) < 0.01 && Math.abs(a[1] + 28.7) < 0.01, zMin = shared ? 15 : 1.2
      for (let s = -H; s < L; s += step) {
        // two diagonals from each station, clipped to the wall
        for (const dir of [1, -1]) {
          const s0 = dir > 0 ? s : s + H, s1 = dir > 0 ? s + H : s
          const c0 = Math.max(0, Math.min(L, s0)), c1 = Math.max(0, Math.min(L, s1))
          if (Math.abs(c1 - c0) < 0.5) continue
          const z0 = dir > 0 ? c0 - s : s + H - c0, z1 = dir > 0 ? c1 - s : s + H - c1
          let pa = P(c0, Math.min(H, z0)), pb = P(c1, Math.min(H, z1))
          if (pa[2] < zMin && pb[2] < zMin) continue
          if (shared) {
            // clip at the block's roof
            const cut = (lo: V3, hi: V3): V3 => { const t = (zMin - lo[2]) / (hi[2] - lo[2]); return add(lo, mul(sub(hi, lo), t)) }
            if (pa[2] < zMin) pa = cut(pa, pb); else if (pb[2] < zMin) pb = cut(pb, pa)
            if (Math.hypot(...sub(pb, pa)) < 0.5) continue
          } else { pa = [pa[0], pa[1], Math.max(zMin, pa[2])]; pb = [pb[0], pb[1], Math.max(zMin, pb[2])] }
          member(fr, pa, pb, w, 0.15, n)
        }
      }
    }
    // the entrance canopy on the square
    const r = ccw([[-26, -23], [-30.5, -24.5], [-33.5, -10], [-29, -9]])
    walls(steel, r, 4.2, 4.8); cap(steel, r, 4.8); cap(steel, r, 4.2, false)
  }

  // ---- the ribbon ----
  ribbon(steel, D ? fr : null, D)

  return [
    { part: zinc, material: ZINC },
    { part: steel, material: STEEL },
    { part: win, material: WIN },
    { part: roof, material: ROOF },
    { part: fr, material: FRAMEC },
  ]
}

async function write(file: string, parts: { part: Part; material: Swatch }[], maxTri: number, maxBytes: number) {
  const used = parts.filter((x) => x.part.triangles > 0)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb('Art Gallery of Alberta', used, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(false), 5000, 250_000)
  await write(`${ID}.detail.glb`, build(true), 40_000, 1536 * 1024)
}
