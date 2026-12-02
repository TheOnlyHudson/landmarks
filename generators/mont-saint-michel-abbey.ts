/**
 * The abbey of Mont-Saint-Michel (Manche): procedural, CC0-1.0, no textures.
 *   bun generators/mont-saint-michel-abbey.ts
 * writes models/mont-saint-michel-abbey.glb (low) and
 * models/mont-saint-michel-abbey.detail.glb (detail, drawn from z16).
 * Uses the kit exported by versailles-palace.ts.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 340.5 (the
 * church's axis runs along the model's x, choir to +x; the Merveille is on
 * the model's +y side, the Logis abbatiaux on -y). Origin: the area-weighted
 * centroid of the abbey's OSM buildings at -1.5115401, 48.6360812.
 *
 * Modelled: the abbey buildings only, each from its OSM outline, standing
 * on substructures that run down to y = 0 into the rock (the rock and the
 * village are not modelled): the abbey church on the summit, with the
 * Romanesque nave and its aisles, the classical west front, the transept,
 * the crossing tower with its belfry openings, the slate pyramid and the
 * openwork spire carrying the gilded Saint Michael; the Flamboyant Gothic
 * choir with its tall windows, the ambulatory and chapels and the ring of
 * flying buttresses with their pinnacles; the Merveille on the north, its
 * tall buttressed north wall with the refectory's lancets and its roof, the
 * cloister's galleries; the Logis abbatiaux stepping down the south side;
 * Belle Chaise, the Châtelet gatehouse with its two turrets and the Tour
 * Perrine on the east; the west terrace with its parapet and the
 * substructures under it.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11 with the API map call: way/322437078
 *   (Église abbatiale), way/322436982 (La Merveille), way/322437049 and
 *   way/322437048 (Logis abbatiaux), way/322437000 (Belle Chaise),
 *   way/322437046 (Le Châtelet), way/322437071 (Tour Perrine),
 *   way/322436958 (the western substructures), relation/4491639 (cloister),
 *   and the church's parts way/777804804..811, way/777857362..366,
 *   way/778037045, way/778234244..252 (heights: nave 24-27, crossing tower
 *   53 with a 13 m pyramid, spire tip 79, choir 38 with a 6 m roof,
 *   ambulatory 13, flying buttresses 13-26).
 *   The parts carry the note "add 90 on height for metres above sea level";
 *   that would put the spire tip at 169 m. Here they are taken above the
 *   church floor at 80 m (the west terrace on Mapterhorn is 80.0 m), which
 *   puts the spire tip at 159 m and the statue's head at 162.5 m. The lead's
 *   "92.7 m above sea" cannot be the spire (the summit terrace alone is 80
 *   m); see Doubts.
 * - Terrain: Mapterhorn z15 (IGN bare earth). The model's y = 0 is the
 *   lowest ground under the abbey's footprint, Z0 below; every height here
 *   is written above sea level and shifted by Z0.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   p1 Pethrus, "Fr Mont-Saint-Michel View from South.JPG", CC BY-SA 3.0;
 *     https://commons.wikimedia.org/wiki/File:Fr_Mont-Saint-Michel_View_from_South.JPG
 *   p2 Zairon, "Le Mont-Saint-Michel Abbaye de Mont-Saint-Michel Südseite
 *     03.jpg", CC BY-SA 4.0 (the south side: Logis abbatiaux, nave, tower,
 *     choir with its pinnacles, spire and statue; heights scaled at 11 px/m
 *     from the spire);
 *     https://commons.wikimedia.org/wiki/File:Le_Mont-Saint-Michel_Abbaye_de_Mont-Saint-Michel_S%C3%BCdseite_03.jpg
 *   p3 Florian Pépellin, "Mont Saint-Michel vu à contre-jour du large au nord
 *     (été 2019).JPG", CC BY-SA 4.0 (the silhouette from the north);
 *     https://commons.wikimedia.org/wiki/File:Mont_Saint-Michel_vu_%C3%A0_contre-jour_du_large_au_nord_(%C3%A9t%C3%A9_2019).JPG
 *   p4 John Samuel, "West terrace of Mont Saint-Michel Abbey 01.jpg", CC
 *     BY-SA 4.0 (the west front and terrace);
 *     https://commons.wikimedia.org/wiki/File:West_terrace_of_Mont_Saint-Michel_Abbey_01.jpg
 *   p7 Nilington, "Mont St. Michel Spire.JPG", public domain (tower, spire);
 *     https://commons.wikimedia.org/wiki/File:Mont_St._Michel_Spire.JPG
 *   a1 Lieven Smits, "Mont Saint-Michel aerial.png", CC BY-SA 4.0 (from the
 *     north-west: the Merveille's buttressed north wall and roofs);
 *     https://commons.wikimedia.org/wiki/File:Mont_Saint-Michel_aerial.png
 *   a2 Amaustan, "Mont-Saint-Michel vu du ciel.jpg", CC BY-SA 4.0.
 *     https://commons.wikimedia.org/wiki/File:Mont-Saint-Michel_vu_du_ciel.jpg
 *
 * Numbers (above sea level)
 * - From OSM parts over the 80 m floor: nave walls 101, ridge 107; aisles
 *   90.5; west front 101; transept 96, ridge 104; tower 120, pyramid to 133;
 *   spire to 159; choir walls 112, ridge 118; ambulatory 93; flying
 *   buttresses 93-106.
 * - Estimated from p2 and a1: Merveille walls to 89 and roof ridge 98;
 *   Logis abbatiaux to 89, ridges 93-94; Belle Chaise 84 (roof 88); Châtelet
 *   78; Tour Perrine 85 (roof 89); cloister galleries 80-86.
 * - Colour: granite #a8987e sampled from p2 (warm grey-brown), slate kept.
 * Doubts: the OSM height base (see above); the substructures' faces below
 *   the summit carry buttress strips about every 7 m and window rows from
 *   p2 and a1, their spacing evened out; the Merveille's west end and the cloister's roofs are simplified.
 *
 * Fixes (2026-12): see-through cracks and buttresses on glass.
 * - Cracks, found by welding at 1 cm, listing boundary edges 1-60 cm from
 *   any other surface that can see out, and casting rays from just inside
 *   every stone face (before: 446 / 751 crack edges and 128 / 115 leaking
 *   probes, low / detail; after: 0 edges, 3 single probes at thin tips and
 *   corners). Closed: the ambulatory roof, whose top edge stopped 1-2.5 m
 *   short of the clerestory, now runs from the ambulatory's walls up to the
 *   clerestory's (square across the straight bays, radial round the apse);
 *   the flying buttresses, which stopped 0.15 m off the wall and were open
 *   underneath, are closed beams with their heads 0.3 m into the pier; the
 *   outer piers are capped in the low model too; the cloister galleries'
 *   lean-to roofs faced down (invisible from above) and their outer walls
 *   stopped 3 m under the roof's high edge; the nave and aisles stopped
 *   1.6 m short of the west front (an open slot behind it), the front had no
 *   back and its pediment was a single-sided triangle; the buttress strips'
 *   lower blocks, the Merveille's and the tower's cornices and the terrace
 *   parapet had open tops or ends; the spire's core began above the
 *   pyramid's surface, its crockets stood 0.16 m off it, its gilt bands were
 *   inside it, the statue's foot and wings were open; the tower's pyramid
 *   overhung its cornice by 0.45 m on the north and south (the tower is not
 *   square); stair cones, turret feet and the Logis roofs' overhanging eaves
 *   were open underneath (those roofs now get a soffit); the south transept
 *   arm, the OSM slot between the church and the Merveille and the notch
 *   under the Merveille's east end had nothing under them: filled down to
 *   the foot.
 * - Buttresses on glass: the eight flyers landed at fixed points, five of
 *   them on clerestory windows. Each face of the clerestory is now one bay
 *   (one window; two lights and a stone mullion in the detail, instead of a
 *   mullion strip stacked on the glass), and a flyer springs from every
 *   corner of the ring but the two against the tower: 10 in the detail, 7 in
 *   the low model. The substructures' windows are laid out in the bays
 *   between their buttress strips; on the Merveille's north face the halls'
 *   windows sit in the bays between its buttresses, which now run down to
 *   the foot (the face had two unaligned systems over its windows); the south
 *   aisle's last window (behind the transept's stair turret) and the
 *   ambulatory's north windows (0.9 m from a Merveille buttress) are gone.
 *   No window has stone within 1.5 m in front of it.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { lathe, triangulate } from './chi-aon-center'
import { K, type XY } from './versailles-palace'

const { box, wall, wpoly, wbox, rectS, arched, qOut, tOut } = K

/** Sea level of the model's y = 0: the lowest Mapterhorn ground under the footprint. */
const Z0 = 41.0
const F = 80 // the church floor and the summit terraces, m above sea
const A = (asl: number) => asl - Z0

