/**
 * El Castillo (Temple of Kukulcán), Chichén Itzá, Yucatán — procedural, CC0-1.0.
 *
 *   bun generators/chichen-itza-el-castillo.ts
 *
 * Writes models/chichen-itza-el-castillo.glb (low) and
 * models/chichen-itza-el-castillo.detail.glb.
 *
 * This file also exports the small geometry kit (`kit` below) that the other
 * Americas world-icon generators use (teotihuacan-pyramid-of-the-sun,
 * brasilia-*, quebec-chateau-frontenac, havana-capitolio, fallingwater), so
 * it should be merged first.
 *
 * Scope: the pyramid: nine sloped terraces, the four stairways with their
 * balustrades and the serpent heads at the foot of the north stair, and the
 * temple on top with its doorways. Not the plaza or the other ruins.
 *
 * Frame: origin at the centroid of OSM relation/3370923 (the pyramid
 * outline, -88.5686415 E 20.6829898 N), turned to bearing 24.1: the
 * terraces' sides (OSM relations 3371040, 3371070 ...) run 24.1° east of
 * north. Model +y is the north stair (the one with the serpent heads).
 *
 * Evidence
 *  - OSM (OSM API, 2026-11): relation/3370923 (outline incl. stairs, 70.8 m
 *    across, height 30) and ~180 building:part relations 3370924–3371108 (the
 *    terraces as 2.66 m steps 55.0, 49.9, 44.8, 39.7, 34.6, 29.4, 24.3, 19.2 m
 *    wide; stair ramps reaching 35.4 m from the centre; temple 27–30 m).
 *  - Published (Wikipedia "El Castillo, Chichen Itza"; INAH): base 55.3 m
 *    square, 24 m to the top platform plus 6 m temple (30 m), nine terraces,
 *    four stairways of 91 steps (364 + the platform = 365), serpent heads at
 *    the foot of the north stairway's balustrades.
 *  - Photos (Wikimedia Commons):
 *    1 "Chichen Itza, El Castillo (14180679857).jpg", Arian Zwegers, CC BY 2.0
 *      — square-on view of one stair: stair, balustrade and temple widths;
 *    2 "El Castillo, Chichen Itza (14363835661).jpg", Arian Zwegers, CC BY 2.0
 *      — corner view: terrace profile, the panels, serpent heads (north stair);
 *    3 "Chichen Itza 3.jpg", Daniel Schwen, CC BY-SA 4.0 — north-west corner,
 *      the triple north doorway of the temple;
 *    4 "Chichen-Itza-Castillo-Seen-From-East.JPG", Bjørn Christian
 *      Tørrissen, CC BY-SA 3.0 — the unrestored side, colours;
 *    5 "Templo el Castillo - Chichen Itza-Yucatan-Mexico0222.jpg", Diego
 *      Delso, CC BY-SA 3.0 — temple close-up: medial moulding, frieze panels,
 *      cornice, doorways; the terrace talud with its recessed panels.
 *  - Colours sampled from 1, 2 and 5: grey-white weathered limestone
 *    (#cfcbc2), darker grey panels and balustrades (#a9a59c), the stairs a
 *    shade darker than the terraces, the temple a warmer cream; pulled light.
 * Measured (OSM): base 55 m, terrace height 2.66 m (9 × 2.66 = 23.94), stair
 *   foot 35.4 m from the centre, bearing.
 * Estimated (photo 1, scaled to the 55 m base): top platform 17.2 m, temple
 *   12.7 m square and 5.8 m tall, stair 9.2 m between balustrades 1.5 m
 *   wide, stair foot 28.3 m from the centre (now 29.8, see Fixes) (the side stairs stay inside the
 *   terraces' silhouette in photo 1; OSM's outline reaches 35.4 m), doorway
 *   sizes; each terrace a talud leaning in 0.85 m over its lower half, then a
 *   vertical tablero band (photo 5) carrying a row of recessed panels.
 * Published: heights, step count (the detail model draws 91 steps a stair).
 * Simplified: the terrace panels are flush darker panels in the low model
 *   and 0.12 m recesses in the detail; the temple's serpent columns are
 *   square piers.
 * Terrain: Mapterhorn has only z12 here; it shows a 7 m slope across the
 *   site that the photos (a flat plaza) don't. See Fixes.
 * Look-only: none.
 * Doubts: OSM's temple outline (9.5 m) is smaller than the photos show (about
 *   13 m); the photos are followed. The east and south faces are restored
 *   less than the north and west; the model draws all four restored.
 *
 * Fixes (2026-12 sweep):
 *  - The map's ground: Mapterhorn is z12 only here (about 18 m a pixel, a
 *    global DEM) and draws the plaza rising about 6 m from the north foot
 *    to the south one (`terrain.ts grid -88.5686415 20.6829898 40 5
 *    --bearing 24.1 --zoom 12`); the real plaza is level (photos 1-4). The
 *    map puts y = 0 on the low north side, so the south stair's foot and the
 *    lower south terraces sank up to 5 m (232 of 915 m² of visible tops
 *    under the ground). Elevation stays 0. As at havana-capitolio, the
 *    pyramid stands LIFT = 5.3 m up on a plain limestone plinth that
 *    carries the base's, the stairs' and the serpent heads' outlines down to
 *    y = 0: on the map it is in the ground on the south side and shows as a
 *    plain base up to about 5 m on the north. Heights in this file are
 *    above the plaza (the plinth's top). If the map gets a finer DEM here,
 *    LIFT should go back to 0.
 *  - The stairs' foot moved from 28.3 to 29.8 m out: at 28.3 every
 *    terrace's lip stood up to 0.9 m out through the steps and the
 *    balustrades (the jagged balustrade sides, and risers flickering on the
 *    terrace faces). Now the steps stand at least 0.38 m clear of every lip.
 *  - The detail's tablero panels were recesses drawn behind an unbroken band
 *    face, so they never showed; the band now has an opening for each, and
 *    each recess a head. The low model's flush panels stood 0.03 m off the
 *    band and flickered; now 0.06 m. The temple frieze panels (detail),
 *    0.02 m off the wall, now 0.06 m.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'
import { lathe as latheSmoothRaw, triangulate } from './chi-aon-center'

// ===========================================================================
// kit: small geometry helpers shared by the Americas world-icon generators
// ===========================================================================

export type XY = [number, number]
export type Mat = { part: Part; material: Swatch & { floodlight?: (p: V3, n: V3) => number; opacity?: number; doubleSided?: boolean } }

/** A fan from a ring to its centroid (or `apex`), facing up or down. */
export function fan(p: Part, ring: V3[], up: boolean, apex?: V3) {
  const c: V3 = apex ?? [0, 1, 2].map((k) => ring.reduce((s, v) => s + v[k], 0) / ring.length) as V3
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    if (up) p.tri(c, a, b)
    else p.tri(c, b, a)
  }
}

