/**
 * Seville Cathedral (Catedral de Santa María de la Sede) with the Giralda,
 * procedural, CC0-1.0, no textures.
 * bun generators/seville-cathedral.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/seville-cathedral.glb, the low model: the five-aisled Gothic hall
 *   church as its real stepped masses (aisle terraces 25.4 m, nave and
 *   transept clerestory 36 m, the crossing cimborio 42 m with its four
 *   corner pinnacles to 49 m), buttresses and pinnacles round every roof
 *   edge, solid flying buttresses over the aisles, the west frontispiece
 *   with its three portals, the south transept front with its rose, the
 *   Renaissance Capilla Real (square body, low dome, lantern, apse and its
 *   two turrets), the Sacristía Mayor dome, the oval chapter house, the
 *   Sagrario church with its dome, the tiled ranges and stepped merlons of
 *   the Patio de los Naranjos and the Puerta del Perdón, and the Giralda:
 *   the Almohad brick shaft with its sebka panels as real recessed panels,
 *   the paired windows of the centre column, the belfry with five arches a
 *   side, the terrace of the azucenas (corner jars), the clock and star
 *   stages, the round stage, the tinaja and the Giraldillo.
 * - models/seville-cathedral.detail.glb: the same, with the sebka lozenge
 *   lattice and the interlaced-arch frieze on the Giralda, the belfry
 *   columns and balustrades, pierced balustrades on every terrace, window
 *   frames and tracery, open flyers, crocketed pinnacles, the portal
 *   wimpergs and archivolts.
 *
 * Frame: built turned to the church's axis. The nave walls (OSM
 * way/378332106, way/378332102) run at 84.7° true, so the placement bearing
 * is 354.7: +x is the axis towards the Capilla Real (east), +y liturgical
 * north, z up, metres. Origin = area centroid of the OSM outline
 * relation/5641600 (outer ring less its two courtyards): lng -5.993158,
 * lat 37.385832.
 *
 * Evidence
 * - OSM relation/5641600 (building=cathedral, height 49) and its
 *   building:parts, all used for plan and heights: aisle terraces
 *   way/378332092, 378332094, 378737971, 378737972 (25.4); nave
 *   way/378332106, 378332102 and transept way/378332103, 378332104 (36);
 *   crossing way/378332093 (42) with its edge strips way/378737974, 976,
 *   977, 978 (43.4) and corner pinnacles way/378737964, 965, 966, 968 (49,
 *   pyramidal); west frontispiece way/378332099 (24.4) and corner chapels
 *   way/378332109, 378332110 (20); Capilla Real way/929659944,
 *   378332105 (32), dome way/378538894 (32–37), lantern way/378538897,
 *   378538890 (34–41.4), apse way/378737970 (25.4, dome), side bodies
 *   way/378737969, 378332100 (18), turrets way/378737980, 378737981 (40,
 *   pyramidal); north porch (Puerta de la Concepción) way/378926437 (27);
 *   south-west annex way/378332095 (9.8, see doubts); south-east annex
 *   way/378538911 (12) and way/378538934 (20); Sacristía Mayor dome
 *   way/378538901 (20.6–28.8) and lantern way/378538887 (28.8–33); chapter
 *   house way/378538907 (oval, dome 12–15) and lantern way/378538882
 *   (18.6); Sagrario way/928784394 (25.4), its dome way/378332108
 *   (25.4–32), drum way/378332098 (32–36.8) and lantern way/378332096 (to
 *   43); Patio de los Naranjos ranges way/378737975, 378737985,
 *   378737983, 378737984 (16, gabled) and the Puerta del Perdón
 *   way/378737982 (24); the Giralda way/310065910 and its stages
 *   way/378015533 (0–60.45), 378015536 (60.45–65.3), 378015535
 *   (65.3–74.4), 378015534 (74.4–81, round), 378015537 (81–87).
 * - Published (es.wikipedia "Giralda", after Almagro Gorbea 2007): the
 *   Almohad shaft 50.85 m high on a 13.5 m square (13.61 in Falcón 1989);
 *   the bell stage to 60.45; the terrace of the azucenas to 65.30; the
 *   clock stage 6.8 m square to 74.40; the round stage of the carambolas,
 *   4.5 m across, to 81.00; the penacho to 87.00; with the Giraldillo
 *   94.69 m. The Giraldillo is 3.5 m, 7.5 m with its pedestal; the tinaja
 *   (bronze ball) 1.45 m across. The often-quoted 104 m is not used.
 * - Commons daylight photos (EVIDENCE):
 *   "Seville Cathedral.jpg" (Paul VanDerWerf, CC BY 2.0: the east side
 *     from the south-east, the annex, Capilla Real and Giralda),
 *   "Seville April 2019-11.jpg" (Alvesgaspar, CC BY-SA 4.0: the Giralda
 *     square-on from the east with the Capilla Real; the main source for
 *     the Giralda's stages, panels and windows, scaled from the 50.85 m
 *     shaft),
 *   "CATEDRAL DE SEVILLA.jpg" (Pepe Gadeiras, CC BY-SA 4.0: the south side
 *     from the south-west, the annex, aisle windows, the transept front),
 *   "Catedral desde Av.Constitucion.JPG" (Orangetree3, CC BY-SA 3.0: the
 *     west front from the south-west),
 *   "View of roof of Cathedral from Giralda of Seville on March 9 2017.jpg"
 *     (Tim Adams, CC BY 3.0: clerestory windows, pierced balustrades,
 *     pinnacles, flyers, stair turrets),
 *   "Catedral de Sevilla desde Torre del Oro (1).jpg" (Gzzz, CC BY-SA 4.0:
 *     the whole church from the south-west, far),
 *   "Catedral Giralda e Iglesia del Salvador.jpg" (Takashi Kurita,
 *     CC BY-SA 4.0: the whole church from the north),
 *   "5.1 Fachada Oeste de la Catedral de Sevilla. Sevilla..JPG" (Roberto
 *     Chamoso G, CC BY-SA 3.0 es: the Sagrario's west front),
 *   "Puerta del Perdón, Catedral de Sevilla, Sevilla, España, 2015-12-06,
 *     DD 90.JPG" (Diego Delso, CC BY-SA 4.0: the stepped merlons),
 *   "Plaza Virgen de los Reyes, Seville, Spain - Sep 2009.jpg" (Diliff,
 *     CC BY-SA 3.0: floodlit at night).
 *
 * Estimated from the photos: bay rhythm (5 bays west of the crossing, 3
 * east, from the OSM part lengths); aisle windows 13–23 m, clerestory
 * windows 27.5–34.5; buttress pinnacles to 33, flyer piers to 36.5;
 * portal heights; the Giralda's panels (24.9–45.4 m, two stacked per
 * side), its centre-column windows and its frieze (45.4–50.85).
 *
 * Colours: the cathedral's sandstone is a warm honey (every daylight
 * photo), pulled to the palette's lightness 0xe3cca4; the roof terraces
 * weathered grey-brown 0xbcae98 (roof photo); the Giralda's brick a pinker
 * ochre 0xd8ae8a (Alvesgaspar, VanDerWerf); tiled roofs terracotta;
 * bronze for the Giraldillo and the doors.
 *
 * Night: the cathedral and the Giralda are floodlit (Diliff): stone and
 * brick carry _FLOODLIGHT. The windows are dark in the night photo, so the
 * slate window panels are named `glass` (stays dark), not `window`.
 *
 * Doubts: OSM gives the south-west annex 9.8 m; the Gadeiras photo makes
 * it about 11 m and 11 is used. OSM gives the south-east annex 12 m, but
 * the VanDerWerf photo shows its east front as high as the aisle walls
 * (about 21 m, scaled from people at its foot), so it is built at 20 like
 * way/378538934. The Giralda follows Almagro Gorbea's survey (94.69 m),
 * not the 104 m often quoted; the stage between the belfry and the round
 * stage is drawn as two arched stages as the Alvesgaspar photo shows. The
 * north side is seen only from far (Kurita). The courtyards' inner walls and the chapels' small roofs are
 * merged into the terrace masses. Tracery, crockets and sculpture are
 * simplified; the many small pinnacles are reduced to the ones on the
 * buttress lines.
 *
 * Fix pass (flicker, floating, open faces): the domes of the Capilla Real
 * and the Sacristía are closed on top with their lanterns standing on them,
 * the Sacristía dome on its roof (it hung 0.4 m clear), the Giralda's round
 * stage closed under the tinaja; the oculi and annex windows, the Sagrario's
 * west windows, the Puerta del Nacimiento and the south body's east window
 * on their real (skewed) walls; in detail the Puerta de la Asunción on the
 * back of the frontispiece's recess (it hung across its mouth); the west
 * front's pinnacle shafts 0.15 m proud of it; no frontispiece parapet inside
 * the aisle wall; the south transept front built down to the ground (it hung
 * open below 24.4 m); the patio's outer walls from the ground (their
 * parapets overhung the ranges, and nothing north of the east range); the
 * Giralda's and the stages' cornices, the detail rails and solid parapets
 * closed underneath; the Perdón's merlons inside its top; the chapter
 * house's lantern on a flat cap; the low model's north porch portal on the
 * porch's front (it was inside it). The ground rises about 2.5 m to the
 * east and south-east (Mapterhorn z15, a real slope): the portals' doors
 * and everything above them start on the street at each (`portal`'s z0:
 * Príncipe 1.85, Concepción 1.4, Bautismo 1.0, Asunción 0.7, Nacimiento
 * 0.65, Perdón 1.35); from y = 0 the map's ground buried their feet. The
 * kit's exports are unchanged.
 *
 * Exports the small kit (cprism, wallFace, merlonRow, stepMerlon) that
 * seville-plaza-de-espana.ts, cordoba-mezquita.ts and granada-alhambra.ts
 * import; merge this generator first.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { earcut } from './dc-national-cathedral'
import {
  archPts, at, bar, box, circlePts, ebox, fanPlane, flyer, lancet, lathe, obox, pf, pinnacle, prism, qf, railing, rose,
  stoneLight, sweep4, tf, tubePath, writeModel, type P2, type PF, type XY,
} from './prague-st-vitus-cathedral'

// ===========================================================================
// Kit (exported)

const area2 = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)

/** The ring offset by d (positive = inward), for simple polygons. */
export function insetRing(ring: XY[], d: number): XY[] {
  const s = area2(ring) > 0 ? 1 : -1
  const n = ring.length
  const lines = ring.map((a, i) => {
    const b = ring[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    const nx = (-(b[1] - a[1]) / L) * s, ny = ((b[0] - a[0]) / L) * s // inward normal
    return { a: [a[0] + nx * d, a[1] + ny * d] as XY, dir: [(b[0] - a[0]) / L, (b[1] - a[1]) / L] as XY }
  })
  return ring.map((_, i) => {
    const l0 = lines[(i - 1 + n) % n], l1 = lines[i]
    const den = l0.dir[0] * l1.dir[1] - l0.dir[1] * l1.dir[0]
    if (Math.abs(den) < 1e-6) return l1.a
    const t = ((l1.a[0] - l0.a[0]) * l1.dir[1] - (l1.a[1] - l0.a[1]) * l1.dir[0]) / den
    return [l0.a[0] + l0.dir[0] * t, l0.a[1] + l0.dir[1] * t] as XY
  })
}

/** A prism whose top edge carries a 45° chamfer of c (the bevel STYLE.md asks for). */
export function cprism(p: Part, ring: XY[], z0: number, z1: number, c = 0.4, bot = false) {
  if (c <= 0) { prism(p, ring, z0, z1, true, bot); return }
  prism(p, ring, z0, z1 - c, false, bot)
  const inner = insetRing(ring, c), s = area2(ring) > 0 ? 1 : -1
  for (let i = 0; i < ring.length; i++) {
    const j = (i + 1) % ring.length, a = ring[i], b = ring[j]
    const h: V3 = [s * (b[1] - a[1]), -s * (b[0] - a[0]), Math.hypot(b[0] - a[0], b[1] - a[1])]
    qf(p, [a[0], a[1], z1 - c], [b[0], b[1], z1 - c], [inner[j][0], inner[j][1], z1], [inner[i][0], inner[i][1], z1], h)
  }
  for (const [i, j, k] of earcut(inner)) tf(p, [inner[i][0], inner[i][1], z1], [inner[j][0], inner[j][1], z1], [inner[k][0], inner[k][1], z1], [0, 0, 1])
}
export const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
export function cbox(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, c = 0.4) {
  cprism(p, rect(x0, x1, y0, y1), z0, z1, c)
}

/**
 * The face plane of an axis-aligned wall. side: 'S' faces -y, 'N' +y, 'W' -x,
 * 'E' +x; `c` is the wall's coordinate. Use a = F.along(x or y).
 */
export function wallFace(side: 'N' | 'S' | 'E' | 'W', c: number): PF & { along: (t: number) => number } {
  switch (side) {
    case 'S': return { ...pf([0, c], [1, 0], [0, -1]), along: (x) => x }
    case 'N': return { ...pf([0, c], [-1, 0], [0, 1]), along: (x) => -x }
    case 'W': return { ...pf([c, 0], [0, -1], [-1, 0]), along: (y) => -y }
    case 'E': return { ...pf([c, 0], [0, 1], [1, 0]), along: (y) => y }
  }
}

/**
 * The face plane of a (possibly slightly skewed) wall from plan point a to b,
 * n out towards `hint`; `along(q)` is a plan point's coordinate on it. Local:
 * the OSM walls are a few cm off the axes, and a pane on the axis-aligned
 * plane ends up in the wall or floating off it.
 */
function edgeFace(a: XY, b: XY, hint: XY): PF & { along: (q: XY) => number } {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  let n: XY = [d[1], -d[0]]
  if (n[0] * hint[0] + n[1] * hint[1] < 0) n = [-n[0], -n[1]]
  const u: XY = [-n[1], n[0]]
  return { ...pf(a, u, n), along: (q) => (q[0] - a[0]) * u[0] + (q[1] - a[1]) * u[1] }
}

/** Square merlons along a plan polyline, on a wall t thick, from z up h. */
export function merlonRow(p: Part, pts: XY[], z: number, h: number, t: number, w = 0.9, gap = 0.9) {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < w) continue
    const n = Math.max(1, Math.floor((L + gap) / (w + gap)))
    const used = n * w + (n - 1) * gap, off = (L - used) / 2
    const d: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    for (let k = 0; k < n; k++) {
      const s = off + k * (w + gap) + w / 2
      obox(p, [a[0] + d[0] * s, a[1] + d[1] * s], d, w / 2, t / 2, z, z + h)
    }
  }
}

