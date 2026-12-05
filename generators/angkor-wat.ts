/**
 * Angkor Wat, Siem Reap, Cambodia — procedural, CC0-1.0.
 *
 *   bun generators/angkor-wat.ts
 *
 * Writes models/angkor-wat.glb (low) and models/angkor-wat.detail.glb.
 *
 * Map frame: x east, y north, z up, metres. The origin is the centre of the
 * central sanctuary tower (lng 103.866929, lat 13.412448), on the ground.
 * The anchor is the central tower rather than the outline's centroid (12 m
 * west of it) because the whole quincunx and the Bakan are built about it.
 * Bearing 0: OSM draws the galleries square to north within about a degree.
 *
 * Scope: the temple proper — the outer (third-enclosure) gallery with its
 * gopuras and corner pavilions, the cruciform cloister (Preah Poan), the two
 * libraries in the outer court, the second-level terrace and gallery with its
 * corner towers, the two libraries and the raised causeway on that level, the
 * Bakan with its twelve stairs, its gallery, cross galleries, the four corner
 * towers and the central sanctuary; plus the cruciform Terrace of Honour that
 * abuts the west entrance. Not the moat, the outer wall, the western causeway
 * and its gopura, the north and south ponds or the Chey Non stupa east of the
 * gallery (way/576746178): all separate in OSM and left to the map.
 *
 * Evidence
 *  - OSM (measured, OSM API map call, 2026-11): the outer gallery
 *    multipolygon relation/1535019 (211 × 178 m body, porches to 233 × 209),
 *    the second gallery relation/12094941 (128 × 101 m, its west wing 13 m
 *    deep), the Bakan relation/1648455 (base 63 m square with corner
 *    bastions and 12 stair projections), the tower parts way/886790393–447,
 *    888649874–880, the gallery roof parts way/886790450–468 (centrelines and
 *    widths of every gallery, the cross galleries and the cloister), the
 *    cloister way/888569856, libraries way/120320892, 120320893, 120324355,
 *    120324357, causeway way/888649878, Terrace of Honour way/642066967.
 *    OSM heights (outer gallery 4–10, second gallery 11–17, Bakan floor 23,
 *    gallery roofs 23–30) are used where they agree with the published
 *    figures; OSM's corner towers stop at 43 m and its central at 62 m,
 *    both "simplified shape", and are overridden (below).
 *  - Published (Wikipedia "Angkor Wat"; Phnom Penh Post, "The architecture
 *    of Angkor Wat"): outer gallery 187 × 215 m, second enclosure 100 × 115 m,
 *    Bakan gallery 60 m square; central tower 65 m above the ground and 42 m
 *    above the upper level (so the Bakan floor is at 23 m); twelve flights
 *    of forty steps at about 70° to the top level (13 m rise, so the second
 *    level court is at 10 m).
 *  - Photos (Wikimedia Commons), all used for shape and colour:
 *    1 "Angkor Wat with its reflection.jpg", Satdeep Gill, CC BY-SA 4.0 —
 *      the classic west view, tower heights relative to each other;
 *    2 "20171126 Angkor Wat 4712 DxO.jpg", Jakub Hałun, CC BY-SA 4.0 — west
 *      view from the north pond; used to solve the corner-tower height
 *      (about 50 m) and the west gopura (about 17 m) from the known 65 m;
 *    3 "Angkor Wat from north pond.JPG", Gisling, CC BY-SA 3.0 — west view;
 *    4 "Angkor Wat Aerial View Siem Reap Cambodia 2011.jpg", Mark Fischer,
 *      CC BY-SA 2.0 — aerial from the east: plan, the stubby ruined towers
 *      of the gopuras and second-level corners, roof colours;
 *    5 "Angkor Wat aerial view.jpg", Steve Jurvetson, CC BY 2.0 — far aerial;
 *    6 "East side of Angkor Wat 2023-03-24-2.jpg", Alexey Komarov,
 *      CC BY-SA 4.0 — outer gallery section: base, colonnaded aisle, lean-to
 *      and main vault roofs, a corner pavilion;
 *    7 "First and second level façades - Angkor Wat (6201907061).jpg",
 *      Jorge Láscar, CC BY 2.0 — moulded bases, pavilion roofs;
 *    8 "Angkor Wat upper level.JPG", BrightRaven, CC BY 3.0 — central tower
 *      profile, Bakan base tiers and corner bastion, Bakan gallery windows;
 *    9 "Angkor Wat, Bakan 03.jpg" and "Angkor Wat, Bakan 01.jpg", LBM1948,
 *      CC BY-SA 4.0 — Bakan stair, tower tiers, gallery roofs and windows;
 *   10 "Angkor Wat 027.jpg" and "Angkor Wat 069.jpg", Krzysztof Golik,
 *      CC BY-SA 4.0 — the libraries;
 *   11 "View of the second-level entrance and the towers - Angkor Wat",
 *      Jorge Láscar, CC BY 2.0 — inner colonnades of the cloister.
 *  - Colours sampled from photos 4, 6, 8, 9 (sunlit stone #a39878–#aca28c,
 *    roofs #7c674d–#82695e) and pulled to the palette's lightness.
 *
 * Estimated: the outer gallery section (floor 2 m, 3 m columns, main ridge
 *   9.6 m, OSM 10) from photo 6; the second-level gallery (ridge 16.8, OSM
 *   17); the Bakan base tiers and bastion sizes from the OSM outline and
 *   photo 8; tower tier counts and the lotus-bud profile from photos 8 and 9;
 *   corner towers 50 m (photo 2); outer gopura stubs 12–17 m and the
 *   second-level corner stubs to 23 m (photos 2, 4, 6); library sizes from
 *   OSM with heights from photo 10; Terrace of Honour 2.2 m high.
 * Simplified: the temple is drawn symmetric about its east-west axis (OSM
 *   puts the north and south halves 1–2 m apart in places); bas-relief
 *   walls, naga balustrades, lions and the elephant gates are left out.
 *
 * Terrain: Mapterhorn here is only z12 and a surface model with the temple
 * and the trees in it (a 17 m hump at the centre, 2-3 m of canopy round the
 * west side). The map fills the terrain under a model from the ground
 * outside it, but the open outer court is not "under" the galleries, so a
 * downward-facing quad at y = 0.02 spans the outer gallery's rectangle
 * (invisible: it faces the ground) and makes the courts count as covered.
 * Built on y = 0 the check still found the outer plinth steps (1.1 and
 * 2.0 m), the Terrace of Honour and the west flights up to 1.93 m under the
 * drawn ground on the west, where the surface model carries the canopy; the
 * real site is flat. As for borobudur and havana-capitolio, the whole
 * temple now stands LIFT = 3.0 m up on a plain plinth: every base that
 * stood on the ground (the gallery plinth, terraces, platforms, landings)
 * runs down to y = 0, and every flight from the ground stands on a plain
 * block of the plinth (extended flights still reached down into the
 * canopy). Heights below are above the temple's ground, 3 m over y = 0.
 * Elevation stays 0. If the map gets a finer DEM here, LIFT should go back
 * to 0.
 * Colours: sandstone #b8ae9a, weathered bases #938f82, roofs #80786c, the
 * five towers a little lighter #c2b597 (they also read better at 80 px),
 * shadow #56534d for colonnade depth, doorways and windows. No night
 * lighting: the temple is not floodlit.
 *
 * Fix pass (2026-12): the porch pediments' feet lay level with the porch
 * roofs' undersides, and the last colonnade pillar of each cloister arm
 * stood 2 cm behind the crossing gallery's dark back wall (flicker); the
 * pediments now start 0.1 m up and end pillars stand 0.5 m in. The ruined
 * tower stubs hung inside their vaults touching nothing (6 floating in the
 * detail model); their foot now runs down to the core they stand on. The
 * stair sides now run through every step's nose (the low model had a notch
 * open under each tread). The cloister's end pavilions hung 2.8 m over the
 * court, open underneath, their doorways 1 m out in the air: each now runs
 * from the gallery's end to the stair head on its own platform, its roof's
 * ridge continuing the gallery's (closing the low model's uncapped vault
 * end). The detail model's colonnade back walls are one panel per run, not
 * one per 6 m (for the budget).
 *
 * Look-only: none.
 * Doubts: the second-level court height (10 m) rests on the published 13 m
 * Bakan and 23 m upper level, not on a measurement; the second-level corner
 * towers and gopura stubs are ruined and their heights are read off photos.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { extrude, prism, rect, type XY } from './dc-wwii-memorial'
import { writeGlb } from './mesh'

type Mat = { part: Part; material: any }

// ------------------------------------------------------------------ heights
const L1_FLOOR = 2.0 // outer gallery floor
const L2 = 10 // second-level court
const L3 = 23 // Bakan floor (65 - 42, published)
const CENTRAL_TOP = 65
const CORNER_TOP = 50
/** The plain plinth under the whole temple for the map's coarse ground (see
 * the header): built with its foot at -LIFT, then stood LIFT up. */
