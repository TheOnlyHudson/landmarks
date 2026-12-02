/**
 * Plaza de España, Seville (Aníbal González, 1914–1929): the building,
 * procedural, CC0-1.0, no textures.
 * bun generators/seville-plaza-de-espana.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/seville-plaza-de-espana.glb, the low model: the semicircular
 *   brick wings with their tiled roofs, the arcaded gallery along the whole
 *   front as real round arches (open bays, piers, the terrace and its
 *   parapet over them), the central pavilion (block, frontispiece and
 *   crest, corner turrets, the central hipped roof, the rear tower), the
 *   Puerta de Aragón and Puerta de Navarra pavilions, the end pavilions
 *   with their four turrets, and the two Baroque-revival towers in their
 *   stages: square brick shaft with four corner turrets, the open belfry,
 *   the octagon, the round drum, the glazed dome, lantern and needle.
 * - models/seville-plaza-de-espana.detail.glb: the same, with the arcade's
 *   back faces and ceramic pilasters, pierced balustrades on the gallery,
 *   a window per bay on both storeys front and back, the belfry columns,
 *   dormers on the wing roofs and finer arches.
 * The canal, bridges, plaza paving and the provincial benches are ground
 * and water, not modelled.
 *
 * Frame: the building is symmetrical about the axis from the plaza's
 * centre through the central pavilion. The two towers (OSM way/442264001
 * and way/873304735, centres 244.3 m apart) give it: the axis runs at
 * 64.2° true, so the placement bearing is 64.2: +y is the axis towards the
 * central pavilion, +x towards the south tower, z up, metres. Origin = the
 * area centroid of the OSM outline relation/4468922 projected on the axis
 * (it lies 0.9 m off it): lng -5.986367, lat 37.37729. The plan is the
 * right half of the OSM parts, mirrored, so the model is exactly symmetric
 * (the OSM halves agree to about 0.5 m).
 *
 * Evidence
 * - OSM relation/4468922 (building=civic, height 74) and its parts: the
 *   wings way/443432455, way/443432454, way/874552403 (14 m, gabled) and
 *   way/443432453 (the north upper wing, mapped as a building), the gallery relation/11904492,
 *   relation/11904493, way/873162623, way/873162624 (6 m), the Puerta
 *   pavilions way/443432463, way/437825514 (20, hipped), their side parts
 *   way/443449013, way/873304739, way/444027781, way/872039587 (14) and
 *   turrets way/873304737, 873304738, 444788973, 444788974 (21, pyramidal);
 *   the end pavilions relation/11900561, relation/11900489 (14) and their
 *   turrets (18 m shafts, 20 m domes); the towers: base way/442264001,
 *   873304735 (30), way/328359527, 873304734 (40), domes way/441668929,
 *   873304733 (60), lanterns way/442264006, 873304732 (68), needles
 *   way/874218663, 874843656 (74) and the four turrets round each
 *   (20, dome); the central pavilion relation/11896963, 11896964 (24),
 *   11896965 (20), frontispiece way/443432466 (26), 872039582 (24), the
 *   entrance landing way/872039588 (6), corner turrets way/444027778,
 *   872039585 (24) with domes way/444027779, 872039583 (30), the rear
 *   block way/872039579, 873162621 (20), its roofs way/437825519,
 *   437825517 (27) and corner towers way/872039578, 872039580 (26) and
 *   domes way/872039576, 872039577 (29).
 * - Published: the towers are 70 m (es.wikipedia "Plaza de España
 *   (Sevilla)", after Pérez Escolano); OSM tags the needle tips 74. The
 *   needle is drawn to 72.
 * - Commons daylight photos (EVIDENCE):
 *   "Sevilla - Plaza de España - 3.jpg" (Benjamin Smith, CC BY-SA 4.0: the
 *     central pavilion square-on; scaled from its corner turrets 68 m
 *     apart: cornice 27 m, crest 36.5, turret finials 42),
 *   "Plaza de España (Sevilla) - Central pavilion and lamp posts.jpg"
 *     (Ludovic Delot, CC BY-SA 4.0),
 *   "Sevilla - Plaza de España - front facade.jpg" (o_andras, CC BY-SA 4.0),
 *   "Torre Sur, Plaza de España. Sevilla..JPG" (Roberto Chamoso G,
 *     CC BY-SA 4.0: the south tower along the canal; its stages),
 *   "Sevilla-Plaza de España-Torre (Calle del Gran Capitán)
 *     PA-20110914.jpg" (Daniel Villafruela, CC BY-SA 3.0),
 *   "Spain Andalusia Seville BW 2015-10-23 15-37-42.jpg" (Berthold Werner,
 *     CC BY-SA 3.0: a wing and the central pavilion; gallery 8 m against
 *     the 14 m eaves),
 *   "Plaza de España (Sevilla) - Canal, fountain and tower from above.jpg"
 *     (Ludovic Delot, CC BY-SA 4.0: the whole semicircle from above),
 *   "PlazaEspanaDesdeAire2.JPG" (MaNuSa, CC BY-SA 3.0: aerial; the wing
 *     roofs from behind, their dormers).
 *
 * Estimated from the photos: gallery 7.5 m to its terrace with a 1 m
 * parapet (OSM 6), arches 3.6 m wide on 1 m piers at a 4.6 m pitch,
 * imposts 3.8 m; wing roofs pitched to a ridge at 19.5; the central block
 * 26 m (OSM 24, photo 27) with the frontispiece to 31 and its crest to
 * 36.5; the two towers framing the central front (shaft to 29.5, open
 * stage to 35, cupola and lantern to 43, Smith photo); the tower stages
 * (7.5 m shaft to 34, belfry 34–43.5, octagon to 49.5,
 * drum to 58, dome to 64, lantern to 68.5); the turret heights.
 *
 * Colours: the brick is a reddish-brown exposed brick (sampled about
 * #b07a5c), pulled to the palette's lightness 0xc9957a; the dressings and balustrades are pale
 * stone and white ceramic, `trim`; the roofs a weathered grey-brown tile
 * 0x9c8c80 (aerials); the tower domes and turret cupolas glazed blue-grey
 * tile 0x8fa3ad.
 *
 * Night: the building is floodlit and its windows lit: brick and trim
 * carry _FLOODLIGHT; the windows and the deep entrance arches are
 * `window`. The galleries' back walls are a shaded brick, `plaza-gallery-
 * shade`, so the open arches read without cast shadows.
 *
 * Ground on the map (fix pass, 2026-12): Mapterhorn z15 here carries a copy
 * of the building: a bump 2.2–3.6 m over the table's lowest point along the
 * wings' ring and under the central block, against 1.3–1.6 m in the plaza
 * and 1.0–1.6 m behind (`terrain.ts grid`, 5 m step). The site is level (the
 * photos: the plaza, the gallery and the park meet at one height), so the
 * bump is the DEM's. Against y = 0 the map's ground stood about 1.9–2.0 m up
 * the gallery front, 2.4 m up the Puertas' arches and 2.5 m up the central
 * door, burying the foot of every arch. Elevation stays 0; as for
 * havana-capitolio.ts, the building is lifted LIFT = 1.9 m and every wall,
 * pier and door that stood on y = 0 now runs down to it, so the facades
 * start at the bump's height on the plaza side; behind, where the map's
 * ground is 0.7–1.0 m, about 1 m of plain base shows. Heights in this file
 * are above the plinth. If the map gets a cleaner DEM here, LIFT should go
 * back to 0.
 *
 * Fix pass (flicker, floating, open faces): the central gallery's shaded
 * back wall 0.06 m off the block (at 0.03 it flickered), cut round the
 * ground-floor windows in detail (the low model leaves those to the shade);
 * the wings' windows on the wall chords they stand on (on the bay chords
 * they ran in and out of the walls); the towers' cornices, balcony, bands
 * and the belfry cornice closed underneath, the lantern seated in the dome
 * and its cap closed below, the corner turrets' shafts closed under their
 * cupolas; the terrace railings' rails closed underneath with no post in a
 * turret, the rear small towers 0.2 m in from the railing's face and the
 * Puerta turrets 0.2 m east of its corner; the low model's wing cornice a
 * cove from the wall (the band stood 0.35 m off it, open underneath).
 *
 * Doubts: the back (outer) facades are seen only in the aerial; their
 * window rhythm is assumed to follow the front. The north half is the
 * south half mirrored. The rear of the central
 * pavilion is drawn from OSM alone. The bridges and stairs in front of the
 * central pavilion and the Puertas are left to the ground.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { earcut } from './dc-national-cathedral'
import { lathe, obox, prism, qf, stoneLight, tf, writeModel, type XY } from './prague-st-vitus-cathedral'
import { cprism, insetRing, spike } from './seville-cathedral'

const BRICK = { ...finish('plaza-brick', 0xc9957a), floodlight: stoneLight }
const TRIM = { ...PALETTE.trim, floodlight: stoneLight }
const TILE = finish('plaza-roof-tile', 0x9c8c80)
const WIN = PALETTE.window
const GLAZE = finish('plaza-glazed-tile', 0x879cab)
// the shaded back wall of the galleries: the arches read as openings even without cast shadows
const SHADE = finish('plaza-gallery-shade', 0xa66e55)

const OY = 105.94 // the outline centroid on the axis, in the towers' frame
type Parts = { br: Part; tr: Part; tile: Part; win: Part; gl: Part; door: Part; detail: boolean }

// Right-half plan in the towers' frame (origin midway between the towers).
const WING_LO_FRONT: XY[] = [[142.1, 12.2], [142, 27.0], [140.9, 38.0], [138.8, 49.6], [135.9, 60.3], [132.2, 70.6], [127.6, 80.9], [122.5, 89.8]]
const WING_LO_BACK: XY[] = [[162.4, 12.2], [161.9, 34.3], [158.8, 52.7], [153.7, 71.3], [145.9, 89.1], [138.2, 101.9]]
const GAL_LO: XY[] = [[136.0, 12.5], [136.0, 27.0], [135.0, 37.3], [132.9, 48.5], [130.2, 58.4], [126.6, 68.5], [122.3, 77.8], [117.8, 86.1]]
const WING_UP_FRONT: XY[] = [[110.9, 104.8], [104.8, 110.9], [97.9, 117.1], [89.0, 123.9], [79.8, 129.8], [69.5, 135.3], [59.8, 139.5], [49.6, 143.0], [39.5, 145.6]]
const WING_UP_BACK: XY[] = [[126.5, 117.1], [117.3, 126.5], [107.7, 134.9], [97.3, 142.5], [86.3, 149.2], [75.2, 154.8], [63.6, 159.6], [51.7, 163.3], [39.6, 166.1]]
const GAL_UP: XY[] = [[106.3, 101.2], [100.6, 107.0], [94.4, 112.4], [84.9, 119.6], [76.5, 125.0], [67.2, 129.8], [57.1, 134.2], [47.9, 137.4], [39.4, 139.5]]

const H_GAL = 7.5, H_PAR = 8.5, H_WING = 14, H_RIDGE = 19.5
/** How far the building stands above y = 0 on its plinth (see "Ground on the map"). */
const LIFT = 1.9

