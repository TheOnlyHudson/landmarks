/**
 * Wat Arun (Wat Arun Ratchawararam), Bangkok — procedural, CC0-1.0.
 *
 *   bun generators/bangkok-wat-arun.ts
 *
 * Writes models/bangkok-wat-arun.glb (low) and models/bangkok-wat-arun.detail.glb.
 *
 * Also exports the small kit shared by this batch's South-East Asian temples
 * (bangkok-wat-phra-kaew, bangkok-grand-palace, yangon-shwedagon-pagoda,
 * borobudur): redented rings, stacked towers, lathes, Thai tiered roofs,
 * chofa finials and the two-LOD writer. Merge this generator first.
 *
 * Scope: the central prang, the four satellite prangs and the four mondops on
 * their shared terrace. Not the ordination hall, the viharn, the river
 * pavilions or the walls (separate in OSM, left to the map).
 *
 * Frame: origin at the centre of the central prang (OSM way/23482275
 * centroid, 100.4889051 E 13.7436980 N); bearing 342 (OSM edges run at
 * 72°/162°). Terrace on OSM part way/1020893594 (2 levels), made symmetric.
 *
 * Evidence
 *  - OSM (OSM API, 2026-11): prang base octagon way/23482275 (34 m across),
 *    terrace part way/1020893594, satellites ways 1148151954–57 (8.5 m
 *    octagons at ±21 m on the diagonals), mondops ways 1148151950–53.
 *  - Published: central prang 67–86 m by source; 81.85 m (Thai Fine Arts
 *    Department figure, as quoted on Wikipedia) used for the finial tip.
 *  - Photos (Wikimedia Commons), shape and colour:
 *    1 "Wat Arun across the river Sep 2023 morning.jpg", Paul_012,
 *      CC BY-SA 4.0 — face-on from the river, after the 2017 restoration;
 *      main source for tier heights (7.6 px/m) and the pale colours;
 *    2 "Wat Arun 03-2012-01.JPG", Rolf Heinrich, CC BY 3.0 — river view;
 *    3 "Templo Wat Arun ... DD 04.jpg" and "DD 05.jpg", Diego Delso,
 *      CC BY-SA 3.0 — the east face close: stairs, porch towers, mondops;
 *    4 "Bangkok along the Chao Phraya and Wat Arun (14881660320).jpg", Clay
 *      Gilliland, CC BY-SA 2.0 — tiers, balustrades and pot finials;
 *    5 "Phra Prang Wat Arun Ratchawararam.jpg", MOS ss, CC BY-SA 4.0 — night.
 *  - Colours sampled from 1 and 3 (overcast greys #827b70–#8d8a82, rose
 *    pots #45332c) and pulled to the palette's lightness.
 * Measured (OSM): plan, terrace outline, satellite and mondop positions.
 * Estimated from photos: terraces at 16 and 27 m, the ruean that 41–56 m,
 *   cob 58.5–76 m, satellites 33.4 m, mondops 27 m, terrace 3 m, stair
 *   slope (about 70°), porch towers on terrace 2 (top 43 m).
 * Simplified: the porcelain mosaic is pale grey tiers with rose and teal
 *   friezes; yaksha and figure friezes, the Indra statues and the kinnari
 *   bands are left out (niches are dark panels).
 * Night: floodlit warm (all porcelain, plaster and gilt carry _FLOODLIGHT).
 * Look-only: none.
 * Doubts: the height of the porch towers and of the mondops rests on
 *   photos taken close and low; OSM mondop outlines (11.5 × 3.7 m) disagree
 *   with the photos (about 8 m square), the photos are followed.
 * Fix pass (2026-12, flicker / floating / see-through sweep): the dark
 *   niches and the mondops' teal windows stand 6 cm proud of their walls,
 *   following the batter where the wall is battered (they were 1–2 cm off,
 *   or cut through it); the gabled portals at the stair feet, which stood
 *   wholly inside the mondops with faces on the mondops' faces, are gone;
 *   the spirelets stand on the ruean that's band (low model: on a block
 *   filling the notched corner; they floated 0.5 m up); the terrace coping
 *   and the terrace balustrades are closed solids (they were outward skins,
 *   see-through from inside); the mondops' gables are wedges back into the
 *   roof and the niche frames are closed below. The kit is unchanged.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'
import { lathe as latheSmooth } from './chi-aon-center'

// ===========================================================================
// Kit
// ===========================================================================

export type XY = [number, number]
export type Mat = { part: Part; material: Swatch & { floodlight?: (p: V3, n: V3) => number } }
export { latheSmooth }

/**
 * A redented square ring (counter-clockwise from above) of half-width w at
 * height z: each corner cut back by `cut`·w in k equal steps. k = 0 is a
 * plain square.
 */
export function redent(cx: number, cy: number, w: number, z: number, k: number, cut = 0.4): V3[] {
  const s = k > 0 ? (cut * w) / k : 0
  const q: XY[] = []
  for (let j = 0; j <= k; j++) {
    q.push([w - j * s, w - (k - j) * s])
    if (j < k) q.push([w - (j + 1) * s, w - (k - j) * s])
  }
  const out: V3[] = []
  for (let r = 0; r < 4; r++)
    for (const [x, y] of q) {
      const [rx, ry] = r === 0 ? [x, y] : r === 1 ? [-y, x] : r === 2 ? [-x, -y] : [y, -x]
      out.push([cx + rx, cy + ry, z])
    }
  return out
}

/** A regular n-gon ring (counter-clockwise), first corner at angle a0. */
export function ngon(cx: number, cy: number, r: number, z: number, n: number, a0 = 0): V3[] {
  return Array.from({ length: n }, (_, i) => {
    const a = a0 + (i / n) * Math.PI * 2
    return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] as V3
  })
}

