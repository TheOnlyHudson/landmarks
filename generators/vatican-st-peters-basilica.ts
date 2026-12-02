/**
 * St. Peter's Basilica (Basilica di San Pietro), Vatican City — original
 * procedural geometry, CC0-1.0.
 * bun generators/vatican-st-peters-basilica.ts
 *
 *
 * Two levels of detail in one frame:
 *   models/vatican-st-peters-basilica.glb (low, ≤ 6,500 tris / 250 KB): the
 *     plan with its three apses, giant pilasters (light trim), the facade's
 *     eight round columns, pediment, 13 statues (simple figures), clocks;
 *     the drum's 16 buttresses with 32 round columns; the dome with 16 raised
 *     ribs and a tier of lucarnes; the lantern's 16 columns and candelabra;
 *     the two east cupolas (piers, ribs flat-shaded smooth), two west saucers.
 *   models/vatican-st-peters-basilica.detail.glb (detailZoom 16): the same
 *     forms with column bases and capitals, paired pilasters, aedicule
 *     window frames with alternating triangular/segmental pediments, open
 *     balustrades on the attic and lantern gallery, the drum's window
 *     pediments, attic pedestals and festoons, double ribs and three tiers
 *     of 3D dormers/oculi on the dome, candelabra, the cupolas' paired
 *     columns and arched openings, robed statues and the clock groups' angels.
 *
 * Frame: +x along the nave towards the facade (bearing 89.3), +y north
 * (BEARING 359.3), z up, metres. Origin = area centroid of OSM outline
 * way/244159210 (12.4537301, 41.902154). Drawn symmetric about the axis,
 * which lies AY = 0.2 m north of the centroid (the OSM plan's facade centre,
 * dome and apse tips disagree by ±2 m; this is their middle). y = 0 is the
 * basilica floor / top of the steps; elevation 0 (Mapterhorn z12 under the
 * site is flat within ~3 m; terrain check ok).
 *
 * Evidence (all open):
 * - OSM (measured in this frame): outline way/244159210 (height 136.5);
 *   facade block 244067225 + end bays 244268552/629717144 (114.6 m wide);
 *   eight facade columns 244067213–18, 388852951/3 (y −23.7…+30.2 about a
 *   centre 3.25 m off the outline's); drum podium octagon 149240100 (64 m,
 *   chamfered at ±16); dome ring 117968816 (Ø 61); lantern 117968821; cupola
 *   parts 422977134/5 (east, at x 7.7, y ±37) and 1083232914/5 (west, at
 *   x −66.4); nave/transept gabled roof 1575937053 (27.5 m wide); small oval
 *   chapel roofs 1580924584–6, 1420231564. Transept apses fitted as r 18.5
 *   about (−29.4, ±59.5), west apse r 19.8 about (−90.3, 0).
 * - Published: facade 114.69 × 45.55 m, 13 statues, 16 pairs of drum
 *   columns 15 m, 16 ribs, cross 136.57 m above the floor (Wikipedia "St.
 *   Peter's Basilica"); dome external diameter 58.90 m, globe Ø 2.50 m, cross
 *   3.33 m high with 2.40 m arms (vatican.va, "Dome and Lantern"; it gives
 *   133.30 m from street level, which disagrees; 136.57 kept, as OSM).
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   "Basilica di San Pietro in Vaticano September 2015-1a.jpg", Alvesgaspar,
 *     CC BY-SA 4.0 — facade, straight on: column centres ±4.9, ±12.2, ±16.2,
 *     ±26.6; pilasters ±39.2, ±55; bays, portals, windows, attic, pediment
 *     (±15.3, apex 41.8), statue positions, clocks (centre ±46.6, dial z 46.8);
 *     storey heights scaled to 45.55 m.
 *   "St. Peter's Basilica (Basilica Sancti Petri) seen from St. Angelo
 *     (cropped).jpg", JanST, CC BY-SA 4.0 — the dome stack from the east,
 *     scaled by the 58.9 m drum: column base 61, entablature 75.5, attic top
 *     81–82, lantern base ~110, cupolas.
 *   "Basilique Saint-Pierre Vatican dome.jpg", Myrabella, CC BY-SA 3.0 — dome
 *     profile (r 25.9 at the spring → 8 at the lantern), lantern stages,
 *     the NE cupola (drum ~17 m across, dome rise ~8 m, cross ~74 m).
 *   "Cupola di San Pietro.jpg", Thecri95, CC BY-SA 3.0 — drum buttresses,
 *     window pediments, attic festoons, double ribs, three lucarne tiers.
 *   "St. Peter's Basilica and Gardens of Vatican City" (46800323691,
 *     32924687158, 31858544017, 32924683938, 31858685847), Sonse, CC BY 2.0 —
 *     west and south-west sides, apse attic, cupolas.
 *   "Aerial shot of St. Peter's Basilica … by Fedele Azari (Getty 108JM1).jpg",
 *     CC0 — roofs from above: gabled lead nave, the two east cupolas.
 *   "Vatican City (VA), Petersdom -- 2013 -- 3656.jpg", Dietmar Rabich,
 *     CC BY-SA 4.0 — night: floodlit drum and stone, lit lantern.
 *   No look-only sources were used.
 *
 * Estimated: giant order to 28.5, entablature 34.4, attic 44.4 (facade
 * photo, carried round the flanks as Michelangelo's attic matches Maderno's);
 * roof terraces at 44 (paved travertine), nave/transept ridges 53 (OSM says
 * 54–60; photos show them only just over the attic); drum podium 53.6–61;
 * lantern columns 111.4–116.6, attic to 121.2, spire to 130; cupola heights
 * from photos; flank bays ~9.5 m with windows in three tiers; clock blocks
 * 9.2 m wide. Invented/simplified: statues are generic robed figures; the
 * clock groups' sculpture is a crest and two figures; the inscription frieze
 * is omitted; west corner domes drawn as low saucers (OSM only; no photo
 * shows them over the attic); the two south spurs of the outline (passages
 * towards the sacristy) are plain 12 m blocks.
 *
 * Doubts: the drum's column base (photos give 60.6–64; 61 used); OSM body
 * height 54 vs the 45.55 m facade (the facade height is used everywhere);
 * the Cappella Paolina polygon (way/215302734, Apostolic Palace) overlaps
 * the outline's north-east corner by 24% and is not replaced.
 *
 * Materials: travertine (walls), travertine-light (columns, pilasters,
 * cornices, ribs, statues), travertine-shade (the recessed facade bays and
 * the drum wall between the buttresses, which photos show in shadow; it is
 * what makes the colonnades read head-on), lead, window (windows, doorways,
 * the arched passages, dormers and cupola openings), gilt.
 *
 * Review round 1: low facade columns 8-sided and 1.5 m proud, frontispiece
 * 1.6 m proud, blocky statues, clock blocks raised to 50.8 m with crests to
 * 55.6; drum windows enlarged in the shaded wall; flank windows thinned to
 * one broad panel per bay; low lucarnes dropped.
 *
 * Fix pass (flicker, floating, hollows): the facade's shaded bays are
 *   drawn in the plane of the wall and the frontispiece, side by side with
 *   the stone (they were panels 0.025 m over it, under the windows); the
 *   drum podium's cornice follows the octagon round the lead (it was a
 *   regular octagon lying under the lead); dome dormer windows 0.06 m off
 *   their frames; the attic festoons on the attic (they floated 0.37 m off);
 *   the clock dials a gilt ring round the face in one plane; balusters no
 *   longer pass through the clock blocks; the parapet top behind the
 *   balustrade, the pediments' and segmental caps' undersides closed; the
 *   drum's window frames set into the many-sided wall; the side-door columns
 *   moved off the doorways. Low model: everything on the roof starts on its
 *   flat top at 45.55 (it started 1.55 m inside the body and floated); the
 *   drum podium, dome, lantern and spire bases and the east cupolas' domes
 *   and pier ring are closed by plain bevels or undersides (open rings); the
 *   west saucers closed at the top; the facade columns stand on the ground;
 *   hidden inner faces of the drum buttresses and ressauts dropped (budget).
 *
 * Night: stone and trim floodlit (`_FLOODLIGHT`), the dome's lead half-lit
 * in the detail model only (file budget), windows and lantern glow.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]
const BEARING = 359.3
const ANCHOR = { lng: 12.4537301, lat: 41.902154 }
/** The building is drawn symmetric about y = 0; the real axis lies AY north of the outline centroid. */
const AY = 0.2

// ---------------------------------------------------------------------------
// Small geometry kit (after london-st-pauls-cathedral.ts). Every face carries
// an explicit normal, so Part.tri winds it outward.

const norm = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const sb = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const UP: V3 = [0, 0, 1], DN: V3 = [0, 0, -1]