const LIFT = 3.0

// ------------------------------------------------------------------- shapes

/** A redented square ring (CCW), k steps of size s cut into each corner. */
function redent(cx: number, cy: number, w: number, s: number, k: number, z: number): V3[] {
  const q: XY[] = []
  for (let j = 0; j <= k; j++) {
    q.push([w - j * s, w - (k - j) * s])
    if (j < k) q.push([w - (j + 1) * s, w - (k - j) * s])
  }
  const out: V3[] = []
  for (let r = 0; r < 4; r++) {
    for (const [x, y] of q) {
      const [rx, ry] = r === 0 ? [x, y] : r === 1 ? [-y, x] : r === 2 ? [-x, -y] : [y, -x]
      out.push([cx + rx, cy + ry, z])
    }
  }
  // start on the +x face below the first corner so the ring is CCW from +x
  return out
}

/**
 * A tower's plan ring: in the detail model the redented square (two steps
 * per corner); in the low model a square with chamfered corners.
 */
function towerRing(cx: number, cy: number, w: number, z: number, detail: boolean): V3[] {
  if (detail) return redent(cx, cy, w, w * 0.1, 2, z)
  const c = w * 0.32
  const q: XY[] = [[w, -w + c], [w, w - c], [w - c, w], [-w + c, w], [-w, w - c], [-w, -w + c], [-w + c, -w], [w - c, -w]]
  return q.map(([x, y]) => [cx + x, cy + y, z])
}

/** Fan cap from the centroid, for star-shaped rings. */
function capFan(p: Part, ring: V3[], up: boolean, apex?: V3) {
  const c: V3 = apex ?? [
    ring.reduce((s, v) => s + v[0], 0) / ring.length,
    ring.reduce((s, v) => s + v[1], 0) / ring.length,
    ring[0][2],
  ]
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    if (up) p.tri(c, a, b)
    else p.tri(c, b, a)
  }
}

/** A convex planar polygon, fanned, wound to face n. */
function face(p: Part, pts: V3[], n: V3) {
  for (let i = 1; i < pts.length - 1; i++) p.tri(pts[0], pts[i], pts[i + 1], undefined, undefined, undefined, [n, n, n])
}

/** A square pillar's four sides (its ends are hidden by floor and beam). */
function pillar(p: Part, x: number, y: number, r: number, z0: number, z1: number) {
  const c: XY[] = [[x - r, y - r], [x + r, y - r], [x + r, y + r], [x - r, y + r]]
  for (let i = 0; i < 4; i++) {
    const [ax, ay] = c[i], [bx, by] = c[(i + 1) % 4]
    p.quad([ax, ay, z0], [bx, by, z0], [bx, by, z1], [ax, ay, z1])
  }
}

/** Faces of a tetrahedron, each wound to face away from its centre. */
function solid(p: Part, v: V3[]) {
  const c: V3 = [0, 1, 2].map(k => v.reduce((s, q) => s + q[k], 0) / v.length) as V3
  for (const [i, j, k] of [[0, 1, 3], [1, 2, 3], [2, 0, 3]]) {
    const a = v[i], b = v[j], d = v[k]
    const u: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w: V3 = [d[0] - a[0], d[1] - a[1], d[2] - a[2]]
    const nx = u[1] * w[2] - u[2] * w[1], ny = u[2] * w[0] - u[0] * w[2], nz = u[0] * w[1] - u[1] * w[0]
    const f = (a[0] + b[0] + d[0]) / 3 - c[0], g = (a[1] + b[1] + d[1]) / 3 - c[1], h = (a[2] + b[2] + d[2]) / 3 - c[2]
    if (nx * f + ny * g + nz * h >= 0) p.tri(a, b, d)
    else p.tri(a, d, b)
  }
}

/** Box with a soft top edge. */
let DETAIL = false
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, b = 0.25) {
  if (z0 === 0) z0 = -LIFT // everything on the ground runs down the plinth
  prism(p, rect((x0 + x1) / 2, (y0 + y1) / 2, Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2), z0, z1, DETAIL ? b : 0)
}

/** A flat quad facing direction n (unit, horizontal), centred at c on a wall. */
function panel(p: Part, c: V3, n: XY, w: number, z0: number, z1: number) {
  const t: XY = [-n[1], n[0]] // to the right when looking at the wall from outside is -t; any order, we wind by n
  const a: V3 = [c[0] - t[0] * w / 2, c[1] - t[1] * w / 2, z0]
  const b: V3 = [c[0] + t[0] * w / 2, c[1] + t[1] * w / 2, z0]
  const d: V3 = [a[0], a[1], z1], e: V3 = [b[0], b[1], z1]
  p.tri(a, b, e, undefined, undefined, undefined, [[n[0], n[1], 0], [n[0], n[1], 0], [n[0], n[1], 0]])
  p.tri(a, e, d, undefined, undefined, undefined, [[n[0], n[1], 0], [n[0], n[1], 0], [n[0], n[1], 0]])
}

/**
 * Frame for sweeping a cross-section along a straight run: u across (along
 * n), v up, w along the run from a.
 */
function frame(a: XY, t: XY, n: XY) {
  return (u: number, v: number, w: number): V3 => [a[0] + n[0] * u + t[0] * w, a[1] + n[1] * u + t[1] * w, v]
}

/** Exterior of a Khmer corbelled vault: a convex curve from both eaves to the ridge. */
function vaultProfile(d0: number, d1: number, eave: number, ridge: number, seg: number): XY[] {
  const pts: XY[] = []
  const half = (d1 - d0) / 2, mid = (d0 + d1) / 2
  pts.push([d1, eave])
  for (let i = 1; i < seg; i++) {
    const s = i / seg // 0 at right eave → 1 at ridge
    const a = s * Math.PI / 2
    pts.push([mid + half * Math.cos(a), eave + (ridge - eave) * Math.sin(a) ** 0.85])
  }
  pts.push([mid, ridge])
  for (let i = seg - 1; i >= 1; i--) {
    const s = i / seg
    const a = s * Math.PI / 2
    pts.push([mid - half * Math.cos(a), eave + (ridge - eave) * Math.sin(a) ** 0.85])
  }
  pts.push([d0, eave])
  return pts
}

