/**
 * Fairmont Le Château Frontenac, Quebec City (Bruce Price 1892–93; wings by
 * W. S. Maxwell 1899–1924; the central tower 1924) — original procedural
 * geometry, CC0-1.0. bun generators/quebec-chateau-frontenac.ts
 *
 * Writes two levels of detail in one frame: models/quebec-chateau-frontenac.glb
 * (low, under 250 KB) and models/quebec-chateau-frontenac.detail.glb (drawn from
 * zoom 16: single windows with stone surrounds, string courses at every
 * group, arched ground-floor openings, a third tier of tower dormers,
 * pinnacles and finials).
 *
 * Map frame: x along bearing 63.9 (ENE), y along bearing 333.9 (NNW), z up,
 * metres; bearing 333.9 so the central tower's long axis (OSM way/396293672)
 * is the model's y. Anchor -71.2053994, 46.811822: the centroid of OSM
 * relation/32580. The -y face is the long front on the Governors' Garden
 * (the face seen from Lévis); +x faces Dufferin Terrace and Place d'Armes.
 *
 * Identity (from the photos below): the brick central tower with stone
 * quoins and bands, round corbelled bartizans at its four corners and a
 * steep dark copper hipped roof with tiers of stone dormers; the long wings
 * in orange Glenboig brick on a grey ashlar base with steep green copper
 * roofs full of gabled stone dormers; the tall stone-faced south-west
 * pavilion with its steep roof and chimney; the big round tower at the
 * north-east corner with its conical roof; conical turrets everywhere.
 *
 * Plan: relation/32580 (outer and its two courts) and its building:parts in
 * the turned frame: tower 20.2 x 41.3 m (x 6..26.2, y -18.1..23.2), north
 * wing way/397610024, tower annexe way/396948398, south-west section
 * way/396948396, the angled east wing way/397610021, the round tower
 * way/396293665 (r 8.2), the hexagonal tower way/396940763, the round turret
 * way/1365627870, way/396294279. Wings OSM leaves unsplit (the west wing, the
 * Riverview range, the north-east range) are drawn as convex blocks over the
 * outline. The courts are open, as OSM maps them.
 *
 * Heights. No lidar in Canada. Published: 79.9 m tall, 18 floors (Wikipedia,
 * Château Frontenac). Everything else is scaled from Hayden Soloviev's
 * telephoto view from Lévis (Quebec City skyline 10, cropped at 2400 px) with
 * the tower as the ruler, cross-checked against Bernard Gagnon's view from
 * the same side; heights are over the lowest ground (Dufferin Terrace):
 *   tower: walls 56.5, ridge 77, finials 83 (published 79.9 over its own
 *   ground, 3.6 m above the terrace); bartizan cones 70 (bold, 2.8 m radius);
 *   grey ashlar on the tower's lower third (to the first band, 20 m), brick
 *   above;
 *   south-west stone pavilion: eave 39, roof 56, chimney 57;
 *   west and Governors' Garden ranges: eave 30.6–31, roofs 39–40.5;
 *   stone pavilion east of them: eave 36, roof 47;
 *   ranges in front of the tower (Riverview wing): eave 22, roof 30;
 *   round turret on the terrace corner: eave 26, cone 41.5;
 *   east and north ranges: eave 21–24, roofs 28–31 (estimated from the
 *   north-east views, Emilemv aerial and Fabian Roudra Baroi);
 *   round tower: eave 21, cone 40.5 (Wilfredor, from Sous-le-Fort).
 * Twelve more corbelled turrets with steep green cones at wing corners and
 * along the fronts (positions estimated from the skyline photos).
 * Colours after review: brick a darker brown-red, the tower roof a very dark
 * grey-green weathered copper.
 * Estimated: window rhythm (bays of 3.3–4.6 m, two storeys per panel),
 * dormer counts, chimney positions, the arched passage under the south-west
 * pavilion and the north court gate.
 *
 * Ground: Mapterhorn (tools/terrain.ts grid, bearing 333.9) rises 11 m across
 * the footprint, from the terrace (east) to rue Mont-Carmel (south-west).
 * Walls run down to y = 0 everywhere and the stone base storey and windows
 * start at the ground of each face; elevation 0. tools/terrain.ts check: ok,
 * ok.
 *
 * Night: the brick and stone are floodlit (the tower most), windows glow.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Quebec City skyline 10.jpg, Hayden Soloviev, CC BY 4.0 (from Lévis, ESE)
 *    https://commons.wikimedia.org/wiki/File:Quebec_City_skyline_10.jpg
 *  - Château Frontenac01.jpg, Bernard Gagnon, CC BY-SA 3.0 (ESE)
 *    https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Frontenac01.jpg
 *  - Château Frontenac vu en avion.JPG, Emilemv, CC BY-SA 3.0 (aerial, SE)
 *    https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Frontenac_vu_en_avion.JPG
 *  - Château Frontenac et Citadelle de Québec.JPG, Emilemv, CC BY-SA 3.0
 *    (aerial, NE) https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Frontenac_et_Citadelle_de_Qu%C3%A9bec.JPG
 *  - Château Frontenac, Québec, South view from Terasse Dufferin 20170414 1.jpg,
 *    DXR, CC BY-SA 4.0 (SSW) https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Frontenac,_Qu%C3%A9bec,_South_view_from_Terasse_Dufferin_20170414_1.jpg
 *  - Château Frontenac, Quebec city, Canada.jpg, Wilfredor, CC0 (NE, below)
 *    https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Frontenac,_Quebec_city,_Canada.jpg
 *  - Fairmont Le Château Frontenac, Quebec 5.jpg, Fabian Roudra Baroi,
 *    CC BY-SA 4.0 (NE) https://commons.wikimedia.org/wiki/File:Fairmont_Le_Ch%C3%A2teau_Frontenac,_Quebec_5.jpg
 *  - Chateau Frontenac from a street in Old Quebec.jpg, Wilfredor, CC0 (SSW)
 *    https://commons.wikimedia.org/wiki/File:Chateau_Frontenac_from_a_street_in_Old_Quebec.jpg
 *  - Chateau Frontenac seen from the ramparts of Quebec City.jpg, Wilfredor,
 *    CC0 https://commons.wikimedia.org/wiki/File:Chateau_Frontenac_seen_from_the_ramparts_of_Quebec_City.jpg
 *  - Château Frontenac, National Historic Site of Canada, close-up on sunrise
 *    04.jpg, Marc-Lautenbacher, CC BY-SA 4.0
 *  - Quebec city observatory view.JPG, chensiyuan, CC BY-SA 4.0 (W, high)
 *    https://commons.wikimedia.org/wiki/File:Quebec_city_observatory_view.JPG
 * Facts: Wikipedia "Château Frontenac". OSM © OpenStreetMap contributors
 * (ODbL). Terrain: Mapterhorn. No look-only sources. No commercial imagery.
 *
 * Doubts: the courtyard faces and the north and west fronts are seen only
 * obliquely or from the air, so their heights and rhythm are estimated; the
 * west wing is 35 m deep in OSM and drawn as one block with a flat-topped
 * hipped roof (its real roofs over two ranges are not seen in any photo);
 * the map's terrain puts the Governors' Garden front 5–9 m above the
 * terrace, which the photos only partly confirm; the low glazed terrace
 * pavilion and the 1993 pool wing are not modelled.
 *
 * Joins and flicker pass: the kit's stone base storey stands 0.15 m proud
 * (solid in the detail model), string courses 0.16 m (solid 0.3 m in detail),
 * surrounds are flat frames round the panes, not panels behind them; the
 * tower's ashlar-storey windows sit on the ashlar (they were hidden behind
 * it) and the bartizans' windows on their shafts; three chimneys start at the
 * roof tops they stand on; doors sit 0.05 m off the base, with the base
 * arches behind them left out; the round tower's base band is 0.2 m proud.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cbox, grow, hip, qf, rect, tf, type Rect } from './dc-white-house'
import { ngon, ngonPrism, spire, offsetPoly, ccw, capPoly } from './dc-national-cathedral'

// ===========================================================================
// Kit shared by the Quebec City models (exported; the Château's own build is
// behind import.meta.main). Polygon-based: every wing is a convex ring,
// counter-clockwise from above, in the model frame (x east, y north, z up).

export type XY = [number, number]
export type Lod = { detail: boolean; pitch: number; group: number; dormer: number }
export const LOW: Lod = { detail: false, pitch: 5.2, group: 2, dormer: 8.5 }
export const HIGH: Lod = { detail: true, pitch: 3.3, group: 2, dormer: 4.6 }

/** A wall plane: origin, along-unit, outward normal, length. */
export type Face = { o: XY; u: XY; n: XY; len: number }
export function edgeFace(a: XY, b: XY): Face {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  return { o: a, u, n: [u[1], -u[0]], len: L }
}
export function rectFace(r: Rect, side: 'n' | 's' | 'e' | 'w'): Face {
  if (side === 's') return edgeFace([r.x0, r.y0], [r.x1, r.y0])
  if (side === 'e') return edgeFace([r.x1, r.y0], [r.x1, r.y1])
  if (side === 'n') return edgeFace([r.x1, r.y1], [r.x0, r.y1])
  return edgeFace([r.x0, r.y1], [r.x0, r.y0])
}
export const fp = (f: Face, s: number, z: number, d = 0): V3 => [f.o[0] + f.u[0] * s + f.n[0] * d, f.o[1] + f.u[1] * s + f.n[1] * d, z]
export const N3 = (f: Face): V3 => [f.n[0], f.n[1], 0]
export function fpanel(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d = 0.05) {
  qf(p, fp(f, s0, z0, d), fp(f, s1, z0, d), fp(f, s1, z1, d), fp(f, s0, z1, d), N3(f))
}
/** A flat outline (fan from its first point) on a face, points as (along, z). */
export function ffan(p: Part, f: Face, pts: XY[], d = 0.05) {
  for (let i = 1; i < pts.length - 1; i++) tf(p, fp(f, ...pts[0], d), fp(f, ...pts[i], d), fp(f, ...pts[i + 1], d), N3(f))
}
/** A round-headed (semicircular) opening, z0..z1 overall. */
export function farch(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d = 0.05, seg = 6) {
  const r = (s1 - s0) / 2, spring = Math.max(z0, z1 - r), c = (s0 + s1) / 2
  const pts: XY[] = [[s0, z0], [s1, z0]]
  for (let k = 0; k <= seg; k++) { const t = (Math.PI * k) / seg; pts.push([c + r * Math.cos(t), spring + r * Math.sin(t)]) }
  ffan(p, f, pts, d)
}
/** A block standing proud of a face by d (pier, band, chimney breast). */
export function fblock(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d: number, top = true, bottom = false) {
  const n = N3(f), lo: V3 = [-f.u[0], -f.u[1], 0], hi: V3 = [f.u[0], f.u[1], 0]
  qf(p, fp(f, s0, z0, d), fp(f, s1, z0, d), fp(f, s1, z1, d), fp(f, s0, z1, d), n)
  qf(p, fp(f, s0, z0, 0), fp(f, s0, z0, d), fp(f, s0, z1, d), fp(f, s0, z1, 0), lo)
  qf(p, fp(f, s1, z0, 0), fp(f, s1, z0, d), fp(f, s1, z1, d), fp(f, s1, z1, 0), hi)
  if (top) qf(p, fp(f, s0, z1, 0), fp(f, s1, z1, 0), fp(f, s1, z1, d), fp(f, s0, z1, d), [0, 0, 1])
  if (bottom) qf(p, fp(f, s0, z0, 0), fp(f, s1, z0, 0), fp(f, s1, z0, d), fp(f, s0, z0, d), [0, 0, -1])
}
/** Edges of a ring as faces. */
export function faces(ring: XY[]): Face[] {
  const r = ccw(ring) as XY[]
  return r.map((a, i) => edgeFace(a, r[(i + 1) % r.length]))
}
/** Walls of a convex ring from z0 to z1 (open top and bottom). */
export function walls(p: Part, ring: XY[], z0: number, z1: number) {
  const r = ccw(ring) as XY[]
  p.loft([r.map(([x, y]) => [x, y, z0] as V3), r.map(([x, y]) => [x, y, z1] as V3)])
}
/** A projecting band round a ring: outer wall d out, with top and bottom ledges. */
export function band(p: Part, ring: XY[], d: number, z0: number, z1: number, top = true) {
  const r = ccw(ring) as XY[], o = offsetPoly(r, d) as XY[]
  walls(p, o, z0, z1)
  const n = r.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    qf(p, [r[i][0], r[i][1], z0], [o[i][0], o[i][1], z0], [o[j][0], o[j][1], z0], [r[j][0], r[j][1], z0], [0, 0, -1])
    if (top) qf(p, [r[i][0], r[i][1], z1], [o[i][0], o[i][1], z1], [o[j][0], o[j][1], z1], [r[j][0], r[j][1], z1], [0, 0, 1])
  }
}
/** A hipped roof over a convex ring rising to a flat top inset by `inset`. */
export function polyHip(p: Part, ring: XY[], z0: number, z1: number, inset: number, top: Part | false = p) {
  const r = ccw(ring) as XY[], t = offsetPoly(r, -inset) as XY[]
  p.loft([r.map(([x, y]) => [x, y, z0] as V3), t.map(([x, y]) => [x, y, z1] as V3)])
  if (top) capPoly(top, t, z1, true)
}