/** A triangle wound to face direction n. */
export function triN(p: Part, a: V3, b: V3, c: V3, n: V3) {
  const u: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v: V3 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const g: V3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  if (g[0] * n[0] + g[1] * n[1] + g[2] * n[2] < 0) p.tri(a, c, b)
  else p.tri(a, b, c)
}
/** A planar quad wound to face direction n. */
export function quadN(p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) {
  triN(p, a, b, c, n)
  triN(p, a, c, d, n)
}

/** A regular n-gon ring at height z, counter-clockwise from above. */
export function ngon(cx: number, cy: number, r: number, z: number, n: number, a0 = 0): V3[] {
  return Array.from({ length: n }, (_, i) => {
    const a = a0 + (i / n) * Math.PI * 2
    return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] as V3
  })
}

/** A rectangle ring (half sizes hx, hy) with corners chamfered by c, CCW. */
export function crect(cx: number, cy: number, hx: number, hy: number, z: number, c = 0): V3[] {
  if (c <= 0) return [[cx - hx, cy - hy, z], [cx + hx, cy - hy, z], [cx + hx, cy + hy, z], [cx - hx, cy + hy, z]]
  return [
    [cx - hx + c, cy - hy, z], [cx + hx - c, cy - hy, z], [cx + hx, cy - hy + c, z], [cx + hx, cy + hy - c, z],
    [cx + hx - c, cy + hy, z], [cx - hx + c, cy + hy, z], [cx - hx, cy + hy - c, z], [cx - hx, cy - hy + c, z],
  ]
}

/** Lofted walls between rings plus optional top/bottom caps (convex rings). */
export function prism(p: Part, rings: V3[][], top = true, bottom = false) {
  p.loft(rings)
  if (top) fan(p, rings[rings.length - 1], true)
  if (bottom) fan(p, rings[0], false)
}

