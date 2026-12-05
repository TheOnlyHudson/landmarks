/**
 * Habitat 67 (1967, Moshe Safdie; the housing pavilion of Expo 67), Cité du
 * Havre, Montréal — procedural geometry, CC0-1.0, no textures.
 * bun generators/montreal-habitat-67.ts
 *
 * Writes two levels of detail from one description:
 * - models/montreal-habitat-67.glb (low): every module as a plain concrete
 *   box with its glazed end where open (one per box, upper floors);
 * - models/montreal-habitat-67.detail.glb (detail, ≤ 40,000 triangles): the
 *   same modules with bevelled edges, the big end windows and side windows,
 *   roof-terrace planters and glazed solariums on open roofs, the lift and
 *   stair cores rising through each cluster.
 *
 * Map frame: x east, y north, z up, metres; origin at the centroid of the
 * OSM outline way/440195613 (45.4998967, -73.5436815). The outline's edges
 * run at 3.97° (length-weighted mean, mod 90), so the catalog bearing is
 * 3.97 and the modules are square to this frame.
 *
 * Identity: 354 identical precast boxes stacked up to twelve high, every
 * one turned square to the ones under it and set off them so they
 * cantilever, open gaps right through the stacks; three stepped clusters
 * ("pyramids") along the pier, joined by lower runs; warm grey concrete,
 * big dark end windows, gardens on the roofs below.
 *
 * Evidence:
 * - OSM way/440195613 (building=apartments, building:levels 12, no parts):
 *   the zig-zag footprint, 285 m long and 30–60 m wide. The model's modules
 *   stay inside it (each corner tested).
 * - Published (Wikipedia "Habitat 67"; Safdie Architects): 354 modules,
 *   each 38.5 x 17.5 x 10 ft (11.73 x 5.33 x 3.05 m), up to 12 storeys,
 *   146 residences, three clusters linked by pedestrian streets.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   "Habitat 67 2019 dllu 01" and "02" (Dllu, CC BY-SA 4.0; the river side
 *   close up: the stacking, cantilevers, the open portals through the
 *   stacks, the window and terrace pattern, the concrete colour);
 *   "Habitat 67 seen across the harbour, Montreal" (Wilfredor, CC0; one
 *   cluster from the harbour, 12 modules high with the portal frames on
 *   top);
 *   "Habitat 67 vue du Vieux-Port" (Cossette.phil, CC BY-SA 3.0) and
 *   "Habitat 67 Montreal 01" (Jeangagnon, CC BY-SA 3.0): the whole length
 *   from the Old Port, the three peaks of about equal height and the low
 *   runs between them;
 *   "Habitat 67 in winter" (AlainV, public domain; the stepped flank);
 *   "Habitat 67, 2600, avenue Pierre-Dupuy" (Ville de Montréal, CC BY 2.0;
 *   the street side);
 *   "Habitat 67 Montreal summer sunset view from the river" (Citlallirios,
 *   CC BY-SA 4.0).
 * - Colour: the concrete reads warm grey-beige in sun (sampled about
 *   #b5a796 in the Dllu photos), drawn #c4b7a6, pulled toward the palette's
 *   lightness; the big end glazing dark (#4f5f6b, `window-2`), each open end
 *   glazed over most of its 5.3 x 3 m (one bold panel per open end; about a
 *   third of the boxes have one window on a long side, the rest none); roof
 *   gardens a muted green.
 *
 * Estimated / invented: the stacking itself. No open plan of the modules
 * exists, so they are laid out by a rule from the evidence: three stepped
 * pyramids centred on the outline's three wide parts (x, y about (-8, 96),
 * (-6, 12) and (-12, -86)), twelve modules high over a broad top and
 * stepping down along and across the pier to a low run between the
 * clusters; each layer a lattice of boxes 1 m apart, every other row set
 * off by half a box so none line up end to end, turned square to and
 * shifted off the layer under it, each standing on at least a quarter of
 * its footprint; two portals 6 m wide through the lowest two layers of each
 * stack (photo: the openings at the stacks' feet), bridged above; 16% of
 * the places inside the stacks left open (voids, terraces); no box alone
 * on its layer. The pyramids' slopes are set so the count comes out near
 * the published 354 (342 drawn). Undersides of cantilevers and walls
 * looking into a void are drawn in shadowed concrete (#8f8578); in the low
 * model an underside only where a quarter or more of the box overhangs.
 * Ground: Mapterhorn z15 varies about 3 m under the footprint (parking
 * decks under the pier side); y = 0 is the lowest ground, and the ground
 * floor's boxes run down to it.
 *
 * Flicker fix (2026-12): roof planters and solariums were drawn with an
 *   underside lying in the plane of the roof (and of any neighbour's
 *   cantilevered underside there), and some stood flush against or inside
 *   a module of the layer above. They are now drawn without an underside
 *   and only where no module above comes within 0.3 m.
 *
 * Night: windows glow (`window-2`), solarium glass stays dark (`glass`).
 *
 * Doubts: the individual module positions are invented to the rule above,
 * so the silhouette matches the photos only in its massing (three
 * twelve-storey clusters, low links, cantilevers, open portals), not module
 * for module; the portals' positions and the lift cores' positions are
 * estimated.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'

export const ID = 'montreal-habitat-67'
type XY = [number, number]

const L = 11.73, W = 5.33, H = 3.05

// OSM way/440195613 in this frame (turned by -3.97°), counter-clockwise.
const OUTLINE: XY[] = [[14.1, -70.3], [20.0, -70.1], [20.1, -64.7], [22.4, -62.0], [24.1, -61.8], [27.3, -61.8], [27.3, -65.5], [30.7, -65.6], [30.7, -68.7], [34.1, -68.8], [34.1, -73.4], [39.6, -73.5], [39.6, -69.9], [47.5, -70.0], [47.7, -57.8], [36.0, -57.6], [36.0, -53.5], [40.9, -53.6], [41.1, -36.9], [45.3, -37.0], [45.3, -33.4], [47.9, -33.4], [48.2, -8.8], [42.8, -8.7], [42.8, -3.8], [35.3, -3.7], [35.3, -7.5], [31.9, -7.5], [31.8, -12.4], [26.7, -12.4], [26.7, -16.4], [24.7, -16.4], [24.1, -16.4], [20.3, -12.7], [20.3, -7.4], [14.8, -7.3], [4.2, 2.3], [3.9, 9.1], [-0.1, 9.2], [-2.7, 11.5], [-2.7, 22.6], [-0.9, 25.8], [4.8, 25.8], [4.5, 30.7], [7.1, 34.6], [9.2, 34.7], [10.9, 34.7], [11.1, 30.2], [14.9, 30.3], [15.1, 25.8], [18.9, 26.0], [19.0, 21.9], [24.8, 22.2], [24.7, 25.2], [32.0, 25.5], [31.8, 30.0], [36.2, 30.2], [36.0, 36.4], [22.4, 35.9], [22.2, 40.7], [26.1, 40.8], [25.9, 44.8], [30.3, 45.0], [29.7, 61.1], [25.8, 61.0], [25.7, 62.8], [18.2, 62.5], [18.1, 65.9], [22.9, 66.1], [22.8, 69.2], [26.7, 69.3], [26.5, 73.6], [31.1, 73.8], [30.4, 91.1], [26.5, 90.9], [26.6, 87.5], [22.4, 87.4], [22.3, 88.7], [16.0, 88.4], [16.2, 84.7], [12.2, 84.6], [12.4, 79.8], [10.0, 76.8], [5.3, 80.7], [5.1, 86.5], [0.0, 86.6], [-3.7, 90.4], [-3.3, 101.4], [-0.5, 104.4], [5.5, 104.4], [5.5, 109.6], [11.2, 116.2], [23.1, 116.2], [23.1, 122.2], [21.7, 122.2], [21.7, 131.3], [18.2, 131.3], [18.2, 142.2], [2.0, 142.1], [2.0, 139.0], [-2.3, 139.0], [-2.3, 134.5], [-7.3, 134.5], [-7.4, 121.3], [-17.4, 121.3], [-17.4, 122.9], [-23.3, 122.9], [-23.4, 111.7], [-37.8, 111.7], [-37.8, 107.2], [-39.3, 107.2], [-39.3, 101.9], [-37.7, 101.9], [-37.7, 91.2], [-39.5, 91.2], [-39.5, 85.9], [-38.1, 85.9], [-38.1, 81.6], [-25.1, 81.6], [-25.1, 73.2], [-23.6, 73.2], [-23.6, 69.4], [-13.3, 69.5], [-13.5, 44.4], [-24.2, 44.4], [-24.3, 33.9], [-28.6, 33.9], [-28.7, 31.0], [-38.4, 31.0], [-38.4, 28.7], [-40.9, 28.7], [-40.9, 7.2], [-35.6, 7.2], [-35.6, 4.5], [-25.4, 4.5], [-25.4, -9.2], [-22.2, -9.2], [-22.2, -12.9], [-11.7, -12.9], [-11.7, -20.3], [-9.9, -20.3], [-9.9, -25.2], [-3.4, -25.2], [-3.4, -28.5], [6.4, -28.5], [6.4, -30.6], [2.1, -30.6], [2.1, -43.1], [6.8, -43.1], [6.8, -46.5], [2.9, -46.5], [2.9, -49.4], [-7.2, -49.4], [-7.2, -55.0], [-9.8, -55.0], [-9.8, -59.9], [-13.8, -59.9], [-13.8, -63.1], [-22.9, -63.1], [-22.9, -65.7], [-25.7, -65.7], [-25.8, -78.3], [-40.2, -78.3], [-40.2, -81.0], [-41.6, -81.0], [-41.6, -86.2], [-39.9, -86.2], [-40.0, -97.5], [-41.5, -97.5], [-41.5, -103.0], [-40.1, -103.0], [-40.1, -108.3], [-27.9, -108.3], [-27.9, -114.3], [-26.4, -114.3], [-26.4, -119.6], [-23.1, -119.6], [-23.2, -123.5], [-13.8, -123.5], [-13.8, -125.9], [-11.3, -125.9], [-11.3, -131.8], [-6.3, -131.8], [-6.3, -137.5], [-1.6, -137.5], [-1.6, -141.6], [4.6, -141.6], [4.6, -140.2], [14.6, -140.2], [14.6, -136.4], [15.6, -136.4], [15.6, -130.3], [18.7, -130.2], [18.7, -118.3], [20.3, -118.3], [20.4, -111.7], [9.1, -111.7], [3.8, -111.7], [3.8, -100.9], [-0.8, -100.9], [-4.1, -97.4], [-3.9, -87.9], [-1.8, -85.8], [3.8, -86.0], [4.3, -79.6]]

const PEAKS: { x: number; y: number }[] = [{ x: -8, y: 96 }, { x: -6, y: 12 }, { x: -12, y: -86 }]

function inside(p: XY, poly: XY[] = OUTLINE): boolean {
  let c = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j]
    if ((yi > p[1]) !== (yj > p[1]) && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) c = !c
  }
  return c
}

/** Distance from a point to the outline's edge. */
function edgeDist(x: number, y: number): number {
  let d = Infinity
  for (let i = 0; i < OUTLINE.length; i++) {
    const [ax, ay] = OUTLINE[i], [bx, by] = OUTLINE[(i + 1) % OUTLINE.length]
    const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2 || 1)))
    d = Math.min(d, Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay)))
  }
  return d
}