/** A stepped (Almohad) merlon: a box with a pyramidal cap, or a three-step one in detail. */
export function stepMerlon(p: Part, c: XY, u: XY, w: number, t: number, z: number, h: number, detail: boolean) {
  if (!detail) {
    obox(p, c, u, w / 2, t / 2, z, z + h * 0.62, false)
    const v: XY = [-u[1], u[0]]
    const cs = ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]).map(([s, q]) => [c[0] + u[0] * w / 2 * s + v[0] * t / 2 * q, c[1] + u[1] * w / 2 * s + v[1] * t / 2 * q] as XY)
    const T: V3 = [c[0], c[1], z + h]
    for (let i = 0; i < 4; i++) {
      const a = cs[i], b = cs[(i + 1) % 4]
      tf(p, [a[0], a[1], z + h * 0.62], [b[0], b[1], z + h * 0.62], T, [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1], 0.3])
    }
    return
  }
  const st = [[1, 0.6], [0.55, 0.4]]
  let zz = z
  for (const [f, hh] of st) { obox(p, c, u, (w / 2) * f, t / 2, zz, zz + h * hh); zz += h * hh }
}

// ===========================================================================
// Materials

const STONE = { ...finish('seville-sandstone', 0xe3cca4), floodlight: stoneLight }
const TERRACE = { ...finish('seville-terrace', 0xbcae98), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : 0.7) }
const BRICK = { ...finish('giralda-brick', 0xe2c3a2), floodlight: stoneLight }
// the Gothic windows are dark in the night photo, so they are `glass` (stays dark) in the window's slate
const WIN = { name: 'glass', color: PALETTE.window.color, roughness: 0.35 }
const TILE = PALETTE.terracotta
const BRONZE = PALETTE.metal

// ===========================================================================
// Plan (metres, this frame)

const XW = -61.2, XE = 56.6, YS = -43.6, YN = 32.8 // aisle terraces
const HA = 25.4, HN = 36, HX = 42
const NY0 = -14.2, NY1 = 3.6 // nave walls
const TX0 = -1.7, TX1 = 15.5 // transept walls
const TS = -46.4, TN = 35.5 // transept ends
const NXW = -62.4, NXE = 48.4 // nave ends
const BAYS_W = [-62.4, -50.3, -38.1, -26.0, -13.9, -1.7]
const BAYS_E = [15.5, 26.5, 37.4, 48.4]
const AYS = -28.9, AYN = 18.2 // inner/outer aisle line
const GC: XY = [56.95, 34.4], GH = 6.8 // the Giralda
const SE_E: [XY, XY] = [[68.6, -33.4], [68.4, -65.3]] // the south-east annex's east wall