const MAT = {
  granite: { ...finish('granite', 0xa8987e), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.3 : 0.9) },
  slate: finish('slate', 0x66717f),
  win: PALETTE.window,
  gilt: finish('gilt', 0xd8b153, 0.6),
}

// OSM outlines in the model frame (simplified to 0.35 m)
const WEST: XY[] = [[-27.1, 14.6], [-25.6, 3.8], [-25.6, 2.1], [-26.3, 1.6], [-25.7, 0.3], [-25.7, -2.8], [-26.3, -3.3], [-25.7, -4.6], [-26.3, -6.0], [-25.7, -6.2], [-25.8, -10.0], [-26.3, -10.3], [-25.8, -12.1], [-26.4, -12.3], [-26.4, -13.0], [-25.8, -13.5], [-25.8, -14.6], [-43.3, -14.2], [-43.0, -20.0], [-37.1, -27.0], [-40.6, -33.2], [-59.8, -22.1], [-59.0, -21.0], [-62.8, -20.5], [-62.9, -20.1], [-66.7, -20.1], [-66.1, -14.2], [-60.1, -14.8], [-59.9, -11.0], [-63.5, -10.7], [-63.3, -7.6], [-59.6, -7.7], [-60.2, -3.6], [-63.0, -1.7], [-61.2, 0.7], [-53.6, 2.2], [-53.5, 10.2], [-52.9, 11.8], [-49.8, 11.8], [-49.8, 13.4], [-48.5, 13.4], [-48.4, 14.2], [-46.2, 14.2], [-46.1, 12.4], [-44.3, 12.4], [-44.2, 16.3], [-41.2, 16.4], [-41.0, 13.0], [-27.3, 13.6]] // way/322436958
const STAIR_S: XY[] = [[-3.7, -39.6], [-2.9, -38.1], [-0.8, -38.0], [0.2, -39.5], [-0.5, -41.2], [-2.9, -41.1]] // way/322436981
const MERVEILLE: XY[] = [[49.9, 9.5], [49.5, 10.9], [50.5, 11.5], [50.3, 9.5], [51.6, 7.7], [54.2, 7.4], [55.8, 8.8], [56.1, 10.9], [54.5, 12.6], [50.8, 13.3], [51.5, 17.7], [52.6, 17.4], [53.1, 18.8], [51.5, 19.2], [52.2, 23.5], [53.9, 23.2], [54.1, 24.8], [52.4, 24.9], [52.5, 26.7], [51.1, 26.9], [51.0, 25.6], [15.0, 31.4], [15.7, 33.9], [13.4, 34.3], [13.4, 33.3], [10.1, 33.8], [10.2, 35.3], [8.7, 35.6], [8.7, 34.0], [6.1, 34.4], [6.4, 36.0], [4.7, 36.2], [4.7, 34.7], [2.2, 34.9], [2.6, 36.7], [1.4, 36.9], [1.1, 35.1], [-1.7, 35.6], [-1.4, 37.7], [-6.7, 38.6], [-7.0, 36.7], [-9.5, 37.0], [-9.2, 38.8], [-10.4, 39.1], [-10.8, 37.2], [-13.3, 37.2], [-13.0, 39.2], [-20.5, 40.3], [-21.0, 35.4], [-18.5, 35.6], [-18.7, 33.3], [-16.6, 33.4], [-15.9, 23.4], [-26.8, 21.9], [-27.1, 14.6], [-25.6, 3.8], [-3.0, 3.4], [-3.1, 13.1], [7.0, 13.0], [7.0, 6.9], [12.3, 6.1], [12.9, 8.1], [12.5, 8.9], [10.8, 9.6], [11.6, 10.3], [16.8, 9.4], [17.4, 8.9], [17.5, 9.3], [21.5, 8.6], [21.5, 8.2], [22.2, 8.1], [22.3, 8.5], [26.7, 7.7], [26.6, 7.3], [27.1, 7.1], [27.3, 7.6], [30.8, 7.1], [30.7, 6.6], [31.3, 7.0], [42.2, 5.2], [43.0, 9.9]] // way/322436982
const STAIR_E: XY[] = [[27.5, -26.1], [27.0, -25.3], [27.9, -23.8], [29.7, -24.2], [29.5, -26.0], [28.7, -26.4]] // way/322436984
const BELLE_CHAISE: XY[] = [[33.7, -13.9], [38.7, -16.0], [46.1, -18.0], [46.6, -17.7], [52.3, -21.8], [57.4, -10.2], [55.3, -9.2], [54.9, -10.8], [50.1, -8.9], [50.7, -7.6], [45.6, -6.1], [45.6, -6.4], [43.8, -6.0], [39.4, -4.1], [38.8, -4.5], [39.1, -5.2], [37.7, -5.8], [37.7, -6.6], [38.8, -7.0], [38.2, -8.0], [37.4, -7.4], [36.6, -8.2], [37.1, -9.9], [36.3, -10.1], [35.8, -9.1], [34.3, -9.3], [33.1, -10.3], [33.6, -12.2], [34.5, -12.7]] // way/322437000
const CHATELET: XY[] = [[52.0, 0.7], [50.3, -7.4], [50.7, -7.6], [51.2, -6.5], [55.6, -7.4], [55.3, -9.2], [57.4, -10.2], [58.2, -8.1], [59.6, -0.4], [57.0, -0.1], [56.7, -1.5], [53.9, -1.1], [54.1, 0.3]] // way/322437046
const LOGIS_E: XY[] = [[29.7, -24.2], [38.7, -16.0], [46.1, -18.0], [31.9, -30.9], [28.7, -26.4], [29.5, -26.0]] // way/322437048
const LOGIS_S: XY[] = [[-10.9, -33.0], [-10.6, -30.9], [-1.0, -32.4], [5.8, -32.3], [5.9, -32.7], [13.3, -31.1], [27.5, -26.1], [28.7, -26.4], [31.9, -30.9], [30.8, -31.9], [32.9, -37.1], [17.8, -41.8], [17.5, -41.0], [18.3, -40.7], [17.0, -37.2], [4.1, -39.2], [4.2, -40.6], [3.2, -40.7], [3.1, -39.3], [0.2, -39.5], [-0.8, -38.0], [-2.9, -38.1], [-3.7, -39.6], [-10.8, -38.4], [-11.0, -39.9], [-12.0, -39.7], [-11.8, -38.2], [-13.2, -38.0], [-13.0, -37.0], [-11.6, -37.2]] // way/322437049
const PERRINE: XY[] = [[43.2, -20.5], [43.5, -22.0], [44.9, -22.0], [46.7, -23.1], [45.5, -24.4], [47.8, -26.3], [48.4, -25.1], [47.3, -24.2], [49.4, -20.6], [52.3, -21.8], [46.6, -17.7]] // way/322437071
const CHURCH: XY[] = [[12.3, 6.1], [13.3, 6.1], [13.4, 7.2], [14.9, 7.2], [14.9, 6.2], [17.3, 6.1], [17.4, 7.3], [18.9, 7.3], [18.9, 6.2], [22.3, 6.2], [23.1, 6.7], [24.1, 5.6], [28.6, 3.5], [29.1, 4.4], [30.6, 4.1], [30.4, 3.2], [31.8, 2.8], [32.5, 3.6], [33.5, 2.8], [32.8, 2.0], [33.4, 0.7], [34.5, 0.9], [34.9, -0.4], [33.8, -0.7], [34.0, -2.6], [35.2, -3.3], [35.6, -2.4], [36.8, -3.0], [36.4, -4.0], [37.4, -4.9], [38.8, -4.5], [39.1, -5.2], [37.7, -5.8], [37.7, -6.6], [38.8, -7.0], [38.2, -8.0], [37.4, -7.4], [36.6, -8.2], [37.1, -9.9], [36.3, -10.1], [35.8, -9.1], [34.3, -9.3], [33.1, -10.3], [33.6, -12.2], [34.5, -12.7], [33.0, -14.9], [33.7, -15.8], [32.7, -16.6], [32.0, -15.7], [30.5, -16.0], [30.5, -17.0], [29.6, -17.0], [29.2, -18.4], [30.0, -19.3], [29.3, -20.2], [27.7, -18.8], [26.7, -19.4], [27.3, -21.4], [26.1, -21.7], [25.9, -20.7], [24.7, -20.7], [23.9, -21.5], [23.1, -20.7], [19.7, -20.8], [19.5, -22.3], [18.7, -23.1], [17.9, -22.2], [17.9, -20.8], [15.3, -20.7], [15.3, -22.2], [14.6, -23.0], [13.6, -20.7], [13.7, -22.3], [11.9, -23.9], [12.0, -27.0], [10.9, -27.0], [10.9, -28.1], [8.8, -28.1], [8.9, -27.0], [5.5, -27.0], [5.5, -28.1], [3.5, -28.1], [3.6, -27.0], [0.3, -27.0], [0.3, -28.0], [-2.7, -28.0], [-2.6, -25.3], [-1.8, -25.4], [-1.5, -18.5], [-1.0, -17.7], [-1.4, -14.6], [-25.8, -14.6], [-25.8, -13.5], [-26.4, -13.0], [-26.4, -12.3], [-25.8, -12.1], [-26.3, -10.3], [-25.8, -10.0], [-25.7, -6.2], [-26.3, -6.0], [-25.7, -4.6], [-26.3, -3.3], [-25.7, -2.8], [-25.7, 0.3], [-26.3, 1.6], [-25.6, 2.1], [-25.6, 3.8], [-3.0, 3.4], [-3.1, 13.1], [7.0, 13.0], [7.0, 6.9]] // way/322437078
const TERRACE: XY[] = [[-59.6, 2.7], [-59.8, 14.7], [-34.4, 14.9], [-34.1, -13.5], [-61.0, -14.0], [-68.5, -11.4], [-68.2, 1.4]] // way/777804811
const SOUTH_X: XY[] = [[-19.1, -20.0], [-13.2, -20.1], [-13.3, -24.8], [-19.2, -24.6]] // way/778234244
const SOUTH_M: XY[] = [[-10.2, -20.8], [-4.4, -21.3], [-4.5, -23.5], [-3.4, -23.6], [-3.5, -24.7], [-4.5, -24.6], [-3.8, -26.3], [-4.5, -26.9], [-5.0, -26.2], [-7.0, -26.0], [-7.0, -26.6], [-7.9, -26.6], [-7.8, -26.0], [-9.8, -25.8], [-10.3, -26.4], [-11.2, -25.7], [-10.3, -24.9]] // way/949661739
const SOUTH_W: XY[] = [[-38.0, -18.3], [-26.4, -18.1], [-26.4, -17.2], [-24.2, -17.4], [-24.5, -29.8], [-28.4, -28.8], [-28.3, -24.9], [-37.1, -25.9]] // way/949676058

