/**
 * Fairmont Château Laurier, 1 Rideau Street, Ottawa (1909–12 by Ross and
 * MacFarlane after Bradford Gilbert; the east wing 1929 by John S. Archibald
 * and John Schofield) — original procedural geometry, CC0-1.0.
 * bun generators/ott-chateau-laurier.ts
 *
 * Writes two levels of detail in the same frame (as tokyo-skytree.ts):
 *  - models/ott-chateau-laurier.glb, the low model;
 *  - models/ott-chateau-laurier.detail.glb, drawn from zoom 16: a window
 *    per room in stone surrounds, piers and string courses, both rows of
 *    dormers, the bartizans, chimneys and finials.
 * Built with the Hill kit in ott-west-block.ts (merge that one first).
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground at
 * the anchor. Bearing 41.1: the long canal front of OSM way/68588409 runs at
 * 131.1°, so +x runs along it (south-east), the canal front faces model
 * south (compass 221°, over the Rideau Canal locks) and the 1929 wing faces
 * model north (Major's Hill Park). The 1929 wing, the east pavilion, the big
 * round tower and the porte-cochère follow Mackenzie Avenue and are turned
 * a further 17.5° (OSM); they are built in their own frame and turned into
 * place. Anchor -75.695139, 45.4255323: the area centroid of way/68588409.
 *
 * Identity (from the photos below):
 *  1. The steep green copper château roofs over pale Indiana limestone,
 *     with two rows of gabled dormers, tall chimneys and pointed bartizans
 *     at the pavilion corners. (DXR south view; Ken Lund; Jeangagnon)
 *  2. The round towers with tall conical roofs: the big one by the
 *     Mackenzie Avenue front and the one at the south corner over the
 *     canal, and the round turret where the 1929 wing meets the north-west
 *     pavilion. (DXR; Jeangagnon 05; Ymblanter Major's Hill)
 *  3. The pavilions rising a storey over the wings under steep hipped roofs
 *     with a gable on the front. (DXR; War Memorial view, Cbuske46)
 *  4. The long canal front over its arcaded terrace, and the courtyard
 *     filled by the low ballroom podium. (DXR south view; Gilles Hamel from
 *     above)
 *
 * Plan: OSM way/68588409 and its building:parts (simplified to rectangles in
 * the two frames): canal wing x -27.2..15.3, y -37.4..-18.5; its end
 * pavilions x -45..-21.1 and 9.2..32.2; the south corner pavilion
 * x 32.2..47, y -37.3..-17.1 and its round tower (8.1 m across) centred
 * 33.4, -32.2; the Mackenzie Avenue wing x 29.6..49.4, y -17.1..-8.8 and
 * pavilion y -8.8..7.3; the north wing x -57.3..-23.3, y 19.6..43; the
 * north-west pavilion x -28.1..-11.4, y 19.1..46.6; the corner turret
 * (8 m) at -9.6, 42.2; in the turned frame (pivot 30, 20): the 1929 wing
 * x -46..-3.4, y -3.4..12.7, the east pavilion x -3.5..13.5, y 1.8..15.7,
 * the big round tower (12.6 m) at 5.1, -3.1 in its block x 1.2..13.3,
 * y -10.9..2, the porte-cochère x 13.3..31.7, y -11..12; the courtyard
 * podium (OSM 8 m) and the canal terrace (x -61.2..4.6, y -46..-37.4).
 * The glazed pavilion on the canal terrace (DXR south view) stands outside
 * OSM's outline, in front of the canal wing's east pavilion, so it is not
 * drawn; the arcaded terrace inside the outline is.
 * The 2020s addition approved for the courtyard side facing Major's Hill
 * Park is not in OSM's outline and no photo shows it built; it is left out.
 *
 * Heights. No lidar in Canada. OSM's tagged heights (wings 39 with a 12 m
 * roof, pavilions 45 with 14, round towers 58 and 64, corner turret 54) were
 * the start; the lead's photo review (DXR south view: about eight storeys of
 * stone wall under the eaves, the copper about a third of the height) and
 * OSM's flat middle parts (way/1017747510, /1017747511: the roofs are steep
 * slopes to a deck, not full hips) set the final form. Over the model's
 * y = 0, which Mapterhorn puts about 3 m under Rideau Street (the courtyard
 * and canal terrace): wings eave 33, a 59° slope 6.5 m deep to a deck at 44;
 * pavilions eave 36, ridge 51; the big round tower slimmed to 9.8 m across
 * (OSM's 12.6 m ring includes its stair and corner parts) with the
 * machicolation gallery at 55–57 and a steep cone to 79; the south round
 * tower 52 / 69; the corner turret 47 / 62. Estimated from the photos, not
 * measured.
 *
 * Ground: Mapterhorn (tools/terrain.ts grid) runs 12–18 m over the
 * footprint, lowest in the courtyard, falling to the locks outside the
 * canal front; elevation 0, the street walls sink into the ground.
 *
 * Colours from the daylight photos: limestone #aba598 in shade (pulled
 * light to 0xe4dccb); two coppers, the darker wing roofs (#4c6168, pulled to
 * 0x5e6b6b, also used for the finials) and the greener pavilion and tower
 * roofs (#65766c, pulled to 0x7c9c8e).
 * Night: the limestone is floodlit (Jeangagnon 17, 20; KristaKals), the
 * windows glow.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Château Laurier, Ottawa, South view 20170422 1.jpg, DXR, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Laurier,_Ottawa,_South_view_20170422_1.jpg
 *  - Château Laurier-19836.jpg, Gilles Y. Hamel, CC BY-SA 3.0 (from above)
 *    https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Laurier-19836.jpg
 *  - Château Laurier - 01.jpg, - 05.jpg, - 17.jpg, - 20.jpg, Jeangagnon, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Laurier_-_05.jpg
 *  - Fairmont Château Laurier, Ottawa, Ontario (29440287063), (29955605432),
 *    (29985822061), Ken Lund, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:Fairmont_Ch%C3%A2teau_Laurier,_Ottawa,_Ontario_(29955605432).jpg
 *  - Chateau Laurier from the War Memorial.jpg, Cbuske46, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Chateau_Laurier_from_the_War_Memorial.jpg
 *  - Chateau Laurier from the Peace Tower - image 1.jpg, Cbuske46, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Chateau_Laurier_from_the_Peace_Tower_-_image_1.jpg
 *  - Ottawa Château Laurier seen from Major's Hill Park.jpg, Ymblanter, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Ottawa_Ch%C3%A2teau_Laurier_seen_from_Major%27s_Hill_Park.jpg
 *  - Château Laurier at Night.jpg, KristaKals, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Laurier_at_Night.jpg
 * Facts: Wikipedia "Château Laurier". No look-only sources. No commercial imagery.
 *
 * Doubts: heights are OSM's plus a 3 m ground offset, checked only against
 * photos; the courtyard side and the 1929 wing's park front are seen only
 * from far (Ymblanter, Hamel); the dormer and window rhythm is estimated;
 * the plan is squared into two frames and the wings' small bends dropped.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import {
  newK, range, bays, face, fpanel, frontispiece, roundTurret, chimney, finial, write, floodWalls,
  cbox, grow, rect, ngon, ngonPrism, spire, type K, type Row, type Rect, type Side,
} from './ott-west-block'

const G = 3 // street level over the model's y = 0

/**
 * Mapterhorn under the hotel (tools/terrain.ts grid -75.695139 45.4255323
 * 60 10 --bearing 41.1; rows z = -60..60, south +, columns x = -60..60;
 * metres over 57.94). The ground rises about 7 m from the courtyard to the
 * Rideau Street and Mackenzie Avenue sides, so each range starts its window
 * rows (and the terrace its arches, the porte-cochère its doors) above its
 * own ground, not the courtyard's: one street level for the whole hotel
 * buried the lowest row on the high sides.
 */