type Parts = { st: Part; ter: Part; br: Part; win: Part; tile: Part; brz: Part; detail: boolean }

function build(detail: boolean) {
  const P: Parts = { st: new Part(), ter: new Part(), br: new Part(), win: new Part(), tile: new Part(), brz: new Part(), detail }
  const tot = () => [P.st, P.ter, P.br, P.win, P.tile, P.brz].reduce((t, q) => t + q.triangles, 0)
  let last = 0
  for (const [name, f] of [['body', body], ['eastEnd', eastEnd], ['annexes', annexes], ['patio', patio], ['giralda', giralda]] as const) {
    f(P)
    if (process.env.TRIS) console.log(detail ? 'D' : 'L', name, tot() - last)
    last = tot()
  }
  const mats: Array<{ part: Part; material: MaterialSpec }> = [
    { part: P.st, material: STONE }, { part: P.ter, material: TERRACE }, { part: P.br, material: BRICK },
    { part: P.win, material: WIN }, { part: P.tile, material: TILE }, { part: P.brz, material: BRONZE },
  ]
  return mats
}

/** A wall or rail along a plan edge, t thick, closed underneath (it overhangs a chamfer or stands on posts). */
function sbox(p: Part, a: XY, b: XY, t: number, z0: number, z1: number) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 1e-6) return
  obox(p, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [(b[0] - a[0]) / L, (b[1] - a[1]) / L], L / 2, t / 2, z0, z1, true, true)
}
/** The kit's pierced railing, with the rail closed underneath so it can't be seen into from the street. */
function rail(p: Part, pts: XY[], z: number, h: number, t: number, gap: number) {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 0.05) continue
    sbox(p, a, b, t, z + h - 0.28, z + h)
    const n = Math.max(1, Math.round(L / gap)), d: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    for (let k = 0; k < n; k++) {
      const s = (k + 0.5) / n
      obox(p, [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s], d, 0.1, t * 0.4, z, z + h - 0.28, false)
    }
  }
}

/** A balustrade round a closed ring, solid in the low model, pierced in detail. */
function balustrade(P: Parts, ring: XY[], z: number, h = 1.2, t = 0.45, pierced = false, skip?: (a: XY, b: XY) => boolean) {
  if (P.detail && pierced) { rail(P.st, [...ring, ring[0]], z, h, t, 2.6); return }
  // low model: a solid parapet on the long runs only
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    if (skip?.(a, b)) continue
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 3) (P.detail ? sbox : ebox)(P.st, a, b, t, z, z + h)
  }
}

/** A flat terrace roof: walls, chamfered top in terrace colour, balustrade. */
function terraceBlock(P: Parts, ring: XY[], z0: number, z1: number, bal = true, pierced = false, skip?: (a: XY, b: XY) => boolean) {
  prism(P.st, ring, z0, z1 - 0.5, false)
  cprism(P.ter, ring, z1 - 0.5, z1, 0.35)
  if (bal) balustrade(P, insetRing(ring, 0.25), z1, 1.2, 0.45, pierced, skip)
}

/** A buttress against a wall: d out, w wide, with a pinnacle. */
function buttress(P: Parts, c: XY, out: XY, w: number, d: number, z1: number, tip: number) {
  const ctr: XY = [c[0] + out[0] * d / 2, c[1] + out[1] * d / 2]
  obox(P.st, ctr, out, d / 2, w / 2, 0, z1, true)
  const pc: XY = [c[0] + out[0] * (d - 0.9), c[1] + out[1] * (d - 0.9)]
  if (P.detail) pinnacle(P.st, pc, out, 0.75, 0.75, z1, z1 + (tip - z1) * 0.38, tip, false)
  else spike(P.st, pc, out, 0.8, z1, tip)
}

/** A plain four-sided spike for the low model's pinnacles: base half-width h. */
export function spike(p: Part, c: XY, u: XY, h: number, z0: number, tip: number) {
  const v: XY = [-u[1], u[0]]
  const cs = ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]).map(([s, t]) => [c[0] + (u[0] * s + v[0] * t) * h, c[1] + (u[1] * s + v[1] * t) * h] as XY)
  for (let i = 0; i < 4; i++) {
    const a = cs[i], b = cs[(i + 1) % 4]
    tf(p, [a[0], a[1], z0], [b[0], b[1], z0], [c[0], c[1], tip], [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1], 0.2])
  }
}

// ---------------------------------------------------------------------------