/** The terrain under a site, sampled as a grid, metres above the model's y = 0. */
export type Ground = (x: number, y: number) => number
export function gridGround(rows: number[][], half: number, step: number, base: number): Ground {
  // rows[k] is z = -half + k*step (z south +, so y = -z), columns x = -half + c*step.
  const n = rows.length
  return (x, y) => {
    const fx = Math.min(n - 1.001, Math.max(0, (x + half) / step)), fz = Math.min(n - 1.001, Math.max(0, (-y + half) / step))
    const c = Math.floor(fx), k = Math.floor(fz), tx = fx - c, tz = fz - k
    const v = rows[k][c] * (1 - tx) * (1 - tz) + rows[k][c + 1] * tx * (1 - tz) + rows[k + 1][c] * (1 - tx) * tz + rows[k + 1][c + 1] * tx * tz
    return Math.max(0, v - base)
  }
}

export type Mats = { wall: Part; stone: Part; roof: Part; dark: Part; win: Part; lit: Part }
export const newMats = (): Mats => ({ wall: new Part(), stone: new Part(), roof: new Part(), dark: new Part(), win: new Part(), lit: new Part() })

/**
 * Window panels across a face: bays of `pitch`, storeys grouped `group` at
 * a time into one panel, wall showing between as piers and spandrels.
 */
