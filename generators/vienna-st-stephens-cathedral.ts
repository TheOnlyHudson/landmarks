/**
 * St. Stephen's Cathedral (Stephansdom, Dom- und Metropolitankirche
 * St. Stephan), Vienna — procedural, CC0-1.0, no textures.
 * bun generators/vienna-st-stephens-cathedral.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/vienna-st-stephens-cathedral.glb, the low model (≤ 6,500
 *   triangles): the hall nave under its steep hipped roof with the glazed
 *   tile pattern drawn as broad coloured panels (zigzag chevron bands and a
 *   band of lozenges on the long slopes, a lozenge lattice on the choir and
 *   the chapels, the double-headed eagle on the choir's south slope and the
 *   two eagles on its north slope), the lower choir with its three apses,
 *   the 136.4 m South Tower stepping in through four square stages to an
 *   octagon and the needle spire, with pinnacles at every set-back and
 *   wimpergs round the belfry, the unfinished North Tower with its
 *   Renaissance cupola, the Romanesque west front with the Giant's Door
 *   porch, the west window and roundels, the two Heathen Towers with their
 *   octagons and stone spires, the corner chapels, the traceried gables
 *   along both sides of the nave with pinnacles between them, buttresses,
 *   tall lancets and the low annexes.
 * - models/vienna-st-stephens-cathedral.detail.glb (≤ 40,000 triangles,
 *   kept under 1.5 MB), drawn from zoom 16: the same, with window frames,
 *   mullions and head tracery, crockets up the spires, pierced eave
 *   balustrades, the stepped archivolts of the Giant's Door, the gables'
 *   tracery, and finials.
 *
 * Frame: built turned to the church's axis. The nave's long walls run at
 * 125.2° true (OSM way/664194118 edges), so the placement bearing is 35.2:
 * +x is the axis towards the choir (east-south-east), +y liturgical north,
 * z up, metres. Origin = area centroid of the OSM outline way/212496461
 * (lng 16.3731662, lat 48.2084813). The axis runs at y = -0.75.
 *
 * Evidence
 * - OSM way/212496461 (building=cathedral) and its parts, in this frame:
 *   nave roof way/664194118 (x -36.7..18.5, y -19.4..17.7, 60 m, roof 38),
 *   its west end over the front way/665015831 / 665015832 (to x -48.8),
 *   the choir way/664361943 (to x 41.9, 48 m, roof 26) and its apses
 *   way/664428494..664431658 (to x 55.2), the South Tower's stages
 *   way/664607078 (31 m, 19.8 x 18.7), way/664607077 (46), way/664607075
 *   (61), way/664607076 (76) and spire way/252281935 (138, pyramidal 46),
 *   the North Tower way/664607080 (36), way/664607079 (53) and its cupola
 *   way/664194115 (68, dome 5), the Heathen Towers way/664084521 (65.3)
 *   and way/664084522 (66.3, spire roofs 19 m), the west front centre
 *   way/664194124 (31), the corner chapels way/664194119 / 664194120
 *   (40, roofs 18), the nave gables way/664610109..664610119 (36, roof 8),
 *   the buttresses (22) and the low annexes and chapels (4–15 m).
 *   © OpenStreetMap contributors, ODbL.
 * - Published (Wikipedia "St. Stephen's Cathedral, Vienna"): South Tower
 *   136.44 m, North Tower 68.3 m, roof 111 m long covered with 230,000
 *   glazed tiles, the double-headed eagle (1831) on the south side of the
 *   choir roof, the arms of Austria and Vienna (1950) on the north side.
 * - Photos (Wikimedia Commons), each looked at beside renders:
 *   "Wien - Stephansdom (1).JPG" (C.Stadler/Bwag, CC BY-SA 4.0: from the
 *     south-west and high: west front, Heathen Towers, the corner chapel's
 *     roof, the south slope's chevrons and lozenge band, the South Tower),
 *   "Wien - Stephansdom (2).JPG" (C.Stadler/Bwag, CC BY-SA 4.0: the choir
 *     from the north-east: apses, choir roof lozenges and the two eagles,
 *     the North Tower's cupola, the nave roof's east hip),
 *   "Wien - Stephansdom (3).JPG" (C.Stadler/Bwag, CC BY-SA 4.0: the west
 *     front frontal, used rectified for its heights),
 *   "St. Stephen's cathedral, Vienna, from Hotel Lamée.jpg" (Herzi Pinki,
 *     CC BY-SA 4.0: the whole north side, high: the North Tower in front
 *     of the nave, the north slope's chevrons and lozenge band, gables),
 *   "Structures roofs St Stephen's cathedral Vienna modifié-2.jpg"
 *     (derivative from Jebulon, CC0: the south gables, pinnacles and
 *     chevrons close up),
 *   "Stephansdom, Dach.jpg" (Diana Ringo, CC BY-SA 3.0 at: the
 *     double-headed eagle and its plain field and lozenge border),
 *   "Wien - Stephansplatz - View East on Stephansdom - Südturm 136,4 m
 *     high.jpg" (Txllxt TxllxT, CC BY-SA 4.0: the south side and tower),
 *   "Stephansdom Nordturm 01.JPG" (Uoaei1, CC BY-SA 3.0: the North Tower),
 *   "Stephansdom, Westportal, Wien.jpg" (Peter Ettel, CC BY-SA 3.0: the
 *     Heathen Towers' octagons and the front's corner).
 *
 * Numbers. Published: South Tower 136.4, North Tower 68.3. OSM: eaves 22
 * (roof heights subtracted from part heights), nave ridge 60, choir ridge
 * 48, the South Tower's stage tops 31 / 46 / 61 / 76 and spire foot 92,
 * the North Tower's 36 / 53, the Heathen Towers 65.3 / 66.3. Measured from
 * the rectified west-front photo (17.4 px/m from the Heathen Towers'
 * height): the Giant's Door porch to 12.5, the portal arch to 10, the west
 * window 14–31, the front's balustrade 33–34.5, the Heathen Towers'
 * octagons 33–50.5 with the gallery to 51.9 and stone spires above, the
 * corner chapels' eaves 25. Estimated from the photos: the South Tower's
 * octagon 76–92 with wimpergs to 96, the belfry wimpergs to 84, the
 * pinnacles 7–9 m above each set-back; the North Tower cupola's drum
 * 53–61, bell dome 62–66.5; the gables' apexes 36 (OSM); the tile
 * pattern's scale (chevron period 8 m, stripes 1.4 m, lozenges 3.2 x 2.6 m,
 * the south eagle's span 15 m).
 *
 * Colours, from the daylight photos, pulled to the palette: sandstone
 * 0xcfc4ad (cleaned west front pale grey-beige, the towers darker where
 * weathered); the roof's tile field silver-grey 0xbcc2c5; its pattern green
 * 0x6f9870, gold 0xd6b55a and dark slate 0x4e5560 (the eagles, the dark
 * chevrons and lozenges, the doors); windows the palette slate. The white
 * tiles between the chevrons are the light field showing through.
 *
 * Doubts: the pattern is drawn at the right scale and layout but not tile
 * for tile; the 1831 and 1950 dates and the shields are left out of the
 * eagles. The South Tower's ornament is reduced to the pinnacles and
 * wimpergs that make its outline. The low annexes on the north and south
 * sides are simplified boxes at their OSM heights. The north side's
 * buttress rhythm is taken from the south's.
 *
 * Night: the cathedral is floodlit: stone carries _FLOODLIGHT, tops dimmer;
 * the windows glow; roofs stay dark.
 *
 * Fix pass (2026-12, flicker): the South Tower octagon's eight windows lie
 * on the taper's sloped faces, 0.06 m off (on a vertical plane they cut
 * through the faces); the nave's cross roofs run 0.15 m under their gables'
 * sloped edges (they lay in the same plane); on the choir roof a lozenge is
 * left out wherever any of it would lie on an eagle's light field (tested
 * by its centre only, edge lozenges overlapped the field in one plane), so
 * a thin green margin now frames each field. A degenerate closing triangle
 * on the choir roof is gone.
 */