function body(P: Parts) {
  const { st, win, detail } = P
  // aisle terraces
  terraceBlock(P, rect(XW, XE, YS, YN), 0, HA, true, true)
  // clerestory cross: nave and transept
  const cross: XY[] = [
    [NXW, NY0], [TX0, NY0], [TX0, TS], [TX1, TS], [TX1, NY0], [NXE, NY0], [NXE, NY1], [TX1, NY1], [TX1, TN], [TX0, TN], [TX0, NY1], [NXW, NY1],
  ]
  terraceBlock(P, cross, HA - 1, HN, true, true)
  // the south transept front stands out past the aisle wall from the ground (it hung open below the aisle roof)
  prism(st, [[TX0, YS + 0.2], [TX0, TS], [TX1, TS], [TX1, YS + 0.2]], 0, HA - 1, false)
  // crossing cimborio
  terraceBlock(P, rect(-0.5, 14.4, -12.5, 2.0), HN, HX, false)
  balustrade(P, rect(-0.3, 14.2, -12.3, 1.8), HX, 1.4, 0.5, true)
  for (const [x, y] of [[-1.1, -13.3], [14.95, -13.4], [-1.1, 2.8], [14.95, 2.7]] as XY[]) {
    obox(st, [x, y], [1, 0], 1.65, 1.65, HN, 43.4)
    if (detail) pinnacle(st, [x, y], [1, 0], 1.2, 1.2, 43.4, 45.6, 49, true)
    else spike(st, [x, y], [1, 0], 1.3, 43.4, 49)
  }

  // windows: clerestory, one per bay on the nave and transept walls
  const clere = (F: ReturnType<typeof wallFace>, a0: number, a1: number) => {
    const w = (a1 - a0) * 0.5, m = (a0 + a1) / 2
    lancet(win, detail ? st : null, F, m - w / 2, m + w / 2, 27.5, 34.6, { k: 0.75, detail, lights: 2, tracery: false })
  }
  for (const bays of [BAYS_W, BAYS_E]) for (let i = 0; i < bays.length - 1; i++) {
    clere(wallFace('S', NY0), bays[i], bays[i + 1])
    const F = wallFace('N', NY1)
    clere(F, F.along(bays[i + 1]), F.along(bays[i]))
  }
  for (const [y0, y1] of [[AYS, NY0], [TS + 2.8, AYS], [NY1, AYN], [AYN, YN]]) {
    const W = wallFace('W', TX0), E = wallFace('E', TX1)
    clere(W, W.along(y1), W.along(y0))
    clere(E, E.along(y0), E.along(y1))
  }

  // aisle windows on the long sides, buttresses at every bay line
  const xs = [XW, ...BAYS_W.slice(1), ...BAYS_E, XE]
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1], m = (a + b) / 2, w = Math.min(5.6, (b - a) * 0.46)
    if (!(a >= TX0 - 0.1 && b <= TX1 + 0.1)) {
      const S = wallFace('S', YS)
      lancet(win, detail ? st : null, S, m - w / 2, m + w / 2, 13, 23, { k: 0.75, detail, lights: 2, tracery: false })
      const N = wallFace('N', YN)
      if (b < 49) lancet(win, detail ? st : null, N, N.along(m) - w / 2, N.along(m) + w / 2, 13, 23, { k: 0.75, detail, lights: 2, tracery: false })
    }
  }
  for (const x of xs) {
    const corner = x === XW || x === XE
    if (x > TX0 - 0.5 && x < TX1 + 0.5) continue
    buttress(P, [x, YS], [0, -1], corner ? 2.6 : 2.0, 2.4, HA - 1.5, 33)
    if (x < 49) buttress(P, [x, YN], [0, 1], corner ? 2.6 : 2.0, 2.4, HA - 1.5, 33)
  }
  // west and east aisle walls
  for (const y of [YS, AYS, NY0 - 0.6, NY1 + 0.6, AYN, YN]) {
    if (y !== NY0 - 0.6 && y !== NY1 + 0.6 && (detail || y === YS || y === YN)) buttress(P, [XW, y], [-1, 0], y === YS || y === YN ? 2.6 : 2.0, 2.4, HA - 1.5, 33)
    if (detail && (y === YS || y === AYS || y === AYN)) buttress(P, [XE, y], [1, 0], 2.0, 2.0, HA - 1.5, 33)
  }
  // east wall oculi (the round windows of the photos)
  const E = edgeFace(SE_E[0], SE_E[1], [1, 0])
  for (const y of [-57.5, -47]) {
    if (detail) rose(win, st, E, E.along([68.5, y]), 14.5, 1.6, false)
    else fanPlane(win, E, circlePts(E.along([68.5, y]), 14.5, 1.6, 8), 0.06)
  }
  // south transept front: rose, portal (Puerta del Príncipe), corner turrets
  const S = wallFace('S', TS), mS = (TX0 + TX1) / 2
  if (detail) rose(win, st, S, mS, 29.5, 3.6, detail)
  else fanPlane(win, S, circlePts(mS, 29.5, 3.6, 10), 0.05)
  portal(P, S, mS, 6.6, 15, 21, 1.85) // the street at the Puerta del Príncipe
  for (const x of [TX0 - 0.6, TX1 + 0.6]) turret(P, [x, TS + 0.6], HN + 1.2, HN + 9)
  // north transept: the porch of the Puerta de la Concepción (27 m)
  const porch: XY[] = !detail ? [[-5.7, YN], [19.6, YN], [18.9, 36.0], [16, 38.8], [-2.1, 38.8], [-4.9, 36.0]] : [[-5.7, YN], [19.6, YN], [18.9, 36.0], [17, 36.6], [16, 38.8], [13.7, 38.8], [12.7, 36.6], [1.1, 36.6], [0.1, 38.8], [-2.1, 38.8], [-3.2, 36.6], [-4.9, 36.0]]
  terraceBlock(P, porch, 0, 27)
  const Np = wallFace('N', detail ? 36.6 : 38.8)
  portal(P, Np, Np.along(mS), 6.2, 14, 20, 1.4)
  lancet(win, detail ? st : null, Np, Np.along(mS) - 3, Np.along(mS) + 3, 22, 25.8, { k: 0.75, detail })
  for (const x of [-1, 14.85]) {
    obox(st, [x, 37.7], [1, 0], 1.1, 1.1, 27, 29)
    if (detail) pinnacle(st, [x, 37.7], [1, 0], 0.9, 0.9, 29, 31, 36, false)
    else spike(st, [x, 37.7], [1, 0], 1.0, 29, 36)
  }
  for (const x of [TX0 - 0.6, TX1 + 0.6]) turret(P, [x, TN - 0.6], HN + 1.2, HN + 9)

  // flying buttresses: piers on the aisle terraces, flyers to the clerestory
  const pierAt = (c: XY) => {
    obox(st, c, [1, 0], 0.9, 0.9, HA, 31.5)
    if (detail) pinnacle(st, c, [1, 0], 0.75, 0.75, 31.5, 33.5, 37.5, false)
    else spike(st, c, [1, 0], 0.85, 31.5, 37.5)
  }
  for (const x of [...BAYS_W.slice(1, -1), ...BAYS_E.slice(1, -1)]) {
    for (const [y, yw] of [[AYS, NY0], [AYN, NY1]] as XY[]) {
      pierAt([x, y])
      flyer(st, [x, yw], [x, y], 34.5, 30.5, 31.5, 26.5, 0.9, detail, 1)
      // nave-wall pinnacle above the flyer
      if (detail) pinnacle(st, [x, yw + (yw < 0 ? 0.3 : -0.3)], [1, 0], 0.6, 0.6, HN + 1.2, HN + 2.6, HN + 6, false)
    }
  }
  for (const [y] of [[AYS], [AYN]]) {
    for (const [x, xw] of [[-13.9, TX0], [26.5, TX1]] as XY[]) flyer(st, [xw, y], [x, y], 34.5, 30.5, 31.5, 26.5, 0.9, detail, 1)
  }

  // west front: the frontispiece (24.4) and the nave's west wall above it
  const wf: XY[] = detail ? [[-61.1, 17.5], [-62.3, 17.6], [-63.9, 14.8], [-66.5, 13.9], [-66.4, 4.8], [-68.5, 4.8], [-68.5, 1.1], [-65.8, 1.1], [-65.6, -11.6], [-68.5, -11.5], [-68.4, -15.2], [-66.3, -15.2], [-66.3, -24.2], [-64, -26.8], [-61.6, -28.2], [-60.6, -28.2]]
    : [[-61.1, 17.5], [-63.9, 14.8], [-66.5, 13.9], [-66.4, 4.8], [-68.5, 4.8], [-68.5, -15.2], [-66.3, -15.2], [-66.3, -24.2], [-64, -26.8], [-60.6, -28.2]]
  terraceBlock(P, wf, 0, 24.4, true, false, (a, b) => a[0] > -61.5 && b[0] > -61.5)
  for (const [y0, y1, h] of [[-43.4, -31.1, 20], [20.4, 32.8, 20]]) terraceBlock(P, rect(-65, XW + 0.1, y0, y1), 0, h, detail)
  // Puerta de la Asunción: in detail on the back of the frontispiece's deep recess, not hanging across its mouth
  const Wr = edgeFace([-65.8, 1.1], [-65.6, -11.6], [-1, 0]), Wf = wallFace('W', -68.5)
  if (detail) portal(P, Wr, Wr.along([-65.7, -5.2]), 7.0, 15.5, 22.5, 0.7)
  else portal(P, Wf, Wf.along(-5.2), 7.0, 15.5, 22.5, 0.7)
  for (const y of [-13.4, 3]) {
    obox(st, [-67.65, y], [1, 0], 1.0, 1.1, 0, 26.2)
    if (detail) pinnacle(st, [-67.65, y], [1, 0], 0.8, 0.8, 26.2, 28.5, 32.5, false)
    else spike(st, [-67.65, y], [1, 0], 0.9, 26.2, 32.5)
  }
  if (detail) {
    const Wb = wallFace('W', -66.3), Wn2 = edgeFace([-66.5, 13.9], [-66.4, 4.8], [-1, 0])
    portal(P, Wb, Wb.along(-19.7), 4.6, 11, 15, 1.0) // Puerta del Bautismo
    portal(P, Wn2, Wn2.along([-66.45, 9.4]), 4.6, 11, 15, 0.65) // Puerta del Nacimiento
  }
  const Wn = wallFace('W', NXW)
  lancet(win, detail ? st : null, Wn, Wn.along(NY1) + 4.5, Wn.along(NY0) - 4.5, 25.6, 34.6, { k: 0.75, detail, lights: 4 })
  if (detail) for (const y of [NY0 - 0.4, NY1 + 0.4]) turret(P, [NXW + 0.4, y], HN + 1.2, HN + 9.5)
}

/** A round stair turret with a spirelet (the transept and west corners). */
function turret(P: Parts, c: XY, z1: number, tip: number) {
  lathe(P.st, c[0], c[1], P.detail ? [[1.5, HA], [1.5, z1], [1.75, z1], [1.75, z1 + 1.1], [1.25, z1 + 1.1], [0, tip]] : [[1.5, HA], [1.5, z1 + 1.1], [0, tip]], P.detail ? 12 : 6)
}

const zbOf = (hDoor: number) => hDoor + 0.2
/**
 * A Gothic portal: recessed pointed doorway with a frame and wimperg. z0 is
 * the street at its door (the map's ground, Mapterhorn z15): the doors and
 * everything above start there, the jambs still run down to y = 0.
 */
