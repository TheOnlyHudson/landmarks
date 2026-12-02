/**
 * Mosque–Cathedral of Córdoba (Mezquita-Catedral), procedural, CC0-1.0,
 * no textures.
 * bun generators/cordoba-mezquita.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/cordoba-mezquita.glb, the low model: the vast hall under its
 *   nineteen parallel gabled roofs, the outer walls with their buttress
 *   towers and stepped merlons, the horseshoe-arched gates with their red
 *   and white voussoirs on the west and east fronts, the Renaissance
 *   cathedral rising from the middle (the high nave and capilla mayor
 *   under lead gables, the crossing with its octagonal drum and dark
 *   pyramid, the transept arms, the aisles and buttress walls), the
 *   octagonal Capilla de Santa Teresa on the qibla wall, the chapels, the
 *   Courtyard of the Oranges with its walls and its arcaded galleries (real
 *   arches), the Puerta del Perdón and the bell tower in its stages.
 * - models/cordoba-mezquita.detail.glb: the same, with stepped merlons at
 *   their real pitch, finer arches, the gallery arcades' back faces,
 *   lattice windows on the hall's patio front, more gates, window frames,
 *   the tower's belfry arches and balconies.
 *
 * Frame: built turned to the hall's axis. The long walls of the outline
 * (OSM relation/12617845) run at 150.5° true, so the placement bearing is
 * 330.5: +y runs from the qibla wall to the courtyard (330.5° true), +x
 * across the naves (60.5°), z up, metres. Origin = area centroid of the
 * outline less the courtyard: lng -4.77944, lat 37.878877.
 *
 * Ground: the site falls about 6.5 m towards the river (Mapterhorn z15).
 * The hall and courtyard stand on a level platform about 5.5 m above the
 * lowest ground under the footprint (by the south-west corner), so every
 * OSM height is measured from FLOOR = 5.5 and the walls run down to y = 0:
 * the qibla (south) wall stands its full height above the street, the
 * north sinks into the hill as it does. Elevation 0.
 *
 * Evidence
 * - OSM relation/12617845 (building=mosque) and its parts: the nineteen
 *   naves way/1321666789, 711, 787, 788, 784, 710, 785, 786, 780, 781,
 *   782, 783, 776, 777, 778, 779, 775, 709, 774 (13 m, gabled; they give
 *   the nave lines), the four building phases way/1249448500…503, the
 *   buttresses (10 m: way/1321666729…765), the courtyard ranges
 *   way/1321666707, 717, 728, 773, 713 (10) and gallery roofs
 *   way/1322742656, 657, 1321903925, 1321901729 (10–13.5, skillion pairs),
 *   the Puerta de Santa Catalina way/1322950975, 976, 1321666725, 726;
 *   the cathedral: block way/363610845 (26), nave way/1323446835 (34,
 *   gabled), crossing way/1323599878 (30) and way/435905173 (40,
 *   pyramidal), clerestory walls way/1323603397, 1323600337 (24–26),
 *   aisle roofs way/1323669294, 1323672585 (17, skillion), buttress walls
 *   way/568522384…397 (19), chapels way/439391530 (15), 1323230457, 458
 *   (19, gabled), 1323230459 (22, pyramidal), 1323446836 (18), 1323217812
 *   (16), 1323230460 (16); the Capilla de Santa Teresa way/435905405 (26,
 *   pyramidal, octagon); the bell tower way/282228343 (11.5 m square,
 *   30), way/568522398 (9.1 m, 50), way/568522399 (6.8 m, 68); the Puerta
 *   del Perdón way/568522400 (24).
 * - Published (en/es.wikipedia "Mosque–Cathedral of Córdoba"): the
 *   courtyard 130 × 50 m; the Renaissance bell tower (Hernán Ruiz III,
 *   1593–1617) encasing Abd al-Rahman III's 47 m minaret; the tower is
 *   given as 54 m to the figure of St Raphael, which is used (OSM tags 68).
 * - Commons daylight photos (EVIDENCE):
 *   "Mezquita de Córdoba desde el aire (Córdoba, España).jpg" (Toni
 *     Castillo Quero, CC BY-SA 4.0: the whole complex from the south-west
 *     above; the roofs, the cathedral, the walls, buttresses and gates),
 *   "Vista desde la torre de la mezquita-catedral de Córdoba 01.jpg" and
 *     "… 02.jpg" (Rodelar, CC BY-SA 4.0: the cathedral's crossing, nave
 *     and buttresses, the courtyard and the hall roofs from the tower),
 *   "Mezquita de Córdoba, exterior del muro de la quibla..jpg" (Alonso de
 *     Mendoza, CC BY-SA 4.0: the walls, merlons and gates),
 *   "Torre Campanario. Mezquita-Catedral de Córdoba, Córdoba..JPG"
 *     (Roberto Chamoso G, CC BY-SA 4.0: the tower's stages),
 *   "Córdoba (Spain), Puente Romano and Mezquita.jpg" (Karl432,
 *     CC BY-SA 4.0: from the bridge, south),
 *   "Córdoba, exterior de la catedral-mezquita.jpg" (Macarrones,
 *     CC BY-SA 4.0: the cathedral over the courtyard wall and merlons),
 *   "Córdoba Spain - Mezquita de Córdoba - Cathedral of Our Lady of the
 *     Assumption - Exterior.1 (18374885030).jpg" (Julia Kostecka, CC BY 2.0:
 *     the courtyard galleries).
 *
 * Estimated from the photos: walls 10 m above the floor with stepped
 * merlons to 11.6; nave roofs eaves 10, ridges 13 (OSM); gates 4.4 m wide,
 * arches to 6.5 with a 9 m frame; the gallery arcades at a 6 m pitch; the
 * cathedral's walls (nave 26, crossing square to 29 with an octagonal drum
 * to 33.5 and its pyramid to 40, transept arms 24 with flat roofs behind
 * a parapet, the capilla mayor 24 with a gable to 30.5; the Capilla de
 * Santa Teresa's octagon 15 with its pyramid to 21, lower than OSM's 26
 * as the aerial shows it); the tower's stages (shaft to 30, belfry to 40, upper
 * stage to 46, cupola and figure to 54).
 *
 * Colours: the walls are golden limestone (every photo), pulled to the
 * palette's lightness 0xe5cf9c; the hall roofs weathered brown tile
 * 0xb39478; the cathedral's roofs a paler grey-brown tile 0xaba59e (the nave roof
 * reads grey from above, rosy-grey from the tower); the gutters between
 * the naves dark slate; the crossing's
 * pyramid and the tower's cupola dark slate 0x7c838a; the voussoirs
 * brick-red 0xb7664f.
 *
 * Night: the walls and the tower are floodlit (night photos): stone carries
 * _FLOODLIGHT; windows are dark, so the slate panels are `glass`.
 *
 * Fix pass (flicker, floating, open faces, terrain): the hall's outer walls
 * are 0.8 m thick with closed tops (the outline was open along its top), the
 * merlons stand on the wall tops behind the outer face (they hung half off
 * the walls, open underneath; the low model's are double-sided plates); the
 * gates' doors are their true horseshoe (the fan spilled under the
 * voussoirs) and stand on the street outside (STREET_W/E, Mapterhorn z15:
 * at FLOOR - 1.5 the map's ground buried them up to 2 m; the Puerta del
 * Perdón's street is 2.5 m above the courtyard); the hall's roofs cut only
 * over naves the cathedral or chapels cover, to their walls (a 2 m hole and
 * 0.2 m slots showed the hall's inside); the transepts' flat roofs on their
 * walls (they flickered with them), the capilla mayor's gable on a slab,
 * every overhanging slab, cornice, balcony and lintel closed underneath; the
 * south chapels flat between their roofs; the drum's windows on its faces
 * (they were buried at its corners); the west chapels from the ground; the
 * galleries' shaded back walls on the courtyard walls, and the arcades to the
 * hall's front.
 *
 * Doubts: the interior floor levels are simplified to one platform. The
 * east (Almanzor) front's buttresses are spaced evenly (OSM maps only a
 * few). Small lanterns over the maqsura and the courtyard's fountains and
 * trees are left out. The cathedral's east arm and transepts are drawn
 * from OSM and the aerial; their facades are seen only obliquely.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { earcut } from './dc-national-cathedral'
import { lathe, obox, prism, qf, stoneLight, tf, writeModel, type XY } from './prague-st-vitus-cathedral'
import { cprism, stepMerlon } from './seville-cathedral'

const STONE = { ...finish('cordoba-limestone', 0xe5cf9c), floodlight: stoneLight }
const TILE = finish('cordoba-roof-tile', 0xb39478)
const LEAD = finish('cordoba-cathedral-roof', 0xaba59e)
const SLATE = finish('cordoba-slate', 0x7c838a)
const WIN = { name: 'glass', color: PALETTE.window.color, roughness: 0.35 }
const RED = { ...finish('cordoba-voussoir', 0xb7664f), floodlight: stoneLight }

type Parts = { st: Part; tile: Part; lead: Part; sl: Part; win: Part; red: Part; detail: boolean }

const FLOOR = 5.5
const HW = FLOOR + 10 // hall walls
const HE = FLOOR + 10, HR = FLOOR + 13 // nave eaves, ridges
// the hall
const XW = -62.5, XE = 63.3, YS = -67.5, YN = 45.5
const NAVES = [-62.5, -55.2, -49.1, -42.0, -35.1, -28.2, -20.4, -13.4, -6.5, 0.1, 7.2, 13.1, 19.5, 25.6, 32.0, 38.1, 44.3, 50.7, 56.5, 63.3]
// the courtyard
const PYN = 107.0, PW0 = -56.2, PE0 = 56.5, PN0 = 100.6

function build(detail: boolean) {
  const P: Parts = { st: new Part(), tile: new Part(), lead: new Part(), sl: new Part(), win: new Part(), red: new Part(), detail }
  hall(P)
  cathedral(P)
  courtyard(P)
  tower(P)
  return [
    { part: P.st, material: STONE }, { part: P.tile, material: TILE }, { part: P.lead, material: LEAD },
    { part: P.sl, material: SLATE }, { part: P.win, material: WIN }, { part: P.red, material: RED },
  ] as Array<{ part: Part; material: MaterialSpec }>
}

const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/**
 * The street along the west and east walls, model metres (Mapterhorn z15 at
 * 6.25 m, `terrain.ts grid`, less the model's lowest point), by y. The gates
 * stand on it: at FLOOR - 1.5 everywhere they were buried up to 2 m.
 */