function poly(p: Part, pts: V3[], n: V3) {
  for (let i = 1; i < pts.length - 1; i++) p.tri(pts[0], pts[i], pts[i + 1], undefined, undefined, undefined, [n, n, n])
}
function quadOut(p: Part, a: V3, b: V3, c: V3, d: V3, inside: V3) {
  let n = norm(crs(sb(b, a), sb(c, a)))
  const m: V3 = [(a[0] + c[0]) / 2 - inside[0], (a[1] + c[1]) / 2 - inside[1], (a[2] + c[2]) / 2 - inside[2]]
  if (n[0] * m[0] + n[1] * m[1] + n[2] * m[2] < 0) n = [-n[0], -n[1], -n[2]]
  poly(p, [a, b, c, d], n)
}
function triangulate(ring: XY[]): [number, number, number][] {
  const idx = ring.map((_, i) => i), out: [number, number, number][] = []
  const area2 = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const inside = (q: XY, a: XY, b: XY, c: XY) => area2(a, b, q) > 1e-9 && area2(b, c, q) > 1e-9 && area2(c, a, q) > 1e-9
  let guard = 0
  while (idx.length > 3 && guard++ < 100000) {
    let clipped = false
    for (let k = 0; k < idx.length; k++) {
      const i0 = idx[(k + idx.length - 1) % idx.length], i1 = idx[k], i2 = idx[(k + 1) % idx.length]
      const a = ring[i0], b = ring[i1], c = ring[i2], ar = area2(a, b, c)
      if (ar <= 1e-9) { if (Math.abs(ar) <= 1e-9) { idx.splice(k, 1); clipped = true; break } continue }
      if (idx.some((j) => j !== i0 && j !== i1 && j !== i2 && inside(ring[j], a, b, c))) continue
      out.push([i0, i1, i2]); idx.splice(k, 1); clipped = true; break
    }
    if (!clipped) throw new Error('triangulation failed')
  }
  if (idx.length === 3) out.push([idx[0], idx[1], idx[2]])
  return out
}
function cap(p: Part, ring: XY[], z: number, up: boolean) {
  for (const [a, b, c] of triangulate(ring)) poly(p, [[...ring[a], z], [...ring[b], z], [...ring[c], z]], up ? UP : DN)
}
const outN = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
function offset(ring: XY[], d: number): XY[] {
  const n = ring.length
  return ring.map((q, i) => {
    const a = ring[(i + n - 1) % n], c = ring[(i + 1) % n]
    const n0 = outN(a, q), n1 = outN(q, c), k = 1 + n0[0] * n1[0] + n0[1] * n1[1]
    return [q[0] + (d * (n0[0] + n1[0])) / k, q[1] + (d * (n0[1] + n1[1])) / k]
  })
}
function walls(p: Part, ring: XY[], z0: number, z1: number, inward = false, skip?: (a: XY, b: XY) => boolean) {
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], o = outN(a, b), s = inward ? -1 : 1
    if (skip?.(a, b)) continue
    poly(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [s * o[0], s * o[1], 0])
  }
}
function band(p: Part, r0: XY[], z0: number, r1: XY[], z1: number) {
  for (let i = 0; i < r0.length; i++) {
    const j = (i + 1) % r0.length
    const a: V3 = [...r0[i], z0], b: V3 = [...r0[j], z0], c: V3 = [...r1[j], z1], d: V3 = [...r1[i], z1]
    const o = outN(r0[i], r0[j])
    const n = norm(crs(sb(b, a), sb(d, a)))
    const flat = Math.abs(z1 - z0) < 1e-6
    const want: V3 = flat ? (n[2] >= 0 ? n : [-n[0], -n[1], -n[2]]) : (n[0] * o[0] + n[1] * o[1] >= 0 ? n : [-n[0], -n[1], -n[2]])
    poly(p, [a, b, c, d], want)
  }
}
function annulus(p: Part, outer: XY[], inner: XY[], z: number, up: boolean) {
  for (let i = 0; i < outer.length; i++) {
    const j = (i + 1) % outer.length
    poly(p, [[...outer[i], z], [...outer[j], z], [...inner[j], z], [...inner[i], z]], up ? UP : DN)
  }
}
function prism(p: Part, ring: XY[], z0: number, z1: number, top = true, bottom = false, topPart?: Part) {
  walls(p, ring, z0, z1)
  if (top) cap(topPart ?? p, ring, z1, true)
  if (bottom) cap(p, ring, z0, false)
}
const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false, topPart?: Part) {
  prism(p, rect(x0, x1, y0, y1), z0, z1, true, bottom, topPart)
}
const circle = (cx: number, cy: number, r: number, seg: number, ph = 0): XY[] =>
  Array.from({ length: seg }, (_, i) => { const a = ph + (2 * Math.PI * i) / seg; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as XY })

/** Surface of revolution through (r, z) points; sharp bands unless smooth. a0..a1 limits the arc. */
function lathe(p: Part, cx: number, cy: number, prof: [number, number][], seg: number, ph = 0, a0 = 0, a1 = 2 * Math.PI, smooth = false) {
  if (!smooth && prof.length > 2) {
    for (let k = 0; k < prof.length - 1; k++) lathe(p, cx, cy, [prof[k], prof[k + 1]], seg, ph, a0, a1, true)
    return
  }
  const pn = prof.map((_, k) => {
    const a = prof[Math.max(0, k - 1)], b = prof[Math.min(prof.length - 1, k + 1)]
    const dr = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dr, dz) || 1
    return [dz / l, -dr / l] as XY
  })
  for (let i = 0; i < seg; i++) {
    const t0 = a0 + ph + ((a1 - a0) * i) / seg, t1 = a0 + ph + ((a1 - a0) * (i + 1)) / seg
    for (let k = 0; k < prof.length - 1; k++) {
      const P = (t: number, q: number): V3 => [cx + prof[q][0] * Math.cos(t), cy + prof[q][0] * Math.sin(t), prof[q][1]]
      const N = (t: number, q: number): V3 => norm([pn[q][0] * Math.cos(t), pn[q][0] * Math.sin(t), pn[q][1]])
      const A = P(t0, k), B = P(t1, k), C = P(t1, k + 1), D = P(t0, k + 1)
      if (prof[k][0] > 1e-6) p.tri(A, B, C, undefined, undefined, undefined, [N(t0, k), N(t1, k), N(t1, k + 1)])
      if (prof[k + 1][0] > 1e-6) p.tri(A, C, D, undefined, undefined, undefined, [N(t0, k), N(t1, k + 1), N(t0, k + 1)])
    }
  }
}
function cyl(p: Part, cx: number, cy: number, r: number, z0: number, z1: number, seg: number, top = false, ph = 0) {
  lathe(p, cx, cy, [[r, z0], [r, z1]], seg, ph)
  if (top) cap(p, circle(cx, cy, r, seg, ph), z1, true)
}
function ellipsoid(p: Part, cx: number, cy: number, cz: number, rx: number, rz: number, seg: number, rows: number) {
  const prof: [number, number][] = []
  for (let k = 0; k <= rows; k++) { const t = -Math.PI / 2 + (Math.PI * k) / rows; prof.push([rx * Math.cos(t), cz + rz * Math.sin(t)]) }
  prof[0][0] = 0; prof[rows][0] = 0
  lathe(p, cx, cy, prof, seg, 0, 0, 2 * Math.PI, true)
}

type Edge = { a: XY; b: XY; u: XY; n: XY; len: number }
const edgeOf = (a: XY, b: XY): Edge => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1])
  return { a, b, u: [(b[0] - a[0]) / len, (b[1] - a[1]) / len], n: outN(a, b), len }
}
const at = (e: Edge, s: number, z: number, d: number): V3 => [e.a[0] + e.u[0] * s + e.n[0] * d, e.a[1] + e.u[1] * s + e.n[1] * d, z]
/** A flat panel (polygon in s, z; triangulated) in the face, set out by d. */
function panel(p: Part, e: Edge, pts: XY[], d = 0.05) {
  const nn: V3 = [e.n[0], e.n[1], 0]
  if (pts.length <= 4) { poly(p, pts.map(([s, z]) => at(e, s, z, d)), nn); return }
  let ring = pts
  const a2 = ring.reduce((acc, q, i) => { const r = ring[(i + 1) % ring.length]; return acc + q[0] * r[1] - r[0] * q[1] }, 0)
  if (a2 < 0) ring = [...ring].reverse()
  for (const [a, b, c] of triangulate(ring)) poly(p, [at(e, ...ring[a], d), at(e, ...ring[b], d), at(e, ...ring[c], d)], nn)
}
/** A relief block on a face: s0..s1, z0..z1, standing d0..d1 out from it. */
function relief(p: Part, e: Edge, s0: number, s1: number, z0: number, z1: number, d1: number, d0 = 0, top = true, bottom = false, front = true) {
  const nn: V3 = [e.n[0], e.n[1], 0], uu: V3 = [e.u[0], e.u[1], 0]
  if (front) poly(p, [at(e, s0, z0, d1), at(e, s1, z0, d1), at(e, s1, z1, d1), at(e, s0, z1, d1)], nn)
  poly(p, [at(e, s0, z0, d0), at(e, s0, z0, d1), at(e, s0, z1, d1), at(e, s0, z1, d0)], [-uu[0], -uu[1], 0])
  poly(p, [at(e, s1, z0, d1), at(e, s1, z0, d0), at(e, s1, z1, d0), at(e, s1, z1, d1)], uu)
  if (top) poly(p, [at(e, s0, z1, d0), at(e, s0, z1, d1), at(e, s1, z1, d1), at(e, s1, z1, d0)], UP)
  if (bottom) poly(p, [at(e, s0, z0, d0), at(e, s1, z0, d0), at(e, s1, z0, d1), at(e, s0, z0, d1)], DN)
}
/** A triangular pediment relief over s0..s1 from z0 rising h; raking tops in `roof`. */
function pediment(p: Part, roof: Part, e: Edge, s0: number, s1: number, z0: number, h: number, d1: number, d0 = 0, back = false) {
  const sm = (s0 + s1) / 2, nn: V3 = [e.n[0], e.n[1], 0]
  poly(p, [at(e, s0, z0, d1), at(e, s1, z0, d1), at(e, sm, z0 + h, d1)], nn)
  const half = (s1 - s0) / 2, l = Math.hypot(half, h)
  const nl: V3 = norm([-e.u[0] * h / l, -e.u[1] * h / l, half / l])
  const nr: V3 = norm([e.u[0] * h / l, e.u[1] * h / l, half / l])
  poly(roof, [at(e, s0, z0, d0), at(e, s0, z0, d1), at(e, sm, z0 + h, d1), at(e, sm, z0 + h, d0)], nl)
  poly(roof, [at(e, sm, z0 + h, d0), at(e, sm, z0 + h, d1), at(e, s1, z0, d1), at(e, s1, z0, d0)], nr)
  if (back) poly(p, [at(e, s0, z0, d0), at(e, s1, z0, d0), at(e, sm, z0 + h, d0)], [-nn[0], -nn[1], 0])
  poly(p, [at(e, s0, z0, d0), at(e, s1, z0, d0), at(e, s1, z0, d1), at(e, s0, z0, d1)], DN) // its underside
}
/** A segmental (arched) pediment cap: a curved band over s0..s1. */
function segCap(p: Part, e: Edge, s0: number, s1: number, z0: number, h: number, d1: number, seg = 6, d0 = 0) {
  const sm = (s0 + s1) / 2, half = (s1 - s0) / 2
  const R = (half * half + h * h) / (2 * h), zc = z0 + h - R
  const pts: XY[] = []
  for (let k = 0; k <= seg; k++) {
    const s = s0 + ((s1 - s0) * k) / seg
    pts.push([s, zc + Math.sqrt(Math.max(0, R * R - (s - sm) ** 2))])
  }
  const nn: V3 = [e.n[0], e.n[1], 0]
  for (let k = 0; k < seg; k++) {
    // front face (a strip down to z0) and the curved top
    poly(p, [at(e, pts[k][0], z0, d1), at(e, pts[k + 1][0], z0, d1), at(e, pts[k + 1][0], pts[k + 1][1], d1), at(e, pts[k][0], pts[k][1], d1)], nn)
    const t: V3 = norm([0, 0, 1])
    poly(p, [at(e, pts[k][0], pts[k][1], d0), at(e, pts[k][0], pts[k][1], d1), at(e, pts[k + 1][0], pts[k + 1][1], d1), at(e, pts[k + 1][0], pts[k + 1][1], d0)], t)
  }
  poly(p, [at(e, s0, z0, d0), at(e, s1, z0, d0), at(e, s1, z0, d1), at(e, s0, z0, d1)], DN) // its underside
}
/** Round-headed outline in (s, z): sill z0, springing zs, width w. */
function archPts(sc: number, w: number, z0: number, zs: number, seg: number): XY[] {
  const r = w / 2, pts: XY[] = [[sc - r, z0], [sc + r, z0]]
  for (let k = 0; k <= seg; k++) { const t = (Math.PI * k) / seg; pts.push([sc + r * Math.cos(t), zs + r * Math.sin(t)]) }
  return pts
}
const rectPts = (sc: number, w: number, z0: number, z1: number): XY[] => [[sc - w / 2, z0], [sc + w / 2, z0], [sc + w / 2, z1], [sc - w / 2, z1]]