const GRID = [
  [13.9, 13.7, 13.5, 13.2, 12.9, 12.7, 12.5, 12.3, 12.1, 12.0, 11.9, 10.6, 8.8],
  [13.8, 13.5, 13.3, 13.3, 13.2, 12.8, 12.6, 12.3, 12.1, 11.9, 11.8, 11.7, 11.5],
  [13.9, 14.0, 13.4, 12.7, 11.6, 10.6, 10.6, 11.3, 12.1, 12.0, 11.8, 11.6, 11.5],
  [14.1, 14.0, 11.4, 10.0, 9.6, 9.9, 10.3, 10.8, 10.7, 10.8, 11.7, 12.0, 11.7],
  [14.0, 13.9, 8.6, 8.8, 9.2, 9.5, 10.1, 11.0, 11.3, 11.6, 12.0, 12.7, 12.3],
  [13.7, 13.7, 8.1, 8.5, 8.9, 9.4, 10.1, 11.5, 12.0, 12.4, 12.7, 13.3, 12.9],
  [13.3, 13.4, 8.1, 8.4, 9.1, 9.7, 10.8, 12.2, 12.7, 13.1, 13.5, 14.1, 13.7],
  [13.0, 13.0, 8.2, 8.9, 9.6, 10.5, 11.9, 13.3, 13.9, 14.1, 14.4, 14.7, 14.1],
  [12.7, 12.8, 9.7, 9.4, 10.0, 10.9, 12.4, 13.6, 14.3, 14.7, 14.9, 14.9, 14.1],
  [12.7, 12.7, 11.9, 10.2, 10.6, 11.4, 12.5, 13.6, 14.6, 15.0, 14.9, 14.7, 14.2],
  [11.9, 12.1, 12.1, 11.8, 11.2, 11.7, 12.2, 13.4, 14.7, 14.9, 14.8, 14.7, 14.4],
  [11.0, 11.1, 11.1, 11.1, 11.1, 11.3, 11.3, 11.2, 11.3, 11.9, 14.4, 14.7, 14.5],
  [0.0, 1.4, 2.6, 2.4, 2.2, 3.3, 4.8, 4.3, 3.9, 3.6, 6.1, 9.5, 12.6],
]
function gridAt(x: number, y: number) {
  const fx = Math.max(0, Math.min(GRID[0].length - 1.001, (x + 60) / 10)), fz = Math.max(0, Math.min(GRID.length - 1.001, (-y + 60) / 10))
  const i = Math.floor(fz), j = Math.floor(fx), u = fx - j, v = fz - i
  return GRID[i][j] * (1 - u) * (1 - v) + GRID[i][j + 1] * u * (1 - v) + GRID[i + 1][j] * (1 - u) * v + GRID[i + 1][j + 1] * u * v
}
/** The model's y = 0: the lowest ground in the courtyard. */
const BASE = (() => { let m = Infinity; for (let x = -43; x <= 29.6; x += 2) for (let y = -18.5; y <= 19.4; y += 2) m = Math.min(m, gridAt(x, y)); return m })()
/** The east group is drawn in its own frame and turned 17.5° about (30, 20) (see turnInto). */
const TURNED = new WeakSet<object>()
const toModel = (K: K, x: number, y: number): [number, number] => {
  if (!TURNED.has(K)) return [x, y]
  const t = (-17.5 * Math.PI) / 180
  return [30 + x * Math.cos(t) - y * Math.sin(t), 20 + x * Math.sin(t) + y * Math.cos(t)]
}
/** The highest ground along a rectangle's walls, over the model's y = 0. */
function groundOf(K: K, r: Rect) {
  let m = -Infinity
  for (let t = 0; t <= 1.0001; t += 0.1) for (const [x, y] of [[r.x0 + (r.x1 - r.x0) * t, r.y0], [r.x0 + (r.x1 - r.x0) * t, r.y1], [r.x0, r.y0 + (r.y1 - r.y0) * t], [r.x1, r.y0 + (r.y1 - r.y0) * t]]) {
    const [mx, my] = toModel(K, x, y); m = Math.max(m, gridAt(mx, my) - BASE)
  }
  return m
}
const WE = 33, WR = 44, WI = 6.5, PE = 36, PT = 51