import { Part, cross, sub, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import {
  archPts, archRise, at, box, fanPlane, lancet, lathe, obox, pinnacle, prism, qf, railing, tf, tubePath, writeModel,
  type P2, type PF, type XY,
} from './prague-st-vitus-cathedral'

const D2R = Math.PI / 180
const Y0 = -0.75 // the axis
const EAVE = 22
const NAVE_X0 = -48.8, NAVE_X1 = 18.5 // the nave roof's west and east eave ends
const NAVE_WALL_X0 = -36.7
const YS = -19.1, YN = 17.6 // nave outer walls
const RIDGE = 60
const CHOIR_RIDGE = 48
const CYS = -18.7, CYN = 17.5 // choir walls
const ST: XY = [7.0, -24.9] // South Tower centre
const NT: XY = [7.4, 25.6] // North Tower centre
const HT_X = -45.9, HT_DY = 9.6 // Heathen Towers
const FRONT_X = -50.1, FRONT_TOP = 33

type Mats = { stone: Part; win: Part; tile: Part; green: Part; gold: Part; dark: Part; D: boolean }

const face = (o: XY, n: XY, z = 0): PF => ({ o: [o[0], o[1], z], u: [-n[1], n[0], 0], n: [n[0], n[1], 0] })
const norm = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const addv = (a: V3, b: V3, s = 1): V3 => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s]

// ---------------------------------------------------------------------------
// Painted roof faces: a planar face in its own (s along the eave, t up the
// slope) coordinates, with coloured convex panels laid on it.

type Ov = { mat: keyof Omit<Mats, 'D'>; poly: P2[] }
/** The choir's lozenges on its green field: dark, gold and light in turn. */
const LOZ: Ov['mat'][] = ['dark', 'gold', 'tile']

