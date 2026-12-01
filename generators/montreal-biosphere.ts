/**
 * Biosphère (1967, R. Buckminster Fuller and Shoji Sadao; the United States
 * pavilion of Expo 67, an environment museum since 1995), Île Sainte-Hélène,
 * Montréal — procedural geometry, CC0-1.0, no textures.
 * bun generators/montreal-biosphere.ts
 *
 * Writes two levels of detail from one description:
 * - models/montreal-biosphere.glb (low, ≤ 5,000 triangles): the geodesic
 *   sphere's outer triangle net as bold angle-section members (an
 *   icosahedral breakdown of frequency 6), the ground ring and the museum's
 *   platforms, towers and glazed block inside;
 * - models/montreal-biosphere.detail.glb (detail, ≤ 40,000): the real
 *   double-layer space frame — the outer triangle net (frequency 10), the
 *   inner hexagon net 1.6 m inside it and the struts tying each inner node
 *   to the three outer nodes over it — plus the interior in more parts.
 *
 * Map frame: x east, y north, z up, metres; origin at the centroid of the
 * OSM outline way/26288030 (45.5141022, -73.5314665), bearing 0. The sphere
 * is round, so its own orientation is free; the icosahedron is stood on a
 * vertex.
 *
 * Evidence:
 * - OSM way/26288030 (building=yes, height 62, roof:shape dome, roof:height
 *   38, material metal): a circle of 76 m (radius 34.4–41.1 m from its
 *   centroid, the projection of the sphere's equator).
 * - Published (Wikipedia "Biosphère"; Parc Jean-Drapeau): 76 m across,
 *   62 m high, so the sphere's centre stands 24 m over the ground and the
 *   ground cuts it in a circle of 29.5 m radius; a double-layer steel space
 *   frame, triangles outside and hexagons inside; the acrylic skin burned in
 *   1976 and was never replaced, so the lattice is open.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   "Montréal Biosphere 2025" (JustYou80, CC0; from the road, the sphere
 *   against the sky, the platforms inside);
 *   "201708 Biosphere Montreal 24" (Ziko, CC BY-SA 4.0; under the lattice:
 *   the cantilevered platforms, the white steel frames and columns);
 *   "Biosphère @ Montréal (29906137013)" (Guilhem Vellut, CC BY 2.0; side
 *   view: the platforms at about a third of the height, the glazed blocks
 *   and the round water tank to one side, reaching about half the height);
 *   "Montreal Biosphere, Le Moyne Channel, St Lawrence River" (Maela Ohana,
 *   CC BY-SA 4.0; from the south-west across the channel);
 *   "Biosphère de Montréal en juillet 2011" (Idej Elixe, CC BY-SA 3.0; the
 *   pool side, the long cantilevered decks);
 *   "Montreal Biosphère (25484568692)" (Mike Beauregard, CC BY 2.0);
 *   "201708 Biosphere Montreal 01" (Ziko, CC BY-SA 4.0; from the river);
 *   "The Biosphere and Montreal 2" (Hayden Soloviev, CC BY 4.0; aerial from
 *   the east-north-east: the plan of the interior — the tall glazed
 *   blue-green block on the north side, white decks crossing the sphere,
 *   the triangle net from above);
 *   "Biosphere - Panorama" (Rene Ehrhardt, CC BY 2.0; the pool, the
 *   cantilevered upper deck).
 * - Colour: the lattice reads silver-grey against the sky in the daylight
 *   photos, drawn #b9c0c6; the interior's steel frames and decks steel grey
 *   (#a9b0b5, decks #9ea6ab); the big glazed block a grey-blue glass, drawn
 *   #7f95a1.
 * - Terrain: Mapterhorn z15 under the site rises about 5 m from the west to
 *   the east edge of the ring; the lattice is cut at that ground, vertex by
 *   vertex, and the footing ring follows it (GROUND below, metres over the
 *   lowest point).
 *
 * Estimated: the lattice's breakdown and its depth (1.6 m between the
 *   layers, members drawn 0.75 m wide in the low model and 0.2–0.36 m in the detail one so they read); the interior: plan
 *   positions from the aerial, heights from the side photos against the
 *   62 m sphere (decks at about 13, 18 and 24 m, the glazed block to 32 m,
 *   the service tower to 35 m, the tank on top of the west block).
 *
 * Night: the lattice is washed in light (_FLOODLIGHT); the museum's glazing
 * is `window-2` and glows.
 *
 * Flicker fix (2026-12): the decks' grey walking surface was a sheet 3 cm
 *   over the white slab in the low model (and 5 cm in the detail one); it
 *   is now a solid pad 0.15 m thick in both. The glazed block's glass top
 *   was level with its corner columns' tops; it now stops 0.2 m under the
 *   cap.
 *
 * Doubts: the interior's plan and heights are estimated from photos (no OSM
 * parts, no drawings); the breakdown of the real sphere differs in detail
 * from a plain icosahedral one; the terrain's 5 m rise to the east may be
 * a berm around the base rather than the slope it is drawn as.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'
import { groundAt, face, type GroundGrid } from './bridge-kit'
import { member } from './brisbane-story-bridge'

export const ID = 'montreal-biosphere'
const R = 38, CZ = 24

// Mapterhorn z15, metres over the lowest point, every 10 m: rows along y
// from -45 (south) to 45, columns along x from -45 to 45.
const GROUND: GroundGrid = { y0: -45, x0: -45, step: 10, z: [
  [3.0, 2.7, 2.5, 2.4, 1.0, 2.2, 2.0, 4.9, 4.5, 3.8],
  [2.5, 2.7, 2.6, 2.2, 0.4, 3.4, 4.5, 5.0, 5.0, 4.6],
  [1.6, 1.9, 2.2, 1.3, 0.0, 1.8, 3.5, 4.5, 5.0, 5.1],
  [0.6, 0.6, 1.0, 0.2, 0.0, 0.8, 2.7, 4.0, 4.6, 5.0],
  [0.8, 0.3, 0.4, 0.1, 0.1, 0.6, 1.8, 3.4, 6.2, 5.2],
  [0.9, 0.5, 0.6, 0.4, 0.0, 0.1, 1.8, 4.3, 6.3, 6.4],
  [0.9, 0.4, 0.5, 0.6, 0.0, 0.7, 2.5, 4.7, 4.4, 4.6],
  [0.8, 0.4, 0.3, 0.6, 0.3, 1.9, 3.5, 4.5, 4.1, 4.3],
  [0.6, 0.5, 0.3, 0.5, 0.6, 2.0, 3.4, 3.9, 3.6, 3.5],
  [0.5, 0.5, 0.2, 0.6, 0.7, 0.8, 1.0, 3.3, 3.1, 3.0],
].reverse() }
// Rows above are listed north to south as the terrain tool prints them; reversed to run south to north.
const ground = (x: number, y: number) => Math.max(0, groundAt(GROUND, x, y))

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const nrm = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))

// ---- Geodesic --------------------------------------------------------------------------

/** Unit icosahedron stood on a vertex. */
function icosahedron(): { v: V3[]; f: [number, number, number][] } {
  const t = (1 + Math.sqrt(5)) / 2
  let v: V3[] = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map((p) => nrm(p as V3))
  const f: [number, number, number][] = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]]
  // Turn vertex 0 to the top (+z).
  const up = v[0], axis = nrm(crs(up, [0, 0, 1])), ang = Math.acos(dot(up, [0, 0, 1]))
  const rot = (p: V3): V3 => { // Rodrigues
    const c = Math.cos(ang), s = Math.sin(ang)
    return add(add(mul(p, c), mul(crs(axis, p), s)), mul(axis, dot(axis, p) * (1 - c)))
  }
  v = v.map(rot)
  return { v, f }
}