/** Hotel storeys: the low model groups three storeys per panel. */
function rowsHotel(K: K, top: number, ground = 0): Row[] {
  const rows: Row[] = []
  // the first storey over the street, or over this range's own ground where that is higher
  const step = K.D ? 3.2 : 6.4
  let z0 = G + 3.6
  while (z0 < ground + 1.0) z0 += step
  if (K.D) {
    for (let z = z0; z + 2.0 <= top - 0.8; z += 3.2) rows.push({ z0: z, z1: z + 2.0, w: 1.3, kind: 's' })
  } else {
    for (let z = z0; z + 4.6 <= top - 0.6; z += 6.4) rows.push({ z0: z, z1: z + 4.6, w: 2.0, kind: "s" })
  }
  return rows
}
const bayN = (len: number) => Math.max(1, Math.round(len / 4.6))

/** A pavilion: walls to PE, a steep hip with a front gable, bartizans at the front corners. */
function pavilion(K: K, r: Rect, front: Side[], o: { eave?: number; top?: number; bartizans?: boolean } = {}) {
  const eave = o.eave ?? PE, top = o.top ?? PT
  const faces: Partial<Record<Side, number>> = {}
  const dorm: Partial<Record<Side, number>> = {}
  for (const s of ['n', 's', 'e', 'w'] as Side[]) { const f = face(r, s); faces[s] = bayN(f.len); dorm[s] = Math.max(1, Math.round(f.len / 5.5)) }
  range(K, r, { eave, top, faces, dormers: dorm, rows: rowsHotel(K, eave, groundOf(K, r)) })
  for (const s of front) {
    const f = face(r, s)
    frontispiece(K, f, f.len / 2 - 4, f.len / 2 + 4, 0.6, 3, eave - 0.5, eave + 8.5, { window: [eave - 6, eave - 1] })
  }
  if (o.bartizans !== false) {
    for (const [x, y] of [[r.x0, r.y0], [r.x1, r.y0], [r.x1, r.y1], [r.x0, r.y1]]) {
      roundTurret(K, x, y, 1.3, eave - 7, eave + 1, eave + 7.5, { n: K.D ? 10 : 6, finialTop: K.D ? eave + 9 : undefined })
    }
  }
}

