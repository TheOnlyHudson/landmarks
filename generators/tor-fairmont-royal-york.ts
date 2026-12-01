/**
 * Fairmont Royal York (100 Front St W; Ross and Macdonald with Sproatt and
 * Rolph, 1927-29; east wing 1957-59, Ross, Patterson, Townsend & Fish with
 * Charles B. Dolphin) — procedural geometry, CC0-1.0.
 * bun generators/tor-fairmont-royal-york.ts
 *
 * Writes two levels of detail in one frame:
 *  - models/tor-fairmont-royal-york.glb, the low model (budget 6,500);
 *  - models/tor-fairmont-royal-york.detail.glb, drawn from zoom 16: the same
 *    massing with a window per bay and storey pair, the pointed third-storey
 *    arcade on Front Street, the round-arched arcade and gallery of the
 *    central tower, the corner turrets, dormers and the chimney's openings.
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * centroid of the OSM podium outline way/177879879 (43.6459096,
 * -79.3815237), frame turned to bearing 343.7 so Front Street runs along
 * the south side (-y).
 *
 * Identity, in order: the châteauesque central tower crowned by a steep
 * blue-green copper hipped roof with dormers, four copper-capped corner
 * turrets and a tall stone chimney; the stepped mass, a four-storey podium
 * on Front Street, the wide H-plan hotel block of 17 storeys over it with
 * wings reaching to the street and north to Wellington, and the tower rising
 * in two stages from its middle; the two-storey round-arched arcade on the
 * tower's Front Street face; buff Indiana limestone with copper copings.
 *
 * Evidence
 *  - plan and heights: OSM, all tagged: podium way/177879879 (0-25 m);
 *    hotel block way/31728160 (25-67 m), whose ring gives the H/comb plan;
 *    tower stages way/290194023 (67-87 m) and way/290194022 (87-94 m);
 *    hipped roof way/231977103 (94-109 m); chimney way/231977104
 *    (106-114 m). The roof is drawn steeper, ridge 112 m, and the chimney to
 *    117 m, between OSM and the published 124 m, to match DXR's photo of
 *    the crown (lead review). Published: 124 m and 28 storeys (Wikipedia "Fairmont
 *    Royal York"); the chimney is drawn to 117 m (the published figure is
 *    taken to include the sign frame and flagpole: see Doubts).
 *  - the central tower stands off the frame's centre (x -21): it is the axis
 *    of the 1929 building, whose wings are at x -72..-54 and 12..30; the
 *    1959 east wing (x 30..75) continues the plan at the same height.
 *  - details from photos: the arcade of six round arches two storeys high
 *    on the tower's south face, the small arched gallery under the roof, the
 *    corner turrets, the dormers and the chimney with arched openings (DXR's
 *    south-west view, 2017); the green copper copings along the hotel block's
 *    roofs and the roof's colour (shankar's view from the CN Tower); the
 *    third-storey row of pointed arches (published; Payne 2026).
 *  - colours: limestone light warm buff, copper strong verdigris, sampled
 *    from DXR 2017 and Payne 2026 and pulled to the palette's lightness.
 *
 * Night: hotel windows glow; the upper tower is floodlit (_FLOODLIGHT above
 * the hotel block's roof).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Fairmont Royal York, Toronto, Southwest view 20170417 1.jpg, DXR,
 *    CC BY-SA 4.0
 *  - The massive Fairmont Royal York seen from atop the CN tower
 *    (27798542122).jpg, shankar s., CC BY 2.0
 *  - Fairmont Royal York from CIBC Square Park, May 13 2026 (01).jpg,
 *    Dillan Payne, CC BY-SA 4.0 (from the south-east, over Union Station)
 *  - Fairmont Royal York Hotel, Toronto (27823283571).jpg, shankar s.,
 *    CC BY 2.0 (Front and York)
 *  - Fairmont-Royal-York.JPG, Gura, CC BY-SA 1.0
 *  - Fairmont Royal York Hotel.JPG, Ibagli, public domain
 *  - Fairmont Royal York Hotel and Old Union Station from the Air
 *    (9160076861).jpg, Richie Diesterheft, CC BY 2.0
 * No commercial imagery, no 3D tiles; no lidar in Canada.
 *
 * Fix pass: the Front Street canopy reaches back to the podium wall.
 *
 * Doubts: OSM tags every part of the hotel block 67 m, but some photos
 * suggest the 1959 east wing is a storey or two lower; kept at 67 m. The
 * roof sign ("Fairmont ROYAL YORK" in script and capitals) is left out:
 * a famous sign may carry its lettering only traced from photos, which this
 * model doesn't do yet. The north (Wellington) side is seen only from above.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { type XY, rect, walls, cap, inset, panel } from './chi-aon-center'

const lit = (p: V3, n: V3) => (p[2] > 66 ? (n[2] > 0.7 ? 0.25 : 1) : 0)
const STONE = { ...finish('ry-limestone', 0xd4cfc4), floodlight: lit }
const COPPER = { ...finish('ry-copper', 0x6fa68f), floodlight: lit }
const WIN = PALETTE.window
const ROOF = PALETTE.roof
const DOOR = { ...PALETTE.entrance, color: 0xb59a74 }

// OSM rings in this frame (counter-clockwise)
const PODIUM: XY[] = [[-72.1, 30.1], [-74.3, 30.1], [-74.1, -4.8], [-74.3, -30.6], [-54.2, -30.6], [-54.2, -29.3], [12.1, -29.6], [12.1, -30.7], [29.6, -30.7], [29.6, -29.0], [56.3, -29.1], [56.3, -30.5], [74.0, -30.5], [74.0, -18.4], [74.8, -18.4], [74.8, 17.6], [73.9, 17.6], [73.9, 29.5], [-54.4, 30.0]].reverse() as XY[]
const BLOCK: XY[] = [[-72.1, 30.1], [-72.0, -30.6], [-54.2, -30.6], [-54.2, -15.6], [12.0, -15.6], [12.0, -30.6], [29.6, -30.6], [29.6, -15.5], [56.3, -15.5], [56.3, -30.5], [74.0, -30.5], [74.0, -18.4], [74.8, -18.4], [74.8, 17.6], [73.9, 17.6], [73.9, 29.5], [56.9, 29.5], [56.9, 7.6], [29.9, 7.6], [29.9, 29.7], [12.2, 29.7], [12.2, 7.3], [-10.5, 7.3], [-10.5, 29.8], [-28.3, 29.8], [-28.3, 7.3], [-54.4, 7.3], [-54.4, 30.0]]
const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const ccw = (r: XY[]) => (area(r) > 0 ? r : [...r].reverse())

type P = { stone: Part; copper: Part; win: Part; roof: Part; door: Part }

/** Window bays on each wall of ring r: `pitch` apart, window `w` wide, over storey groups. */
function windows(p: Part, r: XY[], groups: [number, number][], pitch = 3.6, w = 1.7, minLen = 6, open = false) {
  for (let i = 0; i < (open ? r.length - 1 : r.length); i++) {
    const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < minLen) continue
    const n = Math.max(1, Math.floor((L - 2) / pitch)), off = (L - n * pitch) / 2 + (pitch - w) / 2
    for (let k = 0; k < n; k++) for (const [z0, z1] of groups) panel(p, a, b, off + k * pitch, off + k * pitch + w, z0, z1, 0.05)
  }
}
/** Storey groups between z0 and z1 of `per` storeys of height h, window share `f`. */
function groups(z0: number, z1: number, h: number, per: number, f = 0.62): [number, number][] {
  const out: [number, number][] = [], g = h * per
  for (let z = z0; z + g <= z1 + 0.01; z += g) out.push([z + g * (1 - f) * 0.55, z + g - g * (1 - f) * 0.45])
  return out
}
/** Copper coping on top of a stage: a slightly projecting band and a sloped lip to a flat roof. */
function coping(q: P, r: XY[], z: number, h = 1.6) {
  const o = inset(r, -0.35), i = inset(r, 1.0)
  walls(q.stone, o, z - h - 0.5, z - h) // stone string under it
  for (let k = 0; k < r.length; k++) {
    const j = (k + 1) % r.length
    q.stone.quad([r[k][0], r[k][1], z - h - 0.5], [r[j][0], r[j][1], z - h - 0.5], [o[j][0], o[j][1], z - h - 0.5], [o[k][0], o[k][1], z - h - 0.5])
  }
  walls(q.copper, o, z - h, z - 0.5)
  walls(q.copper, o, z - 0.5, z + 0.4, i)
  cap(q.roof, i, z + 0.4)
}
function hipRoof(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) {
  const h = Math.min(x1 - x0, y1 - y0) / 2, cy = (y0 + y1) / 2, cx = (x0 + x1) / 2
  const A: V3 = [x0, y0, z0], B: V3 = [x1, y0, z0], C: V3 = [x1, y1, z0], D: V3 = [x0, y1, z0]
  if (x1 - x0 >= y1 - y0) {
    const R1: V3 = [x0 + h, cy, z1], R2: V3 = [x1 - h, cy, z1]
    p.quad(A, B, R2, R1); p.tri(B, C, R2); p.quad(C, D, R1, R2); p.tri(D, A, R1)
  } else {
    const R1: V3 = [cx, y0 + h, z1], R2: V3 = [cx, y1 - h, z1]
    p.tri(A, B, R1); p.quad(B, C, R2, R1); p.tri(C, D, R2); p.quad(D, A, R1, R2)
  }
}
/** A round-headed (or pointed, `point` > 0) window flush on wall a→b. */
function arch(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, zs: number, seg = 8, point = 0, out = 0.06) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
  const P = (s: number, z: number): V3 => [a[0] + u[0] * s + n[0] * out, a[1] + u[1] * s + n[1] * out, z]
  p.quad(P(s0, z0), P(s1, z0), P(s1, zs), P(s0, zs))
  const r = (s1 - s0) / 2, c = (s0 + s1) / 2
  const head = (t: number): [number, number] => {
    // t from 0 (left springing) to 1 (right springing)
    if (!point) return [c - r * Math.cos(Math.PI * t), zs + r * Math.sin(Math.PI * t)]
    // pointed: two arcs of radius R = r(1 + point), each centred inside the opposite half
    const R = r * (1 + point), th = Math.acos((R - r) / R)
    if (t <= 0.5) { const cL = c - r + R, A = Math.PI - th * t * 2; return [cL + R * Math.cos(A), zs + R * Math.sin(A)] }
    const cR = c + r - R, A = th * (1 - (t - 0.5) * 2)
    return [cR + R * Math.cos(A), zs + R * Math.sin(A)]
  }
  for (let k = 0; k < seg; k++) {
    const [sa, za] = head(k / seg), [sb, zb] = head((k + 1) / seg)
    p.tri(P(c, zs), P(sa, za), P(sb, zb))
  }
}
function box(p: Part, top: Part | null, r: XY[], z0: number, z1: number) { walls(p, r, z0, z1); if (top) cap(top, r, z1) }
function pyramid(p: Part, r: XY[], z0: number, tip: number) {
  const cx = r.reduce((s, q) => s + q[0], 0) / r.length, cy = r.reduce((s, q) => s + q[1], 0) / r.length
  for (let i = 0; i < r.length; i++) { const j = (i + 1) % r.length; p.tri([r[i][0], r[i][1], z0], [r[j][0], r[j][1], z0], [cx, cy, tip]) }
}
/** A gabled dormer on a roof slope facing direction (dx, dy), front at (x, y). */
function dormer(q: P, x: number, y: number, dx: number, dy: number, w: number, z0: number, h: number, back: number) {
  const ux = -dy, uy = dx // along the slope's eave
  const F = (s: number, d: number, z: number): V3 => [x + ux * s + dx * d, y + uy * s + dy * d, z]
  // front wall with window, cheeks, gabled copper roof
  q.stone.quad(F(-w / 2, 0, z0), F(w / 2, 0, z0), F(w / 2, 0, z0 + h), F(-w / 2, 0, z0 + h))
  q.stone.tri(F(-w / 2, 0, z0 + h), F(w / 2, 0, z0 + h), F(0, 0, z0 + h + w * 0.55))
  q.win.quad(F(-w * 0.28, 0.06, z0 + 0.5), F(w * 0.28, 0.06, z0 + 0.5), F(w * 0.28, 0.06, z0 + h - 0.3), F(-w * 0.28, 0.06, z0 + h - 0.3))
  q.stone.quad(F(w / 2, 0, z0), F(w / 2, -back, z0), F(w / 2, -back, z0 + h), F(w / 2, 0, z0 + h))
  q.stone.quad(F(-w / 2, -back, z0), F(-w / 2, 0, z0), F(-w / 2, 0, z0 + h), F(-w / 2, -back, z0 + h))
  q.copper.quad(F(w / 2 + 0.2, 0.2, z0 + h), F(w / 2 + 0.2, -back, z0 + h), F(0, -back, z0 + h + w * 0.55), F(0, 0.2, z0 + h + w * 0.55))
  q.copper.quad(F(0, 0.2, z0 + h + w * 0.55), F(0, -back, z0 + h + w * 0.55), F(-w / 2 - 0.2, -back, z0 + h), F(-w / 2 - 0.2, 0.2, z0 + h))
}