/** Fan cap over a star-shaped ring, facing up or down. */
export function fan(p: Part, ring: V3[], up: boolean, apex?: V3) {
  const c: V3 = apex ?? [
    ring.reduce((s, v) => s + v[0], 0) / ring.length,
    ring.reduce((s, v) => s + v[1], 0) / ring.length,
    ring.reduce((s, v) => s + v[2], 0) / ring.length,
  ]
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

/**
 * A stacked tower: `prof` is a list of [z, w, part] rings from the bottom;
 * each band between a ring and the next is drawn in the next ring's part.
 * Two rings at the same z make a ledge. `shape(w, z)` gives the ring.
 */
export function stack(prof: [number, number, Part][], shape: (w: number, z: number) => V3[], top: Part | null = prof[prof.length - 1][2], bottom = false) {
  for (let i = 0; i < prof.length - 1; i++) {
    const [z0, w0] = prof[i], [z1, w1, p] = prof[i + 1]
    if (Math.abs(z1 - z0) < 1e-6 && Math.abs(w1 - w0) < 1e-6) continue
    const a = shape(w0, z0), b = shape(w1, z1)
    // A ledge (same z) faces up if it steps in, down if it steps out: loft
    // handles both, since its quads are wound from the lower ring.
    if (Math.abs(z1 - z0) < 1e-6) {
      for (let k = 0; k < a.length; k++) {
        const l = (k + 1) % a.length
        p.quad(a[k], a[l], b[l], b[k])
      }
    } else p.loft([a, b])
  }
  const [zt, wt] = prof[prof.length - 1]
  if (top && wt > 1e-6) fan(top, shape(wt, zt), true)
  if (bottom) fan(prof[0][2], shape(prof[0][1], prof[0][0]), false)
}

/** An axis-aligned box. */
export function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false) {
  const r: V3[] = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]
  p.loft([r, r.map(([x, y]) => [x, y, z1] as V3)])
  p.cap(r.map(([x, y]) => [x, y, z1] as V3), true)
  if (bottom) p.cap(r, false)
}

/** A box in a local frame: centre c, unit axis u (horizontal), half sizes. */
export function obox(p: Part, c: XY, u: XY, hu: number, hv: number, z0: number, z1: number, bottom = false) {
  const v: XY = [-u[1], u[0]]
  const P = (a: number, b: number, z: number): V3 => [c[0] + u[0] * a + v[0] * b, c[1] + u[1] * a + v[1] * b, z]
  const r = [P(-hu, -hv, z0), P(hu, -hv, z0), P(hu, hv, z0), P(-hu, hv, z0)]
  p.loft([r, r.map(([x, y]) => [x, y, z1] as V3)])
  p.cap(r.map(([x, y]) => [x, y, z1] as V3), true)
  if (bottom) p.cap(r, false)
}

/** A flat-shaded lathe from a [r, z] profile (bottom to top), n sides. */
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

/** A thin spike (n-sided cone) from z0 to z1. */
export function spike(p: Part, cx: number, cy: number, r: number, z0: number, z1: number, n = 4, a0 = Math.PI / 4) {
  fan(p, ngon(cx, cy, r, z0, n, a0), true, [cx, cy, z1])
}

/** Frame for building along a horizontal axis: u along, v across, z up. */
export function frame(c: XY, u: XY) {
  const v: XY = [-u[1], u[0]]
  return (a: number, b: number, z: number): V3 => [c[0] + u[0] * a + v[0] * b, c[1] + u[1] * a + v[1] * b, z]
}

/**
 * A Thai tiered gable roof over a rectangle, built along a local axis.
 *
 * The roof is drawn as `tiers` overlapping gabled sections telescoping down
 * towards both ends (the central section highest, each end tier lower and
 * shorter), and `layers` stacked eave layers (each lower layer a wider,
 * shallower skirt). Gable triangles are drawn in `gable`, roof planes in
 * `field`, the eave borders in `border`.
 *
 * c, u: centre and long axis; L, W: length and width at the eave of the
 * main body; z0: eave height; h: ridge height above the eave.
 */
export type ThaiRoofOpts = {
  c: XY; u: XY; L: number; W: number; z0: number; h: number
  /** number of telescoped end tiers at each end (0 = single gable) */
  ends?: number
  /** per end tier: drop in z and how much shorter the higher section is */
  endDrop?: number; endStep?: number
  /** stacked skirts below the main roof */
  skirts?: number; skirtDrop?: number; skirtOut?: number
  /** overhang beyond the walls at the eaves and the gables */
  over?: number
  /** fraction of the slope drawn in the border colour at the eave */
  borderFrac?: number
  /** roof plane bulge: 0 straight; the slope kinks flatter near the eave */
  kink?: number
  field: Part; border: Part; gable: Part
  /** the skirts' tile and border parts, if they differ from the main roof's */
  skirtField?: Part; skirtBorder?: Part
  /** chofa (gold finials) at the gable apexes; hang hong at eave corners */
  chofa?: Part; chofaSize?: number
  /** draw porch-like gables on both ends (pediment triangles) */
  gables?: boolean
  /** also put gables at the transverse ends (cruciform crossing); default false */
  /**
   * how far the pediment triangle stands out from the roof's open end
   * (default 0.04: a 4 cm slit between them shows at an angle). Pass a
   * small negative value to set it just inside the end and close the slit.
   */
  gableOffset?: number
}

