/**
 * Science World / TELUS World of Science (1455 Quebec Street; Bruno
 * Freschi, the Expo Centre of Expo 86, 1984-85) — procedural geometry,
 * CC0-1.0, no textures.
 * bun generators/van-science-world.ts
 *
 * Writes two levels of detail in one frame:
 *  - models/van-science-world.glb, the low model (budget 6,500): the
 *    faceted steel ball, its outer space frame as bold flat members, the
 *    node lights, the red drum, the masts and the low buildings;
 *  - models/van-science-world.detail.glb, drawn from zoom 16: the same
 *    with the frame's members as three-sided tubes, each frame triangle
 *    subdivided by struts to a centre node, the node lights as beads, rounder drum and the base's openings.
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * centroid of the OSM outline way/37084312 (49.2734231, -123.1036834),
 * bearing 0 (the plan is free-form).
 *
 * Identity, in order: the geodesic ball, a silver skin of triangular steel
 * panels each raised as a shallow three-faced pyramid, so the ball reads
 * faceted, held inside a white tubular space frame with a light at every
 * node; the red drum it sits on; the white steel masts and booms around it;
 * the low red, grey and glass buildings around the base on the pier.
 *
 * Evidence
 *  - plan and heights: OSM, all tagged: outline way/37084312; the low ring
 *    building way/363224098 (10 m); the east wing way/363224097 (14 m); the
 *    red drum way/363224099 (10-15 m, building:colour #BA3434, 14.5 m
 *    radius); the dome way/363224101 (15-48 m, 40 m across, centred on
 *    (-16.6, -8.0) in this frame).
 *  - published: 391 node lights and 766 triangular panels (Vancouver Is
 *    Awesome, Canadian Architect project page); the ball is about 47 m
 *    tall (Nomadotravel). The 766 panels match a frequency-4 skin (320
 *    faces of three panels, about 830 over the drum). The frame is drawn as
 *    a frequency-5 geodesic, whose triangles match the frame's in DXR's
 *    and Sobolewski's photos (about 220 nodes over the drum; the real
 *    frame has more nodes, 391 lights, where its triangles subdivide).
 *  - terrain: Mapterhorn z15 is flat across the pier (2.0-2.5 m).
 *  - photos: the skin's pyramids, the gap between the skin and the white
 *    frame, the drum and the masts from DXR's 2024 views (south,
 *    south-east, west) and Janusz Sobolewski's view from the west; the
 *    base's red, grey and glass cladding from DXR and Joe Mabel; the night
 *    look from JazzHandsIncarnate's evening photo.
 *  - estimated: the skin's radius (18.6 m) inside the frame (20 m), the
 *    pyramids' rise (1.1 m), the members' size (drawn 0.55 m wide so they
 *    read, about twice the real tube); the masts' positions and heights
 *    (32 m) from the south and south-east photos.
 *
 * Night: the node lights are `neon-sw-led`, drawn in a pale cool white by
 * day and glowing at night; the frame and the ball are floodlit
 * (_FLOODLIGHT); the base's glazing glows as `window`.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Science World, Vancouver, south view 20240901 3.jpg, south view
 *    20240901 4.jpg, southeast view 20240901 5.jpg, west view 20240901
 *    1.jpg, DXR, CC BY-SA 4.0
 *  - Vancouver Science World Dome.jpg, Janusz Sobolewski, CC BY 4.0
 *  - Vancouver - Science World from False Creek 01.jpg, Joe Mabel,
 *    CC BY-SA 4.0
 *  - Science World and Cambie Street Bridge from the False Creek 2.jpg,
 *    Ymblanter, CC BY-SA 4.0
 *  - Science World "SANTA" Sign, Evening.jpg, JazzHandsIncarnate,
 *    CC BY-SA 4.0 (dusk)
 *  - FIFA Science World.png, Randb209209, CC0 (the 2026 football wrap,
 *    looked at only to rule it out: temporary, not modelled)
 * No commercial imagery, no 3D tiles; no lidar in Canada.
 *
 * Doubts: the real breakdowns of skin and frame differ in detail from the
 * plain icosahedral ones drawn; the masts and booms are simplified to four
 * masts with one boom each; the base buildings' cladding is simplified to
 * red on the ring building and grey on the east wing; the north side is
 * seen only from a distance.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { type XY, walls, cap, inset, panel } from './chi-aon-center'

const ID = 'van-science-world'
const ANCHOR: [number, number] = [49.2734231, -123.1036834]
const BEARING = 0

const C: V3 = [-16.6, -8.0, 27.8] // the ball's centre
const RF = 20.0 // the frame's radius
const RS = 18.6 // the skin's radius
const ZCUT = 15.0 // top of the drum

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const nrm = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))

const ballLit = (p: V3, n: V3) => {
  if (p[2] < ZCUT - 0.5) return 0
  const out = nrm(sub(p, C))
  return 0.55 + 0.45 * Math.max(0, -out[2]) * (dot(n, out) > 0 ? 1 : 0.5)
}
const SKIN = { ...finish('sw-steel', 0x9cadbf, 0.3), floodlight: ballLit }
const FRAME = { ...finish('sw-frame', 0xf3f3f0), floodlight: ballLit }
const LED = finish('neon-sw-led', 0xdde6f4)
/** The low model's frame glows itself at night, standing in for its node lights. */
const FRAME_LOW = finish('neon-sw-frame', 0xf1f3f5)
const RED = finish('sw-red', 0xc4493f)
const GREY = finish('sw-grey', 0xc6c8cc)
const WIN = PALETTE.window