/** Clip a convex polygon by a convex polygon (Sutherland–Hodgman), both CCW. */
function clip(subject: P2[], clipper: P2[]): P2[] {
  let out = subject
  for (let i = 0; i < clipper.length && out.length; i++) {
    const A = clipper[i], B = clipper[(i + 1) % clipper.length]
    const inside = (p: P2) => (B[0] - A[0]) * (p[1] - A[1]) - (B[1] - A[1]) * (p[0] - A[0]) >= -1e-9
    const isect = (p: P2, q: P2): P2 => {
      const a1 = B[1] - A[1], b1 = A[0] - B[0], c1 = a1 * A[0] + b1 * A[1]
      const a2 = q[1] - p[1], b2 = p[0] - q[0], c2 = a2 * p[0] + b2 * p[1]
      const det = a1 * b2 - a2 * b1
      return [(b2 * c1 - b1 * c2) / det, (a1 * c2 - a2 * c1) / det]
    }
    const inp = out
    out = []
    for (let k = 0; k < inp.length; k++) {
      const P = inp[k], Q = inp[(k + 1) % inp.length]
      const pi = inside(P), qi = inside(Q)
      if (pi) out.push(P)
      if (pi !== qi) out.push(isect(P, Q))
    }
  }
  return out
}
const area2 = (r: P2[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
const ccw2 = (r: P2[]) => (area2(r) < 0 ? [...r].reverse() : r)

/**
 * A roof face (convex, planar) with an eave from e0 to e1, painted with the
 * panels `pattern` returns for its (s, t) extent.
 */
function paintFace(m: Mats, verts: V3[], e0: V3, e1: V3, pattern: (s0: number, s1: number, T: number) => Ov[], base: Ov['mat'] | 'none' = 'tile') {
  const u = norm(sub(e1, e0))
  let n = norm(cross(sub(verts[1], verts[0]), sub(verts[2], verts[0])))
  if (n[2] < 0) n = [-n[0], -n[1], -n[2]]
  let w = norm(cross(n, u))
  if (w[2] < 0) w = [-w[0], -w[1], -w[2]]
  const to2 = (p: V3): P2 => { const d = sub(p, e0); return [dot(d, u), dot(d, w)] }
  const to3 = (q: P2, off: number): V3 => addv(addv(addv(e0, u, q[0]), w, q[1]), n, off)
  const poly = ccw2(verts.map(to2))
  if (base !== 'none') for (let i = 1; i < poly.length - 1; i++) tf(m[base], to3(poly[0], 0), to3(poly[i], 0), to3(poly[i + 1], 0), n)
  const off = base === 'none' ? 0.11 : 0.06
  const s0 = Math.min(...poly.map((q) => q[0])), s1 = Math.max(...poly.map((q) => q[0])), T = Math.max(...poly.map((q) => q[1]))
  for (const ov of pattern(s0, s1, T)) {
    const c = clip(ccw2(ov.poly), poly)
    if (c.length < 3 || Math.abs(area2(c)) < 0.02) continue
    for (let i = 1; i < c.length - 1; i++) tf(m[ov.mat], to3(c[0], off), to3(c[i], off), to3(c[i + 1], off), n)
  }
}

/** Zigzag chevron stripes: units of (stripe a, gap, stripe b, gap) between t0 and t1. */
function chevrons(s0: number, s1: number, t0: number, t1: number, a: Ov['mat'], b: Ov['mat'], P = 10, A = 3.6, h = 1.9): Ov[] {
  const out: Ov[] = []
  const unit = 2 * h + 1.6
  const k0 = Math.floor((s0 - P) / (P / 2)), k1 = Math.ceil((s1 + P) / (P / 2))
  const zig = (k: number) => (k % 2 === 0 ? 0 : A) // the line's offset at s = k * P / 2
  for (let base = t0, j = 0; base + h <= t1 - A + 0.01; base += unit / 2, j++) {
    const mat = j % 2 === 0 ? a : b
    for (let k = k0; k < k1; k++) {
      const sa = (k * P) / 2, sb = ((k + 1) * P) / 2
      const ya = base + zig(Math.abs(k)), yb = base + zig(Math.abs(k + 1))
      out.push({ mat, poly: [[sa, ya], [sb, yb], [sb, yb + h], [sa, ya + h]] })
    }
  }
  return out
}

/** A band of lozenges between t0 and t1, alternating materials. */
function lozengeBand(s0: number, s1: number, t0: number, t1: number, mats: Ov['mat'][], W = 4): Ov[] {
  const out: Ov[] = []
  const tm = (t0 + t1) / 2, hw = W / 2 - 0.25, hh = (t1 - t0) / 2 - 0.15
  let j = 0
  for (let s = Math.floor(s0 / W) * W + W / 2; s < s1 + W; s += W, j++) {
    out.push({ mat: mats[((j % mats.length) + mats.length) % mats.length], poly: [[s, tm - hh], [s + hw, tm], [s, tm + hh], [s - hw, tm]] })
  }
  return out
}

/** A lattice of lozenges in a cycle of colours ('tile' cells are left bare); `skip` keeps a field clear. */
function lattice(s0: number, s1: number, t0: number, t1: number, cycle: Ov['mat'][], W = 3.2, H = 2.6, skip?: (s: number, t: number) => boolean): Ov[] {
  const out: Ov[] = []
  let r = 0
  for (let t = t0 + H / 2; t < t1; t += H / 2, r++) {
    const off = r % 2 === 0 ? 0 : W / 2
    let c = 0
    for (let s = Math.floor(s0 / W) * W + off; s < s1 + W; s += W, c++) {
      const mat = cycle[(c + r * 2) % cycle.length]
      if (skip?.(s, t)) continue
      const hw = W / 2 - 0.2, hh = H / 2 - 0.16
      out.push({ mat, poly: [[s, t - hh], [s + hw, t], [s, t + hh], [s - hw, t]] })
    }
  }
  return out
}

/** A heraldic eagle (double-headed or single), convex pieces in its own unit frame, scaled about (cs, ct). */
function eagle(cs: number, ct: number, sc: number, double: boolean): Ov[] {
  const pieces: P2[][] = [
    [[-1.2, 2], [1.2, 2], [1.4, -1], [0.6, -3], [-0.6, -3], [-1.4, -1]], // body
    [[-0.8, -3], [0.8, -3], [1.7, -4.9], [-1.7, -4.9]], // tail
  ]
  for (const s of [-1, 1]) {
    const M = (q: P2[]) => q.map(([x, y]) => [x * s, y] as P2)
    pieces.push(M([[-1.2, 1.9], [-6.6, 4.6], [-7.1, 1.5], [-1.4, 0.2]]))
    pieces.push(M([[-1.4, 0.2], [-7.1, 1.5], [-5.2, -2.2], [-1.4, -1.2]]))
    pieces.push(M([[-1.3, -2.3], [-0.6, -2.6], [-1.6, -3.9], [-2.4, -3.4]])) // talons
    if (double) {
      pieces.push(M([[-0.7, 1.9], [-0.1, 2.0], [-1.6, 4.3], [-2.3, 3.8]]))
      pieces.push(M([[-2.5, 3.6], [-1.3, 4.4], [-1.9, 5.1], [-3.0, 4.5]]))
    }
  }
  if (!double) {
    pieces.push([[-0.5, 2.0], [0.5, 2.0], [0.6, 3.6], [-0.6, 3.6]])
    pieces.push([[-0.6, 3.5], [1.2, 3.9], [0.9, 4.7], [-0.4, 4.6]])
  }
  const out: Ov[] = pieces.map((q) => ({ mat: 'dark' as const, poly: q.map(([x, y]) => [cs + x * sc, ct + y * sc] as P2) }))
  // the crown
  const crown: P2[] = double ? [[-1.0, 4.7], [1.0, 4.7], [1.3, 6.2], [-1.3, 6.2]] : [[-0.6, 4.9], [0.6, 4.9], [0.8, 5.8], [-0.8, 5.8]]
  out.push({ mat: 'gold', poly: crown.map(([x, y]) => [cs + x * sc, ct + y * sc] as P2) })
  return out
}

// ---------------------------------------------------------------------------

function build(detail: boolean) {
  const D = detail
  const m: Mats = { stone: new Part(), win: new Part(), tile: new Part(), green: new Part(), gold: new Part(), dark: new Part(), D }
  const { stone, win, tile, gold, dark } = m
  const parts = [stone, win, tile, m.green, gold, dark]
  let last = 0
  const mark = (label: string) => {
    const t = parts.reduce((s, q) => s + q.triangles, 0)
    if (process.env.DEBUG) console.log(label.padEnd(16), t - last)
    last = t
  }

  // =========================================================================
  // Nave: the hall's walls, buttresses, lancets, gables and pinnacles.
  box(stone, NAVE_WALL_X0, NAVE_X1, YS, YN, 0, EAVE, false)
  const NAVE_BAYS = [-36.7, -27.3, -18.0, -8.4, 1.5] // buttress lines; the towers stand east of -2.7
  const GABLES = [-32.0, -22.65, -13.2, -3.45]
  for (const [y, s] of [[YS, -1], [YN, 1]] as [number, number][]) {
    const F = face([0, y], [0, s])
    // buttresses with pinnacles over the eave
    for (const x of NAVE_BAYS.slice(1, 4)) {
      const a = s < 0 ? x : -x
      obox(stone, [x, y + s * 1.0], [1, 0], 0.75, 1.0, 0, EAVE - 1.5, true)
      pinnacle(stone, [x, y + s * 0.6], [1, 0], 0.55, 0.55, EAVE - 1.5, 27.5, 32.5, D)
      void a
    }
    // tall lancets, one per bay west of the towers
    for (let i = 0; i < 4; i++) {
      const xc = (NAVE_BAYS[i] + NAVE_BAYS[i + 1]) / 2, w = 3.4
      if (xc > -4) continue
      const a = s < 0 ? xc : -xc
      lancet(win, D ? stone : null, F, a - w / 2, a + w / 2, 5.0, 18.5, { detail: D, lights: 2, k: 0.8, frame: 0.2, depth: 0.3 })
    }
    // the traceried gables over each bay, with a short cross roof behind
    for (const xc of GABLES) {
      const hw = 4.1, zb = EAVE, zt = 36
      const a = s < 0 ? xc : -xc
      gable(m, F, a, hw, zb, zt, 0.35, D)
      // cross roof from the gable back into the main roof (meets it near |y - Y0| = 11.6)
      const yIn = Y0 + s * (18.4 - (zt - EAVE) / (38 / 18.4)) - s * 0.8
      const yOut = y + s * 0.05
      for (const side of [-1, 1]) {
        const xe = xc + side * hw
        // 0.15 m under the gable's sloped edges (it lay in their plane and flickered with them)
        const dz = -0.15
        qf(m.tile, [xe, yOut, zb + dz], [xe, yIn, zb + dz], [xc, yIn, zt + dz], [xc, yOut, zt + dz], [side * (zt - zb), 0, hw])
      }
    }
  }
  // the hall's east wall between the towers and the choir is inside; the eave balustrade
  if (D) {
    railing(stone, [[NAVE_WALL_X0, YS - 0.15], [-2.7, YS - 0.15]], EAVE, 1.0, 0.25, true, 1.0)
    railing(stone, [[NAVE_WALL_X0, YN + 0.15], [-2.5, YN + 0.15]], EAVE, 1.0, 0.25, true, 1.0)
  }
  mark('nave walls')

  // =========================================================================
  // The nave roof: hipped, painted.
  {
    const hr = (RIDGE - EAVE) / (YN - Y0) // pitch
    const run = (YN - Y0)
    const xr0 = NAVE_X0 + run, xr1 = NAVE_X1 - run
    const eSW: V3 = [NAVE_X0, YS, EAVE], eSE: V3 = [NAVE_X1, YS, EAVE], eNE: V3 = [NAVE_X1, YN, EAVE], eNW: V3 = [NAVE_X0, YN, EAVE]
    const rW: V3 = [xr0, Y0, RIDGE], rE: V3 = [xr1, Y0, RIDGE]
    void hr
    // south slope: chevrons in green and gold, the lozenge band
    paintFace(m, [eSW, eSE, rE, rW], eSW, eSE, (s0, s1, T) => [
      ...chevrons(s0, s1, 0.6, 0.34 * T, 'green', 'gold'),
      ...lozengeBand(s0, s1, 0.36 * T, 0.47 * T, ['gold', 'green']),
      ...chevrons(s0, s1, 0.49 * T, T, 'green', 'gold'),
    ])
    // north slope: chevrons in green and dark slate
    paintFace(m, [eNE, eNW, rW, rE], eNE, eNW, (s0, s1, T) => [
      ...chevrons(s0, s1, 0.6, 0.34 * T, 'green', 'dark'),
      ...lozengeBand(s0, s1, 0.36 * T, 0.47 * T, ['gold', 'green']),
      ...chevrons(s0, s1, 0.49 * T, T, 'green', 'dark'),
    ])
    // west hip: dark lozenges on the light field (seen above the west front)
    paintFace(m, [eNW, eSW, rW], eNW, eSW, (s0, s1, T) => lattice(s0, s1, 0, T, ['dark', 'tile'], 3.0, 3.0).filter((o) => o.mat !== 'tile'))
    // east hip, above the choir roof: chevrons
    paintFace(m, [eSE, eNE, rE], eSE, eNE, (s0, s1, T) => chevrons(s0, s1, 0.6, T, 'green', 'dark'))
  }
  mark('nave roof')

  // =========================================================================
  // Choir: walls, buttresses, lancets; the hipped choir roof with its lozenges and eagles.
  const CAC: XY = [47.2, -0.6], CAR = 7.0
  const apse = [-90, -45, 0, 45, 90].map((d) => [CAC[0] + CAR * Math.cos(d * D2R), CAC[1] + CAR * Math.sin(d * D2R)] as XY)
  const choirRing: XY[] = [[NAVE_X1, CYS], [42.0, CYS], [45.6, -17.1], [47.2, -13.5], ...apse, [47.2, 12.3], [45.6, 15.9], [42.0, CYN], [NAVE_X1, CYN]]
  prism(stone, choirRing, 0, EAVE, false)
  {
    // buttresses round the choir (OSM notches), with pinnacles
    const butt: [XY, XY][] = [
      [[22.05, CYS], [0, -1]], [[29.55, CYS], [0, -1]], [[37.2, CYS], [0, -1]], [[43.8, -18.0], [0.5, -0.87]],
      [[22.05, CYN], [0, 1]], [[29.55, CYN], [0, 1]], [[37.2, CYN], [0, 1]], [[43.8, 16.8], [0.5, 0.87]],
      [[47.2, -10.5], [1, -0.3]], [[47.2, 9.3], [1, 0.3]],
      [apse[1], [0.71, -0.71]], [apse[3], [0.71, 0.71]],
    ]
    for (const [p, n0] of butt) {
      const l = Math.hypot(n0[0], n0[1]), n: XY = [n0[0] / l, n0[1] / l]
      obox(stone, [p[0] + n[0] * 1.0, p[1] + n[1] * 1.0], [-n[1], n[0]], 0.75, 1.0, 0, EAVE - 1, true)
      pinnacle(stone, [p[0] + n[0] * 0.7, p[1] + n[1] * 0.7], [-n[1], n[0]], 0.5, 0.5, EAVE - 1, 26, 30, D)
    }
    // lancets: three bays on each side, one per apse face
    for (const [y, s] of [[CYS, -1], [CYN, 1]] as [number, number][]) {
      const F = face([0, y], [0, s])
      for (const [x0, x1] of [[22.8, 28.8], [30.3, 36.4], [38.0, 41.6]]) {
        const xc = (x0 + x1) / 2, w = Math.min(4.2, x1 - x0 - 1.3)
        const a = s < 0 ? xc : -xc
        lancet(win, D ? stone : null, F, a - w / 2, a + w / 2, 3.5, 18.5, { detail: D, lights: 2, k: 0.8, frame: 0.2, depth: 0.3 })
      }
    }
    const faces: [XY, XY][] = [[[45.6, -17.1], [47.2, -13.5]], [apse[0], apse[1]], [apse[1], apse[2]], [apse[2], apse[3]], [apse[3], apse[4]], [[47.2, 12.3], [45.6, 15.9]]]
    for (const [a, b] of faces) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L]
      const F = face([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n)
      const w = Math.min(2.6, L - 1.6)
      lancet(win, D ? stone : null, F, -w / 2, w / 2, 3.5, 18.5, { detail: D, lights: 2, k: 0.8, frame: 0.2, depth: 0.3 })
    }
    if (D) railing(stone, [[NAVE_X1, CYS - 0.15], [42.0, CYS - 0.15]], EAVE, 1.0, 0.25, true, 1.0)
    if (D) railing(stone, [[NAVE_X1, CYN + 0.15], [42.0, CYN + 0.15]], EAVE, 1.0, 0.25, true, 1.0)
  }
  {
    // the roof: long slopes from x = 2 (inside the nave roof) to the ridge end, hips round the apses
    const XW = 2.0, ry = -0.6, rx1 = 36.1
    const eS0: V3 = [XW, CYS, EAVE], eS1: V3 = [42.0, CYS, EAVE], eN1: V3 = [42.0, CYN, EAVE], eN0: V3 = [XW, CYN, EAVE]
    const r0: V3 = [XW, ry, CHOIR_RIDGE], r1: V3 = [rx1, ry, CHOIR_RIDGE]
    const LW = D ? 4.4 : 5.6, LH = D ? 3.6 : 4.6
    // a lozenge (centre s, t) is left out where any of it would lie on an eagle's light field (hw, hh: the field's
    // half sizes); it was tested by its centre only, so lozenges at the field's edge overlapped it in one plane
    const eagleField = (cs: number, ct: number, hw: number, hh: number) => (s: number, t: number) => Math.abs(s - cs) < hw + LW / 2 - 0.2 && Math.abs(t - ct) < hh + LH / 2 - 0.16
    // south slope: lozenges and the double-headed eagle (1831)
    paintFace(m, [eS0, eS1, r1, r0], eS0, eS1, (s0, s1, T) => {
      const cs = 30, ct = 0.5 * T
      return [
        ...lattice(s0, s1, 0.5, T, LOZ, LW, LH, (q, t) => 2 + q + 1.5 < 18.5 - 0.4 * t || eagleField(cs, ct, 9.3, 9.3)(q, t)),
        { mat: 'tile', poly: [[cs - 9.3, ct - 9.3], [cs + 9.3, ct - 9.3], [cs + 9.3, ct + 9.3], [cs - 9.3, ct + 9.3]] },
      ]
    }, 'green')
    paintFace(m, [eS0, eS1, r1, r0], eS0, eS1, (s0, s1, T) => eagle(30, 0.5 * T - 0.8, 1.15, true), 'none')
    // north slope: the two eagles (the arms of Austria and of Vienna, 1950)
    paintFace(m, [eN1, eN0, r0, r1], eN1, eN0, (s0, s1, T) => {
      const ct = 0.5 * T
      return [
        ...lattice(s0, s1, 0.5, T, LOZ, LW, LH, (s, t) => 42 - s + 1.5 < 18.5 - 0.4 * t || eagleField(5.0, ct, 5.8, 6.4)(s, t) || eagleField(17.0, ct, 5.8, 6.4)(s, t)),
        { mat: 'tile', poly: [[-0.8, ct - 6.4], [10.8, ct - 6.4], [10.8, ct + 6.4], [-0.8, ct + 6.4]] },
        { mat: 'tile', poly: [[11.2, ct - 6.4], [22.8, ct - 6.4], [22.8, ct + 6.4], [11.2, ct + 6.4]] },
      ]
    }, 'green')
    paintFace(m, [eN1, eN0, r0, r1], eN1, eN0, (s0, s1, T) => [...eagle(5.0, 0.5 * T - 0.6, 0.78, false), ...eagle(17.0, 0.5 * T - 0.6, 0.78, false)], 'none')
    // the hips round the apses down to the eaves
    const eastRing: XY[] = [[42.0, CYS], [45.6, -17.1], [47.2, -13.5], ...apse, [47.2, 12.3], [45.6, 15.9], [42.0, CYN]]
    for (let i = 0; i < eastRing.length - 1; i++) {
      const a: V3 = [eastRing[i][0], eastRing[i][1], EAVE], b: V3 = [eastRing[i + 1][0], eastRing[i + 1][1], EAVE]
      paintFace(m, [a, b, r1], a, b, (s0, s1, T) => lattice(s0, s1, 0.5, T, LOZ, LW, LH), 'green')
    }
    // the closing faces between the long slopes and the hips
  }
  mark('choir')

  // =========================================================================
  // West front: the corner chapels, the centre, the Giant's Door, the Heathen Towers.
  {
    const CH_EAVE = 25, CH_RIDGE = 38.5
    for (const s of [-1, 1]) {
      const y0 = s < 0 ? -22.3 : Y0 + HT_DY + 4.0, y1 = s < 0 ? Y0 - HT_DY - 4.0 : 20.4
      box(stone, FRONT_X, NAVE_WALL_X0, Math.min(y0, y1), Math.max(y0, y1), 0, CH_EAVE, false)
      // pyramid roof with lozenges in gold, green and dark
      const ya = Math.min(y0, y1), yb = Math.max(y0, y1)
      const c: V3 = [(FRONT_X + NAVE_WALL_X0) / 2, (ya + yb) / 2, CH_RIDGE]
      const ring: V3[] = [[FRONT_X, ya, CH_EAVE], [NAVE_WALL_X0, ya, CH_EAVE], [NAVE_WALL_X0, yb, CH_EAVE], [FRONT_X, yb, CH_EAVE]]
      for (let i = 0; i < 4; i++) {
        const a = ring[i], b = ring[(i + 1) % 4]
        paintFace(m, [a, b, c], a, b, (s0, s1, T) => lattice(s0, s1, 0.3, T, ['gold', 'green', 'dark', 'tile'], 3.0, 2.6).filter((o) => o.mat !== 'tile'))
      }
      if (D) railing(stone, [[FRONT_X - 0.15, ya], [FRONT_X - 0.15, yb]], CH_EAVE, 1.0, 0.25, true, 1.0)
      // west face: roundel and lancet; side face: two lancets
      const F = face([FRONT_X, 0], [-1, 0])
      const ac = -((ya + yb) / 2) // u runs to -y on a west face
      rosette(m, F, ac, 13.5, 1.7)
      lancet(win, D ? stone : null, F, ac - 1.1, ac + 1.1, 18.5, 23.6, { detail: D, lights: 2, frame: 0.18, depth: 0.25 })
      const FS = face([0, s < 0 ? ya : yb], [0, s])
      for (const xc of [-46.6, -40.2]) {
        const a = s < 0 ? xc : -xc
        lancet(win, D ? stone : null, FS, a - 1.3, a + 1.3, 6, 21, { detail: D, lights: 2, frame: 0.18, depth: 0.25 })
      }
      obox(stone, [FRONT_X - 0.8, s < 0 ? ya + 0.6 : yb - 0.6], [1, 0], 0.8, 0.7, 0, CH_EAVE - 1, true)
      pinnacle(stone, [FRONT_X - 0.6, s < 0 ? ya + 0.6 : yb - 0.6], [1, 0], 0.5, 0.5, CH_EAVE - 1, CH_EAVE + 3.5, CH_EAVE + 8, D)
    }
    // the centre of the front between the towers, to its balustrade
    const yc0 = Y0 - HT_DY + 4.0, yc1 = Y0 + HT_DY - 4.0
    box(stone, FRONT_X, NAVE_WALL_X0 + 6, yc0, yc1, 0, FRONT_TOP, true)
    if (D) railing(stone, [[FRONT_X - 0.1, yc0], [FRONT_X - 0.1, yc1]], FRONT_TOP, 1.4, 0.3, true, 0.9)
    else box(stone, FRONT_X - 0.3, FRONT_X + 0.2, yc0, yc1, FRONT_TOP, FRONT_TOP + 1.4, true)
    const F = face([FRONT_X, Y0], [-1, 0])
    lancet(win, D ? stone : null, F, -2.4, 2.4, 14, 31, { detail: D, lights: 4, k: 0.75, frame: 0.3, depth: 0.45 })
    // the Giant's Door: a porch block with a lean-to roof and the round-arched portal
    const PX = -52.3
    box(stone, PX, FRONT_X, Y0 - 5.3, Y0 + 5.3, 0, 11.6, false)
    qf(tile, [PX - 0.3, Y0 - 5.5, 11.6], [PX - 0.3, Y0 + 5.5, 11.6], [FRONT_X, Y0 + 5.5, 13.0], [FRONT_X, Y0 - 5.5, 13.0], [-1, 0, 1.5])
    qf(stone, [PX, Y0 - 5.3, 11.6], [PX, Y0 - 5.3, 13.0], [FRONT_X, Y0 - 5.3, 13.0], [FRONT_X, Y0 - 5.3, 11.6], [0, -1, 0])
    qf(stone, [PX, Y0 + 5.3, 11.6], [PX, Y0 + 5.3, 13.0], [FRONT_X, Y0 + 5.3, 13.0], [FRONT_X, Y0 + 5.3, 11.6], [0, 1, 0])
    qf(stone, [PX, Y0 - 5.3, 11.6], [PX, Y0 + 5.3, 11.6], [PX, Y0 + 5.3, 13.0], [PX, Y0 - 5.3, 13.0], [-1, 0, 0])
    const FP = face([PX, Y0], [-1, 0])
    const seg = D ? 10 : 6
    const roundArch = (a0: number, a1: number, z0: number, zs: number): P2[] => {
      const r = (a1 - a0) / 2, ac = (a0 + a1) / 2
      return [[a0, z0], [a1, z0], ...Array.from({ length: seg + 1 }, (_, i) => [ac + r * Math.cos((Math.PI * i) / seg), zs + r * Math.sin((Math.PI * i) / seg)] as P2)]
    }
    fanPlane(dark, FP, roundArch(-2.3, 2.3, 0, 7.6), 0.05)
    // stepped archivolts: rings of stone round the portal
    for (let r = 0; r < (D ? 4 : 1); r++) {
      const e = 0.35 + r * 0.45
      const ring: P2[] = [[-2.3 - e, 0], ...Array.from({ length: seg + 1 }, (_, i) => [(2.3 + e) * Math.cos(Math.PI - (Math.PI * i) / seg), 7.6 + (2.3 + e) * Math.sin(Math.PI - (Math.PI * i) / seg)] as P2), [2.3 + e, 0]]
      tubePath(stone, FP, ring, 0.2, 0, 0.35 - r * 0.07)
    }
    // the two roundels at the tower feet
    if (D) for (const s of [-1, 1]) rosette(m, F, s * 6.9, 15.2, 1.3)
  }
  mark('west front')

  // the Heathen Towers: square shafts, octagons with round-arched openings, gallery, stone spires
  for (const s of [-1, 1]) {
    const c: XY = [HT_X, Y0 + s * HT_DY]
    const top = s < 0 ? 65.3 : 66.3
    box(stone, c[0] - 4.0, c[0] + 4.0, c[1] - 4.0, c[1] + 4.0, 0, FRONT_TOP, true)
    const OA = 3.7, R8 = OA / Math.cos(Math.PI / 8), rot = Math.PI / 8
    lathe(stone, c[0], c[1], [[R8, FRONT_TOP], [R8, 50.5]], 8, rot)
    lathe(stone, c[0], c[1], [[R8 + 0.45, 50.5], [R8 + 0.45, 51.9], [0.01, 51.9]], 8, rot)
    // openings on the octagon: two tiers of round-arched windows on the faces turned outward
    for (let k = 0; k < 8; k++) {
      const th = (k * 45) * D2R
      const n: XY = [Math.cos(th), Math.sin(th)]
      const F = face([c[0] + n[0] * OA, c[1] + n[1] * OA], n)
      if (!D && n[0] > 0.5) continue // the faces towards the nave roof
      for (const [z0, z1] of D ? [[35.0, 39.4], [40.6, 45.0], [46.0, 49.6]] : [[36.0, 41.0], [43.5, 48.5]]) {
        const r = 0.6
        const pts: P2[] = [[-r, z0], [r, z0], ...Array.from({ length: D ? 7 : 4 }, (_, i) => [r * Math.cos((Math.PI * i) / (D ? 6 : 3)), z1 - r + r * Math.sin((Math.PI * i) / (D ? 6 : 3))] as P2)]
        fanPlane(win, F, pts, 0.04)
      }
      // gallery pinnacles at the octagon's corners
      if (D) {
        const cth = th + Math.PI / 8
        const q: XY = [c[0] + Math.cos(cth) * (R8 + 0.2), c[1] + Math.sin(cth) * (R8 + 0.2)]
        pinnacle(stone, q, [1, 0], 0.22, 0.22, 51.9, 53.3, 54.9, false)
      }
    }
    // spire with a knob and finial
    lathe(stone, c[0], c[1], [[R8 - 0.3, 51.9], [0.35, top - 2.6]], 8, rot)
    knob(gold, c, top - 2.6, 0.45, top)
    if (D) spireCrockets(stone, c, R8 - 0.3, 0.4, 51.9, top - 2.8, 8, rot, 1.6)
    // small windows in the square shaft (west face)
    const F = face([c[0] - 4.0, c[1]], [-1, 0])
    for (const z of [20, 26.5]) fanPlane(win, F, [[-0.5, z], [0.5, z], [0.5, z + 2.4], [0, z + 2.9], [-0.5, z + 2.4]], 0.04)
  }
  mark('heathen towers')

  // =========================================================================
  // South Tower
  {
    const stages: [number, number, number, number][] = [ // half-x, half-y, z0, z1
      [9.9, 9.35, 0, 31], [8.35, 7.9, 31, 46], [6.65, 6.3, 46, 61], [5.1, 4.8, 61, 76],
    ]
    for (const [hx, hy, z0, z1] of stages) {
      box(stone, ST[0] - hx, ST[0] + hx, ST[1] - hy, ST[1] + hy, z0, z1, true)
      // corner pinnacles at the set-back, and one mid-face on the wide stages
      if (hx > 6) for (const [mx, my] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
        if (z1 >= 61) continue
        pinnacle(stone, [ST[0] + mx * (hx - 0.6), ST[1] + my * (hy - 0.6)], [1, 0], 0.5, 0.5, z1, z1 + 4, z1 + 7.5, D)
      }
      const nx = hx - 0.9, ny = hy - 0.9
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const ph = z1 < 70 ? 8 : 6
        pinnacle(stone, [ST[0] + sx * nx, ST[1] + sy * ny], [1, 0], 0.75, 0.75, z1, z1 + ph * 0.55, z1 + ph, D)
      }
    }
    // diagonal buttresses at the base corners
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const d: XY = [sx * Math.SQRT1_2, sy * Math.SQRT1_2]
      obox(stone, [ST[0] + sx * 9.9 + d[0] * 0.9, ST[1] + sy * 9.35 + d[1] * 0.9], d, 1.4, 1.0, 0, 26, true)
    }
    // windows and wimpergs on each face
    for (const [n, hw] of [[[0, -1], 9.9], [[1, 0], 9.35], [[0, 1], 9.9], [[-1, 0], 9.35]] as [XY, number][]) {
      const F0 = face([ST[0] + n[0] * (n[0] ? 9.9 : 0), ST[1] + n[1] * (n[1] ? 9.35 : 0)], n)
      if (n[1] !== 1) lancet(win, D ? stone : null, F0, -2.4, 2.4, 8, 26, { detail: D, lights: 2, frame: 0.25, depth: 0.35 })
      const F1 = face([ST[0] + n[0] * (n[0] ? 8.35 : 0), ST[1] + n[1] * (n[1] ? 7.9 : 0)], n)
      lancet(win, D ? stone : null, F1, -1.8, 1.8, 33, 44, { detail: D, lights: 2, frame: 0.2, depth: 0.3 })
      const F2 = face([ST[0] + n[0] * (n[0] ? 6.65 : 0), ST[1] + n[1] * (n[1] ? 6.3 : 0)], n)
      lancet(win, D ? stone : null, F2, -1.4, 1.4, 48, 59, { detail: D, lights: 2, frame: 0.2, depth: 0.3 })
      gable(m, F2, 0, 2.4, 57, 65.5, 0.3, D)
      const F3 = face([ST[0] + n[0] * (n[0] ? 5.1 : 0), ST[1] + n[1] * (n[1] ? 4.8 : 0)], n)
      lancet(win, D ? stone : null, F3, -1.5, 1.5, 62, 74, { detail: D, lights: 2, frame: 0.2, depth: 0.3 })
      gable(m, F3, 0, 2.6, 72, 84, 0.3, D)
      void hw
    }
    // the needle: one long octagonal taper from the belfry stage, its foot ringed with
    // wimpergs and pinnacles, banded by two galleries
    const rot = Math.PI / 8, R = (a: number) => a / Math.cos(Math.PI / 8)
    const prof: [number, number][] = [[R(4.7), 76], [R(3.7), 92], [R(2.45), 106], [R(1.3), 120], [0.28, 132.2]]
    lathe(stone, ST[0], ST[1], prof, 8, rot)
    const apAt = (z: number) => {
      for (let i = 0; i < prof.length - 1; i++) if (z <= prof[i + 1][1]) {
        const f = (z - prof[i][1]) / (prof[i + 1][1] - prof[i][1])
        return (prof[i][0] + (prof[i + 1][0] - prof[i][0]) * f) * Math.cos(Math.PI / 8)
      }
      return 0.2
    }
    for (let k = 0; k < 8; k++) {
      const th = k * 45 * D2R, n: XY = [Math.cos(th), Math.sin(th)]
      const ap = apAt(83) + 0.05
      const F = face([ST[0] + n[0] * ap, ST[1] + n[1] * ap], n)
      // the window lies on the taper's sloped face, 0.06 m off it (on a vertical plane it cut through the face)
      {
        const k = 0.9, w = 1.6, h = Math.min(archRise(w, k), 11), zs = 89 - h
        const pts: P2[] = [[-0.8, 78], ...archPts(-0.8, 0.8, zs, k, D ? 4 : 2), [0.8, 78]]
        const P = ([a, z]: P2): V3 => [ST[0] + n[0] * (apAt(z) + 0.06) - n[1] * a, ST[1] + n[1] * (apAt(z) + 0.06) + n[0] * a, z]
        for (let i = 1; i < pts.length - 1; i++) tf(win, P(pts[0]), P(pts[i]), P(pts[i + 1]), [n[0], n[1], 0.06])
      }
      gable(m, F, 0, 1.6, 86.5, 97, 0.4, D)
      const cth = th + Math.PI / 8
      const ca = apAt(80) / Math.cos(Math.PI / 8) + 0.25
      const q: XY = [ST[0] + Math.cos(cth) * ca, ST[1] + Math.sin(cth) * ca]
      pinnacle(stone, q, [Math.cos(cth), Math.sin(cth)], 0.5, 0.5, 76, 90, 99, D)
      if (D) {
        // a second, smaller ring higher up
        const cb = apAt(100) / Math.cos(Math.PI / 8) + 0.15
        pinnacle(stone, [ST[0] + Math.cos(cth) * cb, ST[1] + Math.sin(cth) * cb], [Math.cos(cth), Math.sin(cth)], 0.28, 0.28, 99, 103, 106.5, false)
      }
    }
    if (D) spireCrockets(stone, ST, R(3.7), 0.3, 92, 131.5, 8, rot, 1.5)
    // spire bands (the galleries that read as rings)
    if (D) for (const z of [104, 117]) { const r = R(apAt(z)); lathe(stone, ST[0], ST[1], [[r + 0.35, z], [r + 0.4, z + 0.9], [r - 0.05, z + 0.9]], 8, rot) }
    // the finial: knob, cross and double eagle, gilt
    knob(gold, ST, 132.2, 0.55, 134.0)
    box(gold, ST[0] - 0.12, ST[0] + 0.12, ST[1] - 0.12, ST[1] + 0.12, 134.0, 136.4, true)
    box(gold, ST[0] - 0.12, ST[0] + 0.12, ST[1] - 0.9, ST[1] + 0.9, 135.2, 135.5, true, true)
  }
  mark('south tower')

  // =========================================================================
  // North Tower, with its Renaissance cupola
  {
    box(stone, NT[0] - 9.95, NT[0] + 9.95, NT[1] - 7.65, NT[1] + 7.65, 0, 36, true)
    box(stone, NT[0] - 8.35, NT[0] + 8.35, NT[1] - 6.45, NT[1] + 6.45, 36, 53, true)
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      // corner turrets with railings at the unfinished top
      const c: XY = [NT[0] + sx * 7.6, NT[1] + sy * 5.7]
      obox(stone, c, [1, 0], 0.9, 0.9, 53, 56.5, true)
      const c2: XY = [NT[0] + sx * 9.1, NT[1] + sy * 6.9]
      if (D) pinnacle(stone, c2, [1, 0], 0.6, 0.6, 36, 40, 44, D)
      const d: XY = [sx * Math.SQRT1_2, sy * Math.SQRT1_2]
      obox(stone, [NT[0] + sx * 9.95 + d[0] * 0.8, NT[1] + sy * 7.65 + d[1] * 0.8], d, 1.2, 0.9, 0, 30, true)
    }
    if (D) railing(stone, [[NT[0] - 8.2, NT[1] - 6.3], [NT[0] + 8.2, NT[1] - 6.3], [NT[0] + 8.2, NT[1] + 6.3], [NT[0] - 8.2, NT[1] + 6.3], [NT[0] - 8.2, NT[1] - 6.3]], 53, 1.1, 0.2, true, 0.9)
    else box(stone, NT[0] - 8.35, NT[0] + 8.35, NT[1] - 6.45, NT[1] + 6.45, 53, 53.9, true)
    // windows: the great north window, the upper stage's pair
    for (const [n, hx, hy] of [[[0, 1], 9.95, 7.65], [[1, 0], 9.95, 7.65], [[-1, 0], 9.95, 7.65], [[0, -1], 9.95, 7.65]] as [XY, number, number][]) {
      const F0 = face([NT[0] + n[0] * hx, NT[1] + n[1] * hy], n)
      if (n[1] !== -1) lancet(win, D ? stone : null, F0, -2.6, 2.6, 14, 32, { detail: D, lights: 2, frame: 0.25, depth: 0.35 })
      const F1 = face([NT[0] + n[0] * 8.35, NT[1] + n[1] * 6.45], n)
      for (const a of n[1] ? [-3.2, 3.2] : [-2.3, 2.3]) lancet(win, D ? stone : null, F1, a - 1.1, a + 1.1, 38.5, 50.5, { detail: D, lights: 2, frame: 0.2, depth: 0.3 })
      gable(m, F1, 0, n[1] ? 6.0 : 4.6, 47, 56, 0.25, D)
    }
    // the cupola: octagonal drum with round-arched openings, cornice, bell dome, lantern, cross
    const CC: XY = [NT[0], NT[1] - 0.6], OA = 4.4, R8 = OA / Math.cos(Math.PI / 8), rot = Math.PI / 8
    lathe(stone, CC[0], CC[1], [[R8, 53], [R8, 61]], 8, rot)
    lathe(stone, CC[0], CC[1], [[R8 + 0.5, 61], [R8 + 0.55, 62], [0.01, 62]], 8, rot)
    for (let k = 0; k < 8; k++) {
      const th = k * 45 * D2R, n: XY = [Math.cos(th), Math.sin(th)]
      const F = face([CC[0] + n[0] * OA, CC[1] + n[1] * OA], n)
      const r = 0.85, seg = D ? 6 : 3
      fanPlane(dark, F, [[-r, 54.8], [r, 54.8], ...Array.from({ length: seg + 1 }, (_, i) => [r * Math.cos((Math.PI * i) / seg), 59.2 + r * Math.sin((Math.PI * i) / seg)] as P2)], 0.05)
    }
    const R = R8 + 0.2
    lathe(m.green, CC[0], CC[1], [[R, 62], [R * 0.97, 63.2], [R * 0.82, 64.6], [R * 0.55, 65.8], [R * 0.25, 66.4], [0.5, 66.5]], D ? 16 : 8, rot, true)
    lathe(m.green, CC[0], CC[1], [[0.55, 66.5], [0.55, 67.2], [0.75, 67.3], [0, 67.7]], 8, rot)
    box(gold, CC[0] - 0.08, CC[0] + 0.08, CC[1] - 0.08, CC[1] + 0.08, 67.6, 68.3, true)
    box(gold, CC[0] - 0.08, CC[0] + 0.08, CC[1] - 0.35, CC[1] + 0.35, 67.95, 68.1, true, true)
  }
  mark('north tower')

  // =========================================================================
  // Low annexes and chapels round the church (OSM heights).
  const annex = (x0: number, x1: number, y0: number, y1: number, h: number, lean: number) => {
    box(stone, x0, x1, y0, y1, 0, h, false)
    // a shallow lean-to roof falling away from the church
    const yIn = Math.abs(y0 - Y0) < Math.abs(y1 - Y0) ? y0 : y1, yOut = yIn === y0 ? y1 : y0
    qf(tile, [x0, yIn, h + lean], [x1, yIn, h + lean], [x1, yOut, h], [x0, yOut, h], [0, yOut > yIn ? 1 : -1, 3])
    for (const x of [x0, x1]) tf(stone, [x, yIn, h], [x, yIn, h + lean], [x, yOut, h], [x === x0 ? -1 : 1, 0, 0])
  }
  annex(-26.6, -2.7, -30.4, YS, 5, 2.0) // south porch and sacristy range
  annex(-26.6, -2.5, YN, 32.5, 5, 2.0) // north range (Barbara side)
  annex(15.3, 23.4, 20.8, 27.6, 15, 2.5) // Barbarakapelle... (east of the North Tower)
  annex(15.0, 22.6, -28.6, -22.7, 15, 2.5) // Katharinenkapelle
  annex(18.7, 30.3, -24.8, CYS, 11, 2.0) // chapels on the choir's south side
  annex(-33.5, -28.1, YN, 21.6, 7, 1.0) // north porch
  annex(-33.9, -28.2, -23.4, YS, 7, 1.0) // Singertor porch
  annex(46.6, 53.0, -16.5, -7.8, 5, 1.2) // sacristies at the apse
  annex(46.6, 56.4, 6.6, 15.5, 5, 1.2)
  {
    // doors on the porches and annexes
    const F = face([-26.6, -27], [-1, 0])
    fanPlane(dark, F, [[-1.2, 0], [1.2, 0], [1.2, 3], [0, 3.8], [-1.2, 3]], 0.05)
  }
  mark('annexes')

  const lit = (k: number) => (_p: V3, n: V3) => (n[2] > 0.7 ? 0.25 * k : k)
  return [
    { part: stone, material: { ...finish('stephansdom-stone', 0xc4b9a2), floodlight: lit(0.9) } },
    { part: win, material: PALETTE.window },
    { part: tile, material: finish('stephansdom-tile', 0xbcc2c5) },
    { part: m.green, material: finish('stephansdom-green', 0x6f9870) },
    { part: gold, material: finish('stephansdom-gold', 0xd6b55a) },
    { part: dark, material: finish('stephansdom-dark', 0x4e5560) },
  ]
}