const STREET_W: Array<[number, number]> = [[-62.5, 2.1], [-56.25, 2.7], [-50, 3.1], [-43.75, 3.5], [-37.5, 4.9], [-25, 5.7], [-12.5, 5.8], [0, 6.0], [12.5, 5.5], [25, 6.0], [37.5, 5.7]]
const STREET_E: Array<[number, number]> = [[-62.5, 1.5], [-56.25, 1.8], [-50, 2.1], [-37.5, 4.2], [-25, 4.8], [-12.5, 4.9], [0, 4.8], [12.5, 4.9], [25, 4.8], [37.5, 5.8], [50, 5.9], [56.25, 5.9]]
function street(t: Array<[number, number]>, y: number) {
  if (y <= t[0][0]) return t[0][1]
  for (let i = 0; i < t.length - 1; i++) if (y <= t[i + 1][0]) return t[i][1] + ((y - t[i][0]) / (t[i + 1][0] - t[i][0])) * (t[i + 1][1] - t[i][1])
  return t[t.length - 1][1]
}
/** A gate's sill: on the street outside, never below the old FLOOR - 1.5. */
const sill = (g: number) => Math.max(FLOOR - 1.5, g)

/** A gabled roof over a rectangle, ridge along x or y, with gable ends in `gp`. */
function gable(roof: Part, gp: Part, x0: number, x1: number, y0: number, y1: number, ze: number, zr: number, alongY: boolean, ends = true) {
  if (alongY) {
    const xm = (x0 + x1) / 2
    qf(roof, [x0, y1, ze], [x0, y0, ze], [xm, y0, zr], [xm, y1, zr], [-1, 0, 1])
    qf(roof, [x1, y0, ze], [x1, y1, ze], [xm, y1, zr], [xm, y0, zr], [1, 0, 1])
    if (ends) {
      tf(gp, [x0, y0, ze], [x1, y0, ze], [xm, y0, zr], [0, -1, 0])
      tf(gp, [x1, y1, ze], [x0, y1, ze], [xm, y1, zr], [0, 1, 0])
    }
  } else {
    const ym = (y0 + y1) / 2
    qf(roof, [x0, y0, ze], [x1, y0, ze], [x1, ym, zr], [x0, ym, zr], [0, -1, 1])
    qf(roof, [x1, y1, ze], [x0, y1, ze], [x0, ym, zr], [x1, ym, zr], [0, 1, 1])
    if (ends) {
      tf(gp, [x0, y0, ze], [x0, ym, zr], [x0, y1, ze], [-1, 0, 0])
      tf(gp, [x1, y0, ze], [x1, y1, ze], [x1, ym, zr], [1, 0, 0])
    }
  }
}