/** Class I geodesic of frequency n on the unit sphere: vertices, edges, faces. */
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
    const A = ico.v[ia], B = ico.v[ib], C = ico.v[ic]
    const P = (i: number, j: number) => at(add(add(mul(A, (n - i - j) / n), mul(B, i / n)), mul(C, j / n)))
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

// ---- Pieces ------------------------------------------------------------------------------

const onSphere = (u: V3, r = R): V3 => [u[0] * r, u[1] * r, CZ + u[2] * r]
const groundOf = (p: V3) => ground(p[0], p[1])

/** Cut segment a→b at the ground; null when wholly under it. */
function clip(a: V3, b: V3): [V3, V3] | null {
  const ga = a[2] - groundOf(a), gb = b[2] - groundOf(b)
  if (ga <= 0 && gb <= 0) return null
  if (ga >= 0 && gb >= 0) return [a, b]
  // Bisect for the crossing.
  let lo = 0, hi = 1
  const f = (t: number) => { const p = add(a, mul(sub(b, a), t)); return p[2] - groundOf(p) }
  const sa = Math.sign(ga)
  for (let k = 0; k < 24; k++) { const m = (lo + hi) / 2; if (Math.sign(f(m)) === sa) lo = m; else hi = m }
  const c = add(a, mul(sub(b, a), (lo + hi) / 2))
  return ga > 0 ? [a, c] : [c, b]
}