const plen = (p: XY[]) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0)
/** n+1 points at equal arc length along a polyline. */
function resample(p: XY[], n: number): XY[] {
  const L = plen(p), out: XY[] = []
  let i = 0, acc = 0
  for (let k = 0; k <= n; k++) {
    const s = (L * k) / n
    while (i < p.length - 2 && acc + Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]) < s) {
      acc += Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]); i++
    }
    const seg = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]) || 1, t = Math.min(1, (s - acc) / seg)
    out.push([p[i][0] + (p[i + 1][0] - p[i][0]) * t, p[i][1] + (p[i + 1][1] - p[i][1]) * t])
  }
  return out
}

function build(detail: boolean) {
  const P: Parts = { br: new Part(), tr: new Part(), tile: new Part(), win: new Part(), gl: new Part(), door: new Part(), detail }
  for (const s of [1, -1]) half(P, s)
  central(P)
  // the plinth for the map's ground (see "Ground on the map"): everything is lifted by LIFT and
  // whatever stood on y = 0 is drawn down to it, so the walls, piers and doors run into the ground
  for (const p of [P.br, P.tr, P.tile, P.win, P.gl, P.door]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-6) p.pos[i] += LIFT
  return [
    { part: P.br, material: BRICK }, { part: P.tr, material: TRIM }, { part: P.tile, material: TILE },
    { part: P.win, material: WIN }, { part: P.gl, material: GLAZE }, { part: P.door, material: SHADE },
  ] as Array<{ part: Part; material: MaterialSpec }>
}