/**
 * Stepped merlons along a straight wall top whose outer face runs from a to
 * b, n out: in detail closed boxes 0.7 thick standing on the wall top behind
 * that face, in the low model a thin double-sided plate just behind it (they
 * hung half off the wall, open underneath).
 */
function merlons(P: Parts, a: XY, b: XY, z: number, n: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  const pitch = P.detail ? 1.9 : 3.4, N = Math.floor(L / pitch)
  for (let k = 0; k < N; k++) {
    const s = (L - (N - 1) * pitch) / 2 + k * pitch
    const c: XY = [a[0] + u[0] * s, a[1] + u[1] * s]
    if (P.detail) stepMerlon(P.st, [c[0] - n[0] * 0.35, c[1] - n[1] * 0.35], u, 1.0, 0.7, z, 1.6, true)
    else {
      // a plate with a pointed top, drawn from both sides
      const o: XY = [c[0] - n[0] * 0.05, c[1] - n[1] * 0.05], h = 0.55
      const A: V3 = [o[0] - u[0] * h, o[1] - u[1] * h, z], B: V3 = [o[0] + u[0] * h, o[1] + u[1] * h, z]
      const C: V3 = [B[0], B[1], z + 1.0], D: V3 = [A[0], A[1], z + 1.0], T: V3 = [o[0], o[1], z + 1.6]
      for (const sd of [1, -1]) {
        qf(P.st, A, B, C, D, [n[0] * sd, n[1] * sd, 0])
        tf(P.st, D, C, T, [n[0] * sd, n[1] * sd, 0])
      }
    }
  }
}