export function thaiRoof(o: ThaiRoofOpts) {
  const ends = o.ends ?? 0
  const endDrop = o.endDrop ?? o.h * 0.22
  const endStep = o.endStep ?? 2.5
  const skirts = o.skirts ?? 0
  const skirtDrop = o.skirtDrop ?? 1.4
  const skirtOut = o.skirtOut ?? 1.6
  const over = o.over ?? 0.8
  const bf = o.borderFrac ?? 0.16
  const kink = o.kink ?? 0.12
  const at = frame(o.c, o.u)
  // One gabled section: from a0 to a1 along, half-width hw at eave z, ridge zr.
  const section = (a0: number, a1: number, hw: number, ze: number, zr: number, gableEnds: [boolean, boolean], border = true) => {
    // cross profile: eave (b = ±hw, ze), kink point, ridge (0, zr)
    const kb = hw * 0.55, kz = ze + (zr - ze) * (0.45 - kink)
    const prof: XY[] = [[-hw, ze], [-kb, kz], [0, zr], [kb, kz], [hw, ze]]
    // roof planes: two per side (eave part in border colour)
    for (const side of [-1, 1]) {
      const e: XY = [side * hw, ze], k: XY = [side * kb, kz], r: XY = [0, zr]
      const bpt: XY = [e[0] + (k[0] - e[0]) * Math.min(1, bf / 0.45), e[1] + (k[1] - e[1]) * Math.min(1, bf / 0.45)]
      const strips: [XY, XY, Part][] = border ? [[e, bpt, o.border], [bpt, k, o.field], [k, r, o.field]] : [[e, k, o.field], [k, r, o.field]]
      for (const [p0, p1, part] of strips) {
        const A = at(a0, p0[0], p0[1]), B = at(a1, p0[0], p0[1]), C = at(a1, p1[0], p1[1]), D = at(a0, p1[0], p1[1])
        // wind so the face points up/out
        if (side > 0) part.quad(A, D, C, B)
        else part.quad(A, B, C, D)
      }
      // underside (soffit) so the roof is not see-through from below
      const A = at(a0, e[0], e[1]), B = at(a1, e[0], e[1]), C = at(a1, 0, ze + 0.02), D = at(a0, 0, ze + 0.02)
      if (side > 0) o.border.quad(A, B, C, D)
      else o.border.quad(A, D, C, B)
    }
    // gable faces: the concave pediment (eave, kink, apex, kink, eave)
    for (const [end, a, s] of [[0, a0, -1], [1, a1, 1]] as [number, number, number][]) {
      if (!gableEnds[end]) continue
      const pts = prof.map(([b, z]) => at(a, b, z))
      const n0 = at(s, 0, 0), n1 = at(0, 0, 0)
      const n: V3 = [n0[0] - n1[0], n0[1] - n1[1], 0]
      // the pediment as one triangle, a hair proud of the roof's end (or inside it)
      const go = o.gableOffset ?? 0.04
      const off = (q: V3): V3 => [q[0] + n[0] * go, q[1] + n[1] * go, q[2]]
      triN(o.gable, off(pts[0]), off(pts[4]), off(pts[2]), n)
      if (o.chofa) {
        const cs = o.chofaSize ?? 1.2
        const top = at(a + s * 0.15, 0, zr)
        // chofa: a slender horn rising and curling outward
        const tip = at(a + s * (0.15 + cs * 0.45), 0, zr + cs * 1.1)
        const b0 = at(a, -0.12 * cs, zr - 0.1), b1 = at(a, 0.12 * cs, zr - 0.1)
        const back = at(a - s * 0.25 * cs, 0, zr - 0.05)
        o.chofa.tri(b0, b1, tip); o.chofa.tri(b1, b0, tip)
        o.chofa.tri(b0, back, tip); o.chofa.tri(back, b1, tip)
        void top
        // hang hong: small upturned hooks at the eave corners of the gable
        for (const sb of [-1, 1]) {
          const e0 = at(a, sb * hw, ze), e1 = at(a + s * 0.25 * cs, sb * (hw + 0.2 * cs), ze + 0.7 * cs)
          const e2 = at(a, sb * (hw - 0.3 * cs), ze + 0.15)
          o.chofa.tri(e0, e1, e2); o.chofa.tri(e0, e2, e1)
        }
      }
    }
  }
  const hw0 = o.W / 2 + over
  // central section and telescoped ends
  const L2 = o.L / 2 + over
  for (let t = 0; t <= ends; t++) {
    const zr = o.z0 + o.h - t * endDrop
    const ze = o.z0 - t * endDrop * 0.85
    if (t === 0) {
      const a = L2 - ends * endStep
      section(-a, a, hw0, ze, zr, [true, true])
    } else {
      const aIn = L2 - (ends - t + 1) * endStep, aOut = L2 - (ends - t) * endStep
      for (const s of [-1, 1]) {
        // extend slightly under the higher section to hide the joint
        const a0 = s * (aIn - 0.6), a1 = s * aOut
        section(Math.min(a0, a1), Math.max(a0, a1), hw0 + t * 0.15, ze, zr, s < 0 ? [true, false] : [false, true])
      }
    }
  }
  // skirts: lean-to roofs all round below the main eave
  for (let k = 1; k <= skirts; k++) {
    const ze = o.z0 - k * skirtDrop
    const zt = ze + skirtDrop * 0.9
    const ow = o.W / 2 + over + k * skirtOut, iw = o.W / 2 + over + (k - 1) * skirtOut - 0.3
    const ol = o.L / 2 + over + k * skirtOut, il = o.L / 2 + over + (k - 1) * skirtOut - 0.3
    const outer: V3[] = [at(-ol, -ow, ze), at(ol, -ow, ze), at(ol, ow, ze), at(-ol, ow, ze)]
    const inner: V3[] = [at(-il, -iw, zt), at(il, -iw, zt), at(il, iw, zt), at(-il, iw, zt)]
    // orient rings CCW from above regardless of u
    const ccw = (r: V3[]) => {
      const a = (r[1][0] - r[0][0]) * (r[2][1] - r[0][1]) - (r[1][1] - r[0][1]) * (r[2][0] - r[0][0])
      return a > 0 ? r : [...r].reverse()
    }
    const O = ccw(outer), I = ccw(inner)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      // border band at the outer edge, field above
      const m = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
      const Oi = O[i], Oj = O[j], Ii = I[i], Ij = I[j]
      const Mi = m(Oi, Ii, 0.35), Mj = m(Oj, Ij, 0.35)
      const sb = o.skirtBorder ?? o.border, sf = o.skirtField ?? o.field
      sb.quad(Oi, Oj, Mj, Mi)
      sf.quad(Mi, Mj, Ij, Ii)
      sb.quad(Oi, Ii, Ij, Oj) // soffit
    }
  }
}