// ---------------------------------------------------------------------------
// Plan: OSM way/244159210 read in the turned frame (bearing 359.3, origin the
// outline centroid), squared up and mirrored about the axis (y = 0 here,
// AY = 0.2 m north of the centroid in the real frame). x runs west → east;
// the facade is at the east end.

const FX0 = 104.6 // facade wall plane (OSM front 106.5–107.0 incl. the columns)
const TA: XY = [-29.4, 59.5], TR = 18.5 // transept apses (OSM tips y +79.0 / −77.1)
const WA: XY = [-90.3, 0], WR = 19.8 // west apse (OSM tip x −110.0)
const DC: XY = [-29.4, 0] // dome centre (OSM dome rings 117968816 / 149240100)
function arc(c: XY, r: number, a0: number, a1: number, n: number): XY[] {
  return Array.from({ length: n + 1 }, (_, k) => { const t = ((a0 + ((a1 - a0) * k) / n) * Math.PI) / 180; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)] as XY })
}
function plan(D: boolean): XY[] {
  const na = D ? 12 : 7
  const north: XY[] = [
    [FX0, 57.35], [90.8, 57.35], [90.8, 42.7], [89.1, 42.7], [89.1, 37.3], [46.3, 37.3], [46.3, 48.6], [23.2, 48.6],
    [23.2, 52.0], [3.6, 52.0], [2.0, 54.4], [-3.5, 58.0], [-7.9, 59.5],
    ...arc(TA, TR, 0, 180, na),
    [-51.4, 59.5], [-58.6, 57.0], [-62.6, 54.3], [-87.0, 54.3], [-87.0, 41.5], [-84.3, 41.5], [-84.3, 33.5], [-87.5, 31.5],
    ...arc(WA, WR, 105, 180, Math.round(na * 0.45)),
  ]
  // drop the west axis point from the mirror so it appears once
  const south = [...north].reverse().map(([x, y]): XY => [x, -y]).slice(1)
  return [[FX0, 0], ...north, ...south]
}

// Heights above the basilica floor (= the top of the steps, y = 0).
const PL = 1.2 // plinth
const ORD = 28.5 // top of the giant order's capitals
const ENT = 34.4 // top of the main entablature (photo, scaled to 45.55)
const ATT = 44.4 // top of the attic cornice
const BAL = 45.55 // balustrade top: published facade height 45.55 m
const RF = 44.0 // flat lead roofs behind the attic
const RIDGE = 53.0 // nave / transept roof ridge (estimated; OSM 54–60)