/** A horseshoe-arched gate on a wall facing n at c: door, red-and-white arch, raised frame (alfiz). */
function gate(P: Parts, c: XY, n: XY, w: number, zSpring: number, z0 = FLOOR - 1.5) {
  const u: XY = [-n[1], n[0]], r = w / 2, seg = P.detail ? 12 : 6
  const at = (a: number, z: number, d: number): V3 => [c[0] + u[0] * a + n[0] * d, c[1] + u[1] * a + n[1] * d, z]
  // the horseshoe: a circle continuing 30° below the spring line each side
  const arc: [number, number][] = []
  const t0 = -Math.PI / 6, t1 = Math.PI + Math.PI / 6, R = r / Math.cos(Math.PI / 6)
  for (let k = 0; k <= seg; k++) { const t = t0 + ((t1 - t0) * k) / seg; arc.push([R * Math.cos(t), zSpring + R * Math.sin(t)]) }
  // the door leaves and the opening (dark), the voussoir ring, the frame
  const door: [number, number][] = [[-r, z0], [r, z0], ...arc]
  for (const [i, j, k] of earcut(door as XY[])) tf(P.win, at(...door[i], 0.05), at(...door[j], 0.05), at(...door[k], 0.05), [n[0], n[1], 0])
  const R2 = R + (P.detail ? 1.0 : 0.9)
  for (let k = 0; k < seg; k++) {
    const p0 = arc[k], p1 = arc[k + 1]
    const q0: [number, number] = [p0[0] * R2 / R, zSpring + (p0[1] - zSpring) * R2 / R], q1: [number, number] = [p1[0] * R2 / R, zSpring + (p1[1] - zSpring) * R2 / R]
    const part = P.detail && k % 2 ? P.st : P.red
    qf(part, at(...p0, 0.08), at(...p1, 0.08), at(...q1, 0.08), at(...q0, 0.08), [n[0], n[1], 0])
  }
  const fw = R2 + 0.5, ft = zSpring + R2 + 0.6
  if (P.detail) {
    for (const [a0, a1, z0f, z1f] of [[-fw, -fw + 0.35, z0, ft], [fw - 0.35, fw, z0, ft], [-fw, fw, ft - 0.35, ft]] as [number, number, number, number][]) {
      const cc = at((a0 + a1) / 2, 0, 0.15)
      obox(P.st, [cc[0], cc[1]], u, (a1 - a0) / 2, 0.15, z0f, z1f)
    }
  } else {
    const cc = at(0, 0, 0.12)
    obox(P.st, [cc[0], cc[1]], u, fw, 0.12, ft - 0.4, ft, true)
  }
}

// ---------------------------------------------------------------------------

/** Where the cathedral and chapels stand, the hall's own roofs stop. */
const CUTS: Array<[number, number, number, number]> = [
  [-28.6, 29.8, -21.8, 18.1], // the cathedral (to its walls: a 0.2 m slot showed the hall's inside)
  [-55.7, -5.9, -32.7, -21.3], // the chapels south of it
]

function hall(P: Parts) {
  const { st, tile, detail } = P
  // outer walls of the hall (its north side is the courtyard front): 0.8 m thick with closed tops,
  // so the roofs' eaves and the merlons stand on them (the outline's open top showed into the hall)
  for (const r of [rect(XW, XW + 0.8, YS, YN), rect(XE - 0.8, XE, YS, YN), rect(XW, XE, YS, YS + 0.8), rect(XW, XE, YN - 0.8, YN)]) prism(st, r, 0, HW, true)
  // the nineteen naves: gabled roofs, cut where the cathedral rises
  for (let i = 0; i < NAVES.length - 1; i++) {
    const x0 = NAVES[i], x1 = NAVES[i + 1], xm = (x0 + x1) / 2
    const spans: Array<[number, number]> = [[YS, YN]]
    for (const [cx0, cx1, cy0, cy1] of CUTS) {
      if (x0 < cx0 - 0.5 || x1 > cx1 + 0.5) continue // a nave only partly under it keeps its roof (it left a hole)
      for (let k = spans.length - 1; k >= 0; k--) {
        const [a, b] = spans[k]
        if (cy1 <= a || cy0 >= b) continue
        spans.splice(k, 1, ...([[a, cy0], [cy1, b]] as Array<[number, number]>).filter(([p, q]) => q - p > 0.5))
      }
    }
    for (const [a, b] of spans) gable(tile, st, x0 + 0.15, x1 - 0.15, a, b, HE, HR, true)
    // flat gutter between roofs
    if (i > 0) qf(P.sl, [x0 - 0.15, YS + 0.8, HE], [x0 + 0.15, YS + 0.8, HE], [x0 + 0.15, YN - 0.8, HE], [x0 - 0.15, YN - 0.8, HE], [0, 0, 1])
  }
  // merlons on the outer walls
  merlons(P, [XW, YS], [XW, YN], HW, [-1, 0])
  merlons(P, [XE, YS], [XE, YN], HW, [1, 0])
  merlons(P, [XW, YS], [XE, YS], HW, [0, -1])
  // buttress towers: the west and south from OSM, the east evenly
  const west = [-59.8, -47.3, -34.6, -21.5, -8.8, 5.5, 18.5, 31.2, 44.2]
  for (const y of west) obox(st, [XW - 0.8, y], [1, 0], 0.8, 1.4, 0, HW + 0.8, true)
  for (const x of [-56.0, -49.0, -42.0, -35.0, -24.2, -13.4, 0.5, 7.2, 14.0, 19.8, 26.0, 32.3, 38.4, 44.5, 53.6]) obox(st, [x, YS - 0.7], [1, 0], x === -24.2 || x === 53.6 ? 2.6 : 1.0, 0.7, 0, HW + 0.8, true)
  for (let y = -60; y < 44; y += 7.4) obox(st, [XE + 0.75, y], [1, 0], 0.75, 1.1, 0, HW + 0.8, true)
  for (const c of [[XW - 0.4, YS - 0.4], [XE + 0.4, YS - 0.4]] as XY[]) obox(st, c, [1, 0], 1.5, 1.5, 0, HW + 1.2, true)
  // gates: west (Calle Torrijos) and east (Almanzor's front)
  for (const y of detail ? [-53.5, -40.9, -28, -15.2, -2.0, 24.8, 37.7] : [-40.9, -15.2, 24.8]) { const z0 = sill(street(STREET_W, y)); gate(P, [XW, y], [-1, 0], 3.2, z0 + 4.7, z0) }
  for (let y = -56.3; y < 44; y += 7.4 * (detail ? 1 : 2)) { const z0 = sill(street(STREET_E, y)); gate(P, [XE, y], [1, 0], 3.0, z0 + 4.5, z0) }
  // the courtyard front of the hall: an arch per nave (closed with lattices)
  for (let i = 0; i < NAVES.length - 1; i++) {
    const xm = (NAVES[i] + NAVES[i + 1]) / 2, w = (NAVES[i + 1] - NAVES[i]) * 0.55
    archPanel(P.win, [xm, YN], [0, 1], w / 2, FLOOR, FLOOR + 3.6, detail ? 8 : 4)
  }
  // the Capilla de Santa Teresa: octagon on the qibla wall with a tiled pyramid
  const oc: XY = [-6.1, -61.2]
  lathe(st, oc[0], oc[1], [[7.6, 0], [7.6, FLOOR + 15.0], [7.9, FLOOR + 15.0], [7.9, FLOOR + 15.6]], 8, Math.PI / 8)
  lathe(tile, oc[0], oc[1], [[7.9, FLOOR + 15.6], [1.0, FLOOR + 20.6], [0, FLOOR + 21.2]], 8, Math.PI / 8)
  // west chapels (16)
  prism(st, rect(-61.6, -49.1, 6.0, 13.1), 0, FLOOR + 13, false)
  gable(tile, st, -61.6, -49.1, 6.0, 13.1, FLOOR + 13, FLOOR + 16, false)
  obox(st, [-58.1, -10.85], [1, 0], 2.9, 3.25, 0, FLOOR + 13)
  lathe(tile, -58.1, -10.85, [[4.2, FLOOR + 13], [0, FLOOR + 16]], 4, Math.PI / 4)
}