/** An angle-section member along the sphere: two faces meeting in a ridge `d` outward, `w` across. */
function angle(p: Part, a: V3, b: V3, w: number, d: number) {
  const m = mul(add(a, b), 0.5), out = nrm([m[0], m[1], m[2] - CZ])
  const t = nrm(crs(sub(b, a), out))
  const a0 = sub(a, mul(t, w / 2)), a1 = add(a, mul(t, w / 2)), b0 = sub(b, mul(t, w / 2)), b1 = add(b, mul(t, w / 2))
  const ar = add(a, mul(out, d)), br = add(b, mul(out, d))
  // Every corner takes the sphere's outward normal, so the two faces share
  // their ridge vertices and the net shades as the round ball it reads as.
  const N: V3[] = [out, out, out]
  p.tri(a0, b0, br, undefined, undefined, undefined, N); p.tri(a0, br, ar, undefined, undefined, undefined, N)
  p.tri(ar, br, b1, undefined, undefined, undefined, N); p.tri(ar, b1, a1, undefined, undefined, undefined, N)
}

/** A flat strip from a to b, `w` wide, lying across the direction `side`. */
function strip(p: Part, a: V3, b: V3, w: number, side: V3) {
  const d = nrm(sub(b, a)), t = nrm(sub(side, mul(d, dot(side, d)))), n = nrm(crs(d, t))
  const N: V3[] = [n, n, n]
  const q = [sub(a, mul(t, w / 2)), sub(b, mul(t, w / 2)), add(b, mul(t, w / 2)), add(a, mul(t, w / 2))]
  p.tri(q[0], q[1], q[2], undefined, undefined, undefined, N); p.tri(q[0], q[2], q[3], undefined, undefined, undefined, N)
}

/** An axis-aligned box, bottom left open; `bevel` chamfers the top edges. */
function box(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, bottom = false) {
  const c: V3[] = [[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]]
  for (let i = 0; i < 4; i++) {
    const a = c[i], b = c[(i + 1) % 4]
    p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  }
  p.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
  if (bottom) p.quad([x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [x1, y0, z0])
}

function cylinder(p: Part, cx: number, cy: number, r: number, z0: number, z1: number, n = 12, top = true) {
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n
    const A: V3 = [cx + r * Math.cos(a), cy + r * Math.sin(a), 0], B: V3 = [cx + r * Math.cos(b), cy + r * Math.sin(b), 0]
    const na: V3 = [Math.cos(a), Math.sin(a), 0], nb: V3 = [Math.cos(b), Math.sin(b), 0]
    p.tri([A[0], A[1], z0], [B[0], B[1], z0], [B[0], B[1], z1], undefined, undefined, undefined, [na, nb, nb])
    p.tri([A[0], A[1], z0], [B[0], B[1], z1], [A[0], A[1], z1], undefined, undefined, undefined, [na, nb, na])
    if (top) p.tri([cx, cy, z1], [A[0], A[1], z1], [B[0], B[1], z1])
  }
}

// ---- The museum inside ------------------------------------------------------------------

type Kit = { lattice: Part; footing: Part; white: Part; glass: Part; deck: Part }