/** An axis-aligned box. */
export function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false) {
  prism(p, [crect((x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2, z0), crect((x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2, z1)], true, bottom)
}

/** A box along unit axis u centred at c: half length hu along u, hv across. */
export function obox(p: Part, c: XY, u: XY, hu: number, hv: number, z0: number, z1: number, bottom = false) {
  const v: XY = [-u[1], u[0]]
  const r = (z: number): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [c[0] + u[0] * hu * a + v[0] * hv * b, c[1] + u[1] * hu * a + v[1] * hv * b, z] as V3)
  prism(p, [r(z0), r(z1)], true, bottom)
}

/** A flat-shaded lathe: profile [[r, z], ...] from the bottom, n sides. */
export function latheFlat(p: Part, cx: number, cy: number, prof: XY[], n: number, a0 = 0, capTop = true) {
  const rings = prof.map(([r, z]) => ngon(cx, cy, Math.max(r, 1e-4), z, n, a0))
  for (let i = 0; i < rings.length - 1; i++) {
    if (prof[i][0] < 1e-3 && prof[i + 1][0] < 1e-3) continue
    if (prof[i + 1][0] < 1e-3) { fan(p, rings[i], true, [cx, cy, prof[i + 1][1]]); continue }
    if (prof[i][0] < 1e-3) { fan(p, rings[i + 1], false, [cx, cy, prof[i][1]]); continue }
    p.loft([rings[i], rings[i + 1]])
  }
  const last = prof[prof.length - 1]
  if (capTop && last[0] > 1e-3) fan(p, rings[rings.length - 1], true)
}

/** A smooth-shaded lathe (domes, drums, bowls). Profile from the bottom. */
export function latheSmooth(p: Part, cx: number, cy: number, prof: XY[], n: number, a0 = 0) {
  latheSmoothRaw(p, cx, cy, prof, n, a0)
}

/** A frame along a horizontal axis: (a along u, b across, z) → map frame. */
export function frame(c: XY, u: XY) {
  const v: XY = [-u[1], u[0]]
  return (a: number, b: number, z: number): V3 => [c[0] + u[0] * a + v[0] * b, c[1] + u[1] * a + v[1] * b, z]
}

/** Extrude a simple polygon (CCW, any shape) between z0 and z1 with caps. */
export function extrude(p: Part, ring: XY[], z0: number, z1: number, top = true, bottom = false) {
  for (let i = 0; i < ring.length; i++) {
    const j = (i + 1) % ring.length
    p.quad([ring[i][0], ring[i][1], z0], [ring[j][0], ring[j][1], z0], [ring[j][0], ring[j][1], z1], [ring[i][0], ring[i][1], z1])
  }
  const t = triangulate(ring)
  if (top) for (const [a, b, c] of t) p.tri([ring[a][0], ring[a][1], z1], [ring[b][0], ring[b][1], z1], [ring[c][0], ring[c][1], z1])
  if (bottom) for (const [a, b, c] of t) p.tri([ring[a][0], ring[a][1], z0], [ring[c][0], ring[c][1], z0], [ring[b][0], ring[b][1], z0])
}

/** Quads between two same-length rings at one height (an annulus), facing up. */
export function annulus(p: Part, outer: V3[], inner: V3[]) {
  for (let i = 0; i < outer.length; i++) {
    const j = (i + 1) % outer.length
    p.quad(outer[i], outer[j], inner[j], inner[i])
  }
}

/** A flush panel on a vertical wall: centre (x,y), outward normal n, width w, z0..z1, standing off by `off`. */
export function wallPanel(p: Part, x: number, y: number, n: XY, w: number, z0: number, z1: number, off = 0.04) {
  const t: XY = [-n[1], n[0]]
  const P = (s: number, z: number): V3 => [x + n[0] * off + t[0] * s, y + n[1] * off + t[1] * s, z]
  quadN(p, P(-w / 2, z0), P(w / 2, z0), P(w / 2, z1), P(-w / 2, z1), [n[0], n[1], 0])
}

/** A round-headed panel (semicircular head) flush on a wall. */
export function archPanel(p: Part, x: number, y: number, n: XY, w: number, z0: number, zSpring: number, off = 0.04, seg = 8) {
  const t: XY = [-n[1], n[0]]
  const P = (s: number, z: number): V3 => [x + n[0] * off + t[0] * s, y + n[1] * off + t[1] * s, z]
  const N: V3 = [n[0], n[1], 0]
  quadN(p, P(-w / 2, z0), P(w / 2, z0), P(w / 2, zSpring), P(-w / 2, zSpring), N)
  const c = P(0, zSpring)
  for (let k = 0; k < seg; k++) {
    const a0 = (k / seg) * Math.PI, a1 = ((k + 1) / seg) * Math.PI
    triN(p, c, P((Math.cos(a0) * w) / 2, zSpring + (Math.sin(a0) * w) / 2), P((Math.cos(a1) * w) / 2, zSpring + (Math.sin(a1) * w) / 2), N)
  }
}

export const tris = (m: Mat[]) => m.reduce((n, x) => n + x.part.triangles, 0)

/** Write models/<id>.glb and, if given, models/<id>.detail.glb, enforcing budgets. */
export async function saveLods(id: string, name: string, low: Mat[], detail: Mat[] | null, extras: Record<string, unknown>, maxLow = 5000) {
  const out: Record<string, unknown> = {}
  for (const [lod, mats, maxT, maxB] of [['low', low, maxLow, 250 * 1024], ['detail', detail, 40000, 1.5 * 1024 * 1024]] as [string, Mat[] | null, number, number][]) {
    if (!mats) continue
    const used = mats.filter((m) => m.part.triangles > 0)
    if (used.length > 6) throw new Error(`${id} ${lod}: ${used.length} materials`)
    const t = tris(used)
    const glb = writeGlb(lod === 'low' ? name : `${name} (detail)`, used as any, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras })
    const ok = t <= maxT && glb.length <= maxB
    const file = new URL(`../models/${id}${lod === 'low' ? '' : '.detail'}.glb`, import.meta.url).pathname
    if (!ok && !process.env.DRAFT) throw new Error(`${id} ${lod}: budget exceeded: ${t} triangles, ${glb.length} bytes`)
    await Bun.write(file, glb)
    console.log(`${file}: ${t} triangles, ${glb.length} bytes${ok ? '' : ' (OVER BUDGET)'}`, Object.fromEntries(used.map((m) => [m.material.name, m.part.triangles])))
    out[lod] = { t, bytes: glb.length }
  }
  return out
}

