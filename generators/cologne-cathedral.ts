/**
 * Cologne Cathedral (Hohe Domkirche St. Petrus, Kölner Dom) — procedural,
 * CC0-1.0, no textures.
 * bun generators/cologne-cathedral.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/cologne-cathedral.glb, the low model (under 250 KB): the
 *   twin west towers with their stepped buttresses, wimpergs, octagons,
 *   pinnacle crowns, crocketed spires and cross-flower finials; the
 *   five-aisled nave and choir with transverse aisle gables, the two-span
 *   flying buttresses with their pinnacles as solid webs, the chevet of
 *   seven radiating chapels, the transept fronts, the steep pale roof and
 *   the crossing ridge turret.
 * - models/cologne-cathedral.detail.glb (under 1.5 MB), drawn from zoom 16: the same, with the spires as real openwork (eight ribs,
 *   bands and pierced panels you can see through, crockets up every rib),
 *   two-tier flyers (the upper ones openwork), crocketed pinnacles with
 *   knob finials, mullions and Y-tracery in every big window, roundels in
 *   the great windows, parapets along the eaves, pierced balustrades on
 *   the fronts, gablets on the tower buttresses, crocketed wimpergs.
 *
 * Frame: built turned to the church's axis. The nave ridge (OSM
 * way/207377041) runs at 88.57° true, so the placement bearing is 358.57:
 * +x is the axis towards the choir (east), +y liturgical north, z up,
 * metres. Origin = area centroid of the OSM outline way/4532022 (lng
 * 6.958088, lat 50.941311). The axis runs at y = 0 in this frame (the two
 * tower octagons, way/645732603 and way/645732604, sit at y = -16.45 and
 * +16.5; the nave ridge part at -7.6..7.2).
 *
 * Evidence
 * - OSM way/4532022 (building=cathedral, height 157.38) and its parts:
 *   central vessel way/207377041 (61.1, roof 15.5), transept vessel
 *   way/207377043 (61.1), apse way/239682230 (61.1), crossing turret
 *   way/691952287 and way/207377040 (79–105), the tower bases ("Sockel")
 *   way/207377045, way/416846400/407/415/395 (20.34, 45.81, 70.95) and
 *   way/206020152 (71), the tower octagons and spires way/645732603/604,
 *   way/207377042, way/416846331…416846392 (71–157.38; octagon gables
 *   100.9, corner pinnacles 109.89, finial 150–157.38), the end bays of
 *   the west front way/416846423/429/436/442/447, the aisle roofs
 *   way/691226036…041, way/691270874, way/691486331…340 (23 m, 6 m
 *   gablets), the buttress rows way/691239654…667 and way/691247255…263
 *   (49 m; they give the bay lines x = -37.7, -30.0, -22.4, -14.7, 30.7,
 *   38.2, 45.7 and the transept rows y = ±13.6, ±21.6, ±29.9), the chevet
 *   radial buttresses way/691247247…254 (at ±15°, ±45°, ±75° from the
 *   apse centre: the apse is 7 sides of a 12-gon), the ambulatory roof
 *   way/691226038, the outer buttress ring way/1233649406.
 * - Published (en.wikipedia "Cologne Cathedral", Dimensions): length
 *   144.58 m, width 86.25, west front 61.54 wide, transept front 39.95
 *   wide and 69.95 high, south tower 157.31, north tower 157.38, ridge
 *   turret 109.00, roof ridge 61.10, nave interior 43.35, aisles 18;
 *   de.wikipedia "Kölner Dom": seven radiating chapels, the clerestory
 *   windows 17.15 m high.
 * - Mapterhorn terrain (z15, bearing 358.57): the Domplatte is level round
 *   the west front and the transepts (about 55 m), but the grid has a pit
 *   about 5 m deep under the south choir and a low strip south-east of the
 *   chevet, so the map puts y = 0 at 49.5 m and the west front stands about
 *   5.5 m deep in the drawn ground (`terrain.ts check` passes). The model is
 *   built true to the photos, with its portals at y = 0; the terrain is
 *   wrong for the site here. Elevation 0.
 * - Commons daylight photos (EVIDENCE):
 *   "Kölner Dom Westfassade 2011 (2573-75).jpg" (Raimond Spekking,
 *     CC BY-SA 4.0: the west front square-on, rectified; the main source
 *     for the tower stages, windows, wimpergs and the spire profile),
 *   "Kölner Dom Südfassade 2011 (2600-02).jpg" (Raimond Spekking,
 *     CC BY-SA 4.0: the south side, transept front, aisle gablets, the
 *     pale roof and the ridge turret),
 *   "Kölner Dom von Osten.jpg" (Thomas Wolf, www.foto-tw.de,
 *     CC BY-SA 3.0 de: the choir from the east, high: flyers, pinnacles,
 *     chapel roofs, the openwork spires),
 *   "Kölner Dom vom KölnTriangle.jpg" (Raimond Spekking, CC BY-SA 4.0:
 *     the same side from across the Rhine),
 *   "Nordfassade Kölner Dom mit Treppe vom Bahnhofsvorplatz (3956-58).jpg"
 *     (Raimond Spekking, CC BY-SA 4.0: the north transept front),
 *   "Dom (Deutzer Brücke).jpg" (Jörg Braukmann, CC BY-SA 4.0: the whole
 *     church from the south-east across the river),
 *   "Kölner Dom nachts 2013.jpg" (Thomas Wolf, www.foto-tw.de,
 *     CC BY-SA 3.0 de: floodlit at night).
 *
 * Heights from the west photo (rectified, 10.9 px/m from the 157 m top):
 * tower stage lines 20.3 / 45.8 / 71 (OSM), the portal wimpergs to 24, the
 * two lancets of the second stage 22.5–42.5, the third stage's one big
 * window 49–68 under a wimperg to 79, the octagon 71–104 with a lancet on
 * each face 78–96 and wimpergs to 104, the corner pinnacles to 110 (OSM
 * 109.89), the spire 104–148, the cross-flower to 157.4. Spire foot 12.8 m
 * across the flats, octagon 15.2 m, third stage 20 m plus buttresses
 * (east photo, scaled from the 157 m height). Centre bay: portal 0–16 under a wimperg to 26, window 27–45,
 * gable to 63 with finial to 68 (estimated). Nave and choir: aisle walls
 * 17.2 with a balustrade, aisle gablets to 23 (OSM), clerestory eaves 45.5
 * (OSM 61.1 − 15.5), windows 26–43.2 (published 17.15 m), outer piers to
 * 38 with pinnacles to 50, middle piers to 42 with pinnacles to 51, wall
 * pinnacles 4–6 m above the eaves (photos), flyers in two spans. Ridge
 * turret: octagonal lantern 61–78 (night photo), needle to 105, gilt star to 109
 * (published). Transept fronts: gable to 66, finial to 69.95 (published),
 * flanking turrets with pinnacles to 69, great window 21–43 with a rose in
 * the head. Chapels: 5/8 polygons, walls 17.2, pointed roofs to 23.
 *
 * Colours: the sandstone is soot-dark, nearly black on the towers and a
 * mid grey-brown on the choir and transepts where it has been cleaned
 * (every photo). Pulled to the palette's lightness: the tower and west
 * front walls 0x5a544b (no darker than the charcoal floor); the rest, and
 * the sunlit wimpergs, pinnacles, crockets and tracery on the towers,
 * 0x857b6c, which is how the projecting work reads in the photos. The
 * roof is pale lead-grey (photos: nearly white in sun) 0xbcc3c8; the
 * ridge turret the same lead; doors bronze; the turret's star gilt.
 *
 * Doubts: the bay-by-bay details of the north side are seen only at an
 * angle; the chevet chapels' plan is simplified to regular 5/8 polygons;
 * the transept's inner buttress rows (y ±13.6, ±21.6) are seen only from
 * above in the east photo. Sculpture, gargoyles and the cusps of the
 * tracery are left out; the spires' openwork is a simplified pattern of a
 * round opening per panel. The 1,250 small pinnacles of the real building
 * are reduced to the ones that make the outline.
 *
 * Flicker and crack pass (checked with a stacked-faces finder at 0.1 m and
 * 0.035 m, a floating-piece finder and a boundary-edge/slit finder): the
 * octagon wimpergs stood 3 cm proud of the ledge band at OCT - 1 (now 0.6
 * deep, 0.23 clear); the tower buttress gablets were flush with the
 * buttress fronts (now 0.2 proud); the stage 1 and 2 buttress pinnacles
 * were flush with, or 0.1 m off, the next stage's buttress faces (moved
 * out and the stage 2 ones slimmed, 0.15 m or more clear); the aisle
 * parapets were flush with the gablets' end faces (set back to AW - 0.1);
 * the clerestory parapets' west ends lay on the roof's west gable and the
 * centre-bay balustrade 6 cm off the west gable (both moved); the glass
 * panels sit 0.05 m off the stone (was 0.04), with the tracery bars 0.17 m
 * clear of them. The top of the centre bay between the towers was open,
 * a hole to the sky from above: the nave roof now runs on to the back of
 * the west gable, which spans ±6.5 on an upright foot so its rakes stay
 * above that roof. The nave's walls start 0.3 m inside the towers, closing
 * the 0.1 m slot at the towers' east face. The cross-flowers floated over
 * the spire tips (now a neck down into the tip, closed below). In the low
 * model the flyers stopped 1.1 m short of the clerestory wall (now into
 * it); in the detail model they land in the wall buttresses, which stand
 * on stone: the transept clerestory windows split at the buttress row
 * y = 29.9 (was 30.5, so a buttress stood on a window's edge) and the
 * apse wall buttresses are 1.3 m wide (was 1.8, over the windows' edges). Glass panels
 * and doors are the only faces within 0.1 m of other faces.
 *
 * This file exports the small kit (face, gableSlab, gableRoofY, spike, crock,
 * knob, pin, pier, openFlyer) that schwangau-neuschwanstein.ts and
 * strasbourg-cathedral.ts import; merge it first.
 *
 * Night: the whole church is floodlit (night photo): the stone and the
 * lead roof carry _FLOODLIGHT, tops dimmer. The windows are dark in the
 * night photo, so the glass is named `glass` (stays dark), not `window`.
 */