function build(D: boolean) {
  // `shade`: the recessed travertine between columns and buttresses, which
  // photos show in shadow (doorways and openings are `window`, glowing at night)
  const stone = new Part(), trim = new Part(), lead = new Part(), win = new Part(), shade = new Part(), gilt = new Part()
  const COLSEG = D ? 12 : 6
  // what stands on the roof starts on the terraces at RF (detail) or on the
  // low model's flat top at BAL, so nothing hangs in the body
  const RF0 = D ? RF : BAL
  let last = 0
  const mark = (label: string) => { const t = [stone, trim, lead, win, shade, gilt].reduce((n, q) => n + q.triangles, 0); if (process.env.DEBUG) console.log(label.padEnd(12), t - last); last = t }

  // --- the body: the plan to the attic, its entablature and cornice --------
  const P = plan(D)
  // (the facade's front is drawn with the facade, below)
  walls(stone, P, 0, D ? ATT : BAL, false, (a, b) => Math.abs(a[0] - FX0) < 0.01 && Math.abs(b[0] - FX0) < 0.01)
  const inner = offset(P, -1.0)
  // the travertine-paved roof terraces (the low model drops the parapet)
  if (D) { cap(stone, inner, RF, true); walls(stone, inner, RF, BAL, true) } else cap(stone, P, BAL, true)
  // plinth
  if (D) { const pl = offset(P, 0.3); walls(trim, pl, 0, PL); annulus(trim, pl, P, PL, true) }
  // main entablature: bevelled underside, face, flat top
  const e1 = offset(P, 0.55)
  if (D) { band(trim, P, ORD, e1, ORD + 0.6); walls(trim, e1, ORD + 0.6, ENT) } else band(trim, P, ORD, e1, ENT)
  if (D) annulus(trim, e1, P, ENT, true)
  // attic cornice and the balustrade on it
  const c1 = offset(P, 0.45)
  const b0 = offset(P, -0.2)
  if (D) {
    band(trim, P, ATT - 0.9, c1, ATT - 0.3); walls(trim, c1, ATT - 0.3, ATT)
    annulus(trim, c1, offset(P, -0.2), ATT, true)
    const b1 = offset(P, -0.75)
    walls(trim, b0, ATT, ATT + 0.25); walls(trim, b0, BAL - 0.2, BAL)
    annulus(trim, b0, b1, BAL, true); annulus(trim, b0, b1, BAL - 0.2, false); annulus(trim, b0, b1, ATT + 0.25, true)
    walls(trim, b1, ATT, BAL, true)
    annulus(stone, b1, inner, BAL, true) // the parapet's top, closing the slot behind the balustrade
    const mid = offset(P, -0.47)
    for (let i = 0; i < mid.length; i++) {
      const a = mid[i], b = mid[(i + 1) % mid.length], l = Math.hypot(b[0] - a[0], b[1] - a[1])
      const n = Math.floor(l / 1.1)
      for (let k = 1; k < n; k++) {
        const t = k / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t
        if (x > FX0 - 3.7 && Math.abs(Math.abs(y) - 46.6) < 5.1) continue // inside the clock blocks
        cyl(trim, x, y, 0.17, ATT + 0.25, BAL - 0.2, 4, false, Math.PI / 4)
      }
    }
  }
  mark('body')

  // --- Michelangelo's flanks: giant pilasters, windows in three tiers --------
  const isFront = (a: XY, b: XY) => Math.abs(a[0] - FX0) < 0.01 && Math.abs(b[0] - FX0) < 0.01
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length], e = edgeOf(a, b)
    if (isFront(a, b) || e.len < 2.2) continue
    const onArc = Math.abs(Math.hypot(a[0] - TA[0], Math.abs(a[1]) - TA[1]) - TR) < 0.05 && Math.abs(Math.hypot(b[0] - TA[0], Math.abs(b[1]) - TA[1]) - TR) < 0.05
      || Math.abs(Math.hypot(a[0] - WA[0], a[1]) - WR) < 0.05 && Math.abs(Math.hypot(b[0] - WA[0], b[1]) - WR) < 0.05
    const nb = onArc ? 1 : e.len < 6 ? 0 : Math.max(1, Math.round(e.len / 9.5))
    const w = nb ? e.len / nb : e.len
    // pilasters at the bay boundaries (paired in the detail model)
    const pw = D ? 1.1 : 1.8, pd = D ? 0.45 : 0.4
    const bounds = nb ? Array.from({ length: nb + 1 }, (_, k) => k * w) : [0, e.len]
    if (!onArc || D) for (const s of bounds) {
      if (onArc && s > 0) continue // one pilaster per arc vertex
      const offs = D && !onArc && e.len > 4 ? [-0.75, 0.75] : [0]
      for (const o of offs) {
        let s0 = s + o - pw / 2, s1 = s + o + pw / 2
        if (s0 < 0.05) { s0 = 0.05; s1 = s0 + pw }
        if (s1 > e.len - 0.05) { s1 = e.len - 0.05; s0 = s1 - pw }
        relief(trim, e, s0, s1, PL, ORD, pd, 0, false)
        if (D) relief(stone, e, s0, s1, ENT, ATT - 0.9, 0.25, 0, false) // attic strip
      }
    } else if (onArc) {
      // low model: one bold pilaster on each apse vertex
      relief(trim, e, 0.05, 0.05 + pw, PL, ORD, pd, 0, false)
    }
    // windows: a tall lower window, a square middle one, an attic window
    for (let k = 0; k < Math.max(nb, 0); k++) {
      const sc = (k + 0.5) * w
      const ww = Math.min(2.6, w - (onArc ? 2.2 : D ? 3.4 : 2.8))
      if (ww < 1.2) continue
      // low model: one broad panel per bay (the windows thinned for the budget)
      panel(win, e, D ? archPts(sc, ww, 9.0, 15.8, 6) : rectPts(sc, Math.min(3.6, w - 2.6), 8.0, 18.0), 0.05)
      if (D) {
        relief(trim, e, sc - ww / 2 - 0.35, sc + ww / 2 + 0.35, 8.6, 9.0, 0.3, 0, true, true)
        if (k % 2 === 0) pediment(trim, trim, e, sc - ww / 2 - 0.6, sc + ww / 2 + 0.6, 17.6, 1.2, 0.35)
        else segCap(trim, e, sc - ww / 2 - 0.6, sc + ww / 2 + 0.6, 17.6, 1.0, 0.35)
        panel(win, e, rectPts(sc, ww * 0.8, 21.0, 24.4), 0.05)
      }
      if (D) panel(win, e, rectPts(sc, Math.min(2.2, ww), 37.4, 40.6), 0.05)
    }
  }
  mark('flanks')

  // --- roofs: nave, transepts and west arm, gabled lead; apse half-cones ----
  const RH = 13.8 // half the nave / transept width (27.5 m)
  function gable(x0: number, x1: number, y0: number, y1: number, alongX: boolean) {
    const mid = alongX ? (y0 + y1) / 2 : (x0 + x1) / 2
    if (alongX) {
      const C: V3 = [x1, mid, RIDGE], Dd: V3 = [x0, mid, RIDGE]
      quadOut(lead, [x0, y0, RF0], [x1, y0, RF0], C, Dd, [0, mid, 0]); quadOut(lead, [x0, y1, RF0], [x1, y1, RF0], C, Dd, [0, mid, 0])
      poly(stone, [[x0, y0, RF0], [x0, mid, RIDGE], [x0, y1, RF0]], [-1, 0, 0])
      poly(stone, [[x1, y0, RF0], [x1, y1, RF0], [x1, mid, RIDGE]], [1, 0, 0])
    } else {
      const C: V3 = [mid, y1, RIDGE], Dd: V3 = [mid, y0, RIDGE]
      quadOut(lead, [x0, y0, RF0], [x0, y1, RF0], C, Dd, [mid, 0, 0]); quadOut(lead, [x1, y0, RF0], [x1, y1, RF0], C, Dd, [mid, 0, 0])
      poly(stone, [[x0, y0, RF0], [x1, y0, RF0], [mid, y0, RIDGE]], [0, -1, 0])
      poly(stone, [[x0, y1, RF0], [x1, y1, RF0], [mid, y1, RIDGE]], [0, 1, 0])
    }
  }
  gable(DC[0] + 30, 89.1, -RH, RH, true) // nave
  gable(WA[0], DC[0] - 30, -RH, RH, true) // west arm
  gable(DC[0] - RH, DC[0] + RH, 30, TA[1], false) // north transept
  gable(DC[0] - RH, DC[0] + RH, -TA[1], -30, false) // south transept
  // apse roofs: half-cones from the eaves to the ridge
  const cone: [number, number][] = [[RH, RF0], [0, RIDGE]]
  lathe(lead, TA[0], TA[1], cone, D ? 12 : 6, 0, 0, Math.PI, true)
  lathe(lead, TA[0], -TA[1], cone, D ? 12 : 6, 0, Math.PI, 2 * Math.PI, true)
  lathe(lead, WA[0], 0, cone, D ? 12 : 6, 0, Math.PI / 2, 1.5 * Math.PI, true)
  mark('roofs')

  // --- corner domes ---------------------------------------------------------
  // East: Vignola / Della Porta's two cupolas over the Gregorian and
  // Clementine chapels (OSM 422977134/5 at (7.7, ±37)): octagonal podium,
  // drum of eight piers with paired columns round dark arched openings,
  // ribbed lead dome, lantern, cross.
  for (const s of [1, -1]) {
    const cx = 7.7, cy = s * 37.0
    const oct = circle(cx, cy, 10.0, 8, Math.PI / 8)
    prism(stone, oct, RF0, 47.0, false)
    lathe(trim, cx, cy, D ? [[10.0, 46.4], [10.4, 46.8], [10.4, 47.2], [8.8, 47.2]] : [[10.4, 46.6], [10.4, 47.2], [8.8, 47.2]], 8, Math.PI / 8)
    const Z0 = 47.2, Z1 = 54.4, RP = 8.0 // pier fronts (photo: drum ~17 m across the columns)
    walls(win, circle(cx, cy, 6.0, D ? 16 : 8), Z0, Z1)
    for (let k = 0; k < 8; k++) {
      const a = (Math.PI / 4) * k + Math.PI / 8, ca = Math.cos(a), sa = Math.sin(a)
      const pt = (r: number, t: number): XY => [cx + r * ca - t * sa, cy + r * sa + t * ca]
      const hw = D ? 0.95 : 1.25
      prism(stone, [pt(5.9, -hw), pt(RP, -hw), pt(RP, hw), pt(5.9, hw)], Z0, Z1, false)
      if (D) for (const t of [-0.82, 0.82]) {
        const [x, y] = pt(RP + 0.3, t)
        cyl(trim, x, y, 0.33, Z0 + 0.4, Z1 - 0.5, 8)
        lathe(trim, x, y, [[0.33, Z1 - 0.5], [0.48, Z1], [0, Z1]], 6)
        box(trim, x - 0.42, x + 0.42, y - 0.42, y + 0.42, Z0, Z0 + 0.4)
      }
      if (D) {
        // the arch head over the opening between this pier and the next
        const a2 = a + Math.PI / 8, c2 = Math.cos(a2), s2 = Math.sin(a2)
        const r0 = 7.5, half = r0 * Math.tan(Math.PI / 8) - hw
        const e = edgeOf([cx + r0 * c2 + half * s2, cy + r0 * s2 - half * c2], [cx + r0 * c2 - half * s2, cy + r0 * s2 + half * c2])
        const pts: XY[] = [[0, Z1], [0, Z1 - 2.6]]
        for (let q = 0; q <= 8; q++) { const t = Math.PI - (Math.PI * q) / 8; pts.push([e.len / 2 + (e.len / 2) * Math.cos(t), Z1 - 2.6 + (e.len / 2) * Math.sin(t)]) }
        pts.push([e.len, Z1 - 2.6], [e.len, Z1])
        panel(stone, e, pts, 0)
      }
    }
    // the ring over the piers, closed underneath (no gap over the openings)
    lathe(trim, cx, cy, D ? [[6.0, Z1], [RP + 0.7, Z1], [RP + 0.7, Z1 + 1.2], [6.0, Z1 + 1.2]] : [[6.0, Z1], [RP + 0.7, Z1], [RP + 0.7, Z1 + 1.2], [7.9, Z1 + 1.2]], 8)
    lathe(stone, cx, cy, [[7.9, Z1 + 1.2], [7.9, Z1 + 2.5]], D ? 16 : 8)
    // the dome sits on its cornice (low model: a plain bevel up to it)
    lathe(trim, cx, cy, D ? [[7.9, Z1 + 2.5], [8.3, Z1 + 2.8], [7.6, Z1 + 2.9]] : [[7.9, Z1 + 2.5], [7.6, Z1 + 2.9]], D ? 16 : 8)
    // ribbed dome (photo: rise ~8 m)
    const dprof: [number, number][] = [[7.6, 57.3], [7.3, 59.4], [6.4, 61.6], [4.7, 63.6], [2.6, 64.9], [1.7, 65.2]]
    ribbedDome(lead, cx, cy, D ? dprof : [dprof[0], dprof[2], dprof[3], dprof[5]], 8, D ? 2 : 1, 0.3, 1.0, D ? 0 : -1, 0, trim)
    // lantern, spire, ball and cross (cross top ~74 m from photos)
    const L0 = 65.2, L1 = 67.8
    cyl(stone, cx, cy, 1.6, L0, L1, D ? 12 : 8)
    if (D) for (let k = 0; k < 8; k++) { const a = (Math.PI / 4) * k; cyl(trim, cx + 1.9 * Math.cos(a), cy + 1.9 * Math.sin(a), 0.17, L0, L1, 6) }
    lathe(trim, cx, cy, [[2.15, L1], [2.15, L1 + 0.6], [1.5, L1 + 0.6]], D ? 12 : 8)
    lathe(lead, cx, cy, [[1.6, L1 + 0.6], [1.0, L1 + 1.6], [0.45, L1 + 2.8], [0.2, L1 + 3.1]], D ? 12 : 6, 0, 0, 2 * Math.PI, true)
    ellipsoid(gilt, cx, cy, L1 + 3.5, 0.45, 0.45, D ? 10 : 5, D ? 6 : 2)
    const t = 0.16
    box(gilt, cx - t, cx + t, cy - t, cy + t, L1 + 3.9, 74.2)
    box(gilt, cx - t, cx + t, cy - 0.8, cy + 0.8, 73.0, 73.4, true)
  }
  // West: two low lead saucer domes over the corner chapels (OSM 1083232914/5,
  // 54–60 m, no drum or lantern shows in photos from the north and west).
  for (const s of [1, -1]) {
    const cx = -66.4, cy = s * 37.0
    cyl(stone, cx, cy, 9.0, RF0, 47.5, D ? 24 : 8, false)
    lathe(trim, cx, cy, [[9.0, 47.5], [9.4, 47.9], [8.6, 48.0]], D ? 24 : 8)
    lathe(lead, cx, cy, D ? [[8.6, 48.0], [7.6, 50.6], [5.0, 52.6], [1.6, 53.6]] : [[8.6, 48.0], [6.4, 51.8], [1.6, 53.6], [0, 53.8]], D ? 24 : 8, 0, 0, 2 * Math.PI, true) // (low: closed at the top)
    if (D) {
      cyl(stone, cx, cy, 1.6, 53.6, 55.6, 10)
      lathe(lead, cx, cy, [[1.8, 55.6], [0.9, 56.6], [0, 57.0]], 10, 0, 0, 2 * Math.PI, true)
    }
  }
  // Small oval saucers over the chapels flanking the transepts (OSM
  // 1580924584–6, 1420231564: 54–57 m hipped).
  if (D) for (const x of [-14.5, -46.5]) for (const s of [1, -1]) {
    lathe(lead, x, s * 53.2, [[4.4, RF], [3.8, 45.8], [2.2, 47.0], [0, 47.4]], D ? 12 : 6, 0, 0, 2 * Math.PI, true)
  }
  mark('cupolas')

  // --- the crossing podium and Michelangelo's drum --------------------------
  const [cx, cy] = DC
  {
    // octagonal podium (OSM 149240100: 64 m across, chamfered at ±16 m)
    const H = 31.9, C = 16.2
    const oct: XY[] = [[cx + H, cy - C], [cx + H, cy + C], [cx + C, cy + H], [cx - C, cy + H], [cx - H, cy + C], [cx - H, cy - C], [cx - C, cy - H], [cx + C, cy - H]]
    prism(stone, oct, RF0, 50.6, false)
    // its lead roof slopes up to the drum's foot
    const ring = circle(cx, cy, 29.8, oct.length * (D ? 4 : 2), Math.PI / 8)
    const o2 = oct.length * (D ? 4 : 2)
    for (let i = 0; i < o2; i++) {
      // project each ring vertex out to the octagon along its ray
      void i
    }
    lathe(lead, cx, cy, [[31.0, 50.6], [29.8, 53.6]], D ? 32 : 16, Math.PI / 8)
    // flat lead between the octagon and the cone
    for (let i = 0; i < 8; i++) {
      const a = oct[i], b = oct[(i + 1) % 8]
      const angA = Math.atan2(a[1] - cy, a[0] - cx), angB = Math.atan2(b[1] - cy, b[0] - cx)
      let a1 = angB; if (a1 < angA) a1 += 2 * Math.PI
      const n = D ? 4 : 1
      for (let k = 0; k < n; k++) {
        const t0 = angA + ((a1 - angA) * k) / n, t1 = angA + ((a1 - angA) * (k + 1)) / n
        const p0: V3 = [a[0] + (b[0] - a[0]) * (k / n), a[1] + (b[1] - a[1]) * (k / n), 50.6]
        const p1: V3 = [a[0] + (b[0] - a[0]) * ((k + 1) / n), a[1] + (b[1] - a[1]) * ((k + 1) / n), 50.6]
        const q0: V3 = [cx + 31.0 * Math.cos(t0), cy + 31.0 * Math.sin(t0), 50.6], q1: V3 = [cx + 31.0 * Math.cos(t1), cy + 31.0 * Math.sin(t1), 50.6]
        poly(lead, [p0, p1, q1, q0], UP)
      }
    }
    void ring
    // its cornice follows the octagon (round the lead, not under it)
    const o1 = offset(oct, 0.5)
    if (D) { band(trim, oct, 50.0, o1, 50.4); walls(trim, o1, 50.4, 50.6) } else band(trim, oct, 50.0, o1, 50.6)
    annulus(trim, o1, oct, 50.6, true)
  }
  const RING = D ? 64 : 24
  // drum podium (plain), its cornice
  cyl(stone, cx, cy, 29.6, 53.6, 60.4, RING)
  lathe(trim, cx, cy, D ? [[29.6, 60.0], [30.2, 60.5], [30.2, 61.0], [24.6, 61.0]] : [[29.6, 60.2], [30.2, 61.0], [24.6, 61.0]], RING)
  // drum wall with its 16 windows, buttresses with paired columns
  const DW = 24.6, DZ0 = 61.0, DZ1 = 74.0
  {
    const n = D ? 64 : 32
    const wall = circle(cx, cy, DW, n, Math.PI / n)
    walls(shade, wall, DZ0, DZ1)
    // windows: one per bay, centred between buttresses (bays on the axes)
    for (let k = 0; k < 16; k++) {
      const a = (k * 22.5 * Math.PI) / 180
      const t = Math.PI / 2
      const c: XY = [cx + (DW + 0.02) * Math.cos(a), cy + (DW + 0.02) * Math.sin(a)]
      const e = edgeOf([c[0] + 1 * Math.cos(a - t), c[1] + 1 * Math.sin(a - t)], [c[0] + 1 * Math.cos(a + t), c[1] + 1 * Math.sin(a + t)])
      panel(win, e, rectPts(1, D ? 3.6 : 4.4, D ? 63.2 : 62.4, D ? 70.6 : 71.6), 0.06)
      if (D) {
        // (set 0.15 m into the many-sided wall, so no slit opens behind them)
        relief(trim, e, 1 - 2.1, 1 + 2.1, 63.2, 63.6, 0.35, -0.15, true, true)
        relief(trim, e, 1 - 2.0, 1 - 1.6, 63.6, 70.8, 0.3, -0.15, false)
        relief(trim, e, 1 + 1.6, 1 + 2.0, 63.6, 70.8, 0.3, -0.15, false)
        if (k % 2 === 0) pediment(trim, trim, e, 1 - 2.3, 1 + 2.3, 70.8, 1.3, 0.45, -0.15)
        else segCap(trim, e, 1 - 2.3, 1 + 2.3, 70.8, 1.1, 0.45, 6, -0.15)
      }
    }
    for (let k = 0; k < 16; k++) {
      const a = ((11.25 + 22.5 * k) * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a)
      const pt = (r: number, t: number): XY => [cx + r * ca - t * sa, cy + r * sa + t * ca]
      const hw = 1.9
      // (no inner face: it lies inside the drum wall)
      const bu = [pt(DW - 0.3, -hw), pt(28.2, -hw), pt(28.2, hw), pt(DW - 0.3, hw)]
      walls(stone, bu, DZ0, DZ1, false, (a) => a === bu[3])
      for (const t of [-1.45, 1.45]) {
        const [x, y] = pt(28.75, t)
        cyl(trim, x, y, 0.78, DZ0 + (D ? 0.5 : 0), DZ1 - (D ? 1.3 : 0), COLSEG, false, a)
        if (D) {
          box(trim, x - 1.0, x + 1.0, y - 1.0, y + 1.0, DZ0, DZ0 + 0.5)
          lathe(trim, x, y, [[0.78, DZ1 - 1.3], [1.05, DZ1 - 0.25], [1.1, DZ1 - 0.25], [1.1, DZ1], [0, DZ1]], 8, a)
        }
      }
      // entablature ressaut over the pair
      // (no inner face: it lies inside the entablature ring)
      const rs = [pt(DW, -2.6), pt(29.7, -2.6), pt(29.7, 2.6), pt(DW, 2.6)]
      walls(trim, rs, DZ1, 75.5, false, (a) => a === rs[3]); cap(trim, rs, 75.5, true); if (D) cap(trim, rs, DZ1, false)
      // attic pedestal strip above it
      if (D) {
        prism(stone, [pt(25.4, -1.6), pt(26.4, -1.6), pt(26.4, 1.6), pt(25.4, 1.6)], 75.5, 81.0, false)
        // garland panel between the strips (a festoon relief, bold and flat)
        const a2 = a + (11.25 * Math.PI) / 180
        const c: XY = [cx + 25.6 * Math.cos(a2), cy + 25.6 * Math.sin(a2)] // on the attic
        const e = edgeOf([c[0] + Math.sin(a2), c[1] - Math.cos(a2)], [c[0] - Math.sin(a2), c[1] + Math.cos(a2)])
        const g: XY[] = []
        for (let q = 0; q <= 8; q++) { const t = (Math.PI * q) / 8; g.push([1 - 2.6 * Math.cos(t), 78.6 - 1.3 * Math.sin(t)]) }
        g.push([1 + 2.6, 79.4], [1 - 2.6, 79.4])
        panel(trim, e, g, 0.06)
      }
    }
  }
  // main entablature ring, attic, attic cornice
  lathe(trim, cx, cy, D ? [[DW, DZ1], [25.6, DZ1 + 0.3], [25.6, 75.5]] : [[25.6, DZ1], [25.6, 75.5]], RING)
  annulus(trim, circle(cx, cy, 25.6, RING), circle(cx, cy, DW, RING), 75.5, true)
  cyl(stone, cx, cy, 25.6, 75.5, 81.0, RING)
  lathe(trim, cx, cy, D ? [[25.6, 81.0], [26.7, 81.5], [26.7, 82.0], [25.9, 82.1]] : [[25.6, 81.0], [26.7, 82.0], [25.9, 82.1]], RING)
  mark('drum')

  // --- the dome: 16 double ribs, three tiers of lucarnes ---------------------
  const DPROF: [number, number][] = ([[25.9, 84.6], [25.3, 87.4], [23.8, 91.3], [21.6, 95.8], [19.2, 99.6], [16.3, 103.4], [12.9, 106.6], [10.0, 109.0], [8.0, 110.7]] as [number, number][]).map(([r, z]) => [r, 82.1 + ((z - 84.6) * 27.9) / 26.1])
  ribbedDome(lead, cx, cy, D ? refine(DPROF, 2) : [DPROF[0], DPROF[2], DPROF[4], DPROF[5], DPROF[6], DPROF[7], DPROF[8]], 16, D ? 4 : 1, 0.55, 2.2, D ? 1 : 0, (11.25 * Math.PI) / 180, trim)
  // lucarnes between the ribs (bays on the axes)
  {
    const prof = refine(DPROF, 4)
    const rAt = (z: number) => {
      for (let k = 0; k < prof.length - 1; k++) if (z >= prof[k][1] && z <= prof[k + 1][1]) {
        const t = (z - prof[k][1]) / (prof[k + 1][1] - prof[k][1]); return prof[k][0] + (prof[k + 1][0] - prof[k][0]) * t
      }
      return prof[prof.length - 1][0]
    }
    const tiers: [number, number, number, boolean][] = [[90.0, 2.2, 2.8, true], [99.2, 1.7, 2.1, true], [105.6, 1.2, 1.2, false]]
    if (D) for (const [z0, w, h, gable] of tiers) {
      if (!D && (!gable || z0 > 95)) continue
      for (let k = 0; k < 16; k++) {
        const a = (k * 22.5 * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a)
        const r0 = rAt(z0), r1 = rAt(z0 + h)
        if (D && gable) {
          // a dormer: a stone frame with a dark window, standing out of the
          // lead, under a small pediment
          const rf = r0 + 0.5
          const e = edgeOf([cx + rf * ca + (w / 2 + 0.3) * sa, cy + rf * sa - (w / 2 + 0.3) * ca], [cx + rf * ca - (w / 2 + 0.3) * sa, cy + rf * sa + (w / 2 + 0.3) * ca])
          relief(trim, e, 0, e.len, z0 - 0.3, z0 + h, 0, r1 - rf - 0.3, true, true)
          panel(win, e, rectPts(e.len / 2, w * 0.7, z0, z0 + h * 0.85), 0.06)
          pediment(trim, trim, e, -0.15, e.len + 0.15, z0 + h, 0.7, 0.15, r1 - rf - 0.8)
        } else {
          // a flat dark window lying on the lead (low model, and the oculi)
          const t = Math.PI / 2, rr0 = r0 + 0.12, rr1 = r1 + 0.12
          const q = (r: number, z: number, s: number): V3 => [cx + r * ca + s * Math.cos(a + t), cy + r * sa + s * Math.sin(a + t), z]
          const n = norm([ca * (h), sa * (h), r0 - r1])
          poly(win, [q(rr0, z0, -w / 2), q(rr0, z0, w / 2), q(rr1, z0 + h, w / 2), q(rr1, z0 + h, -w / 2)], n)
        }
      }
    }
  }
  mark('dome')

  // --- the lantern -------------------------------------------------------------
  {
    const G0 = 109.8, G1 = 111.4
    lathe(trim, cx, cy, D ? [[8.0, G0], [8.6, G0 + 0.4], [8.6, G1], [4.6, G1]] : [[8.0, G0], [8.6, G1], [4.6, G1]], D ? 32 : 8, D ? 0 : Math.PI / 8)
    if (D) {
      for (let k = 0; k < 64; k++) { const a = (2 * Math.PI * k) / 64; cyl(trim, cx + 8.3 * Math.cos(a), cy + 8.3 * Math.sin(a), 0.1, G1, G1 + 1.0, 4) }
      lathe(trim, cx, cy, [[8.15, G1 + 1.0], [8.45, G1 + 1.0], [8.45, G1 + 1.25], [8.15, G1 + 1.25], [8.15, G1 + 1.0]], 32)
    }
    const L0 = G1, L1 = 116.6
    const core = circle(cx, cy, 4.6, D ? 16 : 8, Math.PI / 8)
    walls(stone, core, L0, L1 + 1.4)
    for (let i = 0; i < core.length; i++) {
      const e = edgeOf(core[i], core[(i + 1) % core.length])
      const m = Math.atan2((core[i][1] + core[(i + 1) % core.length][1]) / 2 - cy, (core[i][0] + core[(i + 1) % core.length][0]) / 2 - cx)
      const k = Math.round((m / (Math.PI / 4)) * 2)
      if (!D || k % 2 === 0) panel(win, e, D ? archPts(e.len / 2, 1.2, L0 + 1.4, L1 - 2.2, 6) : rectPts(e.len / 2, e.len * 0.6, L0 + 1.2, L1 - 1.4), 0.04)
    }
    // eight buttresses with paired columns
    for (let k = 0; k < 8; k++) {
      const a = ((22.5 + 45 * k) * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a)
      const pt = (r: number, t: number): XY => [cx + r * ca - t * sa, cy + r * sa + t * ca]
      prism(stone, [pt(4.4, -0.55), pt(5.9, -0.55), pt(5.9, 0.55), pt(4.4, 0.55)], L0, L1, false)
      for (const t of [-0.62, 0.62]) {
        const [x, y] = pt(6.25, t)
        cyl(trim, x, y, 0.32, L0, L1 - (D ? 0.5 : 0), D ? 8 : 4, false, a)
        if (D) lathe(trim, x, y, [[0.32, L1 - 0.5], [0.46, L1], [0, L1]], 6)
      }
      prism(trim, [pt(4.4, -1.1), pt(6.8, -1.1), pt(6.8, 1.1), pt(4.4, 1.1)], L1, L1 + 1.4, true, D)
      if (!D) { const [x, y] = pt(6.0, 0); lathe(trim, x, y, [[0.45, L1 + 1.4], [0, L1 + 5.6]], 4, 0, 0, 2 * Math.PI, true) }
      if (D) {
        // candelabrum finial on the ressaut
        const [x, y] = pt(6.1, 0)
        lathe(trim, x, y, [[0.5, L1 + 1.4], [0.5, L1 + 2.2], [0.22, L1 + 2.6], [0.4, L1 + 3.6], [0.12, L1 + 5.4], [0, L1 + 5.8]], 6, 0, 0, 2 * Math.PI, true)
      }
    }
    lathe(trim, cx, cy, D ? [[4.6, L1], [6.1, L1], [6.1, L1 + 1.4], [5.2, L1 + 1.4]] : [[6.1, L1], [6.1, L1 + 1.4], [5.2, L1 + 1.4]], 8, Math.PI / 8)
    // attic and the ribbed spire
    const A1 = L1 + 4.6 // a tall attic with the candelabra (photo)
    lathe(stone, cx, cy, [[4.9, L1 + 1.4], [4.6, A1]], D ? 16 : 8, Math.PI / 8)
    // the spire sits on the attic's cornice (low model: a plain bevel)
    lathe(trim, cx, cy, D ? [[4.6, A1], [5.0, A1 + 0.3], [4.0, A1 + 0.4]] : [[4.6, A1], [4.0, A1 + 0.4]], D ? 16 : 8, Math.PI / 8)
    ribbedDome(lead, cx, cy, [[4.0, A1 + 0.4], [3.0, 123.6], [1.95, 125.6], [1.05, 127.9], [0.55, 129.9]], 8, D ? 2 : 0, 0.25, 0.6, D ? 0 : -1, Math.PI / 8, trim)
    // the gilt ball and cross (published 136.57 m to the top of the cross)
    lathe(gilt, cx, cy, [[0.65, 129.9], [0.4, 130.5], [0, 130.6]], D ? 10 : 6)
    // globe 2.50 m across, cross 3.33 m high with 2.40 m arms (vatican.va)
    ellipsoid(gilt, cx, cy, 131.95, 1.25, 1.25, D ? 16 : 6, D ? 10 : 3)
    const t = 0.24
    box(gilt, cx - t, cx + t, cy - t, cy + t, 133.1, 136.57)
    box(gilt, cx - t, cx + t, cy - 1.2, cy + 1.2, 134.9, 135.4, true)
  }
  mark('lantern')

  // --- Maderno's facade -------------------------------------------------------
  facade()
  mark('facade')
  // the two covered passages to the sacristy (OSM outline spurs on the south)
  box(stone, 21.0, 26.0, -73.6, -52.5, 0, 12.0, false, lead)
  box(stone, -6.2, -1.2, -72.6, -57.5, 0, 12.0, false, lead)

  function facade() {
    const front = edgeOf([FX0, -57.35], [FX0, 57.35]) // s = y + 57.35, facing east
    const S = (y: number) => y + 57.35
    // the central frontispiece stands 0.8 m proud
    const FP = 18.0, FPD = 1.6
    // its sides; its front is drawn below with the shaded bays
    relief(stone, front, S(-FP), S(FP), 0, ATT, FPD, 0, false, false, false)
    // its entablature and attic cornice break forward with it
    relief(trim, front, S(-FP) - 0.5, S(FP) + 0.5, ORD, ENT, FPD + 0.55, 0, true, true)
    relief(trim, front, S(-FP) - 0.4, S(FP) + 0.4, ATT - 0.9, ATT, FPD + 0.45, 0, true, true)
    // columns: eight giant Corinthian columns (OSM 244067213–18, 388852951/3;
    // photo centres ±4.9, ±12.2, ±16.2, ±26.6)
    for (const y0 of [4.9, 12.2, 16.2, 26.6]) for (const s of [1, -1]) {
      const y = s * y0, proud = y0 < FP ? FPD : 0
      const x = FX0 + proud + 1.5
      cyl(trim, x, y, 1.35, D ? PL : 0, ORD - (D ? 1.6 : 0), D ? 12 : 8, false, Math.PI / 8) // (the low model has no bases: from the ground)
      if (D) {
        box(trim, x - 1.7, x + 1.7, y - 1.7, y + 1.7, 0, PL)
        lathe(trim, x, y, [[1.3, ORD - 1.6], [1.75, ORD - 0.3], [1.8, ORD - 0.3], [1.8, ORD], [0, ORD]], 8)
        // the pilaster respond behind the column
        relief(stone, front, S(y) - 1.2, S(y) + 1.2, PL, ORD, proud + 0.3, 0, false)
      }
    }
    // giant pilasters on the outer bays
    for (const y0 of [39.2, 55.3]) for (const s of [1, -1]) {
      const y = s * y0, w = 3.6
      let s0 = S(y) - w / 2, s1 = S(y) + w / 2
      if (s1 > front.len - 0.05) { s1 = front.len - 0.05; s0 = s1 - w }
      if (s0 < 0.05) { s0 = 0.05; s1 = s0 + w }
      relief(trim, front, s0, s1, PL, ORD, 0.6, 0, false)
    }
    // the front faces of the wall and the frontispiece: the recessed bays
    // between the columns and pilasters, in shadow, lie in the same plane as
    // the stone round them (no panel over the wall)
    {
      const TOP = D ? ATT : BAL
      const fr = (p: Part, y0: number, y1: number, z0: number, z1: number, d: number) => panel(p, front, [[S(y0), z0], [S(y1), z0], [S(y1), z1], [S(y0), z1]], d)
      // frontispiece (y −18…18, standing FPD proud): plinth band, bays, upper wall
      fr(stone, -FP, FP, 0, PL, FPD)
      fr(stone, -FP, FP, ORD, ATT, FPD)
      for (const s of [1, -1]) {
        const bays: [number, number][] = [[4.9 + 1.35, 12.2 - 1.35], [16.2 + 1.35, FP]]
        let y = 4.9 - 1.35
        fr(shade, s > 0 ? 0 : -y, s > 0 ? y : 0, PL, ORD, FPD)
        for (const [b0, b1] of bays) {
          fr(stone, s > 0 ? y : -b0, s > 0 ? b0 : -y, PL, ORD, FPD)
          fr(shade, s > 0 ? b0 : -b1, s > 0 ? b1 : -b0, PL, ORD, FPD)
          y = b1
        }
      }
      // the wall on either side (y ±18…±57.35), and over the frontispiece in the low model
      for (const s of [1, -1]) {
        const y0 = FP, y1 = 57.35
        fr(stone, s > 0 ? y0 : -y1, s > 0 ? y1 : -y0, 0, PL, 0)
        fr(stone, s > 0 ? y0 : -y1, s > 0 ? y1 : -y0, ORD, TOP, 0)
        const bays: [number, number][] = [[FP, 26.6 - 1.35], [26.6 + 1.35, 39.2 - 1.8], [39.2 + 1.8, 55.3 - 1.8]]
        let y = y0
        for (const [b0, b1] of bays) {
          if (b0 > y) fr(stone, s > 0 ? y : -b0, s > 0 ? b0 : -y, PL, ORD, 0)
          fr(shade, s > 0 ? b0 : -b1, s > 0 ? b1 : -b0, PL, ORD, 0)
          y = b1
        }
        fr(stone, s > 0 ? y : -y1, s > 0 ? y1 : -y, PL, ORD, 0)
      }
      // the wall behind the frontispiece (hidden; what the bays' trim reaches back to)
      fr(stone, -FP, FP, 0, TOP, 0)
    }
    // openings: bays at 0 (centre), ±8.6, ±21.1, ±32.5, ±46.6
    const dOff = (y: number) => (Math.abs(y) < FP ? FPD : 0) + 0.05
    for (const s of [1, -1]) {
      const yb = (y0: number) => S(s * y0)
      // two outer portals and the arched side doors
      panel(win, front, rectPts(yb(21.1), 4.4, PL, 11.0), dOff(21.1))
      panel(win, front, archPts(yb(8.6), 2.2, PL, 7.6, D ? 8 : 4), dOff(8.6))
      // aedicule niche, arched passage (Arco delle Campane on the south)
      panel(win, front, archPts(yb(32.5), 2.6, 3.0, 8.4, D ? 8 : 4), dOff(32.5))
      panel(win, front, archPts(yb(46.6), 6.8, 0, 11.0, D ? 10 : 6), dOff(46.6))
      // upper arched windows (balconies on the portal bays), mezzanine
      panel(win, front, archPts(yb(21.1), 3.8, 17.4, 22.6, D ? 8 : 4), dOff(21.1))
      panel(win, front, archPts(yb(8.6), 2.2, 18.2, 22.2, D ? 8 : 4), dOff(8.6))
      panel(win, front, archPts(yb(32.5), 3.4, 17.6, 22.4, D ? 8 : 4), dOff(32.5))
      panel(win, front, archPts(yb(46.6), 3.4, 17.6, 22.4, D ? 8 : 4), dOff(46.6))
      panel(win, front, rectPts(yb(21.1), 2.2, 12.2, 14.0), dOff(21.1))
      panel(win, front, rectPts(yb(8.6), 1.8, 12.2, 14.0), dOff(8.6))
      // attic windows; belfry openings over the arches
      panel(win, front, rectPts(yb(21.1), 3.2, 36.2, 39.8), dOff(21.1))
      panel(win, front, rectPts(yb(32.5), 2.6, 36.4, 39.4), dOff(32.5))
      panel(win, front, rectPts(yb(46.6), 2.6, 35.8, 40.6), dOff(46.6))
      if (D) {
        // balcony slabs and window frames
        relief(trim, front, yb(21.1) - 2.4, yb(21.1) + 2.4, 15.8, 16.6, dOff(21.1) + 0.9, 0, true, true)
        relief(trim, front, yb(21.1) - 2.4, yb(21.1) + 2.4, 10.6, 11.4, dOff(21.1) + 0.5, 0, true, true)
        for (const y0 of [21.1, 8.6, 32.5, 46.6]) {
          const w = y0 === 8.6 ? 2.2 : y0 === 21.1 ? 3.4 : 3.0
          if (y0 === 21.1 || y0 === 32.5) pediment(trim, trim, front, yb(y0) - w / 2 - 0.7, yb(y0) + w / 2 + 0.7, 23.4 + w / 2, 1.2, dOff(y0) + 0.4)
          else segCap(trim, front, yb(y0) - w / 2 - 0.6, yb(y0) + w / 2 + 0.6, 22.6 + w / 2, 0.9, dOff(y0) + 0.4)
          relief(trim, front, yb(y0) - w / 2 - 0.45, yb(y0) - w / 2 - 0.05, 17.6, 22.4 + w / 2, dOff(y0) + 0.25, 0, true)
          relief(trim, front, yb(y0) + w / 2 + 0.05, yb(y0) + w / 2 + 0.45, 17.6, 22.4 + w / 2, dOff(y0) + 0.25, 0, true)
        }
        // attic window pediments over the portal bays, frames elsewhere
        segCap(trim, front, yb(21.1) - 2.4, yb(21.1) + 2.4, 40.2, 0.9, dOff(21.1) + 0.3)
        // the arched passage's surround and the columns of the side doors
        relief(trim, front, yb(46.6) - 3.6, yb(46.6) - 3.2, 0, 11.1, 0.4, 0, true)
        relief(trim, front, yb(46.6) + 3.2, yb(46.6) + 3.6, 0, 11.1, 0.4, 0, true)
        for (const o of [-2.6, 2.6]) cyl(stone, FX0 + dOff(21.1) + 0.45, s * 21.1 + o, 0.35, PL, 10.4, 8) // beside the doorway, not on it
      }
    }
    // central portal, the Loggia of Blessings above it, mezzanine
    panel(win, front, rectPts(S(0), 4.4, PL, 11.0), FPD + 0.05)
    panel(win, front, archPts(S(0), 3.8, 17.4, 22.6, D ? 8 : 4), FPD + 0.05)
    panel(win, front, rectPts(S(0), 2.4, 12.2, 14.0), FPD + 0.05)
    if (D) {
      relief(trim, front, S(0) - 2.6, S(0) + 2.6, 15.8, 16.6, FPD + 1.0, 0, true, true)
      pediment(trim, trim, front, S(0) - 2.6, S(0) + 2.6, 25.0, 1.3, FPD + 0.4)
      for (const o of [-2.6, 2.6]) cyl(stone, FX0 + FPD + 0.45, o, 0.35, PL, 10.4, 8)
      // the inscription frieze: a flat slightly darker band
    }
    // the central pediment (photo: ±15.3 m, apex 41.8 m), set on the frontispiece
    {
      const pe = edgeOf([FX0 + FPD + 0.05, -15.3], [FX0 + FPD + 0.05, 15.3])
      pediment(stone, lead, pe, 0, pe.len, ENT, 7.0, 0.1, -6.0, true)
      pediment(trim, trim, pe, -0.5, pe.len + 0.5, ENT - 0.2, 7.6, 0.75, 0.09)
      // the papal arms in the tympanum: a bold oval boss
      if (D) panel(trim, pe, circle(pe.len / 2, ENT + 2.6, 1.3, 10).map((q) => q), 0.3)
      else panel(trim, pe, [[pe.len / 2 - 1.1, ENT + 1.4], [pe.len / 2 + 1.1, ENT + 1.4], [pe.len / 2, ENT + 4.0]], 0.15)
    }
    // statues on the balustrade: Christ, John the Baptist and eleven apostles
    // (photo positions; the two outermost stand beside the clocks)
    const SX = FX0 - 0.6
    for (const y of [0, 5.4, -5.4, 12.4, -12.4, 16.4, -16.4, 27.0, -27.0, 39.0, -39.0, 55.0, -55.0]) {
      const h = y === 0 ? 6.0 : 5.65, z0 = D ? BAL + 0.5 : BAL
      if (D) box(trim, SX - 0.9, SX + 0.9, y - 0.9, y + 0.9, ATT, z0) // pedestal
      statue(SX, y, z0, h)
    }
    // the two clocks (Valadier) over the outer bays
    for (const s of [1, -1]) {
      const y = s * 46.6, X1 = FX0 - 0.1, X0 = X1 - 3.4
      // a bold block standing well over the attic (photo: crest to ~52–54 m)
      box(stone, X0, X1, y - 4.8, y + 4.8, ATT, 50.8)
      const e = edgeOf([X1, y - 4.8], [X1, y + 4.8])
      // dial: a gilt ring round a pale face, in one plane
      const dn = D ? 20 : 8, dO = circle(4.8, 48.0, 2.4, dn), dI = circle(4.8, 48.0, 2.0, dn)
      for (let k = 0; k < dn; k++) panel(gilt, e, [dO[k], dO[(k + 1) % dn], dI[(k + 1) % dn], dI[k]], 0.06)
      panel(trim, e, dI, 0.06)
      if (D) {
        // hands
        panel(gilt, e, [[4.7, 48.0], [4.9, 48.0], [4.9, 49.5], [4.7, 49.5]], 0.14)
        panel(gilt, e, [[4.7, 47.9], [5.9, 47.9], [5.9, 48.1], [4.7, 48.1]], 0.14)
      }
      // a scrolled segmental cap with the papal crown on it
      const ec = edgeOf([X1 + 0.1, y - 5.2], [X1 + 0.1, y + 5.2])
      segCap(trim, ec, 0, ec.len, 50.8, 1.6, 0.0, D ? 8 : 4)
      // the segmental cap is a front face only: close it with a stone block behind
      box(stone, X0, X1, y - 4.4, y + 4.4, 50.8, 52.0)
      lathe(trim, X0 + 1.7, y, [[1.5, 52.0], [1.6, 52.9], [1.1, 53.8], [1.3, 54.4], [0.5, 55.2], [0, 55.6]], D ? 10 : 4, 0, 0, 2 * Math.PI, true)
      // flanking figures (angels and saints)
      if (D) for (const o of [-5.6, 5.6]) statue(X1 - 1.2, y + o, ATT, 4.6, true)
    }
  }

  function statue(x: number, y: number, z0: number, h: number, kneel = false) {
    // a bold standing figure: robe flaring to the feet, shoulders, head
    const k = h / 5.65
    if (D) {
      lathe(trim, x, y, [[0.75 * k, z0], [0.7 * k, z0 + 1.2 * k], [0.55 * k, z0 + 2.8 * k], [0.62 * k, z0 + 3.9 * k], [0.62 * k, z0 + 4.3 * k], [0.25 * k, z0 + 4.55 * k], [0, z0 + 4.55 * k]], 8, 0, 0, 2 * Math.PI, true)
      ellipsoid(trim, x, y, z0 + 4.95 * k, 0.34 * k, 0.42 * k, 8, 5)
      // a raised arm / attribute
      if (!kneel) box(trim, x + 0.25 * k, x + 0.5 * k, y + 0.45 * k, y + 0.7 * k, z0 + 3.2 * k, z0 + 5.4 * k)
    } else {
      // a blocky figure on the skyline: robed body, head
      box(trim, x - 0.75 * k, x + 0.75 * k, y - 0.8 * k, y + 0.8 * k, z0, z0 + 4.4 * k)
      box(trim, x - 0.38 * k, x + 0.38 * k, y - 0.4 * k, y + 0.4 * k, z0 + 4.4 * k, z0 + h)
    }
  }

  // floodlit at night: the stone everywhere, the drum and lantern brightest
  const flood = (p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : p[2] > 84 ? 0.85 : 0.95)
  const leadLit = (p: V3, n: V3) => (p[2] > 84 && p[2] < 112 && n[2] < 0.9 ? 0.45 : 0)
  return [
    { part: stone, material: { ...finish('travertine', 0xe2d4b9), floodlight: flood } as MaterialSpec },
    { part: trim, material: { ...finish('travertine-light', 0xf3ead8), floodlight: flood } as MaterialSpec },
    // the low model's file budget leaves the lead unlit; the detail model half-lights the dome
    { part: lead, material: (D ? { ...finish('lead', 0xaeb5bc), floodlight: leadLit } : finish('lead', 0xaeb5bc)) as MaterialSpec },
    { part: win, material: PALETTE.window },
    { part: shade, material: { ...finish('travertine-shade', 0xc9b795), floodlight: (p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : 0.8) } as MaterialSpec },
    { part: gilt, material: finish('gilt', 0xd6ad4e, 0.5) },
  ]
}