/** Seeded random numbers (mulberry32), so the stacking is the same every build. */
function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Target height in storeys: three stepped pyramids, tallest at their
 * centres, falling faster across the pier than along it, over a low run of
 * three or four modules between them. `k` scales the slopes.
 */
function target(x: number, y: number, k = 1): number {
  let h = 2.6
  for (const p of PEAKS) h = Math.max(h, 13.4 - k * (Math.max(0, Math.abs(y - p.y) - 10) / 5.2 + Math.max(0, Math.abs(x - p.x) - 5) / 4.6))
  return h
}

type Box = { x0: number; y0: number; x1: number; y1: number; k: number }
const area = (a: Box) => (a.x1 - a.x0) * (a.y1 - a.y0)
const overlap = (a: Box, b: Box, gap = 0) => Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0) + gap) * Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0) + gap)

/** Lay out the modules (see `layout`). */
export function stack(): Box[] {
  return layout(1.45, 1.0, 0.16)
}

/**
 * Each layer is a regular lattice of modules, all turned the same way and
 * set 0.6 m apart, the next layer turned square and shifted so its modules
 * bridge and cantilever over the ones below. A module goes wherever the
 * pyramid reaches that high inside the outline and it stands on at least
 * 30% of its footprint; a few are left out inside the stacks (the open
 * portals and terraces), and a module standing alone on its layer is
 * dropped, so no stray boxes stand off the clusters.
 */