/** Unit icosahedron stood on a vertex. */
function icosahedron() {
  const t = (1 + Math.sqrt(5)) / 2
  let v: V3[] = ([[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]] as V3[]).map(nrm)
  const f: [number, number, number][] = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]]
  const up = v[0], axis = nrm(crs(up, [0, 0, 1])), ang = Math.acos(dot(up, [0, 0, 1]))
  const rot = (p: V3): V3 => {
    const c = Math.cos(ang), s = Math.sin(ang)
    return add(add(mul(p, c), mul(crs(axis, p), s)), mul(axis, dot(axis, p) * (1 - c)))
  }
  v = v.map(rot)
  return { v, f }
}
/** Class I geodesic of frequency n on the unit sphere. */
function geodesic(n: number) {
  const ico = icosahedron()
  const verts: V3[] = [], key = new Map<string, number>()
  const at = (p: V3) => {
    const q = nrm(p), k = q.map((c) => Math.round(c * 1e5)).join(',')
    let i = key.get(k)
    if (i === undefined) { i = verts.length; verts.push(q); key.set(k, i) }
    return i
  }
  const faces: [number, number, number][] = []
  for (const [ia, ib, ic] of ico.f) {
    const A = ico.v[ia], B = ico.v[ib], Cc = ico.v[ic]
    const P = (i: number, j: number) => at(add(add(mul(A, (n - i - j) / n), mul(B, i / n)), mul(Cc, j / n)))
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n - i; j++) {
        faces.push([P(i, j), P(i + 1, j), P(i, j + 1)])
        if (i + j < n - 1) faces.push([P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)])
      }
  }
  const edges = new Map<string, [number, number]>()
  for (const [a, b, c] of faces) for (const [p, q] of [[a, b], [b, c], [c, a]]) edges.set(p < q ? `${p},${q}` : `${q},${p}`, [Math.min(p, q), Math.max(p, q)])
  return { verts, faces, edges: [...edges.values()] }
}
const onBall = (u: V3, r: number): V3 => add(C, mul(u, r))

/** A triangle wound to face away from the ball's centre. */
function outTri(p: Part, a: V3, b: V3, c: V3) {
  const g = crs(sub(b, a), sub(c, a)), m = mul(add(add(a, b), c), 1 / 3)
  if (dot(g, sub(m, C)) >= 0) p.tri(a, b, c)
  else p.tri(a, c, b)
}