export function windows(M: Mats, f: Face, z0: number, z1: number, L: Lod, o: { w?: number; storey?: number; margin?: number; pitch?: number; group?: number; pair?: boolean; frame?: boolean; d?: number } = {}) {
  // `d`: the wall's own face out from f (a cladding), the panes 0.05 m off it
  const dw = o.d ?? 0
  const storey = o.storey ?? 3.6, w = o.w ?? (L.detail ? 1.3 : 2.6), m = o.margin ?? 1.6
  const pitch = o.pitch ?? L.pitch, group = o.group ?? L.group
  const span = f.len - 2 * m
  if (span < w || z1 - z0 < storey * 0.8) return
  const nb = Math.max(1, Math.floor(span / pitch))
  const ns = Math.max(1, Math.round((z1 - z0) / storey))
  const st = (z1 - z0) / ns
  for (let b = 0; b < nb; b++) {
    const c = m + (span * (b + 0.5)) / nb
    for (let s = 0; s < ns; s += group) {
      const top = Math.min(ns, s + group)
      // spandrels: a clear band of wall between groups (wider in the low model)
      const sp = L.detail ? 0.65 : 0.95
      const za = z0 + s * st + sp, zb = z0 + top * st - sp
      if (o.pair && L.detail) {
        fpanel(M.win, f, c - w / 2, c - 0.1, za, zb, dw + 0.05)
        fpanel(M.win, f, c + 0.1, c + w / 2, za, zb, dw + 0.05)
      } else fpanel(M.win, f, c - w / 2, c + w / 2, za, zb, dw + 0.05)
      // pale stone surrounds in the detail model: a flat frame round the
      // pane, 0.12 m out, clear of wall and pane (it was a filled panel
      // 0.025 m out behind the pane, within centimetres of both, flickering;
      // a solid frame would put the model over 40,000 triangles)
      if (L.detail && o.frame !== false) {
        const a = c - w / 2, b = c + w / 2, e = 0.3, d = dw + 0.12
        fpanel(M.stone, f, a - e, a, za - e, zb + e, d)
        fpanel(M.stone, f, b, b + e, za - e, zb + e, d)
        fpanel(M.stone, f, a, b, zb, zb + e, d)
        fpanel(M.stone, f, a, b, za - e, za, d)
      }
    }
  }
}

/**
 * A gabled stone wall-dormer in a roof slope rising from z0 at the wall plane
 * with gradient g: a stone face with a window and a pointed gable, copper
 * cheeks-free roof planes back into the slope.
 */
export function dormer(M: Mats, f: Face, s: number, w: number, z0: number, g: number, h: number, roof: Part, d = 0.2, cheeks = true) {
  const zb = z0, zt = zb + h, zr = zt + w * 0.75
  const dt = d + (zt - z0) / g, dr = d + (zr - z0) / g
  const nO = N3(f)
  qf(M.stone, fp(f, s - w / 2, zb, -d), fp(f, s + w / 2, zb, -d), fp(f, s + w / 2, zt, -d), fp(f, s - w / 2, zt, -d), nO)
  tf(M.stone, fp(f, s - w / 2, zt, -d), fp(f, s + w / 2, zt, -d), fp(f, s, zr, -d), nO)
  fpanel(M.win, f, s - w * 0.3, s + w * 0.3, zb + 0.35, zt - 0.15, -d + 0.05)
  for (const e of [-1, 1]) {
    const up: V3 = [f.u[0] * e + f.n[0] * 0.3, f.u[1] * e + f.n[1] * 0.3, 0.9]
    qf(roof, fp(f, s + (e * w) / 2, zt, -d), fp(f, s, zr, -d), fp(f, s, zr, -dr), fp(f, s + (e * w) / 2, zt, -dt), up)
    // cheek: the side wall from the slope up to the dormer's eave
    const side: V3 = [f.u[0] * e, f.u[1] * e, 0]
    if (cheeks) tf(roof, fp(f, s + (e * w) / 2, zb, -d), fp(f, s + (e * w) / 2, zt, -d), fp(f, s + (e * w) / 2, zt, -dt), side)
  }
}