// ------------------------------------------------------------------- build

function build(detail: boolean): Mat[] {
  const stone = new Part() // walls, pavilion bodies, cella
  const base = new Part() // terraces, plinths, stairs (weathered)
  const roof = new Part() // gallery and pavilion roofs
  const shade = new Part() // colonnade depth, doorways, windows
  const tower = new Part() // the shikharas and tower stubs

  DETAIL = detail
  let lastT = 0
  const sec = (name: string) => {
    const t = [stone, base, roof, shade, tower].reduce((n, p) => n + p.triangles, 0)
    if (process.env.SECTIONS) console.log(name.padEnd(28), t - lastT)
    lastT = t
  }
  const SEG = detail ? 5 : 2 // vault curve segments per side (galleries)
  const PSEG = detail ? 3 : 1 // the same for pavilion and porch roofs

  /**
   * A straight gallery run. a, b: centreline ends; n: unit normal pointing to
   * the colonnaded side ('+'), W: total width, w: vault width, floor, eave
   * (vault walls), ridge, colTop (top of the colonnade), aisle: which side(s)
   * carry an open colonnaded aisle. Windows: dark window bays on a closed
   * outer wall (the side opposite the aisle).
   */
  type GalleryOpts = {
    W: number; w: number; floor: number; eave: number; ridge: number; colTop: number;
    aisle: '+' | '-' | 'both' | 'none'; windows?: boolean; colStep?: number; lowCols?: number
  }
  function gallery(a: XY, b: XY, o: GalleryOpts) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    const n: XY = [t[1], -t[0]] // right of travel is '+'
    const at = frame(a, t, n)
    const W2 = o.W / 2
    const cap = { caps: [detail, detail] as [boolean, boolean] }
    let v0: number, v1: number
    if (o.aisle === '+') { v0 = -W2; v1 = -W2 + o.w }
    else if (o.aisle === '-') { v0 = W2 - o.w; v1 = W2 }
    else if (o.aisle === 'both') { v0 = -o.w / 2; v1 = o.w / 2 }
    else { v0 = -W2; v1 = W2 }
    // vault body
    extrude(stone, [[v0, o.floor], [v1, o.floor], [v1, o.eave], [v0, o.eave]], 0, L, at, cap)
    // vault roof with a cornice lip
    const ov = 0.35
    const prof = vaultProfile(v0 - ov, v1 + ov, o.eave + 0.3, o.ridge, SEG)
    extrude(roof, [[v0 - ov, o.eave], [v1 + ov, o.eave], ...prof], 0, L, at, cap)
    const aisles: [number, number][] = []
    if (o.aisle === '+' || o.aisle === 'both') aisles.push([v1, W2])
    if (o.aisle === '-' || o.aisle === 'both') aisles.push([-W2, v0])
    for (const [s0, s1] of aisles) {
      const out = s1 > v1 - 1e-6 && s0 >= v1 - 1e-6 ? 1 : -1 // +1: aisle on + side
      const inner = out > 0 ? s0 : s1, outer = out > 0 ? s1 : s0
      const aisleEave = o.colTop + 0.45
      // floor slab of the aisle
      if (detail) extrude(base, [[Math.min(inner, outer), o.floor - 0.4], [Math.max(inner, outer), o.floor - 0.4], [Math.max(inner, outer), o.floor], [Math.min(inner, outer), o.floor]], 0, L, at)
      // beam over the colonnade
      extrude(stone, [[Math.min(inner, outer), o.colTop], [Math.max(inner, outer), o.colTop], [Math.max(inner, outer), aisleEave], [Math.min(inner, outer), aisleEave]], 0, L, at, cap)
      // lean-to half vault from the vault wall down to the colonnade
      const lip = outer + out * 0.3
      extrude(roof, [[inner, aisleEave], [lip, aisleEave], [lip, aisleEave + 0.3], [inner, o.eave - 0.05]], 0, L, at, cap)
      if (!detail) {
        // the colonnade's depth: a dark recess behind a few broad piers
        const back = inner, front = outer - out * 0.55
        extrude(shade, [[Math.min(back, front), o.floor], [Math.max(back, front), o.floor], [Math.max(back, front), o.colTop], [Math.min(back, front), o.colTop]], 0, L, at, cap)
        const step = o.lowCols ?? 0
        if (step > 0) {
          const nCol = Math.max(1, Math.round(L / step))
          for (let i = 0; i <= nCol; i++) {
            const wpos = Math.min(L - 0.35, Math.max(0.35, (i / nCol) * L))
            const pw = 0.45
            const f0 = at(outer, 0, wpos - pw), f1 = at(outer, 0, wpos + pw), b0 = at(front, 0, wpos - pw), b1 = at(front, 0, wpos + pw)
            const q = (a: V3, b: V3, nn: XY) => panel(stone, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0], nn, Math.hypot(b[0] - a[0], b[1] - a[1]), o.floor, o.colTop)
            q(f0, f1, [n[0] * out, n[1] * out])
            q(f0, b0, [-t[0], -t[1]])
            q(f1, b1, [t[0], t[1]])
          }
        }
      } else {
        // dark back wall (the shaded relief wall) and real square pillars
        // (one panel for the whole run: it was cut every 6 m to no effect)
        const backFace = inner + out * 0.04
        const c = at(backFace, 0, L / 2)
        panel(shade, [c[0], c[1], 0], [n[0] * out, n[1] * out], L, o.floor, o.colTop)
        const step = o.colStep ?? 3
        const nCol = Math.max(1, Math.round(L / step))
        const colU = outer - out * 0.45
        for (let i = 0; i <= nCol; i++) {
          const wpos = Math.min(L - 0.5, Math.max(0.5, (i / nCol) * L))
          const c = at(colU, 0, wpos)
          const pr = 0.26
          pillar(stone, c[0], c[1], pr, o.floor, o.colTop)
        }
      }
    }
    if (o.windows) {
      // the closed side: windows with stone balusters
      const side = o.aisle === '+' ? -1 : o.aisle === '-' ? 1 : 0
      if (side !== 0) {
        const face = side > 0 ? v1 : v0
        const step = detail ? 4.2 : 8.4
        const nWin = Math.floor((L - 3) / step)
        const start = (L - (nWin - 1) * step) / 2
        for (let i = 0; i < nWin; i++) {
          const wpos = start + i * step
          const c = at(face + side * 0.04, 0, wpos)
          const z0 = o.floor + 0.9, z1 = Math.min(o.eave - 0.6, o.floor + 2.9)
          panel(shade, [c[0], c[1], 0], [n[0] * side, n[1] * side], detail ? 2.0 : 5.0, z0, z1)
          if (detail) {
            for (const k of [-0.4, 0.4]) {
              const cc = at(face + side * 0.12, 0, wpos + k)
              pillar(stone, cc[0], cc[1], 0.09, z0, z1)
            }
          }
        }
      }
    }
    if (detail) {
      // ridge crest
      const mid = (v0 + v1) / 2
      extrude(roof, [[mid - 0.25, o.ridge - 0.1], [mid + 0.25, o.ridge - 0.1], [mid + 0.15, o.ridge + 0.35], [mid - 0.15, o.ridge + 0.35]], 0, L, at)
    }
  }

  /** A gabled/vaulted wing roof over a rectangle (axis along the long side). */
  function wingRoof(cx: number, cy: number, hx: number, hy: number, eave: number, ridge: number) {
    const alongX = hx >= hy
    const L = alongX ? hx * 2 : hy * 2
    const a: XY = alongX ? [cx - hx, cy] : [cx, cy - hy]
    const t: XY = alongX ? [1, 0] : [0, 1]
    const n: XY = [-t[1], t[0]]
    const half = alongX ? hy : hx
    const ov = 0.4
    if (!detail) {
      // low model: a plain gable prism
      extrude(roof, [[-half - ov, eave], [half + ov, eave], [0, ridge]], -ov, L + ov, frame(a, t, n))
      return
    }
    const prof = vaultProfile(-half - ov, half + ov, eave + 0.3, ridge, PSEG)
    extrude(roof, [[-half - ov, eave], [half + ov, eave], ...prof], -ov, L + ov, frame(a, t, n))
  }

  /** A stack of tiers with a redented plan, lofted. rows: [z, halfWidth]. */
  function redentLoft(p: Part, cx: number, cy: number, rows: [number, number][], k: number, sFrac: number, topCap: 'flat' | 'point', apexZ?: number) {
    const rings = rows.map(([z, w]) => redent(cx, cy, w, w * sFrac, k, z))
    p.loft(rings)
    const last = rings[rings.length - 1]
    if (topCap === 'flat') capFan(p, last, true)
    else capFan(p, last, true, [cx, cy, apexZ!])
  }

  /** A ruined (truncated) gopura tower stub: a few tapering tiers, flat top. */
  function stub(cx: number, cy: number, z0: number, z1: number, w: number, zFoot?: number) {
    const n = detail ? 3 : 2
    const rows: [number, number][] = []
    for (let i = 0; i < n; i++) {
      const za = z0 + (z1 - z0) * i / n, zb = z0 + (z1 - z0) * (i + 1) / n
      const wa = w * (1 - 0.13 * i), wb = w * (1 - 0.13 * (i + 0.6))
      rows.push([za, wa * 0.94], [zb, wb])
    }
    // the foot runs down inside the vault to the core it stands on (it
    // hung in the vault, touching nothing)
    if (zFoot !== undefined) rows[0][0] = zFoot
    redentLoft(stone, cx, cy, rows, detail ? 1 : 0, 0.16, 'flat')
  }

  /**
   * A cruciform pavilion (gopura or corner pavilion) centred on (cx, cy):
   * a square core with a cross of vaulted wings, porches on the given
   * directions, and a ruined tower stub on top.
   */
  type PavOpts = {
    half: number; floor: number; eave: number; ridge: number; wing: number; wingHalf: number;
    porches: XY[]; porchLen: number; stubTop: number; stubHalf: number; zBase?: number
  }
  function pavilion(cx: number, cy: number, o: PavOpts) {
    const zb = o.zBase ?? 0
    if (detail) {
      // plinth and the raised core
      box(base, cx - o.half - 0.8, cx + o.half + 0.8, cy - o.half - 0.8, cy + o.half + 0.8, zb, o.floor, 0.2)
      box(stone, cx - o.half, cx + o.half, cy - o.half, cy + o.half, o.floor, o.eave + 1.6, 0.3)
    }
    // cross wings (lower), with their own vault roofs
    const wr = detail ? o.ridge - 1.6 : o.ridge - 0.6
    wingRoof(cx, cy, o.wing, o.wingHalf, o.eave, wr)
    wingRoof(cx, cy, o.wingHalf, o.wing, o.eave, wr)
    box(stone, cx - o.wing, cx + o.wing, cy - o.wingHalf, cy + o.wingHalf, o.floor, o.eave, 0.2)
    box(stone, cx - o.wingHalf, cx + o.wingHalf, cy - o.wing, cy + o.wing, o.floor, o.eave, 0.2)
    // upper roof over the core
    if (detail) wingRoof(cx, cy, o.half, o.half * 0.8, o.eave + 1.6, o.ridge)
    // porches
    for (const [dx, dy] of o.porches) {
      const hw = o.wingHalf * 0.75
      const r0 = o.wing, r1 = o.wing + o.porchLen
      const x0 = dx !== 0 ? cx + dx * r0 : cx - hw, x1 = dx !== 0 ? cx + dx * r1 : cx + hw
      const y0 = dy !== 0 ? cy + dy * r0 : cy - hw, y1 = dy !== 0 ? cy + dy * r1 : cy + hw
      if (detail) box(base, Math.min(x0, x1) - 0.4, Math.max(x0, x1) + 0.4, Math.min(y0, y1) - 0.4, Math.max(y0, y1) + 0.4, zb, o.floor, 0.15)
      box(stone, Math.min(x0, x1), Math.max(x0, x1), Math.min(y0, y1), Math.max(y0, y1), o.floor, o.eave - 0.8, 0.2)
      wingRoof((x0 + x1) / 2, (y0 + y1) / 2, Math.abs(x1 - x0) / 2 + (dx !== 0 ? 0 : 0), Math.abs(y1 - y0) / 2, o.eave - 0.8, o.ridge - 2.8)
      // pediment end: doorway
      const ex = dx !== 0 ? cx + dx * (r1 + 0.04) : cx, ey = dy !== 0 ? cy + dy * (r1 + 0.04) : cy
      panel(shade, [ex, ey, 0], [dx, dy], Math.min(2.2, hw * 1.2), o.floor, Math.min(o.floor + 3.4, o.eave - 1.2))
      if (detail) {
        // gable pediment on the porch end
        const pw = hw + 0.3
        const t: XY = [-dy, dx]
        const ea = o.eave - 0.8, er = o.ridge - 2.8 + 1.2
        const P = (s: number, z: number, off: number): V3 => [ex + dx * off + t[0] * s, ey + dy * off + t[1] * s, z]
        // (its foot 0.1 m above the porch roof's underside, not level with it)
        const ring: XY[] = [[-pw, ea + 0.1], [pw, ea + 0.1], [pw * 0.45, (ea + er) / 2 + 0.3], [0, er], [-pw * 0.45, (ea + er) / 2 + 0.3]]
        extrude(stone, ring, 0.05, 0.6, (u, v, w) => P(u, v, w))
      }
    }
    if (o.stubTop > o.ridge) stub(cx, cy, o.ridge - 1.2, o.stubTop, o.stubHalf, detail ? o.eave + 1.6 : undefined)
  }

  /**
   * A stair: a stepped ramp from (x, y) on the wall face, rising toward the
   * wall from zBot (outer foot) to zTop (at the wall), `run` outward along
   * dir, `width` across.
   */
  function stair(x: number, y: number, dir: XY, width: number, zBot: number, zTop: number, run: number, n: number, cheeks = false) {
    // a flight from the ground stands on the plinth too: a plain block
    // under its foot down to the map's lowest ground (extended flights
    // reached down into the canopy-raised ground west of the temple)
    if (zBot === 0) {
      const t0: XY = [-dir[1], dir[0]], W0 = width / 2 + (cheeks && detail ? Math.min(0.9, width * 0.12) : 0)
      const xs = [x - dir[0] * 0.4, x + dir[0] * (run + 0.3)], ys = [y - dir[1] * 0.4, y + dir[1] * (run + 0.3)]
      const ax = [xs[0] - t0[0] * W0, xs[0] + t0[0] * W0, xs[1] - t0[0] * W0, xs[1] + t0[0] * W0]
      const ay = [ys[0] - t0[1] * W0, ys[0] + t0[1] * W0, ys[1] - t0[1] * W0, ys[1] + t0[1] * W0]
      box(base, Math.min(...ax), Math.max(...ax), Math.min(...ay), Math.max(...ay), 0, 0, 0)
    }
    const h = (zTop - zBot) / n, r = run / n
    const t: XY = [-dir[1], dir[0]]
    const at = (u: number, v: number, w: number): V3 => [x + dir[0] * u + t[0] * w, y + dir[1] * u + t[1] * w, v]
    const W = width / 2
    const out: V3 = [dir[0], dir[1], 0], up: V3 = [0, 0, 1]
    // risers and treads
    for (let i = 1; i <= n; i++) {
      const u0 = run - (i - 1) * r, u1 = run - i * r, za = zBot + (i - 1) * h, zb = zBot + i * h
      face(base, [at(u0, za, -W), at(u0, za, W), at(u0, zb, W), at(u0, zb, -W)], out)
      face(base, [at(u0, zb, -W), at(u0, zb, W), at(u1 - (i === n ? 0.4 : 0), zb, W), at(u1 - (i === n ? 0.4 : 0), zb, -W)], up)
    }
    // the two sides, cut along the nosing line (they read as cheek walls)
    for (const s of [-1, 1]) {
      const nn: V3 = [t[0] * s, t[1] * s, 0]
      // (through every step's nose: cut from the first nose to the wall
      // they left a notch open under each tread in the low model)
      face(base, [at(-0.4, zBot, s * W), at(run, zBot, s * W), at(run, zBot + h, s * W), at(r, zTop, s * W), at(-0.4, zTop, s * W)], nn)
    }
    if (cheeks && detail) {
      // stepped side walls flanking the flight
      const cw = Math.min(0.9, width * 0.12)
      for (const s of [-1, 1]) {
        const w0 = s * width / 2, w1 = s * (width / 2 + cw)
        const ring: XY[] = [[-0.4, zBot], [run + 0.3, zBot], [run + 0.3, zBot + h * 2.2], [0.3, zTop + 0.9], [-0.4, zTop + 0.9]]
        extrude(base, ring, Math.min(w0, w1), Math.max(w0, w1), at)
      }
    }
  }

  /**
   * A temple tower: redented cella with four porches, then a lotus-bud
   * shikhara of stacked, tapering tiers and a finial.
   */
  function sanctuary(cx: number, cy: number, z0: number, zc: number, zt: number, wc: number, ws: number, porch: number) {
    // cella with a moulded base and an entablature lip
    {
      const rows: [number, number][] = detail
        ? [[z0, wc + 0.4], [z0 + 1.2, wc + 0.4], [z0 + 1.2, wc], [zc - 1.2, wc], [zc - 1.2, wc + 0.35], [zc, wc + 0.35]]
        : porch > 2 ? [[z0, wc], [zc - 1.2, wc], [zc - 1.2, wc + 0.35], [zc, wc + 0.35]] : [[z0, wc], [zc, wc]]
      const rr = rows.map(([z, w]) => towerRing(cx, cy, w, z, detail))
      stone.loft(rr)
      capFan(stone, rr[rr.length - 1], true)
    }
    // four axial porches with vaulted roofs and dark doorways
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as XY[]) {
      const hw = wc * 0.42
      const r1 = wc + porch
      const x0 = dx !== 0 ? cx + dx * (wc - 0.5) : cx - hw, x1 = dx !== 0 ? cx + dx * r1 : cx + hw
      const y0 = dy !== 0 ? cy + dy * (wc - 0.5) : cy - hw, y1 = dy !== 0 ? cy + dy * r1 : cy + hw
      const pz = zc - 3.2
      box(stone, Math.min(x0, x1), Math.max(x0, x1), Math.min(y0, y1), Math.max(y0, y1), z0, pz, 0.2)
      if (detail || porch > 2) wingRoof((x0 + x1) / 2, (y0 + y1) / 2, Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2, pz, pz + 2.2)
      const ex = dx !== 0 ? cx + dx * (r1 + 0.04) : cx, ey = dy !== 0 ? cy + dy * (r1 + 0.04) : cy
      panel(shade, [ex, ey, 0], [dx, dy], hw * 0.9, z0 + 1.2, pz - 1.0)
      if (detail) {
        const t: XY = [-dy, dx]
        const pw = hw + 0.4, ea = pz, er = pz + 3.6
        const P = (s: number, z: number, off: number): V3 => [ex + dx * off + t[0] * s, ey + dy * off + t[1] * s, z]
        extrude(stone, [[-pw, ea + 0.1], [pw, ea + 0.1], [pw * 0.5, ea + 1.6], [0, er], [-pw * 0.5, ea + 1.6]], 0.05, 0.6, P)
        // the side windows of the cella (false doors read as dark panels)
        for (const s of [-1, 1]) {
          const c: V3 = [cx + dx * (wc + 0.04) + t[0] * s * wc * 0.7, cy + dy * (wc + 0.04) + t[1] * s * wc * 0.7, 0]
          panel(shade, c, [dx, dy], 1.3, z0 + 3.5, z0 + 5.8)
        }
      }
    }
    // shikhara: the lotus-bud profile, stacked tiers, each a sloped band
    // with a vertical lip and a ledge stepping in to the next
    const H = zt - zc
    const prof: [number, number][] = [[0, 1.0], [0.2, 1.04], [0.4, 1.0], [0.55, 0.9], [0.68, 0.76], [0.78, 0.6], [0.87, 0.42], [0.93, 0.26], [0.97, 0.12], [1.0, 0.0]]
    const R = (t: number) => {
      for (let i = 1; i < prof.length; i++) if (t <= prof[i][0]) {
        const [t0, r0] = prof[i - 1], [t1, r1] = prof[i]
        return r0 + (r1 - r0) * (t - t0) / (t1 - t0)
      }
      return 0
    }
    const nT = detail ? 6 : porch > 2 ? 5 : 4
    const tEnd = 0.86 // the tiers stop under the crowning bud
    const rings: V3[][] = []
    const bold = detail ? 1 : 1.06 // a touch bolder in the low model, for phone sizes
    const ringAt = (t: number, f: number) => towerRing(cx, cy, ws * bold * R(t) * f, zc + H * t, detail)
    for (let i = 0; i < nT; i++) {
      const ta = tEnd * i / nT, tb = tEnd * (i + 1) / nT, d = tb - ta
      rings.push(ringAt(ta, 0.8))
      if (detail) rings.push(ringAt(tb - 0.16 * d, 1.0))
      rings.push(ringAt(tb, 1.0))
    }
    rings.push(ringAt(tEnd, 0.75))
    if (detail) rings.push(ringAt(0.93, 0.95))
    tower.loft(rings)
    capFan(tower, rings[rings.length - 1], true, [cx, cy, zt])
    if (detail) {
      // antefixes: small flame-shaped points on each tier's corners and faces
      for (let i = 1; i <= nT; i++) {
        const tb = tEnd * i / nT
        const z = zc + H * tb
        const ring = ringAt(tb, 1.0)
        const ah = H * tEnd / nT * 0.5
        const spots: V3[] = ring.filter((_, j) => j % 2 === 0)
        for (const [x, y] of spots) {
          const ox = x - cx, oy = y - cy
          const L = Math.hypot(ox, oy) || 1
          const ux = ox / L, uy = oy / L
          const w = Math.hypot(ox, oy)
          const px = x - ux * 0.15, py = y - uy * 0.15
          const sz = Math.max(0.3, w * 0.06)
          const b0: V3 = [px - uy * sz, py + ux * sz, z], b1: V3 = [px + uy * sz, py - ux * sz, z]
          const back: V3 = [px - ux * sz * 1.4, py - uy * sz * 1.4, z]
          const top: V3 = [px - ux * 0.25, py - uy * 0.25, z + ah]
          solid(tower, [b0, b1, back, top])
        }
      }
    }
  }

  // ================================================================ level 1
  // Outer gallery (third enclosure): body x -118..93, y ±89, 7.5 m wide,
  // colonnaded aisle on the outside.
  const X0 = -118, X1 = 93, Y1 = 89, W1 = 7.5
  const cxW = X0 + W1 / 2, cxE = X1 - W1 / 2, cyN = Y1 - W1 / 2
  const g1: GalleryOpts = { W: W1, w: 4.6, floor: L1_FLOOR, eave: 6.9, ridge: 9.6, colTop: 5.0, aisle: '+', colStep: 3.6, lowCols: 0 }
  // plinth under the gallery (two moulded steps)
  {
    const ring = (o: number): XY[] => rect((X0 + X1) / 2, 0, (X1 - X0) / 2 + o, Y1 + o)
    const hole = (o: number): XY[] => rect((X0 + X1) / 2, 0, (X1 - X0) / 2 - W1 - o, Y1 - W1 - o)
    const frameRing = (o: number, z0: number, z1: number) => {
      // four bars instead of a ring with a hole
      const out = ring(o), inn = hole(0.3)
      const ox0 = out[0][0], ox1 = out[1][0], oy0 = out[0][1], oy1 = out[2][1]
      const ix0 = inn[0][0], ix1 = inn[1][0], iy0 = inn[0][1], iy1 = inn[2][1]
      box(base, ox0, ox1, oy0, iy0, z0, z1, 0.15)
      box(base, ox0, ox1, iy1, oy1, z0, z1, 0.15)
      box(base, ox0, ix0, iy0, iy1, z0, z1, 0.15)
      box(base, ix1, ox1, iy0, iy1, z0, z1, 0.15)
    }
    frameRing(2.4, 0, 1.1)
    frameRing(0.9, 1.1, L1_FLOOR)
  }
  // runs (centrelines, travelling so that '+' = outward)
  gallery([cxW, cyN], [cxW, -cyN], g1) // west, + = west
  gallery([cxE, -cyN], [cxE, cyN], g1) // east, + = east
  gallery([cxE, cyN], [cxW, cyN], g1) // north, + = north
  gallery([cxW, -cyN], [cxE, -cyN], g1) // south, + = south

  sec('L1 galleries+plinth')
  // gopuras and corner pavilions
  const corner: PavOpts = { half: 6.5, floor: L1_FLOOR, eave: 7.2, ridge: 11.2, wing: 9.5, wingHalf: 4.2, porches: [], porchLen: 2.5, stubTop: 12.5, stubHalf: 3.6 }
  for (const [x, y, dx, dy] of [[cxW, cyN, -1, 1], [cxW, -cyN, -1, -1], [cxE, cyN, 1, 1], [cxE, -cyN, 1, -1]]) {
    pavilion(x, y, { ...corner, porches: detail ? [[dx, 0], [0, dy]] : [] })
  }
  const westMain: PavOpts = { half: 8, floor: L1_FLOOR, eave: 8.2, ridge: 13.2, wing: 11, wingHalf: 5, porches: [[-1, 0]], porchLen: 3.5, stubTop: 17, stubHalf: 4.6 }
  pavilion(cxW, 0, westMain)
  stair(cxW - 11 - 3.5, 0, [-1, 0], 7, 0, L1_FLOOR, 3, detail ? 6 : 2)
  for (const s of [-1, 1]) {
    pavilion(cxW, s * 24, { ...westMain, half: 6, eave: 7.6, ridge: 11.8, wing: 8, wingHalf: 4, stubTop: 14, stubHalf: 3.8 })
    stair(cxW - 8 - 3.5, s * 24, [-1, 0], 5, 0, L1_FLOOR, 2.5, detail ? 6 : 2)
  }
  pavilion(cxE, 0, { ...westMain, half: 6.5, eave: 7.6, ridge: 12, wing: 9, wingHalf: 4.5, porches: [[1, 0]], stubTop: 15, stubHalf: 4 })
  stair(cxE + 9 + 3.5, 0, [1, 0], 6, 0, L1_FLOOR, 2.5, detail ? 6 : 2)
  for (const s of [-1, 1]) {
    pavilion(cxE, s * 24, { ...westMain, half: 5.2, eave: 7.3, ridge: 11, wing: 7, wingHalf: 3.6, porches: detail ? [[1, 0]] : [], porchLen: 2.5, stubTop: 0, stubHalf: 0 })
    stair(cxE + 7 + 2.5, s * 24, [1, 0], 4, 0, L1_FLOOR, 2.2, detail ? 6 : 2)
    pavilion(0, s * cyN, { ...westMain, half: 5.5, eave: 7.4, ridge: 11.4, wing: 7.5, wingHalf: 3.8, porches: [[0, s]], porchLen: 3, stubTop: 13.5, stubHalf: 3.6 })
    stair(0, s * (cyN + 7.5 + 3), [0, s], 5.5, 0, L1_FLOOR, 2.5, detail ? 6 : 2)
  }

  sec('L1 pavilions')
  // The outer court's underside: one downward-facing quad at the ground, never
  // seen (it faces the terrain), so the map counts the courts as covered and
  // its terrain fill clears the temple-shaped bump that Mapterhorn's surface
  // model has here (up to 17 m) instead of drawing it through the galleries.
  face(base, [[X0, -Y1, 0.02 - LIFT], [X0, Y1, 0.02 - LIFT], [X1, Y1, 0.02 - LIFT], [X1, -Y1, 0.02 - LIFT]], [0, 0, -1])

  // Terrace of Honour, the cruciform platform before the west entrance
  {
    const zt = 2.2
    box(base, -175.5, -138.5, -4, 4, 0, zt, 0.2)
    box(base, -161, -153, -10.5, 10.5, 0, zt, 0.2)
    stair(-175.5, 0, [-1, 0], 6, 0, zt, 2.2, detail ? 6 : 2)
    stair(-138.5, 0, [1, 0], 6, 0, zt, 2.2, detail ? 6 : 2)
    for (const s of [-1, 1]) stair(-157, s * 10.5, [0, s], 5, 0, zt, 2.2, detail ? 6 : 2)
    if (detail) {
      // naga balustrade: low rails on posts along the edges
      for (const [x0, x1, y0, y1] of [[-175.5, -161, 3.6, 4], [-153, -138.5, 3.6, 4], [-175.5, -161, -4, -3.6], [-153, -138.5, -4, -3.6]]) {
        box(stone, x0, x1, y0, y1, zt + 0.6, zt + 0.95, 0.08)
        for (let x = x0 + 0.5; x < x1; x += 3) box(stone, x - 0.15, x + 0.15, y0, y1, zt, zt + 0.7, 0.04)
      }
    }
  }

  sec('terrace')
  // Cruciform cloister (Preah Poan): three east-west galleries from the west
  // gopura to the second level, crossed by a north-south gallery.
  {
    const cl: GalleryOpts = { W: 5.2, w: 2.8, floor: 2.8, eave: 7.2, ridge: 9.8, colTop: 5.8, aisle: 'both', colStep: 3.5, lowCols: 0 }
    const xa = X0 + W1 - 0.3, xb = -74
    for (const y of [-23.5, 0, 23.5]) gallery([xa, y], [xb, y], detail
      ? { ...cl, aisle: y === 0 ? 'both' : y > 0 ? '+' : '-', W: y === 0 ? 7 : 4.6, w: y === 0 ? 3.4 : 2.9 }
      : { ...cl, aisle: 'none', W: y === 0 ? 6 : 4.2, w: 0 })
    gallery([-89.5, -23.5], [-89.5, 23.5], detail ? cl : { ...cl, aisle: 'none', w: 0 })
    for (const s of [-1, 1]) gallery([-89.5, s * 23.5], [-89.5, s * 29.5], { ...cl, aisle: 'none', W: 3.4, w: 3.4 })
    for (const s of [-1, 1]) {
      // the end pavilion runs from the gallery's end to the stair head, on
      // its own platform (it hung 2.8 m over the court, open underneath,
      // with its doorway 1 m out in the air)
      box(stone, -92.5, -86.5, Math.min(s * 29.5, s * 34.5), Math.max(s * 29.5, s * 34.5), 2.8, 7.4, 0.2)
      box(base, -93, -86, Math.min(s * 26, s * 34.5), Math.max(s * 26, s * 34.5), 0, 2.8, 0.2)
      // its roof's ridge runs on from the gallery's (north-south), so it
      // closes the low model's uncapped gallery vault where they meet
      wingRoof(-89.5, s * 32.5, 2.99, 3, 7.4, 10.4)
      panel(shade, [-89.5, s * (34.54), 0], [0, s], 2, 2.8, 6)
      stair(-89.5, s * 34.5, [0, s], 3.5, 0, 2.8, 2.4, detail ? 6 : 2)
    }
    // platform under it, stepping up toward the second level
    box(base, xa, xb, -26.2, 26.2, 0, 2.8, 0.2)
    // central crossing pavilion
    box(stone, -93, -86, -3.5, 3.5, 2.8, 8.4, 0.25)
    wingRoof(-89.5, 0, 3.5, 3.5, 8.4, 11.4)
  }

  sec('cloister')
  // Libraries in the outer court
  for (const s of [-1, 1]) {
    const cx = -89.8, cy = s * 67
    box(base, -105.7, -72.2, cy - 4.5, cy + 4.5, 0, 1.6, 0.2) // long platform with porches
    if (detail) box(base, cx - 4.5, cx + 4.5, cy - 9.5, cy + 9.5, 0, 1.6, 0.2)
    box(stone, -97.8, -81.8, cy - 3, cy + 3, 1.6, 6.2, 0.2)
    box(stone, cx - 3, cx + 3, cy - 8.5, cy + 8.5, 1.6, 5.4, 0.2)
    wingRoof((-97.8 - 81.8) / 2, cy, 8, 3, 6.2, 9.4)
    wingRoof(cx, cy, 3, 8.5, 5.4, 8.2)
    for (const e of [-1, 1]) {
      // the long colonnaded porches toward east and west
      const x0 = e < 0 ? -105.7 : -81.8, x1 = e < 0 ? -97.8 : -72.2
      box(shade, x0 + 0.3, x1, cy - 2, cy + 2, 1.6, 4.3, 0.05)
      if (detail) box(stone, x0, x1, cy - 2.3, cy + 2.3, 4.3, 4.9, 0.1)
      wingRoof((x0 + x1) / 2, cy, (x1 - x0) / 2, 2.3, detail ? 4.9 : 4.3, 6.6)
      if (detail) for (let x = x0 + 0.6; x < x1; x += 2.4) for (const yy of [-1.9, 1.9]) pillar(stone, x, cy + yy, 0.22, 1.6, 4.3)
      if (detail) stair(e < 0 ? -105.7 : -72.2, cy, [e, 0], 3, 0, 1.6, 1.8, 5)
    }
  }

  sec('L1 libraries')
  // ================================================================ level 2
  // The second-level terrace: x -74..54, y ±50.5, stepped base, court at 10 m.
  const A2 = -74, B2 = 54, Y2 = 50.5
  const T2: [number, number, number][] = [[0, 2.6, 1.6], [2.6, 5.4, 1.0], [5.4, 8.0, 0.45], [8.0, L2, 0]]
  for (const [z0, z1, o] of T2) box(base, A2 - o, B2 + o, -Y2 - o, Y2 + o, z0, z1, 0.3)
  const g2: GalleryOpts = { W: 7, w: 4.6, floor: L2, eave: 13.9, ridge: 16.8, colTop: 12.9, aisle: '-', windows: true, colStep: 3, lowCols: 0 }
  const x2w = A2 + 6.5, x2e = B2 - 3.5, y2n = Y2 - 3.5
  // runs travel so that '-' = inward (court side)
  gallery([x2w, y2n], [x2w, -y2n], { ...g2, W: 13, w: 9.4 }) // west wing, double depth
  gallery([x2e, -y2n], [x2e, y2n], g2)
  gallery([x2e, y2n], [x2w, y2n], g2)
  gallery([x2w, -y2n], [x2e, -y2n], g2)
  sec('L2 terrace+gallery')
  // corner towers (ruined stubs on cruciform pavilions)
  for (const [x, y] of [[x2w, y2n], [x2w, -y2n], [x2e, y2n], [x2e, -y2n]]) {
    pavilion(x, y, { half: 6, floor: L2, eave: 14.6, ridge: 18.4, wing: 7.5, wingHalf: 4.2, porches: [], porchLen: 0, stubTop: 24, stubHalf: 4.6, zBase: L2 - 0.2 })
  }
  sec('L2 corner pav')
  // axial gopuras with stairs down to the outer court
  for (const [x, y, dx, dy] of [[0, y2n, 0, 1], [0, -y2n, 0, -1], [x2e, 0, 1, 0]] as [number, number, number, number][]) {
    pavilion(x, y, { half: 4.8, floor: L2, eave: 14.4, ridge: 18, wing: 6.5, wingHalf: 3.6, porches: [[dx, dy]], porchLen: 2.5, stubTop: 0, stubHalf: 0, zBase: L2 - 0.2 })
    const fx = x + dx * (6.5 + 2.5 + 1.5), fy = y + dy * (6.5 + 2.5 + 1.5)
    const run = dx ? 6 : 6.5
    // porch landing out to the stair head
    box(base, Math.min(x, fx) - (dx ? 0 : 3.4), Math.max(x, fx) + (dx ? 0 : 3.4), Math.min(y, fy) - (dy ? 0 : 3.4), Math.max(y, fy) + (dy ? 0 : 3.4), 0, L2, 0.25)
    stair(fx, fy, [dx, dy], 5, 0, L2, run, detail ? 24 : 5, detail)
  }
  // west gopura of the second level, where the cloister arrives
  pavilion(x2w, 0, { half: 7, floor: L2, eave: 14.8, ridge: 19, wing: 7.5, wingHalf: 4.6, porches: [], porchLen: 0, stubTop: 0, stubHalf: 0, zBase: L2 - 0.2 })

  sec('L2 gopuras')
  // libraries and the raised causeway on the second level
  for (const s of [-1, 1]) {
    const cx = -47.5, cy = s * 14.5
    box(base, cx - 9, cx + 9, cy - 2.6, cy + 2.6, L2, L2 + 1.8, 0.2)
    if (detail) box(base, cx - 3, cx + 3, cy - 6.3, cy + 6.3, L2, L2 + 1.8, 0.2)
    box(stone, cx - 4.2, cx + 4.2, cy - 1.8, cy + 1.8, L2 + 1.8, L2 + 5.4, 0.2)
    box(stone, cx - 1.8, cx + 1.8, cy - 5, cy + 5, L2 + 1.8, L2 + 5, 0.2)
    wingRoof(cx, cy, 4.2, 1.8, L2 + 5.4, L2 + 7.6)
    wingRoof(cx, cy, 1.8, 5, L2 + 5, L2 + 7.1)
    if (detail) for (const e of [-1, 1]) panel(shade, [cx + e * 4.24, cy, 0], [e, 0], 1.6, L2 + 1.8, L2 + 4.2)
  }
  box(base, -61, -44, -3.6, 3.6, L2, L2 + 1.5, 0.2)
  if (detail) for (let x = -60.5; x < -44.5; x += 2.2) for (const yy of [-3.2, 3.2]) pillar(stone, x, yy, 0.2, L2 + 1.5, L2 + 2.4)

  sec('L2 libs')
  // ================================================================ level 3
  // The Bakan: a stepped platform from 10 to 23 m, 63 m square at the base,
  // with corner bastions under the corner towers and twelve stairs.
  const TB: [number, number, number][] = [[L2, 13.4, 32.2], [13.4, 16.8, 31.4], [16.8, 20.2, 30.6], [20.2, L3, 29.8]]
  for (const [z0, z1, h] of detail ? TB : [[L2, 16.8, 31.8], [16.8, L3, 30.0]] as [number, number, number][]) {
    box(base, -h, h, -h, h, z0, z1, 0.3)
    if (detail) box(base, -h - 0.25, h + 0.25, -h - 0.25, h + 0.25, z1 - 0.6, z1 - 0.2, 0.1)
  }
  sec('Bakan base')
  const C = 25 // quincunx: corner towers at (±25, ±25)
  const bast: [number, number, number][] = [[L2, 13.4, 9.6], [13.4, 16.8, 9.1], [16.8, 20.2, 8.6], [20.2, L3, 8.1]]
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    if (detail) for (const [z0, z1, h] of bast) {
      const ring = redent(sx * C, sy * C, h, 1.4, 1, 0).map(([x, y]) => [x, y] as XY)
      extrude(base, ring, z0, z1)
    }
    else {
      box(base, sx * C - 9.6, sx * C + 9.6, sy * C - 9.6, sy * C + 9.6, L2, 16.8)
      box(base, sx * C - 8.6, sx * C + 8.6, sy * C - 8.6, sy * C + 8.6, 16.8, L3)
    }
    // corner stairs: one facing north/south, one facing east/west
    stair(sx * C, sy * (C + 8.1), [0, sy], 3.6, L2, L3, 4.2, detail ? 26 : 5, detail)
    stair(sx * (C + 8.1), sy * C, [sx, 0], 3.6, L2, L3, 4.2, detail ? 26 : 5, detail)
  }
  sec('bastions+corner stairs')
  // axial stairs (the west one longer, landing on the causeway)
  stair(0, 29.8, [0, 1], 5, L2, L3, 7.5, detail ? 30 : 6, true)
  stair(0, -29.8, [0, -1], 5, L2, L3, 7.5, detail ? 30 : 6, true)
  stair(29.8, 0, [1, 0], 5, L2, L3, 7.5, detail ? 30 : 6, true)
  stair(-29.8, 0, [-1, 0], 5, L2 + 1.5, L3, 14, detail ? 30 : 6, true)

  sec('axial stairs')
  // Bakan gallery: square at ±25, windows outside, colonnade inside
  const g3: GalleryOpts = { W: 5.2, w: 3.5, floor: L3, eave: 26.8, ridge: 29.6, colTop: 26.0, aisle: '-', windows: true, colStep: 2.8, lowCols: 0 }
  gallery([C, -C], [C, C], g3)
  gallery([C, C], [-C, C], g3)
  gallery([-C, C], [-C, -C], g3)
  gallery([-C, -C], [C, -C], g3)
  sec('bakan gallery')
  // cross galleries from the central sanctuary to the four midside gopuras
  const gx: GalleryOpts = { W: 8, w: 4.2, floor: L3, eave: 27.6, ridge: 30.6, colTop: 26.4, aisle: 'both', colStep: 3.3, lowCols: 0 }
  const gxl: GalleryOpts = detail ? gx : { ...gx, aisle: 'none', w: 0, eave: 27.2 }
  gallery([8.2, 0], [C - 2.6, 0], gxl)
  gallery([-8.2, 0], [-C + 2.6, 0], gxl)
  gallery([0, 8.2], [0, C - 2.6], gxl)
  gallery([0, -8.2], [0, -C + 2.6], gxl)
  sec('cross galleries')
  // midside gopuras with porches over the axial stairs
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as XY[]) {
    pavilion(dx * C, dy * C, { half: 3.8, floor: L3, eave: 28, ridge: 32, wing: 5, wingHalf: 3.2, porches: detail ? [[dx, dy]] : [], porchLen: 1.6, stubTop: 0, stubHalf: 0, zBase: L3 - 0.2 })
  }
  sec('midside')
  // the quincunx
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) sanctuary(sx * C, sy * C, L3, 32.2, CORNER_TOP, 5.4, 4.5, 1.4)
  sec('corner towers')
  sanctuary(0, 0, L3, 39, CENTRAL_TOP, 7.6, 6.5, 2.1)

  sec('central')
  // stand it all LIFT up: the plinth's foot (built at -LIFT) goes to y = 0
  for (const p of [stone, base, roof, shade, tower]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT
  const sandstone = finish('angkor-sandstone', 0xb8ae9a)
  return [
    { part: stone, material: sandstone },
    { part: base, material: finish('angkor-weathered', 0x938f82) },
    { part: roof, material: finish('angkor-roof', 0x80786c) },
    { part: tower, material: finish('angkor-tower', 0xc2b597) },
    { part: shade, material: finish('angkor-shadow', 0x56534d) },
  ].filter(m => m.part.triangles > 0)
}

const extras = { bearing: 0, osm: 'relation/1535019' }
const low = build(false)
console.log(Object.fromEntries(low.map(m => [m.material.name, m.part.triangles])))
{
  const tris = low.reduce((n, m) => n + m.part.triangles, 0)
  const glb = writeGlb('Angkor Wat', low, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras })
  const ok = tris <= 6500 && glb.length <= 250 * 1024
  if (!ok && !process.env.DRAFT) throw new Error(`low budget exceeded: ${tris} triangles, ${glb.length} bytes`)
  const out = new URL('../models/angkor-wat.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes${ok ? '' : ' (OVER BUDGET)'}`)
}
{
  const parts = build(true)
  const tris = parts.reduce((n, m) => n + m.part.triangles, 0)
  console.log(Object.fromEntries(parts.map(m => [m.material.name, m.part.triangles])))
  if (tris > 40000 && !process.env.DRAFT) throw new Error(`detail budget exceeded: ${tris}`)
  const glb = writeGlb('Angkor Wat (detail)', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras })
  if (glb.length > 1.5 * 1024 * 1024 && !process.env.DRAFT) throw new Error(`detail file budget exceeded: ${glb.length}`)
  const out = new URL('../models/angkor-wat.detail.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