/** Decks, blocks and towers of the museum (estimated from photos; see header). */
function interior(k: Kit, detail: boolean) {
  const g = (x: number, y: number) => Math.max(0, ground(x, y) - 1.7) // feet run into the ground, as the footing
  // A deck: a white slab with its fascia, and a grey walking surface on top.
  const slab = (x0: number, y0: number, x1: number, y1: number, z: number, t = 1.4) => {
    box(k.white, x0, y0, x1, y1, z - t, z, true)
    // The walking surface is a solid pad standing 0.15 m on the slab, not a
    // skin a few cm over it (which flickered against the slab's top).
    box(k.deck, x0 + 0.4, y0 + 0.4, x1 - 0.4, y1 - 0.4, z, z + 0.15)
  }
  const column = (x: number, y: number, z1: number, w = 0.9) => box(k.white, x - w / 2, y - w / 2, x + w / 2, y + w / 2, g(x, y), z1)

  // Long east-west deck at about 18 m, cantilevered out to the west.
  slab(-27, -7, 22, 6, 18)
  // North-south deck at about 24 m, the top of the cross.
  slab(-9, -24, 7, 15, 24)
  // Low deck at about 13 m to the south and east.
  slab(-4, -20, 20, -6, 13)
  // The tall glazed block on the north side (blue-green glass in a white frame).
  const gx0 = -1, gx1 = 15, gy0 = 7, gy1 = 21
  // The glass stops 0.2 m under the cap, clear of the corner columns' tops.
  box(k.glass, gx0 + 0.3, gy0 + 0.3, gx1 - 0.3, gy1 - 0.3, g(7, 14), 31.3)
  box(k.white, gx0, gy0, gx1, gy1, 31.5, 33)
  for (const [x, y] of [[gx0, gy0], [gx1, gy0], [gx1, gy1], [gx0, gy1]]) column(x + (x === gx0 ? 0.5 : -0.5), y + (y === gy0 ? 0.5 : -0.5), 31.5, 1.2)
  // The white block to the west with its round water tank.
  box(k.white, -16, 3, -4, 15, g(-10, 9), 28)
  if (detail) box(k.glass, -15.4, 2.95, -4.6, 3.0, 19, 27)
  cylinder(k.white, -10, 9, 3.6, 28, 33, detail ? 16 : 10)
  // The service and lift tower to the east.
  box(k.white, 16, -5, 21, 1, g(18, -2), 35)
  if (detail) box(k.glass, 16.5, -5.05, 20.5, -5.0, 6, 33)
  // Glazed galleries between the blocks at deck level.
  box(k.glass, -4, -5, 16, 4.5, 18, 22)
  box(k.white, -4.4, -5.4, 16.4, 4.9, 22, 22.6)
  // Columns under the decks.
  const cols: [number, number, number][] = [[-20, -5, 16.6], [-20, 4, 16.6], [-8, -5, 16.6], [-8, 4, 16.6], [-6, -22, 22.6], [5, -22, 22.6], [-6, -12, 22.6], [5, -12, 22.6], [8, -18, 11.6], [17, -18, 11.6], [8, -8, 11.6]]
  for (const [x, y, z] of cols) column(x, y, z, detail ? 0.9 : 1.1)
  if (detail) {
    // Railings along the deck edges and stairs between the decks.
    const rail = (a: [number, number], b: [number, number], z: number) => box(k.white, Math.min(a[0], b[0]) - 0.08, Math.min(a[1], b[1]) - 0.08, Math.max(a[0], b[0]) + 0.08, Math.max(a[1], b[1]) + 0.08, z + 1.0, z + 1.15)
    rail([-27, -7], [22, -7], 18); rail([-27, 6], [22, 6], 18); rail([-27, -7], [-27, 6], 18)
    rail([-9, -24], [7, -24], 24); rail([-9, -24], [-9, 15], 24); rail([7, -24], [7, 15], 24)
    rail([-4, -20], [20, -20], 13); rail([20, -20], [20, -6], 13)
    for (let i = 0; i < 8; i++) box(k.white, 22 - i * 0.9 - 0.9, -6.5, 22 - i * 0.9, -4.5, 13 + i * 0.6, 13 + i * 0.6 + 0.25)
  }
}

// ---- Build ---------------------------------------------------------------------------------