function portal(P: Parts, F: PF, m: number, w: number, hDoor: number, hTop: number, z0 = 0) {
  const { st, win, brz, detail } = P
  const a0 = m - w / 2, a1 = m + w / 2
  // door leaves and the tympanum
  fanPlane(brz, F, [[a0 + 0.6, z0], [a1 - 0.6, z0], [a1 - 0.6, z0 + hDoor * 0.55], [a0 + 0.6, z0 + hDoor * 0.55]], 0.06)
  const arch = archPts(a0 + 0.6, a1 - 0.6, z0 + hDoor * 0.62, 0.75, detail ? 6 : 2)
  fanPlane(win, F, [[a0 + 0.6, z0 + hDoor * 0.55], [a1 - 0.6, z0 + hDoor * 0.55], ...arch.slice().reverse()], 0.05)
  // jambs and archivolt
  if (!detail) {
    tubePath(st, F, [[a0 - 0.8, z0 + zbOf(hDoor)], [m, z0 + hTop], [a1 + 0.8, z0 + zbOf(hDoor)]], 0.4, 0, 0.8, false, false)
    for (const a of [a0 - 0.9, a1 + 0.9]) { const c = at(F, a, 0, 0.6); obox(st, [c[0], c[1]], [F.u[0], F.u[1]], 0.6, 0.6, 0, z0 + hTop - 1.5, true) }
    return
  }
  tubePath(st, F, [[a0, 0], ...archPts(a0, a1, z0 + hDoor * 0.62, 0.75, 6), [a1, 0]], 0.55, 0, 0.9)
  if (detail) {
    tubePath(st, F, [[a0 - 0.7, 0], ...archPts(a0 - 0.7, a1 + 0.7, z0 + hDoor * 0.62, 0.75, 6), [a1 + 0.7, 0]], 0.3, 0, 1.3)
    tubePath(st, F, [[a0 + 0.3, 0], ...archPts(a0 + 0.3, a1 - 0.3, z0 + hDoor * 0.62, 0.75, 6), [a1 - 0.3, 0]], 0.18, 0, 0.6)
  }
  // wimperg: a flat triangular gable standing proud of the wall
  const zb = z0 + hDoor + 0.2
  tubePath(st, F, [[a0 - 0.8, zb], [m, z0 + hTop], [a1 + 0.8, zb]], 0.35, 0, detail ? 1.1 : 0.8, false, true)
  for (const a of [a0 - 1.2, a1 + 1.2]) {
    const c = at(F, a, 0, 0.8)
    obox(st, [c[0], c[1]], [F.u[0], F.u[1]], 0.6, 0.8, 0, z0 + hTop - 1.5)
    if (detail) pinnacle(st, [c[0], c[1]], [F.u[0], F.u[1]], 0.45, 0.45, z0 + hTop - 1.5, z0 + hTop - 0.5, z0 + hTop + 2.5, false)
  }
}

// ---------------------------------------------------------------------------

function eastEnd(P: Parts) {
  const { st, ter, win, detail } = P
  // Capilla Real: square body to 32, dome to 37, lantern to 41.4
  const cr: XY[] = [[48.4, 3.7], [48.0, -14.0], [64.5, -13.9], [64.9, 1.7], [65.0, 3.8]]
  prism(st, cr, 0, 31.4, false)
  cprism(ter, cr, 31.4, 32, 0.3)
  balustrade(P, insetRing(cr, 0.3), 32, 1.1)
  const cc: XY = [56.55, -5.1]
  lathe(ter, cc[0], cc[1], [[7.3, 32], [7.3, 32.8], [6.6, 34.6], [5.2, 36.1], [3.0, 37], [0, 37]], detail ? 24 : 10, 0, true)
  lathe(st, cc[0], cc[1], detail ? [[2.4, 37], [2.4, 39.6], [2.7, 39.6], [2.7, 40.1], [1.9, 40.1], [1.2, 41.2], [0.3, 41.4], [0, 42.6]] : [[2.4, 37], [2.4, 40.1], [1.3, 41.2], [0, 42.6]], detail ? 16 : 8)
  if (detail) for (let i = 0; i < 8; i++) {
    const t = (2 * Math.PI * (i + 0.5)) / 8
    const F = pf([cc[0] + Math.cos(t) * 2.45, cc[1] + Math.sin(t) * 2.45], [-Math.sin(t), Math.cos(t)], [Math.cos(t), Math.sin(t)])
    fanPlane(win, F, [[-0.45, 37.4], [0.45, 37.4], [0.45, 38.8], [0, 39.2], [-0.45, 38.8]], 0.02)
  }
  // the apse: semicircular drum with balustrade and low dome
  const ac: XY = [64.7, -4.9]
  const apse: XY[] = []
  for (let i = 0; i <= 10; i++) { const t = -Math.PI / 2 + (Math.PI * i) / 10; apse.push([ac[0] + 7.3 * Math.cos(t), ac[1] + 7.3 * Math.sin(t)]) }
  prism(st, apse, 0, 22, true)
  if (detail) rail(st, apse.map(([x, y]) => [x - (x - ac[0]) * 0.04, y - (y - ac[1]) * 0.04] as XY), 22, 1.2, 0.45, 0.9)
  lathe(ter, ac[0], ac[1], [[6.6, 22], [5.6, 24], [3.4, 25.4], [0, 25.9]], detail ? 16 : 10, 0, true)
  if (detail) for (let i = 1; i < 10; i += 2) {
    const t = -Math.PI / 2 + (Math.PI * i) / 10
    const F = pf([ac[0] + 7.3 * Math.cos(t), ac[1] + 7.3 * Math.sin(t)], [-Math.sin(t), Math.cos(t)], [Math.cos(t), Math.sin(t)])
    fanPlane(win, F, [[-0.8, 12], [0.8, 12], [0.8, 16], ...(detail ? circlePts(0, 16, 0.8, 8).slice(1, 4) as P2[] : [[0, 16.8] as P2]), [-0.8, 16]], 0.04)
  }
  // side bodies (18) and their turrets (40)
  terraceBlock(P, detail ? [[56.5, 14.6], [61.4, 14.7], [64.2, 13.7], [65.7, 11.5], [65.7, 4.3], [68.1, 3.3], [67, 1.7], [64.9, 1.7], [65, 3.8], [56.5, 3.8]] : [[56.5, 14.6], [62.5, 14.6], [65.7, 11.5], [65.7, 3.8], [56.5, 3.8]], 0, 18)
  terraceBlock(P, detail ? [[56.9, -14], [64.5, -13.9], [64.5, -11.6], [66.8, -11.6], [68.3, -12.8], [65.8, -14.3], [65.9, -20], [64.4, -23.3], [62.2, -24.1], [57, -24.4]] : [[56.9, -14], [65.8, -14], [65.9, -20], [63.3, -24.2], [57, -24.4]], 0, 18)
  for (const c of [[64.4, 6.8], [64.6, -16.75]] as XY[]) {
    lathe(st, c[0], c[1], detail ? [[1.7, 18], [1.7, 31], [2.0, 31], [2.0, 32.2], [1.5, 32.2], [1.5, 34.5], [0, 40]] : [[1.7, 18], [1.7, 32.2], [1.4, 34.5], [0, 40]], detail ? 12 : 6, Math.PI / 6)
  }
  const E = wallFace('E', 65.7)
  lancet(win, detail ? st : null, E, E.along(8.5) - 1.1, E.along(8.5) + 1.1, 9, 14, { k: 0.6, detail })
  // the south body's east wall is skewed (65.8–65.9): its window on that wall, not buried in it
  const Es = edgeFace([65.8, -14], [65.9, -20], [1, 0]), as = Es.along([65.85, -18])
  lancet(win, detail ? st : null, Es, as - 1.1, as + 1.1, 9, 14, { k: 0.6, detail })
}