/** The frame: x mirrored by s, y moved to the centroid. */
const F = (s: number) => (q: XY): XY => [q[0] * s, q[1] - OY]
const FR = (s: number, r: XY[]) => r.map(F(s))

function half(P: Parts, s: number) {
  const f = F(s)
  // the wings and their galleries
  wing(P, FR(s, WING_LO_FRONT), FR(s, WING_LO_BACK), FR(s, GAL_LO))
  wing(P, FR(s, WING_UP_FRONT), FR(s, WING_UP_BACK), FR(s, GAL_UP))
  // the Puerta pavilion: a 20 m block with a hipped roof, 14 m side bodies, two pyramidal turrets
  const pv = FR(s, [[109.8, 103.9], [121.4, 88.8], [133.4, 98.2], [121.8, 113.2]])
  block(P, pv, 0, 18, 23.5)
  block(P, FR(s, [[105.0, 96.8], [113.3, 86.0], [117.8, 86.1], [121.4, 88.8], [109.8, 103.9], [105.6, 100.7]]), 0, 14, 0, [[f([115.6, 86.0]), 2.0], [f([105.3, 98.7]), 2.0]])
  block(P, FR(s, [[121.8, 113.2], [133.4, 98.2], [138.9, 102.5], [127.3, 117.5]]), 0, 14, 0)
  for (const c of [[115.6, 86.0], [105.3, 98.7]] as XY[]) turretSq(P, f(c), 2.0, 14, 18.5, 22.5) // (0.2 m east: its west face lay on the railing's corner)
  // its great arch towards the plaza, and windows
  const pc = f([115.6, 96.0]), pn = unit([pc[0] - f([127.6, 105.7])[0], pc[1] - f([127.6, 105.7])[1]])
  archDoor(P, [pc[0] + pn[0] * 0.05, pc[1] + pn[1] * 0.05], pn, 2.6, 9.5)
  // the end pavilion with its four turrets
  const ep = FR(s, [[140.8, -13.2], [170.4, -13.1], [170.5, 13.5], [140.7, 13.1]])
  block(P, ep, 0, 14, 17.5)
  for (const c of [[143.5, -10.3], [167.7, -10.3], [143.5, 10.3], [167.7, 10.3]] as XY[]) turretSq(P, f(c), 2.3, 14, 18, 22.5)
  // the tower block and the tower
  block(P, FR(s, [[112.2, -12.3], [140.8, -12.3], [140.8, 10.5], [112.2, 10.5]]), 0, 12.5, 0)
  archDoor(P, f([112.15, -0.9]), [-s, 0], 2.4, 8.5)
  tower(P, f([122.3, 0]), s)
  // windows on the end pavilion fronts
  if (P.detail) for (const y of [-7, -2, 3, 8]) for (const z of [4, 9.2]) {
    const c = f([170.55, y])
    flushRect(P.win, c, [s, 0], 0.7, z, z + 2.2)
  }
}

const unit = (v: XY): XY => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l] }

/** A flat window/door rectangle on a wall facing n, centred at c. */
function flushRect(p: Part, c: XY, n: XY, hw: number, z0: number, z1: number, d = 0.05) {
  const u: XY = [-n[1], n[0]], o: XY = [c[0] + n[0] * d, c[1] + n[1] * d]
  qf(p, [o[0] - u[0] * hw, o[1] - u[1] * hw, z0], [o[0] + u[0] * hw, o[1] + u[1] * hw, z0], [o[0] + u[0] * hw, o[1] + u[1] * hw, z1], [o[0] - u[0] * hw, o[1] - u[1] * hw, z1], [n[0], n[1], 0])
}
/** A round-headed window or door, flat on a wall facing n. */
function flushArch(p: Part, c: XY, n: XY, hw: number, z0: number, zs: number, seg: number, d = 0.05) {
  const u: XY = [-n[1], n[0]], o: XY = [c[0] + n[0] * d, c[1] + n[1] * d]
  const pts: V3[] = [[o[0] - u[0] * hw, o[1] - u[1] * hw, z0], [o[0] + u[0] * hw, o[1] + u[1] * hw, z0]]
  for (let k = 0; k <= seg; k++) {
    const t = (Math.PI * k) / seg, a = hw * Math.cos(t)
    pts.push([o[0] + u[0] * a, o[1] + u[1] * a, zs + hw * Math.sin(t)])
  }
  for (let i = 1; i < pts.length - 1; i++) tf(p, pts[0], pts[i], pts[i + 1], [n[0], n[1], 0])
}

/** A main entrance: a deep round arch, dark doors, a pale frame. */
function archDoor(P: Parts, c: XY, n: XY, hw: number, zTop: number) {
  const zs = zTop - hw
  flushArch(P.win, c, n, hw, 0, zs, P.detail ? 10 : 5, 0.06)
  const u: XY = [-n[1], n[0]]
  for (const sgn of [-1, 1]) obox(P.tr, [c[0] + u[0] * (hw + 0.45) * sgn + n[0] * 0.25, c[1] + u[1] * (hw + 0.45) * sgn + n[1] * 0.25], u, 0.45, 0.3, 0, zs, true)
  // the archivolt as a ring of blocks
  const seg = P.detail ? 9 : 5
  for (let k = 0; k < seg; k++) {
    const t0 = (Math.PI * k) / seg, t1 = (Math.PI * (k + 1)) / seg
    const R0 = hw, R1 = hw + 0.9
    const pt = (r: number, t: number, d: number): V3 => [c[0] + u[0] * r * Math.cos(t) + n[0] * d, c[1] + u[1] * r * Math.cos(t) + n[1] * d, zs + r * Math.sin(t)]
    qf(P.tr, pt(R0, t0, 0.55), pt(R1, t0, 0.55), pt(R1, t1, 0.55), pt(R0, t1, 0.55), [n[0], n[1], 0])
    if (P.detail) qf(P.tr, pt(R0, t0, 0.0), pt(R0, t0, 0.55), pt(R0, t1, 0.55), pt(R0, t1, 0.0), [-Math.cos((t0 + t1) / 2) * u[0], -Math.cos((t0 + t1) / 2) * u[1], -Math.sin((t0 + t1) / 2)])
    if (P.detail) qf(P.tr, pt(R1, t0, 0.0), pt(R1, t0, 0.55), pt(R1, t1, 0.55), pt(R1, t1, 0.0), [Math.cos((t0 + t1) / 2) * u[0], Math.cos((t0 + t1) / 2) * u[1], Math.sin((t0 + t1) / 2)])
  }
}