export let SUPPORT = 0.25
export function setSupport(v: number) { SUPPORT = v }
export function layout(slope: number, gap = 1.6, holes = 0.24): Box[] {
  const out: Box[] = []
  const hash = (a: number, b: number, c: number) => { const v = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return v - Math.floor(v) }
  // Portals: strips across the pier, 6 m wide, left open through the lowest
  // two layers (and bridged above), two to a stack (photo: the tall openings through
  // the stacks at their feet).
  const portals = PEAKS.flatMap((pk) => [-13, 13].map((d) => pk.y + d))
  const inPortal = (c: Box) => portals.some((py) => c.y1 > py - 3 && c.y0 < py + 3)
  for (let k = 0; k < 12; k++) {
    const below = out.filter((b) => b.k === k - 1)
    const alongY = k % 2 === 0
    const dx = alongY ? W : L, dy = alongY ? L : W, px = dx + gap, py = dy + gap
    const ox = ((k * 2.9) % px), oy = ((k * 3.7) % py)
    let here: Box[] = []
    for (let i = Math.floor(-60 / px) - 1; i * px < 62; i++)
      for (let j = Math.floor(-150 / py) - 1; j * py < 152; j++) {
        // Every other column (or row) is set off by half a module, so the
        // boxes never line up end to end into a slab.
        const cx = i * px + ox + (alongY ? 0 : (j % 2 ? px / 2 : 0)), cy = j * py + oy + (alongY ? (i % 2 ? py / 2 : 0) : 0)
        const c: Box = { x0: cx - dx / 2, y0: cy - dy / 2, x1: cx + dx / 2, y1: cy + dy / 2, k }
        const tgt = target(cx, cy, slope)
        if (tgt < k + 1) continue
        const corners: XY[] = [[c.x0 + 0.3, c.y0 + 0.3], [c.x1 - 0.3, c.y0 + 0.3], [c.x1 - 0.3, c.y1 - 0.3], [c.x0 + 0.3, c.y1 - 0.3], [cx, cy]]
        if (!corners.every((q) => inside(q))) continue
        if (k <= 1 && tgt > 6 && inPortal(c)) continue
        if (k > 0 && below.reduce((s, b) => s + overlap(b, c), 0) < area(c) * SUPPORT) continue
        // Voids and terraces: places inside the stack left open.
        if (k > 0 && k < tgt - 1 && hash(i, j, k) < holes) continue
        here.push(c)
      }
    // Drop modules with no neighbour on their layer within 3 m.
    if (k > 1) here = here.filter((c) => here.some((o) => o !== c && overlap(o, c, 3) > 0))
    out.push(...here)
  }
  return out
}