/** A round turret: an n-gon shaft, a stone corbel under it, a cornice and a cone. */
export function turretK(M: Mats, cx: number, cy: number, r: number, z0: number, z1: number, tip: number, n = 10, o: { corbel?: boolean; roof?: Part; wall?: Part; finial?: boolean; lean?: boolean } = {}) {
  const wall = o.wall ?? M.wall, roof = o.roof ?? M.roof
  ngonPrism(wall, cx, cy, r, n, z0, z1, { top: false })
  if (o.corbel) spire(M.stone, ngon(cx, cy, r + 0.05, n, z0).reverse(), [cx, cy, z0 - r * 1.1])
  ngonPrism(M.stone, cx, cy, r + 0.18, n, z1 - 0.7, z1, { top: false, bottom: !o.lean })
  const base = ngon(cx, cy, r + 0.3, n, z1)
  if (!o.lean) M.stone.loft([ngon(cx, cy, r + 0.18, n, z1), base])
  spire(roof, o.lean ? ngon(cx, cy, r + 0.18, n, z1) : base, [cx, cy, tip])
  if (o.finial) ngonPrism(M.stone, cx, cy, 0.12, 4, tip - 0.3, tip + 1.6, { top: true })
}

/** Windows round an n-gon shaft (one panel per face, grouped storeys). */
export function turretWindows(M: Mats, cx: number, cy: number, r: number, n: number, z0: number, z1: number, L: Lod, every = 1, w = 0.55) {
  const pts = ngon(cx, cy, r, n, 0)
  for (let k = 0; k < n; k += every) {
    const a = pts[k], b = pts[(k + 1) % n]
    const f = edgeFace([a[0], a[1]], [b[0], b[1]])
    windows(M, f, z0, z1, L, { w: f.len * w, margin: f.len * (1 - w) / 2 - 0.01, pitch: f.len, storey: 3.6 })
  }
}

export type WingOpt = {
  eave: number; top: number; inset: number
  /** Window faces: edge indices of the ccw ring; default all. */
  win?: number[]
  /** Dormers per edge index; default from L.dormer spacing on window faces. */
  dormers?: boolean
  roof?: Part
  base?: number
  pair?: boolean
  /** Leave the roof to the caller (a steep pavilion roof). */
  roofless?: boolean
  /** Wall material (a stone-faced pavilion). */
  wall?: Part
  /** Faces looking into a court (by outward point): plainer in the low model. */
  court?: (x: number, y: number) => boolean
  /** Base-storey arches to leave out where a door is drawn (by world point). */
  door?: (x: number, y: number) => boolean
}
/** A brick wing over a convex ring: stone base storey, cornice, hipped copper roof with dormers, window panels. */
export function wing(M: Mats, ring0: XY[], o: WingOpt, L: Lod, G: Ground) {
  const ring = ccw(ring0) as XY[]
  const roof = o.roof ?? M.roof
  walls(o.wall ?? M.wall, ring, 0, o.eave)
  band(M.stone, ring, 0.32, o.eave - 0.9, o.eave, false)
  const R = offsetPoly(ring, 0.32) as XY[]
  if (!o.roofless) polyHip(roof, R, o.eave, o.top, o.inset)
  const fs = faces(ring), FR = faces(R)
  const g = (o.top - o.eave) / o.inset
  fs.forEach((f, i) => {
    if (f.len < 2.5) return
    const mx = f.o[0] + f.u[0] * f.len / 2 + f.n[0] * 2.5, my = f.o[1] + f.u[1] * f.len / 2 + f.n[1] * 2.5
    const gz = G(mx, my)
    const baseTop = gz + (o.base ?? 4.2)
    // stone base storey on the wall, 0.15 m proud (at 0.1 it lay within the
    // 0.1 m that flickers against the brick; a solid ledge in the detail model)
    if (L.detail) fblock(M.stone, f, 0, f.len, 0, baseTop, 0.15)
    else fpanel(M.stone, f, 0, f.len, 0, baseTop, 0.15)
    if (o.win && !o.win.includes(i)) return
    const inner = !L.detail && !!o.court?.(mx, my)
    if (!inner) windows(M, f, baseTop + 0.3, o.eave - 0.9, L, { pair: o.pair })
    // stone string courses: one at mid-height, more in the detail model
    const span = o.eave - 0.9 - baseTop
    const nb = L.detail ? Math.max(1, Math.round(span / 7.2)) : 1
    for (let k = 1; k <= nb; k++) {
      const z = baseTop + (span * k) / (nb + 1)
      // (clear of the panes behind: 0.16 m out, a solid course 0.3 m out in
      // the detail model, clear of the 0.15 m surrounds; it was 0.08)
      if ((k * 2 === nb + 1 && !inner) || L.detail) {
        if (L.detail) fblock(M.stone, f, 0, f.len, z - 0.3, z + 0.3, 0.3, true, true)
        else fpanel(M.stone, f, 0, f.len, z - 0.3, z + 0.3, 0.16)
      }
    }
    if (L.detail) {
      const nb = Math.max(1, Math.floor((f.len - 3.2) / L.pitch))
      for (let b = 0; b < nb; b++) {
        const c = 1.6 + ((f.len - 3.2) * (b + 0.5)) / nb
        const at = fp(f, c, 0, 1)
        if (o.door?.(at[0], at[1])) continue
        farch(M.win, f, c - 0.7, c + 0.7, gz + 1.0, baseTop - 0.5, 0.2, 4)
      }
    }
    if (o.dormers !== false && !o.roofless && !inner && f.len > 5) {
      const F = FR[i]
      const nd = Math.max(1, Math.floor((F.len - 3) / L.dormer))
      for (let k = 0; k < nd; k++) {
        const s = 1.5 + ((F.len - 3) * (k + 0.5)) / nd
        dormer(M, F, s, L.detail ? 2.0 : 2.6, o.eave, g, L.detail ? 2.8 : 3.0, roof, 0.2, L.detail)
      }
    }
  })
}