/** A building block: brick walls, a trim cornice, and a hipped tile roof to zr (flat terrace if zr = 0). */
/**
 * The kit's pierced railing, with its rail closed underneath (it was open to
 * the street) and no post where a turret stands (`avoid`: centres and
 * half-widths; posts there flickered with the turrets' faces).
 */
function rail(p: Part, pts: XY[], z: number, h: number, t: number, gap: number, avoid: Array<[XY, number]>) {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 0.05) continue
    const d: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    obox(p, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d, L / 2, t / 2, z + h - 0.28, z + h, true, true)
    const n = Math.max(1, Math.round(L / gap))
    for (let k = 0; k < n; k++) {
      const q: XY = [a[0] + (b[0] - a[0]) * ((k + 0.5) / n), a[1] + (b[1] - a[1]) * ((k + 0.5) / n)]
      if (avoid.some(([c, hw]) => Math.abs(q[0] - c[0]) < hw + 0.3 && Math.abs(q[1] - c[1]) < hw + 0.3)) continue
      obox(p, q, d, 0.1, t * 0.4, z, z + h - 0.28, false)
    }
  }
}

function block(P: Parts, ring: XY[], z0: number, ze: number, zr: number, avoid: Array<[XY, number]> = []) {
  prism(P.br, ring, z0, ze - 0.6, false)
  prism(P.tr, ring, ze - 0.6, ze - 0.25, false)
  cprism(zr > ze ? P.tr : P.tile, ring, ze - 0.25, ze, 0.2)
  if (zr > ze) {
    const inner = insetRing(ring, 0.2)
    hipTile(P.tile, inner, ze, zr)
  } else if (P.detail) {
    rail(P.tr, [...insetRing(ring, 0.25), insetRing(ring, 0.25)[0]], ze, 0.9, 0.3, 1.6, avoid)
  }
}

/** A hipped roof on a convex quad, ridge along its long axis. */
function hipTile(p: Part, ring: XY[], ze: number, zr: number) {
  const c: XY = [ring.reduce((s, q) => s + q[0], 0) / ring.length, ring.reduce((s, q) => s + q[1], 0) / ring.length]
  const e = (i: number) => Math.hypot(ring[(i + 1) % 4][0] - ring[i][0], ring[(i + 1) % 4][1] - ring[i][1])
  const i0 = e(0) + e(2) > e(1) + e(3) ? 0 : 1
  const Lg = (e(i0) + e(i0 + 2)) / 2, Sh = (e(i0 + 1) + e((i0 + 3) % 4)) / 2
  const d = unit([ring[i0 + 1][0] - ring[i0][0], ring[i0 + 1][1] - ring[i0][1]])
  const hh = Math.max(0, (Lg - Sh) / 2)
  const r0: XY = [c[0] - d[0] * hh, c[1] - d[1] * hh], r1: XY = [c[0] + d[0] * hh, c[1] + d[1] * hh]
  const near = (q: XY) => (Math.hypot(q[0] - r0[0], q[1] - r0[1]) < Math.hypot(q[0] - r1[0], q[1] - r1[1]) ? r0 : r1)
  for (let i = 0; i < 4; i++) {
    const a = ring[i], b = ring[(i + 1) % 4], ta = near(a), tb = near(b)
    const h: V3 = [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1], Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.6]
    if (ta === tb) tf(p, [a[0], a[1], ze], [b[0], b[1], ze], [ta[0], ta[1], zr], h)
    else qf(p, [a[0], a[1], ze], [b[0], b[1], ze], [tb[0], tb[1], zr], [ta[0], ta[1], zr], h)
  }
}

/** A square turret: shaft, a glazed cupola and a pinnacle. */
function turretSq(P: Parts, c: XY, hw: number, z0: number, z1: number, tip: number) {
  obox(P.br, c, [1, 0], hw, hw, z0, P.detail ? z1 - 0.4 : z1, false)
  if (P.detail) obox(P.tr, c, [1, 0], hw + 0.15, hw + 0.15, z1 - 0.4, z1, true)
  const r = hw * 1.05
  if (P.detail) lathe(P.tr, c[0], c[1], [[0.22, tip - 0.3], [0.3, tip + 0.3], [0, tip + 1.4]], 4)
  lathe(P.gl, c[0], c[1], P.detail ? [[r, z1], [r * 0.95, z1 + (tip - z1) * 0.3], [r * 0.6, z1 + (tip - z1) * 0.55], [0.15, z1 + (tip - z1) * 0.75], [0.15, tip - 0.4], [0, tip]] : [[r, z1], [r * 0.7, z1 + (tip - z1) * 0.5], [0, tip]], P.detail ? 8 : 4, Math.PI / 4, P.detail)
}

// ---------------------------------------------------------------------------

/**
 * A wing: brick walls between its front (towards the gallery) and back
 * polylines, a pitched tile roof with its ridge midway, and in front the
 * open arcade of the gallery with its terrace.
 */