// ---- Geometry -------------------------------------------------------------------------

const insideAny = (boxes: Box[], p: V3) => boxes.some((b) => p[0] > b.x0 + 0.05 && p[0] < b.x1 - 0.05 && p[1] > b.y0 + 0.05 && p[1] < b.y1 - 0.05 && p[2] > b.k * H + 0.05 && p[2] < (b.k + 1) * H - 0.05)

/**
 * A box module: walls and roof, bevelled top edges in detail. With
 * `others`, a face buried in a neighbouring module (a roof under the one
 * above it, an underside on the one below) is left out.
 */
function module(p: Part, b: Box, bevel: number, z0 = b.k * H, z1 = (b.k + 1) * H, others?: Box[], shade?: Part) {
  const buried = (pts: V3[], n: V3) => !!others && pts.every((q) => insideAny(others, [q[0] + n[0] * 0.1, q[1] + n[1] * 0.1, q[2] + n[2] * 0.1]))
  const r = [[b.x0, b.y0], [b.x1, b.y0], [b.x1, b.y1], [b.x0, b.y1]] as XY[]
  const ri = [[b.x0 + bevel, b.y0 + bevel], [b.x1 - bevel, b.y0 + bevel], [b.x1 - bevel, b.y1 - bevel], [b.x0 + bevel, b.y1 - bevel]] as XY[]
  const shrink = (q: V3[], c: V3) => q.map((v) => [v[0] + (c[0] - v[0]) * 0.05, v[1] + (c[1] - v[1]) * 0.05, v[2] + (c[2] - v[2]) * 0.05] as V3)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    const q: V3[] = [[r[i][0], r[i][1], z0], [r[j][0], r[j][1], z0], [r[j][0], r[j][1], z1 - bevel], [r[i][0], r[i][1], z1 - bevel]]
    const n: V3 = [Math.sign(r[j][1] - r[i][1]), -Math.sign(r[j][0] - r[i][0]), 0]
    const c: V3 = [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2, (z0 + z1) / 2]
    // A wall looking into a narrow void (open just in front of it, another
    // module across the gap) is in shadow: the dark slots and portals that
    // texture the stacks.
    const ahead = (d: number) => insideAny(others ?? [], [c[0] + n[0] * d, c[1] + n[1] * d, c[2]])
    const inVoid = !!shade && !ahead(1) && [4, 6, 8, 12].some(ahead)
    if (!buried(shrink(q, c), n)) (inVoid ? shade! : p).quad(q[0], q[1], q[2], q[3])
    if (bevel > 0) p.quad([r[i][0], r[i][1], z1 - bevel], [r[j][0], r[j][1], z1 - bevel], [ri[j][0], ri[j][1], z1], [ri[i][0], ri[i][1], z1])
  }
  const top: V3[] = [[ri[0][0], ri[0][1], z1], [ri[1][0], ri[1][1], z1], [ri[2][0], ri[2][1], z1], [ri[3][0], ri[3][1], z1]]
  const cxy: V3 = [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, z1]
  if (!buried(shrink(top, cxy), [0, 0, 1])) p.quad(top[0], top[1], top[2], top[3])
  // The underside shows wherever a module cantilevers, in shadow (in the
  // low model only where a quarter or more of it overhangs).
  const bot: V3[] = [[b.x0, b.y0, z0], [b.x0, b.y1, z0], [b.x1, b.y1, z0], [b.x1, b.y0, z0]]
  const held = (others ?? []).filter((o) => o.k === b.k - 1).reduce((t, o) => t + overlap(o, b), 0)
  if (b.k > 0 && held < area(b) * (bevel > 0 ? 0.98 : 0.75)) (shade ?? p).quad(bot[0], bot[1], bot[2], bot[3])
}