import { Part, sub, type V3 } from './mesh'
import { finish } from './palette'
import {
  add, archPts, archRise, at, bar, box, cen, circlePts, ebox, fanPlane, flyer, hipRoof, lathe, obox, prism, qf,
  railing, sweep4, tf, tubePath, unit2, writeModel, type P2, type PF, type XY,
} from './prague-st-vitus-cathedral'

// ---------------------------------------------------------------------------
// Plan (metres, this frame)

const HW = 7.4 // clerestory half-width, outer wall face
const EAVE = 45.5, RIDGE = 61.1
const AISLE = 17.2 // aisle wall top
const AW = 23.0 // outer aisle wall
const MID = 15.2 // middle pier line
const X_TE = -46.0 // the towers' east face, where the nave starts
const XV = X_TE - 0.3 // the nave's walls start inside the towers (their east face is at -46.1), so no slot is left between
const XT0 = 0.5, XT1 = 15.7, XTC = (XT0 + XT1) / 2 // transept vessel
const XA0 = -7.2, XA1 = 23.4 // transept aisle walls
const YT = 38.6 // transept fronts
const NAVE_BAYS = [X_TE, -37.7, -30.0, -22.4, -14.7, XA0]
const CHOIR_BAYS = [XA1, 30.7, 38.2, 45.72]
const AC: XY = [47.7, 0], AR = HW / Math.sin((105 * Math.PI) / 180) // 7/12 apse: ±105° vertices on x = 45.72
const RM = 15.8, RCH = 4.4 // ambulatory radius, chapel radius
const TX = -56.6, TY = 16.5, TH = 10.5 // tower centres and core half-width
const H3 = 10.0 // third stage half-width
const XW = TX - TH // west face of the towers
const S1 = 20.3, S2 = 45.8, S3 = 71, OCT = 104, SPIRE = 148, TOP = 157.4
const OA = 7.6 // octagon apothem
const SA = 6.4 // spire foot apothem

export const D2R = Math.PI / 180
export const dir = (deg: number): XY => [Math.cos(deg * D2R), Math.sin(deg * D2R)]
const apseV = (deg: number, r = AR): XY => [AC[0] + r * Math.cos(deg * D2R), AC[1] + r * Math.sin(deg * D2R)]
export const nz = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
const UV = [0, 0]

/** A wall plane with outward normal n; u runs to the viewer's right. */
export const face = (o: XY, n: XY, z = 0): PF => ({ o: [o[0], o[1], z], u: [-n[1], n[0], 0], n: [n[0], n[1], 0] })
export const xy = (v: V3): XY => [v[0], v[1]]

/** A triangular slab on a plane (a gable or wimperg), from d0 to d1 off it. */
export function gableSlab(p: Part, F: PF, a0: number, a1: number, zb: number, zt: number, d0: number, d1: number, back = false, bottom = false) {
  const g: P2[] = [[a0, zb], [a1, zb], [(a0 + a1) / 2, zt]]
  const f0 = g.map(([a, z]) => at(F, a, z, d0)), f1 = g.map(([a, z]) => at(F, a, z, d1))
  tf(p, f1[0], f1[1], f1[2], F.n)
  const c0 = cen(...f0)
  for (let i = bottom ? 0 : 1; i < 3; i++) {
    const j = (i + 1) % 3
    qf(p, f0[i], f0[j], f1[j], f1[i], sub(cen(f0[i], f0[j]), c0))
  }
  if (back) tf(p, f0[0], f0[1], f0[2], [-F.n[0], -F.n[1], 0])
}

/** A gabled roof with its ridge along y (x0..x1 eaves, y0..y1), gable ends as triangles. */
export function gableRoofY(p: Part, x0: number, x1: number, y0: number, y1: number, ze: number, zr: number, ends: 0 | 1 | 2 | 3 = 3) {
  const xm = (x0 + x1) / 2
  qf(p, [x0, y0, ze], [x0, y1, ze], [xm, y1, zr], [xm, y0, zr], [-(zr - ze), 0, (xm - x0)])
  qf(p, [x1, y0, ze], [x1, y1, ze], [xm, y1, zr], [xm, y0, zr], [(zr - ze), 0, (x1 - xm)])
  if (ends & 1) tf(p, [x0, y0, ze], [x1, y0, ze], [xm, y0, zr], [0, -1, 0])
  if (ends & 2) tf(p, [x0, y1, ze], [x1, y1, ze], [xm, y1, zr], [0, 1, 0])
}