/** A round-headed opening or window, flat on a wall facing n. */
function archPanel(p: Part, c: XY, n: XY, hw: number, z0: number, zs: number, seg: number) {
  const u: XY = [-n[1], n[0]], o: XY = [c[0] + n[0] * 0.05, c[1] + n[1] * 0.05]
  const pts: V3[] = [[o[0] - u[0] * hw, o[1] - u[1] * hw, z0], [o[0] + u[0] * hw, o[1] + u[1] * hw, z0]]
  for (let k = 0; k <= seg; k++) { const t = (Math.PI * k) / seg; pts.push([o[0] + u[0] * hw * Math.cos(t), o[1] + u[1] * hw * Math.cos(t), zs + hw * Math.sin(t)]) }
  for (let i = 1; i < pts.length - 1; i++) tf(p, pts[0], pts[i], pts[i + 1], [n[0], n[1], 0])
}

// ---------------------------------------------------------------------------

function cathedral(P: Parts) {
  const { st, lead, sl, win, detail } = P
  const F = FLOOR
  // aisles: low, their lean-to roofs among the hall's (Rodelar photo)
  for (const [y0, y1, yw] of [[4.7, 18.1, 4.7], [-21.8, -9.6, -9.6]]) {
    prism(st, rect(-28.6, 29.8, y0, y1), F, F + 12, false)
    const yo = yw === 4.7 ? y1 : y0
    qf(P.tile, [-28.6, yo, F + 12], [29.8, yo, F + 12], [29.8, yw, F + 15], [-28.6, yw, F + 15], [0, yo > yw ? 1 : -1, 2])
    for (const x of [-28.6, 29.8]) tf(st, [x, yo, F + 12], [x, yw, F + 15], [x, yw, F + 12], [x < 0 ? -1 : 1, 0, 0])
    // buttress walls stepping down from the clerestory across the aisles (OSM, 19 m)
    const yo2 = yo + (yo > yw ? 0.6 : -0.6)
    for (const x of [-27.9, -20.1, -13.1, -6.4, 20.6, 27.5]) {
      const sec = (xx: number): V3[] => [[xx, yw, F], [xx, yo2, F], [xx, yo2, F + 14.5], [xx, yw, F + 22.5]]
      const A = sec(x - 0.7), B = sec(x + 0.7)
      for (let k = 0; k < 4; k++) {
        const k2 = (k + 1) % 4, m = [(A[k][1] + A[k2][1]) / 2 - (yw + yo2) / 2, (A[k][2] + A[k2][2]) / 2 - (F + 10)]
        if (k === 0) continue
        qf(st, A[k], A[k2], B[k2], B[k], [0, m[0], m[1]])
      }
      for (const [S, sx] of [[A, -1], [B, 1]] as [V3[], number][]) { tf(st, S[0], S[1], S[2], [sx, 0, 0]); tf(st, S[0], S[2], S[3], [sx, 0, 0]) }
    }
  }
  // the nave (coro): walls to 26, lead gable to 34, along x
  prism(st, rect(-28.6, -0.1, -9.6, 4.7), F, F + 26, false)
  cprism(st, rect(-28.9, -0.1, -9.9, 5.0), F + 25.4, F + 26, 0, true) // closed under its overhang
  gable(lead, st, -28.9, -0.1, -9.9, 5.0, F + 26, F + 34, false)
  for (const x of [-24.6, -17.8, -10.8, -4.0]) for (const [yy, s] of [[4.7, 1], [-9.6, -1]] as [number, number][]) archPanel(win, [x, yy], [0, s], 1.4, F + 19.5, F + 23.2, detail ? 8 : 3)
  archPanel(win, [-28.6, -2.45], [-1, 0], 2.0, F + 18.5, F + 23, detail ? 10 : 4) // west window
  // the capilla mayor (east arm): walls to 24, lead gable to 30
  prism(st, rect(14.4, 29.8, -9.6, 4.7), F, F + 23.4, false)
  cprism(st, rect(14.4, 30.1, -9.9, 5.0), F + 23.4, F + 24, 0, true) // the eaves' slab (the gable overhung open walls)
  gable(lead, st, 14.4, 30.1, -9.9, 5.0, F + 24, F + 30.5, false)
  for (const [yy, s] of [[4.7, 1], [-9.6, -1]] as [number, number][]) for (const x of [18.5, 25.5]) archPanel(win, [x, yy], [0, s], 1.3, F + 18, F + 21.5, detail ? 8 : 3)
  // transept arms: walls to 24, gables to 30 along y
  for (const [y0, y1] of [[6.3, 18.1], [-21.8, -11.3]]) {
    prism(st, rect(-0.1, 14.4, y0, y1), F, F + 24, false)
    cprism(lead, rect(-0.1, 14.4, y0, y1), F + 24, F + 24.25, 0.15) // flat behind the parapet (Rodelar photo), on the walls
    for (const [a, b] of [[[-0.1, y1 > 10 ? y1 : y0], [14.4, y1 > 10 ? y1 : y0]]] as [XY, XY][]) obox(st, [(a[0] + b[0]) / 2, a[1]], [1, 0], 7.4, 0.3, F + 24, F + 25.2, true, true)
    const yy = y1 > 10 ? y1 : y0, s = y1 > 10 ? 1 : -1
    archPanel(win, [7.15, yy], [0, s], 2.2, F + 16, F + 21, detail ? 10 : 4)
  }
  // the crossing: square to 29, octagonal drum to 33.5, dark pyramid to 40, lantern
  prism(st, rect(-0.1, 14.4, -11.3, 6.3), F, F + 29, false)
  cprism(st, rect(-0.4, 14.7, -11.6, 6.6), F + 28.4, F + 29, 0.2, true)
  const cc: XY = [7.15, -2.5]
  lathe(st, cc[0], cc[1], [[7.6, F + 29], [7.6, F + 33.5], [8.0, F + 33.5], [8.0, F + 34.0]], 8, Math.PI / 8)
  for (let k = 0; k < 8; k++) {
    const t = (Math.PI * k) / 4 // the middle of each face of the drum (they stood at its corners, buried)
    const r = 7.6 * Math.cos(Math.PI / 8)
    archPanel(win, [cc[0] + Math.cos(t) * r, cc[1] + Math.sin(t) * r], [Math.cos(t), Math.sin(t)], 0.9, F + 30.0, F + 32.0, detail ? 6 : 2)
  }
  lathe(sl, cc[0], cc[1], detail ? [[8.0, F + 34], [6.6, F + 36.2], [4.4, F + 38.2], [1.6, F + 39.4], [1.2, F + 39.6]] : [[8.0, F + 34], [5.2, F + 37.6], [1.2, F + 39.5]], 8, Math.PI / 8)
  lathe(st, cc[0], cc[1], [[1.2, F + 39.4], [1.2, F + 41.2], [0, F + 42.6]], detail ? 8 : 6)
  // chapels to the south (15–22)
  prism(P.st, rect(-55.7, -5.9, -32.7, -21.3), F, F + 15, true) // flat between its roofs (they left it open)
  gable(P.tile, st, -55.7, -28.0, -32.6, -21.3, F + 15, F + 19, false)
  gable(P.tile, st, -28.0, -20.5, -30.6, -22.6, F + 15, F + 19, false)
  lathe(P.tile, -16.6, -26.6, [[5.6, F + 15], [0, F + 22]], 4, Math.PI / 4)
  gable(P.tile, st, -12.6, -5.9, -32.7, -21.5, F + 15, F + 18, true)
}