function wing(P: Parts, front: XY[], back: XY[], gal: XY[]) {
  const { br, tr, tile, win, detail } = P
  const N = detail ? 16 : 6
  const fr = resample(front, N), bk = resample(back, N)
  const ring: XY[] = [...fr, ...bk.slice().reverse()]
  const onFront = (a: XY, b: XY) => fr.includes(a) && fr.includes(b)
  prism(br, ring, 0, H_WING - 0.7, false, false, onFront)
  for (let i = 0; i < N; i++) {
    const a = fr[i], b = fr[i + 1], out = outward(a, b, bk[i])
    qf(P.door, [a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], H_GAL], [a[0], a[1], H_GAL], [out[0], out[1], 0])
    qf(br, [a[0], a[1], H_GAL], [b[0], b[1], H_GAL], [b[0], b[1], H_WING - 0.7], [a[0], a[1], H_WING - 0.7], [out[0], out[1], 0])
  }
  // cornice band
  for (const line of [fr, bk]) for (let i = 0; i < N; i++) {
    const a = line[i], b = line[i + 1]
    const out = line === fr ? outward(a, b, bk[i]) : outward(a, b, fr[i])
    const A: V3 = [a[0] + out[0] * 0.35, a[1] + out[1] * 0.35, 0], B: V3 = [b[0] + out[0] * 0.35, b[1] + out[1] * 0.35, 0]
    if (detail) {
      qf(tr, [A[0], A[1], H_WING - 0.7], [B[0], B[1], H_WING - 0.7], [B[0], B[1], H_WING], [A[0], A[1], H_WING], [out[0], out[1], 0])
      qf(tr, [a[0], a[1], H_WING - 0.7], [b[0], b[1], H_WING - 0.7], [B[0], B[1], H_WING - 0.7], [A[0], A[1], H_WING - 0.7], [0, 0, -1])
    } else {
      // the low model's cornice: one cove from the wall out to the eaves (the band alone stood 0.35 m off the wall, open underneath)
      qf(tr, [a[0], a[1], H_WING - 0.7], [b[0], b[1], H_WING - 0.7], [B[0], B[1], H_WING], [A[0], A[1], H_WING], [out[0] * 0.7, out[1] * 0.7, -0.35])
    }
  }
  // pitched roof: eaves at the cornice line, ridge midway
  const rid = fr.map((q, i) => [(q[0] + bk[i][0]) / 2, (q[1] + bk[i][1]) / 2] as XY)
  for (let i = 0; i < N; i++) {
    for (const line of [fr, bk]) {
      const out = line === fr ? outward(line[i], line[i + 1], bk[i]) : outward(line[i], line[i + 1], fr[i])
      const e0: XY = [line[i][0] + out[0] * 0.35, line[i][1] + out[1] * 0.35], e1: XY = [line[i + 1][0] + out[0] * 0.35, line[i + 1][1] + out[1] * 0.35]
      qf(tile, [e0[0], e0[1], H_WING], [e1[0], e1[1], H_WING], [rid[i + 1][0], rid[i + 1][1], H_RIDGE], [rid[i][0], rid[i][1], H_RIDGE], [out[0], out[1], 1.2])
    }
  }
  // gable ends (brick) where the wing meets a pavilion
  for (const i of [0, N]) {
    const o = i === 0 ? -1 : 1, a = fr[i], b = bk[i], r = rid[i]
    const along = unit([rid[i][0] - rid[i - o * 1][0], rid[i][1] - rid[i - o * 1][1]])
    tf(br, [a[0], a[1], H_WING], [b[0], b[1], H_WING], [r[0], r[1], H_RIDGE], [along[0], along[1], 0])
  }
  // dormers on the back slope (aerial)
  if (detail) for (let i = 1; i < N; i += 2) {
    const m: XY = [(bk[i][0] + rid[i][0]) / 2, (bk[i][1] + rid[i][1]) / 2]
    const out = outward(bk[i], bk[i + 1], fr[i])
    obox(tile, m, [out[0], out[1]], 1.2, 0.9, H_WING + 1.5, H_WING + 3.6)
    flushRect(win, [m[0] + out[0] * 1.2, m[1] + out[1] * 1.2], out, 0.5, H_WING + 2.0, H_WING + 3.2)
  }
  // the gallery
  gallery(P, front, gal)
  // windows: the upper storey over the gallery, one per bay; the back in detail
  // (each on the wall face it stands on: on the bay chords they ran in and out of the walls' own chords)
  const nb = Math.round(plen(gal) / 4.6)
  const fw = resample(front, nb)
  if (detail) for (let i = 0; i < nb; i++) {
    const a = fw[i], b = fw[i + 1], w = onChord(fr, bk, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], 0.75)
    flushArch(win, w.c, w.n, 0.75, 9.3, 11.6, 6, 0.06)
  }
  if (detail) {
    const bw = resample(back, nb)
    for (let i = 0; i < nb; i++) {
      const a = bw[i], b = bw[i + 1], w = onChord(bk, fr, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], 0.8)
      flushRect(win, w.c, w.n, 0.8, 3.0, 5.6, 0.06)
      flushArch(win, w.c, w.n, 0.75, 8.6, 11.2, 6, 0.06)
    }
  }
}

/** The point of the wall polyline `line` nearest m, kept hw clear of its kinks, and that chord's outward normal (away from `other`). */
function onChord(line: XY[], other: XY[], m: XY, hw: number): { c: XY; n: XY } {
  let best = { d: Infinity, c: m, n: [0, 0] as XY }
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i], b = line[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    const t0 = (m[0] - a[0]) * u[0] + (m[1] - a[1]) * u[1], t = Math.max(Math.min(hw + 0.05, L / 2), Math.min(Math.max(L / 2, L - hw - 0.05), t0))
    const c: XY = [a[0] + u[0] * t, a[1] + u[1] * t], d = Math.hypot(c[0] - m[0], c[1] - m[1])
    if (d < best.d) best = { d, c, n: outward(a, b, other[i]) }
  }
  return { c: best.c, n: best.n }
}

/** The unit normal of segment a→b pointing away from point `inside`. */
function outward(a: XY, b: XY, inside: XY): XY {
  const d = unit([b[0] - a[0], b[1] - a[1]])
  let n: XY = [d[1], -d[0]]
  const m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  if ((inside[0] - m[0]) * n[0] + (inside[1] - m[1]) * n[1] > 0) n = [-n[0], -n[1]]
  return n
}

/**
 * The arcaded gallery: along `gal` (the plaza edge), a wall pierced by round
 * arches on piers, standing to a parapet; behind it the terrace slab to the
 * wing's wall along `wall`.
 */
