/**
 * Leaning Tower of Pisa (Torre di Pisa), Piazza del Duomo, Pisa:
 * procedural, CC0-1.0, no textures.
 *   bun generators/pisa-leaning-tower.ts
 * Writes models/pisa-leaning-tower.glb (low) and
 * models/pisa-leaning-tower.detail.glb (round columns with bases and
 * capitals, impost blocks, arch soffits and back faces, the belfry's
 * corbel table, the two railings, the lozenge frames).
 *
 * Map frame: x east, y north, z up, metres. Origin: the centroid of the OSM
 * outline relation/12982355 (10.396632, 43.723007), which is the centre of
 * the tower's foot. Bearing 0. The tower is built upright about the z axis
 * and then tilted as one body by 3.97 degrees toward the south (-y) about
 * an east-west axis through its foot; the bottom ring is then dropped
 * back to y = 0, so the north side of the foot does not float. Its top
 * stands 3.9 m south of the foot, as published.
 *
 * Modelled (all real 3D): the plinth step; the ground storey's wall with 15
 * engaged columns and 15 blind round arches, a lozenge in each lunette and
 * the doorway; six open galleries (loggias) of 30 columns each, carrying 30
 * round arches in a thin outer band, in front of the inner core wall, each
 * gallery floored and roofed by the projecting cornice ring; the narrower
 * bell chamber with 12 engaged columns and 12 arches (six open bell
 * openings and six blind), its striped grey/white arch heads, the corbel
 * table and top cornice, and the terrace and top railings (detail).
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11 via the OSM API: the outline
 *   relation/12982355 (building=yes, "Torre di Pisa", height 56, area
 *   211 m2, r ~8.2 m with the plinth); the parts: cornice rings
 *   relation/3381971 (12.8-13), 3381978 (24.8-25), 3381982 (30.8-31),
 *   3381973 (35.8-36), 3381976 (47.8-48), the paired half-rings 3381972,
 *   3381979, 3381983, 3381977, 3381975, 3381980, 3381981 (gallery bands),
 *   the gallery columns relation/3382000 (30 columns, r 0.17, centres r
 *   7.65 from the axis) and the gallery imposts 3381991, 3381994, 3381996,
 *   3381999, 3382002, 3382005, the 15 ground-storey columns 3381985,
 *   3381986, 3381987 (centres r 7.65), the belfry ring 3381988 (48-55.86,
 *   outer r 6.0, inner 4.87), its cornice 3381989 (55-56, r 6.4), the belfry
 *   columns 3381984 (12) and the belfry core 3381974, and the ways
 *   way/35667218 (base plate), way/252151271 (ground storey, 13 m) and
 *   way/265415701 (building:part=no, the same footprint). All are drawn by this
 *   model and listed in `replaces`. OSM draws them upright; the lean is ours.
 * - Published (Wikipedia en/it "Torre di Pisa", fetched 2026-11): height
 *   55.86 m on the low side, 56.67 m (it: 56.70) on the high side; outer
 *   diameter at the base 15.484 m, inner 7.368 m; eight storeys; each
 *   loggia 5.82 m (10 Pisan braccia); tilt 3.97 degrees after the
 *   1993-2001 works, top 3.9 m from the vertical; lean to the south since
 *   1272 (it: "1272-1997 S").
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 PaestumPaestum, "Exterior of the Leaning Tower (Pisa) in April
 *     2024.jpg", CC BY 4.0, near-frontal from afar: storey heights (base
 *     395 px, galleries 194-206 px, belfry 240 px at ~34 px/m), the base's
 *     arches and lozenges, the belfry's arches, stripes and railings;
 *     https://commons.wikimedia.org/wiki/File:Exterior_of_the_Leaning_Tower_(Pisa)_in_April_2024.jpg
 *   2 Saffron Blaze, "The Leaning Tower of Pisa SB.jpeg", CC BY-SA 3.0, from
 *     the west-south-west with the Monti Pisani behind: the lean to the
 *     right (south), the doorway;
 *     https://commons.wikimedia.org/wiki/File:The_Leaning_Tower_of_Pisa_SB.jpeg
 *   3 José Luiz, "Loggia - Leaning Tower of Pisa - Pisa 2014.jpg", CC BY-SA
 *     3.0: the gallery bays: column, capital, impost block running back to
 *     the wall, arch band, the depth of the gallery, cornice profile;
 *     https://commons.wikimedia.org/wiki/File:Loggia_-_Leaning_Tower_of_Pisa_-_Pisa_2014.jpg
 *   4 Julian Lupyan, "Leaning Tower of Pisa, 2023.jpg", CC0: colours, the
 *     belfry's striped arches, base storey;
 *     https://commons.wikimedia.org/wiki/File:Leaning_Tower_of_Pisa,_2023.jpg
 *   5 Ingo Mehling, "Pisa - Leaning Tower.jpg", CC BY-SA 4.0 (colours);
 *     https://commons.wikimedia.org/wiki/File:Pisa_-_Leaning_Tower.jpg
 *   6 José Luiz, "Tower of Pisa from Piazza Arcivescovado - Pisa 2014.jpg",
 *     CC BY-SA 3.0 (from the north-east);
 *     https://commons.wikimedia.org/wiki/File:Tower_of_Pisa_from_Piazza_Arcivescovado_-_Pisa_2014.jpg
 *   7 PaestumPaestum, "Exterior of the Leaning Tower (Pisa) at night.jpg",
 *     CC BY 4.0 (night: the whole shaft floodlit warm white);
 *     https://commons.wikimedia.org/wiki/File:Exterior_of_the_Leaning_Tower_(Pisa)_at_night.jpg
 * - Terrain: Mapterhorn z13 only here (z14-15 404); flat (0.3 m over 30 m).
 *   Elevation 0. The tower stands in a shallow sunken ring (the 1838
 *   "catino"); not modelled.
 *
 * Numbers
 * - Published: tilt 3.97 deg south; base wall radius 7.74 (15.484 m);
 *   heights 55.86 / 56.67 m (the model gives 55.9 / 56.7 to the belfry's
 *   top cornice).
 * - Measured from OSM: 30 gallery columns and 15 ground-storey columns,
 *   centres at r 7.65; belfry r 6.0 with a 6.4 m cornice; 12 belfry columns.
 * - Measured on photo 1 (34-35 px/m at the base, scaled so the whole
 *   reaches the published height, factor ~1.05): ground storey 11.8 m
 *   (column capitals 8.2, arch tops 10.0, cornice 11.1-11.8); galleries
 *   6.1 m each (published 5.82; the photo's sum is 2.5 m short of the
 *   published height, so every storey is scaled alike); belfry 7.9 m.
 * - Estimated (photos 1, 3): gallery depth ~1.1 m (inner core wall r
 *   6.45), arch band 0.4 m thick, cornice projection 0.45 m; gallery column
 *   shafts 3.5 m, capitals 0.45; arch radius 0.55 m; base arches r 1.45;
 *   lozenges 1.6 m across; doorway 1.9 x 4.2 m on the west side.
 * - Invented: which six belfry arches are open (alternate), the exact
 *   corbel count (60 in the detail model).
 * - Simplified: no small windows in the core wall, no bell, no inlaid
 *   rosettes, no column flutes; capitals are flared blocks.
 *
 * Doubts: the lean is drawn due south (published direction S, no finer
 *   azimuth found); the doorway's side is from photo 2 (it faces the
 *   cathedral apse, west). The photo-based storey heights are scaled to the
 *   published total, so each gallery is 0.28 m taller than published.
 *
 * Night: the whole tower is floodlit warm white (photo 7); faces looking
 *   up are lit less; the bell chamber and doorway (window-2) glow, as the
 *   lit belfry does in photo 7.
 *
 * Fix pass (2026-12): the lozenges (grey square with a white one stacked on
 *   it, 0.5-1.5 cm off the lunette), the doorway (2 cm) and the belfry's
 *   grey arch heads (2 cm) flickered; the lozenge is now a grey frame round
 *   a white centre side by side, all three 0.06 m off their walls. Closed:
 *   the hollow shaft, which was open up into the bell openings' recesses
 *   (a floor under the belfry, and the terrace now runs in under the
 *   belfry's chord walls to floor the recesses); the low model's gallery
 *   ceilings (only the detail model had them); hairline slits where the
 *   first gallery's 30-bay core met the 15-bay ground storey's cornice, and
 *   where the 12-sided roof cone met the cornice ring; the low model's
 *   open capital tops.
 */