function build(detail: boolean): Array<{ part: Part; material: MaterialSpec }> {
  const k: Kit = { lattice: new Part(), footing: new Part(), white: new Part(), glass: new Part(), deck: new Part() }
  const geo = geodesic(detail ? 9 : 6)
  const Ro = R, Ri = R - 1.6
  const w = detail ? 0.36 : 0.75, d = detail ? 0.36 : 0.65
  for (const [i, j] of geo.edges) {
    const seg = clip(onSphere(geo.verts[i], Ro), onSphere(geo.verts[j], Ro))
    if (seg) angle(k.lattice, seg[0], seg[1], w, d)
  }
  if (detail) {
    // Inner hexagon net: a node under the centre of every outer triangle,
    // joined to the nodes under its three neighbours, and struts from each
    // inner node up to the triangle's three corners.
    const centre = (f: [number, number, number]) => nrm(add(add(geo.verts[f[0]], geo.verts[f[1]]), geo.verts[f[2]]))
    const byEdge = new Map<string, number[]>()
    geo.faces.forEach((f, fi) => {
      for (const [p, q] of [[f[0], f[1]], [f[1], f[2]], [f[2], f[0]]]) {
        const key = p < q ? `${p},${q}` : `${q},${p}`
        const l = byEdge.get(key); if (l) l.push(fi); else byEdge.set(key, [fi])
      }
    })
    for (const fs of byEdge.values()) {
      if (fs.length !== 2) continue
      const seg = clip(onSphere(centre(geo.faces[fs[0]]), Ri), onSphere(centre(geo.faces[fs[1]]), Ri))
      if (seg) angle(k.lattice, seg[0], seg[1], 0.34, 0.3)
    }
    for (const f of geo.faces) {
      const c = onSphere(centre(f), Ri)
      for (const v of f) {
        const seg = clip(c, onSphere(geo.verts[v], Ro))
        if (seg) strip(k.lattice, seg[0], seg[1], 0.2, nrm([c[0], c[1], c[2] - CZ]))
      }
    }
  }

  // Footing ring where the sphere meets the ground: a low concrete curb
  // following the terrain, 1.2 m wide and 0.8 m over it, its foot run 1.7 m
  // into the ground so it meets the map's smoothed terrain everywhere.
  const n = detail ? 72 : 36
  const rAt = (gz: number) => Math.sqrt(Math.max(0, R * R - (gz - CZ) ** 2))
  for (let i = 0; i < n; i++) {
    const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n
    const pts = [a0, a1].map((a) => {
      let r = rAt(0)
      for (let it = 0; it < 4; it++) r = rAt(ground(r * Math.cos(a), r * Math.sin(a)))
      const ro = r + 0.6, ri = r - 0.6
      const go = ground(ro * Math.cos(a), ro * Math.sin(a)), gi = ground(ri * Math.cos(a), ri * Math.sin(a))
      const top = Math.max(go, gi) + 0.8
      return { o0: [ro * Math.cos(a), ro * Math.sin(a), Math.max(0, go - 1.7)] as V3, o1: [ro * Math.cos(a), ro * Math.sin(a), top] as V3, i0: [ri * Math.cos(a), ri * Math.sin(a), Math.max(0, gi - 1.7)] as V3, i1: [ri * Math.cos(a), ri * Math.sin(a), top] as V3, a }
    })
    const [A, B] = pts
    const no: V3 = [Math.cos((a0 + a1) / 2), Math.sin((a0 + a1) / 2), 0]
    face(k.footing, A.o0, B.o0, B.o1, A.o1, no)
    face(k.footing, A.i0, A.i1, B.i1, B.i0, mul(no, -1))
    face(k.footing, A.o1, B.o1, B.i1, A.i1, [0, 0, 1])
  }

  interior(k, detail)

  // Floodlit lattice: brightest low down and on the sides, the top barely.
  const lit = (p: V3, nn: V3) => (nn[2] > 0.85 ? 0.3 : 0.85 - 0.4 * Math.max(0, (p[2] - 10) / 60))
  return [
    { part: k.lattice, material: { ...finish('biosphere-steel', 0xb9c0c6), doubleSided: true, floodlight: lit } },
    { part: k.footing, material: finish('biosphere-concrete', 0xc4beb3) },
    { part: k.white, material: finish('biosphere-interior-steel', 0xa9b0b5) },
    { part: k.glass, material: windowVariant(2, 0x7f95a1) },
    { part: k.deck, material: { ...PALETTE.roof, color: 0x9ea6ab } },
  ]
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Biosphère', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
    bearing: 0, elevation: 0, height: 62,
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(false), 5000, 250_000)
  await write(`${ID}.detail.glb`, build(true), 40_000, 1536 * 1024)
}