function annexes(P: Parts) {
  const { st, ter, win, detail } = P
  // south-west annex (11 m, OSM 9.8)
  const sw: XY[] = [[-62.2, -43.4], [-62.3, -50], [-49.6, -50.1], [-49.7, -66.3], [-45.1, -70.7], [-1.8, -70.6], [-2.5, -58.6], [-3, -52.9], [-5, -51], [-22.2, -50.7], [-22.1, -55.8], [-34.4, -55.8], [-34.5, -43.4]]
  terraceBlock(P, sw, 0, 11, detail)
  // south-east annex (12) and the Sacristía Mayor body (20)
  const se: XY[] = [[57, -33.5], SE_E[0], SE_E[1], [64, -70.4], [16.3, -70.6], [16.8, -50.6], [15.6, -50.6], [15.6, -43.6], [57.1, -43.4]]
  terraceBlock(P, se, 0, 20, detail)
  const sm: XY[] = [[49.9, -43.5], [50.1, -63.3], [47.1, -63.4], [47.1, -65.3], [30.4, -65.3], [30.4, -63.3], [27.5, -63.3], [27.4, -43.6]]
  terraceBlock(P, sm, 0, 20, detail)
  const dc: XY = [38.6, -54.4]
  lathe(ter, dc[0], dc[1], [[7.6, 20], [7.6, 21.2], [6.9, 24.2], [5.2, 27], [2.2, 28.8], [0, 28.8]], detail ? 24 : 10, 0, true)
  lathe(st, dc[0], dc[1], detail ? [[1.8, 28.8], [1.8, 31.2], [2.1, 31.2], [2.1, 31.6], [1.2, 32.6], [0, 34.2]] : [[1.8, 28.8], [1.8, 31.6], [0, 34.2]], detail ? 12 : 6)
  for (const [x, y] of [[29, -45], [48.6, -45], [29, -64.4], [48.6, -64.4]] as XY[]) { if (detail) pinnacle(st, [x, y], [1, 0], 0.7, 0.7, 20, 21.6, 25, false); else spike(st, [x, y], [1, 0], 0.7, 20, 25) }
  // chapter house: oval drum, dome, lantern
  const oc: XY = [61.75, -52.65]
  const oval: XY[] = Array.from({ length: detail ? 20 : 10 }, (_, i) => { const t = (2 * Math.PI * i) / (detail ? 20 : 10); return [oc[0] + 4.25 * Math.cos(t), oc[1] + 6.35 * Math.sin(t)] as XY })
  prism(st, oval, 0, 12.6, false)
  const ring = (f: number) => oval.map(([x, y]) => [oc[0] + (x - oc[0]) * f, oc[1] + (y - oc[1]) * f] as XY)
  const rings = [[1, 12.6], [0.9, 13.9], [0.6, 15], [0.2, 15.4]] as [number, number][]
  for (let k = 0; k < rings.length - 1; k++) {
    const r0 = ring(rings[k][0]), r1 = ring(rings[k + 1][0])
    for (let i = 0; i < r0.length; i++) {
      const j = (i + 1) % r0.length
      qf(ter, [r0[i][0], r0[i][1], rings[k][1]], [r0[j][0], r0[j][1], rings[k][1]], [r1[j][0], r1[j][1], rings[k + 1][1]], [r1[i][0], r1[i][1], rings[k + 1][1]], [(r0[i][0] + r0[j][0]) / 2 - oc[0], (r0[i][1] + r0[j][1]) / 2 - oc[1], 2])
    }
  }
  { const r = ring(0.2); for (const [i, j, k] of earcut(r)) tf(ter, [r[i][0], r[i][1], 15.4], [r[j][0], r[j][1], 15.4], [r[k][0], r[k][1], 15.4], [0, 0, 1]) }
  lathe(st, oc[0], oc[1], [[1.0, 15.2], [1.0, 17.4], [0, 18.6]], detail ? 8 : 5)
  // windows on the annex fronts (two storeys of Renaissance windows)
  const Ssw = edgeFace([-45.1, -70.7], [-1.8, -70.6], [0, -1]), Sse = edgeFace([64, -70.4], [16.3, -70.6], [0, -1])
  for (let x0 = -42; x0 < -4; x0 += 6.2) {
    const x = Ssw.along([x0, -70.7])
    if (detail) fanPlane(win, Ssw, [[x - 0.9, 3], [x + 0.9, 3], [x + 0.9, 6.2], [x - 0.9, 6.2]], 0.06)
    if (detail) tubePath(st, Ssw, [[x - 1.2, 2.8], [x + 1.2, 2.8], [x + 1.2, 6.5], [x - 1.2, 6.5]], 0.15, 0, 0.25, true)
  }
  if (detail) for (let x0 = 20; x0 < 62; x0 += 6.2) { const x = Sse.along([x0, -70.6]); fanPlane(win, Sse, [[x - 0.9, 3.5], [x + 0.9, 3.5], [x + 0.9, 7], [x - 0.9, 7]], 0.06) }
  const Ee = edgeFace(SE_E[0], SE_E[1], [1, 0])
  for (let y = -63; y < -36; y += 5.8) {
    const a = Ee.along([68.5, y])
    if (detail) fanPlane(win, Ee, [[a - 0.8, 3.2], [a + 0.8, 3.2], [a + 0.8, 6.4], [a - 0.8, 6.4]], 0.06)
  }
  void box
}

function patio(P: Parts) {
  const { st, ter, tile, win, detail } = P
  // the Sagrario: a 25.4 m body with its dome and lantern
  const sg: XY[] = [[-65.3, 89.8], [-44.4, 89.6], [-44.5, 32.7], [-64.9, 32.6]]
  terraceBlock(P, sg, 0, 25.4)
  for (const [x, y] of [[-65.1, 33], [-65.1, 89.4], [-44.6, 89.4]] as XY[]) spike(st, [x, y], [1, 0], 0.7, 25.4, 30)
  const sc: XY = [-55.3, 72.7]
  lathe(ter, sc[0], sc[1], [[7.9, 25.4], [7.9, 26.4], [7.0, 29.2], [4.6, 31.4], [2.8, 32]], detail ? 24 : 10, 0, true)
  lathe(st, sc[0], sc[1], detail ? [[2.8, 31.8], [2.8, 36.0], [3.1, 36.0], [3.1, 36.8], [1.6, 36.8], [1.4, 39], [0.2, 40.5], [0, 43]] : [[2.8, 31.8], [2.8, 36.8], [1.4, 37.5], [1.2, 39.5], [0, 43]], detail ? 12 : 6)
  const Ws = edgeFace([-64.9, 32.6], [-65.3, 89.8], [-1, 0])
  if (detail) for (let y = 38; y < 88; y += 7) {
    const a = Ws.along([-65.1, y])
    fanPlane(win, Ws, [[a - 1, 6], [a + 1, 6], [a + 1, 10.5], ...(detail ? circlePts(a, 10.5, 1, 8).slice(1, 4) as P2[] : [[a, 11.5] as P2]), [a - 1, 10.5]], 0.06)
    fanPlane(win, Ws, [[a - 0.9, 15], [a + 0.9, 15], [a + 0.9, 18.5], [a - 0.9, 18.5]], 0.06)
  }
  // the north and east ranges: walls, tiled gables, stepped merlons outside
  const range = (x0: number, x1: number, y0: number, y1: number, alongX: boolean) => {
    prism(st, rect(x0, x1, y0, y1), 0, 12, false)
    // gabled tile roof, ridge along the long axis
    if (alongX) {
      const ym = (y0 + y1) / 2
      qf(tile, [x0, y0, 12], [x1, y0, 12], [x1, ym, 16], [x0, ym, 16], [0, -1, 1])
      qf(tile, [x1, y1, 12], [x0, y1, 12], [x0, ym, 16], [x1, ym, 16], [0, 1, 1])
      tf(st, [x0, y0, 12], [x0, ym, 16], [x0, y1, 12], [-1, 0, 0])
      tf(st, [x1, y0, 12], [x1, y1, 12], [x1, ym, 16], [1, 0, 0])
    } else {
      const xm = (x0 + x1) / 2
      qf(tile, [x0, y1, 12], [x0, y0, 12], [xm, y0, 16], [xm, y1, 16], [-1, 0, 1])
      qf(tile, [x1, y0, 12], [x1, y1, 12], [xm, y1, 16], [xm, y0, 16], [1, 0, 1])
      tf(st, [x0, y0, 12], [x1, y0, 12], [xm, y0, 16], [0, -1, 0])
      tf(st, [x1, y1, 12], [x0, y1, 12], [xm, y1, 16], [0, 1, 0])
    }
  }
  range(-44.4, -11, 78, 89.6, true)
  range(-2.2, 49.6, 78, 89.2, true)
  range(33.5, 49.9, 41.6, 78, false)
  // the outer walls of the patio rise as a crenellated parapet
  const wallTop = (a: XY, b: XY) => {
    ebox(st, a, b, 0.9, 0, 13.6)
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    const pitch = detail ? 2.6 : 7, n = Math.floor(L / pitch)
    for (let k = 0; k < n; k++) {
      const s = (L - (n - 1) * pitch) / 2 + k * pitch
      stepMerlon(st, [a[0] + u[0] * s, a[1] + u[1] * s], u, 1.1, 0.9, 13.6, 1.6, detail)
    }
  }
  wallTop([-44.4, 89.9], [-11, 89.9])
  wallTop([-2.2, 89.5], [49.9, 89.5])
  if (detail) wallTop([50.2, 41.6], [50.2, 89.2])
  else ebox(st, [50.2, 41.6], [50.2, 89.2], 0.9, 0, 13.6)
  // inner patio walls: blind arcades
  const Sp = wallFace('S', 78), Wp = wallFace('W', 33.5)
  if (detail) for (let x = -40; x < 30; x += 6.5) if (x < -12 || x > -1) {
    fanPlane(win, Sp, [[x - 1.1, 0], [x + 1.1, 0], [x + 1.1, 4.5], [x, 5.6], [x - 1.1, 4.5]], 0.04)
  }
  if (detail) for (let y = 45; y < 76; y += 6.5) {
    const a = Wp.along(y)
    fanPlane(win, Wp, [[a - 1.1, 0], [a + 1.1, 0], [a + 1.1, 4.5], [a, 5.6], [a - 1.1, 4.5]], 0.04)
  }
  // the Puerta del Perdón: 24 m gate block, horseshoe arch, stepped merlons
  cprism(st, rect(-11, -2.2, 78, 89.4), 0, 21.8, 0.3)
  const N = wallFace('N', 89.4)
  const m = N.along(-6.6), zg = 1.35 // the street at the gate (Mapterhorn z15): the door starts there
  const hs: P2[] = []
  for (let i = 0; i <= (detail ? 14 : 8); i++) {
    const t = -0.25 * Math.PI + (1.5 * Math.PI * i) / (detail ? 14 : 8)
    hs.push([m + 2.4 * Math.cos(Math.PI - t), zg + 9.4 + 2.4 * Math.sin(Math.PI - t)])
  }
  fanPlane(P.brz, N, [[m - 1.7, zg], [m + 1.7, zg], [m + 1.7, zg + 7.7], [m - 1.7, zg + 7.7]], 0.06)
  fanPlane(win, N, [[m - 1.7, zg + 7.7], [m + 1.7, zg + 7.7], ...hs.filter((q) => q[1] > zg + 7.7).reverse()], 0.05)
  if (detail) tubePath(st, N, [[m - 1.8, 0.5], [m - 1.8, zg + 7.0], ...hs.slice().reverse(), [m + 1.8, zg + 7.0], [m + 1.8, 0.5]].map(([a, z]) => [a, z] as P2), 0.45, 0, 0.9)
  tubePath(st, N, [[m - 3.6, 0], [m - 3.6, zg + 15], [m + 3.6, zg + 15], [m + 3.6, 0]], 0.35, 0, 0.6)
  for (let k = 0; k < 4; k++) {
    const x = -6.6 + (k - 1.5) * 2.3 // four merlons inside the chamfer of the gate's top (they overhung its east edge)
    stepMerlon(st, [x, 83.7], [1, 0], 1.2, 10.6, 21.8, 2.2, detail)
  }
  void ter
}