/** The skin: each geodesic face a shallow pyramid of three panels. */
function skin(p: Part, n: number) {
  const g = geodesic(n)
  for (const [ia, ib, ic] of g.faces) {
    const A = onBall(g.verts[ia], RS), B = onBall(g.verts[ib], RS), Cc = onBall(g.verts[ic], RS)
    if (Math.max(A[2], B[2], Cc[2]) < ZCUT - 0.5) continue
    const u = nrm(add(add(g.verts[ia], g.verts[ib]), g.verts[ic]))
    const apex = onBall(u, RS + 1.5)
    outTri(p, A, B, apex); outTri(p, B, Cc, apex); outTri(p, Cc, A, apex)
  }
}

/** The space frame: members along each edge, flat strips (low) or three-sided tubes (detail). */
function frame(p: Part, led: Part, n: number, D: boolean) {
  const g = geodesic(n)
  const w = D ? 0.24 : 0.45
  // the detail model adds the struts from each triangle's corners to its centre node, which
  // subdivide the frame's triangles as in the photos
  const pairs: [V3, V3][] = g.edges.map(([ia, ib]) => [g.verts[ia], g.verts[ib]])
  if (D) for (const [ia, ib, ic] of g.faces) {
    const m = nrm(add(add(g.verts[ia], g.verts[ib]), g.verts[ic]))
    for (const v of [ia, ib, ic]) pairs.push([g.verts[v], m])
  }
  for (const [ua, ub] of pairs) {
    const a = onBall(ua, RF), b = onBall(ub, RF)
    if (Math.min(a[2], b[2]) < ZCUT + 0.3) continue
    const m = mul(add(a, b), 0.5), out = nrm(sub(m, C)), t = nrm(crs(sub(b, a), out))
    if (!D) {
      const a0 = sub(a, mul(t, w / 2)), a1 = add(a, mul(t, w / 2)), b0 = sub(b, mul(t, w / 2)), b1 = add(b, mul(t, w / 2))
      outTri(p, a0, a1, b1); outTri(p, a0, b1, b0)
    } else {
      // a three-sided tube: two outer faces meeting in a ridge, and the inner face
      const ri = mul(out, -w * 0.45), ro = mul(out, w * 0.45)
      const L = [add(sub(a, mul(t, w / 2)), ri), add(add(a, mul(t, w / 2)), ri), add(a, ro)]
      const R = [add(sub(b, mul(t, w / 2)), ri), add(add(b, mul(t, w / 2)), ri), add(b, ro)]
      const mid3 = (k: number) => mul(add(L[k], R[k]), 0.5)
      for (let k = 0; k < 3; k++) {
        const j = (k + 1) % 3
        // wind each face away from the tube's axis
        const axis = mul(add(add(mid3(0), mid3(1)), mid3(2)), 1 / 3)
        const f = crs(sub(L[j], L[k]), sub(R[k], L[k])), c = mul(add(add(L[k], L[j]), add(R[k], R[j])), 0.25)
        if (dot(f, sub(c, axis)) >= 0) { p.tri(L[k], L[j], R[k]); p.tri(L[j], R[j], R[k]) }
        else { p.tri(L[k], R[k], L[j]); p.tri(L[j], R[k], R[j]) }
      }
    }
  }
  // a light at every node (detail only; the low model's frame is itself the light)
  if (D) for (const u of g.verts) {
    const c = onBall(u, RF + (D ? 0.25 : 0.12))
    if (c[2] < ZCUT + 0.3) continue
    const e1 = nrm(crs(u, Math.abs(u[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), e2 = crs(u, e1)
    const s = D ? 0.55 : 0.62
    if (!D) {
      const P = [add(c, mul(e1, s)), add(c, mul(e2, s)), add(c, mul(e1, -s)), add(c, mul(e2, -s))]
      outTri(led, P[0], P[1], P[2]); outTri(led, P[0], P[2], P[3])
    } else {
      // an octahedral bead
      const tip = add(c, mul(u, s)), bot = add(c, mul(u, -s * 0.6))
      const ring = [add(c, mul(e1, s)), add(c, mul(e2, s)), add(c, mul(e1, -s)), add(c, mul(e2, -s))]
      for (let k = 0; k < 4; k++) {
        const r0 = ring[k], r1 = ring[(k + 1) % 4]
        const f1 = crs(sub(r0, tip), sub(r1, tip))
        if (dot(f1, sub(tip, c)) >= 0) led.tri(tip, r0, r1); else led.tri(tip, r1, r0)
        const f2 = crs(sub(r1, bot), sub(r0, bot))
        if (dot(f2, sub(bot, c)) >= 0) led.tri(bot, r1, r0); else led.tri(bot, r0, r1)
      }
    }
  }
}

/** A round member (n-sided tube) from a to b. */
function tube(p: Part, a: V3, b: V3, r: number, n = 6) {
  const d = nrm(sub(b, a)), e1 = nrm(crs(d, Math.abs(d[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), e2 = crs(d, e1)
  const ring = (c: V3) => Array.from({ length: n }, (_, k) => add(c, add(mul(e1, r * Math.cos((k / n) * 2 * Math.PI)), mul(e2, r * Math.sin((k / n) * 2 * Math.PI)))))
  const A = ring(a), B = ring(b)
  for (let k = 0; k < n; k++) {
    const j = (k + 1) % n
    p.tri(A[k], A[j], B[j]); p.tri(A[k], B[j], B[k])
  }
}

function cylinderRing(cx: number, cy: number, r: number, n: number): XY[] {
  return Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i / n) * 2 * Math.PI), cy + r * Math.sin((i / n) * 2 * Math.PI)] as XY)
}

const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const ccw = (r: XY[]) => (area(r) > 0 ? r : [...r].reverse())

const RING: XY[] = [[18.1, 39.5], [12.1, 43.2], [2.1, 26.8], [7.8, 22.5], [5.2, 18.3], [-5.5, 25.1], [-16.2, 26.6], [-27.5, 25.2], [-26.9, 22.4], [-32.6, 19.7], [-33.3, 20.4], [-39.5, 15.7], [-44.4, 9.1], [-47.6, 0.9], [-48.4, -7.6], [-47.3, -17.1], [-43.7, -25.7], [-39.2, -31.7], [-33.3, -36.8], [-32.6, -35.4], [-25.5, -38.2], [-26.1, -40.8], [-16.5, -42.2], [-5.3, -40.3], [4.4, -34.9], [11.1, -28.6], [15.4, -19.8], [20.3, -21.3], [19.1, -24.6], [38.0, -33.5], [41.0, -26.3], [25.0, -21.2], [26.1, -17.8], [21.4, -16.4], [22.5, -13.2], [22.9, -7.5], [22.3, -0.7], [20.8, 5.3], [17.8, 11.8], [14.3, 16.5], [11.8, 19.6], [8.8, 22.1], [12.0, 25.8], [9.3, 27.9]]
const EAST: XY[] = [[48.2, -28.9], [41.0, -26.3], [25.0, -21.2], [26.1, -17.8], [21.4, -16.4], [22.5, -13.2], [22.9, -7.5], [22.3, -0.7], [20.8, 5.3], [17.8, 11.8], [14.3, 16.5], [11.8, 19.6], [8.8, 22.1], [12.0, 25.8], [9.3, 27.9], [18.1, 39.5], [24.4, 49.0], [33.1, 41.3], [31.9, 39.9], [38.3, 32.1], [44.2, 22.7], [47.8, 13.4], [46.0, 12.4], [48.1, 3.2], [50.1, 3.6], [51.5, -7.3], [51.1, -17.7], [49.6, -23.6]]

/** Walls of ring r from z0 to z1 with a flat roof and a parapet lip. */
function low(wall: Part, roof: Part, r: XY[], z0: number, z1: number) {
  const i = inset(r, 0.35)
  walls(wall, r, z0, z1 - 0.35)
  walls(wall, r, z1 - 0.35, z1, i)
  cap(roof, i, z1)
}

function build(D: boolean): Array<{ part: Part; material: Swatch }> {
  const skinP = new Part(), frameP = new Part(), led = new Part(), red = new Part(), grey = new Part(), win = new Part()
  const mastP = D ? frameP : new Part() // the low model's frame glows, the masts don't

  // ---- the low buildings ----
  const ring = ccw(RING), east = ccw(EAST)
  low(red, grey, ring, 0, 12)
  low(grey, grey, east, 0, 14)
  // glazing: a band of glass on the long faces of the ring (the west front is a glass wall)
  for (const [r, z1] of [[ring, 11.2], [east, 13.0]] as [XY[], number][]) {
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 6) continue
      // the west and north-west fronts of the ring building are two-storey glass walls between grey piers
      const nx = (b[1] - a[1]) / L
      if (r === ring && nx < -0.35) {
        const n = Math.max(1, Math.round(L / (D ? 3.2 : 6.4))), pitch = L / n
        for (let k = 0; k < n; k++) panel(win, a, b, k * pitch + 0.35, (k + 1) * pitch - 0.35, 0.6, 10.8, 0.05)
        continue
      }
      const n = Math.max(1, Math.floor(L / (D ? 4 : 8)))
      const pitch = L / n
      for (let k = 0; k < n; k++) panel(win, a, b, k * pitch + 0.6, (k + 1) * pitch - 0.6, 1.0, z1 > 12 ? 5.2 : 5.0, 0.05)
      if (z1 > 12) for (let k = 0; k < n; k++) panel(win, a, b, k * pitch + 0.6, (k + 1) * pitch - 0.6, 7.4, 12.0, 0.05)
      else if (D) for (let k = 0; k < n; k++) panel(win, a, b, k * pitch + 0.8, (k + 1) * pitch - 0.8, 7.0, 9.8, 0.05)
    }
  }

  // ---- the red drum, 10-15 m ----
  const drum = cylinderRing(C[0], C[1], 14.6, D ? 32 : 18)
  walls(red, drum, 11.5, ZCUT)
  cap(red, drum, ZCUT)

  // ---- the ball ----
  skin(skinP, 4)
  frame(frameP, led, 5, D)

  // ---- the masts and booms (white steel) ----
  for (const deg of [35, 145, 215, 325]) {
    const a = (deg * Math.PI) / 180, ux = Math.cos(a), uy = Math.sin(a)
    const foot: V3 = [C[0] + ux * 25.5, C[1] + uy * 25.5, 12]
    const top: V3 = [foot[0], foot[1], 33]
    tube(mastP, foot, top, 0.55, D ? 8 : 5)
    // a boom from the mast top to the frame at the equator, and a brace lower down
    const eq: V3 = [C[0] + ux * RF, C[1] + uy * RF, C[2]]
    tube(mastP, top, eq, 0.4, D ? 6 : 4)
    tube(mastP, [foot[0], foot[1], 18], [C[0] + ux * 16, C[1] + uy * 16, ZCUT + 0.1], 0.35, D ? 6 : 4)
  }

  return [
    { part: skinP, material: SKIN },
    { part: frameP, material: D ? FRAME : FRAME_LOW },
    { part: led, material: LED },
    ...(D ? [] : [{ part: mastP, material: FRAME }]),
    { part: red, material: RED },
    { part: grey, material: GREY },
    { part: win, material: WIN },
  ]
}

async function write(file: string, parts: { part: Part; material: Swatch }[], maxTri: number, maxBytes: number) {
  const used = parts.filter((x) => x.part.triangles > 0)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb('Science World', used, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(false), 6500, 250_000)
  await write(`${ID}.detail.glb`, build(true), 40_000, 1536 * 1024)
}