/**
 * A pinnacle as a four-sided spike with smooth normals: shaft z0..z1, then
 * a pyramid to the tip. Shares its corners, so it is cheap.
 */
export function spike(p: Part, c: XY, hu: number, z0: number, z1: number, tip: number, rot = 0) {
  const r = hu * Math.SQRT2
  const cs = [0, 1, 2, 3].map((i) => dir(rot + 45 + 90 * i))
  const P = (k: number, z: number): V3 => [c[0] + cs[k][0] * r, c[1] + cs[k][1] * r, z]
  const up = r / Math.max(0.1, tip - z1)
  const N = (k: number, s: number): V3 => nz([cs[k][0], cs[k][1], s])
  const T: V3 = [c[0], c[1], tip]
  for (let k = 0; k < 4; k++) {
    const l = (k + 1) % 4
    if (z1 > z0 + 0.01) {
      p.tri(P(k, z0), P(l, z0), P(l, z1), UV, UV, UV, [N(k, 0), N(l, 0), N(l, 0)])
      p.tri(P(k, z0), P(l, z1), P(k, z1), UV, UV, UV, [N(k, 0), N(l, 0), N(k, 0)])
    }
    p.tri(P(k, z1), P(l, z1), T, UV, UV, UV, [N(k, up), N(l, up), [0, 0, 1]])
  }
}

/** A crocket: a small leaf spike standing out from an edge. */
export function crock(p: Part, base: V3, out: XY, s: number) {
  const tip: V3 = [base[0] + out[0] * s * 1.3, base[1] + out[1] * s * 1.3, base[2] + s * 0.8]
  const v: XY = [-out[1], out[0]]
  const a: V3 = [base[0] + v[0] * s * 0.45, base[1] + v[1] * s * 0.45, base[2]]
  const b: V3 = [base[0] - v[0] * s * 0.45, base[1] - v[1] * s * 0.45, base[2]]
  const c: V3 = [base[0], base[1], base[2] + s * 1.1]
  tf(p, a, b, tip, [out[0], out[1], -0.6])
  tf(p, b, c, tip, [out[0] - v[0], out[1] - v[1], 0.5])
  tf(p, c, a, tip, [out[0] + v[0], out[1] + v[1], 0.5])
}

/** A knob or small finial: a four-sided double pyramid. */
export function knob(p: Part, c: XY, z: number, r: number, h = r * 2.6) {
  for (let k = 0; k < 4; k++) {
    const a = dir(90 * k), b = dir(90 * (k + 1)), m = dir(90 * k + 45)
    const A: V3 = [c[0] + a[0] * r, c[1] + a[1] * r, z + h * 0.35], B: V3 = [c[0] + b[0] * r, c[1] + b[1] * r, z + h * 0.35]
    tf(p, A, B, [c[0], c[1], z + h], [m[0], m[1], 0.6])
    tf(p, A, B, [c[0], c[1], z], [m[0], m[1], -0.6])
  }
}

/** A pinnacle: a spike; in detail with crockets up its edges and a knob finial. */
export function pin(p: Part, c: XY, hu: number, z0: number, z1: number, tip: number, D: boolean, rot = 0) {
  spike(p, c, hu, z0, z1, tip, rot)
  if (!D || tip - z1 < 2.5) return
  const r = hu * Math.SQRT2
  for (let k = 0; k < 4; k++) {
    const d = dir(rot + 45 + 90 * k)
    for (const f of [0.45]) crock(p, [c[0] + d[0] * r * (1 - f), c[1] + d[1] * r * (1 - f), z1 + (tip - z1) * f], d, Math.max(0.22, hu * 0.35))
  }
  knob(p, c, tip - hu * 0.2, Math.max(0.15, hu * 0.32))
}

/** A pier box rising into a pinnacle. */
export function pier(p: Part, c: XY, u: XY, hu: number, hv: number, z0: number, z1: number, tip: number, D: boolean) {
  obox(p, c, u, hu, hv, z0, z1, D)
  const ang = Math.atan2(u[1], u[0]) / D2R
  pin(p, c, Math.min(hu, hv) * 0.85, z1, z1 + (tip - z1) * 0.38, tip, D, ang)
}

/** An openwork flying buttress: straight coping, arched rib, two struts. */
export function openFlyer(p: Part, A: XY, B: XY, topA: number, topB: number, botA: number, botB: number, w: number) {
  const d = unit2([A[0] - B[0], A[1] - B[1]]), v: XY = [-d[1], d[0]]
  const plan = (s: number): XY => [B[0] + (A[0] - B[0]) * s, B[1] + (A[1] - B[1]) * s]
  const top = (s: number) => topB + (topA - topB) * s
  const bot = (s: number) => botB + (botA - botB) * Math.sin((s * Math.PI) / 2)
  const sec = (s: number, zt: number, zb: number, hw = w / 2): V3[] => {
    const q = plan(s)
    return [[q[0] + v[0] * hw, q[1] + v[1] * hw, zt], [q[0] - v[0] * hw, q[1] - v[1] * hw, zt], [q[0] - v[0] * hw, q[1] - v[1] * hw, zb], [q[0] + v[0] * hw, q[1] + v[1] * hw, zb]]
  }
  sweep4(p, [0, 1].map((s) => sec(s, top(s), top(s) - 0.55)), false)
  sweep4(p, [0, 0.33, 0.66, 1].map((s) => sec(s, bot(s) + 0.5, bot(s), w * 0.42)), false)
  for (const s of [0.33, 0.66]) {
    const z0 = bot(s) + 0.5, z1 = top(s) - 0.55
    if (z1 - z0 > 0.4) obox(p, plan(s), d, 0.14, w * 0.3, z0, z1, false, false)
  }
}

// ---------------------------------------------------------------------------