// ===========================================================================
// El Castillo
// ===========================================================================

const H = 2.66 // terrace height (OSM parts step by 2.66 m; 9 × 2.66 = 23.94)
const N_T = 9
const B0 = 27.65 // half base (published 55.3 m)
const B9 = 9.15 // half width of the ninth terrace's foot (photo 1: 18.3 m)
const LEAN = 0.85 // how far the talud leans in over its height
const TAL = 0.5 // share of a terrace's height that is sloped talud; the rest is the vertical tablero band
const LIP = 0.15 // the tablero band stands this far out over the talud's top
const D = (B0 - B9) / (N_T - 1) // inset from one terrace foot to the next (2.31 m)
const ZT = N_T * H // 23.94, top platform
const TOPH = B9 - LEAN + LIP + 0.12 // half top platform (8.6)
const FOOT = 29.8 // stair foot, from the centre (photo 1: the side stairs stay inside the terraces' silhouette; OSM's outline reaches 35.4). 29.8, not 28.3, so the stair runs clear in front of every terrace's lip (see Fixes)
const SW = 4.6 // half stair width between balustrades (photo 1: 9.2 m)
const BW = 1.5 // balustrade width
const TH = 6.35 // temple half width (photo 1: 12.7 m)
/** How far the pyramid stands above y = 0 on its plinth (see Fixes: the map's ground). */
const LIFT = 5.3

/** Night: the pyramid is floodlit for the evening show; faces looking up barely. */
const FLOOD = (_p: V3, n: V3) => (n[2] > 0.8 ? 0.15 : 0.7)

/** The four sides as [outward, along] axes. */
const SIDES: [XY, XY][] = ([[0, 1], [1, 0], [0, -1], [-1, 0]] as XY[]).map((u) => [u, [-u[1], u[0]] as XY])

/** The tablero panels' spans along a side (as drawn below), sorted. */
function panelSpans(bb: number): [number, number][] {
  const start = SW + BW + 0.9, end = bb - 1.0
  const n = Math.max(1, Math.round((end - start) / 3.4)), pw = (end - start) / n, w = pw - 0.7
  const out: [number, number][] = []
  for (const sgn of [-1, 1]) for (let q = 0; q < n; q++) { const s = sgn * (start + (q + 0.5) * pw); out.push([s - w / 2, s + w / 2]) }
  return out.sort((a, b) => a[0] - b[0])
}