/**
 * A Thai prasat spire (yot prasat) over a crossing: `tiers` diminishing
 * square tiers (a short redented band and a sloped roof each, the sloped
 * part in `roofPart`), then a ringed spire (lathe) to zTop.
 */
export function prasatSpire(p: Part, roofPart: Part, cx: number, cy: number, z0: number, w0: number, tiers: number, zTiers: number, zTop: number, k = 1, n = 8) {
  const ring = (w: number, z: number) => redent(cx, cy, w, z, k, 0.3)
  const prof: [number, number, Part][] = [[z0, w0 * 0.78, p]]
  const th = (zTiers - z0) / tiers
  for (let t = 0; t < tiers; t++) {
    const wa = w0 * (1 - (0.72 * t) / tiers), wb = w0 * (1 - (0.72 * (t + 1)) / tiers)
    const za = z0 + t * th
    prof.push([za + th * 0.4, wa * 0.78, p], [za + th * 0.4, wa * 1.08, roofPart], [za + th, wb * 0.78, roofPart])
  }
  stack(prof, ring)
  const wt = w0 * 0.28 * 0.95
  const h = zTop - zTiers
  latheFlat(p, cx, cy, [[wt * 0.9, zTiers], [wt * 0.75, zTiers + h * 0.12], [wt * 0.85, zTiers + h * 0.16], [wt * 0.55, zTiers + h * 0.3], [wt * 0.62, zTiers + h * 0.34], [wt * 0.35, zTiers + h * 0.5], [wt * 0.18, zTiers + h * 0.75], [0.06, zTiers + h * 0.95], [0, zTop]], n, Math.PI / n)
}

/** Sum triangles. */
export const tris = (m: Mat[]) => m.reduce((n, x) => n + x.part.triangles, 0)

/**
 * Write a model's low and detail GLBs with budget checks. Low ≤ maxLow
 * triangles and 250 KB; detail ≤ 40,000 triangles and 1.5 MB; six materials.
 */