function build(detail: boolean) {
  const D = detail
  const dark = new Part(), stone = new Part(), roof = new Part(), win = new Part(), door = new Part(), gold = new Part()
  const parts = [dark, stone, roof, win, door, gold]
  let last = 0
  const mark = (label: string) => {
    const t = parts.reduce((s, q) => s + q.triangles, 0)
    if (process.env.DEBUG) console.log(label.padEnd(14), t - last)
    last = t
  }

  /**
   * A pointed window: a flush glass panel; in detail its tracery as bold
   * bars: mullions into `lights`, Y-forks in the head, a roundel when
   * `roundel`.
   */
  function win1(F: PF, a0: number, a1: number, z0: number, z1: number, fr: Part, lights = 2, o: { k?: number; roundel?: boolean; transom?: number } = {}) {
    const k = o.k ?? 0.8, w = a1 - a0, rise = Math.min(archRise(w, k), z1 - z0), zs = z1 - rise
    fanPlane(win, F, [[a0, z0], ...archPts(a0, a1, zs, k, D ? 3 : 2), [a1, z0]], 0.05)
    if (!D) return
    const bw = Math.min(0.11, w * 0.025 + 0.05), dd = 0.22
    const L = lights, sw = w / L
    for (let i = 1; i < L; i++) tubePath(fr, F, [[a0 + sw * i, z0], [a0 + sw * i, zs]], bw, 0, dd, false, false, false)
    // Y tracery: each mullion forks to the arch
    const fork = (am: number, half: number, zb: number) => {
      tubePath(fr, F, [[am - half, zb + rise * 0.42], [am, zb], [am + half, zb + rise * 0.42]], bw, 0, dd, false, false, false)
    }
    if (L === 2) fork((a0 + a1) / 2, w * 0.3, zs)
    if (L >= 4) {
      fork((a0 + a1) / 2, w * 0.36, zs)
      fork(a0 + sw, sw * 0.5, zs - rise * 0.05)
      fork(a1 - sw, sw * 0.5, zs - rise * 0.05)
    }
    if (o.roundel) tubePath(fr, F, circlePts((a0 + a1) / 2, zs + rise * 0.55, Math.min(w * 0.2, rise * 0.26), 10), bw, 0, dd, true)
    if (o.transom) tubePath(fr, F, [[a0, o.transom], [a1, o.transom]], bw, 0, dd, false, false, false)
  }

  /** A wimperg over a window: a gable slab, with crockets and a knob in detail. */
  function wimperg(p: Part, F: PF, a0: number, a1: number, zb: number, zt: number, d = 0.35) {
    gableSlab(p, F, a0, a1, zb, zt, 0, d)
    if (!D) return
    const t = at(F, (a0 + a1) / 2, 0, d * 0.5)
    knob(p, xy(t), zt - 0.2, Math.min(0.45, (a1 - a0) * 0.08))
    const n = Math.max(1, Math.round((zt - zb) / 3.2))
    for (let i = 1; i <= n; i++) {
      const f = i / (n + 1)
      for (const [ae, s] of [[a0, 1], [a1, -1]] as [number, number][]) {
        const q = at(F, ae + s * ((a1 - a0) / 2) * f, zb + (zt - zb) * f, d * 0.6)
        crock(p, q, unit2([F.u[0] * -s, F.u[1] * -s]), 0.32)
      }
    }
  }

  /** A portal: bronze doors under a pointed arch, archivolts, a wimperg over it. */
  function portal(p: Part, F: PF, ac: number, w: number, zTop: number, gableTop: number, depth = 1.0) {
    const a0 = ac - w / 2, a1 = ac + w / 2
    const k = 0.75, rise = archRise(w, k), zs = zTop - rise
    fanPlane(door, F, [[a0, 0], [a1, 0], ...archPts(a0, a1, zs, k, D ? 4 : 2).reverse()], 0.05)
    const ew = w / 2 + (D ? 1.5 : 1.0)
    if (D) for (let r = 0; r < 2; r++) {
      const e = 0.3 + r * 0.55
      tubePath(p, F, [[a0 - e, 0], ...archPts(a0 - e, a1 + e, zs, k, 4), [a1 + e, 0]], 0.25, 0, depth * (1 - r * 0.3))
    }
    wimperg(p, F, ac - ew, ac + ew, zs + 0.5, gableTop, 0.45)
    if (D) for (const s of [-1, 1]) pin(p, xy(at(F, ac + s * (ew + 0.3), 0, 0.45)), 0.3, zs, gableTop - 3.5, gableTop - 0.8, true)
  }

  /** A parapet along a polyline: solid, or (detail only) pierced. */
  function parapet(p: Part, pts: XY[], z: number, h: number, pierced = false) {
    if (pierced) { railing(p, pts, z, h, 0.28, true, 1.5); return }
    for (let i = 0; i < pts.length - 1; i++) ebox(p, pts[i], pts[i + 1], 0.3, z, z + h)
  }

  // =========================================================================
  // Central vessel: nave, choir and the 7/12 apse; transept vessel.
  const apseAngles = [-105, -75, -45, -15, 15, 45, 75, 105]
  const vessel: XY[] = [[XV, -HW], ...apseAngles.map((t) => apseV(t)), [XV, HW]]
  prism(stone, vessel, AISLE - 1, EAVE, false)
  box(stone, XT0, XT1, -YT, YT, 0, EAVE, false)
  {
    const ov = 0.35
    const ring: XY[] = [[XV, -HW - ov], ...apseAngles.map((t) => apseV(t, AR + ov)), [XV, HW + ov]]
    prism(stone, ring, EAVE - 0.7, EAVE, false, D)
    box(stone, XT0 - ov, XT1 + ov, -YT, YT, EAVE - 0.7, EAVE, false, D)
  }
  // the roof runs on between the towers to the back of the west gable (its end is inside the gable)
  const XR = XW + 0.8
  hipRoof(roof, [[XR, -HW - 0.35], ...apseAngles.map((t) => apseV(t, AR + 0.35)), [XR, HW + 0.35]], EAVE, [[XR, 0], AC], RIDGE)
  gableRoofY(roof, XT0 - 0.35, XT1 + 0.35, -YT + 0.6, YT - 0.6, EAVE, RIDGE)
  if (D) {
    const o = HW + 0.15
    // start inside the towers, so their ends are not on the roof's west gable
    parapet(stone, [[XV, -o], [XT0 - 0.15, -o]], EAVE, 1.0); parapet(stone, [[XT1 + 0.15, -o], [45.72, -o]], EAVE, 1.0)
    parapet(stone, [[XV, o], [XT0 - 0.15, o]], EAVE, 1.0); parapet(stone, [[XT1 + 0.15, o], [45.72, o]], EAVE, 1.0)
    parapet(stone, apseAngles.map((t) => apseV(t, AR + 0.15)), EAVE, 1.0)
    for (const s of [-1, 1]) {
      parapet(stone, [[XT0 - 0.15, s * o], [XT0 - 0.15, s * (YT - 0.4)]], EAVE, 1.0)
      parapet(stone, [[XT1 + 0.15, s * o], [XT1 + 0.15, s * (YT - 0.4)]], EAVE, 1.0)
    }
  }
  mark('vessel')

  // Clerestory windows (the glazed triforium makes them 17 m tall).
  const bayCentres = (xs: number[]) => xs.slice(0, -1).map((x, i) => [(x + xs[i + 1]) / 2, xs[i + 1] - x] as [number, number])
  for (const s of [-1, 1]) {
    for (const [xc, w] of [...bayCentres(NAVE_BAYS), ...bayCentres(CHOIR_BAYS)]) {
      win1(face([xc, s * HW], [0, s]), -(w / 2 - 1.3), w / 2 - 1.3, 26, 43.2, stone, 4)
    }
    for (const [y0, y1] of [[AW, 29.9], [29.9, YT - 1.2]]) { // split on the buttress row at 29.9, so it stands on stone
      const yc = s * (y0 + y1) / 2, w = y1 - y0
      for (const [x, n] of [[XT0, -1], [XT1, 1]] as [number, number][]) win1(face([x, yc], [n, 0]), -(w / 2 - 1.3), w / 2 - 1.3, 26, 43.2, stone, 4)
    }
  }
  for (let i = 0; i < 7; i++) {
    const a = apseV(-105 + 30 * i), b = apseV(-75 + 30 * i)
    win1(face([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dir(-90 + 30 * i)), -1.3, 1.3, 26, 43.2, stone, 2)
  }
  mark('clerestory')

  // =========================================================================
  // Aisles: the double aisles of nave and choir, the transept aisles.
  for (const s of [-1, 1]) {
    const Y = (a: number, b: number): [number, number] => (s < 0 ? [-b, -a] : [a, b])
    box(stone, XV, XA1, ...Y(HW, AW), 0, AISLE, true)
    box(stone, XA1, 45.72, ...Y(HW, AW), 0, AISLE, true)
    box(stone, XA0, XT0, ...Y(AW - 0.01, YT), 0, AISLE, true)
    box(stone, XT1, XA1, ...Y(AW - 0.01, YT), 0, AISLE, true)
    // transverse gablets over each bay (pale lead, as in the photos)
    for (const xs of [NAVE_BAYS, CHOIR_BAYS]) {
      for (let i = 0; i < xs.length - 1; i++) gableRoofY(roof, xs[i] + 0.1, xs[i + 1] - 0.1, ...Y(HW, AW + 0.3), AISLE, 23, s < 0 ? 1 : 2)
    }
    // transept aisles: ridges along y, gable at the front
    gableRoofY(roof, XA0 - 0.3, XT0, ...Y(HW, YT), AISLE, 23, 0)
    gableRoofY(roof, XT1, XA1 + 0.3, ...Y(HW, YT), AISLE, 23, 0)
    // set back from the gablets' end faces (AW + 0.3), not flush with them
    const o = s * (AW - 0.1)
    if (D) {
      parapet(stone, [[XV, o], [XA0, o]], AISLE, 0.9)
      parapet(stone, [[XA1, o], [45.72, o]], AISLE, 0.9)
    }
    for (const [xc, w] of [...bayCentres(NAVE_BAYS), ...bayCentres(CHOIR_BAYS)]) win1(face([xc, s * AW], [0, s]), -(w / 2 - 1.7), w / 2 - 1.7, 4.2, 15.2, stone, 2)
    for (const [y0, y1] of [[AW, 29.9], [29.9, YT - 0.5]]) {
      const yc = s * (y0 + y1) / 2, w = y1 - y0
      for (const [x, n] of [[XA0, -1], [XA1, 1]] as [number, number][]) win1(face([x, yc], [n, 0]), -(w / 2 - 1.6), w / 2 - 1.6, 4.2, 15.2, stone, 2)
    }
  }
  mark('aisles')

  // Chevet: ambulatory and seven radiating chapels.
  {
    const amb: XY[] = [[45.72, -AW], ...[-75, -45, -15, 15, 45, 75].map((t) => apseV(t, RM)), [45.72, AW]]
    prism(stone, amb, 0, AISLE, true)
    const inner = apseAngles.map((t) => apseV(t, AR + 0.2))
    const outer: XY[] = [[45.72, -AW], ...[-75, -45, -15, 15, 45, 75].map((t) => apseV(t, RM + 0.3)), [45.72, AW]]
    for (let i = 0; i < outer.length - 1; i++) {
      const o0 = outer[i], o1 = outer[i + 1], i0 = inner[i], i1 = inner[i + 1]
      qf(roof, [o0[0], o0[1], AISLE], [o1[0], o1[1], AISLE], [i1[0], i1[1], 25], [i0[0], i0[1], 25], [(o0[0] + o1[0] - i0[0] - i1[0]) / 2, (o0[1] + o1[1] - i0[1] - i1[1]) / 2, 9])
    }
    for (const phi of [-90, -60, -30, 0, 30, 60, 90]) {
      const q = apseV(phi, RM + RCH * Math.cos(67.5 * D2R))
      const ring = [-112.5, -67.5, -22.5, 22.5, 67.5, 112.5].map((t) => [q[0] + RCH * Math.cos((phi + t) * D2R), q[1] + RCH * Math.sin((phi + t) * D2R)] as XY)
      prism(stone, ring, 0, AISLE, false)
      const ringO = ring.map((p) => [q[0] + (p[0] - q[0]) * 1.07, q[1] + (p[1] - q[1]) * 1.07] as XY)
      if (D) prism(stone, ringO, AISLE - 0.6, AISLE, false, true)
      hipRoof(roof, ringO, AISLE, [q], 24.5)
      for (const t of [-45, 0, 45]) {
        const m: XY = [q[0] + RCH * Math.cos(22.5 * D2R) * Math.cos((phi + t) * D2R), q[1] + RCH * Math.cos(22.5 * D2R) * Math.sin((phi + t) * D2R)]
        win1(face(m, dir(phi + t)), -1.05, 1.05, 4.5, 15.2, stone, 2)
      }
      // small buttresses with pinnacles at the chapel's corners
      if (D) for (const t of [-67.5, -22.5, 22.5, 67.5]) {
        const c: XY = [q[0] + (RCH + 0.5) * Math.cos((phi + t) * D2R), q[1] + (RCH + 0.5) * Math.sin((phi + t) * D2R)]
        pier(stone, c, dir(phi + t), 0.55, 0.45, 0, AISLE + 0.5, AISLE + 5.5, false)
      }
    }
  }
  mark('chevet')

  // =========================================================================
  // Flying buttresses: wall pier, middle pier, outer pier; two spans.
  function buttressSet(W: XY, d: XY, midOff: number, outOff: number | null, hv = 0.9) {
    const P = (s: number): XY => [W[0] + d[0] * s, W[1] + d[1] * s]
    const ang = Math.atan2(d[1], d[0]) / D2R
    // wall buttress with its pinnacle above the eaves
    if (D) obox(stone, P(0.5), d, 0.5, hv, AISLE + 4, EAVE - 0.7, false, false)
    pin(stone, P(0.6), 0.55, EAVE - 0.7, EAVE + 2.6, EAVE + 7.5, D, ang)
    // middle pier, up out of the aisle roof
    pier(stone, P(midOff), d, 0.9, 0.9, AISLE, 40.5, 51, D)
    const wallA = P(D ? 0.9 : -0.1), midA = P(midOff - 0.9), midB = P(midOff + 0.9)
    if (D) {
      openFlyer(stone, wallA, midA, EAVE - 1.0, 39.6, EAVE - 3.2, 36.8, 0.8)
      flyer(stone, wallA, midA, 37.0, 33.0, 35.0, 30.8, 0.7, false, 2)
    } else flyer(stone, wallA, midA, EAVE - 1.4, 39.0, EAVE - 4.6, 34.5, 0.9, false, 1)
    if (outOff === null) return
    const po = P(outOff)
    pier(stone, po, d, 2.0, 1.2, 0, 38, 50.5, D)
    const outA = P(outOff - 2.0)
    if (D) {
      openFlyer(stone, midB, outA, 38.8, 36.2, 36.8, 33.8, 0.75)
      flyer(stone, midB, outA, 32.8, 29.6, 30.8, 27.4, 0.7, false, 2)
    } else flyer(stone, midB, outA, 38.4, 35.5, 33.5, 29.5, 0.85, false, 1)
  }
  for (const s of [-1, 1]) {
    for (const x of [...NAVE_BAYS.slice(1, -1), ...CHOIR_BAYS.slice(1)]) buttressSet([x, s * HW], [0, s], MID - HW, AW + 2.0 - HW)
    // transept: rows at y ±13.6 and ±21.6 rise out of the aisle roofs; ±29.9 stands on the ground
    for (const y of D ? [13.6, 21.6, 29.9] : [29.9]) {
      const inAisle = y < AW
      for (const [x, n] of [[XT0, -1], [XT1, 1]] as [number, number][]) {
        const W: XY = [x, s * y], d: XY = [n, 0]
        const P = (o: number): XY => [W[0] + d[0] * o, W[1] + d[1] * o]
        if (D) obox(stone, P(0.5), d, 0.5, 0.9, AISLE + 4, EAVE - 0.7, false, false)
        pin(stone, P(0.6), 0.55, EAVE - 0.7, EAVE + 2.6, EAVE + 7.5, D, n < 0 ? 180 : 0)
        const off = (n < 0 ? XT0 - XA0 : XA1 - XT1) + (inAisle ? -1.6 : 1.6)
        if (inAisle) pier(stone, P(off), d, 0.9, 0.9, AISLE, 40.5, 51, D)
        else pier(stone, P(off), d, 2.0, 1.2, 0, 40.5, 51, D)
        const ho = inAisle ? 0.9 : 2.0
        if (D) {
          openFlyer(stone, P(0.9), P(off - ho), EAVE - 1.0, 39.6, EAVE - 3.2, 36.8, 0.8)
          flyer(stone, P(0.9), P(off - ho), 37.0, 33.0, 35.0, 30.8, 0.7, false, 2)
        } else flyer(stone, P(-0.1), P(off - ho), EAVE - 1.4, 39.0, EAVE - 4.6, 34.5, 0.9, false, 1)
      }
    }
  }
  for (const t of [-75, -45, -15, 15, 45, 75]) buttressSet(apseV(t), dir(t), RM - AR, RM + 2 * RCH * Math.cos(67.5 * D2R) + 2.4 - AR, 0.65) // narrower: clear of the apse windows
  mark('buttresses')

  // =========================================================================
  // Transept fronts (north and south).
  for (const s of [-1, 1]) {
    const F = face([XTC, s * YT], [0, s])
    gableSlab(stone, F, -(XTC - XT0) - 0.6, XTC - XT0 + 0.6, EAVE - 0.5, 66, -0.6, 0.5, true)
    if (D) {
      win1({ ...F, o: add(F.o, F.n, 0.5) }, -2.6, 2.6, 49, 59, stone, 2, { k: 0.6 })
      parapet(stone, [xy(at(F, -7.6, 0, 0.35)), xy(at(F, 7.6, 0, 0.35))], 44.6, 1.1, true)
    } else win1({ ...F, o: add(F.o, F.n, 0.5) }, -2.4, 2.4, 49, 58, stone, 2, { k: 0.6 })
    knob(stone, xy(at(F, 0, 0, 0)), 65.4, 0.8, 4.6)
    // flanking turrets with tall pinnacles, and corner buttresses at the aisle ends
    for (const x of [XT0 - 0.4, XT1 + 0.4]) pier(stone, [x, s * (YT + 0.4)], [1, 0], 1.3, 1.3, 0, 58, 69.5, D)
    for (const x of [XA0 - 0.9, XA1 + 0.9]) pier(stone, [x, s * (YT + 0.3)], [1, 0], 1.3, 1.6, 0, 42, 53, D)
    // aisle ends: a screen wall rising above the aisle roofs to a gallery, door and window
    for (const [x0, x1] of [[XA0, XT0], [XT1, XA1]]) {
      const Fa = face([(x0 + x1) / 2, s * YT], [0, s])
      box(stone, x0, x1, s < 0 ? -YT - 0.3 : YT - 1.5, s < 0 ? -YT + 1.5 : YT + 0.3, AISLE - 0.5, 28, true)
      if (D) parapet(stone, [[x0, s * (YT + 0.15)], [x1, s * (YT + 0.15)]], 28, 1.0, true)
      portal(stone, { ...Fa, o: add(Fa.o, Fa.n, 0.3) }, 0, 3.0, 9.5, 15.5, 0.8)
      win1({ ...Fa, o: add(Fa.o, Fa.n, 0.3) }, -2.3, 2.3, 17.0, 27.0, stone, 2)
    }
    // the great window with a rose in its head, and the main portal
    win1(F, -5.6, 5.6, 20.5, 43.5, stone, 4, { roundel: true, transom: 30 })
    portal(stone, F, 0, 5.0, 14.0, 21.5, 1.2)
  }
  mark('transept')

  // =========================================================================
  // Ridge turret over the crossing: lead octagon, needle, gilt star.
  {
    const c: XY = [XTC, 0], ap = 2.2, r8 = ap / Math.cos(Math.PI / 8)
    lathe(roof, c[0], c[1], [[r8, 56], [r8, 78], [r8 + 0.3, 78.6], [r8 * 0.95, 80.5], [0.12, 104.6]], 8, Math.PI / 8)
    for (let i = 0; i < 8; i++) {
      const t = 22.5 + 45 * i
      if (D || i % 2 === 0) pin(roof, [c[0] + (r8 + 0.15) * Math.cos(t * D2R), c[1] + (r8 + 0.15) * Math.sin(t * D2R)], 0.28, 61, 79, 85.5, D)
      const tm = t + 22.5
      const F = face([c[0] + ap * Math.cos(tm * D2R), c[1] + ap * Math.sin(tm * D2R)], dir(tm))
      win1(F, -0.6, 0.6, 65.5, 77, roof, 1)
      if (D) wimperg(roof, F, -0.85, 0.85, 77, 81.5, 0.2)
    }
    if (D) for (const f of [0.25, 0.5]) {
      const z = 80.5 + (104.6 - 80.5) * f, r = r8 * 0.95 + (0.12 - r8 * 0.95) * f
      lathe(roof, c[0], c[1], [[r - 0.05, z - 0.4], [r + 0.25, z], [r - 0.05, z + 0.4]], 8, Math.PI / 8)
    }
    bar(gold, [c[0], c[1], 104.2], [c[0], c[1], 106.4], 0.22, 0.22)
    for (let i = 0; i < 4; i += D ? 1 : 2) {
      const t = (Math.PI / 4) * i
      bar(gold, [c[0] - Math.cos(t) * 1.3, c[1], 107.6 - Math.sin(t) * 1.3], [c[0] + Math.cos(t) * 1.3, c[1], 107.6 + Math.sin(t) * 1.3], 0.4, 0.35)
    }
  }
  mark('turret')

  // =========================================================================
  // West towers.
  for (const sy of [-1, 1]) {
    const c: XY = [TX, sy * TY]
    box(dark, c[0] - TH, c[0] + TH, c[1] - TH, c[1] + TH, 0, S2, false)
    for (const z of [S1, S2]) box(dark, c[0] - TH - 0.4, c[0] + TH + 0.4, c[1] - TH - 0.4, c[1] + TH + 0.4, z - 0.6, z + 0.3, true, D)
    box(dark, c[0] - H3, c[0] + H3, c[1] - H3, c[1] + H3, S2, S3, false)
    box(dark, c[0] - H3 - 0.4, c[0] + H3 + 0.4, c[1] - H3 - 0.4, c[1] + H3 + 0.4, S3 - 0.6, S3 + 0.4, true, D)
    if (D) parapet(stone, [[c[0] - H3 - 0.2, c[1] - H3 - 0.2], [c[0] + H3 + 0.2, c[1] - H3 - 0.2], [c[0] + H3 + 0.2, c[1] + H3 + 0.2], [c[0] - H3 - 0.2, c[1] + H3 + 0.2], [c[0] - H3 - 0.2, c[1] - H3 - 0.2]], S3 + 0.4, 1.1)

    for (const n of [[-1, 0], [1, 0], [0, -1], [0, 1]] as XY[]) {
      const F1 = face([c[0] + n[0] * TH, c[1] + n[1] * TH], n)
      const F3 = face([c[0] + n[0] * H3, c[1] + n[1] * H3], n)
      const isWest = n[0] < 0, isEast = n[0] > 0, isInner = n[1] === -sy
      const innerA = isWest ? (sy > 0 ? 1 : -1) : 0
      // buttresses: two at the corners and one in the middle, stepping back at each stage
      for (const a of [-TH + 1.0, 0, TH - 1.0]) {
        const corner = a !== 0
        if ((isInner || isEast) && !corner) continue
        const steps: [number, number, number][] = [[0, S1, 2.4], [S1, S2, 1.7], [S2, S3 - 2.5, 1.0]]
        for (const [z0, z1, pr] of steps) {
          if ((isInner || isEast) && z0 < S2) continue
          const base = z0 >= S2 ? F3 : F1
          const aa = z0 >= S2 ? (corner ? Math.sign(a) * (H3 - 0.9) : 0) : a
          const hw = corner ? 1.0 : 1.2
          const q = at(base, aa, 0, pr / 2)
          obox(dark, xy(q), [base.u[0], base.u[1]], hw, pr / 2, z0, z1 - 0.2, false)
          if (D) {
            const g = face(xy(at(base, aa, 0, pr)), [base.n[0], base.n[1]])
            gableSlab(stone, g, -hw, hw, z1 - 1.6, z1 + 1.4, -pr, 0.2, false, true)
          }
          // the pinnacles stand clear of the next stage's buttress faces (0.15 m or more)
          const pq = z0 === 0 ? at(base, aa, 0, pr / 2 + 0.25) : z0 === S1 ? at(base, aa, 0, 1.1) : q
          if (D || z0 >= S2 || (z0 >= S1 && corner)) pin(stone, xy(pq), z0 === S1 ? 0.4 : 0.5, z1 - 0.2, z1 + 2.0, z1 + (z0 >= S2 ? 9 : 6.5), D)
        }
      }
      // stage 1: portal in the inner bay of the west face, a tall blind window in the outer bay
      if (isWest) {
        portal(stone, F1, innerA * 5.25, 3.8, 14.5, 21.5, 1.0)
        win1(F1, -innerA * 5.25 - 1.8, -innerA * 5.25 + 1.8, 3, 17, stone, 2)
        wimperg(stone, F1, -innerA * 5.25 - 2.4, -innerA * 5.25 + 2.4, 16.2, 22.5)
      }
      // stage 2: two lancets under wimpergs (the inner and east faces are hidden by the aisles)
      if (!isInner && !isEast) for (const a of [-5.25, 5.25]) {
        win1(F1, a - 2.0, a + 2.0, 22.5, 42.0, stone, 2)
        wimperg(stone, F1, a - 2.6, a + 2.6, 40.5, 47.5)
      }
      // stage 3: one big lancet under a tall wimperg
      win1(F3, -2.9, 2.9, 49, 67.5, stone, 2, { k: 0.75 })
      wimperg(stone, F3, -3.7, 3.7, 65.5, 79.5, 0.45)
    }
    // pinnacle clusters at the corners of the square stage
    for (const [ax, ay] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]) {
      const q: XY = [c[0] + ax * (H3 - 1.5), c[1] + ay * (H3 - 1.5)]
      pier(dark, q, [1, 0], 1.4, 1.4, S3, 81, 94, D)
      for (const [bx, by] of [[ax, 0], [0, ay]] as XY[]) {
        const r: XY = [q[0] + bx * 0.3 - (by ? ax * 2.8 : 0), q[1] + by * 0.3 - (bx ? ay * 2.8 : 0)]
        if (D) pin(stone, r, 0.55, S3, 79, 86, D)
      }
    }

    // octagon with a lancet and wimperg on each face, pinnacles at its corners
    const r8 = OA / Math.cos(Math.PI / 8), rs = SA / Math.cos(Math.PI / 8)
    lathe(dark, c[0], c[1], [[r8, S3], [r8, OCT - 1.0], [r8 + 0.4, OCT - 1.0], [r8 + 0.4, OCT], [rs, OCT]], 8, Math.PI / 8)
    for (let i = 0; i < 8; i++) {
      const tm = 45 * i
      const F = face([c[0] + OA * Math.cos(tm * D2R), c[1] + OA * Math.sin(tm * D2R)], dir(tm))
      win1(F, -1.75, 1.75, 78, 96, stone, 2)
      wimperg(stone, F, -2.4, 2.4, 94.5, 106, 0.6) // 0.23 m proud of the ledge at OCT - 1
      const tv = tm + 22.5
      pier(dark, [c[0] + (r8 + 0.3) * Math.cos(tv * D2R), c[1] + (r8 + 0.3) * Math.sin(tv * D2R)], dir(tv), 0.85, 0.7, S3, 101, 111, D)
    }

    // the openwork spire
    const tipR = 0.35
    const ridge = (f: number) => rs + (tipR - rs) * f
    const zf = (f: number) => OCT + (SPIRE - OCT) * f
    if (!D) {
      lathe(dark, c[0], c[1], [[rs, OCT], [tipR, SPIRE], [0, SPIRE]], 8, Math.PI / 8)
      for (const f of [0.33]) lathe(stone, c[0], c[1], [[ridge(f) - 0.1, zf(f) - 0.6], [ridge(f) + 0.35, zf(f)], [ridge(f) - 0.1, zf(f) + 0.6]], 8, Math.PI / 8)
    } else openSpire(dark, stone, c, rs, tipR, OCT, SPIRE)
    const nk = D ? 9 : 0
    for (let i = 0; i < 8; i++) {
      const t = 22.5 + 45 * i, dg = dir(t)
      for (let k = 1; k <= nk; k++) {
        const f = (k - 0.4) / (nk + 0.4)
        crock(stone, [c[0] + dg[0] * ridge(f), c[1] + dg[1] * ridge(f), zf(f)], dg, D ? 0.8 : 1.1)
      }
    }
    kreuzblume(dark, c, SPIRE - 0.5, TOP, D)
  }
  mark('towers')

  // West front: the centre bay between the towers.
  {
    const xf = XW + 0.6
    box(dark, xf, X_TE, -TY + TH, TY - TH, 0, 46.5, false)
    const F = face([xf, 0], [-1, 0])
    portal(stone, F, 0, 5.6, 16.0, 26.5, 1.4)
    win1(F, -3.7, 3.7, 27.5, 45.0, stone, 4, { roundel: true })
    // the gable spans the gap between the third stages (±6.5) on an upright foot, so its rakes stay
    // 0.5 m or more above the nave roof, which now runs on between the towers behind it
    gableSlab(dark, F, -(TY - H3), TY - H3, 48.5, 63.0, -1.0, 0.6, true)
    box(dark, xf - 0.6, xf + 1.0, -(TY - H3), TY - H3, 46.0, 48.5, false)
    win1({ ...F, o: add(F.o, F.n, 0.6) }, -1.7, 1.7, 49.0, 57.5, stone, 2, { k: 0.6 })
    knob(stone, xy(at(F, 0, 0, 0)), 62.6, 0.9, 5.4)
    if (D) parapet(stone, [[xf - 0.7, -TY + TH], [xf - 0.7, TY - TH]], 45.2, 1.1, true)
  }
  mark('westfront')

  const lit = (base: number) => (_p: V3, n: V3) => (n[2] > 0.7 ? 0.45 : base)
  return [
    { part: dark, material: { ...finish('cologne-dark-stone', 0x5a544b), floodlight: lit(1) } },
    { part: stone, material: { ...finish('cologne-stone', 0x857b6c), floodlight: lit(1) } },
    { part: roof, material: { ...finish('cologne-lead', 0xbcc3c8), floodlight: (_p: V3, n: V3) => (n[2] > 0.2 ? 0.6 : 0.8) } },
    // stained glass: dark at night, as the night photo shows (the stone is floodlit, the windows are not lit from inside)
    { part: win, material: { name: 'glass', color: 0x64798a, roughness: 0.35 } },
    { part: door, material: finish('cologne-bronze', 0x6f6553) },
    { part: gold, material: { ...finish('cologne-gilt', 0xcfae5c), floodlight: lit(0.9) } },
  ]
}