/** Second (upper) row of small dormers on a hip: detail only. */
function upperDormers(K: K, r: Rect, eave: number, top: number, roofP: Part) {
  if (!K.D) return
  const R = grow(r, 0.3)
  const half = Math.min(R.x1 - R.x0, R.y1 - R.y0) / 2
  const ins = Math.min(WI, half - 0.05), g = (top - eave) / ins
  for (const s of ['n', 's'] as Side[]) {
    const f = face(R, s), n = Math.max(1, Math.round((f.len - 2 * ins) / 6))
    for (let k = 0; k < n; k++) dormerAt(K, f, ins + ((f.len - 2 * ins) * (k + 0.5)) / n, eave, g, ins * 0.62, roofP)
  }
}
function dormerAt(K: K, f: ReturnType<typeof face>, s: number, eave: number, g: number, d: number, roofP: Part) {
  // a small lucarne set d into the slope
  const zb = eave + g * d, w = 1.1, h = 1.3
  const P = (u: number, z: number, dd: number): V3 => [f.o[0] + f.u[0] * u - f.n[0] * dd, f.o[1] + f.u[1] * u - f.n[1] * dd, z]
  roofP.quad(P(s - w / 2, zb, d), P(s + w / 2, zb, d), P(s + w / 2, zb + h, d), P(s - w / 2, zb + h, d))
  roofP.tri(P(s - w / 2, zb + h, d), P(s + w / 2, zb + h, d), P(s, zb + h + 0.7, d))
  fpanel(K.win, { ...f, o: [f.o[0] - f.n[0] * d, f.o[1] - f.n[1] * d] }, s - 0.35, s + 0.35, zb + 0.2, zb + h - 0.1, 0.05)
}