export async function saveLods(id: string, name: string, low: Mat[], detail: Mat[] | null, extras: Record<string, unknown>, maxLow = 5000) {
  const out: Record<string, unknown> = {}
  for (const [lod, mats, maxT, maxB] of [['low', low, maxLow, 250 * 1024], ['detail', detail, 40000, 1.5 * 1024 * 1024]] as [string, Mat[] | null, number, number][]) {
    if (!mats) continue
    const used = mats.filter((m) => m.part.triangles > 0)
    if (used.length > 6) throw new Error(`${id} ${lod}: ${used.length} materials`)
    const t = tris(used)
    const glb = writeGlb(lod === 'low' ? name : `${name} (detail)`, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras })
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
// Wat Arun
// ===========================================================================

const PLATFORM = 3.0 // terrace the five prangs stand on (OSM way/1020893594, levels 2)
const TOP = 81 // central prang finial tip above the ground

function build(detail: boolean): Mat[] {
  const body = new Part() // porcelain-encrusted plaster, overall tone
  const pale = new Part() // white plaster: stair walls, terrace lips, platform
  const rose = new Part() // terracotta-rose porcelain: pot finials, bands
  const teal = new Part() // green-blue porcelain bands, mondop windows
  const gold = new Part() // gilded finials
  const shade = new Part() // niches and doorways

  const K = detail ? 3 : 1 // redent steps per corner
  let lastT = 0
  const sec = (name: string) => {
    const t = [body, pale, rose, teal, gold, shade].reduce((n, q) => n + q.triangles, 0)
    if (process.env.SECTIONS) console.log((detail ? 'D ' : 'L ') + name.padEnd(20), t - lastT)
    lastT = t
  }
  const ring = (cx: number, cy: number, cut = 0.42) => (w: number, z: number) => redent(cx, cy, w, z, K, cut)

  // ------------------------------------------------------------- platform
  {
    // Quadrant outline (model frame, east-north), mirrored 8 ways: the OSM
    // part way/1020893594 made symmetric.
    const q: XY[] = [[26.8, 0], [26.8, 7.2], [23.9, 7.2], [23.9, 14.2], [26.4, 16.9], [26.7, 23.7], [23.7, 26.7], [16.9, 26.4], [14.2, 23.9], [7.2, 23.9], [7.2, 26.8]]
    const quad1 = q // runs from the east axis round to just short of the north axis
    const half: XY[] = []
    const seen = new Set<string>()
    for (let r = 0; r < 4; r++)
      for (const [x, y] of quad1) {
        const p: XY = r === 0 ? [x, y] : r === 1 ? [-y, x] : r === 2 ? [-x, -y] : [y, -x]
        const key = p.map((v) => v.toFixed(2)).join()
        if (seen.has(key)) continue
        seen.add(key)
        half.push(p)
      }
    const lo = half.map(([x, y]) => [x, y, 0] as V3), hi = half.map(([x, y]) => [x, y, PLATFORM] as V3)
    pale.loft([lo, hi])
    fan(pale, hi, true, [0, 0, PLATFORM])
    // a coping band so the terrace edge reads
    // (a closed band: outer face, top and inner face; it used to be two
    // outward-facing skins with an open top, see-through from the terrace)
    const ins = half.map(([x, y]) => [x * 0.985, y * 0.985, PLATFORM] as V3)
    const up = ins.map(([x, y]) => [x, y, PLATFORM + 0.6] as V3)
    if (detail) {
      const inLo = ins.map(([x, y, z]) => [x * 0.99, y * 0.99, z] as V3), inUp = up.map(([x, y, z]) => [x * 0.99, y * 0.99, z] as V3)
      pale.loft([ins, up])
      for (let i = 0; i < up.length; i++) {
        const j = (i + 1) % up.length
        pale.quad(up[i], up[j], inUp[j], inUp[i])
      }
      pale.loft([[...inLo].reverse(), [...inUp].reverse()])
    }
  }

  sec('platform')
  // ------------------------------------------------------------- central prang
  const B = body, P = pale, R = rose, T = teal
  const Z = PLATFORM
  // [z, half-width, part of the band below]. Heights from photo dd04
  // (17 px/m, base 34 m from OSM way/23482275), total 81 m published.
  /**
   * Tiers to a stack profile: each [height, w bottom, w top, part]. The
   * detail model gives each tier a pale moulded lip at its top; the low
   * model draws plain risers and ledges.
   */
  const tierProf = (z0: number, tiers: [number, number, number, Part | null][], lips = detail, accents = true): [number, number, Part][] => {
    const prof: [number, number, Part][] = []
    let z = z0
    for (const [h, w0, w1, acc] of tiers) {
      prof.push([z, w0, P])
      const at = (dz: number) => w0 + (w1 - w0) * (dz / h)
      if (h > 1.6) {
        const band = acc && accents && (detail || h > 2.5) ? 0.9 : 0
        const lip = lips ? 0.45 : 0
        if (band || lip) prof.push([z + h - band - lip, at(h - band - lip), B])
        if (band) prof.push([z + h - lip, at(h - lip), acc!])
        if (lip) prof.push([z + h - lip, at(h - lip) + 0.3, P], [z + h, w1 + 0.3, P], [z + h, w1, P])
        else prof.push([z + h, w1, band ? acc! : B])
      } else prof.push([z + h, w1, acc ?? P])
      z += h
    }
    return prof
  }
  // [height, half-width bottom, top, accent frieze]. Heights and widths
  // from the face-on 2023 river photo (paul012, about 7.6 px/m) checked
  // against dd04 and heinrich; base about 37 m across (OSM way/23482275
  // gives 34 m for the plinth octagon); finial tip 81 m (published 67–86 m;
  // 81.85 m is the usual Thai figure).
  const T1 = Z + 13, T2 = Z + 24 // terraces 1 and 2 (walkways)
  const RT0 = Z + 38, RT1 = Z + 53, COB0 = Z + 55.5, COB1 = TOP - 5
  const central = tierProf(Z, [
    [4.3, 18.5, 18.1, T], [4.3, 17.7, 17.3, R], [4.4, 16.9, 16.5, T],
    // terrace 1; the next tier steps in
    [3.7, 15.3, 14.9, R], [3.7, 14.5, 14.1, T], [3.6, 13.7, 13.3, R],
    // terrace 2; then the concave taper to the ruean that
    [2.6, 12.3, 11.8, T], [2.4, 11.2, 10.6, R], [2.4, 10.0, 9.4, T], [2.2, 8.9, 8.4, R], [2.2, 7.9, 7.5, T], [2.4, 7.1, 6.7, null],
    // the ruean that: square body with a gabled niche on each face
    [RT1 - RT0 - 0.7, 5.7, 5.4, T], [0.7, 5.9, 5.9, null], [COB0 - RT1, 5.0, 4.4, R],
  ])
  central.push([COB0, 3.1, P])
  stack(central, ring(0, 0))
  // the ledge on top of the ruean that's moulded band, where the spirelets stand
  const RT_LEDGE = Math.max(...central.filter(([, w]) => w === 5.9).map(([z]) => z))

  sec('central stack')
  // the cob (fak khao phot): ribbed rings tapering to a rounded tip
  const cob = (cx: number, cy: number, z0: number, z1: number, w0: number, wMid: number, n: number, cut = 0.42, k = K) => {
    const prof: [number, number, Part][] = [[z0, w0, B]]
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n
      // outline: straight-ish to 55 %, then rounded to the tip
      const wAt = (t: number) => {
        const s = t < 0.55 ? w0 + (wMid - w0) * (t / 0.55) : wMid * Math.sqrt(Math.max(0, 1 - ((t - 0.55) / 0.45) ** 2)) * 0.98 + 0.02 * wMid
        return Math.max(s, wMid * 0.12)
      }
      const za = z0 + (z1 - z0) * t0, zb = z0 + (z1 - z0) * t1
      const wa = wAt(t0), wb = wAt(t1)
      // each rib: a pale lip at the bottom, the porcelain body above
      if (detail) prof.push([za, wa * 1.05, P], [za + (zb - za) * 0.2, wa * 1.05, P], [za + (zb - za) * 0.2, wa * 0.97, P], [zb, wb * 0.97, B])
      else prof.push([za, wa * 1.04, P], [zb, wb * 0.96, B])
    }
    stack(prof, (w, z) => redent(cx, cy, w, z, k, cut))
  }
  cob(0, 0, COB0, COB1, 3.1, 3.25, detail ? 9 : 5)
  // gilded finial: a small bulb and the trident spike
  {
    const z = COB1
    const prof: XY[] = [[0.55, z - 0.2], [0.7, z + 0.4], [0.45, z + 1.0], [0.18, z + 1.4], [0.35, z + 2.0], [0.12, z + 2.6], [0.0, TOP]]
    latheFlat(gold, 0, 0, prof, detail ? 10 : 6)
  }
  sec('cob+finial')
  // four spirelets on the corners of the ruean that, rising past the cob's foot
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    const cx = sx * 4.4, cy = sy * 4.4, z = RT1 + 0.7
    // the base stands on the band's ledge (it used to start 0.5 m above it)
    if (detail) stack([[RT_LEDGE, 0.9, B], [z + 1.0, 0.9, B], [z + 1.0, 0.78, P]], ring(cx, cy, 0.3), P, true)
    // low model: the corners of the ruean that are notched, so the spirelet
    // gets a block filling the notch and bearing on the band and the tier above
    else box(body, Math.min(sx * 2.7, sx * 5.1), Math.max(sx * 2.7, sx * 5.1), Math.min(sy * 2.7, sy * 5.1), Math.max(sy * 2.7, sy * 5.1), RT_LEDGE - 0.5, z, true)
    latheFlat(body, cx, cy, detail ? [[0.78, z + 1.0], [0.82, z + 3.4], [0.68, z + 5.4], [0.35, z + 6.6], [0, z + 7.4]] : [[0.9, z], [0.8, z + 4.4], [0, z + 7.4]], detail ? 8 : 4, Math.PI / 4)
  }

  sec('spirelets')
  // Gabled niche (sum) on each face of the ruean that, with a standing
  // figure in it; the four porch towers (with Indra on Erawan in their
  // niches) on terrace 2, above the stairs. (The gabled portal once drawn at
  // each stair foot stood wholly inside its mondop, its faces on the
  // mondop's: removed.)
  for (let f = 0; f < 4; f++) {
    const u: XY = [[1, 0], [0, 1], [-1, 0], [0, -1]][f] as XY
    const at = frame([0, 0], u) // a: outward, b: across
    const out: V3 = [u[0], u[1], 0]
    const gableWedge = (a0: number, a1: number, hb: number, z: number, h: number, part: Part) => {
      const g0 = at(a1, -hb, z), g1 = at(a1, hb, z), g2 = at(a1, 0, z + h)
      const h0 = at(a0, -hb, z), h1 = at(a0, hb, z), h2 = at(a0, 0, z + h)
      triN(part, g0, g1, g2, out)
      const nl = at(0, -1, 1), nr = at(0, 1, 1), o0 = at(0, 0, 0)
      quadN(part, g0, g2, h2, h0, [nl[0] - o0[0], nl[1] - o0[1], 1])
      quadN(part, g1, h1, h2, g2, [nr[0] - o0[0], nr[1] - o0[1], 1])
      quadN(part, g0, h0, h1, g1, [0, 0, -1]) // its underside, closed
    }
    // gable niche on the ruean that
    {
      const a = 5.55, zb = RT0 + 2.5, zt = RT0 + 9
      obox(pale, [u[0] * (a + 0.3), u[1] * (a + 0.3)], u, 0.45, 2.0, zb - 1, zt, true)
      gableWedge(a - 0.2, a + 0.75, 2.2, zt, 2.8, pale)
      // the dark niche 6 cm proud of the frame (it was 1 cm, and flickered)
      quadN(shade, at(a + 0.81, 0.9, zb), at(a + 0.81, -0.9, zb), at(a + 0.81, -0.9, zt - 0.6), at(a + 0.81, 0.9, zt - 0.6), out)
    }
    // porch tower on terrace 2
    {
      const d = 10.2, hw = 2.2, z0 = T2
      const c: XY = [u[0] * d, u[1] * d]
      const sq = (w: number, z: number) => redent(c[0], c[1], w, z, detail ? 1 : 0, 0.3)
      stack(detail ? [[z0, hw + 0.3, P], [z0 + 0.9, hw + 0.3, P], [z0 + 0.9, hw, P], [z0 + 5.0, hw, B], [z0 + 5.0, hw + 0.3, P], [z0 + 5.6, hw + 0.3, P], [z0 + 5.6, hw - 0.2, P],
        [z0 + 7.0, hw - 0.3, B], [z0 + 7.0, hw - 0.5, P]] : [[z0, hw + 0.2, P], [z0 + 5.6, hw + 0.1, B], [z0 + 5.6, hw - 0.3, P], [z0 + 7.0, hw - 0.4, B], [z0 + 7.0, hw - 0.5, P]], sq)
      // niche with the Indra figure: dark opening on the outward face, 6 cm
      // proud of the face (detail: 2 cm, flickering; low: it was inside the
      // battered face), following the batter
      const fa = (z: number) => d + 0.06 + (detail ? hw : hw + 0.2 - (0.1 * (z - z0)) / 5.6)
      quadN(shade, at(fa(z0 + 1.1), 0.9, z0 + 1.1), at(fa(z0 + 1.1), -0.9, z0 + 1.1), at(fa(z0 + 4.6), -0.9, z0 + 4.6), at(fa(z0 + 4.6), 0.9, z0 + 4.6), out)
      // the porch's own small cob, gilded tip
      cob(c[0], c[1], z0 + 7.0, z0 + 14.0, 1.7, 1.8, detail ? 4 : 2, 0.3, detail ? 1 : 0)
      latheFlat(gold, c[0], c[1], [[0.25, z0 + 13.7], [0.3, z0 + 14.2], [0.0, z0 + 16.2]], 5)
    }
    // steep stair up the face from the platform to terrace 2, white side walls
    {
      const a0 = 21.6, z0 = Z, a1 = 13.4, z1 = T2
      const hw = 2.0, wall = 0.55, top = 0.9, back = a1 - 2.5
      for (const sb of [-1, 1]) {
        const bi = sb * hw, bo = sb * (hw + wall)
        const side = (b: number) => [at(a0 + 0.8, b, z0), at(a1, b, z1 + top), at(back, b, z1 + top), at(back, b, z0)]
        const O = side(bo), I = side(bi)
        const nb = at(0, sb, 0), o0 = at(0, 0, 0)
        const nOut: V3 = [nb[0] - o0[0], nb[1] - o0[1], 0]
        quadN(pale, O[0], O[1], O[2], O[3], nOut)
        quadN(pale, I[0], I[1], I[2], I[3], [-nOut[0], -nOut[1], 0])
        quadN(pale, O[0], I[0], I[1], O[1], [out[0] * 3, out[1] * 3, 1])
        quadN(pale, O[1], I[1], I[2], O[2], [0, 0, 1])
      }
      if (!detail) {
        quadN(body, at(a0, -hw, z0), at(a0, hw, z0), at(a1, hw, z1), at(a1, -hw, z1), [out[0] * 3, out[1] * 3, 1])
      } else {
        const n = 48
        for (let i = 0; i < n; i++) {
          const ta = a0 + (a1 - a0) * (i / n), tb = a0 + (a1 - a0) * ((i + 1) / n)
          const za = z0 + (z1 - z0) * (i / n), zb = z0 + (z1 - z0) * ((i + 1) / n)
          quadN(body, at(ta, hw, za), at(ta, -hw, za), at(ta, -hw, zb), at(ta, hw, zb), out)
          quadN(pale, at(ta, -hw, zb), at(tb, -hw, zb), at(tb, hw, zb), at(ta, hw, zb), [0, 0, 1])
        }
      }
    }
  }

  sec('faces')
  // balustrades with pot finials on terraces 1 and 2 (rose pots)
  for (const [zT, w, step] of [[T1, 16.5, detail ? 2.2 : 4.4], [T2, 13.3, detail ? 2.2 : 4.2]] as [number, number, number][]) {
    const r = redent(0, 0, w - 0.25, zT, K, 0.42)
    const top = r.map(([x, y]) => [x, y, zT + 0.9] as V3)
    pale.loft([r, top])
    const ins = r.map(([x, y]) => [x * (1 - 0.35 / w), y * (1 - 0.35 / w), zT + 0.9] as V3)
    for (let i = 0; i < r.length; i++) {
      const j = (i + 1) % r.length
      pale.quad(top[i], top[j], ins[j], ins[i])
    }
    // its inner face (the walkway side), so the wall is not see-through from the tower
    pale.loft([ins.map(([x, y]) => [x, y, zT] as V3).reverse(), [...ins].reverse()])
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length]
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const n = Math.max(1, Math.round(L / step))
      for (let k = 0; k < n; k++) {
        const t = k / n
        const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t
        // skip the stair openings on the face centrelines
        if (Math.abs(x) < 3.0 || Math.abs(y) < 3.0) continue
        if (!detail && k % 2) continue
        const pr = detail ? 0.32 : 0.42
        latheFlat(rose, x, y, detail ? [[pr, zT + 0.9], [pr * 1.2, zT + 1.25], [pr * 0.7, zT + 1.55], [0, zT + 1.95]] : [[pr, zT + 0.9], [pr, zT + 1.3], [0, zT + 1.9]], 4, Math.PI / 4)
      }
    }
  }

  sec('balustrades')
  // ------------------------------------------------------------- satellite prangs
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    const cx = sx * 21.1, cy = sy * 20.6
    // satellite: tiers to Z + 11, the ruean that to Z + 17.8 with a niche
    // on each face, a rose band, the cob to Z + 27.4 (photo paul012)
    const s = tierProf(Z, detail ? [
      [1.8, 4.2, 4.1, T], [2.3, 3.8, 3.65, null], [2.3, 3.4, 3.25, null], [2.4, 3.0, 2.85, T], [2.2, 2.65, 2.55, null],
      [6.0, 2.2, 2.1, null], [0.6, 2.3, 2.3, null], [0.8, 1.95, 1.85, R],
    ] : [[4.1, 4.2, 3.65, null], [4.7, 3.4, 2.85, null], [2.2, 2.65, 2.55, null], [6.0, 2.2, 2.1, null], [1.4, 2.1, 1.85, R]], detail, true)
    s.push([Z + 18.6, 1.7, P])
    stack(s, (w, z) => redent(cx, cy, w, z, detail ? 2 : 1, 0.42))
    cob(cx, cy, Z + 18.6, Z + 27.6, 1.7, 1.78, detail ? 5 : 3, 0.42, detail ? 2 : 1)
    latheFlat(gold, cx, cy, [[0.3, Z + 27.4], [0.38, Z + 28.0], [0.12, Z + 29.2], [0, Z + 30.4]], 5)
    // niches on the four faces of the upper body
    for (let f = 0; f < 4; f++) {
      const u: XY = [[1, 0], [0, 1], [-1, 0], [0, -1]][f] as XY
      const at = frame([cx, cy], u)
      // 6 cm proud of the battered face (2.2 m at Z + 11 to 2.1 m at Z + 17); it
      // used to stand vertical at 2.17 m and cut through it
      const a = (z: number) => 2.2 - (0.1 * (z - Z - 11)) / 6 + 0.06
      quadN(shade, at(a(Z + 12.4), 0.55, Z + 12.4), at(a(Z + 12.4), -0.55, Z + 12.4), at(a(Z + 16.2), -0.55, Z + 16.2), at(a(Z + 16.2), 0.55, Z + 16.2), [u[0], u[1], 0])
    }
  }

  sec('satellites')
  // ------------------------------------------------------------- mondops
  for (let f = 0; f < 4; f++) {
    const u: XY = [[1, 0], [0, 1], [-1, 0], [0, -1]][f] as XY
    const c: XY = [u[0] * 22.6, u[1] * 22.6]
    const sq = (w: number, z: number) => redent(c[0], c[1], w, z, detail ? 2 : 0, 0.22)
    const m: [number, number, Part][] = !detail ? [
      [Z, 3.8, B], [Z + 7.0, 3.7, B], [Z + 7.0, 4.1, P], [Z + 7.8, 4.1, P],
      [Z + 7.8, 3.7, P], [Z + 10.2, 2.8, B], [Z + 10.2, 2.5, P], [Z + 12.6, 1.8, B], [Z + 12.6, 1.6, P], [Z + 15.4, 1.0, B], [Z + 15.4, 0.9, P], [Z + 17.0, 0.7, B],
    ] : [
      [Z, 4.0, B], [Z + 0.8, 4.0, B], [Z + 0.8, 3.7, P],
      [Z + 7.0, 3.7, B], [Z + 7.0, 4.1, P], [Z + 7.8, 4.1, P],
      // tiered square roof: five diminishing tiers
      [Z + 7.8, 3.7, P], [Z + 9.6, 3.0, B], [Z + 9.6, 3.1, P],
      [Z + 10.2, 3.1, P], [Z + 10.2, 2.7, P], [Z + 11.8, 2.2, B], [Z + 11.8, 2.3, P],
      [Z + 12.3, 2.3, P], [Z + 12.3, 1.95, P], [Z + 13.7, 1.55, B], [Z + 13.7, 1.65, P],
      [Z + 14.2, 1.65, P], [Z + 14.2, 1.35, P], [Z + 15.4, 1.05, B], [Z + 15.4, 1.15, P],
      [Z + 15.8, 1.15, P], [Z + 15.8, 0.9, P], [Z + 17.0, 0.7, B],
    ]
    stack(m, sq)
    latheFlat(body, c[0], c[1], [[0.7, Z + 17.0], [0.62, Z + 19.5], [0.3, Z + 21.5], [0.1, Z + 23.2], [0, Z + 24.0]], detail ? 8 : 4, Math.PI / 4)
    // green-tiled window panels on the four faces of the body, a door on the outward face
    for (let g = 0; g < 4; g++) {
      const v: XY = [[1, 0], [0, 1], [-1, 0], [0, -1]][g] as XY
      const at = frame(c, v)
      // 6 cm proud of the wall (it was 2 cm and flickered; in the low model
      // the wall is battered, 3.8 m at the foot to 3.7 m at Z + 7)
      const a = (z: number) => (detail ? 3.7 : 3.8 - (0.1 * (z - Z)) / 7) + 0.06
      quadN(teal, at(a(Z + 2.2), 0.8, Z + 2.2), at(a(Z + 2.2), -0.8, Z + 2.2), at(a(Z + 6.0), -0.8, Z + 6.0), at(a(Z + 6.0), 0.8, Z + 6.0), [v[0], v[1], 0])
      // gable over each face of the roof's first tier: a wedge back into the
      // roof (it was a lone plate standing 0.44 m off the roof, open behind)
      const g0 = at(3.72 + 0.42, -1.9, Z + 7.8), g1 = at(3.72 + 0.42, 1.9, Z + 7.8), g2 = at(3.72 + 0.42 - 0.9, 0, Z + 10.4)
      const h0 = at(3.4, -1.9, Z + 7.8), h1 = at(3.4, 1.9, Z + 7.8), h2 = at(2.4, 0, Z + 10.4)
      triN(pale, g0, g1, g2, [v[0], v[1], 0])
      const nl = at(0, -1, 1), nr = at(0, 1, 1), o0 = at(0, 0, 0)
      const L: V3 = [nl[0] - o0[0], nl[1] - o0[1], 1], R: V3 = [nr[0] - o0[0], nr[1] - o0[1], 1]
      if (detail) {
        quadN(pale, g0, g2, h2, h0, L)
        quadN(pale, g1, h1, h2, g2, R)
      } else {
        // low model (byte budget): two sides meeting at the back of the base
        const hb = at(3.4, 0, Z + 7.8)
        triN(pale, g0, g2, hb, L)
        triN(pale, g1, hb, g2, R)
      }
    }
  }

  sec('mondops')
  const flood = (p: V3, n: V3) => 0.85 - Math.max(0, n[2]) * 0.4
  return [
    { part: body, material: { ...finish('wat-arun-porcelain', 0xbab3a9), floodlight: flood } },
    { part: pale, material: { ...finish('wat-arun-plaster', 0xece6dc), floodlight: flood } },
    { part: rose, material: { ...finish('wat-arun-rose', 0xc4917f), floodlight: flood } },
    { part: teal, material: { ...finish('wat-arun-teal', 0x8eaea6), floodlight: flood } },
    { part: gold, material: { ...finish('wat-arun-gold', 0xd8b46a), floodlight: flood } },
    { part: shade, material: finish('wat-arun-niche', 0x7b746c) },
  ]
}

if (import.meta.main) {
  const extras = { bearing: 342, osm: 'way/23482275' }
  await saveLods('bangkok-wat-arun', 'Wat Arun', build(false), build(true), extras, 5000)
}