/** A flat panel on the face of a box,  metres proud. */
function panel(p: Part, c: V3, n: V3, w: number, h: number, out = 0.04) {
  const t: V3 = [-n[1], n[0], 0]
  const o: V3 = [c[0] + n[0] * out, c[1] + n[1] * out, c[2]]
  const a: V3 = [o[0] - t[0] * w / 2, o[1] - t[1] * w / 2, o[2] - h / 2], b: V3 = [o[0] + t[0] * w / 2, o[1] + t[1] * w / 2, o[2] - h / 2]
  p.quad(a, b, [b[0], b[1], b[2] + h], [a[0], a[1], a[2] + h])
}

function build(detail: boolean): Array<{ part: Part; material: MaterialSpec }> {
  const boxes = stack()
  const concrete = new Part(), shadeP = new Part(), win = new Part(), garden = new Part(), glass = new Part()
  const rand = rng(1967)
  for (const b of boxes) {
    module(concrete, b, detail ? 0.22 : 0, b.k * H, (b.k + 1) * H, boxes.filter((o) => o !== b), shadeP)
    const cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2, zc = b.k * H + 1.55
    const alongY = b.y1 - b.y0 > b.x1 - b.x0
    // End faces (the short ones) carry the big windows; long sides a smaller one.
    const ends: [V3, V3][] = alongY ? [[[cx, b.y1, zc], [0, 1, 0]], [[cx, b.y0, zc], [0, -1, 0]]] : [[[b.x1, cy, zc], [1, 0, 0]], [[b.x0, cy, zc], [-1, 0, 0]]]
    const sides: [V3, V3][] = alongY ? [[[b.x1, cy, zc], [1, 0, 0]], [[b.x0, cy, zc], [-1, 0, 0]]] : [[[cx, b.y1, zc], [0, 1, 0]], [[cx, b.y0, zc], [0, -1, 0]]]
    const open = ([c, n]: [V3, V3]) => [0.4, 1.5, 3].every((d) => !insideAny(boxes, [c[0] + n[0] * d, c[1] + n[1] * d, c[2]]))
    // In the low model a window is drawn only on an end with nothing in front of any of it.
    const clear = (e: [V3, V3]) => detail || [-1.8, 1.8].every((o) => open([[e[0][0] + e[1][1] * o, e[0][1] - e[1][0] * o, e[0][2]], e[1]]))
    // (and only on one end, to keep the low model in its byte budget).
    let drawn = 0
    for (const e of ends) if (open(e) && clear(e) && (detail || (b.k > 0 && drawn++ === 0))) panel(win, e[0], e[1], 4.3, 2.35)
    if (detail) {
      // About half the boxes have one window on a long side; the rest none.
      for (const s of sides) if (open(s) && rand() < 0.3) {
        const along: V3 = [s[1][1], -s[1][0], 0]
        panel(win, [s[0][0] + along[0] * 2.4, s[0][1] + along[1] * 2.4, s[0][2]], s[1], 2.6, 1.9)
      }
      // Open roofs: a planter or a glazed solarium on some.
      const top: V3 = [cx, cy, (b.k + 1) * H + 0.3]
      // Only where no module of the layer above comes within 0.3 m of it,
      // so a planter or solarium never stands buried in, or flush against,
      // a neighbour's wall or window.
      const clearAbove = (g: Box) => !boxes.some((o) => o.k === b.k + 1 && overlap(o, g, 0.3) > 0)
      if (!insideAny(boxes, top)) {
        const r = rand(), zr = (b.k + 1) * H
        if (r < 0.35) {
          // A planter along one end of the roof, 0.7 m high.
          // (k 0: it sits on the roof, so no underside is drawn.)
          const g: Box = { x0: b.x0 + 0.6, y0: b.y0 + 0.6, x1: alongY ? b.x1 - 0.6 : b.x0 + 2.2, y1: alongY ? b.y0 + 2.2 : b.y1 - 0.6, k: 0 }
          if (clearAbove(g)) module(garden, g, 0, zr, zr + 0.7)
        } else if (r < 0.5) {
          // A glazed solarium over part of the terrace.
          const sol: Box = { x0: b.x0 + 0.5, y0: b.y0 + 0.5, x1: alongY ? b.x1 - 0.5 : b.x0 + 4.5, y1: alongY ? b.y0 + 4.5 : b.y1 - 0.5, k: 0 }
          if (clearAbove(sol)) module(glass, sol, 0.4, zr, zr + 2.4)
        }
      }
    }
  }
  if (detail) {
    // A lift and stair core rising through each cluster to its top (photo:
    // the plain concrete shafts over the roofs).
    for (const pk of PEAKS) {
      const core: Box = { x0: pk.x - 2.7, y0: pk.y - 2.7, x1: pk.x + 2.7, y1: pk.y + 2.7, k: 0 }
      module(concrete, core, 0.22, 0, 11 * H)
    }
  }
  console.log(`${boxes.length} modules, tallest ${Math.max(...boxes.map((b) => b.k)) + 1}`)
  return [
    { part: concrete, material: finish('habitat-concrete', 0xc4b7a6) },
    { part: shadeP, material: finish('habitat-concrete-shade', 0x8f8578) },
    { part: win, material: windowVariant(2, 0x4f5f6b) },
    { part: garden, material: finish('habitat-garden', 0x83966a) },
    { part: glass, material: PALETTE.glass },
  ]
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  console.log(file, parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Habitat 67', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
    bearing: 3.97, elevation: 0, height: 12 * H,
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(false), 6500, 250_000)
  await write(`${ID}.detail.glb`, build(true), 40_000, 1536 * 1024)
}