const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const ccw = (r: XY[]) => (area(r) < 0 ? [...r].reverse() : r)

/** Extrude a simple polygon between two heights (sea level metres), with an optional top cap. */
function ext(p: Part, ring0: XY[], z0: number, z1: number, top: Part | null) {
  const r = ccw(ring0)
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    p.quad([a[0], a[1], A(z0)], [b[0], b[1], A(z0)], [b[0], b[1], A(z1)], [a[0], a[1], A(z1)])
  }
  if (top) for (const [i, j, k] of triangulate(r)) top.tri([r[i][0], r[i][1], A(z1)], [r[j][0], r[j][1], A(z1)], [r[k][0], r[k][1], A(z1)])
}
/** An oriented rectangle: centre, axis angle (radians), length along it, width across. */
function orect(cx: number, cy: number, ang: number, L: number, W: number): XY[] {
  const u = [Math.cos(ang), Math.sin(ang)], n = [-Math.sin(ang), Math.cos(ang)]
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [cx + (a * L / 2) * u[0] + (b * W / 2) * n[0], cy + (a * L / 2) * u[1] + (b * W / 2) * n[1]] as XY)
}
/** A roof over an oriented rectangle (ring from orect): ridge along its length, gabled (stone ends) or hipped;
 *  with `under`, a soffit closes the base so eaves that overhang the walls are not see-through from below. */