// ---------------------------------------------------------------------------
// The Giralda

function giralda(P: Parts) {
  const { br, st, win, brz, detail } = P
  const [cx, cy] = GC
  const H0 = 50.85, H1 = 60.45, H2 = 65.3, H3 = 74.4, H4 = 81, H5 = 87, H6 = 94.69
  const faces: Array<{ F: PF; along: (q: XY) => number }> = []
  for (const [side, c] of [['S', cy - GH], ['N', cy + GH], ['W', cx - GH], ['E', cx + GH]] as const) {
    const F = wallFace(side, c)
    const ctr = side === 'S' || side === 'N' ? F.along(cx) : F.along(cy)
    faces.push({ F: { ...F, o: [F.o[0] + F.u[0] * ctr, F.o[1] + F.u[1] * ctr, 0] }, along: () => 0 })
  }
  // core (set back by the panel depth) and the face plates around the panels
  const D = 0.45
  prism(P.ter, rect(cx - GH + D, cx + GH - D, cy - GH + D, cy + GH - D), 0, H0, false) // the recesses read darker
  const pz0 = 24.9, pzm = 35.2, pz1 = 45.4 // the two stacked sebka panels
  const pa0 = 1.65, pa1 = 4.85 // panel spans |a| in [pa0, pa1] from the face centre
  for (const { F } of faces) {
    const plate = (a0: number, a1: number, z0: number, z1: number, top = true) => {
      const p0 = at(F, a0, z0, 0), p1 = at(F, a1, z0, 0)
      const q0 = at(F, a0, z0, -D), q1 = at(F, a1, z0, -D)
      const ring: XY[] = [[q0[0], q0[1]], [q1[0], q1[1]], [p1[0], p1[1]], [p0[0], p0[1]]]
      prism(br, ring, z0, z1, top, false)
    }
    if (detail) {
      plate(-GH, -pa1, 0, H0, false)
      plate(pa1, GH, 0, H0, false)
      plate(-pa0, pa0, 0, H0, false)
    } else {
      // low model: full-width plates below and above the panels, three posts between
      plate(-GH, GH, 0, pz0)
      plate(-GH, GH, pz1, H0, false)
      plate(-GH, -pa1, pz0, pz1, false)
      plate(pa1, GH, pz0, pz1, false)
      plate(-pa0, pa0, pz0, pz1, false)
    }
    for (const s of [-1, 1]) {
      const a0 = s < 0 ? -pa1 : pa0, a1 = s < 0 ? -pa0 : pa1
      if (detail) plate(a0, a1, 0, pz0)
      plate(a0, a1, pzm - 0.35, pzm + 0.35)
      if (detail) plate(a0, a1, pz1, H0, false)
      // the panel's floor reads as brick; in detail the sebka lattice fills it
      if (detail) {
        for (const [z0, z1] of [[pz0, pzm - 0.35], [pzm + 0.35, pz1]]) sebka(br, F, a0, a1, z0, z1, D)
      } else {
        // low model: the recess alone carries the panel
      }
    }
    // the centre column: paired windows (ajimeces) up the shaft
    for (const z of detail ? [5.0, 8.8, 14.2, 20.0, 27.2, 32.4, 37.6, 42.2] : [8.8, 20.0, 27.2, 32.4, 37.6, 42.2]) {
      const w = z > 25 ? 1.05 : 0.8, h = z > 25 ? 2.6 : 2.0
      for (const s of z > 18 ? [-1, 1] : [0]) {
        const a = s * (w * 0.62)
        fanPlane(win, F, [[a - w / 2, z], [a + w / 2, z], [a + w / 2, z + h - w / 2], ...(detail ? circlePts(a, z + h - w / 2, w / 2, 8).slice(1, 4) as P2[] : [[a, z + h] as P2]), [a - w / 2, z + h - w / 2]], 0.04)
      }
      if (detail) tubePath(br, F, [[-1.45, z - 0.4], [-1.45, z + h + 0.5], [1.45, z + h + 0.5], [1.45, z - 0.4]], 0.14, 0, 0.18)
      if (detail && (z > 6 && z < 25 || z > 26)) obox(st, [at(F, 0, 0, 0.45)[0], at(F, 0, 0, 0.45)[1]], [F.u[0], F.u[1]], 1.3, 0.45, z - 0.5, z - 0.15) // balcony
    }
    // the frieze of interlaced arches, then the cornice
    if (detail) {
      for (let k = 0; k < 9; k++) {
        const a = -GH + 0.75 + k * 1.53
        tubePath(br, F, [[a - 0.75, 46.2], ...archPts(a - 0.75, a + 0.75 + 0.76, 48.8, 0.6, 1), [a + 1.51, 46.2]], 0.09, 0, 0.14, false, false, false)
      }
    }
  }
  cprism(br, rect(cx - GH - 0.15, cx + GH + 0.15, cy - GH - 0.15, cy + GH + 0.15), 45.1, 45.5, 0.15, true)
  cprism(br, rect(cx - GH - 0.25, cx + GH + 0.25, cy - GH - 0.25, cy + GH + 0.25), H0 - 0.6, H0, 0.2, true)

  // the bell stage (Renaissance, stone-trimmed): five arches a side
  const BG = 6.45
  prism(st, rect(cx - BG + 0.9, cx + BG - 0.9, cy - BG + 0.9, cy + BG - 0.9), H0, H1 - 1.2, false)
  balustrade(P, rect(cx - GH + 0.05, cx + GH - 0.05, cy - GH + 0.05, cy + GH - 0.05), H0, 1.0, 0.35)
  for (const { F } of faces) {
    const Fi: PF = { ...F, o: [F.o[0] - F.n[0] * (GH - BG), F.o[1] - F.n[1] * (GH - BG), 0] }
    const pitch = (2 * BG) / 5
    for (let k = 0; k <= 5; k++) if (detail || k === 0 || k === 5) {
      const a = -BG + k * pitch
      const c = at(Fi, a, 0, -0.45)
      obox(st, [c[0], c[1]], [F.u[0], F.u[1]], k === 0 || k === 5 ? 0.75 : 0.42, 0.45, H0, H1 - 1.2, false)
    }
    for (let k = 0; k < 5; k++) {
      const a0 = -BG + k * pitch + 0.42, a1 = -BG + (k + 1) * pitch - 0.42
      const big = k === 2
      const zs = big ? H1 - 3.8 : H1 - 4.6
      fanPlane(win, Fi, [[a0, H0 + 1.0], [a1, H0 + 1.0], [a1, zs], ...(circlePts((a0 + a1) / 2, zs, (a1 - a0) / 2, detail ? 12 : 6).slice(1, detail ? 6 : 3) as P2[]), [a0, zs]], -0.85)
      if (detail) tubePath(st, Fi, [[a0, H0 + 1], [a0, zs], ...(circlePts((a0 + a1) / 2, zs, (a1 - a0) / 2, 12).slice(1, 6) as P2[]), [a1, zs], [a1, H0 + 1]], 0.09, -0.9, -0.3, false, false, false)
    }
    // entablature
    if (detail) tubePath(st, Fi, [[-BG, H1 - 0.8], [BG, H1 - 0.8]], 0.2, 0, 0.25, false, true, false)
  }
  cprism(st, rect(cx - BG - 0.2, cx + BG + 0.2, cy - BG - 0.2, cy + BG + 0.2), H1 - 1.2, H1, 0.25, true)
  // terrace of the azucenas: balustrade and the four corner jars
  balustrade(P, rect(cx - BG, cx + BG, cy - BG, cy + BG), H1, 1.1, 0.35)
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const c: XY = [cx + sx * (BG - 0.5), cy + sy * (BG - 0.5)]
    obox(st, c, [1, 0], 0.5, 0.5, H1, H1 + 1.6)
    lathe(brz, c[0], c[1], detail ? [[0.0, H1 + 1.6], [0.45, H1 + 1.7], [0.6, H1 + 2.3], [0.35, H1 + 2.9], [0.5, H1 + 3.3], [0.08, H1 + 3.6], [0.08, H1 + 4.6], [0, H1 + 4.7]] : [[0.5, H1 + 1.6], [0.6, H1 + 2.4], [0.3, H1 + 3.3], [0, H1 + 4.7]], detail ? 10 : 4, Math.PI / 4, detail)
  }
  // clock stage (7.6 m square, 60.45–65.3) and the star stage (6.0 m, 65.3–74.4)
  const stage = (half: number, z0: number, z1: number, w: number, zTop: number) => {
    prism(st, rect(cx - half, cx + half, cy - half, cy + half), z0, z1 - 0.5, false)
    cprism(st, rect(cx - half - 0.2, cx + half + 0.2, cy - half - 0.2, cy + half + 0.2), z1 - 0.5, z1, 0.2, true)
    for (const { F } of faces) {
      const Fi: PF = { ...F, o: [F.o[0] - F.n[0] * (GH - half), F.o[1] - F.n[1] * (GH - half), 0] }
      const zs = zTop - w
      fanPlane(win, Fi, [[-w, z0 + 0.6], [w, z0 + 0.6], [w, zs], ...(circlePts(0, zs, w, detail ? 12 : 6).slice(1, detail ? 6 : 3) as P2[]), [-w, zs]], 0.04)
      if (detail) tubePath(st, Fi, [[-w, z0 + 0.6], [-w, zs], ...(circlePts(0, zs, w, 12).slice(1, 6) as P2[]), [w, zs], [w, z0 + 0.6]], 0.14, 0, 0.22, false, false, false)
      if (detail) for (const s of [-1, 1]) {
        const c = at(Fi, s * (half - 0.35), 0, 0.2)
        obox(st, [c[0], c[1]], [F.u[0], F.u[1]], 0.35, 0.2, z0, z1 - 0.5, false)
      }
    }
  }
  // the stage of the clock: one wide arch a side (Alvesgaspar); the stage of the stars: a narrower one
  stage(3.8, H1, H2, 1.65, H2 - 0.7)
  balustrade(P, rect(cx - 3.8, cx + 3.8, cy - 3.8, cy + 3.8), H2, 0.9, 0.3)
  stage(3.0, H2, H3, 1.15, H3 - 2.2)
  if (detail) for (const { F } of faces) {
    const Fi: PF = { ...F, o: [F.o[0] - F.n[0] * (GH - 3.0), F.o[1] - F.n[1] * (GH - 3.0), 0] }
    tubePath(st, Fi, [[-2.7, H3 - 1.4], [2.7, H3 - 1.4]], 0.4, 0, 0.12, false, false, false) // the inscription band
  }
  // the round stage of the carambolas, the tinaja dome, the Giraldillo
  const n = detail ? 16 : 8
  lathe(st, cx, cy, [[2.4, H3], [2.4, H4 - 0.6], [2.75, H4 - 0.6], [2.75, H4], [0, H4]], n)
  if (true) {
    for (let k = 0; k < (detail ? 8 : 6); k++) {
      const t = (2 * Math.PI * (k + 0.5)) / (detail ? 8 : 6)
      const F = pf([cx + Math.cos(t) * 2.42, cy + Math.sin(t) * 2.42], [-Math.sin(t), Math.cos(t)], [Math.cos(t), Math.sin(t)])
      fanPlane(win, F, [[-0.5, H3 + 1], [0.5, H3 + 1], [0.5, H4 - 2], [0, H4 - 1.4], [-0.5, H4 - 2]], 0.03)
    }
  }
  lathe(st, cx, cy, detail ? [[2.2, H4], [2.2, H4 + 0.9], [1.9, H4 + 2.6], [1.3, H4 + 3.9], [0.65, H5 - 1.4], [0.55, H5 - 0.8], [0, H5 - 0.7]] : [[2.2, H4], [2.0, H4 + 2.2], [1.2, H4 + 3.9], [0.55, H5 - 1], [0, H5 - 0.7]], n, 0, true)
  // the tinaja (bronze ball) and the Giraldillo on its pedestal
  lathe(brz, cx, cy, [[0, H5 - 0.8], [0.6, H5 - 0.6], [0.73, H5], [0.6, H5 + 0.55], [0, H5 + 0.75]], detail ? 10 : 6, 0, true)
  lathe(brz, cx, cy, [[0.32, H5 + 0.7], [0.32, H5 + 3.8], [0.45, H5 + 4.1], [0.0, H5 + 4.2]], 6)
  // the figure: a robed body and the great shield (labarum) turned to the wind
  lathe(brz, cx, cy, [[0.55, H5 + 4.1], [0.45, H5 + 5.6], [0.3, H5 + 6.6], [0.22, H5 + 7.0], [0, H6]], detail ? 10 : 6)
  const sh: XY = [cx + 0.55, cy]
  obox(brz, sh, [0, 1], 0.9, 0.06, H5 + 5.0, H6 - 0.2) // the labarum, its flat face to +x
  bar(brz, [cx - 0.2, cy, H5 + 5.6], [cx - 0.9, cy, H6 + 0.4], 0.12, 0.12) // the palm
  void detail
}

