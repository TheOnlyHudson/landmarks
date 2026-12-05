/**
 * Atlantis The Palm (opened 24 September 2008, Kerzner International), at
 * the apex of the Palm Jumeirah crescent, Dubai — original procedural
 * geometry, CC0-1.0.
 * bun generators/dubai-atlantis-the-palm.ts [out.glb]
 *
 * Authored in the map frame of mesh.ts (x, y, z up, metres), turned by the
 * placement's bearing. Anchor: area centroid of the OSM outline way/89790675,
 * 25.1304576 N, 55.1170827 E. Bearing 310°: model +x runs along the hotel to
 * its north-east end (40°), +y to the open sea (310°), -y to the lagoon and
 * the Palm's trunk (130°), the main front. The plan is mirror-symmetric
 * about x = -5 (the outline's centre line; the arch's axis).
 *
 * Identity, in order: the Royal Towers' huge keyhole arch (pointed top,
 * horseshoe swell, cusps over vertical jambs) bridged at the top by the
 * Royal Bridge Suite, framing the sea from the trunk; the two slim towers
 * either side with crenellated tops, lanterns and green ogee caps; the
 * coral-pink colour; the two long high wings of window bays; the turret at
 * each end of the wings where the building forks into two lower splayed
 * arms (one toward the lagoon, one toward the sea), each ending in small
 * domed corner turrets; the green dome on the bridge and the lobby rotunda's
 * green dome in the foot of the arch.
 *
 * Sources:
 *  - OSM (ODbL): main outline way/89790675 (building=hotel, height 90.2,
 *    building:height 93, 22 levels, wikidata Q756690), fetched with the OSM
 *    API map call 2026-12. It is a 28 m deep bar of 165 m with a fork at
 *    each end: one arm splays toward the lagoon, one toward the sea. The
 *    model follows it, made symmetric (the two sea-side arms differ in OSM:
 *    the north-east one runs straight out to y 68, the south-west one hooks
 *    back toward the centre; the model uses the straight form for both,
 *    which the rear aerial below supports). Left to the map: the one-storey
 *    annex way/94404706 behind the arch, the low hotel block way/93657715
 *    south-west of it and the Atlantis Mall way/94414196 north-east of it
 *    (way/94827855, "Atlantis Hotel", is a service road, not a building).
 *  - Wikipedia "Atlantis, The Palm" (read 2026-12): 93.0 m, 22 floors,
 *    1,544 rooms, opened 2008-09-24 (Emporis/SkyscraperPage cited there).
 *    Wikidata Q756690.
 *  - Photos (Wikimedia Commons), with the side each was taken from:
 *    * Atlantis_and_The_Pointe_at_Palm_Jumeirah.jpg, Aidan-dubai2024,
 *      CC BY-SA 4.0, from The Pointe (south-east, ~127°): the front, every
 *      height and width below was scaled from it.
 *      https://commons.wikimedia.org/wiki/File:Atlantis_and_The_Pointe_at_Palm_Jumeirah.jpg
 *    * Atlantis_Hotel_@_On_the_Palm_Jumeirah_Monorail_@_Dubai_-_15689952998.jpg,
 *      Guilhem Vellut, CC BY 2.0, telephoto from the monorail (south-east):
 *      the front, the arch's shape, colours.
 *      https://commons.wikimedia.org/wiki/File:Atlantis_Hotel_@_On_the_Palm_Jumeirah_Monorail_@_Dubai_-_15689952998.jpg
 *    * Atlantis_auf_Palm_Jumeirah_-_(Arabic)_-_panoramio.jpg, Edgar El,
 *      CC BY 3.0, aerial from the sea (north-west): the back, the sea-side
 *      arms, the fork turrets.
 *      https://commons.wikimedia.org/wiki/File:Atlantis_auf_Palm_Jumeirah_-_%D8%A3%D8%AA%D9%84%D8%A7%D9%86%D8%AA%D9%8A%D8%B3_%D9%81%D9%8A_%D9%86%D8%AE%D9%84%D8%A9_%D8%AC%D9%85%D9%8A%D8%B1%D8%A7_-_panoramio.jpg
 *    * Atlantis_The_Palm_on_8_May_2008_Pict_1.jpg and _Pict_2.jpg, Imre
 *      Solt, CC BY-SA 3.0, aerials from the south (high): plan, the
 *      lagoon-side arms, the pink roofs.
 *      https://commons.wikimedia.org/wiki/File:Atlantis_The_Palm_on_8_May_2008_Pict_1.jpg
 *      https://commons.wikimedia.org/wiki/File:Atlantis_The_Palm_on_8_May_2008_Pict_2.jpg
 *    * Vereinigte_Arabische_Emirate_-_Atlantis_on_Palm_Jumeirah_-_(Arabic)_-_panoramio.jpg,
 *      giggel, CC BY 3.0: far aerial from the trunk (south-east).
 *      https://commons.wikimedia.org/wiki/File:Vereinigte_Arabische_Emirate_-_Atlantis_on_Palm_Jumeirah_-_%D8%A3%D8%AA%D9%84%D8%A7%D9%86%D8%AA%D9%8A%D8%B3_%D9%81%D9%8A_%D9%86%D8%AE%D9%84%D8%A9_%D8%AC%D9%85%D9%8A%D8%B1%D8%A7_-_panoramio.jpg
 *    * The_Atlantis_(5519695758).jpg, Aleem Yousaf, CC BY-SA 2.0, at night
 *      from the trunk road: lit tower tops and window columns.
 *      https://commons.wikimedia.org/wiki/File:The_Atlantis_(5519695758).jpg
 *  - Terrain: Mapterhorn has no z15 tiles here; `terrain.ts check` fell back
 *    to z12 and passed. That coarse DEM shows ~10 m of relief across the plan
 *    (sea and land mixed in its cells); the site is flat reclaimed land, so
 *    elevation is 0 and the base is left flat.
 *  No Google, Apple, Bing or Mapbox imagery, Street View or 3D tiles were
 *  used. No look-only references.
 *
 * Numbers:
 *  - Published: 93 m, taken as the towers' finial tips (OSM building:height
 *    93); 22 floors.
 *  - From OSM: plan of the bar (28 m deep, 165 m), the forks and arms
 *    (arm widths 24-25 m, splayed ~30° from the bar's normal).
 *  - Estimated from the Pointe photo, scaled to the 93 m tips (0.27 m/px):
 *    tower crenellated tops 77.4, lanterns to 85.2; bridge parapet 69.7,
 *    its glazed top storey 61.8-66.6; arch apex 51.7, widest 33 m at
 *    31.9 m, cusps 26.2 m apart at 18.7 m, jambs 31 m apart; towers 12.8 m
 *    wide, inner faces 39 m apart, with spiked corner turrets; tall pointed
 *    ogee caps with thin spires from 81.8 to the 93 m tips; high wings 61.5,
 *    stepping down to 54.5 for their outer 22 m with turrets (spires to
 *    73) at the step; fork turrets 66.5 with caps to 80; arms 41 with
 *    corner turrets to 56; the bridge cupola is small (9 m across, finial
 *    to 79); the lobby rotunda is a low pavilion 25 m across, teal roof to
 *    10.4, spire to 14.2 (about a quarter of the arch's height).
 *  - Estimated: window bays (4.7 m, three-storey groups), base arcade, the
 *    junction block's 47 m height, tower depth above the wings.
 *  - Colours from the daylight photos, pulled to the palette's lightness:
 *    coral walls and roofs #e2a995 (the aerials show pink roofs), sand trim
 *    #f5d9c9, teal caps #5f9a8c; the wings' balcony cells are a dark warm
 *    shadow #6e4f4f in three-storey groups with arched top storeys; the
 *    towers' window columns, bridge band and lobby are `window` #5e4b52.
 *
 * Night (Aleem Yousaf's night photo): the lantern stages under the caps are
 * `neon-atlantis-gold` and glow gold; the towers' window columns, the bridge
 * band and the lobby glow as `window`; the towers, arch block and caps are
 * strongly floodlit; the wings' balcony cells are not windows but a dim
 * floodlit finish, so the wings stay darker than the towers.
 *
 * Doubts:
 *  - The plan is made symmetric; OSM's two sea-side arms differ, and the
 *    model's south-west sea arm reaches over ~7% of the low hotel block
 *    way/93657715 where OSM hooks its arm back.
 *  - Arm and junction heights rest on the front photo and two aerials; the
 *    junction's roof and the arms' far ends are seen only obliquely.
 *  - The fork turret carries one lantern; the rear aerial shows two small
 *    domed lanterns side by side there. The towers' shell emblem, the small
 *    domed pavilions at the towers' feet and the porte-cochère are left out.
 *  - Facades are simplified to bays of three-storey panels; the real wings
 *    are a finer grid of balconies with arched top-floor windows.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type P2 = [number, number]
const BEARING = 310

// ---------- frame ----------
// Model frame: +x along the hotel to its north-east end (bearing 40°), +y to
// the sea (north-west, 310°), -y to the lagoon and the Palm's trunk (130°),
// the main front. The plan is mirror-symmetric about x = AX.
const AX = -5
const F = -18.7, B = 9.3 // the bar's front (lagoon) and back (sea) faces, from OSM
const YC = (F + B) / 2

// ---------- heights (m) ----------
const H_WING = 61.5 // the two high wings either side of the towers
const H_BRIDGE = 69.7 // top of the arch block's parapet
const H_TOWER = 77.4 // the twin towers' crenellated tops
const TIP = 93 // the towers' finials (published height)
const H_FORK = 66.5 // the turrets where the arms meet the wings
const H_ARM = 41 // the four splayed arms
const H_JUNCTION = 47
const H_WING_OUT = 54.5 // the wings' outer stage

// ---------- materials, mirrored emission ----------
type Mat = 'wall' | 'trim' | 'win' | 'balc' | 'cap' | 'gold' | 'roof'
const parts: Record<Mat, Part> = { wall: new Part(), trim: new Part(), win: new Part(), balc: new Part(), cap: new Part(), gold: new Part(), roof: new Part() }
let MIRROR = 1
const T = (p: V3): V3 => [AX + MIRROR * p[0], p[1], p[2]]
function tri(m: Mat, a: V3, b: V3, c: V3) {
  if (MIRROR > 0) parts[m].tri(T(a), T(b), T(c))
  else parts[m].tri(T(a), T(c), T(b))
}
const quad = (m: Mat, a: V3, b: V3, c: V3, d: V3) => { tri(m, a, b, c); tri(m, a, c, d) }
/** A quad turned to face `n` (local frame). */
function quadFacing(m: Mat, a: V3, b: V3, c: V3, d: V3, n: V3) {
  const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [d[0] - a[0], d[1] - a[1], d[2] - a[2]]
  const g = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
  if (g[0] * n[0] + g[1] * n[1] + g[2] * n[2] >= 0) quad(m, a, b, c, d)
  else quad(m, a, d, c, b)
}
function halves(f: () => void) { for (const s of [1, -1]) { MIRROR = s; f() } MIRROR = 1 }