/**
 * The cross-flower (Kreuzblume) that tops each spire: a stem, a ring of
 * four leaves, and a knob with a smaller flower above.
 */
function kreuzblume(p: Part, c: XY, z0: number, z1: number, detail: boolean) {
  const h = z1 - z0, r = h * 0.2
  // a neck down into the spire's tip, so the flower stands on it and is closed below
  lathe(p, c[0], c[1], [[0.3, z0 - 0.7], [r * 0.55, z0], [r * 0.45, z0 + h * 0.3], [r * 0.75, z0 + h * 0.36], [r * 0.35, z0 + h * 0.44], [r * 0.3, z0 + h * 0.72], [r * 0.5, z0 + h * 0.8], [0, z1]], detail ? 8 : 4, Math.PI / 4)
  const arm = h * 0.26
  if (!detail) for (const d of [[1, 0], [0, 1]] as XY[]) bar(p, [c[0] - d[0] * arm, c[1] - d[1] * arm, z0 + h * 0.38], [c[0] + d[0] * arm, c[1] + d[1] * arm, z0 + h * 0.38], h * 0.1, h * 0.09)
  if (detail) for (const d of [[1, 0], [0, 1], [-1, 0], [0, -1]] as XY[]) {
    const z = z0 + h * 0.34
    bar(p, [c[0] + d[0] * r * 0.4, c[1] + d[1] * r * 0.4, z], [c[0] + d[0] * arm, c[1] + d[1] * arm, z + h * 0.1], h * 0.1, h * 0.08)
    if (detail) bar(p, [c[0] + d[0] * r * 0.2, c[1] + d[1] * r * 0.2, z0 + h * 0.76], [c[0] + d[0] * arm * 0.55, c[1] + d[1] * arm * 0.55, z0 + h * 0.83], h * 0.06, h * 0.05)
  }
}