// ---------------------------------------------------------------------------

function courtyard(P: Parts) {
  const { st, tile, detail } = P
  // outer walls (10 m above the floor) round the courtyard, with merlons
  const ow: Array<[XY, XY]> = [[[XW, YN], [XW, PYN]], [[XW, PYN], [-37.0, PYN]], [[-17.2, PYN], [XE, PYN]], [[XE, PYN], [XE, YN]]]
  for (const [a, b] of ow) {
    const isX = a[1] === b[1]
    const r = isX ? rect(Math.min(a[0], b[0]), Math.max(a[0], b[0]), a[1] - 1.2, a[1]) : rect(a[0] < 0 ? a[0] : a[0] - 1.2, a[0] < 0 ? a[0] + 1.2 : a[0], Math.min(a[1], b[1]), Math.max(a[1], b[1]))
    prism(st, r, 0, HW, true)
    merlons(P, a, b, HW, isX ? [0, 1] : [a[0] < 0 ? -1 : 1, 0])
  }
  // buttresses on the courtyard walls
  for (const y of [53.4, 58.9, 66, 79, 92]) obox(st, [XE + 0.75, y], [1, 0], 0.75, 1.0, 0, HW + 0.8, true)
  for (const y of [57, 70, 83, 96]) obox(st, [XW - 0.75, y], [1, 0], 0.75, 1.0, 0, HW + 0.8, true)
  for (const x of [-8, 5, 18, 31, 44]) obox(st, [x, PYN + 0.7], [1, 0], 1.0, 0.7, 0, HW + 0.8, true)
  // the galleries: gabled roofs over 5–6 m deep walks, arcades facing the courtyard
  gable(tile, st, XW, PW0, YN, PN0, FLOOR + 10, FLOOR + 13.5, true)
  gable(tile, st, PE0, XE, YN, PN0, FLOOR + 10, FLOOR + 13.5, true)
  gable(tile, st, XW, XE, PN0, PYN - 1.2, FLOOR + 10, FLOOR + 13.5, false)
  arcade(P, [PW0, YN], [PW0, PN0], [1, 0], PW0 - (XW + 1.2) - 0.05)
  arcade(P, [PE0, PN0], [PE0, YN], [-1, 0], XE - 1.2 - PE0 - 0.05)
  arcade(P, [PE0, PN0], [PW0, PN0], [0, -1], PYN - 1.2 - PN0 - 0.05)
  // the Puerta de Santa Catalina on the east wall, the Puerta del Perdón in the north
  gate(P, [XE, 56.2], [1, 0], 3.4, 5.9 + 5.5, 5.9) // the street there: 5.9
  obox(st, [-21.35, 102.5], [1, 0], 4.05, 5.45, 0, FLOOR + 18.5)
  cprism(st, rect(-25.6, -17.1, 96.8, 108.2), FLOOR + 18.5, FLOOR + 19.2, 0.2, true)
  // the Puerta del Perdón: the street outside is about 8.1 (2.5 m above the courtyard), the courtyard 6.5 inside
  gate(P, [-21.35, 107.95], [0, 1], 4.4, 8.1 + 7.1, 8.1)
  if (detail) gate(P, [-21.35, 97.05], [0, -1], 4.0, 6.5 + 6.5, 6.5)
  for (let k = 0; k < 3; k++) stepMerlon(st, [-24.2 + k * 2.85, 102.5], [1, 0], 1.3, 9.6, FLOOR + 19.2, 1.8, detail)
}