function build(detail: boolean): Mat[] {
  const lime = new Part() // terrace taluds and tableros: grey limestone
  const ledge = new Part() // terrace treads and the platform: lit from above
  const stair = new Part() // stairs and balustrades
  const temple = new Part() // the temple's cream limestone
  const shade = new Part() // doorways, serpent mouths
  const panel = new Part() // the tableros' recessed panels and the balustrades: weathered darker grey

  const C = 0.45 // corner chamfer

  // ---- terraces: a talud leaning in, then a vertical tablero band standing
  // out a little over it, a cornice lip and the tread to the next terrace;
  // each tablero carries a row of recessed panels (photo 5)
  for (let k = 0; k < N_T; k++) {
    const z0 = k * H, z1 = z0 + H, zt = z0 + TAL * H
    const b = B0 - k * D
    const bt = b - LEAN // talud top
    const bb = bt + LIP // tablero face
    const r0 = crect(0, 0, b, b, z0, C), r1 = crect(0, 0, bt, bt, zt, C)
    const r1b = crect(0, 0, bb, bb, zt, C), r2 = crect(0, 0, bb, bb, z1 - 0.28, C)
    const r3 = crect(0, 0, bb + 0.12, bb + 0.12, z1 - 0.28, C), r4 = crect(0, 0, bb + 0.12, bb + 0.12, z1, C)
    lime.loft([r0, r1])
    // the band's underside over the talud's top
    for (let i = 0; i < r1.length; i++) { const j = (i + 1) % r1.length; lime.quad(r1[i], r1[j], r1b[j], r1b[i]) }
    if (!detail) lime.loft([r1b, r2])
    else {
      // the band's face with an opening for each recessed panel: chamfers
      // whole, each side as strips round the openings
      for (let i = 1; i < r1b.length; i += 2) { const j = (i + 1) % r1b.length; lime.quad(r1b[i], r1b[j], r2[j], r2[i]) }
      const zp0 = zt + 0.18, zp1 = z1 - 0.48
      for (const [u, v] of SIDES) {
        const Q = (s: number, z: number): V3 => [u[0] * bb + v[0] * s, u[1] * bb + v[1] * s, z]
        const N: V3 = [u[0], u[1], 0], e = bb - C
        quadN(lime, Q(-e, zt), Q(e, zt), Q(e, zp0), Q(-e, zp0), N)
        quadN(lime, Q(-e, zp1), Q(e, zp1), Q(e, z1 - 0.28), Q(-e, z1 - 0.28), N)
        let s0 = -e
        for (const [a, b] of panelSpans(bb)) { quadN(lime, Q(s0, zp0), Q(a, zp0), Q(a, zp1), Q(s0, zp1), N); s0 = b }
        quadN(lime, Q(s0, zp0), Q(e, zp0), Q(e, zp1), Q(s0, zp1), N)
      }
    }
    for (let i = 0; i < r2.length; i++) { const j = (i + 1) % r2.length; lime.quad(r2[i], r2[j], r3[j], r3[i]) }
    lime.loft([r3, r4])
    if (k < N_T - 1) {
      const nb = B0 - (k + 1) * D
      annulus(ledge, r4, crect(0, 0, nb, nb, z1, C))
    } else fan(ledge, r4, true)

    // recessed panels in the tablero: one row a terrace, each side, either
    // side of the stair, drawn as darker weathered stone set into the band
    {
      const zp0 = zt + 0.18, zp1 = z1 - 0.48
      const start = SW + BW + 0.9, end = bb - 1.0
      const span = end - start
      const n = Math.max(1, Math.round(span / 3.4))
      const pw = span / n
      for (let f = 0; f < 4; f++) {
        const u: XY = [[0, 1], [1, 0], [0, -1], [-1, 0]][f] as XY // outward
        const v: XY = [-u[1], u[0]]
        for (const sgn of [-1, 1]) for (let q = 0; q < n; q++) {
          const s = sgn * (start + (q + 0.5) * pw)
          const cx = u[0] * bb + v[0] * s, cy = u[1] * bb + v[1] * s
          if (detail) {
            // a real recess, 0.12 m deep, behind an opening in the band's
            // face: dark back, lit sill, shaded jambs and head
            const w = pw - 0.7, d = 0.12
            const P = (t: number, o: number, z: number): V3 => [cx + v[0] * t + u[0] * o, cy + v[1] * t + u[1] * o, z]
            quadN(panel, P(-w / 2, -d, zp0), P(w / 2, -d, zp0), P(w / 2, -d, zp1), P(-w / 2, -d, zp1), [u[0], u[1], 0])
            quadN(ledge, P(-w / 2, 0, zp0), P(w / 2, 0, zp0), P(w / 2, -d, zp0), P(-w / 2, -d, zp0), [0, 0, 1])
            quadN(panel, P(-w / 2, 0, zp1), P(w / 2, 0, zp1), P(w / 2, -d, zp1), P(-w / 2, -d, zp1), [0, 0, -1])
            for (const sg of [-1, 1]) quadN(panel, P(sg * w / 2, 0, zp0), P(sg * w / 2, -d, zp0), P(sg * w / 2, -d, zp1), P(sg * w / 2, 0, zp1), [-v[0] * sg, -v[1] * sg, 0])
          } else wallPanel(panel, cx, cy, u, pw - 0.7, zp0, zp1, 0.06)
        }
      }
    }
  }

  // ---- stairs: a ramp (low) or 91 steps (detail) between balustrades,
  // with solid cheeks down into the terraces
  const steps = detail ? 91 : 46
  for (let f = 0; f < 4; f++) {
    const u: XY = [[0, 1], [1, 0], [0, -1], [-1, 0]][f] as XY // outward
    const v: XY = [-u[1], u[0]]
    const P = (out: number, s: number, z: number): V3 => [u[0] * out + v[0] * s, u[1] * out + v[1] * s, z]
    const top = TOPH + 0.15
    const run = FOOT - top
    const outN: V3 = [u[0], u[1], 0]
    if (steps) {
      for (let s = 0; s < steps; s++) {
        const a0 = FOOT - (run * s) / steps, a1 = FOOT - (run * (s + 1)) / steps
        const zr0 = (ZT * s) / steps, zr1 = (ZT * (s + 1)) / steps
        quadN(stair, P(a0, -SW, zr0), P(a0, SW, zr0), P(a0, SW, zr1), P(a0, -SW, zr1), outN)
        quadN(ledge, P(a0, -SW, zr1), P(a0, SW, zr1), P(a1, SW, zr1), P(a1, -SW, zr1), [0, 0, 1])
      }
    } else {
      quadN(stair, P(FOOT, -SW, 0), P(FOOT, SW, 0), P(top, SW, ZT), P(top, -SW, ZT), [u[0], u[1], run / ZT])
    }
    // balustrades: a sloped beam each side, its top 0.55 m over the stair
    // line, from the foot up to the platform; solid down to the cheeks
    for (const sg of [-1, 1]) {
      const i0 = sg * SW, i1 = sg * (SW + BW)
      const lift = 0.55
      const footOut = FOOT + 0.2
      const sideN: V3 = [v[0] * sg, v[1] * sg, 0]
      // top surface
      quadN(panel, P(footOut, i0, lift), P(footOut, i1, lift), P(top, i1, ZT + lift), P(top, i0, ZT + lift), [u[0], u[1], run / ZT])
      // front face at the foot
      quadN(panel, P(footOut, i0, 0), P(footOut, i1, 0), P(footOut, i1, lift), P(footOut, i0, lift), outN)
      // outer cheek: a big triangle down to the terraces (hidden inside below)
      quadN(panel, P(footOut, i1, 0), P(footOut, i1, lift), P(top, i1, ZT + lift), P(top, i1, 0), sideN)
      // inner face above the steps
      triN(panel, P(footOut, i0, 0), P(top, i0, ZT + lift), P(footOut, i0, lift), [-sideN[0], -sideN[1], 0])
      triN(panel, P(footOut, i0, 0), P(top, i0, ZT), P(top, i0, ZT + lift), [-sideN[0], -sideN[1], 0])
    }
    // the top end of the balustrades: a cap facing inward to the platform
    for (const sg of [-1, 1]) {
      const i0 = sg * SW, i1 = sg * (SW + BW)
      quadN(panel, P(top, i0, ZT), P(top, i1, ZT), P(top, i1, ZT + 0.55), P(top, i0, ZT + 0.55), [-u[0], -u[1], 0])
    }
  }

  // ---- serpent heads at the foot of the north stair's balustrades
  {
    const u: XY = [0, 1], v: XY = [1, 0]
    for (const sg of [-1, 1]) {
      const cs = sg * (SW + BW / 2)
      const P = (out: number, s: number, z: number): V3 => [u[0] * out + v[0] * (cs + s), u[1] * out + v[1] * (cs + s), z]
      const a0 = FOOT - 0.2, a1 = FOOT + 2.1
      const hw = 0.95
      // head: upper jaw block with a sloped snout, a lower jaw, the dark mouth
      const ringAt = (a: number, z0: number, z1: number, w: number) => [P(a, -w, z0), P(a, w, z0), P(a, w, z1), P(a, -w, z1)]
      const back = ringAt(a0, 0.6, 2.0, hw), front = ringAt(a1, 0.65, 1.45, hw * 0.92)
      // sides and top between the back and the snout
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4
        const n = i === 0 ? [0, 0, -1] : i === 1 ? [v[0] * 1, v[1] * 1, 0] : i === 2 ? [u[0] * 0.3, u[1] * 0.3, 1] : [-v[0], -v[1], 0]
        quadN(stair, back[i], back[j], front[j], front[i], n as V3)
      }
      quadN(stair, front[0], front[1], front[2], front[3], [u[0], u[1], 0])
      // lower jaw
      const jb = ringAt(a0, 0, 0.5, hw), jf = ringAt(a1 + 0.1, 0, 0.42, hw * 0.92)
      for (let i = 1; i < 4; i++) {
        const j = (i + 1) % 4
        const n = i === 1 ? [v[0], v[1], 0] : i === 2 ? [0, 0, 1] : [-v[0], -v[1], 0]
        quadN(stair, jb[i], jb[j], jf[j], jf[i], n as V3)
      }
      quadN(stair, jf[0], jf[1], jf[2], jf[3], [u[0], u[1], 0])
      // the open mouth between the jaws
      quadN(shade, P(a1 + 0.02, -hw * 0.85, 0.42), P(a1 + 0.02, hw * 0.85, 0.42), P(a1 + 0.02, hw * 0.85, 0.65), P(a1 + 0.02, -hw * 0.85, 0.65), [u[0], u[1], 0])
      if (detail) {
        // eyes / brow ridges as small blocks
        for (const e of [-1, 1]) {
          const q = P(a0 + 0.6, e * hw * 0.55, 1.62)
          box(stair, q[0] - 0.22, q[0] + 0.22, q[1] - 0.22, q[1] + 0.22, 1.8, 2.25)
        }
      }
    }
  }

  // ---- temple: plinth, wall with doorways, medial moulding, frieze, cornice
  {
    const tc = detail ? 0.15 : 0
    const ring = (h: number, z: number) => crect(0, 0, h, h, z, tc)
    const prof: [number, number][] = [
      [TH + 0.15, ZT], [TH + 0.15, ZT + 0.25], [TH, ZT + 0.25], [TH, ZT + 2.35], [TH + 0.25, ZT + 2.35], [TH + 0.25, ZT + 2.75],
      [TH + 0.05, ZT + 2.75], [TH + 0.05, ZT + 4.65], [TH + 0.3, ZT + 4.65], [TH + 0.3, ZT + 5.15], [TH + 0.4, ZT + 5.15], [TH + 0.4, ZT + 5.8],
    ]
    for (let i = 0; i < prof.length - 1; i++) {
      const [h0, z0] = prof[i], [h1, z1] = prof[i + 1]
      const a = ring(h0, z0), b = ring(h1, z1)
      if (Math.abs(z1 - z0) < 1e-6) {
        for (let k = 0; k < a.length; k++) {
          const l = (k + 1) % a.length
          temple.quad(a[k], a[l], b[l], b[k])
        }
      } else temple.loft([a, b])
    }
    fan(ledge, ring(TH + 0.4, ZT + 5.8), true)
    // doorways: north a triple opening divided by two serpent columns,
    // the other three sides one central doorway
    const dz0 = ZT + 0.25, dz1 = ZT + 2.1
    for (let f = 0; f < 4; f++) {
      const u: XY = [[0, 1], [1, 0], [0, -1], [-1, 0]][f] as XY
      const v: XY = [-u[1], u[0]]
      const ops = f === 0 ? [-1.8, 0, 1.8] : [0]
      const w = f === 0 ? 1.3 : 1.4
      for (const s of ops) {
        const x = u[0] * TH + v[0] * s, y = u[1] * TH + v[1] * s
        if (detail) {
          // a real recess, 0.6 m deep: dark back and jambs, lintel underside
          const P = (out: number, t: number, z: number): V3 => [u[0] * out + v[0] * (s + t), u[1] * out + v[1] * (s + t), z]
          const d0 = TH + 0.01, d1 = TH - 0.6
          quadN(shade, P(d1, -w / 2, dz0), P(d1, w / 2, dz0), P(d1, w / 2, dz1), P(d1, -w / 2, dz1), [u[0], u[1], 0])
          quadN(shade, P(d0, -w / 2, dz0), P(d1, -w / 2, dz0), P(d1, -w / 2, dz1), P(d0, -w / 2, dz1), [v[0], v[1], 0])
          quadN(shade, P(d1, w / 2, dz0), P(d0, w / 2, dz0), P(d0, w / 2, dz1), P(d1, w / 2, dz1), [-v[0], -v[1], 0])
          quadN(shade, P(d0, -w / 2, dz1), P(d1, -w / 2, dz1), P(d1, w / 2, dz1), P(d0, w / 2, dz1), [0, 0, -1])
          quadN(ledge, P(d0, -w / 2, dz0), P(d0, w / 2, dz0), P(d1, w / 2, dz0), P(d1, -w / 2, dz0), [0, 0, 1])
          // lintel band over the opening
          wallPanel(temple, u[0] * TH + v[0] * s, u[1] * TH + v[1] * s, u, w + 0.5, dz1, dz1 + 0.22, 0.06)
        } else wallPanel(shade, x, y, u, w, dz0, dz1, 0.04)
      }
      // the frieze's recessed panels (detail): three a side
      if (detail) {
        for (const s of [-3.9, 0, 3.9]) {
          const x = u[0] * (TH + 0.05) + v[0] * s, y = u[1] * (TH + 0.05) + v[1] * s
          wallPanel(panel, x, y, u, 2.2, ZT + 3.15, ZT + 4.3, 0.06)
        }
      }
    }
  }

  // ---- the plinth for the map's ground (see Fixes): everything above is
  // lifted by LIFT and plain walls carry the pyramid's, the stairs' and the
  // serpent heads' outlines down to y = 0. No tops: what stands on them
  // covers them.
  const parts = [lime, ledge, stair, temple, shade, panel]
  for (const p of parts) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT
  const wall = (ring: XY[]) => extrude(lime, ring, 0, LIFT, false, false)
  wall(crect(0, 0, B0, B0, 0, C).map(([x, y]) => [x, y] as XY))
  for (const [u, v] of SIDES) {
    const P = (out: number, s: number): XY => [u[0] * out + v[0] * s, u[1] * out + v[1] * s]
    const o = B0 - 0.5, fo = FOOT + 0.2, e = SW + BW
    // the stair's foot and its balustrades, as one notched outline (CCW)
    wall([P(o, e), P(o, -e), P(fo, -e), P(fo, -SW), P(FOOT, -SW), P(FOOT, SW), P(fo, SW), P(fo, e)])
  }
  for (const sg of [-1, 1]) {
    // under the serpent heads at the north stair's foot
    const cs = sg * (SW + BW / 2), hw = 0.95
    wall([[cs - hw, FOOT - 0.2], [cs + hw, FOOT - 0.2], [cs + hw * 0.92, FOOT + 2.2], [cs - hw * 0.92, FOOT + 2.2]])
  }

  return [
    { part: lime, material: { ...finish('castillo-limestone', 0xcfcbc2), floodlight: FLOOD } },
    { part: ledge, material: finish('castillo-tread', 0xdedbd3) },
    { part: stair, material: { ...finish('castillo-stair', 0xc3bfb5), floodlight: FLOOD } },
    { part: temple, material: { ...finish('castillo-temple', 0xd4cab3), floodlight: FLOOD } },
    { part: shade, material: finish('castillo-shade', 0x6d6960) },
    { part: panel, material: finish('castillo-panel', 0xa9a59c) },
  ]
}

if (import.meta.main) {
  const extras = { bearing: 24.1, osm: 'relation/3370923' }
  await saveLods('chichen-itza-el-castillo', 'El Castillo, Chichén Itzá', build(false), build(true), extras, 5000)
}