/** The sebka lattice: lozenge ribs filling a recessed panel, flush with the face. */
function sebka(p: Part, F: PF, a0: number, a1: number, z0: number, z1: number, D: number) {
  const w = a1 - a0, cols = 2, cw = w / cols, ch = cw * 1.5
  const rows = Math.max(1, Math.round((z1 - z0 - 1.2) / ch))
  const hh = (z1 - z0 - 1.2) / rows
  const zz0 = z0 + 1.2
  // lobed arches at the foot
  for (let c = 0; c < cols; c++) tubePath(p, F, archPts(a0 + c * cw + 0.15, a0 + (c + 1) * cw - 0.15, z0 + 0.25, 0.6, 3), 0.1, -D, -0.05, false, false, false)
  // diagonal ribs: each lozenge cell is a diamond between column centres
  for (let r = 0; r < rows; r++) for (let c = 0; c <= cols; c++) {
    const a = a0 + c * cw, z = zz0 + r * hh
    const pts: Array<[P2, P2]> = []
    if (c < cols) pts.push([[a, z], [a + cw / 2, z + hh / 2]], [[a + cw / 2, z + hh / 2], [a, z + hh]])
    if (c > 0) pts.push([[a, z], [a - cw / 2, z + hh / 2]], [[a - cw / 2, z + hh / 2], [a, z + hh]])
    for (const [A, B] of pts) tubePath(p, F, [A, B], 0.09, -D, -0.05, false, false, false)
  }
}

if (import.meta.main) {
  const extras = { name: 'Seville Cathedral', source: 'generators/seville-cathedral.ts' }
  const nl = !!process.env.NOLIMIT
  await writeModel('seville-cathedral.glb', 'Seville Cathedral', build(false), nl ? 1e9 : 6500, nl ? 1e9 : 255_000, extras)
  await writeModel('seville-cathedral.detail.glb', 'Seville Cathedral', build(true), nl ? 1e9 : 40_000, nl ? 1e9 : 1536 * 1024, extras)
}