export const rectRing = (r: Rect): XY[] => [[r.x0, r.y0], [r.x1, r.y0], [r.x1, r.y1], [r.x0, r.y1]]

/** A chimney stack with a stone cap. */
export function chimney(M: Mats, x: number, y: number, z0: number, z1: number, w = 1.4, dp = 0.9) {
  cbox(M.wall, rect(x - w / 2, x + w / 2, y - dp / 2, y + dp / 2), z0, z1 - 0.5, { top: false })
  cbox(M.stone, rect(x - w / 2 - 0.15, x + w / 2 + 0.15, y - dp / 2 - 0.15, y + dp / 2 + 0.15), z1 - 0.5, z1, { bottom: true })
}

export async function writeModel(file: string, name: string, parts: Array<{ part: Part; material: MaterialSpec }>, extras: Record<string, unknown>, maxTris: number, maxBytes: number) {
  const used = parts.filter(({ part }) => part.triangles)
  const triangles = used.reduce((s, { part }) => s + part.triangles, 0)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb(name, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras })
  if (glb.length > maxBytes) throw new Error(`${file}: file budget exceeded: ${glb.length} (${triangles} tris)`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
}

// ===========================================================================
// The Château Frontenac.

const ID = 'quebec-chateau-frontenac'

/** Mapterhorn, tools/terrain.ts grid at the anchor, half 90, step 10, bearing 333.9 (rows z = -90..90, south +). */
const TERRAIN = [
  [41.5, 40.4, 40.0, 40.2, 40.2, 40.1, 40.0, 40.0, 39.9, 39.3, 38.6, 38.5, 38.8, 38.1, 37.8, 37.9, 38.6, 38.4, 37.4],
  [41.8, 40.8, 40.3, 40.2, 40.2, 40.1, 40.9, 41.0, 40.7, 40.2, 39.2, 39.1, 39.3, 38.8, 38.9, 39.2, 39.9, 40.0, 40.0],
  [42.0, 41.4, 41.3, 41.1, 40.4, 40.2, 42.2, 42.1, 41.7, 41.5, 40.8, 40.4, 39.9, 39.8, 40.1, 40.4, 40.8, 41.0, 41.2],
  [42.5, 42.4, 42.5, 42.4, 43.7, 43.3, 42.9, 42.9, 42.6, 42.3, 41.8, 41.2, 40.8, 40.9, 40.9, 40.9, 41.1, 41.2, 41.4],
  [44.8, 44.6, 44.4, 44.3, 44.0, 43.7, 43.3, 43.0, 42.6, 42.3, 42.0, 41.8, 41.6, 41.5, 41.4, 41.3, 41.3, 41.3, 41.6],
  [45.4, 45.3, 44.9, 45.0, 45.0, 44.3, 43.8, 43.7, 43.1, 42.6, 42.6, 42.5, 42.3, 42.1, 41.8, 41.7, 41.6, 41.5, 41.5],
  [46.3, 46.0, 45.5, 45.4, 45.4, 45.1, 44.5, 44.2, 43.7, 43.2, 43.4, 43.3, 43.0, 42.4, 41.9, 41.8, 41.7, 41.6, 41.3],
  [47.9, 47.0, 45.9, 45.8, 45.7, 45.5, 45.1, 44.6, 44.3, 43.9, 44.3, 44.0, 43.5, 42.7, 42.0, 41.8, 41.7, 41.5, 41.3],
  [48.6, 48.4, 47.4, 46.8, 46.3, 45.9, 45.7, 45.0, 44.7, 44.6, 44.9, 44.4, 43.8, 43.1, 42.0, 41.7, 41.6, 41.4, 41.3],
  [49.7, 49.4, 48.9, 48.1, 47.4, 46.9, 46.4, 45.4, 44.9, 44.8, 45.0, 44.5, 43.8, 43.1, 42.1, 41.8, 41.5, 41.3, 41.3],
  [51.1, 51.0, 50.3, 49.5, 48.6, 47.8, 47.3, 46.6, 45.4, 45.1, 44.9, 44.3, 43.7, 43.2, 42.2, 41.9, 41.6, 41.3, 39.4],
  [51.8, 51.5, 51.0, 50.1, 49.2, 48.3, 47.9, 47.0, 46.0, 45.9, 45.4, 44.1, 43.5, 43.0, 42.3, 41.9, 41.3, 41.3, 33.9],
  [52.6, 52.0, 51.5, 50.8, 49.9, 49.3, 48.5, 47.7, 46.8, 46.6, 45.8, 44.1, 43.3, 42.7, 42.0, 41.5, 41.3, 40.0, 30.8],
  [52.9, 52.2, 51.5, 50.9, 50.2, 49.5, 48.8, 48.0, 47.2, 46.8, 45.9, 43.8, 43.1, 42.7, 41.7, 41.3, 41.3, 36.9, 27.3],
  [52.4, 51.8, 51.1, 50.4, 49.7, 49.1, 48.5, 48.0, 47.5, 46.7, 45.4, 43.7, 43.5, 43.0, 41.5, 41.3, 41.3, 31.1, 23.4],
  [52.4, 51.8, 51.1, 50.3, 49.6, 49.0, 48.4, 48.0, 47.4, 46.5, 44.7, 43.6, 43.3, 42.1, 41.3, 41.3, 39.8, 26.4, 17.3],
  [52.3, 51.7, 51.1, 50.3, 49.5, 48.9, 48.3, 47.8, 47.3, 46.5, 44.3, 43.5, 43.1, 41.6, 41.3, 41.3, 34.0, 22.1, 11.6],
  [52.3, 51.6, 50.9, 50.2, 49.5, 48.8, 48.1, 47.7, 47.2, 46.4, 43.8, 43.4, 43.1, 41.4, 41.3, 41.3, 28.3, 18.5, 6.6],
  [52.5, 51.7, 51.0, 50.3, 49.6, 48.9, 48.2, 47.8, 47.0, 46.2, 43.5, 43.3, 42.1, 41.3, 41.3, 38.6, 24.4, 14.5, 0.0],
]