function gallery(P: Parts, wall: XY[], gal: XY[]) {
  const { br, tr, detail } = P
  const nb = Math.round(plen(gal) / 4.6)
  const g = resample(gal, nb), w = resample(wall, nb)
  const T = 0.8, pier = 0.5, seg = detail ? 8 : 3
  for (let i = 0; i < nb; i++) {
    const A = g[i], B = g[i + 1], L = Math.hypot(B[0] - A[0], B[1] - A[1])
    const u = unit([B[0] - A[0], B[1] - A[1]]), n = outward(A, B, w[i]) // n faces the plaza
    const r = (L - 2 * pier) / 2, zi = 3.8
    // 2D outline in (along, z): the wall with the arch cut from below
    const arc: [number, number][] = []
    for (let k = 0; k <= seg; k++) { const t = Math.PI - (Math.PI * k) / seg; arc.push([L / 2 + r * Math.cos(t), zi + r * Math.sin(t)]) }
    const poly: [number, number][] = [[0, 0], [pier, 0], [pier, zi], ...arc.slice(1, -1), [L - pier, zi], [L - pier, 0], [L, 0], [L, H_PAR], [0, H_PAR]]
    const at3 = (a: number, z: number, d: number): V3 => [A[0] + u[0] * a + n[0] * d, A[1] + u[1] * a + n[1] * d, z]
    const tris = earcut(poly as XY[])
    for (const [i0, i1, i2] of tris) {
      tf(br, at3(...poly[i0], 0), at3(...poly[i1], 0), at3(...poly[i2], 0), [n[0], n[1], 0])
      if (detail) tf(br, at3(...poly[i0], -T), at3(...poly[i1], -T), at3(...poly[i2], -T), [-n[0], -n[1], 0])
    }
    // soffit and jambs round the opening
    const edge: [number, number][] = detail ? [[pier, 0], [pier, zi], ...arc.slice(1, -1), [L - pier, zi], [L - pier, 0]] : [[pier, zi], ...arc.slice(1, -1), [L - pier, zi]]
    for (let k = 0; k < edge.length - 1; k++) {
      const p0 = edge[k], p1 = edge[k + 1]
      const mx = (p0[0] + p1[0]) / 2 - L / 2, mz = (p0[1] + p1[1]) / 2 - zi
      const hint: V3 = [-u[0] * mx, -u[1] * mx, -Math.max(0, mz)]
      qf(tr, at3(...p0, 0), at3(...p1, 0), at3(...p1, -T), at3(...p0, -T), hint)
    }
    // the white stone surround of the arch, proud of the brick
    const R2 = r + (detail ? 0.5 : 0.6)
    // (the low model keeps them on the curved wings; the short central galleries get them in detail only)
    if (detail || gal.length > 2) for (let k = 0; k < seg; k++) {
      const p0 = arc[k], p1 = arc[k + 1]
      const q0: [number, number] = [L / 2 + (p0[0] - L / 2) * R2 / r, zi + (p0[1] - zi) * R2 / r], q1: [number, number] = [L / 2 + (p1[0] - L / 2) * R2 / r, zi + (p1[1] - zi) * R2 / r]
      qf(tr, at3(...p0, 0.05), at3(...p1, 0.05), at3(...q1, 0.05), at3(...q0, 0.05), [n[0], n[1], 0])
    }
    // parapet top and the terrace slab behind
    qf(tr, at3(0, H_PAR, 0), at3(L, H_PAR, 0), at3(L, H_PAR, -T), at3(0, H_PAR, -T), [0, 0, 1])
    const W0 = w[i], W1 = w[i + 1]
    qf(tr, at3(0, H_GAL, -T), at3(L, H_GAL, -T), [W1[0], W1[1], H_GAL], [W0[0], W0[1], H_GAL], [0, 0, 1])
    if (detail) {
      qf(br, at3(0, H_GAL - 0.4, -T), at3(L, H_GAL - 0.4, -T), [W1[0], W1[1], H_GAL - 0.4], [W0[0], W0[1], H_GAL - 0.4], [0, 0, -1])
      // ceramic pilaster on each pier face, and the pierced balustrade on the parapet
      qf(tr, at3(-0.2, 0.4, 0.06), at3(0.2, 0.4, 0.06), at3(0.2, zi + 0.6, 0.06), at3(-0.2, zi + 0.6, 0.06), [n[0], n[1], 0])
      for (let k = 1; k < 4; k++) obox(tr, [at3((L * k) / 4, 0, -T / 2)[0], at3((L * k) / 4, 0, -T / 2)[1]], u, 0.09, 0.09, H_PAR, H_PAR + 0.7, false)
      obox(tr, [at3(L / 2, 0, -T / 2)[0], at3(L / 2, 0, -T / 2)[1]], u, L / 2, 0.2, H_PAR + 0.7, H_PAR + 0.9, true, true)
    }
  }
}

// ---------------------------------------------------------------------------