/**
 * A round tower: a slim shaft, a corbelled machicolation gallery standing
 * out from it, and a tall steep cone with a finial (green copper).
 */
/**
 * A window face on a round tower: on the flat face of the tower's polygon
 * nearest the angle a (a pane set on the true circle stood off the faces).
 */
function towerFace(K: K, cx: number, cy: number, r: number, a: number, len: number) {
  const n = K.D ? 16 : 12, step = (2 * Math.PI) / n
  const t = Math.round(a / step) * step, rr = r * Math.cos(Math.PI / n), ux = -Math.sin(t), uy = Math.cos(t)
  const c: [number, number] = [cx + rr * Math.cos(t), cy + rr * Math.sin(t)]
  return { o: [c[0] - ux * len / 2, c[1] - uy * len / 2] as [number, number], u: [ux, uy] as [number, number], n: [Math.cos(t), Math.sin(t)] as [number, number], len }
}
function castleTower(K: K, cx: number, cy: number, r: number, z1: number, tip: number) {
  const n = K.D ? 16 : 12
  ngonPrism(K.stone, cx, cy, r, n, 0, z1 - 2.6, { top: false })
  // the corbel course and the gallery
  ngonPrism(K.trim, cx, cy, r, n, z1 - 2.6, z1 - 2.0, { top: false, r1: r + 0.6 })
  ngonPrism(K.stone, cx, cy, r + 0.6, n, z1 - 2.0, z1, { top: false })
  ngonPrism(K.trim, cx, cy, r + 0.75, n, z1 - 0.5, z1, { top: false, bottom: true })
  if (K.D) {
    // the corbels themselves, one per face
    const pts = ngon(cx, cy, r + 0.3, n, 0)
    for (const p of pts) cbox(K.trim, rect(p[0] - 0.25, p[0] + 0.25, p[1] - 0.25, p[1] + 0.25), z1 - 3.4, z1 - 2.6, { bottom: true })
  }
  spire(K.roof, ngon(cx, cy, r + 0.95, n, z1), [cx, cy, tip])
  K.roof.cap(ngon(cx, cy, r + 0.95, n, z1), false)
  finial(K, cx, cy, tip - 0.4, tip + 3, K.D ? 0.14 : 0.2)
}

/** Copy src's parts into dst, turned by deg (clockwise from above = negative) about the pivot. */
function turnInto(dst: K, src: K, deg: number, pivot: [number, number]) {
  const t = (deg * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t)
  for (const key of ['stone', 'trim', 'win', 'roof', 'dark', 'lit'] as const) {
    const a = src[key], b = dst[key]
    for (let i = 0; i < a.pos.length; i += 3) {
      // glTF (X, Y, Z) = map (x, z, -y)
      const x = a.pos[i], y = -a.pos[i + 2]
      b.pos.push(pivot[0] + x * c - y * s, a.pos[i + 1], -(pivot[1] + x * s + y * c))
      const nx = a.nrm[i], ny = -a.nrm[i + 2]
      b.nrm.push(nx * c - ny * s, a.nrm[i + 1], -(nx * s + ny * c))
    }
    b.uv.push(...a.uv)
  }
}

