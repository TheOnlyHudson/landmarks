/**
 * Marine Building (355 Burrard Street; McCarter & Nairne, 1929-30) —
 * procedural geometry, CC0-1.0, no textures.
 * bun generators/van-marine-building.ts
 *
 * Writes two levels of detail in one frame:
 *  - models/van-marine-building.glb, the low model (budget 5,000);
 *  - models/van-marine-building.detail.glb, drawn from zoom 16: a window
 *    per storey, brick piers between the bays, terracotta friezes of
 *    merlon blocks along every band, the arch's voussoirs and sunburst
 *    bars, the crown's cream ribs and copper hip rolls.
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * centroid of the OSM outline way/125579375 (49.2875441, -123.1171778),
 * frame turned to bearing 44.4 so the downtown grid lies on the axes:
 * +x is Burrard Street (south-east, the main entrance), -y West Hastings
 * Street (south-west), +y the harbour side.
 *
 * Identity, in order: the stepped Art Deco tower ("a great crag rising
 * from the sea"), setting back in tiers to a green copper hipped crown with
 * a small round lantern; warm brown brick with cream terracotta on the
 * lowest storeys and as bold bands and corner blocks at every setback; the
 * L-shaped ten-storey wing along Burrard and the low podium on Hastings;
 * the great round-arched entrance on Burrard.
 *
 * Evidence
 *  - plan and heights: OSM, all tagged: outline way/125579375 (97.8 m,
 *    21 levels); tiers way/360437838 (the L of the lower block and the
 *    Burrard wing, 40 m), way/360437839 (68 m), way/360575455 (74 m),
 *    way/360437840 (80 m), way/360437841 (88 m, hipped roof to 96 m), the
 *    lantern way/360575458 (98 m); the Hastings podium way/360575454 (26 m);
 *    the small corner part way/360575460 (8 m). The rest of the outline (the
 *    north part toward the lane) has no part and is drawn as the 14 m base.
 *  - published: 97.8 m, 21 storeys (Wikipedia "Marine Building"; Emporis
 *    figure as cited there); terracotta in sea-green and gold, brick.
 *  - drawings (public domain, McCarter & Nairne, via Commons): ground-floor
 *    plan, "Typical Layout, 5th to 10th Floors" and "Plan of Floors 11 to
 *    15": the L of the lower floors (the tower block on Hastings and the
 *    wing along Burrard) and the smaller L above, matching OSM's tiers.
 *  - terrain: Mapterhorn z15 rises about 3 m from the north-west corner to
 *    Burrard and Hastings; OSM's heights are taken from that corner's street
 *    and raised by G = 2.5 m here (estimated), so the doors on Burrard sit at
 *    their street.
 *  - photos: the tiers, the crown and the cream bands at the setbacks from
 *    the 1947 Matthews photo (Burrard and Hastings corner), "Marine Building
 *    Northeast view" (toh) and Cohen-Rose's view of the crown; the north
 *    face and the low base from Zhatt's photo; the brick and terracotta
 *    colours from Another Believer 2013, Darren Kirby and Daderot.
 *  - the crown: below the 68 m setback the shaft's corners step back in two
 *    notches (1.6 and 3.2 m, at 56 and 62 m, estimated from Cohen-Rose and
 *    toh), and every tier above is chamfered, each with a bold cream band.
 *  - estimated: bay widths and storey groups (4.2 m storeys); the entrance
 *    arch's size (opening 7.8 m wide, springing at 9.9 m, the frame 12.8 m wide) from the Hisgett and
 *    Daderot photos; the low north base's height (14 m) from Zhatt's photo.
 *
 * Night: office windows glow; the crown above the 68 m setback is floodlit
 * (_FLOODLIGHT), as it is.
 *
 * Photos and drawings (Wikimedia Commons, all EVIDENCE):
 *  - Marine Building in 1947.jpg, Major James Skitt Matthews, public domain
 *  - Marine Building Northeast view.jpg, toh, CC BY-SA 3.0
 *  - Vancouver Marine Building.jpg, Zhatt, public domain
 *  - Marine Building Vancouver BC.jpg, Darren Kirby, CC BY-SA 3.0
 *  - Marine Building, Vancouver (2013) - 01.JPG and series, Another
 *    Believer, CC BY-SA 3.0
 *  - Marine Building Vancouver (86574721).jpg, Sandra Cohen-Rose and Colin
 *    Rose, CC BY 2.0
 *  - Marine Building - Vancouver, Canada - DSC06694.JPG and series,
 *    Daderot, CC0
 *  - Vancouver Doorway (4229945804).jpg, Tony Hisgett, CC BY 2.0
 *  - Marine Building ground floor plan.png, 5th to 10th floor plan.png,
 *    11th to 15th floor plan.png, McCarter & Nairne, public domain
 * No commercial imagery, no 3D tiles; no lidar in Canada.
 *
 * Fix pass: the cream base storeys are the walls themselves (cream to the
 * cornice on the street faces and all round the north base), not cream
 * plates 3-4 cm over the brick, which flickered and, on Burrard, ran on
 * past the wing's north chamfer; the base windows sit 5 cm off them; the
 * corner blocks are solid, 0.18 m proud; the lantern's cap is closed
 * underneath, where it sits on the drum (in the detail model it touched
 * nothing).
 *
 * Doubts: the lane (north-west) side is seen only in Zhatt's photo; the
 * north base's height is estimated; the crown's terracotta ornament is
 * drawn as plain cream bands and blocks.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { type XY, walls, cap, inset, chamfer, panel } from './chi-aon-center'

const ID = 'van-marine-building'
const ANCHOR: [number, number] = [49.2875441, -123.1171778]
const BEARING = 44.4
const G = 2.5 // street at Burrard and Hastings over the lowest ground

const lit = (p: V3, n: V3) => (p[2] > 68 + G ? (n[2] > 0.7 ? 0.3 : 1) : 0)
const BRICK = { ...finish('mb-brick', 0xa38d77), floodlight: lit }
const CREAM = { ...finish('mb-terracotta', 0xe9e0cf), floodlight: lit }
const COPPER = { ...finish('mb-copper', 0x8db6a2), floodlight: lit }
const WIN = PALETTE.window
const ROOF = PALETTE.roof
const DOOR = { ...PALETTE.entrance, color: 0xb98d5a }

type Q = { brick: Part; cream: Part; copper: Part; win: Part; roof: Part; door: Part }

const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const ccw = (r: XY[]) => (area(r) > 0 ? r : [...r].reverse())

/** Window panels on every wall of ring r at least minLen long, `pitch` apart, over storey groups. */
function windows(p: Part, r: XY[], groups: [number, number][], pitch: number, w: number, minLen = 5, skip?: (a: XY, b: XY) => boolean) {
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < minLen || skip?.(a, b)) continue
    const n = Math.max(1, Math.floor((L - 1.2) / pitch)), off = (L - n * pitch) / 2 + (pitch - w) / 2
    for (let k = 0; k < n; k++) for (const [z0, z1] of groups) panel(p, a, b, off + k * pitch, off + k * pitch + w, z0, z1, 0.05)
  }
}
function groups(z0: number, z1: number, h: number, per: number, f = 0.66): [number, number][] {
  const out: [number, number][] = [], g = h * per
  for (let z = z0; z + g <= z1 + 0.01; z += g) out.push([z + g * (1 - f) * 0.5, z + g - g * (1 - f) * 0.5])
  return out
}
/** Cream terracotta base storeys: the walls `on` picks are cream up to `top`, brick above. */
type Base = { top: number; on: (a: XY, b: XY) => boolean }
/** A tier: brick walls to z1 - band, a cream band projecting 0.3 m, a cream parapet and a flat roof. */
function tier(q: Q, r: XY[], z0: number, z1: number, band = 2.2, base?: Base) {
  const o = inset(r, -0.3), i = inset(r, 0.6)
  for (let k = 0; k < r.length; k++) {
    const a = r[k], b = r[(k + 1) % r.length], zb = base?.on(a, b) ? Math.min(base.top, z1 - band) : z0
    if (zb > z0) q.cream.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], zb], [a[0], a[1], zb])
    if (z1 - band > zb) q.brick.quad([a[0], a[1], zb], [b[0], b[1], zb], [b[0], b[1], z1 - band], [a[0], a[1], z1 - band])
  }
  for (let k = 0; k < r.length; k++) {
    const j = (k + 1) % r.length
    q.cream.quad([r[k][0], r[k][1], z1 - band], [r[j][0], r[j][1], z1 - band], [o[j][0], o[j][1], z1 - band], [o[k][0], o[k][1], z1 - band])
  }
  walls(q.cream, o, z1 - band, z1 - 0.3)
  walls(q.cream, o, z1 - 0.3, z1, i)
  cap(q.roof, i, z1)
}
/** Cream corner blocks (quoins) running down from a setback: the bold pale corners of the crown. */
function corners(q: Q, r: XY[], z0: number, z1: number, w = 1.6) {
  for (let k = 0; k < r.length; k++) {
    const p = r[(k - 1 + r.length) % r.length], c = r[k], n = r[(k + 1) % r.length]
    const cr = (c[0] - p[0]) * (n[1] - c[1]) - (c[1] - p[1]) * (n[0] - c[0])
    if (cr <= 0) continue // only convex corners
    const L1 = Math.hypot(c[0] - p[0], c[1] - p[1]), L2 = Math.hypot(n[0] - c[0], n[1] - c[1])
    if (L1 < 4 || L2 < 4) continue
    // solid blocks 0.18 m proud, meeting at the corner (not flat plates on the brick)
    pier(q.cream, p, c, L1 - w, L1 + 0.18, z0, z1, 0.18, false)
    pier(q.cream, c, n, -0.18, w, z0, z1, 0.18, false)
  }
}
function hipRoof(p: Part, r: XY[], z0: number, z1: number) {
  // a hipped roof over a convex ring: each eave edge rises to a ridge line along the long axis
  const xs = r.map((v) => v[0]), ys = r.map((v) => v[1])
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys)
  const h = Math.min(x1 - x0, y1 - y0) / 2, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  const R1: V3 = x1 - x0 >= y1 - y0 ? [x0 + h, cy, z1] : [cx, y0 + h, z1]
  const R2: V3 = x1 - x0 >= y1 - y0 ? [x1 - h, cy, z1] : [cx, y1 - h, z1]
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    const A: V3 = [a[0], a[1], z0], B: V3 = [b[0], b[1], z0]
    // each eave point goes to the nearer ridge end
    const near = (v: XY) => (Math.hypot(v[0] - R1[0], v[1] - R1[1]) <= Math.hypot(v[0] - R2[0], v[1] - R2[1]) ? R1 : R2)
    const ra = near(a), rb = near(b)
    if (ra === rb) p.tri(A, B, ra)
    else p.quad(A, B, rb, ra)
  }
}
function cylinder(p: Part, top: Part | null, cx: number, cy: number, r: number, z0: number, z1: number, n: number) {
  const ring: XY[] = Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i / n) * 2 * Math.PI), cy + r * Math.sin((i / n) * 2 * Math.PI)])
  walls(p, ring, z0, z1)
  if (top) cap(top, ring, z1)
}
/** A semicircular-headed opening flush on wall a→b: jambs from z0, springing at zs. */
function arch(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, zs: number, seg = 10, out = 0.06) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
  const P = (s: number, z: number): V3 => [a[0] + u[0] * s + n[0] * out, a[1] + u[1] * s + n[1] * out, z]
  p.quad(P(s0, z0), P(s1, z0), P(s1, zs), P(s0, zs))
  const r = (s1 - s0) / 2, c = (s0 + s1) / 2
  for (let k = 0; k < seg; k++) {
    const t0 = Math.PI * (1 - k / seg), t1 = Math.PI * (1 - (k + 1) / seg)
    p.tri(P(c, zs), P(c + r * Math.cos(t1), zs + r * Math.sin(t1)), P(c + r * Math.cos(t0), zs + r * Math.sin(t0)))
  }
}