function build(D: boolean) {
  const q: P = { stone: new Part(), copper: new Part(), win: new Part(), roof: new Part(), door: new Part() }
  const H = 3.3 // hotel storey

  // ---- podium, 0-25 m ----
  const pod = ccw(PODIUM)
  walls(q.stone, pod, 0, 24.2)
  {
    const o = inset(pod, -0.5)
    walls(q.stone, o, 24.2, 25)
    for (let k = 0; k < pod.length; k++) {
      const j = (k + 1) % pod.length
      q.stone.quad([pod[k][0], pod[k][1], 24.2], [pod[j][0], pod[j][1], 24.2], [o[j][0], o[j][1], 24.2], [o[k][0], o[k][1], 24.2])
    }
    cap(q.roof, o, 25)
  }
  // podium openings: ground storey, the pointed third-storey arcade on the street faces, a storey above
  const ground: [number, number][] = [[1.2, 5.6]], upper: [number, number][] = [[18.0, 22.4]]
  windows(q.win, pod, [[7.0, 10.0], ...upper], 4.2, 2.2, 8)
  windows(q.door, pod, ground, 4.2, 2.6, 8)
  // pointed arcade on Front Street (south faces of the podium), third storey 11.5-17 m
  for (let i = 0; i < pod.length; i++) {
    const a = pod[i], b = pod[(i + 1) % pod.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 15 || Math.abs(a[1] - b[1]) > 1 || a[1] > -20) continue
    const n = Math.floor((L - 2) / 4.2), off = (L - n * 4.2) / 2
    for (let k = 0; k < n; k++) arch(q.win, a, b, off + k * 4.2 + 0.6, off + k * 4.2 + 3.6, 11.5, 15.0, D ? 10 : 4, 0.6)
  }

  // ---- hotel block, 25-67 m ----
  const blk = ccw(BLOCK)
  walls(q.stone, blk, 25, 65.4)
  windows(q.win, blk, D ? groups(25.4, 64.4, H, 2, 0.72) : groups(25.4, 64.4, H, 3, 0.74), D ? 3.6 : 4.4, D ? 1.9 : 2.4)
  coping(q, blk, 67)
  // detail: stone string courses every two storeys on the hotel block and lower tower stage
  if (D) {
    const ob = inset(blk, -0.18), o1 = inset(rect(-54.3, -15.6, 12.1, 7.3), -0.18)
    for (let z = 25.4 + 2 * H; z < 64; z += 2 * H) walls(q.stone, ob, z - 0.25, z + 0.25)
    for (let z = 67.6 + 2 * H; z < 84; z += 2 * H) walls(q.stone, o1, z - 0.25, z + 0.25)
  }

  // ---- tower lower stage, 67-87 m: (-54.3..12.1) x (-15.6..7.3) ----
  const t1 = rect(-54.3, -15.6, 12.1, 7.3)
  walls(q.stone, t1, 67, 85.4)
  coping(q, t1, 87)
  // the round-arched arcade, six arches two storeys high, on the south face of the narrower top
  // (photo: under the gallery), and plain bays elsewhere
  const g1 = groups(67.6, 84.6, H, D ? 2 : 3, D ? 0.72 : 0.74), w1 = D ? 1.9 : 2.4
  windows(q.win, [t1[1], t1[2], t1[3], t1[0]], g1, 3.6, w1, 10, true) // east, north, west faces
  // south face: full height beside the arcade, only the lowest group under it
  windows(q.win, [t1[0], [-31.0, -15.6]], g1, 3.6, w1, 10, true)
  windows(q.win, [[-1.7, -15.6], t1[1]], g1, 3.6, w1, 10, true)
  windows(q.win, [[-31.0, -15.6], [-1.7, -15.6]], g1.filter(([z0]) => z0 < 72), 3.6, w1, 10, true)

  // ---- tower upper stage, 87-94 m: (-31.6..-1.1) x (-13.2..4.5) ----
  const t2 = rect(-31.6, -13.2, -1.1, 4.5)
  walls(q.stone, t2, 87, 93.2)
  // the arcade: six round arches on the south face of the lower stage's top (DXR 2017), 74-83 m
  {
    const a: XY = [-30.4, -15.6], b: XY = [-2.3, -15.6], L = b[0] - a[0], n = 6, p = L / n
    for (let k = 0; k < n; k++) arch(q.win, a, b, k * p + 0.7, (k + 1) * p - 0.7, 74.5, 80.6, D ? 10 : 6)
  }
  // gallery of small arched windows under the roof
  for (const [a, b] of [[t2[0], t2[1]], [t2[1], t2[2]], [t2[2], t2[3]], [t2[3], t2[0]]] as [XY, XY][]) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.floor(L / 2.6), p = L / n
    for (let k = 0; k < n; k++) arch(q.win, a, b, k * p + 0.55, (k + 1) * p - 0.55, 88.6, 91.4, D ? 8 : 2)
  }
  // parapet walk and the steep hipped copper roof, 94-109 m
  {
    const o = inset(t2, -0.3)
    walls(q.stone, o, 93.2, 94.2)
    cap(q.roof, o, 94.2)
  }
  hipRoof(q.copper, -29.9, -11.5, -2.4, 2.8, 94.2, 112)
  // dormers: on the long south and north slopes, and on the ends
  const dor = D ? [-25, -20.5, -16, -11.5, -7] : [-23, -16, -9]
  for (const x of dor) {
    dormer(q, x, -9.6, 0, -1, D ? 2.6 : 3.2, 96.0, 3.2, 3.4)
    dormer(q, x, 0.9, 0, 1, D ? 2.6 : 3.2, 96.0, 3.2, 3.4)
  }
  for (const y of D ? [-6.5, -2.2] : [-4.4]) {
    dormer(q, -28.0, y, -1, 0, 2.6, 96.0, 3.0, 3.4)
    dormer(q, -4.3, y, 1, 0, 2.6, 96.0, 3.0, 3.4)
  }
  // corner turrets with copper pyramids (DXR 2017)
  for (const [x, y] of [[-31.6, -13.2], [-1.1, -13.2], [-1.1, 4.5], [-31.6, 4.5]] as XY[]) {
    const r = D
      ? Array.from({ length: 8 }, (_, i) => [x + 2.3 * Math.cos(((i + 0.5) / 8) * 2 * Math.PI), y + 2.3 * Math.sin(((i + 0.5) / 8) * 2 * Math.PI)] as XY)
      : rect(x - 2.2, y - 2.2, x + 2.2, y + 2.2)
    box(q.stone, null, r, 87, 99)
    const o = r.map(([px, py]) => [x + (px - x) * 1.25, y + (py - y) * 1.25] as XY)
    pyramid(q.copper, o, 99, 108.5)
    cap(q.copper, o, 99, false)
    if (D) for (let i = 0; i < r.length; i += 2) {
      const a = r[i], b = r[(i + 1) % r.length]
      panel(q.win, a, b, 0.25, Math.hypot(b[0] - a[0], b[1] - a[1]) - 0.25, 95.0, 97.8, 0.05)
    }
  }
  // chimney / lantern shaft at the roof's north-west (OSM way/231977104), 94-114 m
  {
    const c = rect(-19.9, -7.2, -13.6, -2.2)
    box(q.stone, null, c, 100, 116.2)
    const o = inset(c, -0.3)
    walls(q.stone, o, 116.2, 117)
    cap(q.roof, o, 117)
    if (D) for (const [a, b] of [[c[0], c[1]], [c[1], c[2]], [c[2], c[3]], [c[3], c[0]]] as [XY, XY][]) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      arch(q.win, a, b, L / 2 - 0.9, L / 2 + 0.9, 109.5, 113.2, 8)
    }
  }
  // Front Street entrance canopy (the marquee over the main doors, x -30..-12)
  {
    // (its back on the podium's south wall, which runs at y -29.4 to -29.5
    // here; it stood 1.1 m off it)
    const r = rect(-31, -34.2, -11, -29.45)
    walls(q.stone, r, 4.2, 5.4)
    cap(q.door, r, 5.4)
    cap(q.stone, r, 4.2, false)
  }

  return [
    { part: q.stone, material: STONE },
    { part: q.copper, material: COPPER },
    { part: q.win, material: WIN },
    { part: q.roof, material: ROOF },
    { part: q.door, material: DOOR },
  ]
}

async function write(file: string, parts: { part: Part; material: Swatch }[], maxTri: number, maxBytes: number) {
  const used = parts.filter(x => x.part.triangles > 0)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Fairmont Royal York', used, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [43.6459096, -79.3815237], bearing: 343.7 })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write('tor-fairmont-royal-york.glb', build(false), 6500, 250_000)
  await write('tor-fairmont-royal-york.detail.glb', build(true), 40_000, 1536 * 1024)
}