/** The two courts (OSM inner rings of relation/32580), in the model frame. */
const COURTS: XY[][] = [
  [[28.7, 28.9], [29.3, 8.6], [29.4, -19.8], [40.9, -19.8], [51.0, 0.6], [50.4, 8.5], [54.4, 8.4], [47.4, 23.9], [42.8, 28.1]],
  [[-29.3, 11.2], [-41.9, 11.2], [-41.6, -17.8], [5.4, -19.7], [4.7, 25.2], [-29.6, 24.1]],
]
export function inside(p: XY, ring: XY[]) {
  let c = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j]
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) c = !c
  }
  return c
}
const inCourt = (x: number, y: number) => COURTS.some((r) => inside([x, y], r))

function build(L: Lod): Mats {
  const M = newMats()
  const G = gridGround(TERRAIN, 90, 10, 41.3)
  // the doors drawn below: the base-storey arches are left out behind them
  const doors: Array<[number, number, number]> = [[-34.7, -34.5, 5.0], [38, 44, 2.2], [-52.5, -35.2, 2.0]]
  const door = (x: number, y: number) => doors.some(([dx, dy, r]) => Math.hypot(x - dx, y - dy) < r + 1.0)
  const W = (ring: XY[], o: WingOpt) => wing(M, ring, { court: inCourt, door, ...o }, L, G)
  const turret = (M: Mats, cx: number, cy: number, r: number, z0: number, z1: number, tip: number, n = 10, o: Parameters<typeof turretK>[8] = {}) => turretK(M, cx, cy, r, z0, z1, tip, n, { lean: !L.detail, ...o, corbel: L.detail && o.corbel })
  const R = (x0: number, x1: number, y0: number, y1: number) => rectRing(rect(x0, x1, y0, y1))

  // ---- West (Mont-Carmel side) wings, on the high ground.
  W(R(-76.8, -59, -34.5, 19.3), { eave: 31, top: 40, inset: 6.5 })
  W(R(-59, -41.8, -17.8, 19.3), { eave: 31, top: 39, inset: 6 })
  W(R(-42.4, -29.4, 11.2, 24.5), { eave: 29, top: 35, inset: 5, dormers: false })
  // ---- South (terrace) ranges, west to east.
  W(R(-44, -25.4, -34.5, -17.8), { eave: 30.6, top: 40.5, inset: 6 })
  W(R(-15, 6, -34.3, -19.5), { eave: 22, top: 30, inset: 5 })
  W(R(6, 42, -34.3, -19.8), { eave: 22, top: 30, inset: 5.5 })
  // ---- East wings, angled toward the big round tower, and the north ranges.
  W([[40.9, -19.8], [44, -31.2], [56.1, -32.4], [59.6, -31.3], [72.6, -5.7], [68.5, -1.6], [51, 0.6]], { eave: 21, top: 28, inset: 6 })
  W([[54.4, 8.4], [64, 4], [70.7, 14.8], [60.8, 35.1], [55, 32.5], [47.4, 23.9]], { eave: 22, top: 29, inset: 5.5 })
  W(R(50.4, 57.3, 2, 8.4), { eave: 22, top: 26, inset: 3, dormers: false })
  W(R(26, 50, 28.5, 44), { eave: 22, top: 29, inset: 5.5 })
  W(R(5.9, 26.1, 23.2, 44.5), { eave: 24, top: 31, inset: 5.5 })
  W(R(-38.4, 5.9, 24.5, 43.8), { eave: 23, top: 30, inset: 6 })
  // links either side of the tower, between the two courts
  W(R(4.7, 6.1, -19.7, 23.2), { eave: 24, top: 25, inset: 0.6, dormers: false, win: [] })
  W(R(26.1, 29.3, -19.8, 28.9), { eave: 24, top: 26, inset: 1.5, dormers: false, win: [] })

  // ---- Tall south-west pavilion: steep pyramidal roof, tall chimney.
  {
    // stone-faced, with a machicolated parapet band, an arched passage through it
    const r = rect(-62, -44, -35.2, -20)
    W(rectRing(r), { eave: 39, top: 40, inset: 1, roofless: true, wall: M.stone })
    band(M.stone, rectRing(r), 0.5, 36.4, 38.2)
    if (L.detail) for (let x = r.x0 + 0.9; x < r.x1 - 0.5; x += 1.8) cbox(M.stone, rect(x - 0.35, x + 0.35, r.y0 - 0.8, r.y0 - 0.2), 38.2, 39.2, { top: true })
    hip(M.roof, grow(r, 0.32), 39, 56, 8.9, M.roof, 7.0)
    const g = 17 / 7.0
    const F = rectFace(grow(r, 0.32), 's')
    for (const s of L.detail ? [4.5, 9.3, 14.1] : [9.3]) dormer(M, F, s, 2.2, 39, g, 3.2, M.roof)
    chimney(M, -47.5, -24, 36, 57, 2.2, 1.6)
    // (0.2 m out: at 0.12 it was behind the 0.15 m stone base)
    farch(M.lit, rectFace(r, 's'), 7.4, 11.6, G(-53, -38), G(-53, -38) + 5.2, 0.2, 6)
  }
  // ---- South pavilion (stone-faced, steep roof) and its turret.
  {
    const r = rect(-25.4, -15, -35.2, -22)
    W(rectRing(r), { eave: 36, top: 37, inset: 1, roofless: true })
    hip(M.roof, grow(r, 0.32), 36, 47, 5.5, M.roof, 4.2)
    const F = rectFace(grow(r, 0.32), 's')
    dormer(M, F, F.len / 2, 2.4, 36, 11 / 4.2, 3.2, M.roof)
    turret(M, -15, -35.2, 2.2, 20, 31, 39, 10, { corbel: true, finial: L.detail })
  }
  // ---- Projecting gabled pavilion on the Riverview range.
  {
    const r = rect(6, 19.9, -35.9, -30)
    W(rectRing(r), { eave: 24, top: 25, inset: 1, roofless: true })
    hip(M.roof, grow(r, 0.32), 24, 32, 7.25, M.roof, 2.8)
  }
  // ---- Turrets round the outline.
  turret(M, -77.9, -33.9, 2.4, 0, 31.8, 42, 10, { finial: L.detail })
  turret(M, -76.8, 19, 2.0, 18, 31.6, 39, 8, { corbel: true, finial: L.detail })
  turret(M, 40, -32.3, 4.6, 0, 26, 41.5, 12, { finial: L.detail })
  turretWindows(M, 40, -32.3, 4.6, 12, 4.6, 25, L, 2)
  turret(M, 6.3, 45.5, 1.6, 14, 24.6, 30.5, 8, { corbel: true })
  turret(M, 25.6, 45.2, 1.6, 14, 24.6, 30.5, 8, { corbel: true })
  turret(M, -38.4, 43.8, 1.8, 13, 23.6, 30, 8, { corbel: true })
  turret(M, 59.6, -31.3, 2.2, 10, 21.6, 29, 8, { corbel: true })
  // more corbelled turrets with steep green cones at the wing corners and
  // along the long fronts (the busy skyline in every photo)
  const extra: Array<[number, number, number, number, number]> = [
    [-44, -34.8, 1.7, 30.6, 39], [-25.4, -35.2, 1.6, 30.6, 38.5], [6, -34.6, 1.8, 22, 31], [20, -36.2, 1.7, 22, 30.5],
    [-59, -34.8, 1.7, 31, 40], [-76.8, -8, 1.7, 31, 39.5], [-76.8, 6, 1.7, 31, 39.5], [42, -20.5, 1.6, 22, 30],
    [50, 44, 1.6, 22, 30], [26, 44.6, 1.5, 22, 29.5], [-15, 44.2, 1.6, 23, 30.5], [72.4, -6, 1.8, 21, 30],
  ]
  for (const [x, y, r, z1, tip] of extra) turret(M, x, y, r, z1 - 9, z1 + 0.6, tip, L.detail ? 8 : 6, { corbel: true, finial: L.detail })
  // ---- The big round tower at the north-east corner (OSM way/396293665).
  {
    const cx = 70.5, cy = 6.3, rr = 8.2, n = 16
    ngonPrism(M.wall, cx, cy, rr, n, 0, 21, { top: false })
    // (the stone base 0.2 m proud: at 0.1 it flickered against the brick)
    ngonPrism(M.stone, cx, cy, rr + 0.2, n, 0, 4.4, { top: false })
    ngonPrism(M.stone, cx, cy, rr + 0.3, n, 20.2, 21.2, { top: false, bottom: true })
    turretWindows(M, cx, cy, rr, n, 4.8, 20, L, L.detail ? 1 : 2, 0.5)
    const base = ngon(cx, cy, rr + 0.45, n, 21.2)
    M.stone.loft([ngon(cx, cy, rr + 0.3, n, 21.2), base])
    spire(M.roof, base, [cx, cy, 40.5])
    // dormers in the cone
    const pts = ngon(cx, cy, rr + 0.45, n, 0)
    const g = (40.5 - 21.2) / (rr + 0.45)
    for (let k = 0; k < n; k += L.detail ? 2 : 4) {
      const a = pts[k], b = pts[(k + 1) % n]
      const F = edgeFace([a[0], a[1]], [b[0], b[1]])
      dormer(M, F, F.len / 2, 1.5, 21.2, g, 2.2, M.roof, 0.3)
    }
    ngonPrism(M.stone, cx, cy, 0.15, 4, 40, 43, { top: true })
  }
  // ---- Hexagonal tower on the north front (way/396940763).
  {
    const cx = 55.8, cy = 38.8, rr = 6.1, n = 6
    ngonPrism(M.wall, cx, cy, rr, n, 0, 24, { top: false })
    ngonPrism(M.stone, cx, cy, rr + 0.3, n, 23.2, 24.2, { top: false, bottom: true })
    turretWindows(M, cx, cy, rr, n, 4.6, 23, L, 1, 0.4)
    const base = ngon(cx, cy, rr + 0.4, n, 24.2)
    M.stone.loft([ngon(cx, cy, rr + 0.3, n, 24.2), base])
    spire(M.roof, base, [cx, cy, 38])
  }

  // ---- The central tower (1924): brick shaft with stone base and bands,
  // round bartizans at the corners, a steep dark copper roof with three
  // tiers of dormers and finials (OSM way/396293672: 20.2 m by 41.3 m).
  {
    const T = rect(6, 26.2, -18.1, 23.2)
    const EAVE = 56.5
    const g0 = 3.6 // the tower's own ground over the terrace
    cbox(M.wall, T, 0, EAVE, { top: false })
    // grey ashlar for the lower third, brick above (the photos from the south)
    cbox(M.stone, grow(T, 0.12), 0, g0 + 16.5, { top: false })
    for (const z of [g0 + 16.5, g0 + 38.5]) cbox(M.stone, grow(T, 0.18), z, z + 0.9, { top: true, bottom: true })
    cbox(M.stone, grow(T, 0.4), EAVE - 1.2, EAVE, { top: false, bottom: true })
    for (const side of ['s', 'e', 'n', 'w'] as const) {
      const f = rectFace(T, side)
      // corner quoins in stone (bold strips)
      fblock(M.stone, f, 0, 1.1, g0 + 5, EAVE - 1.2, 0.12, false)
      fblock(M.stone, f, f.len - 1.1, f.len, g0 + 5, EAVE - 1.2, 0.12, false)
      const zs = [[g0 + 5.4, g0 + 16.5], [g0 + 17.4, g0 + 38.5], [g0 + 39.4, EAVE - 1.2]]
      // (the lowest range and the ground-floor windows sit on the ashlar,
      // 0.12 m out; they were drawn 0.05 m out, hidden behind it)
      zs.forEach(([za, zb], i) => windows(M, f, za, zb, L, { margin: 3.4, w: L.detail ? 1.8 : 2.2, pitch: L.detail ? 3.3 : 5.0, pair: true, storey: 3.55, group: 2, d: i === 0 ? 0.12 : 0 }))
      if (L.detail) windows(M, f, g0 + 0.8, g0 + 4.6, L, { margin: 3.4, w: 1.4, storey: 3.8, group: 1, d: 0.12 })
    }
    // round bartizans on the four corners, corbelled out, with tall cones
    for (const [x, y] of [[T.x0, T.y0], [T.x1, T.y0], [T.x1, T.y1], [T.x0, T.y1]] as XY[]) {
      const cx = x + Math.sign(x - 16.1) * 0.9, cy = y + Math.sign(y - 2.55) * 0.9
      turret(M, cx, cy, 2.8, g0 + 29, EAVE + 1.2, 70, 10, { corbel: true, roof: M.dark, finial: true })
      // (on the bartizan's own 2.8 m shaft: at 2.3 m they were inside it)
      if (L.detail) turretWindows(M, cx, cy, 2.8, 10, g0 + 33, EAVE - 0.6, L, 3, 0.45)
    }
    // the roof: a steep hip to a short ridge
    const RR = grow(T, 0.4)
    hip(M.dark, RR, EAVE, 77, 10.4, M.dark, 14.2)
    const gx = (77 - EAVE) / 10.4, gy = (77 - EAVE) / 14.2
    // tiers of dormers: big stone wall-dormers at the eave, then two smaller rows
    const tiers: Array<[number, number, number, number]> = L.detail
      ? [[0, 2.4, 4.2, 1], [5.2, 1.5, 2.4, 0.75], [10.2, 1.1, 1.8, 0.5]]
      : [[0, 2.6, 4.2, 1], [5.6, 1.7, 2.6, 0.7]]
    for (const side of ['s', 'e', 'n', 'w'] as const) {
      const F = rectFace(RR, side)
      const g = side === 'e' || side === 'w' ? gx : gy
      for (const [dz, w, h, density] of tiers) {
        const run = dz / g
        const usable = F.len - 2 * (run * (side === 'e' || side === 'w' ? 14.2 / 10.4 : 10.4 / 14.2) + 3.2)
        if (usable < w) continue
        const n = Math.max(1, Math.round((usable / 4.6) * density))
        for (let k = 0; k < n; k++) {
          const s = F.len / 2 - usable / 2 + (usable * (k + 0.5)) / n
          dormerAt(M, F, s, w, EAVE + dz, g, h, run, L)
        }
      }
    }
    // finials at the ridge ends, and the ridge cresting
    for (const y of [-18.1 + 14.6, 23.2 - 14.6]) ngonPrism(M.stone, 16.1, y, 0.22, 4, 76.5, 83, { top: true })
    if (L.detail) cbox(M.stone, rect(15.95, 16.25, -3.5, 8.6), 77, 77.6, { top: true })
  }

  // ---- Chimneys on the ridges (estimated from the photos).
  const stacks: Array<[number, number, number, number]> = [
    // (three were started 1-2 m below the flat roof tops they stand on, so
    // they touched nothing; they start just under those tops now)
    [-68, 0, 40, 45], [-68, -18, 40, 45], [-50, 8, 38.9, 42], [-34, -26, 39, 44], [-6, -27, 29.9, 34],
    [24, -27, 29.9, 34], [-20, 34, 28, 33], [36, 36, 27, 32], [60, -15, 28, 33],
  ]
  for (const [x, y, z0, z1] of L.detail ? stacks : stacks.filter((_, i) => i % 2 === 0)) chimney(M, x, y, z0, z1)

  // ---- Entrances: the arcade into the south passage and the north court gate.
  {
    const f = rectFace(rect(-44, -25.4, -34.5, -17.8), 's')
    // (0.2 m out, 0.05 m off the 0.15 m stone base: at 0.12 they lay behind it)
    for (const s of [5.5, 9.3, 13.1]) farch(M.lit, f, s - 1.5, s + 1.5, G(-34, -37) + 0.0, G(-34, -37) + 4.6, 0.2, 6)
    const fn = rectFace(rect(26, 50, 28.5, 44), 'n')
    farch(M.lit, fn, fn.len / 2 - 2.2, fn.len / 2 + 2.2, G(38, 47), G(38, 47) + 5.4, 0.2, 6)
  }
  return M
}