/** A tower in its stages (Torre Sur photo; OSM stage heights). */
function tower(P: Parts, c: XY, s: number) {
  const { br, tr, gl, win, detail } = P
  const [cx, cy] = c
  // the square brick shaft (7.5 m, OSM way/873304734) to 34, with its cornice and balconies
  const SH = 3.75
  cprismBox(P, br, cx, cy, SH, 12.5, 33.2)
  // cornice, balcony and bands closed underneath (and the bands on top): their overhangs were open
  obox(tr, c, [1, 0], SH + 0.45, SH + 0.45, 33.2, 34.0, true, true)
  obox(tr, c, [1, 0], SH + 0.4, SH + 0.4, 20.6, 21.0, true, true) // the lower balcony
  obox(tr, c, [1, 0], SH + 0.12, SH + 0.12, 27.6, 28.2, true, true) // ceramic band
  if (detail) obox(tr, c, [1, 0], SH + 0.12, SH + 0.12, 14.0, 14.5, true, true)
  // windows up the shaft, one column a face
  for (const [nx, ny] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as XY[]) {
    const f: XY = [cx + nx * SH, cy + ny * SH]
    flushArch(win, f, [nx, ny], 0.6, 23.5, 26.4, detail ? 6 : 2)
    flushArch(win, f, [nx, ny], 0.5, 15.0, 17.2, detail ? 6 : 2)
    if (detail) flushArch(win, f, [nx, ny], 0.55, 28.5, 31.0, 6)
  }
  // four corner turrets round the shaft (20 m domes)
  for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const q: XY = [cx + dx * 5.2, cy + dy * 5.2]
    lathe(br, q[0], q[1], detail ? [[2.0, 12.5], [2.0, 17.6], [2.2, 17.6], [2.2, 18.0], [0, 18.0]] : [[2.0, 12.5], [2.0, 18.0]], detail ? 10 : 6, Math.PI / 6) // (closed: the cupola stood in its open top)
    lathe(gl, q[0], q[1], detail ? [[1.9, 18], [1.85, 19], [1.3, 20.2], [0.3, 20.8], [0.15, 22.4], [0, 23]] : [[2.0, 18], [0, 23]], detail ? 10 : 6, Math.PI / 6, detail)
  }
  // the open belfry (9 m square) 34–42, three arches a side on piers
  const B = 3.6, zb0 = 34, zb1 = 42
  // each face: a wall pierced by three round arches, 0.7 m deep, white surrounds (Chamoso photo)
  for (const [nx, ny] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as XY[]) {
    const u: XY = [-ny, nx], D = 0.7, sg = detail ? 8 : 3
    const o: XY = [cx + nx * B, cy + ny * B]
    const at3 = (a: number, z: number, d: number): V3 => [o[0] + u[0] * a - nx * d, o[1] + u[1] * a - ny * d, z]
    const spans: [number, number][] = [[-B + 1.2, -0.8], [-0.4, 0.4].map((v) => v * 1.6) as [number, number], [0.8, B - 1.2]]
    const zs = zb1 - 3.2
    const poly: [number, number][] = [[-B, zb0]]
    const edges: [number, number][][] = []
    for (const [a0, a1] of spans) {
      const r = (a1 - a0) / 2, m = (a0 + a1) / 2, e: [number, number][] = [[a0, zb0], [a0, zs]]
      for (let k = 1; k < sg; k++) { const t = Math.PI - (Math.PI * k) / sg; e.push([m + r * Math.cos(t), zs + r * Math.sin(t)]) }
      e.push([a1, zs], [a1, zb0])
      poly.push(...e); edges.push(e)
    }
    poly.push([B, zb0], [B, zb1], [-B, zb1])
    for (const [i0, i1, i2] of earcut(poly as XY[])) {
      tf(br, at3(...poly[i0], 0), at3(...poly[i1], 0), at3(...poly[i2], 0), [nx, ny, 0])
      if (detail) tf(br, at3(...poly[i0], D), at3(...poly[i1], D), at3(...poly[i2], D), [-nx, -ny, 0])
    }
    for (const e of edges) for (let k = 0; k < e.length - 1; k++) {
      const p0 = e[k], p1 = e[k + 1], mid = (e[0][0] + e[e.length - 1][0]) / 2
      qf(tr, at3(...p0, 0), at3(...p1, 0), at3(...p1, D), at3(...p0, D), [-u[0] * ((p0[0] + p1[0]) / 2 - mid), -u[1] * ((p0[0] + p1[0]) / 2 - mid), -Math.max(0, (p0[1] + p1[1]) / 2 - zs)])
    }
  }
  // the bells' room behind (dark), set well back so the arches read open
  obox(tr, c, [1, 0], B + 0.25, B + 0.25, zb1, zb1 + 0.8, true, true) // on the belfry walls, closed underneath
  obox(br, c, [1, 0], B - 0.3, B - 0.3, zb1 + 0.8, 43.5)
  for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const q: XY = [cx + dx * (B - 0.2), cy + dy * (B - 0.2)]
    if (detail) lathe(tr, q[0], q[1], [[0.3, 43.5], [0.45, 44.2], [0.2, 45.0], [0.25, 45.4], [0, 46.2]], 6)
    else spike(tr, q, [1, 0], 0.35, 43.5, 46)
  }
  // the octagon to 49.5 with its balcony
  const oct = (r: number) => Array.from({ length: 8 }, (_, k) => [cx + r * Math.cos(Math.PI / 8 + (k * Math.PI) / 4), cy + r * Math.sin(Math.PI / 8 + (k * Math.PI) / 4)] as XY)
  prism(br, oct(3.0), 43.5, 49.0, false)
  prism(tr, oct(3.4), 49.0, 49.6, true, true)
  for (const [nx, ny] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as XY[]) flushArch(win, [cx + nx * 2.77, cy + ny * 2.77], [nx, ny], 0.5, 44.8, 47.2, detail ? 6 : 2)
  // the round drum to 58 with arched openings, the glazed dome, lantern and needle
  const n = detail ? 16 : 6
  lathe(br, cx, cy, [[2.5, 49.6], [2.5, 57.4], [2.8, 57.4], [2.8, 58.0]], n)
  for (let k = 0; k < (detail ? 8 : 4); k++) {
    const t = (2 * Math.PI * (k + 0.5)) / (detail ? 8 : 4)
    flushArch(win, [cx + Math.cos(t) * 2.5, cy + Math.sin(t) * 2.5], [Math.cos(t), Math.sin(t)], 0.5, 51.5, 54.6, detail ? 6 : 2, 0.03)
  }
  lathe(gl, cx, cy, detail ? [[2.8, 58], [2.95, 59.3], [2.7, 61.0], [2.0, 62.8], [1.1, 63.8], [0.6, 64.0]] : [[2.8, 58], [2.8, 60.5], [1.7, 63.2], [0.6, 64]], n, 0, true)
  // the lantern seated in the dome (it stood 0.3 m clear of it), its cap closed underneath
  lathe(br, cx, cy, [[1.2, detail ? 63.6 : 63.5], [1.2, 67.2]], detail ? 8 : 6)
  lathe(gl, cx, cy, detail ? [[1.2, 67.2], [1.45, 67.2], [1.45, 67.6], [0.9, 68.0], [0.3, 68.6], [0.12, 68.8], [0.12, 71.4], [0, 72]] : [[1.2, 67.2], [1.4, 67.2], [0.5, 68.5], [0, 72]], detail ? 8 : 6, 0, detail)
  void s
}

function cprismBox(P: Parts, p: Part, cx: number, cy: number, h: number, z0: number, z1: number) {
  prism(p, [[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h]], z0, z1, false)
  void P
}

// ---------------------------------------------------------------------------