/** Insert n − 1 points between each pair (Catmull-Rom), for a rounder profile. */
function refine(prof: [number, number][], n: number): [number, number][] {
  const out: [number, number][] = []
  for (let k = 0; k < prof.length - 1; k++) {
    const p0 = prof[Math.max(0, k - 1)], p1 = prof[k], p2 = prof[k + 1], p3 = prof[Math.min(prof.length - 1, k + 2)]
    for (let i = 0; i < n; i++) {
      const t = i / n, t2 = t * t, t3 = t2 * t
      const f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3)
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])])
    }
  }
  out.push(prof[prof.length - 1])
  return out
}

/**
 * A ribbed dome through the (r, z) profile. `ribs` ribs at phase ph, each
 * `ribW` wide at the base (narrowing with r) and standing `rise` proud.
 * `panelSeg` subdivides each bay between ribs. `dbl` 1 = a double rib (two
 * bands with a groove, as on St Peter's), 0 = single, −1 = no ribs (a smooth
 * lathe).
 */
function ribbedDome(p: Part, cx: number, cy: number, prof: [number, number][], ribs: number, panelSeg: number, rise: number, ribW: number, dbl: number, ph = 0, ribPart?: Part) {
  if (dbl < 0) { lathe(p, cx, cy, prof, ribs * Math.max(2, panelSeg + 1), ph, 0, 2 * Math.PI, true); return }
  const R0 = prof[0][0]
  // angular stations across one bay: rib edge, (groove), rib edge, panel points
  const bay = (2 * Math.PI) / ribs
  type St = { f: number; raised: number; w: number } // f: fraction of rib half-width, w: weight
  const stations = (r: number): { a: number; up: number }[] => {
    const hw = ((ribW / 2) * (0.45 + 0.55 * r / R0)) / r // rib half-width in radians
    const st: { a: number; up: number }[] = []
    if (dbl === 1) {
      st.push({ a: -hw, up: 1 }, { a: -hw * 0.25, up: 1 }, { a: 0, up: 0.45 }, { a: hw * 0.25, up: 1 }, { a: hw, up: 1 })
    } else st.push({ a: -hw, up: 1 }, { a: hw, up: 1 })
    // panel stations
    const span = bay - 2 * hw
    for (let i = 0; i <= panelSeg; i++) st.push({ a: hw + (span * (i + 0.5)) / (panelSeg + 1), up: 0 })
    return st
  }
  void ({} as St)
  // profile normals
  const pn = prof.map((_, k) => {
    const a = prof[Math.max(0, k - 1)], b = prof[Math.min(prof.length - 1, k + 1)]
    const dr = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dr, dz) || 1
    return [dz / l, -dr / l] as XY
  })
  const rows = prof.map((q, k) => {
    const st = stations(q[0])
    const lift = rise * Math.min(1, 0.4 + 0.6 * q[0] / R0)
    const pts: { P: V3; N: V3 }[] = []
    for (let b = 0; b < ribs; b++) {
      const base = ph + b * bay
      for (const s of st) {
        const t = base + s.a, r = q[0] + lift * s.up * pn[k][0], z = q[1] + lift * s.up * pn[k][1]
        pts.push({ P: [cx + r * Math.cos(t), cy + r * Math.sin(t), z], N: norm([pn[k][0] * Math.cos(t), pn[k][0] * Math.sin(t), pn[k][1]]) })
      }
    }
    return pts
  })
  const M = rows[0].length
  const up: number[] = []
  for (let b = 0; b < ribs; b++) for (const s of stations(prof[0][0])) up.push(s.up)
  for (let k = 0; k < rows.length - 1; k++) {
    for (let i = 0; i < M; i++) {
      const j = (i + 1) % M
      const a = rows[k][i], b = rows[k][j], c = rows[k + 1][j], d = rows[k + 1][i]
      // flat-ish facets: use the facet's own normal blended with the profile
      const fn = norm(crs(sb(b.P, a.P), sb(d.P, a.P)))
      const out = a.N[0] * fn[0] + a.N[1] * fn[1] + a.N[2] * fn[2] >= 0 ? fn : ([-fn[0], -fn[1], -fn[2]] as V3)
      const mix = (n: V3): V3 => norm([n[0] * 0.5 + out[0] * 0.5, n[1] * 0.5 + out[1] * 0.5, n[2] * 0.5 + out[2] * 0.5])
      const q = ribPart && up[i] > 0.9 && up[j] > 0.9 ? ribPart : p
      // shared smooth normals keep the vertices welded (the file budget);
      // the ribs read by their pale stone colour and their rise
      void mix
      q.tri(a.P, b.P, c.P, undefined, undefined, undefined, [a.N, b.N, c.N])
      q.tri(a.P, c.P, d.P, undefined, undefined, undefined, [a.N, c.N, d.N])
    }
  }
  // close the top with a flat cap
  const top = rows[rows.length - 1]
  const zc = prof[prof.length - 1][1]
  for (let i = 0; i < M; i++) {
    const j = (i + 1) % M
    p.tri(top[i].P, top[j].P, [cx, cy, zc], undefined, undefined, undefined, [UP, UP, UP])
  }
}