// ---------- plan helpers ----------
/** A rectangle with chamfered corners, CCW from above, turned by `rot` radians. */
function rect(cx: number, cy: number, hx: number, hy: number, c = 0.5, rot = 0): P2[] {
  const loc: P2[] = c > 0
    ? [[hx - c, -hy], [hx, -hy + c], [hx, hy - c], [hx - c, hy], [-hx + c, hy], [-hx, hy - c], [-hx, -hy + c], [-hx + c, -hy]]
    : [[hx, -hy], [hx, hy], [-hx, hy], [-hx, -hy]]
  const co = Math.cos(rot), si = Math.sin(rot)
  return loc.map(([x, y]) => [cx + x * co - y * si, cy + x * si + y * co])
}
/** A box from S along unit d, length L, width W (CCW ring). */
function armRing(S: P2, d: P2, L: number, W: number, c = 0.5): P2[] {
  return rect(S[0] + (d[0] * L) / 2, S[1] + (d[1] * L) / 2, L / 2, W / 2, c, Math.atan2(d[1], d[0]))
}
/** Walls of a CCW ring between z0 and z1, with a top cap. */
function prism(m: Mat, ring: P2[], z0: number, z1: number, top: Mat | null = 'roof') {
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    quad(m, [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  }
  if (top) for (let i = 1; i < ring.length - 1; i++) tri(top, [ring[0][0], ring[0][1], z1], [ring[i][0], ring[i][1], z1], [ring[i + 1][0], ring[i + 1][1], z1])
}
const ngon = (cx: number, cy: number, r: number, n: number, a0 = 0): P2[] =>
  Array.from({ length: n }, (_, i) => [cx + r * Math.cos(a0 + (2 * Math.PI * i) / n), cy + r * Math.sin(a0 + (2 * Math.PI * i) / n)] as P2)
/** A solid of revolution (n sides) through (r, z) profile points, closed to a point at the top. */
function lathe(m: Mat, cx: number, cy: number, prof: [number, number][], n: number, a0 = Math.PI / n) {
  for (let k = 0; k < prof.length - 1; k++) {
    const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
    for (let i = 0; i < n; i++) {
      const t0 = a0 + (2 * Math.PI * i) / n, t1 = a0 + (2 * Math.PI * (i + 1)) / n
      const p = (r: number, t: number, z: number): V3 => [cx + r * Math.cos(t), cy + r * Math.sin(t), z]
      if (r1 < 1e-6) tri(m, p(r0, t0, z0), p(r0, t1, z0), p(0, 0, z1))
      else quad(m, p(r0, t0, z0), p(r0, t1, z0), p(r1, t1, z1), p(r1, t0, z1))
    }
  }
}

// ---------- facade helpers ----------
const OFF = 0.05 // window panels stand this far off their wall
type Face = { a: P2; t: P2; n: P2; len: number }
function face(A: P2, B: P2): Face {
  const dx = B[0] - A[0], dy = B[1] - A[1], len = Math.hypot(dx, dy)
  const t: P2 = [dx / len, dy / len]
  return { a: A, t, n: [t[1], -t[0]], len }
}
const at = (f: Face, s: number, z: number, out = OFF): V3 => [f.a[0] + f.t[0] * s + f.n[0] * out, f.a[1] + f.t[1] * s + f.n[1] * out, z]
/** A flat panel on a face, from s0 to s1 along it and z0 to z1. */
function panel(m: Mat, f: Face, s0: number, s1: number, z0: number, z1: number, out = OFF) {
  quad(m, at(f, s0, z0, out), at(f, s1, z0, out), at(f, s1, z1, out), at(f, s0, z1, out))
}
/** A round-headed panel: jambs from z0 to zs, a semicircle above. */
function archPanel(m: Mat, f: Face, sc: number, w: number, z0: number, zs: number, out = OFF, seg = 8) {
  const r = w / 2
  panel(m, f, sc - r, sc + r, z0, zs, out)
  for (let i = 0; i < seg; i++) {
    const a0 = (Math.PI * i) / seg, a1 = (Math.PI * (i + 1)) / seg
    tri(m, at(f, sc, zs, out), at(f, sc + r * Math.cos(a0), zs + r * Math.sin(a0), out), at(f, sc + r * Math.cos(a1), zs + r * Math.sin(a1), out))
  }
}
/** Window bays across a face: one panel per bay per storey group. */
function bays(f: Face, bay: number, frac: number, groups: [number, number][], margin = 1.2, arched = false) {
  const usable = f.len - 2 * margin
  if (usable < 3) return
  const n = Math.max(1, Math.round(usable / bay)), w = usable / n, pw = w * frac
  for (let k = 0; k < n; k++) {
    const c = margin + w * (k + 0.5)
    groups.forEach(([z0, z1], g) => {
      if (arched && g === groups.length - 1) archPanel('balc', f, c, pw, z0, z1 - pw / 2, OFF, 4)
      else panel('balc', f, c - pw / 2, c + pw / 2, z0, z1)
    })
  }
}
/** Round-headed openings of the base arcade, one per bay. */
function arcade(f: Face, bay: number, z0: number, zs: number, frac = 0.62, margin = 1.2) {
  const usable = f.len - 2 * margin
  const n = Math.max(1, Math.round(usable / bay)), w = usable / n
  for (let k = 0; k < n; k++) archPanel('balc', f, margin + w * (k + 0.5), w * frac, z0, zs, OFF, 4)
}
/** Merlons along a face's top edge (the crenellated parapets). */
function merlons(m: Mat, f: Face, z: number, h: number, w: number, step: number, depth = 0.8, inset = 0.4) {
  const n = Math.max(1, Math.floor((f.len - 2 * inset) / step))
  const pad = (f.len - (n - 1) * step) / 2
  for (let k = 0; k < n; k++) {
    const c = pad + k * step
    const ring: V3[] = [at(f, c - w / 2, z, -inset - depth), at(f, c + w / 2, z, -inset - depth), at(f, c + w / 2, z, -inset), at(f, c - w / 2, z, -inset)]
    // ring is CW or CCW depending on the face; build it as a little prism facing out
    const p2: P2[] = ring.map((p) => [p[0], p[1]])
    const area = p2.reduce((s, p, i) => s + p[0] * p2[(i + 1) % 4][1] - p2[(i + 1) % 4][0] * p[1], 0)
    prism(m, area > 0 ? p2 : p2.reverse(), z, z + h, m)
  }
}
/** Group storeys three at a time: bands from z0, each `g` tall with a `sp` spandrel. */
function groups(z0: number, z1: number, g = 9.3, sp = 1.3): [number, number][] {
  const out: [number, number][] = []
  for (let z = z0; z + g <= z1 + 0.01; z += g + sp) out.push([z, z + g])
  return out
}

// ---------- caps: the green ogee domes ----------
/** An ogee (bell-and-point) cap over a base of radius r from z0 to the tip zt, n sides. */
function ogee(cx: number, cy: number, r: number, z0: number, zt: number, n = 8) {
  const h = zt - z0
  lathe('cap', cx, cy, [[r, z0], [r * 1.1, z0 + h * 0.12], [r * 0.86, z0 + h * 0.34], [r * 0.45, z0 + h * 0.6], [r * 0.12, z0 + h * 0.86], [0, zt]], n)
}
/** A thin four-sided spire (the finials). */
function spire(cx: number, cy: number, r: number, z0: number, zt: number) {
  lathe('cap', cx, cy, [[r, z0], [0, zt]], 4, 0)
}
/** A tall pointed cap with its finial: an ogee bell, a spire above. */
function crown(cx: number, cy: number, r: number, z0: number, tip: number, n = 8) {
  const h = tip - z0
  ogee(cx, cy, r, z0, z0 + h * 0.6, n)
  spire(cx, cy, Math.max(0.4, r * 0.16), z0 + h * 0.5, tip)
}
/** A lantern stage with arched openings on its four faces, then an ogee cap. */
function lantern(cx: number, cy: number, half: number, z0: number, z1: number, tip: number) {
  const ring = rect(cx, cy, half, half, 0.4)
  prism('gold', ring, z0, z1, 'roof')
  // the cornice under the cap
  prism('trim', rect(cx, cy, half + 0.5, half + 0.5, 0.4), z1 - 0.8, z1, 'roof')
  for (let i = 1; i < 8; i += 2) {
    const f = face(ring[i], ring[(i + 1) % 8])
    archPanel('win', f, f.len / 2, Math.min(2.6, half * 0.7), z0 + 1.2, z1 - 3.0, OFF, 6)
  }
  crown(cx, cy, half * 0.74, z1, tip)
}

// =====================================================================
// The arch block: the Royal Towers' keyhole arch and the bridge over it
// =====================================================================
// Keyhole opening, half-widths (m) at heights, read from the Pointe photo:
// vertical jambs to the cusp, a horseshoe swelling to the springing, then
// a pointed arch to the apex.
const JAMB = 15.5, CUSP_Z = 18.7, CUSP_W = 13.1, SPRING_Z = 31.9, SPRING_W = 16.5, APEX = 51.7
const HALF_BLOCK = 19.5 // the towers' inner faces
/** The left half of the opening's outline, bottom to apex, as (u, z). */
function keyholeLeft(): P2[] {
  const pts: P2[] = [[-JAMB, 0], [-JAMB, CUSP_Z], [-CUSP_W, CUSP_Z]]
  // horseshoe: circle tangent to the vertical at the springing, through the cusp
  const dw = SPRING_W - CUSP_W, dz = SPRING_Z - CUSP_Z
  const R2 = (dw * dw + dz * dz) / (2 * dw), c2 = -SPRING_W + R2
  const a0 = Math.atan2(CUSP_Z - SPRING_Z, -CUSP_W - c2)
  for (let i = 1; i <= 4; i++) {
    const a = a0 + ((-Math.PI - a0) * i) / 4
    pts.push([c2 + R2 * Math.cos(a), SPRING_Z + R2 * Math.sin(a)])
  }
  // pointed: centre on the springing line at +c, radius SPRING_W + c
  const h = APEX - SPRING_Z
  const c = (h * h - SPRING_W * SPRING_W) / (2 * SPRING_W), R = SPRING_W + c
  const top = Math.atan2(h, -c)
  for (let i = 1; i <= 7; i++) {
    const a = Math.PI - ((Math.PI - top) * i) / 7
    pts.push([c + R * Math.cos(a), SPRING_Z + R * Math.sin(a)])
  }
  pts[pts.length - 1] = [0, APEX]
  return pts
}
const KEY_L = keyholeLeft()
const KEY: P2[] = [...KEY_L, ...KEY_L.slice(0, -1).reverse().map(([u, z]) => [-u, z] as P2)]

/** Ear-clipping triangulation of a simple CCW polygon. */
function earcut(poly: P2[]): [number, number, number][] {
  const idx = poly.map((_, i) => i), out: [number, number, number][] = []
  const cr = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  let guard = 0
  while (idx.length > 3 && guard++ < 20000) {
    let cut = false
    for (let i = 0; i < idx.length; i++) {
      const ia = idx[(i + idx.length - 1) % idx.length], ib = idx[i], ic = idx[(i + 1) % idx.length]
      const a = poly[ia], b = poly[ib], c = poly[ic]
      if (cr(a, b, c) <= 1e-9) continue
      let inside = false
      for (const j of idx) {
        if (j === ia || j === ib || j === ic) continue
        const p = poly[j]
        if (cr(a, b, p) > 1e-9 && cr(b, c, p) > 1e-9 && cr(c, a, p) > 1e-9) { inside = true; break }
      }
      if (inside) continue
      out.push([ia, ib, ic]); idx.splice(i, 1); cut = true; break
    }
    if (!cut) throw new Error('earcut failed')
  }
  out.push([idx[0], idx[1], idx[2]])
  return out
}

{
  MIRROR = 1
  // the front and back faces, with the keyhole cut out
  const poly: P2[] = [[-HALF_BLOCK, 0], ...KEY, [HALF_BLOCK, 0], [HALF_BLOCK, H_BRIDGE], [-HALF_BLOCK, H_BRIDGE]]
  const tris = earcut(poly)
  for (const [i, j, k] of tris) {
    const P = (q: P2, y: number): V3 => [q[0], y, q[1]]
    tri('wall', P(poly[i], F), P(poly[j], F), P(poly[k], F)) // front, seen from -y: (u, z) CCW
    tri('wall', P(poly[i], B), P(poly[k], B), P(poly[j], B)) // back
  }
  // the soffit through the depth of the block, facing into the opening
  for (let i = 0; i < KEY.length - 1; i++) {
    const p = KEY[i], q = KEY[i + 1]
    const n: V3 = [q[1] - p[1], 0, -(q[0] - p[0])]
    const e = i >= 2 && i < KEY.length - 3 ? 0.4 : 0 // runs through the archivolt
    quadFacing('wall', [p[0], F - e, p[1]], [q[0], F - e, q[1]], [q[0], B + e, q[1]], [p[0], B + e, p[1]], n)
  }
  // the top
  quad('roof', [-HALF_BLOCK, F, H_BRIDGE], [HALF_BLOCK, F, H_BRIDGE], [HALF_BLOCK, B, H_BRIDGE], [-HALF_BLOCK, B, H_BRIDGE])

  // the archivolt: a pale band round the arch, proud of both faces
  const arch = KEY.slice(2, KEY.length - 2) // cusp to cusp
  const W = 2.1, D = 0.4
  const outer: P2[] = arch.map((p, i) => {
    const a = arch[Math.max(0, i - 1)], b = arch[Math.min(arch.length - 1, i + 1)]
    let nx = -(b[1] - a[1]), nz = b[0] - a[0] // left of travel: away from the opening
    const l = Math.hypot(nx, nz); nx /= l; nz /= l
    let m = W
    if (i > 0 && i < arch.length - 1) {
      const t1 = [p[0] - a[0], p[1] - a[1]], t2 = [b[0] - p[0], b[1] - p[1]]
      const l1 = Math.hypot(t1[0], t1[1]), l2 = Math.hypot(t2[0], t2[1])
      const cosh = Math.sqrt(Math.max(0.05, (1 + (t1[0] * t2[0] + t1[1] * t2[1]) / (l1 * l2)) / 2))
      m = Math.min(W / cosh, 2.2 * W)
    }
    return [p[0] + nx * m, p[1] + nz * m]
  })
  for (const [y0, dir] of [[F, -1], [B, 1]] as [number, number][]) {
    const y1 = y0 + dir * D
    for (let i = 0; i < arch.length - 1; i++) {
      const p = arch[i], q = arch[i + 1], o = outer[i], r = outer[i + 1]
      const P = (s: P2, y: number): V3 => [s[0], y, s[1]]
      quadFacing('trim', P(p, y1), P(q, y1), P(r, y1), P(o, y1), [0, dir, 0])
      const away: V3 = [-(q[1] - p[1]), 0, q[0] - p[0]]
      quadFacing('trim', P(o, y0), P(r, y0), P(r, y1), P(o, y1), away)
    }
    // the bridge: the Royal Bridge Suite's glazed top storey, a balcony line under it
    const fy = y0 + dir * OFF
    quadFacing('win', [-17.5, fy, 61.8], [17.5, fy, 61.8], [17.5, fy, 66.6], [-17.5, fy, 66.6], [0, dir, 0])
    prism('trim', rect(0, y0 + dir * 0.4, HALF_BLOCK, 0.8, 0.2), 59.9, 61.2, 'trim')
    // pale spandrel panels either side of the apex
    for (const s of [-1, 1]) {
      const u0 = s * 4.5, u1 = s * 16.5
      quadFacing('trim', [Math.min(u0, u1), fy, 52.6], [Math.max(u0, u1), fy, 52.6], [Math.max(u0, u1), fy, 58.2], [Math.min(u0, u1), fy, 58.2], [0, dir, 0])
    }
    // crenellated parapet along the bridge top
    const f = dir < 0 ? face([-HALF_BLOCK, F], [HALF_BLOCK, F]) : face([HALF_BLOCK, B], [-HALF_BLOCK, B])
    merlons('trim', f, H_BRIDGE, 1.8, 2.2, 7.6)
  }
  // the small cupola on the bridge: drum, teal dome, finial
  const dc: P2 = [0, YC]
  prism('trim', ngon(dc[0], dc[1], 4.2, 8), H_BRIDGE, H_BRIDGE + 2.2, null)
  lathe('cap', dc[0], dc[1], [[4.5, H_BRIDGE + 2.2], [4.1, H_BRIDGE + 3.7], [2.6, H_BRIDGE + 5.1], [0, H_BRIDGE + 6.2]], 8)
  spire(dc[0], dc[1], 0.35, H_BRIDGE + 5.6, H_BRIDGE + 9.5)

  // the lobby rotunda in the foot of the arch: a low, wide pavilion with a
  // teal roof and a spire, about a quarter of the arch's height
  const lc: P2 = [0, YC - 2]
  const lr = ngon(lc[0], lc[1], 12.6, 12, Math.PI / 12)
  prism('trim', lr, 0, 6.4, null)
  lathe('cap', lc[0], lc[1], [[13.4, 6.4], [11.4, 7.7], [6.8, 9.1], [1.6, 10.1], [0, 10.4]], 12)
  spire(lc[0], lc[1], 0.45, 9.8, 14.2)
  for (let i = 0; i < 12; i += 2) {
    const f = face(lr[i], lr[(i + 1) % 12])
    panel('win', f, f.len / 2 - 1.4, f.len / 2 + 1.4, 1.2, 5.0)
  }
}

// =====================================================================
// One half (mirrored): tower, high wing, junction, fork turret, two arms
// =====================================================================
const GROUPS_ARM = groups(9.4, H_ARM - 3, 8.0, 1.6)
halves(() => {
  // ---- the twin tower ----
  const tc = 25.9, thx = 6.4
  const shaft = rect(tc, YC, thx, (B - F) / 2 + 1.0, 0.6)
  prism('wall', shaft, 0, H_BRIDGE, 'roof')
  const upper = rect(tc, YC, thx, 9, 0.6)
  prism('wall', upper, H_BRIDGE, H_TOWER - 1.6, null)
  prism('trim', rect(tc, YC, thx + 0.7, 9.7, 0.5), H_TOWER - 1.6, H_TOWER, 'roof')
  for (const f of [face(shaft[7], shaft[0]), face(shaft[3], shaft[4])].map((f) => f)) {
    // the long faces (front/back): a column of windows and the tall arched light
    const sc = f.len / 2
    for (const [z0, z1] of groups(4.2, 56)) panel('win', f, sc - 1.6, sc + 1.6, z0, z1)
    archPanel('win', f, sc, 4.4, 59.8, 66.2, OFF, 8)
  }
  // crenellations round the top
  const top = rect(tc, YC, thx + 0.7, 9.7, 0)
  for (let i = 0; i < 4; i++) merlons('trim', face(top[i], top[(i + 1) % 4]), H_TOWER, 2.0, 2.2, 7.4, 0.7, 0)
  // small corner turrets with spikes
  for (const [px, py] of top) {
    const cx = px - Math.sign(px - tc) * 1.0, cy = py - Math.sign(py - YC) * 1.0
    prism('trim', rect(cx, cy, 1.0, 1.0, 0), H_TOWER, H_TOWER + 2.8, null)
    spire(cx, cy, 1.0, H_TOWER + 2.8, H_TOWER + 7.2)
  }
  lantern(tc, YC, 4.6, H_TOWER, 81.8, TIP)

  // ---- the high wing, stepping down once outward, turrets at the step ----
  const w0 = tc + thx - 0.5, wm = 60, w1 = 82
  for (const [u0, u1, h] of [[w0, wm, H_WING], [wm, w1, H_WING_OUT]] as [number, number, number][]) {
    const wing: P2[] = [[u0, F], [u1, F], [u1, B], [u0, B]]
    prism('wall', wing, 0, h, 'roof')
    const wf = face(wing[0], wing[1]), wb = face(wing[2], wing[3])
    const gr = groups(9.4, h - 4.4, 8.0, 1.6)
    bays(wf, 4.7, 0.74, gr, 1.2, true)
    bays(wb, 4.7, 0.74, gr)
    arcade(wf, 4.7, 1.0, 6.4)
    prism('trim', [[u0, F - 0.7], [u1, F - 0.7], [u1, F], [u0, F]], h - 3.2, h - 2.2, 'trim')
    prism('trim', [[u0, B], [u1, B], [u1, B + 0.7], [u0, B + 0.7]], h - 3.2, h - 2.2, 'trim')
  }
  for (const ty of [F + 2.6, B - 2.6]) {
    prism('wall', rect(wm + 2.4, ty, 2.6, 2.6, 0), H_WING_OUT, H_WING + 2.6, 'roof')
    crown(wm + 2.4, ty, 2.3, H_WING + 2.6, H_WING + 11.5, 4)
  }

  // ---- the junction where the arms split, and its turret ----
  const j0 = w1 - 0.5, j1 = 110
  const junc: P2[] = [[j0, F], [j1, F + 2], [j1, B], [j0, B]]
  prism('wall', junc, 0, H_JUNCTION, 'roof')
  const fc = 90.5
  const fork = rect(fc, YC, 8, 8, 0.5)
  prism('wall', fork, 0, H_FORK - 1.4, null)
  prism('trim', rect(fc, YC, 8.6, 8.6, 0.4), H_FORK - 1.4, H_FORK, 'roof')
  const ftop = rect(fc, YC, 8.6, 8.6, 0)
  void ftop
  for (const f of [face(fork[7], fork[0]), face(fork[3], fork[4])]) {
    const sc = f.len / 2
    for (const [z0, z1] of groups(H_JUNCTION + 1.5, H_FORK - 3)) panel('balc', f, sc - 1.5, sc + 1.5, z0, z1)
  }
  for (const f of [face(fork[1], fork[2])]) {
    const sc = f.len / 2
    for (const [z0, z1] of groups(H_JUNCTION + 1.5, H_FORK - 3)) panel('balc', f, sc - 1.5, sc + 1.5, z0, z1)
  }
  lantern(fc, YC, 4.0, H_FORK, 70.8, 80)
  const jf = face(junc[0], junc[1]), jb = face(junc[2], junc[3])
  for (const f of [jf, jb]) bays(f, 4.7, 0.74, groups(9.4, H_JUNCTION - 3, 8.0, 1.6))

  // ---- the four splayed arms ----
  const arms: { S: P2; d: P2; L: number; W: number }[] = [
    { S: [98, -8], d: [0.5, -0.866], L: 44, W: 25 }, // toward the lagoon
    { S: [96, 2], d: [0.477, 0.879], L: 60, W: 24 }, // toward the sea
  ]
  for (const { S, d, L, W } of arms) {
    const ring = armRing(S, d, L, W, 0.6)
    prism('wall', ring, 0, H_ARM, 'roof')
    // long faces and the far end: window bays, base arcade
    // ring: 0..7 chamfered rect; edges 1-2 is the far end (+e1 side), 3-4 one long side, 7-0 the other, 5-6 the near end
    for (const [i, j] of [[1, 2], [3, 4], [7, 0]]) {
      const f = face(ring[i], ring[j])
      bays(f, 4.7, 0.74, GROUPS_ARM, 1.6, i === 1)
    }
    const e2: P2 = [-d[1], d[0]]
    const end: P2 = [S[0] + d[0] * L, S[1] + d[1] * L]
    // corner turrets at the far end, with small green caps
    for (const s of [-1, 1]) {
      const c: P2 = [end[0] - d[0] * 3.4 + e2[0] * s * (W / 2 - 3.4), end[1] - d[1] * 3.4 + e2[1] * s * (W / 2 - 3.4)]
      const tr = rect(c[0], c[1], 3.8, 3.8, 0.4, Math.atan2(d[1], d[0]))
      prism('wall', tr, H_ARM - 2, H_ARM + 5.2, 'roof')
      prism('trim', rect(c[0], c[1], 4.2, 4.2, 0.3, Math.atan2(d[1], d[0])), H_ARM + 4.4, H_ARM + 5.4, 'roof')
      crown(c[0], c[1], 2.9, H_ARM + 5.4, H_ARM + 15, 4)
    }
    // the parapet's cornice band round the arm
    prism('trim', armRing([S[0] - d[0] * 0.5, S[1] - d[1] * 0.5], d, L + 1.0, W + 1.0, 0.6), H_ARM - 2.6, H_ARM - 1.6, 'trim')
  }
})

// ---------- write ----------
// Roofs are the walls' coral (the aerials show pink roof terraces).
for (const k of ['pos', 'nrm', 'uv'] as const) for (const v of parts.roof[k]) parts.wall[k].push(v)
// Night: the towers and the arch block are floodlit, the wings and arms dimmer.
const centre = (p: V3) => Math.abs(p[0] - AX) < 33
const wallLight = (p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : centre(p) ? 0.8 : 0.28)
const trimLight = (p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : centre(p) ? 0.9 : 0.5)
const out = [
  { part: parts.wall, material: { ...finish('atlantis-coral', 0xe2a995), floodlight: wallLight } },
  { part: parts.trim, material: { ...finish('atlantis-sand', 0xf5d9c9), floodlight: trimLight } },
  { part: parts.balc, material: { ...finish('atlantis-balcony', 0x6e4f4f, 0.6), floodlight: () => 0.42 } },
  { part: parts.win, material: { ...PALETTE.window, color: 0x5e4b52 } },
  { part: parts.cap, material: { ...PALETTE.patina, color: 0x5f9a8c, floodlight: () => 1 } },
  { part: parts.gold, material: finish('neon-atlantis-gold', 0xefcc9c) },
]
const triangles = out.reduce((n, { part }) => n + part.triangles, 0)
if (triangles > 6500) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Atlantis The Palm', out, {
  license: 'CC0-1.0', bearing: BEARING, elevation: 0, height: TIP,
  frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const path = process.argv[2] ?? new URL('../models/dubai-atlantis-the-palm.glb', import.meta.url).pathname
await Bun.write(path, glb)
console.log(`${path}: ${triangles} triangles (${out.map((p) => `${p.material.name} ${p.part.triangles}`).join(', ')}), ${glb.length} bytes`)