function central(P: Parts) {
  const { br, tr, tile, win, gl, detail } = P
  const y = (v: number) => v - OY
  // the main block, 26 m, flat terraces with a balustrade, a central hipped roof
  const main: XY[] = [[-44.3, y(144.3)], [44.3, y(144.3)], [44.3, y(193.7)], [-44.3, y(193.7)]]
  block(P, main, 0, 26, 0)
  if (!detail) for (const [a, b] of [[main[0], main[1]], [main[1], main[2]], [main[3], main[0]]] as [XY, XY][]) obox(tr, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], unit([b[0] - a[0], b[1] - a[1]]), Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, 0.15, 26, 26.9, true)
  hipTile(tile, [[-18, y(152)], [18, y(152)], [18, y(190)], [-18, y(190)]], 26, 31.5)
  // the frontispiece: projecting centre to 31, a stepped crest to 36.5
  const fz = y(137.5)
  block(P, [[-9, fz], [9, fz], [9, y(152.3)], [-9, y(152.3)]], 0, 31, 0)
  const crest: [number, number][] = [[-7.5, 31], [7.5, 31], [7.5, 32.6], [4.2, 33.2], [0, 36.5], [-4.2, 33.2], [-7.5, 32.6]]
  for (const d of [0, -0.8]) for (let i = 1; i < crest.length - 1; i++) tf(br, [crest[0][0], fz + 0.4 - d, crest[0][1]], [crest[i][0], fz + 0.4 - d, crest[i][1]], [crest[i + 1][0], fz + 0.4 - d, crest[i + 1][1]], [0, d === 0 ? -1 : 1, 0])
  for (let i = 0; i < crest.length; i++) {
    const a = crest[i], b = crest[(i + 1) % crest.length]
    if (i === 0) continue
    const h: V3 = [(a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2 - 32]
    qf(tr, [a[0], fz + 0.4, a[1]], [b[0], fz + 0.4, b[1]], [b[0], fz + 1.2, b[1]], [a[0], fz + 1.2, a[1]], h)
  }
  obox(tr, [0, fz + 0.8], [1, 0], 0.15, 0.15, 36.5, 39.5, false) // the flagstaff
  // the great entrance arch and the windows of the frontispiece
  archDoor(P, [0, fz - 0.02], [0, -1], 3.2, 13.5)
  flushArch(win, [0, fz], [0, -1], 1.4, 21.5, 26.0, detail ? 10 : 4) // the escutcheon window
  for (const x of [-5.4, 5.4]) flushArch(win, [x, fz], [0, -1], 0.75, 17.5, 20.0, detail ? 6 : 2)
  // the front's two storeys of arched windows either side
  const fy = y(144.3)
  for (const x of [-38, -33, -28, -23, -18, -13, 13, 18, 23, 28, 33, 38]) {
    flushArch(win, [x, fy], [0, -1], 1.0, 14.5, 17.8, detail ? 6 : 2)
    // the ground-floor windows inside the gallery: in the same plane as its shaded back wall, which is cut
    // round them (they lay 2 cm in front of it and flickered); the low model leaves them to the shade
    if (detail && Math.abs(x) > 12 && Math.abs(x) < 30) flushArch(win, [x, fy], [0, -1], 1.3, 2.2, 6.0, 6, 0.06)
  }
  // the ground-floor gallery across the central front: arches on piers in front of the block
  centralGallery(P, fy)
  // corner turrets to 42 with glazed lanterns
  for (const x of [-34.5, 34.5]) {
    // full-height towers framing the front (Smith photo): shaft to 29.5, open stage to 35, cupola, lantern to 43
    const c: XY = [x, y(145.6)]
    obox(br, c, [1, 0], 3.3, 3.3, 0, 29.0, false)
    obox(tr, c, [1, 0], 3.6, 3.6, 29.0, 29.6)
    for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) obox(br, [x + dx * 2.6, c[1] + dy * 2.6], [1, 0], 0.55, 0.55, 29.6, 34.4, false)
    obox(win, c, [1, 0], 1.6, 1.6, 29.6, 34.4, false)
    obox(tr, c, [1, 0], 3.4, 3.4, 34.4, 35.0)
    lathe(gl, c[0], c[1], detail ? [[2.6, 35], [2.55, 36.6], [1.8, 38.2], [0.5, 39.0], [0.5, 40.2], [0.15, 41.0], [0, 43]] : [[2.7, 35], [1.6, 38.4], [0.4, 39.6], [0, 43]], detail ? 10 : 4, Math.PI / 4, detail)
    for (const z of [15.0, 21.5]) flushArch(win, [x, y(145.6) - 3.3], [0, -1], 0.7, z, z + 2.4, detail ? 6 : 2)
  }
  // the entrance landing in front (6 m)
  block(P, [[-8.2, y(113.7)], [8.8, y(113.7)], [8.8, y(137.6)], [-8.2, y(137.6)]], 0, 6, 0)
  // the rear block (20 m) with its pyramid-roofed tower (27) and small domed towers (26/29)
  // (the small towers 0.2 m further in: their north faces lay in the railing's outer face)
  block(P, [[-20.2, y(192.2)], [13.6, y(192.2)], [13.6, y(225.8)], [-20.2, y(225.8)]], 0, 20, 0, [[[-12.75, y(222.3)], 3.2], [[11.05, y(222.3)], 3.2]])
  block(P, [[-8.3, y(203)], [9.6, y(203)], [9.6, y(221.2)], [-8.3, y(221.2)]], 20, 21.5, 27.5)
  for (const x of [-12.75, 11.05]) turretSq(P, [x, y(222.3)], 3.2, 20, 26, 29.5)
  void gl
}

/** The central block's ground-floor gallery: five arches each side of the frontispiece. */
function centralGallery(P: Parts, fy: number) {
  // the shaded back wall 0.06 off the block's front (at 0.03 it flickered), round the windows in detail
  const shade = (a0: number, a1: number, z0: number, z1: number) => qf(P.door, [a0, fy - 0.06, z0], [a1, fy - 0.06, z0], [a1, fy - 0.06, z1], [a0, fy - 0.06, z1], [0, -1, 0])
  for (const sgn of [-1, 1]) {
    const x0 = sgn * 9.6, x1 = sgn * 41
    if (!P.detail) shade(x0, x1, 0, H_GAL)
    else {
      let a = 9.6
      for (const w of [13, 18, 23, 28]) {
        shade(sgn * a, sgn * (w - 1.3), 0, H_GAL) // between the windows
        shade(sgn * (w - 1.3), sgn * (w + 1.3), 0, 2.2) // under one
        a = w + 1.3
      }
      shade(sgn * a, x1, 0, H_GAL)
    }
    const pts: XY[] = [[sgn * 9.6, fy - 4.2], [sgn * 41, fy - 4.2]]
    gallery(P, [[sgn * 9.6, fy], [sgn * 41, fy]], pts)
  }
}

if (import.meta.main) {
  const extras = { name: 'Plaza de España', source: 'generators/seville-plaza-de-espana.ts' }
  const nl = !!process.env.NOLIMIT
  await writeModel('seville-plaza-de-espana.glb', 'Plaza de España', build(false), nl ? 1e9 : 6500, nl ? 1e9 : 255_000, extras)
  await writeModel('seville-plaza-de-espana.detail.glb', 'Plaza de España', build(true), nl ? 1e9 : 40_000, nl ? 1e9 : 1536 * 1024, extras)
}