function roofOn(slate: Part, ends: Part | null, r: XY[], z: number, h: number, hip = 0, under?: Part) {
  const [a, b, c, d] = r.map(([x, y]) => [x, y, A(z)] as V3)
  const m0: V3 = [(a[0] + d[0]) / 2, (a[1] + d[1]) / 2, A(z + h)], m1: V3 = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2, A(z + h)]
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = hip / L
  const r0: V3 = [m0[0] + (m1[0] - m0[0]) * t, m0[1] + (m1[1] - m0[1]) * t, m0[2]], r1: V3 = [m1[0] + (m0[0] - m1[0]) * t, m1[1] + (m0[1] - m1[1]) * t, m1[2]]
  const c0: V3 = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, A(z)]
  qOut(slate, a, b, r1, r0, c0); qOut(slate, d, c, r1, r0, c0)
  tOut(hip > 0 || !ends ? slate : ends, a, d, r0, c0); tOut(hip > 0 || !ends ? slate : ends, b, c, r1, c0)
  if (under) qOut(under, a, b, c, d, [c0[0], c0[1], c0[2] + 1])
}
/** The rings whose long faces carry buttress strips (see `strips`), and their tops. */
const STRIPPED = new Map<XY[], number>([[WEST, F - 1], [CHURCH, F - 1], [MERVEILLE, F - 1], [LOGIS_S, 88], [LOGIS_E, 86], [BELLE_CHAISE, 83]])
/** The Merveille's long north face, which carries the tall buttresses of the hall above instead of strips. */
const isMerveilleNorth = (ring: XY[], w: { L: number; n: XY }) => ring === MERVEILLE && w.L > 30 && w.n[1] > 0.6
/** Strip positions along a stripped face: every ~7 m, ends pulled in 0.6 m (each strip is 1.2 m wide). */
const stripAt = (L: number) => { const n = Math.round(L / 7); return Array.from({ length: n + 1 }, (_, k) => Math.min(L - 0.6, Math.max(0.6, (k * L) / n))) }
/** Windows along every edge of a ring that is at least minL long and faces `face` (or any way): rows of [z0, z1] sea level.
 *  On a face with buttress strips the windows go in the bays between them, clear of the stone. */
function windows(win: Part, ring0: XY[], rows: [number, number][], o: { minL?: number; pitch?: number; w?: number; face?: (n: XY) => boolean; shape?: 'rect' | 'arch'; seg?: number; out?: number } = {}) {
  const r = ccw(ring0)
  for (let i = 0; i < r.length; i++) {
    const w = wall(r[i], r[(i + 1) % r.length])
    if (w.L < (o.minL ?? 5)) continue
    if (o.face && !o.face(w.n)) continue
    if (isMerveilleNorth(ring0, w)) continue
    const at: [number, number][] = []
    if (STRIPPED.has(ring0) && w.L >= 9) {
      const st = stripAt(w.L)
      for (let b = 0; b + 1 < st.length; b++) {
        const s0 = st[b] + 0.6, s1 = st[b + 1] - 0.6, bl = s1 - s0, m = Math.max(1, Math.round((st[b + 1] - st[b]) / (o.pitch ?? 4.5)))
        for (let j = 0; j < m; j++) at.push([s0 + ((j + 0.5) * bl) / m, Math.min(o.w ?? 1.4, (bl / m) * 0.6)])
      }
    } else {
      const n = Math.max(1, Math.floor(w.L / (o.pitch ?? 4.5))), p = w.L / n
      for (let k = 0; k < n; k++) at.push([(k + 0.5) * p, Math.min(o.w ?? 1.4, p * 0.5)])
    }
    for (const [s, ww] of at) for (const [z0, z1] of rows)
      wpoly(win, w, o.shape === 'arch' ? arched(s, ww, A(z0), A(z1), o.seg ?? 3) : rectS(s, ww, A(z0), A(z1)), o.out ?? 0.06)
  }
}
/** An oriented box on a radial frame from (cx, cy) at angle a: r0..r1 out, half-width hw, z0..z1; faces as wbox. */
function rbox(p: Part, cx: number, cy: number, a: number, r0: number, r1: number, hw: number, z0: number, z1: number, faces: string) {
  wbox(p, wall([cx, cy], [cx + Math.cos(a), cy + Math.sin(a)]), r0, r1, z0, z1, -hw, hw, faces)
}
/** Where a ray from c along d leaves a convex ring around c. */
function rayRing(c: XY, d: XY, ring: XY[]): number {
  let best = Infinity
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], e: XY = [b[0] - a[0], b[1] - a[1]]
    const den = d[0] * e[1] - d[1] * e[0]
    if (Math.abs(den) < 1e-12) continue
    const t = ((a[0] - c[0]) * e[1] - (a[1] - c[1]) * e[0]) / den, u = ((a[0] - c[0]) * d[1] - (a[1] - c[1]) * d[0]) / den
    if (t > 1e-9 && u >= -1e-9 && u <= 1 + 1e-9) best = Math.min(best, t)
  }
  return best
}