/** A dormer set `run` metres up the slope from the eave line (its face inset that far). */
function dormerAt(M: Mats, F: Face, s: number, w: number, z: number, g: number, h: number, run: number, L: Lod) {
  const f: Face = { ...F, o: [F.o[0] - F.n[0] * run, F.o[1] - F.n[1] * run] }
  dormer(M, f, s, w, z, g, h, M.dark, 0.2)
  if (run === 0 && L.detail) {
    // the big eave dormers carry stone pinnacles at their shoulders
    for (const e of [-1, 1]) {
      const p = fp(f, s + (e * w) / 2, 0, -0.1)
      ngonPrism(M.stone, p[0], p[1], 0.22, 4, z + h - 0.2, z + h + 1.6, { top: true })
    }
  }
}

const light = (p: V3, n: V3) => {
  if (n[2] > 0.6) return 0.15
  if (p[0] > 5 && p[0] < 27.5 && p[1] > -19.5 && p[1] < 24.5 && p[2] > 20) return 1
  return 0.75
}

async function write(L: Lod, file: string, maxTris: number, maxBytes: number) {
  const M = build(L)
  await writeModel(file, 'Château Frontenac', [
    { part: M.wall, material: { ...finish('frontenac-brick', 0xa9614c), floodlight: light } },
    { part: M.stone, material: { ...finish('frontenac-stone', 0xd8cfbe), floodlight: light } },
    { part: M.roof, material: finish('frontenac-copper', 0x6c9a80) },
    { part: M.dark, material: finish('frontenac-tower-copper', 0x57625c) },
    { part: M.win, material: PALETTE.window },
    { part: M.lit, material: PALETTE.entrance },
  ], { height: 83, anchor: [46.811822, -71.2053994], bearing: 333.9 }, maxTris, maxBytes)
}

if (import.meta.main) {
  await write(LOW, `${ID}.glb`, 6500, 250 * 1024)
  await write(HIGH, `${ID}.detail.glb`, 40000, 1536 * 1024)
}