// The outline and every building:part inside it (OSM, checked with
// tools/overlap.ts).
const REPLACES = [
  ...`244159210 117968816 117968821 149240100 243927787 243927792 244067213 244067214 244067215 244067216 244067217 244067218 244067219 244067220 244067221 244067222 244067223 244067224 244067225 244268552 244268554 388852951 388852953 388852955 388852957 422977134 422977135 629717144 1083232914 1083232915 1420231564 1575937053 1580032975 1580924584 1580924585 1580924586`
    .split(' ').map((n) => `way/${n}`),
]

if (import.meta.main) {
  for (const [file, D, maxTri, maxBytes] of [
    ['vatican-st-peters-basilica.glb', false, 6500, 256000],
    ['vatican-st-peters-basilica.detail.glb', true, 40000, 1536 * 1024],
  ] as [string, boolean, number, number][]) {
    const parts = build(D)
    // shift the symmetric drawing onto the real axis (glTF z = −north)
    for (const { part } of parts) for (let i = 2; i < part.pos.length; i += 3) part.pos[i] -= AY
    const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
    const glb = writeGlb("St. Peter's Basilica", parts, {
      license: 'CC0-1.0', bearing: BEARING, elevation: 0, anchor: [ANCHOR.lat, ANCHOR.lng], height: 136.57,
      frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
      replaces: REPLACES,
    })
    const out = new URL(`../models/${file}`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
    if (triangles > maxTri) console.error(`${file}: triangle budget exceeded: ${triangles}`)
    if (glb.length > maxBytes) console.error(`${file}: file budget exceeded: ${glb.length}`)
  }
}