function build(D: boolean) {
  const K = newK(D)

  // --- Courtyard podium (ballroom and lobby levels, OSM 8 m) and the canal terrace.
  cbox(K.stone, rect(-43.0, 29.6, -18.5, 19.4), 0, 8, { top: K.trim })
  {
    const T = rect(-61.2, 4.6, -46.0, -37.4)
    cbox(K.stone, T, 0, G + 6, { top: K.trim })
    cbox(K.trim, grow(T, 0.2), G + 6, G + 7, { bottom: true })
    const ta = Math.max(G + 0.8, groundOf(K, T) + 0.5) // the arches start above the terrace's own ground
    bays(K, face(T, 's'), 14, [{ z0: ta, z1: Math.max(G + 4.8, ta + 3.2), w: 2.6, kind: 'r' }], 1.2)
    bays(K, face(T, 'w'), 2, [{ z0: ta, z1: Math.max(G + 4.8, ta + 3.2), w: 2.6, kind: 'r' }], 1.2)
  }

  // --- Canal wing and its pavilions.
  const CW = rect(-21.1, 9.2, -37.4, -18.5)
  range(K, CW, { eave: WE, top: WR, inset: WI, roof: K.dark, faces: { s: bayN(30.3), n: bayN(30.3) }, rows: rowsHotel(K, WE, groundOf(K, CW)), dormers: { s: 7, n: 6 } })
  upperDormers(K, CW, WE, WR, K.dark)
  pavilion(K, rect(-45.0, -21.1, -38.3, -17.5), ['s', 'w'])
  pavilion(K, rect(9.2, 32.2, -38.1, -17.7), ['s'])
  // south corner pavilion and its round tower over the canal
  pavilion(K, rect(32.2, 47.0, -37.3, -17.1), ['e'], { bartizans: false })
  castleTower(K, 33.4, -32.2, 4.1, G + 49, G + 66)
  {
    // windows round the tower
    for (let k = 0; k < (D ? 8 : 5); k++) {
      const a = Math.PI * (0.55 + (1.1 * k) / (D ? 7 : 4))
      const f = towerFace(K, 33.4, -32.2, 4.1, a, 1.6)
      bays(K, f, 1, rowsHotel(K, G + 47).map((r) => ({ ...r, w: 0.9 })), 0.35)
    }
  }

  // --- Mackenzie Avenue wing and its pavilion.
  const MW = rect(29.6, 49.4, -17.1, -8.8)
  range(K, MW, { eave: WE, top: WR, inset: WI, roof: K.dark, faces: { e: 2 }, rows: rowsHotel(K, WE, groundOf(K, MW)), dormers: { e: 2 } })
  pavilion(K, rect(29.2, 53.2, -8.8, 7.3), ['e'])

  // --- North wing and the north-west pavilion with its corner turret.
  const NW = rect(-57.3, -28.1, 19.6, 43.0)
  range(K, NW, { eave: WE, top: WR, inset: WI, roof: K.dark, faces: { n: bayN(29), w: bayN(23), s: bayN(29) }, rows: rowsHotel(K, WE, groundOf(K, NW)), dormers: { n: 6, w: 5, s: 6 } })
  pavilion(K, rect(-28.1, -11.4, 19.1, 46.6), ['n'])
  castleTower(K, -9.6, 42.2, 3.8, G + 44, G + 59)

  // --- The turned east group (Mackenzie Avenue alignment).
  {
    const E = newK(D)
    TURNED.add(E)
    // the 1929 wing
    const W29 = rect(-46.0, -3.4, -3.4, 12.7)
    range(E, W29, { eave: WE, top: WR, inset: WI, roof: E.dark, faces: { n: bayN(42.6), s: bayN(42.6) }, rows: rowsHotel(E, WE, groundOf(E, W29)), dormers: { n: 9, s: 8 } })
    upperDormers(E, W29, WE, WR, E.dark)
    // east pavilion
    pavilion(E, rect(-3.5, 13.5, 1.8, 15.7), ['n', 'e'])
    // the block round the big round tower, and the tower
    range(E, rect(1.2, 13.3, -10.9, 1.8), { eave: PE, top: PT - 2, faces: { e: 2 }, rows: rowsHotel(E, PE, groundOf(E, rect(1.2, 13.3, -10.9, 1.8))), dormers: { e: 1 } })
    castleTower(E, 5.1, -3.1, 4.9, G + 54, G + 76)
    for (let k = 0; k < (D ? 10 : 6); k++) {
      const a = Math.PI * (1.35 + (1.3 * k) / (D ? 9 : 5))
      const f = towerFace(E, 5.1, -3.1, 4.9, a, 2.0)
      bays(E, f, 1, rowsHotel(E, G + 52).map((r) => ({ ...r, w: 1.0 })), 0.45)
    }
    // the porte-cochère and the low entrance block on Mackenzie Avenue
    cbox(E.stone, rect(13.3, 27.2, -11.0, 12.0), 0, G + 5.5, { top: E.trim })
    for (const y of [-10.5, -3.5, 3.5, 11.0]) cbox(E.stone, rect(30.7, 31.7, y - 0.5, y + 0.5), 0, G + 4.5, { top: false })
    cbox(E.trim, rect(27.2, 31.9, -11.2, 12.0), G + 4.5, G + 5.6, { bottom: true })
    { const g = Math.max(G, groundOf(E, rect(27.2, 27.3, -11.0, 12.0))); fpanel(E.lit, face(rect(13.3, 27.2, -11.0, 12.0), 'e'), 6, 17, g, g + 3.6, 0.06) } // the doors at the drive's level
    // chimneys
    const ch: [number, number][] = [[-40, 4.6], [-30, 4.6], [-20, 4.6], [-10, 4.6], [4, 9], [8, -6]]
    for (const [x, y] of D ? ch : ch.filter((_, i) => i % 2 === 0)) chimney(E, x, y, WR - 4, WR + 2.5, 1.5, 1.0)
    turnInto(K, E, -17.5, [30, 20])
  }

  // --- The low canopy on the Mackenzie Avenue side of the south wing.
  for (const y of [-28.5, -22, -16, -10.5]) cbox(K.stone, rect(55.0, 56.0, y - 0.5, y + 0.5), 0, G + 4, { top: false })
  cbox(K.trim, rect(44.6, 56.6, -29.6, -7.4), G + 4, G + 5, { bottom: true })

  // --- Chimneys.
  const ch: [number, number][] = [[-15, -28], [-5, -28], [3, -28], [-50, 31.3], [-40, 31.3], [-30, 31.3], [40, -13], [-20, 33], [20, -28], [-35, -28]]
  for (const [x, y] of D ? ch : ch.filter((_, i) => i % 2 === 0)) chimney(K, x, y, WR - 4, WR + 2.5, 1.5, 1.0)

  const flood = floodWalls()
  return [
    { part: K.stone, material: { ...finish('indiana-limestone', 0xe4dccb), floodlight: flood } as MaterialSpec },
    { part: K.trim, material: { ...finish('limestone-trim', 0xf0eadc), floodlight: flood } as MaterialSpec },
    { part: K.win, material: PALETTE.window },
    { part: K.roof, material: finish('copper-patina', 0x7c9c8e) },
    { part: K.dark, material: finish('copper-dark', 0x5e6b6b) },
    { part: K.lit, material: PALETTE.entrance },
  ]
}
void Part; void ngonPrism; void spire; void finial

if (import.meta.main) {
  const extras = { anchor: [45.4255323, -75.695139], bearing: 41.1, height: 82 }
  await write('ott-chateau-laurier.glb', 'Fairmont Château Laurier', build(false), extras, 6500, 250 * 1024)
  await write('ott-chateau-laurier.detail.glb', 'Fairmont Château Laurier', build(true), extras, 40000, 1536 * 1024)
}