function build(detail: boolean) {
  const g = new Part(), slate = new Part(), win = new Part(), gilt = new Part()
  const seg = detail ? 8 : 3

  // ------------------------------------------------ substructures to the summit level
  ext(g, WEST, Z0, F, g)
  ext(g, CHURCH, Z0, F, g)
  ext(g, MERVEILLE, Z0, F, g)
  // the OSM outlines of the church and the Merveille leave a slot 1-3 m wide between them, down to the foot, and a
  // notch under the Merveille's east end; fill both to the summit floor
  ext(g, [[12.3, 6.1], [22.3, 6.2], [24.1, 5.6], [28.6, 3.5], [31.3, 7.0], [30.8, 7.1], [27.3, 7.6], [22.3, 8.5], [17.5, 9.3], [16.8, 9.4], [12.9, 8.1]], Z0, F, g)
  ext(g, [[42.0, 5.0], [48.3, 4.7], [49.0, 9.7], [43.0, 10.1]], Z0, F, g)
  for (const [ring, top] of [[SOUTH_W, F + 2], [SOUTH_M, F + 2], [SOUTH_X, F + 2]] as [XY[], number][]) {
    ext(g, ring, Z0, top, g)
  }
  // the west terrace's parapet
  {
    const r = ccw(TERRACE)
    for (let i = 0; i < r.length; i++) { const w = wall(r[i], r[(i + 1) % r.length]); if (w.L > 3 && !(Math.abs(r[i][0] + 34.2) < 0.4 && Math.abs(r[(i + 1) % r.length][0] + 34.2) < 0.4)) wbox(g, w, 0, w.L, A(F), A(F + 1.1), -0.5, 0, 'ftbke') }
  }
  // buttress strips on the long faces of the substructures and the Logis, every ~7 m, from y = 0 to just under the top
  for (const [ring, top] of STRIPPED) {
    const r = ccw(ring)
    for (let i = 0; i < r.length; i++) {
      const w = wall(r[i], r[(i + 1) % r.length])
      if (w.L < 9 || isMerveilleNorth(ring, w)) continue
      for (const s of stripAt(w.L)) {
        wbox(g, w, s - 0.6, s + 0.6, 0, A(top - 2.5), 0, 0.9, 'fte')
        wbox(g, w, s - 0.6, s + 0.6, A(top - 2.5), A(top - 1.2), 0, 0.45, 'fte')
      }
    }
  }
  // the substructures' window rows (crypts, halls, the Logis' lower storeys) seen from the south and west
  windows(win, WEST, [[F - 35, F - 31], [F - 28, F - 24]], { minL: 7, pitch: 7, w: 1.2, face: (n) => n[0] < -0.5 || n[1] < -0.6 })
  windows(win, CHURCH, [[F - 20, F - 16]], { minL: 6, pitch: 7, w: 1.2, face: (n) => n[1] < -0.6 })
  windows(win, MERVEILLE, [[F - 36, F - 31]], { minL: 7, pitch: 7, w: 1.4, face: (n) => n[1] > 0.6, shape: 'arch', seg })
  // the north (Merveille) and west faces of the substructure: tall windows of the halls below the summit
  windows(win, MERVEILLE, [[F - 11, F - 4], [F - 24, F - 19]], { minL: 7, pitch: 5, w: 1.6, face: (n) => n[1] > 0.6, shape: 'arch', seg })
  windows(win, WEST, [[F - 9, F - 4], [F - 20, F - 16]], { minL: 7, pitch: 6, w: 1.4, face: (n) => n[0] < -0.5 || n[1] < -0.6, shape: 'arch', seg })
  windows(win, CHURCH, [[F - 9, F - 3]], { minL: 6, pitch: 5, w: 1.5, face: (n) => n[1] < -0.6, shape: 'arch', seg })

  // ------------------------------------------------ the Logis abbatiaux, Belle Chaise, Châtelet, Tour Perrine
  ext(g, LOGIS_S, Z0, 89, g)
  roofOn(slate, g, orect(9.5, -34.6, 0.13, 40, 7.6), 89, 4.6, 3, g)
  windows(win, LOGIS_S, [[55, 58], [62, 64.5], [67, 70], [73, 76], [79, 82], [84.5, 87.5]], { minL: 6, pitch: 3.5, w: 1.1, face: (n) => n[1] < -0.4 })
  windows(win, LOGIS_S, [[84.5, 87.5]], { minL: 6, pitch: 4.2, w: 1.2, face: (n) => n[1] > 0.4 })
  ext(g, LOGIS_E, Z0, 87, g)
  roofOn(slate, g, orect(37.4, -23.3, Math.PI / 4 + 0.05, 17, 7), 87, 4.5, 2.5, g)
  windows(win, LOGIS_E, [[64, 67], [70, 73], [76, 79], [82, 85]], { minL: 6, pitch: 4, w: 1.2, face: (n) => n[1] < -0.2 || n[0] > 0.6 })
  ext(g, BELLE_CHAISE, Z0, 84, g)
  roofOn(slate, g, orect(46.0, -12.5, 0.38, 19, 8), 84, 4.2, 3, g)
  windows(win, BELLE_CHAISE, [[72, 75.5], [78.5, 82]], { minL: 5, pitch: 3.6, w: 1.2, face: (n) => n[0] > 0.3 })
  ext(g, CHATELET, Z0, 76, g)
  // the Châtelet's two drum turrets on its front, with corbelled tops
  for (const [x, y] of [[57.6, -9.0], [59.0, -1.2]] as XY[]) {
    lathe(g, x, y, [[0, A(50)], [1.9, A(50)], [1.9, A(74)], [2.3, A(75)], [2.3, A(79)], [0, A(79)]], detail ? 14 : 7)
    if (detail) for (let k = 0; k < 8; k++) { const a = (k / 8) * 2 * Math.PI; box(g, x + 1.85 * Math.cos(a) - 0.3, x + 1.85 * Math.cos(a) + 0.3, y + 1.85 * Math.sin(a) - 0.3, y + 1.85 * Math.sin(a) + 0.3, A(79), A(80), 'tsnew') }
  }
  windows(win, CHATELET, [[56, 61]], { minL: 4, pitch: 6, w: 2.6, face: (n) => n[0] > 0.6, shape: 'arch', seg })
  ext(g, PERRINE, Z0, 85, g)
  roofOn(slate, g, orect(47.4, -21.6, 0.6, 7, 6), 85, 4.5, 3.5, g)
  ext(g, STAIR_S, Z0, 84, g); lathe(slate, -1.8, -39.6, [[0, A(84)], [2.0, A(84)], [0, A(88)]], detail ? 10 : 6)
  ext(g, STAIR_E, Z0, 86, g); lathe(slate, 28.4, -25.0, [[0, A(86)], [1.6, A(86)], [0, A(89.5)]], detail ? 10 : 6)

  // ------------------------------------------------ the Merveille
  {
    const ang = -0.1606, top = orect(31.0, 18.3, ang, 38, 21)
    ext(g, top, F, 89, null)
    roofOn(slate, g, top, 89, 9)
    const r = ccw(top)
    // the OSM north face of the substructure, which the hall's north wall stands on
    const mr = ccw(MERVEILLE), mi = mr.findIndex((a, i) => isMerveilleNorth(MERVEILLE, wall(a, mr[(i + 1) % mr.length])))
    const ma = mr[mi], mn = wall(ma, mr[(mi + 1) % mr.length]).n
    for (let i = 0; i < 4; i++) {
      const w = wall(r[i], r[(i + 1) % 4])
      wbox(g, w, -0.2, w.L + 0.2, A(88.4), A(89), 0, 0.4, 'ftbe')
      if (w.L > 30) {
        // the refectory's tall narrow lancets, in pairs between the buttresses
        const n = 9, p = w.L / n
        for (let k = 0; k < n; k++) for (const ds of [-0.7, 0.7]) wpoly(win, w, arched((k + 0.5) * p + ds, 0.8, A(F + 1.5), A(F + 7.8), seg), 0.06)
        if (w.n[1] > 0) {
          // the north face: the buttresses run down to the foot, and the halls' windows below the summit sit in the
          // same bays, one a bay, on the substructure's own face (`off`: how far that face stands out of this wall)
          const off = (s: number) => { const q = w.P(s, 0, 0); return ((ma[0] - q[0]) * mn[0] + (ma[1] - q[1]) * mn[1]) / (w.n[0] * mn[0] + w.n[1] * mn[1]) }
          for (let k = 1; k < n; k++) wbox(g, w, k * p - 0.55, k * p + 0.55, 0, A(88.4), Math.min(0, off(k * p)) - 0.2, 1.3, 'ftke')
          for (let k = 0; k < n; k++) {
            const s = (k + 0.5) * p, o = off(s) + 0.06
            for (const [z0, z1] of [[F - 11, F - 4], [F - 24, F - 19]]) wpoly(win, w, arched(s, 1.6, A(z0), A(z1), seg), o)
            wpoly(win, w, arched(s, 1.4, A(F - 36), A(F - 31), seg), o)
          }
        } else for (let k = 1; k < n; k++) wbox(g, w, k * p - 0.55, k * p + 0.55, A(F), A(88.4), 0, 1.3, 'ftbe') // (the south face: from the summit floor; below it they hung over the gap by the church)
      }
    }
    // the cloister's four galleries round the court, with lean-to roofs
    const I: XY[] = [[-14.6, 19.1], [6.2, 15.3], [8.8, 29.9], [-12.0, 33.7]]
    const cx = -2.9, cy = 24.5
    const O = I.map(([x, y]) => [cx + (x - cx) * 1.38, cy + (y - cy) * 1.48] as XY)
    for (let i = 0; i < 4; i++) {
      const a = I[i], b = I[(i + 1) % 4], c = O[(i + 1) % 4], d = O[i]
      const gc: V3 = [(a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4, A(F + 2)]
      const Wq = (p0: XY, p1: XY, h0: number, h1: number) => qOut(g, [p0[0], p0[1], A(F)], [p1[0], p1[1], A(F)], [p1[0], p1[1], A(F + h1)], [p0[0], p0[1], A(F + h0)], gc)
      Wq(d, c, 7.2, 7.2); Wq(c, b, 7.2, 4.2); Wq(b, a, 4.2, 4.2); Wq(a, d, 4.2, 7.2)
      qOut(g, [a[0], a[1], A(F)], [b[0], b[1], A(F)], [c[0], c[1], A(F)], [d[0], d[1], A(F)], [gc[0], gc[1], A(F + 1)]) // floor, where the gallery overhangs the substructure
      const lo = (q: XY): V3 => [q[0], q[1], A(F + 4.2)], hi = (q: XY): V3 => [q[0], q[1], A(F + 7.2)]
      qOut(slate, lo(a), lo(b), hi(c), hi(d), gc) // (faced away from the gallery below it: faced from the court's centre it came out upside down)
      // the arcade on the court side
      const w = wall(b, a), n = detail ? 12 : 4
      for (let k = 0; k < n; k++) wpoly(win, w, arched((k + 0.5) * w.L / n, w.L / n * 0.6, A(F + 0.2), A(F + 3.4), detail ? 6 : 2), 0.06)
    }
    // the outer walls of the cloister wing up to the galleries' eaves
    ext(g, [[-26.8, 21.9], [-15.9, 23.4], [-16.6, 33.4], [-20.5, 40.3], [-21.0, 35.4]], F, F + 8, g)
  }

  // ------------------------------------------------ the church
  {
    // nave: aisles with lean-to roofs, the central vessel, the classical west front
    // (the aisles and the central vessel run west to the back of the west front at x = -34.2)
    box(g, -34.2, -11.1, -16.7, 3.4, A(F), A(F + 10.5), 'snew')
    for (const [y0, y1, yi] of [[-16.7, -11.6, -11.6], [-1.5, 3.4, -1.5]]) {
      const yo = y0 === -16.7 ? y0 : y1
      qOut(slate, [-34.2, yo, A(F + 10.5)], [-11.1, yo, A(F + 10.5)], [-11.1, yi, A(F + 14)], [-34.2, yi, A(F + 14)], [-20, -6.5, A(F)])
      const w = yo < 0 ? wall([-34.0, yo], [-11.1, yo]) : wall([-11.1, yo], [-34.0, yo])
      for (let k = 0; k < (yo < 0 ? 4 : 5); k++) wpoly(win, w, arched((k + 0.5) * w.L / 5, 1.4, A(F + 3), A(F + 8), seg), 0.06) // (the south aisle's last bay is behind the transept's stair turret)
    }
    box(g, -34.2, -11.1, -11.6, -1.5, A(F), A(F + 21), 'snew')
    roofOn(slate, g, [[-34.2, -11.6], [-11.1, -11.6], [-11.1, -1.5], [-34.2, -1.5]], F + 21, 6)
    for (const yo of [-11.6, -1.5]) {
      const w = yo < -5 ? wall([-32.4, yo], [-11.1, yo]) : wall([-11.1, yo], [-32.4, yo])
      for (let k = 0; k < 5; k++) wpoly(win, w, arched((k + 0.5) * w.L / 5, 1.5, A(F + 15), A(F + 19.5), seg), 0.06)
      if (detail) for (let k = 0; k <= 5; k++) wbox(g, w, k * w.L / 5 - 0.4, k * w.L / 5 + 0.4, A(F + 10.5), A(F + 21), 0, 0.5, 'fte')
    }
    // the west front (1780): a classical gabled facade on the terrace
    {
      const w = wall([-34.2, 3.4], [-34.2, -16.7])
      wbox(g, w, 0, w.L, A(F), A(F + 17), 0, 1.9, 'ftbek')
      const m = w.L / 2
      // the pediment, a solid wedge from the front back to the nave's gable
      const pa = w.P(m - 5.6, A(F + 17), 0), pb = w.P(m + 5.6, A(F + 17), 0), pt = w.P(m, A(F + 21.5), 0)
      const fa = w.P(m - 5.6, A(F + 17), 1.9), fb = w.P(m + 5.6, A(F + 17), 1.9), ft = w.P(m, A(F + 21.5), 1.9), pc = w.P(m, A(F + 18.5), 0.95)
      tOut(g, fa, fb, ft, pc); tOut(g, pa, pb, pt, pc); qOut(g, fa, ft, pt, pa, pc); qOut(g, ft, fb, pb, pt, pc)
      wpoly(win, w, arched(m, 2.6, A(F + 0.2), A(F + 5.5), seg), 1.96)
      wpoly(win, w, arched(m, 2.4, A(F + 8.5), A(F + 13.5), seg), 1.96)
      for (const s of [m - 6.5, m + 6.5]) wpoly(win, w, rectS(s, 1.4, A(F + 9), A(F + 12.5)), 1.96)
    }
    // transept, gabled along y, the crossing tower, the stair turret
    box(g, -11.2, 1.1, -25.9, 12.8, A(F), A(F + 16), 'snew')
    box(g, -13.6, 1.1, -25.9, -14.6, 0, A(F), 'tsew') // the south arm's substructure: the OSM church outline stops at y -14.6
    roofOn(slate, g, [[-11.2, -25.9], [-11.2, 12.8], [1.1, 12.8], [1.1, -25.9]].map(([x, y]) => [x, y] as XY), F + 16, 8)
    for (const [a, b] of [[[1.1, -25.9], [-11.2, -25.9]], [[-11.2, 12.8], [1.1, 12.8]]] as [XY, XY][]) {
      const w = wall(a, b)
      wpoly(win, w, arched(w.L / 2, 2.4, A(F + 6), A(F + 13), seg), 0.06)
    }
    lathe(g, -11.7, -17.3, [[0, A(F)], [1.8, A(F)], [1.8, A(F + 25)], [0, A(F + 25)]], detail ? 12 : 6)
    lathe(slate, -11.7, -17.3, [[0, A(F + 25)], [2.0, A(F + 25)], [0, A(F + 28.5)]], detail ? 12 : 6)
    // the crossing tower: walls, the belfry's three arched openings a side, cornice, slate pyramid
    const tx0 = -11.8, tx1 = 1.5, ty0 = -12.5, ty1 = -0.5, ztw = F + 40
    box(g, tx0, tx1, ty0, ty1, A(F + 16), A(ztw), 'snew')
    const tring: XY[] = [[tx0, ty0], [tx1, ty0], [tx1, ty1], [tx0, ty1]]
    for (let k = 0; k < 4; k++) {
      const w = wall(tring[k], tring[(k + 1) % 4])
      for (let i = 0; i < 3; i++) wpoly(win, w, arched(w.L * (i + 1) / 4, 1.8, A(F + 30), A(F + 37.5), seg), 0.06)
      wbox(g, w, -0.5, w.L + 0.5, A(ztw - 0.6), A(ztw), 0, 0.5, 'ftbe')
      if (detail) for (let i = 0; i < 2; i++) wpoly(win, w, arched(w.L * (i + 1) / 3, 1.2, A(F + 24), A(F + 27.5), 6), 0.06)
    }
    {
      // the slate pyramid (with a slight bell) and the openwork spire
      // (its eaves stand 0.3 m out on every side, inside the 0.5 m cornice: square on the 13.3 x 12 m tower they
      // overhung the cornice on the north and south)
      const cx = (tx0 + tx1) / 2, cy = (ty0 + ty1) / 2, hw = (tx1 - tx0) / 2 + 0.3, hd = (ty1 - ty0) / 2 + 0.3
      const base: V3[] = [[cx - hw, cy - hd, A(ztw)], [cx + hw, cy - hd, A(ztw)], [cx + hw, cy + hd, A(ztw)], [cx - hw, cy + hd, A(ztw)]]
      const mid: V3[] = base.map(([x, y]) => [cx + (x - cx) * 0.5, cy + (y - cy) * 0.5, A(F + 47)] as V3)
      const top: V3 = [cx, cy, A(F + 53)]
      for (let k = 0; k < 4; k++) { qOut(slate, base[k], base[(k + 1) % 4], mid[(k + 1) % 4], mid[k], [cx, cy, A(F + 40)]); tOut(slate, mid[k], mid[(k + 1) % 4], top, [cx, cy, A(F + 40)]) }
      const sx = -5.1, sy = -6.3
      if (detail) {
        // eight ribs with crockets round an open core, gilt bands, the statue
        // (the core starts down inside the pyramid, so its foot is closed; each crocket is a block from inside the
        // core out to the rib, closed underneath; the gilt bands are collars standing 0.13 m proud of the core)
        const core: XY[] = [[1.95, F + 49], [1.6, F + 56], [0.55, F + 74], [0.2, F + 79]]
        const rc = (z: number) => { for (let i = 0; i + 1 < core.length; i++) if (z <= core[i + 1][1]) return core[i][0] + (core[i + 1][0] - core[i][0]) * (z - core[i][1]) / (core[i + 1][1] - core[i][1]); return 0.2 }
        lathe(slate, sx, sy, core.map(([r, z]) => [r, A(z)] as XY), 8)
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * 2 * Math.PI + Math.PI / 8
          for (let j = 0; j < 7; j++) {
            const t = j / 7, r = 1.95 - 1.5 * t, z = F + 53 + 24 * t
            rbox(slate, sx, sy, a, Math.min(r - 0.3, rc(z + 1.6) * 0.8), r + 0.16, 0.16, A(z), A(z + 1.6), 'ftbek')
          }
        }
        for (const z of [F + 56, F + 63]) { const r0 = rc(z + 0.4) * 0.85, r1 = rc(z) + 0.14; lathe(gilt, sx, sy, [[r0, A(z)], [r1, A(z)], [r1, A(z + 0.4)], [r0, A(z + 0.4)]], 8) }
      } else lathe(slate, sx, sy, [[2.0, A(F + 49)], [1.5, A(F + 57)], [0.25, A(F + 79)]], 6)
      // Saint Michael: a gilt figure with raised sword and spread wings
      lathe(gilt, sx, sy, [[0, A(F + 79)], [0.32, A(F + 79)], [0.42, A(F + 80.2)], [0.3, A(F + 81.6)], [0.18, A(F + 82.0)], [0, A(F + 82.5)]], detail ? 8 : 5)
      box(gilt, sx - 0.06, sx + 0.06, sy - 0.06, sy + 0.06, A(F + 81.4), A(F + 83.6), 'tsnew')
      box(gilt, sx - 0.9, sx + 0.9, sy - 0.07, sy + 0.07, A(F + 80.7), A(F + 81.6), 'tbsnew')
    }
    // the Gothic choir: clerestory walls, apse, ridge; ambulatory and chapels; flying buttresses with pinnacles
    {
      // Each face of the clerestory is one window bay (the straight sides are two bays each), so every corner of
      // the ring is a stone pier between two windows; the flying buttresses spring from those piers, square to the
      // wall, and run out to piers standing on the ambulatory's outer wall.
      const cy = -6.35, R = 4.7, ax = 11.4, nA = detail ? 7 : 4, xm = (1.5 + ax) / 2
      const apse: XY[] = Array.from({ length: nA + 1 }, (_, i) => { const t = -Math.PI / 2 + (i / nA) * Math.PI; return [ax + R * Math.cos(t), cy + R * Math.sin(t)] as XY })
      const ring: XY[] = [[1.5, -11.05], [xm, -11.05], ...apse, [xm, -1.65], [1.5, -1.65]]
      ext(g, ring, F + 13, F + 32, null)
      const c0: V3 = [7, cy, A(F + 32)]
      qOut(slate, [1.5, -11.05, A(F + 32)], [ax, -11.05, A(F + 32)], [ax, cy, A(F + 38)], [1.5, cy, A(F + 38)], c0)
      qOut(slate, [1.5, -1.65, A(F + 32)], [ax, -1.65, A(F + 32)], [ax, cy, A(F + 38)], [1.5, cy, A(F + 38)], c0)
      for (let i = 0; i < nA; i++) tOut(slate, [apse[i][0], apse[i][1], A(F + 32)], [apse[i + 1][0], apse[i + 1][1], A(F + 32)], [ax, cy, A(F + 38)], c0)
      for (let i = 0; i + 1 < ring.length; i++) {
        // one window a face (the west face is inside the tower); in the detail two lights with a stone mullion between
        const w = wall(ring[i], ring[i + 1]), s = w.L / 2, ww = Math.min(2.2, w.L * 0.55)
        if (!detail) { wpoly(win, w, rectS(s, ww, A(F + 17), A(F + 29.5)), 0.06); continue }
        const lw = (ww - 0.18) / 2
        for (const d of [-1, 1]) wpoly(win, w, arched(s + d * (lw / 2 + 0.09), lw, A(F + 17), A(F + 30.5), 4), 0.06)
      }
      // ambulatory and radiating chapels (OSM 777857363) to 13 m, a lean-to slate roof from their walls up to the
      // clerestory: stitched ray by ray from a point inside the choir, so its eaves lie on the ambulatory's walls and
      // its top edge on the clerestory's (square across the straight sides, from the transept at x 1.1, and radial
      // round the apse from its centre)
      const amb: XY[] = [[1.1, -20.8], [17.3, -20.4], [24.1, -16.7], [27.9, -9.7], [27.9, -2.4], [23.7, 4.3], [17.1, 8.2], [0.9, 8.0]]
      ext(g, amb, F, F + 13, null)
      const ar = ccw(amb), rc: XY = [ax, cy], rlo: V3 = [ax, cy, A(F)]
      const ray = (c: XY, d: XY, rg: XY[], z: number): V3 => { const k = rayRing(c, d, rg); return [c[0] + d[0] * k, c[1] + d[1] * k, A(z)] }
      for (const sy of [-1, 1]) {
        const xs = [1.1, xm, ax], yi = sy < 0 ? -11.05 : -1.65
        for (let i = 0; i + 1 < xs.length; i++)
          qOut(slate, ray([xs[i], cy], [0, sy], amb, F + 13), ray([xs[i + 1], cy], [0, sy], amb, F + 13), [xs[i + 1], yi, A(F + 16.5)], [xs[i], yi, A(F + 16.5)], [(xs[i] + xs[i + 1]) / 2, cy, A(F)])
      }
      const angs = [...new Set([...amb, ...apse].map(([x, y]) => Math.atan2(y - cy, x - ax)).filter((t) => Math.abs(t) <= Math.PI / 2 + 1e-9).concat([-Math.PI / 2, Math.PI / 2]).map((t) => Math.round(t * 1e9) / 1e9))].sort((p, q) => p - q)
      for (let i = 0; i + 1 < angs.length; i++) {
        const d0: XY = [Math.cos(angs[i]), Math.sin(angs[i])], d1: XY = [Math.cos(angs[i + 1]), Math.sin(angs[i + 1])]
        qOut(slate, ray(rc, d0, amb, F + 13), ray(rc, d1, amb, F + 13), ray(rc, d1, apse, F + 16.5), ray(rc, d0, apse, F + 16.5), rlo)
      }
      for (let i = 0; i < ar.length; i++) {
        const a = ar[i], b = ar[(i + 1) % ar.length]
        const w = wall(a, b)
        if (w.L > 5 && !(a[0] < 1.2 && b[0] < 1.2) && w.n[1] < 0.9) for (let k = 0; k < (w.L > 12 ? 3 : 1); k++) wpoly(win, w, arched((k + 0.5) * w.L / (w.L > 12 ? 3 : 1), 1.5, A(F + 3.5), A(F + 10.5), seg), 0.06)
      }
      // the flying buttresses: an arm from each pier of the clerestory (every corner of the ring but the two against
      // the tower), square to the wall (radial round the apse), its head 0.3 m into the pier, down to an outer pier
      // with a pinnacle standing 1.5 m inside the ambulatory's wall
      for (let i = 1; i + 1 < ring.length; i++) {
        const q = ring[i], dir: XY = q[0] < ax - 0.01 ? [0, Math.sign(q[1] - cy)] : [(q[0] - ax) / R, (q[1] - cy) / R]
        const D = rayRing(q, dir, amb) - 1.5, w = wall(q, [q[0] + dir[0], q[1] + dir[1]])
        const top0 = F + 28, top1 = F + 22, zt = (s: number) => top0 + ((top1 - top0) * s) / (D - 0.75)
        const P = (s: number, z: number, o: number) => w.P(s, A(z), o), mid = P(D / 2, zt(D / 2) - 0.8, 0)
        const T = (s: number, o: number) => P(s, zt(s), o), B = (s: number, o: number) => P(s, zt(s) - 1.6, o)
        qOut(g, T(-0.3, -0.35), T(D, -0.35), T(D, 0.35), T(-0.3, 0.35), mid)
        qOut(g, B(-0.3, -0.35), B(D, -0.35), B(D, 0.35), B(-0.3, 0.35), mid)
        for (const o of [-0.35, 0.35]) qOut(g, B(-0.3, o), B(D, o), T(D, o), T(-0.3, o), mid)
        wbox(g, w, D - 0.75, D + 0.75, A(F + 13), A(F + 26), -0.75, 0.75, 'ftke')
        const pc = w.P(D, 0, 0), ang = Math.atan2(dir[1], dir[0])
        lathe(g, pc[0], pc[1], [[0.85, A(F + 26)], [0.55, A(F + 26.8)], [0, A(F + 31)]], 4, ang + Math.PI / 4)
        if (detail) for (const [ds, o] of [[-0.55, -0.55], [0.55, -0.55], [0.55, 0.55], [-0.55, 0.55]]) { const c = w.P(D + ds, 0, o); lathe(g, c[0], c[1], [[0.18, A(F + 26)], [0, A(F + 28)]], 4, ang + Math.PI / 4) }
      }
    }
  }
  return [
    { part: g, material: MAT.granite },
    { part: slate, material: MAT.slate },
    { part: win, material: MAT.win },
    { part: gilt, material: MAT.gilt },
  ]
}

K.writeModel('mont-saint-michel-abbey.glb', 'Abbey of Mont-Saint-Michel', build(false), 6500, 250_000)
K.writeModel('mont-saint-michel-abbey.detail.glb', 'Abbey of Mont-Saint-Michel (detail)', build(true), 40_000, 1_500_000)