/**
 * An open arcade along a straight line a→b (n facing the courtyard): round
 * arches on piers at a 6 m pitch, the wall standing to the gallery eaves.
 */
function arcade(P: Parts, a: XY, b: XY, n: XY, back: number) {
  const { st, detail } = P
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  const nb = Math.round(L / 6.0), bw = L / nb, T = 0.7, pier = 0.6, seg = detail ? 8 : 3
  const z0 = FLOOR, zi = FLOOR + 3.6, zt = FLOOR + 10
  for (let i = 0; i < nb; i++) {
    const A: XY = [a[0] + u[0] * bw * i, a[1] + u[1] * bw * i]
    const r = (bw - 2 * pier) / 2
    const arc: [number, number][] = []
    for (let k = 0; k <= seg; k++) { const t = Math.PI - (Math.PI * k) / seg; arc.push([bw / 2 + r * Math.cos(t), zi + r * Math.sin(t)]) }
    const poly: [number, number][] = [[0, 0], [pier, 0], [pier, zi], ...arc.slice(1, -1), [bw - pier, zi], [bw - pier, 0], [bw, 0], [bw, zt], [0, zt]]
    const at3 = (s: number, z: number, d: number): V3 => [A[0] + u[0] * s + n[0] * d, A[1] + u[1] * s + n[1] * d, z]
    for (const [i0, i1, i2] of earcut(poly as XY[])) {
      tf(st, at3(...poly[i0], 0), at3(...poly[i1], 0), at3(...poly[i2], 0), [n[0], n[1], 0])
      if (detail) tf(st, at3(...poly[i0], -T), at3(...poly[i1], -T), at3(...poly[i2], -T), [-n[0], -n[1], 0])
    }
    const edge: [number, number][] = [[pier, 0], [pier, zi], ...arc.slice(1, -1), [bw - pier, zi], [bw - pier, 0]]
    for (let k = 0; k < edge.length - 1; k++) {
      const p0 = edge[k], p1 = edge[k + 1], mx = (p0[0] + p1[0]) / 2 - bw / 2
      qf(st, at3(...p0, 0), at3(...p1, 0), at3(...p1, -T), at3(...p0, -T), [-u[0] * mx, -u[1] * mx, -Math.max(0, (p0[1] + p1[1]) / 2 - zi)])
    }
    // the shaded back wall of the walk, so the arches read open
    // (on the courtyard wall's inner face: it hung 0.6 m in front of it)
    const W0 = at3(0, 0, -back), W1 = at3(bw, 0, -back)
    qf(P.win, [W0[0], W0[1], 0], [W1[0], W1[1], 0], [W1[0], W1[1], zi + r], [W0[0], W0[1], zi + r], [n[0], n[1], 0])
  }
}