/**
 * An openwork octagonal spire: eight ribs, bands between the tiers, and
 * between them thin panels each pierced by a round opening, drawn on both
 * sides so the hollow inside shows through.
 */
function openSpire(p: Part, rib: Part, c: XY, r0: number, r1: number, z0: number, z1: number) {
  const N = 8, rot = Math.PI / 8
  const R = (f: number) => r0 + (r1 - r0) * f, Z = (f: number) => z0 + (z1 - z0) * f
  const corner = (i: number, f: number): V3 => {
    const t = rot + (2 * Math.PI * i) / N
    return [c[0] + R(f) * Math.cos(t), c[1] + R(f) * Math.sin(t), Z(f)]
  }
  for (let i = 0; i < N; i++) bar(p, corner(i, 0), corner(i, 1), 0.6, 0.6)
  const bands = [0, 0.1, 0.2, 0.31, 0.42, 0.54, 0.66, 0.78, 0.9]
  for (const f of bands.slice(1)) lathe(rib, c[0], c[1], [[R(f) - 0.15, Z(f) - 0.45], [R(f) + 0.22, Z(f)], [R(f) - 0.15, Z(f) + 0.45]], 8, rot)
  // the top tier is solid
  lathe(p, c[0], c[1], [[R(0.9), Z(0.9)], [R(1), Z(1)], [0, Z(1)]], 8, rot)
  for (let b = 0; b < bands.length - 1; b++) {
    const fa = bands[b], fb = bands[b + 1]
    for (let i = 0; i < N; i++) {
      const A = corner(i, fa), B = corner(i + 1, fa), C = corner(i + 1, fb), Dd = corner(i, fb)
      const ctr = cen(A, B, C, Dd)
      const tm = rot + (2 * Math.PI * (i + 0.5)) / N
      const out: V3 = [Math.cos(tm), Math.sin(tm), (r0 - r1) / (z1 - z0)]
      const inn: V3 = [-out[0], -out[1], -out[2]]
      const wTop = Math.hypot(C[0] - Dd[0], C[1] - Dd[1]), h = Math.hypot(Dd[0] - A[0], Dd[1] - A[1], Dd[2] - A[2])
      const rad = Math.min(wTop * 0.4, h * 0.34)
      const M = 8
      const quad = [A, B, C, Dd]
      const outline: V3[] = []
      for (let e = 0; e < 4; e++) for (let k = 0; k < 2; k++) {
        const P0 = quad[e], P1 = quad[(e + 1) % 4], s = k / 2
        outline.push([P0[0] + (P1[0] - P0[0]) * s, P0[1] + (P1[1] - P0[1]) * s, P0[2] + (P1[2] - P0[2]) * s])
      }
      const ex = nz(sub(B, A)), ey0 = sub(Dd, A)
      const exd = ey0[0] * ex[0] + ey0[1] * ex[1] + ey0[2] * ex[2]
      const ey = nz([ey0[0] - ex[0] * exd, ey0[1] - ex[1] * exd, ey0[2] - ex[2] * exd])
      // hole points at the outline points' angles (corners at 45°, mid-edges at 90°)
      const hole: V3[] = outline.map((q) => {
        const v = sub(q, ctr)
        const a = Math.atan2(v[0] * ey[0] + v[1] * ey[1] + v[2] * ey[2], v[0] * ex[0] + v[1] * ex[1] + v[2] * ex[2])
        const aa = Math.round(a / (Math.PI / 4)) * (Math.PI / 4)
        return [ctr[0] + rad * (Math.cos(aa) * ex[0] + Math.sin(aa) * ey[0]), ctr[1] + rad * (Math.cos(aa) * ex[1] + Math.sin(aa) * ey[1]), ctr[2] + rad * (Math.cos(aa) * ex[2] + Math.sin(aa) * ey[2])]
      })
      for (let k = 0; k < M; k++) {
        const l = (k + 1) % M
        qf(p, outline[k], outline[l], hole[l], hole[k], out)
        qf(p, outline[k], outline[l], hole[l], hole[k], inn)
      }
    }
  }
}

if (import.meta.main) {
  const extras = { name: 'Cologne Cathedral', source: 'generators/cologne-cathedral.ts' }
  const nl = !!process.env.NOLIMIT
  await writeModel('cologne-cathedral.glb', 'Cologne Cathedral', build(false), nl ? 1e9 : 6500, nl ? 1e9 : 255_000, extras)
  await writeModel('cologne-cathedral.detail.glb', 'Cologne Cathedral', build(true), nl ? 1e9 : 40_000, nl ? 1e9 : 1536 * 1024, extras)
}