// ---------------------------------------------------------------------------
// Pieces

/** A traceried gable on a wall plane: a stone triangle, open tracery and crockets in detail. */
function gable(m: Mats, F: PF, ac: number, hw: number, zb: number, zt: number, d: number, D: boolean) {
  const g: P2[] = [[ac - hw, zb], [ac + hw, zb], [ac, zt]]
  const f0 = g.map(([a, z]) => at(F, a, z, 0)), f1 = g.map(([a, z]) => at(F, a, z, d))
  tf(m.stone, f1[0], f1[1], f1[2], F.n)
  tf(m.stone, f0[0], f0[2], f0[1], [-F.n[0], -F.n[1], 0])
  for (let i = 0; i < 3; i++) {
    const j = (i + 1) % 3
    const mid: V3 = [(f0[i][0] + f0[j][0]) / 2, (f0[i][1] + f0[j][1]) / 2, (f0[i][2] + f0[j][2]) / 2]
    const ce: V3 = [(f0[0][0] + f0[1][0] + f0[2][0]) / 3, (f0[0][1] + f0[1][1] + f0[2][1]) / 3, (f0[0][2] + f0[1][2] + f0[2][2]) / 3]
    qf(m.stone, f0[i], f0[j], f1[j], f1[i], sub(mid, ce))
  }
  // a blind lancet in the gable, and its finial
  const h = zt - zb
  if (D || hw > 2) lancet(m.win, null, F, ac - hw * 0.32, ac + hw * 0.32, zb + h * 0.1, zb + h * 0.62, { k: 0.8, detail: D })
  if (!D) return
  const t = at(F, ac, zt, d * 0.5)
  lathe(m.stone, t[0], t[1], [[0.35, zt - 0.3], [0.3, zt + 0.8], [0, zt + 1.6]], 4, Math.PI / 4)
  tubePath(m.stone, F, [[ac - hw, zb], [ac, zt], [ac + hw, zb]], 0.16, d, d + 0.25)
  const n = Math.max(2, Math.round(h / 1.6))
  for (let i = 1; i < n; i++) {
    const f = i / n
    for (const s of [-1, 1]) {
      const a = ac + s * hw * (1 - f), z = zb + h * f
      const q = at(F, a + s * 0.15, z + 0.1, d + 0.1)
      obox(m.stone, [q[0], q[1]], [F.u[0], F.u[1]], 0.18, 0.14, z + 0.05, z + 0.45, true)
    }
  }
  // tracery: a roundel over the lancet
  const rr = Math.min(hw * 0.28, h * 0.12)
  tubePath(m.stone, F, Array.from({ length: 10 }, (_, i) => [ac + rr * Math.cos((2 * Math.PI * i) / 10), zb + h * 0.74 + rr * Math.sin((2 * Math.PI * i) / 10)] as P2), 0.1, 0, d + 0.1, true)
}