// ---------------------------------------------------------------------------

/** The Renaissance bell tower round the minaret, in its stages (Chamoso photo). */
function tower(P: Parts) {
  const { st, sl, win, detail } = P
  const c: XY = [-31.15, 102.75], F = FLOOR
  // the square shaft (the minaret encased), 11.5 m, to 30, balconies at 21 and 30
  prism(st, rect(c[0] - 5.75, c[0] + 5.75, c[1] - 5.75, c[1] + 5.75), 0, F + 29.4, false)
  cprism(st, rect(c[0] - 6.1, c[0] + 6.1, c[1] - 6.1, c[1] + 6.1), F + 29.4, F + 30.2, 0.2, true)
  obox(st, c, [1, 0], 6.05, 6.05, F + 20.6, F + 21.1, true, true)
  for (const [nx, ny] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as XY[]) {
    const f: XY = [c[0] + nx * 5.75, c[1] + ny * 5.75]
    for (const z of detail ? [12, 16.5, 24.5] : [16.5, 24.5]) archPanel(win, f, [nx, ny], 0.55, F + z, F + z + 1.8, detail ? 6 : 2)
  }
  // the belfry, 9.1 m, to 40: two arches a side with the bells, corner piers
  const B = 4.55
  for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) obox(st, [c[0] + dx * (B - 0.6), c[1] + dy * (B - 0.6)], [1, 0], 0.6, 0.6, F + 30.2, F + 39.2, false)
  for (const [nx, ny] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as XY[]) {
    const u: XY = [-ny, nx], q: XY = [c[0] + nx * (B - 0.3), c[1] + ny * (B - 0.3)]
    obox(st, q, u, 0.35, 0.3, F + 30.2, F + 39.2, false) // the middle pier
    obox(st, q, u, B - 1.2, 0.3, F + 36.6, F + 39.2, false, true) // the arch heads, closed underneath
  }
  obox(win, c, [1, 0], 3.2, 3.2, F + 30.2, F + 38.8, false)
  cprism(st, rect(c[0] - B - 0.3, c[0] + B + 0.3, c[1] - B - 0.3, c[1] + B + 0.3), F + 39.2, F + 40.2, 0.2, true)
  // the upper stage, 6.8 m, to 46, an arch a side
  prism(st, rect(c[0] - 3.4, c[0] + 3.4, c[1] - 3.4, c[1] + 3.4), F + 40.2, F + 45.4, false)
  cprism(st, rect(c[0] - 3.7, c[0] + 3.7, c[1] - 3.7, c[1] + 3.7), F + 45.4, F + 46.0, 0.2, true)
  for (const [nx, ny] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as XY[]) archPanel(win, [c[0] + nx * 3.4, c[1] + ny * 3.4], [nx, ny], 1.1, F + 41.0, F + 43.4, detail ? 8 : 3)
  // corner pinnacles on the belfry cornice
  for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const q: XY = [c[0] + dx * (B - 0.1), c[1] + dy * (B - 0.1)]
    lathe(st, q[0], q[1], detail ? [[0.35, F + 40.2], [0.35, F + 41.0], [0.5, F + 41.4], [0, F + 43.0]] : [[0.45, F + 40.2], [0, F + 42.8]], detail ? 8 : 4, Math.PI / 4)
  }
  // the cupola and the figure of St Raphael
  lathe(sl, c[0], c[1], detail ? [[2.6, F + 46], [2.5, F + 47.2], [1.8, F + 48.6], [0.6, F + 49.4], [0.3, F + 49.6]] : [[2.6, F + 46], [1.6, F + 48.8], [0.3, F + 49.6]], detail ? 12 : 6, 0, true)
  lathe(st, c[0], c[1], [[0.45, F + 49.5], [0.45, F + 51], [0.3, F + 52.8], [0, F + 54]], detail ? 8 : 4)
}

if (import.meta.main) {
  const extras = { name: 'Mosque–Cathedral of Córdoba', source: 'generators/cordoba-mezquita.ts' }
  const nl = !!process.env.NOLIMIT
  await writeModel('cordoba-mezquita.glb', 'Mosque–Cathedral of Córdoba', build(false), nl ? 1e9 : 6500, nl ? 1e9 : 255_000, extras)
  await writeModel('cordoba-mezquita.detail.glb', 'Mosque–Cathedral of Córdoba', build(true), nl ? 1e9 : 40_000, nl ? 1e9 : 1536 * 1024, extras)
}