/** A strip standing `d` proud of wall a→b: front face, both ends and its top. */
function pier(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, d: number, clamp = true) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
  const P = (s: number, o: number, z: number): V3 => [a[0] + u[0] * s + n[0] * o, a[1] + u[1] * s + n[1] * o, z]
  if (clamp) { s0 = Math.max(0, s0); s1 = Math.min(L, s1) }
  p.quad(P(s0, d, z0), P(s1, d, z0), P(s1, d, z1), P(s0, d, z1))
  p.quad(P(s0, 0, z0), P(s0, d, z0), P(s0, d, z1), P(s0, 0, z1))
  p.quad(P(s1, d, z0), P(s1, 0, z0), P(s1, 0, z1), P(s1, d, z1))
  p.quad(P(s0, d, z1), P(s1, d, z1), P(s1, 0, z1), P(s0, 0, z1))
}
/** Step every convex corner of a counter-clockwise ring in by a square notch k on a side. */
function notch(r: XY[], k: number, minLen = 5): XY[] {
  const out: XY[] = []
  r.forEach((c, i) => {
    const p = r[(i - 1 + r.length) % r.length], n = r[(i + 1) % r.length]
    const cr = (c[0] - p[0]) * (n[1] - c[1]) - (c[1] - p[1]) * (n[0] - c[0])
    const lp = Math.hypot(c[0] - p[0], c[1] - p[1]), ln = Math.hypot(n[0] - c[0], n[1] - c[1])
    if (cr <= 0 || lp < minLen || ln < minLen) { out.push(c); return }
    const up: XY = [(p[0] - c[0]) / lp, (p[1] - c[1]) / lp], un: XY = [(n[0] - c[0]) / ln, (n[1] - c[1]) / ln]
    out.push([c[0] + up[0] * k, c[1] + up[1] * k], [c[0] + up[0] * k + un[0] * k, c[1] + up[1] * k + un[1] * k], [c[0] + un[0] * k, c[1] + un[1] * k])
  })
  return out
}
/** Cream merlons along the top of a band: blocks `w` wide every `pitch`, `h` tall, standing on z. */
function merlons(p: Part, r: XY[], z: number, h: number, pitch: number, w: number) {
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 2) continue
    const n = Math.max(1, Math.floor(L / pitch)), step = L / n
    for (let k = 0; k < n; k++) pier(p, a, b, k * step + (step - w) / 2, k * step + (step + w) / 2, z, z + h, 0.15)
  }
}
/** Brick piers standing proud between the window bays of every wall at least minLen long. */
function piers(p: Part, r: XY[], z0: number, z1: number, pitch: number, minLen = 6) {
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < minLen) continue
    const n = Math.max(1, Math.floor((L - 1.2) / pitch)), off = (L - n * pitch) / 2
    for (let k = 0; k <= n; k++) pier(p, a, b, off + k * pitch - 0.45, off + k * pitch + 0.45, z0, z1, 0.3)
  }
}
function roll(p: Part, a: V3, b: V3, r: number) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), t: V3 = [d[0] / l, d[1] / l, d[2] / l]
  const up: V3 = Math.abs(t[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
  const e1n: V3 = [t[1] * up[2] - t[2] * up[1], t[2] * up[0] - t[0] * up[2], t[0] * up[1] - t[1] * up[0]], m = Math.hypot(...e1n)
  const e1: V3 = [e1n[0] / m, e1n[1] / m, e1n[2] / m], e2: V3 = [t[1] * e1[2] - t[2] * e1[1], t[2] * e1[0] - t[0] * e1[2], t[0] * e1[1] - t[1] * e1[0]]
  const ring = (c: V3) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([u, v]) => [c[0] + (e1[0] * u + e2[0] * v) * r, c[1] + (e1[1] * u + e2[1] * v) * r, c[2] + (e1[2] * u + e2[2] * v) * r] as V3)
  const A = ring(a), B = ring(b)
  for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; p.tri(A[k], A[j], B[j]); p.tri(A[k], B[j], B[k]) }
}