/** A round window: glass disc and a stone ring, with spokes in detail. */
function rosette(m: Mats, F: PF, ac: number, zc: number, R: number) {
  const n = m.D ? 16 : 8
  const circ = (r: number) => Array.from({ length: n }, (_, i) => [ac + r * Math.cos((2 * Math.PI * i) / n), zc + r * Math.sin((2 * Math.PI * i) / n)] as P2)
  fanPlane(m.win, F, circ(R), 0.04)
  tubePath(m.stone, F, circ(R + 0.2), 0.22, 0, 0.35, true)
  if (!m.D) return
  for (let i = 0; i < 6; i++) {
    const t = (Math.PI * i) / 6
    tubePath(m.stone, F, [[ac - R * Math.cos(t), zc - R * Math.sin(t)], [ac + R * Math.cos(t), zc + R * Math.sin(t)]], 0.07, 0, 0.25, false, false, false)
  }
}

/** A knob with a short finial. */
function knob(p: Part, c: XY, z: number, r: number, top: number) {
  lathe(p, c[0], c[1], [[0.12, z - 0.2], [r, z + r * 0.6], [r * 0.8, z + r * 1.4], [0.12, z + r * 1.9], [0, top]], 8, Math.PI / 8)
}

/** Crockets up the edges of a polygonal spire (detail). */
function spireCrockets(p: Part, c: XY, r0: number, r1: number, z0: number, z1: number, sides: number, rot: number, step: number) {
  const N = Math.floor((z1 - z0) / step)
  for (let k = 0; k < sides; k++) {
    const th = rot + (2 * Math.PI * k) / sides
    const dir: XY = [Math.cos(th), Math.sin(th)]
    for (let i = 1; i < N; i++) {
      const z = z0 + step * i, f = (z - z0) / (z1 - z0)
      const r = (r0 + (r1 - r0) * f) / Math.cos(Math.PI / sides) * Math.cos(Math.PI / sides) // on the edge
      const R = r0 + (r1 - r0) * f
      const b: V3 = [c[0] + dir[0] * R, c[1] + dir[1] * R, z]
      const s = 0.28 + 0.25 * (1 - f)
      const v: XY = [-dir[1], dir[0]]
      const tip: V3 = [b[0] + dir[0] * s * 1.2, b[1] + dir[1] * s * 1.2, z + s * 0.9]
      const a1: V3 = [b[0] + v[0] * s * 0.5, b[1] + v[1] * s * 0.5, z]
      const a2: V3 = [b[0] - v[0] * s * 0.5, b[1] - v[1] * s * 0.5, z]
      const a3: V3 = [b[0], b[1], z + s * 1.2]
      tf(p, a1, a2, tip, [dir[0], dir[1], -0.6])
      tf(p, a2, a3, tip, [dir[0] - v[0], dir[1] - v[1], 0.5])
      tf(p, a3, a1, tip, [dir[0] + v[0], dir[1] + v[1], 0.5])
      void r
    }
  }
}

void archPts
if (import.meta.main) {
  const extras = { name: "St. Stephen's Cathedral", source: 'generators/vienna-st-stephens-cathedral.ts' }
  const nl = !!process.env.NOLIMIT
  await writeModel('vienna-st-stephens-cathedral.glb', "St. Stephen's Cathedral", build(false), nl ? 1e9 : 6500, nl ? 1e9 : 250_000, extras)
  await writeModel('vienna-st-stephens-cathedral.detail.glb', "St. Stephen's Cathedral", build(true), nl ? 1e9 : 40_000, nl ? 1e9 : 1536 * 1024, extras)
}