import { Part, type V3 } from './mesh'
import { finish, windowVariant } from './palette'
import { earcut, save, smooth, type XY } from './dc-wwii-memorial'
import { writeGlb } from './mesh'

const TAU = Math.PI * 2
const TILT = (3.97 * Math.PI) / 180

// Storeys (upright frame, metres from the foot).
const BASE_TOP = 11.5
const GAL = 6.05
const NGAL = 6
const BELL0 = BASE_TOP + NGAL * GAL // 47.8
const BELL_TOP = 56.3
// Radii.
const R_WALL = 7.5 // ground-storey wall
const R_COL = 7.65 // column centres, all storeys
const R_CORN = 8.15 // cornice nose
const R_CORE = 6.45 // gallery core wall
const R_BAND = 7.88 // gallery arch band, outer face
const BAND_T = 0.4
const R_BELL = 6.0
const R_BELL_CORN = 6.4

type Mat = { part: Part; material: any }

function build(detail: boolean): Mat[] {
  const marble = new Part() // white marble
  const shade = new Part() // the core wall and soffits inside the galleries
  const grey = new Part() // grey marble: lozenges, belfry stripes
  const dark = new Part() // the bell openings and the door
  const deep = new Part() // the core wall in shadow under the arches
  const lunette = shade

  const NG = 30 // gallery bays
  const NR = detail ? 60 : 30 // segments round a ring (multiple of 30 and 12)
  const ARC = detail ? 8 : 4

  /** Surface of revolution from rows [r, z]; faces to the right of travel. */
  const lathe = (p: Part, prof: XY[], n = NR, phase = 0, crease = 50) =>
    smooth(p, m => {
      const rings = prof.map(([r, z]) => Array.from({ length: n }, (_, i) => {
        const a = phase + (i / n) * TAU
        return [r * Math.cos(a), r * Math.sin(a), z] as V3
      }))
      m.loft(rings)
    }, crease)

  /** A face given in a bay's own (u, v) plane, wound to face `dir`. */
  const face = (p: Part, ring: XY[], at: (u: number, v: number) => V3, dir: V3) => {
    for (const [i, j, k] of earcut(ring)) tri(p, at(...ring[i]), at(...ring[j]), at(...ring[k]), dir)
  }
  const tri = (p: Part, a: V3, b: V3, c: V3, dir: V3) => {
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
    if (n[0] * dir[0] + n[1] * dir[1] + n[2] * dir[2] < 0) p.tri(a, c, b)
    else p.tri(a, b, c)
  }
  /** A vertical prism (polygon of `sides`) between z0 and z1 at (cx, cy). */
  const shaft = (p: Part, cx: number, cy: number, r0: number, r1: number, z0: number, z1: number, sides: number, rot: number, caps = false) => {
    const ring = (r: number, z: number) => Array.from({ length: sides }, (_, i) => {
      const a = rot + ((i + 0.5) / sides) * TAU
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] as V3
    })
    const lo = ring(r0, z0), hi = ring(r1, z1)
    if (sides > 6) smooth(p, m => m.loft([lo, hi]), 60)
    else p.loft([lo, hi])
    if (caps) { p.cap(hi, true); p.cap(lo, false) }
  }
  /** An arcade bay in the plane of the chord between two column angles. */
  const bayFrame = (a0: number, a1: number, r: number) => {
    const m = (a0 + a1) / 2, half = (a1 - a0) / 2
    const n: V3 = [Math.cos(m), Math.sin(m), 0], t: V3 = [-Math.sin(m), Math.cos(m), 0]
    const d = r * Math.cos(half), s = r * Math.sin(half)
    // (u across, v up, w inward)
    const at = (u: number, v: number, w = 0): V3 => [n[0] * (d - w) + t[0] * u, n[1] * (d - w) + t[1] * u, v]
    return { at, n, s }
  }
  /** The spandrel band over one bay: a wall with a round-arched hole. */
  const arcadeFace = (p: Part, a0: number, a1: number, r: number, zs: number, ar: number, z1: number, w = 0, inward = false) => {
    const { at, n, s } = bayFrame(a0, a1, r)
    const ring: XY[] = [[-s, zs], [-ar, zs]]
    for (let k = 1; k < ARC; k++) {
      const t = Math.PI - (Math.PI * k) / ARC
      ring.push([ar * Math.cos(t), zs + ar * Math.sin(t)])
    }
    ring.push([ar, zs], [s, zs], [s, z1], [-s, z1])
    face(p, ring, (u, v) => at(u, v, w), inward ? [-n[0], -n[1], 0] : n)
    return { at, n, s }
  }
  /** The intrados of an arch between the band's two faces. */
  const soffit = (p: Part, a0: number, a1: number, r: number, zs: number, ar: number, depth: number) => {
    const { at } = bayFrame(a0, a1, r)
    for (let k = 0; k < ARC; k++) {
      const t0 = Math.PI - (Math.PI * k) / ARC, t1 = Math.PI - (Math.PI * (k + 1)) / ARC
      const tm = (t0 + t1) / 2
      const P = (t: number, w: number) => at(ar * Math.cos(t), zs + ar * Math.sin(t), w)
      const c = at(0, zs, depth / 2), m = P(tm, depth / 2)
      quad(p, P(t0, 0), P(t1, 0), P(t1, depth), P(t0, depth), [c[0] - m[0], c[1] - m[1], c[2] - m[2]])
    }
  }
  const quad = (p: Part, a: V3, b: V3, c: V3, d: V3, dir: V3) => { tri(p, a, b, c, dir); tri(p, a, c, d, dir) }
  /** A flat annulus at z between two radii, facing up or down. */
  const annulus = (p: Part, r0: number, r1: number, z: number, up: boolean, n = NR, phase = 0) => {
    for (let i = 0; i < n; i++) {
      const a = phase + (i / n) * TAU, b = phase + ((i + 1) / n) * TAU
      const P = (r: number, t: number): V3 => [r * Math.cos(t), r * Math.sin(t), z]
      quad(p, P(r0, a), P(r1, a), P(r1, b), P(r0, b), [0, 0, up ? 1 : -1])
    }
  }

  // ------------------------------------------------------------ the foot
  // The plinth: a low step round the foot.
  lathe(marble, detail ? [[8.15, 0], [8.15, 0.35], [7.95, 0.35], [7.95, 0.7], [R_WALL, 0.7]] : [[8.1, 0], [8.1, 0.7], [R_WALL, 0.7]], NR, 0)

  // ------------------------------------------------------------ ground storey
  {
    const N = 15, ZS = 8.0, AR = 1.45, AT = ZS + AR // arch top 9.65
    const step = TAU / N
    // Column k stands at angle k*step + PH; the doorway bay faces west.
    const PH = Math.PI - step / 2 // bay 0 is centred on west (angle pi)
    // The wall is faceted bay by bay, so each bay's lunette is a plane.
    lathe(marble, [[R_WALL, 0.7], [R_WALL, ZS]], N, PH)
    // The lunettes behind the arches, in the arches' shadow.
    lathe(lunette, [[R_WALL, ZS], [R_WALL, 10.8]], N, PH)
    // Blind arcade: a shallow band standing 0.18 m off the wall, with
    // the arches cut into it, so the lunettes read as recesses.
    for (let k = 0; k < N; k++) {
      const a0 = PH + k * step, a1 = a0 + step
      const RF = R_WALL + 0.2
      arcadeFace(marble, a0, a1, RF, ZS, AR, 10.8)
      if (detail) soffit(marble, a0, a1, RF, ZS, AR, 0.2)
      // The lozenge in the lunette: a grey frame (square on its corner)
      // round a white centre, side by side one layer (0.06 m) off the
      // lunette, not stacked on each other.
      const { at, n } = bayFrame(a0, a1, R_WALL)
      const L1 = -0.06
      const h = 0.85, cz = ZS + 0.72, h2 = 0.5
      const L: XY[] = [[0, cz - h], [h, cz], [0, cz + h], [-h, cz]]
      const I: XY[] = [[0, cz - h2], [h2, cz], [0, cz + h2], [-h2, cz]]
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4
        quad(grey, at(...L[i], L1), at(...L[j], L1), at(...I[j], L1), at(...I[i], L1), n)
      }
      face(marble, I, (u, v) => at(u, v, L1), n)
      // The doorway, on the west, under the bay-0 arch.
      if (k === 0) {
        const D: XY[] = [[-0.95, 0.7], [0.95, 0.7], [0.95, 4.2]]
        for (let j = 1; j < ARC; j++) { const t = (Math.PI * j) / ARC; D.push([0.95 * Math.cos(t), 4.2 + 0.95 * Math.sin(t)]) }
        D.push([-0.95, 4.2])
        face(dark, D, (u, v) => at(u, v, L1), n)
      }
      // The engaged column at the bay's start: shaft, capital, base.
      const ca = a0, cx = R_COL * Math.cos(ca), cy = R_COL * Math.sin(ca)
      if (detail) {
        shaft(marble, cx, cy, 0.42, 0.42, 0.7, 1.2, 12, ca, false)
        shaft(marble, cx, cy, 0.36, 0.33, 1.2, ZS - 0.55, 12, ca, false)
        shaft(marble, cx, cy, 0.33, 0.5, ZS - 0.55, ZS, 12, ca, true)
      } else {
        shaft(marble, cx, cy, 0.4, 0.34, 0.7, ZS - 0.55, 6, ca, false)
        shaft(marble, cx, cy, 0.34, 0.5, ZS - 0.55, ZS, 6, ca, true) // capped
      }
    }
    // The cornice over the ground storey: the floor of the first gallery.
    lathe(marble, [[R_WALL + 0.2, 10.8], [R_CORN - 0.05, 11.0], [R_CORN, BASE_TOP - 0.12], [R_CORN - 0.1, BASE_TOP], [R_CORE, BASE_TOP]], NR, PH)
  }

  // ------------------------------------------------------------ galleries
  const gstep = TAU / NG
  const GPH = Math.PI - gstep / 2
  for (let g = 0; g < NGAL; g++) {
    const z0 = BASE_TOP + g * GAL // floor
    const ztop = z0 + GAL // top of this gallery's cornice
    const zc = ztop - 0.55 // cornice underside
    const zs = z0 + 4.3 // arch springing (top of the impost)
    const ar = 0.62
    // The core wall, shaded, and the gallery ceiling.
    // The core wall: lit below, in the shadow of the arches and the
    // cornice above (photos 1, 3), which is what makes the arcade read.
    // (the first gallery's core reaches down into the ground storey's
    // cornice: that ring is phased with the 15 bays, and its inner edge
    // left hairline slits against the 30-bay core)
    lathe(shade, [[R_CORE, g === 0 ? z0 - 0.7 : z0], [R_CORE, zs - 0.5]], NR, GPH)
    lathe(deep, [[R_CORE, zs - 0.5], [R_CORE, zc]], NR, GPH)
    // The gallery's ceiling (both levels: the low model's was open, and
    // the cornice ring could be seen through from below).
    annulus(deep, R_CORE, R_BAND - BAND_T, zc, false, NR, GPH)
    // Under the belfry: a floor closing the hollow shaft, which was open up
    // into the bell openings' recesses.
    if (g === NGAL - 1) annulus(shade, 0.01, R_CORE, zc, true, NR, GPH)
    for (let k = 0; k < NG; k++) {
      const a0 = GPH + k * gstep, a1 = a0 + gstep
      if (!detail) {
        // Low model: the band and its columns as one arcade wall, piers
        // where the columns and imposts stand, open arches between.
        const { at, n, s: hs } = bayFrame(a0, a1, R_BAND)
        const ring: XY[] = [[-hs, z0], [-ar, z0], [-ar, zs]]
        for (let k = 1; k < ARC; k++) { const t = Math.PI - (Math.PI * k) / ARC; ring.push([ar * Math.cos(t), zs + ar * Math.sin(t)]) }
        ring.push([ar, zs], [ar, z0], [hs, z0], [hs, zc], [-hs, zc])
        face(marble, ring, (u, v) => at(u, v, 0), n)
        continue
      }
      arcadeFace(marble, a0, a1, R_BAND, zs, ar, zc)
      {
        arcadeFace(marble, a0, a1, R_BAND, zs, ar, zc, BAND_T, true)
        soffit(deep, a0, a1, R_BAND, zs, ar, BAND_T)
        // The band's underside between arches (over the impost).
        const { at } = bayFrame(a0, a1, R_BAND)
        const { s } = bayFrame(a0, a1, R_BAND)
        for (const [u0, u1] of [[-s, -ar], [ar, s]]) quad(shade, at(u0, zs, 0), at(u1, zs, 0), at(u1, zs, BAND_T), at(u0, zs, BAND_T), [0, 0, -1])
      }
      // Column at angle a0.
      const cx = R_COL * Math.cos(a0), cy = R_COL * Math.sin(a0)
      if (detail) {
        shaft(marble, cx, cy, 0.27, 0.27, z0, z0 + 0.22, 8, a0, false) // base
        shaft(marble, cx, cy, 0.19, 0.17, z0 + 0.22, zs - 0.62, 10, a0, false) // shaft
        shaft(marble, cx, cy, 0.18, 0.3, zs - 0.62, zs - 0.2, 8, a0, false) // capital
        // The impost block: a slab from the capital back to the core wall.
        const n: V3 = [Math.cos(a0), Math.sin(a0), 0], t: V3 = [-Math.sin(a0), Math.cos(a0), 0]
        const P = (r: number, u: number, z: number): V3 => [n[0] * r + t[0] * u, n[1] * r + t[1] * u, z]
        const ri = R_CORE, ro = R_COL + 0.3, hw = 0.26
        const z1 = zs - 0.2, z2 = zs
        quad(marble, P(ro, -hw, z1), P(ro, hw, z1), P(ro, hw, z2), P(ro, -hw, z2), n)
        quad(marble, P(ri, -hw, z1), P(ro, -hw, z1), P(ro, -hw, z2), P(ri, -hw, z2), [-t[0], -t[1], 0])
        quad(marble, P(ro, hw, z1), P(ri, hw, z1), P(ri, hw, z2), P(ro, hw, z2), t)
        quad(marble, P(ri, -hw, z1), P(ri, hw, z1), P(ro, hw, z1), P(ro, -hw, z1), [0, 0, -1])
      } else {
        shaft(marble, cx, cy, 0.22, 0.22, z0, zs, 4, a0, false)
      }
    }
    // The cornice ring over the gallery (the next floor, or the terrace).
    // Under the belfry the terrace runs in under the bell chamber's chord
    // walls to its dark core, flooring the bell openings' recesses (with
    // the belfry's 12 bays on a 30- or 60-sided ring it left a slit).
    const rin = g === NGAL - 1 ? 4.8 : R_CORE
    lathe(marble, detail
      ? [[R_BAND, zc], [R_CORN - 0.05, zc + 0.2], [R_CORN, ztop - 0.12], [R_CORN - 0.1, ztop], [rin, ztop]]
      : [[R_BAND, zc], [R_CORN, zc + 0.25], [R_CORN, ztop], [rin, ztop]], NR, GPH)
  }

  // ------------------------------------------------------------ belfry
  {
    const N = 12, step = TAU / N, PH = Math.PI - step / 2
    const z0 = BELL0, zs = z0 + 4.6, ar = 1.05, zTopWall = BELL_TOP - 0.85
    // The core (the bell chamber's inner wall), dark in the open arches.
    lathe(dark, [[4.9, z0], [4.9, zs + ar + 0.2]], detail ? 24 : 12, PH)
    for (let k = 0; k < N; k++) {
      const a0 = PH + k * step, a1 = a0 + step
      const open = k % 2 === 0
      const { at, n } = arcadeFace(marble, a0, a1, R_BELL, zs, ar, zTopWall)
      // Under the arch: an open bell opening shows the dark chamber; a
      // blind one is a shallow marble recess.
      const back = open ? 0.9 : 0.25
      const R: XY[] = [[-ar, z0], [ar, z0], [ar, zs]]
      for (let j = 1; j < ARC; j++) { const t = (Math.PI * j) / ARC; R.push([ar * Math.cos(t), zs + ar * Math.sin(t)]) }
      R.push([-ar, zs])
      face(open ? dark : shade, R, (u, v) => at(u, v, back), n)
      soffit(open ? dark : shade, a0, a1, R_BELL, zs, ar, back)
      // Jambs of the recess.
      for (const s of [-1, 1]) {
        const o = at(0, z0, 0), e = at(s * ar, z0, 0)
        quad(open ? dark : shade, at(s * ar, z0, 0), at(s * ar, zs, 0), at(s * ar, zs, back), at(s * ar, z0, back), [o[0] - e[0], o[1] - e[1], 0])
      }
      // The piers either side of the opening, flush with the wall.
      const { s } = bayFrame(a0, a1, R_BELL)
      for (const [u0, u1] of [[-s, -ar], [ar, s]]) face(marble, [[u0, z0], [u1, z0], [u1, zs], [u0, zs]], (u, v) => at(u, v, 0), n)
      // Striped arch head: a grey band ring round the arch (the green-grey
      // and white voussoirs read as one grey band at map distance).
      const H: XY[] = []
      const ro = ar + 0.45
      for (let j = 0; j <= ARC; j++) { const t = Math.PI - (Math.PI * j) / ARC; H.push([ro * Math.cos(t), zs + ro * Math.sin(t)]) }
      for (let j = ARC; j >= 0; j--) { const t = Math.PI - (Math.PI * j) / ARC; H.push([ar * Math.cos(t), zs + ar * Math.sin(t)]) }
      face(grey, H, (u, v) => at(u, v, -0.06), n) // one layer off the wall
      // Engaged column at a0.
      const cx = (R_BELL + 0.12) * Math.cos(a0), cy = (R_BELL + 0.12) * Math.sin(a0)
      shaft(marble, cx, cy, 0.24, 0.22, z0, zs - 0.4, detail ? 10 : 4, a0, false)
      shaft(marble, cx, cy, 0.22, 0.36, zs - 0.4, zs, detail ? 8 : 4, a0, true)
    }
    // Grey band under the top cornice (the striped frieze), then the cornice.
    lathe(grey, [[R_BELL + 0.005, zTopWall - 0.55], [R_BELL + 0.005, zTopWall]], NR, PH)
    lathe(marble, [[R_BELL, zTopWall], [R_BELL_CORN, zTopWall + 0.35], [R_BELL_CORN, BELL_TOP - 0.1], [R_BELL_CORN - 0.1, BELL_TOP], [4.6, BELL_TOP], [4.6, BELL_TOP - 0.6]], NR, PH)
    // The roof of the bell chamber, a low cone inside the parapet.
    // (as many sides as the cornice ring it meets, so no slit between them)
    lathe(shade, [[4.6, BELL_TOP - 0.6], [0.01, BELL_TOP + 0.3]], NR, PH)
    if (detail) {
      // Corbel table under the cornice: small blocks round the wall.
      const NC = 60
      for (let k = 0; k < NC; k++) {
        const a = PH + ((k + 0.5) / NC) * TAU
        shaft(marble, R_BELL * Math.cos(a), R_BELL * Math.sin(a), 0.14, 0.14, zTopWall - 0.55, zTopWall, 4, a + Math.PI / 4, true)
      }
      // Railings: the terrace round the belfry's foot and the top.
      for (const [r, z0r, h, n] of [[R_CORN - 0.2, BELL0, 1.1, 72], [R_BELL_CORN - 0.15, BELL_TOP, 1.1, 48]] as [number, number, number, number][]) {
        for (let k = 0; k < n; k++) {
          const a = (k / n) * TAU
          shaft(grey, r * Math.cos(a), r * Math.sin(a), 0.04, 0.04, z0r, z0r + h, 4, a, false)
        }
        // The rail: a thin band.
        lathe(grey, [[r + 0.04, z0r + h - 0.08], [r + 0.04, z0r + h]], 48, 0)
        lathe(grey, [[r - 0.04, z0r + h], [r - 0.04, z0r + h - 0.08]], 48, 0)
      }
    }
  }

  // ------------------------------------------------------------ the lean
  // Tilt every part as one body about the east-west axis through the foot,
  // toward the south (-y in the map frame); stored positions are glTF
  // (x, z, -y). Points on the foot (z = 0) are put back on the ground.
  const c = Math.cos(TILT), s = Math.sin(TILT)
  for (const p of [marble, shade, grey, dark, deep]) {
    for (let i = 0; i < p.pos.length; i += 3) {
      const x = p.pos[i], z = p.pos[i + 1], y = -p.pos[i + 2]
      // Below 2 m the foot is sheared back level, so the plinth meets the
      // ground all round instead of digging in on the south side.
      const ny = y * c - z * s, nz = y * s + z * c - y * s * Math.max(0, 1 - z / 2)
      p.pos[i + 1] = nz; p.pos[i + 2] = -ny
      const nx = p.nrm[i], nzz = p.nrm[i + 1], nyy = -p.nrm[i + 2]
      p.nrm[i + 1] = nyy * s + nzz * c; p.nrm[i + 2] = -(nyy * c - nzz * s)
      void nx; void x
    }
  }

  // Floodlight: the whole shaft washed warm white; faces looking up less.
  const lit = (k: number) => (_p: V3, n: V3) => k * (n[2] > 0.7 ? 0.45 : 1)
  return [
    // Colours from photos 1, 4, 5: weathered white marble with a faint
    // warm-grey cast; the gallery interiors in shade; grey-green marble
    // in the lozenges and belfry stripes; the dark bell chamber.
    { part: marble, material: { ...finish('pisa-marble', 0xebe6dc), floodlight: lit(1) } },
    { part: shade, material: { ...finish('pisa-marble-shade', 0xd3cdc2), floodlight: lit(0.6) } },
    { part: grey, material: { ...finish('pisa-grey-marble', 0x9c9f98), floodlight: lit(0.8) } },
    // The bell chamber is lit from inside at night (photo 7): a window.
    { part: dark, material: windowVariant(2, 0x5a5751) },
    { part: deep, material: { ...finish('pisa-marble-shadow', 0x868178), floodlight: lit(0.4) } },
  ].filter(m => m.part.triangles > 0)
}

const low = build(false)
console.log(Object.fromEntries(low.map(m => [m.material.name, m.part.triangles])))
await save('pisa-leaning-tower', 'Leaning Tower of Pisa', low, { bearing: 0, osm: 'relation/12982355' }, 6500)
{
  const parts = build(true)
  const tris = parts.reduce((n, m) => n + m.part.triangles, 0)
  if (tris > 40000) throw new Error(`detail budget exceeded: ${tris}`)
  const glb = writeGlb('Leaning Tower of Pisa (detail)', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 0, osm: 'relation/12982355' })
  if (glb.length > 1.5 * 1024 * 1024) throw new Error(`detail file budget exceeded: ${glb.length}`)
  const out = new URL('../models/pisa-leaning-tower.detail.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