function build(D: boolean): Array<{ part: Part; material: Swatch }> {
  const q: Q = { brick: new Part(), cream: new Part(), copper: new Part(), win: new Part(), roof: new Part(), door: new Part() }
  const H = 4.2
  // The cream terracotta base storeys on the street faces (Hastings,
  // Burrard): the walls of each ring lying on these lines are cream to
  // the base's cornice.
  const baseTop = 3 * H + G - 0.3
  const STREETS: [XY, XY][] = [[[-3.8, -30.1], [23.8, -20.9]], [[23.8, -20.9], [23.8, -18.7]], [[23.8, -18.7], [24.4, 8.0]], [[24.4, 8.0], [24.9, 30.1]]]
  const onLine = (p: XY, [a, b]: [XY, XY]) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    const s = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1], d = Math.abs((p[0] - a[0]) * u[1] - (p[1] - a[1]) * u[0])
    return d < 0.15 && s > -0.2 && s < L + 0.2
  }
  const streetEdge = (a: XY, b: XY) => STREETS.some((l) => onLine(a, l) && onLine(b, l))
  const streetBase: Base = { top: baseTop, on: streetEdge }

  // ---- the base over the whole lot ----
  // north part, no OSM part: the low cream base toward the lane
  const north = ccw([[-20.0, 12.6], [-7.9, -19.2], [-6.2, -19.2], [-6.1, -0.8], [8.1, -0.7], [8.2, 7.9], [8.3, 26.9]])
  tier(q, north, 0, 14, 1.4, { top: 12.6, on: () => true }) // cream walls to 12.6 m
  windows(q.win, north, groups(1.5, 13, 4.0, 1, 0.55), 4.6, 2.2, 6)
  // Hastings podium, 26 m (+G)
  const hast = ccw([[-7.9, -19.2], [-3.8, -30.1], [23.8, -20.9], [23.8, -18.7], [-6.2, -19.2]])
  tier(q, hast, 0, 26 + G, 2.2, streetBase)
  // small corner part on Burrard at the north end
  tier(q, ccw([[24.9, 30.1], [25.0, 35.3], [14.5, 30.0]]), 0, 8 + G, 1.0)

  // ---- the Burrard wing, 40 m ----
  const wing = ccw([[8.2, 7.9], [24.4, 8.0], [24.8, 27.6], [22.3, 30.1], [14.5, 30.0], [8.4, 26.9]])
  tier(q, wing, 0, 40 + G, 2.6, streetBase)
  corners(q, wing, 40 + G - 2.6 - 8.4, 40 + G - 2.6, 1.8)

  // ---- the tower: the shaft, then the crown stepping in at its corners and at every tier ----
  // (Cohen-Rose's and toh's photos: the shaft's corners step back in two notches below the
  // 68 m setback, every tier above is chamfered, and every step carries a bold cream band)
  const t68 = ccw([[-6.2, -19.2], [23.8, -18.7], [24.4, 8.0], [8.2, 7.9], [8.1, -0.7], [-6.1, -0.8]])
  const t68a = notch(t68, 1.6), t68b = notch(t68, 3.2)
  const t74 = ccw(chamfer(ccw([[-4.1, -0.8], [-4.4, -16.4], [21.8, -16.4], [22.5, 6.6], [8.2, 6.7], [8.1, -0.7]]), 2.2))
  const t80 = ccw(chamfer(ccw([[1.0, -0.7], [0.6, -12.6], [17.5, -12.4], [17.8, 1.8], [8.2, 1.6], [8.1, -0.7]]), 1.8))
  const t88 = ccw(chamfer(ccw([[2.8, -9.7], [14.6, -10.1], [15.0, -1.0], [3.3, -0.7]]), 1.8))
  tier(q, t68, 0, 56 + G, 2.2, streetBase)
  tier(q, t68a, 56 + G, 62 + G, 2.2)
  tier(q, t68b, 62 + G, 68 + G, 3.0)
  tier(q, t74, 68 + G, 74 + G, 3.0)
  tier(q, t80, 74 + G, 80 + G, 3.0)
  tier(q, t88, 80 + G, 88 + G, 3.0)
  corners(q, t68, 56 + G - 2.2 - 12.6, 56 + G - 2.2, 1.8)
  corners(q, t68a, 56 + G, 62 + G - 2.2, 1.5)
  corners(q, t68b, 62 + G, 68 + G - 3.0, 1.5)
  corners(q, t74, 68 + G, 74 + G - 3.0, 1.4)
  corners(q, t80, 74 + G, 80 + G - 3.0, 1.3)
  corners(q, t88, 80 + G, 88 + G - 3.0, 1.2)
  // the copper hipped crown and its lantern
  const roofRing = inset(t88, 0.3)
  hipRoof(q.copper, roofRing, 88 + G, 95 + G)
  cylinder(q.copper, null, 8.9, -5.4, 1.1, 93 + G, 97.2 + G, D ? 16 : 10)
  // its cap, wider than the drum, closed underneath where it sits on it
  cylinder(q.roof, q.roof, 8.9, -5.4, 1.35, 97.2 + G, 97.8 + G, D ? 16 : 10)
  const nl = D ? 16 : 10
  cap(q.roof, Array.from({ length: nl }, (_, i) => [8.9 + 1.35 * Math.cos((i / nl) * 2 * Math.PI), -5.4 + 1.35 * Math.sin((i / nl) * 2 * Math.PI)] as XY), 97.2 + G, false)

  // ---- the base's cornice over the cream street storeys ----
  for (const r of [hast, t68, wing]) for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    if (streetEdge(a, b)) pier(q.cream, a, b, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), baseTop - 0.6, baseTop + 0.2, 0.35)
  }

  // ---- windows ----
  const gLow = groups(G + 1.2, baseTop - 0.8, H, 1, 0.5)
  const gTower = groups(G + 3 * H, 56 + G - 2.2 - 0.4, H, D ? 1 : 2, D ? 0.55 : 0.66)
  windows(q.win, t68, gTower, 4.0, 2.0, 6)
  windows(q.win, wing, groups(G + 3 * H, 40 + G - 2.6, H, D ? 1 : 2, D ? 0.55 : 0.66), 4.0, 2.0, 6)
  windows(q.win, hast, groups(G + 3 * H, 26 + G - 2.2, H, D ? 1 : 2, D ? 0.55 : 0.66), 4.0, 2.0, 8)
  windows(q.win, t68a, [[56 + G + 0.6, 62 + G - 2.8]], 4.0, 2.0, 6)
  windows(q.win, t68b, [[62 + G + 0.6, 68 + G - 3.6]], 4.0, 2.0, 6)
  windows(q.win, t74, [[68 + G + 0.6, 74 + G - 3.6]], 4.0, 2.0, 6)
  windows(q.win, t80, [[74 + G + 0.6, 80 + G - 3.6]], 3.6, 1.8, 5)
  windows(q.win, t88, [[80 + G + 1.0, 88 + G - 3.6]], 3.4, 1.6, 4)
  for (const [a, b] of [[[-3.8, -30.1], [23.8, -20.9]], [[24.4, 8.0], [24.8, 27.6]]] as [XY, XY][]) { // (the wing's own Burrard wall)
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.floor(L / 4.6), off = (L - n * 4.6) / 2
    for (let k = 0; k < n; k++) for (const [z0, z1] of gLow) panel(q.win, a, b, off + k * 4.6 + 1.0, off + k * 4.6 + 3.6, z0, z1, 0.05)
  }

  // ---- the great entrance arch on Burrard ----
  // (Hisgett, Daderot: a tall semicircular arch about two and a half storeys high in a deep
  // cream frame, a glazed sunburst fan over the bronze doors)
  {
    const a: XY = [23.8, -18.7], b: XY = [24.4, 8.0], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const c = L * 0.42, ro = 5.2, ri = 3.9, zs = G + 7.4, F = 0.9
    for (let s = 1.2; s + 2.6 < L; s += 4.6) {
      if (s + 2.6 > c - ro - 1.4 && s < c + ro + 1.4) continue
      for (const [z0, z1] of gLow) panel(q.win, a, b, s, s + 2.6, z0, z1, 0.05)
    }
    // the frame: a proud cream block with a round head, to its crown at zs + ro + 1.2
    pier(q.cream, a, b, c - ro - 1.2, c + ro + 1.2, 0, zs, F)
    const { u, n } = { u: [(b[0] - a[0]) / L, (b[1] - a[1]) / L] as XY, n: [(b[1] - a[1]) / L, -(b[0] - a[0]) / L] as XY }
    const P = (s: number, z: number, o: number): V3 => [a[0] + u[0] * s + n[0] * o, a[1] + u[1] * s + n[1] * o, z]
    const seg = D ? 16 : 10, R = ro + 1.2
    for (let k = 0; k < seg; k++) {
      const t0 = Math.PI * (k / seg), t1 = Math.PI * ((k + 1) / seg)
      const A0 = P(c + R * Math.cos(t0), zs + R * Math.sin(t0), F), A1 = P(c + R * Math.cos(t1), zs + R * Math.sin(t1), F)
      // front of the head, a fan from the springing centre
      q.cream.tri(P(c, zs, F), A0, A1)
      // its curved top
      q.cream.quad(A1, A0, P(c + R * Math.cos(t0), zs + R * Math.sin(t0), 0), P(c + R * Math.cos(t1), zs + R * Math.sin(t1), 0))
    }
    // the opening: doors under a glazed fan, set on the frame's face
    arch(q.win, a, b, c - ri, c + ri, G + 4.2, zs, seg, F + 0.06)
    panel(q.door, a, b, c - ri, c + ri, G, G + 4.2, F + 0.06)
    if (D) {
      // the surround's voussoirs as ribs, and the sunburst's bars
      for (let k = 1; k < 12; k++) {
        const t = Math.PI * (k / 12)
        const i0 = P(c + (ri + 0.1) * Math.cos(t), zs + (ri + 0.1) * Math.sin(t), F + 0.08)
        const i1 = P(c + (R - 0.2) * Math.cos(t), zs + (R - 0.2) * Math.sin(t), F + 0.08)
        roll(q.cream, i0, i1, 0.16)
        roll(q.door, P(c, zs - 0.6, F + 0.1), P(c + (ri - 0.2) * Math.cos(t), zs + (ri - 0.2) * Math.sin(t), F + 0.1), 0.07)
      }
      roll(q.cream, P(c - ri, G + 4.2, F + 0.1), P(c + ri, G + 4.2, F + 0.1), 0.18)
    }
  }

  if (D) {
    // brick piers between the window bays, rising to each setback (the vertical lines of the 1947 photo)
    piers(q.brick, t68, G + 3 * H, 56 + G - 2.2, 4.0)
    piers(q.brick, wing, G + 3 * H, 40 + G - 2.6, 4.0)
    piers(q.brick, hast, G + 3 * H, 26 + G - 2.2, 4.0, 8)
    piers(q.brick, t68a, 56 + G, 62 + G - 2.2, 4.0)
    piers(q.brick, t68b, 62 + G, 68 + G - 3.0, 4.0)
    // terracotta friezes: merlon blocks along every band
    for (const [r, z] of [[t68, 56 + G], [t68a, 62 + G], [t68b, 68 + G], [t74, 74 + G], [t80, 80 + G], [wing, 40 + G], [hast, 26 + G]] as [XY[], number][]) merlons(q.cream, r, z - 0.3, 0.9, 1.8, 0.8)
    // a second frieze band a storey under each tier's top
    for (const [r, z] of [[t68, 56 + G - 2.2 - 4.2], [wing, 40 + G - 2.6 - 4.2], [t74, 74 + G - 3.0], [t80, 80 + G - 3.0]] as [XY[], number][]) walls(q.cream, inset(r, -0.2), z - 0.5, z)
    // the crown's ribbing: cream ribs between the bays of the top tiers, copper rolls on the hips
    piers(q.cream, t80, 74 + G, 80 + G - 3.0, 3.6, 5)
    piers(q.cream, t88, 80 + G, 88 + G - 3.0, 3.4, 4)
    piers(q.cream, t74, 68 + G, 74 + G - 3.0, 4.0, 6)
    const xs = roofRing.map((v) => v[0]), ys = roofRing.map((v) => v[1])
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), h = Math.min(x1 - x0, y1 - y0) / 2
    const R1: V3 = x1 - x0 >= y1 - y0 ? [x0 + h, (y0 + y1) / 2, 95 + G] : [(x0 + x1) / 2, y0 + h, 95 + G]
    const R2: V3 = x1 - x0 >= y1 - y0 ? [x1 - h, (y0 + y1) / 2, 95 + G] : [(x0 + x1) / 2, y1 - h, 95 + G]
    roll(q.copper, R1, R2, 0.25)
    for (const v of roofRing) {
      const near = Math.hypot(v[0] - R1[0], v[1] - R1[1]) <= Math.hypot(v[0] - R2[0], v[1] - R2[1]) ? R1 : R2
      roll(q.copper, [v[0], v[1], 88 + G], near, 0.18)
    }
    // brick string courses every four storeys on the shaft and the wing, under the piers
    for (let z = G + 3 * H + 4 * H; z < 52 + G; z += 4 * H) walls(q.brick, inset(t68, -0.12), z - 0.3, z)
    for (let z = G + 3 * H + 4 * H; z < 36 + G; z += 4 * H) walls(q.brick, inset(wing, -0.12), z - 0.3, z)
    // floodlight fixtures' cornice on the base: a cream string course on all street faces
    walls(q.cream, inset(hast, -0.15), G + 6.0, G + 6.4)
  }

  return [
    { part: q.brick, material: BRICK },
    { part: q.cream, material: CREAM },
    { part: q.copper, material: COPPER },
    { part: q.win, material: WIN },
    { part: q.roof, material: ROOF },
    { part: q.door, material: DOOR },
  ]
}

async function write(file: string, parts: { part: Part; material: Swatch }[], maxTri: number, maxBytes: number) {
  const used = parts.filter((x) => x.part.triangles > 0)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb('Marine Building', used, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(false), 5000, 250_000)
  await write(`${ID}.detail.glb`, build(true), 40_000, 1536 * 1024)
}
