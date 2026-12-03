/**
 * Hungarian Parliament Building (Országház), Budapest — procedural,
 * CC0-1.0, no textures.
 * bun generators/budapest-parliament.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/budapest-parliament.glb, the low model (≤ 5,000 triangles):
 *   the 96 m dome hall (sixteen-sided drum, 23 m across, with tall windows, buttress
 *   piers and a ring of pinnacles, the red ribbed dome, lantern and spire),
 *   the long, low symmetrical river front with its ground-floor arcade in
 *   real depth (pointed arches through a stone screen, shadowed wall
 *   behind), one broad pointed window panel per bay over the two upper
 *   storeys with wall between the bays, the pinnacled piers in a steady rhythm and the row of
 *   small gables on the roofline, the central river projection with its two
 *   spired towers, the two chamber pavilions with steep red roofs and four
 *   corner turrets each, the end pavilions with their turrets, the two
 *   towers by the east wing, the east front with its gabled entrance block,
 *   and the red roofs with copper-green flat tops over the courts' ranges.
 * - models/budapest-parliament.detail.glb (≤ 40,000 triangles, kept under
 *   1.5 MB), drawn from zoom 16: the same with every pinnacle and turret as
 *   real 3D (crocketed spirelets, dark slate tips), a pinnacle on every pier
 *   of every front, window frames, the dome's sixteen raised stone ribs, its
 *   second ring of pinnacles and the lantern's openings.
 *
 * Frame: built turned to the building's axis. The long river front runs at
 * 6.4° true (OSM relation/3199085 edges), so the placement bearing is 6.4:
 * +y runs along the front (north-north-east), +x away from the Danube
 * (east-south-east, towards Kossuth tér), -x is the river front. Origin =
 * area centroid of the OSM multipolygon (lng 19.0457596, lat 47.5070842).
 * The building is symmetric about y = 0 in this frame; the model is built
 * as one half and mirrored.
 *
 * Evidence
 * - OSM relation/3199085 (building=office, "Országház", the outline with
 *   its eight courts) and its parts, in this frame: the dome hall
 *   way/237397586 (75 m, dome roof 20, x -22.2..3.7), the lantern
 *   way/1503074602 (80) and spire way/237397585 (96); the river towers
 *   way/237520069..237520084 (27 / 38.5 / 44.2 / 66.2) at y ±21.5; the
 *   chamber halls way/237599084 and way/237599085 (48.5, mansard 10) with
 *   their corner turrets way/1308786810..1308786817 (56.2); the end
 *   pavilions way/1503074603 / 1503074604 (35, mansard) and their turrets
 *   way/1503074605..1503074612 (44); the east towers way/1503074613 /
 *   1503074614 (50, spires 18); the east wing way/1503074615 (37) and the
 *   east front way/1503074618..1503074623 (32–42); the ranges' roof parts
 *   way/1503074626..1503074712 (31–44.2). © OpenStreetMap contributors.
 * - Published (Wikipedia "Hungarian Parliament Building"): 268 m long,
 *   123 m wide, 96 m to the top of the dome; Gothic Revival, Imre Steindl,
 *   1885–1904.
 * - Photos (Wikimedia Commons), each looked at beside renders:
 *   "Budapest-Parliament-0001.jpg" (Godot13, derivative by M, CC BY-SA
 *     4.0: the river front frontal across the Danube; used rectified at
 *     6.36 px/m (1,920 px copy, 264 m front): the arcade 0–7.2 m with its
 *     springing at 5 and bays of 5.4 m, the gallery floor at 9, the main
 *     floor's pointed windows 10.6–15.4 and the upper storey 17–21.2, the
 *     range cornice at 23.3 with the small gables to about 27, the end
 *     pavilions' roofs 25–35 with turrets to 44 (OSM), the chamber
 *     pavilions' roofs 38.5–48.5 with turrets to 56–57, the river towers'
 *     shafts to about 41 and white spires to about 70, the drum 30–50 and
 *     23 m across, the red dome 50–76, lantern to 82, spire to 96),
 *   "Hungarian Parliament Building 1.jpg" (kallerna, CC BY-SA 4.0: dome
 *     and roofs from the court side),
 *   "Az Országház a Duna felől, fentről fényképezve.jpg" (Civertan,
 *     CC BY-SA 4.0: aerial from the river: plan, roof colours, the copper
 *     flat tops),
 *   "Az Országház kupolája a magasból.jpg" (Civertan, CC BY-SA 4.0: the
 *     dome from above: ribs, pinnacle rings),
 *   "East façade of the Hungarian Parliament Building (Országház) during
 *     the changing of the guards.jpg" (Jules Verne Times Two, CC BY-SA
 *     4.0: the east front, the entrance block and its gables),
 *   "Budapest Parlament 2015.JPG" (Julian Nyča, CC BY-SA 4.0: oblique
 *     from the south across the river).
 *
 * Colours: the limestone reads off-white in every photo (OSM
 * building:colour #ece2c6), the palette stone; roofs red-brown (photos
 * #9b4a3c–#b0644f, OSM #bb7063) pulled to 0xb36f5f; the flat tops of the
 * mansards green copper (aerial); the turrets' and pinnacles' tips dark
 * slate (OSM #2e4038) pulled to 0x5a6670; windows the palette slate.
 *
 * Doubts: the courtyard faces and the ranges' roof furniture are seen only
 * in the aerials; the east front's gables are simplified to one big gable
 * and two side gables; the number of pinnacles is reduced in the low
 * model to one per pier on the river front.
 *
 * Night: the Parliament is floodlit gold-white: stone carries _FLOODLIGHT,
 * the windows glow.
 *
 * Ground on the map (2026-12, fix pass): Mapterhorn has only z12 here (no
 * z15 tiles), a global surface model that carries a copy of the building:
 * a smooth mound centred under the dome, 36-39 m over the Danube's water at
 * the middle of the plan, 25-28 m under the river range's arcade, 13-21 m
 * under the river projection's front, 2-13 m at the south end, 15-20 m at
 * the main entrance on Kossuth tér and up to 38 m in the forecourts beside
 * the east range (`terrain.ts grid --zoom 12`, model frame). The real site
 * is the flat embankment a few metres over the river. The map puts y = 0 at
 * the mound's lowest point under the footprint (the south-west corner, at
 * the water), so as first built the building sank into it: the river
 * arcade up to 26 m, the east forecourt façades up to 38 m, 1293 of 3947
 * m² of visible tops under the ground. Elevation stays 0 (an ordinary
 * building; nothing OSM leaves out stands under it). Instead the whole
 * building stands LIFT = 39 m up on a stone embankment, drawn as the quay
 * it really stands on: the least lift that frees every façade's base all
 * round by at least 1 m (the highest ground outside a façade is 37.9 m, in
 * the forecourt north of the link wing); the river arcade now has 13 m to
 * spare and the main entrance 20 m. The embankment: each ground-standing
 * solid runs down to y = 0 (walls shared with a neighbour at least as tall
 * left out), the river arcades stand on plain strips whose tops are their
 * floors, and along the outer outline (the solids' union, merged) runs a
 * coping projecting 0.45 m at the top with a bevelled underside and, in
 * detail, three courses 0.2 m proud, all mitred at the corners. A broad
 * flight (a stepped ramp at about 28 deg) runs from y = 0 at the water up
 * to the centre of the river projection, and one before the main entrance
 * from the square's ground as the map draws it (15 m up; below its foot
 * its block runs on down to y = 0). The courts stay open down to y = 0.
 * Off the map's terrain, and over the water at the south end, the
 * embankment shows its full 39 m. Heights above are above the
 * embankment's top: the spire's tip is 96 m over it, 135 m over y = 0. If
 * the map gets a finer DEM here, LIFT should go back to 0 and the
 * embankment come out.
 *
 * Fix pass (2026-12, flicker and loose parts): the doors in the arcade's
 * shade stand 0.06 m off the shadowed back panel (0.02 m, they flickered);
 * the river screen's central gable stands 0.7 m out, in front of the
 * pinnacles' spires that crossed it; in detail the river range's pinnacle
 * at its south end, whose spire ran into the projection's corner pier, is
 * left out. The river towers rise from the ground inside the projection
 * (they stood on nothing at 28 m, 2.7 m under its roof), the chamber and
 * end pavilions' corner turrets' shafts run down inside their blocks (they
 * started under the roof slopes, touching nothing), the dome hall's base
 * runs down with the plinth, and in the low model each turret's spire
 * starts on its shaft's top at the shaft's width (it stood 0.6 m up, over
 * an open shaft). To fit the embankment in the budget, the low model's
 * lantern loses its little cornice, its spire one break of slope, and on a
 * front with an odd number of bays the pinnacle on the pier before last.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archPts, at, box, fanPlane, lathe, obox, prism, qf, tf, writeModel, type P2, type PF, type XY } from './prague-st-vitus-cathedral'

const D2R = Math.PI / 180
const RIVER_X = -32.4 // the river front of the long range
const WALL = 23.5 // range walls (rectified river-front photo: cornice 23.3)
const DOME_C: XY = [-9.3, 0]
/** How far the whole building stands above y = 0 on its plinth (see "Ground on the map" in the header). */
const LIFT = 39

type Mats = { stone: Part; roof: Part; slate: Part; win: Part; copper: Part; D: boolean }

const face = (o: XY, n: XY, z = 0): PF => ({ o: [o[0], o[1], z], u: [-n[1], n[0], 0], n: [n[0], n[1], 0] })

/** A box proud of a wall plane: a0..a1 along it, z0..z1, d deep; front, sides and optionally top. */
function proud(p: Part, F: PF, a0: number, a1: number, z0: number, z1: number, d: number, top = true) {
  const A = at(F, a0, z0, 0), B = at(F, a1, z0, 0), C = at(F, a1, z1, 0), Dd = at(F, a0, z1, 0)
  const A1 = at(F, a0, z0, d), B1 = at(F, a1, z0, d), C1 = at(F, a1, z1, d), D1 = at(F, a0, z1, d)
  qf(p, A1, B1, C1, D1, F.n)
  qf(p, A, A1, D1, Dd, [-F.u[0], -F.u[1], 0])
  qf(p, B, B1, C1, C, F.u)
  if (top) qf(p, Dd, D1, C1, C, [0, 0, 1])
}

/** A hipped roof over a rectangle at one pitch, flat-topped (in `top`) where it reaches h. */
function flatHip(p: Part, top: Part, x0: number, x1: number, y0: number, y1: number, ze: number, pitch: number, h: number) {
  const run = Math.min(h / pitch, (x1 - x0) / 2 - 0.01, (y1 - y0) / 2 - 0.01)
  const zt = ze + run * pitch
  const o: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const i: XY[] = [[x0 + run, y0 + run], [x1 - run, y0 + run], [x1 - run, y1 - run], [x0 + run, y1 - run]]
  const hints: V3[] = [[0, -1, 1], [1, 0, 1], [0, 1, 1], [-1, 0, 1]]
  for (let k = 0; k < 4; k++) {
    const l = (k + 1) % 4
    qf(p, [o[k][0], o[k][1], ze], [o[l][0], o[l][1], ze], [i[l][0], i[l][1], zt], [i[k][0], i[k][1], zt], hints[k])
  }
  if (i[1][0] - i[0][0] > 0.05 && i[2][1] - i[1][1] > 0.05) qf(top, [i[0][0], i[0][1], zt], [i[1][0], i[1][1], zt], [i[2][0], i[2][1], zt], [i[3][0], i[3][1], zt], [0, 0, 1])
}

/** A slender turret: square or octagonal shaft, a ring, and a pointed slate spire. */
function turret(m: Mats, c: XY, r: number, z0: number, z1: number, tip: number, sides = 8, white = false, foot = z0) {
  if (!m.D) sides = 6
  const rot = Math.PI / sides
  lathe(m.stone, c[0], c[1], [[r, foot], [r, z1]], sides, rot)
  if (m.D) lathe(m.stone, c[0], c[1], [[r * 1.18, z1], [r * 1.18, z1 + 0.6], [r * 0.9, z1 + 0.6]], sides, rot)
  // the low model has no ring: its spire starts on the shaft's top, as wide (it stood 0.6 m up, over an open shaft)
  lathe(white ? m.stone : m.slate, c[0], c[1], m.D ? [[r * 0.95, z1 + 0.6], [0, tip]] : [[r, z1], [0, tip]], sides, rot)
  if (m.D) {
    // crockets as little gablets round the spire's foot, and a finial knob
    for (let k = 0; k < sides; k++) {
      const t = rot + (2 * Math.PI * k) / sides
      const q: XY = [c[0] + Math.cos(t) * r * 1.05, c[1] + Math.sin(t) * r * 1.05]
      const z = z1 + 0.6
      tf(m.stone, [q[0] - Math.sin(t) * r * 0.35, q[1] + Math.cos(t) * r * 0.35, z], [q[0] + Math.sin(t) * r * 0.35, q[1] - Math.cos(t) * r * 0.35, z], [q[0], q[1], z + r * 1.4], [Math.cos(t), Math.sin(t), 0.3])
    }
    lathe(m.stone, c[0], c[1], [[0.12, tip - 0.3], [0.22, tip + 0.1], [0, tip + 0.6]], 6)
  }
}

/** A pinnacle on a pier: a small square shaft and a pyramid tip in slate. */
function pinn(m: Mats, c: XY, hw: number, z0: number, z1: number, tip: number) {
  obox(m.stone, c, [1, 0], hw, hw, z0, z1, false)
  if (!m.D) { lathe(m.slate, c[0], c[1], [[hw * 1.35, z1], [0, tip]], 4, Math.PI / 4); return }
  // detail: a gablet on each face, then a slender slate spirelet with a knob
  for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
    const v: XY = [-dy, dx]
    const P = (s: number, z: number, o: number): V3 => [c[0] + dx * (hw + o) + v[0] * s, c[1] + dy * (hw + o) + v[1] * s, z]
    tf(m.stone, P(-hw, z1, 0.02), P(hw, z1, 0.02), P(0, z1 + hw * 2.2, 0.02), [dx, dy, 0])
  }
  lathe(m.slate, c[0], c[1], [[hw * 1.2, z1], [hw * 0.55, z1 + (tip - z1) * 0.5], [0, tip]], 4, Math.PI / 4)
  lathe(m.stone, c[0], c[1], [[0.08, tip - 0.1], [hw * 0.4, tip + 0.1], [0, tip + hw * 0.8]], 4)
}

type FrontOpts = { arcade?: boolean; rows: [number, number][]; bay?: number; eave: number; pinnacles?: boolean; gables?: boolean; pier?: number; noPinn?: XY[] }

/**
 * One straight front from A to B (outward normal n): piers between bays,
 * a pointed window per bay per storey (an arcade on the ground floor if
 * asked), pinnacles on the piers and small gables over the bays on the
 * roofline.
 */
function front(m: Mats, A: XY, B: XY, o: FrontOpts) {
  const L = Math.hypot(B[0] - A[0], B[1] - A[1])
  const n: XY = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L]
  const F = face([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], n)
  const nb = Math.max(1, Math.round(L / (o.bay ?? 4.6))), w = L / nb
  const D = m.D
  const pierW = o.pier ?? 0.7
  // Windows: one broad pointed panel per bay spanning the upper storeys (a ground-floor
  // row, where there is one and no arcade, stays separate), wall showing between bays.
  const rows: [number, number][] = o.arcade || o.rows.length < 3
    ? [[o.rows[0][0], o.rows[o.rows.length - 1][1]]]
    : [o.rows[0], [o.rows[1][0], o.rows[o.rows.length - 1][1]]]
  for (let k = 0; k < nb; k++) {
    const c = -L / 2 + w * (k + 0.5)
    if (o.arcade) arcadeBay(m, F, c, w)
    for (const [z0, z1] of rows) {
      const hw = Math.min(1.9, w * 0.34)
      const zs = z1 - hw * 1.25
      fanPlane(m.win, F, [[c - hw, z0], [c + hw, z0], ...archPts(c - hw, c + hw, zs, 0.75, D ? 3 : 1).reverse()], 0.04)
      if (D) {
        // bold tracery: a mullion, a transom at the floor line, a stone sill
        const mid = o.rows.length >= 2 && z1 - z0 > 8 ? (o.rows[o.rows.length - 2][1] + o.rows[o.rows.length - 1][0]) / 2 : 0
        proud(m.stone, F, c - 0.09, c + 0.09, z0, zs + hw * 0.4, 0.14, true)
        if (mid) proud(m.stone, F, c - hw, c + hw, mid - 0.35, mid + 0.35, 0.16, true)
        proud(m.stone, F, c - hw - 0.15, c + hw + 0.15, z0 - 0.3, z0, 0.22, true)
      }
    }
    if (o.gables && (D || k % 2 === 0)) {
      // a small gable over the bay, standing on the wall plane with a pitched red back
      const gw = (D ? w : Math.min(2 * w, L / 2 - Math.abs(c))) * 0.42, zb = o.eave, zt = o.eave + gw * 1.3
      const cg = D ? c : c + w / 2
      if (Math.abs(cg) + gw <= L / 2) {
        const P0 = at(F, cg - gw, zb, 0.05), P1 = at(F, cg + gw, zb, 0.05), P2 = at(F, cg, zt, 0.05)
        tf(m.stone, P0, P1, P2, F.n)
        const back = (a: number, z: number): V3 => at(F, a, z, -2.6)
        qf(m.roof, P0, P2, back(cg, zt), back(cg - gw, zb), [-F.u[0], -F.u[1], 1])
        qf(m.roof, P2, P1, back(cg + gw, zb), back(cg, zt), [F.u[0], F.u[1], 1])
      }
    }
  }
  const z0p = o.arcade ? ARC_TOP : 0
  for (let k = 0; k <= nb; k++) {
    const c = Math.max(-L / 2 + pierW / 2, Math.min(L / 2 - pierW / 2, -L / 2 + w * k))
    if (!D && k % 2 && k !== nb) continue
    if (D || !o.arcade) proud(m.stone, F, c - pierW / 2, c + pierW / 2, z0p, o.eave, 0.45, false)
    // (low: on every other pier and the last, but not the one just before the last on an odd count, under the budget)
    if ((o.pinnacles || D) && (D || ((k % 2 === 0 || k === nb) && !(nb % 2 === 1 && k === nb - 1)))) {
      const q = at(F, c, 0, 0.2)
      if (o.noPinn?.some((p) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1)) continue
      pinn(m, [q[0], q[1]], pierW * 0.45, o.eave, o.eave + 2.6, o.eave + 5.2)
    }
  }
  // cornice; over an arcade, the arcade's own top
  proud(m.stone, F, -L / 2, L / 2, o.eave - 0.8, o.eave, 0.3, true)
  if (o.arcade) proud(m.stone, F, -L / 2, L / 2, ARC_TOP - 0.7, ARC_TOP, ARC_D + 0.25, true)
}

/** The arcade's depth in front of the wall, its springing line and its top (the gallery floor). */
const ARC_D = 1.8, ARC_SPRING = 5.0, ARC_TOP = 9.0

/**
 * One bay of the ground-floor arcade, in real depth: a stone screen ARC_D in
 * front of the wall with a pointed arch through it, the arch's soffit and
 * jambs as reveals, and the shadowed wall behind in slate.
 */
function arcadeBay(m: Mats, F: PF, c: number, w: number) {
  const D = m.D
  const aw = w * 0.4
  const arch = archPts(c - aw, c + aw, ARC_SPRING, 0.75, D ? 4 : 1) // left spring .. apex .. right spring
  const d = ARC_D, top = ARC_TOP - 0.7
  // front face: piers and spandrels
  qf(m.stone, at(F, c - w / 2, 0, d), at(F, c - aw, 0, d), at(F, c - aw, top, d), at(F, c - w / 2, top, d), F.n)
  qf(m.stone, at(F, c + aw, 0, d), at(F, c + w / 2, 0, d), at(F, c + w / 2, top, d), at(F, c + aw, top, d), F.n)
  for (let i = 0; i < arch.length - 1; i++) {
    const [a0, z0] = arch[i], [a1, z1] = arch[i + 1]
    qf(m.stone, at(F, a0, z0, d), at(F, a1, z1, d), at(F, a1, top, d), at(F, a0, top, d), F.n)
    // soffit
    qf(m.stone, at(F, a0, z0, 0), at(F, a1, z1, 0), at(F, a1, z1, d), at(F, a0, z0, d), [-(z1 - z0) * F.u[0] * 0 + F.u[0] * 0, 0, -1])
  }
  // jambs
  if (D) qf(m.stone, at(F, c - aw, 0, 0), at(F, c - aw, ARC_SPRING, 0), at(F, c - aw, ARC_SPRING, d), at(F, c - aw, 0, d), F.u)
  if (D) qf(m.stone, at(F, c + aw, 0, 0), at(F, c + aw, ARC_SPRING, 0), at(F, c + aw, ARC_SPRING, d), at(F, c + aw, 0, d), [-F.u[0], -F.u[1], 0])
  // the shadowed back wall
  fanPlane(m.slate, F, [[c - aw, 0], [c + aw, 0], ...[...arch].reverse()], 0.04)
  if (D) {
    // a door or window in the shade behind
    // 0.06 m off the shadowed back panel (it lay 0.02 m off it and flickered)
    fanPlane(m.win, F, [[c - aw * 0.45, 0.2], [c + aw * 0.45, 0.2], [c + aw * 0.45, 3.4], [c - aw * 0.45, 3.4]], 0.10)
  }
}

/**
 * The outer outline of a union of axis-aligned rectangles: boundary segments (merged where collinear) whose outside is
 * open ground reachable from beyond the plan, with their outward normal. Enclosed courts are left out.
 */
function outerOutline(rs: { x0: number; x1: number; y0: number; y1: number }[]) {
  const X = [...new Set(rs.flatMap((r) => [r.x0, r.x1]))].sort((p, q) => p - q), Yv = [...new Set(rs.flatMap((r) => [r.y0, r.y1]))].sort((p, q) => p - q)
  const nx = X.length + 1, ny = Yv.length + 1 // cells with a border ring of open cells
  const cx = (i: number) => (i === 0 ? X[0] - 1 : i === nx - 1 ? X[X.length - 1] + 1 : (X[i - 1] + X[i]) / 2)
  const cy = (j: number) => (j === 0 ? Yv[0] - 1 : j === ny - 1 ? Yv[Yv.length - 1] + 1 : (Yv[j - 1] + Yv[j]) / 2)
  const full = (i: number, j: number) => i > 0 && j > 0 && i < nx - 1 && j < ny - 1 && rs.some((r) => cx(i) > r.x0 && cx(i) < r.x1 && cy(j) > r.y0 && cy(j) < r.y1)
  const out = new Uint8Array(nx * ny), q = [0]
  out[0] = 1
  while (q.length) {
    const k = q.pop()!, i = k % nx, j = (k / nx) | 0
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const a = i + di, b = j + dj
      if (a < 0 || b < 0 || a >= nx || b >= ny || out[b * nx + a] || full(a, b)) continue
      out[b * nx + a] = 1; q.push(b * nx + a)
    }
  }
  const segs: { a: XY; b: XY; n: XY }[] = []
  const add = (a: XY, b: XY, n: XY) => {
    const l = segs[segs.length - 1]
    if (l && l.n[0] === n[0] && l.n[1] === n[1] && Math.abs(l.b[0] - a[0]) < 1e-9 && Math.abs(l.b[1] - a[1]) < 1e-9) l.b = b
    else segs.push({ a, b, n })
  }
  // vertical edges between cell columns i-1 | i, scanned along y; then horizontal edges
  for (let i = 1; i < nx; i++) for (let j = 1; j < ny - 1; j++) {
    const L = full(i - 1, j), R = full(i, j), x = X[i - 1]
    if (L && !R && out[j * nx + i]) add([x, Yv[j - 1]], [x, Yv[j]], [1, 0])
    if (R && !L && out[j * nx + i - 1]) add([x, Yv[j - 1]], [x, Yv[j]], [-1, 0])
  }
  for (let j = 1; j < ny; j++) for (let i = 1; i < nx - 1; i++) {
    const Bm = full(i, j - 1), T = full(i, j), y = Yv[j - 1]
    if (Bm && !T && out[j * nx + i]) add([X[i - 1], y], [X[i], y], [0, 1])
    if (T && !Bm && out[(j - 1) * nx + i]) add([X[i - 1], y], [X[i], y], [0, -1])
  }
  return segs
}

/**
 * A broad flight up to the plinth's top (z = 0 before the lift): its head on the edge a..b, running out along `dir`
 * and down at about 28° to its foot at `foot`; under it a solid block down to -LIFT (y = 0). Its sides and, where the
 * foot is above y = 0, its end are drawn; the face against the plinth is not.
 */
function flight(m: Mats, a: XY, b: XY, dir: XY, foot: number) {
  const run = -foot / 0.53
  const P = (p: XY, t: number, z: number): V3 => [p[0] + dir[0] * t, p[1] + dir[1] * t, z]
  qf(m.stone, P(a, 0, 0), P(b, 0, 0), P(b, run, foot), P(a, run, foot), [dir[0], dir[1], 1.9])
  for (const [p, q] of [[a, b], [b, a]] as [XY, XY][]) qf(m.stone, P(p, 0, -LIFT), P(p, run, -LIFT), P(p, run, foot), P(p, 0, 0), [p[0] - q[0], p[1] - q[1], 0])
  if (foot > -LIFT + 0.01) qf(m.stone, P(a, run, -LIFT), P(b, run, -LIFT), P(b, run, foot), P(a, run, foot), [dir[0], dir[1], 0])
}

// ---------------------------------------------------------------------------

function build(detail: boolean) {
  const D = detail
  const m: Mats = { stone: new Part(), roof: new Part(), slate: new Part(), win: new Part(), copper: new Part(), D }
  const { stone, roof, slate, copper } = m
  const parts = [stone, roof, slate, m.win, copper]
  let last = 0
  const mark = (label: string) => {
    const t = parts.reduce((s, q) => s + q.triangles, 0)
    if (process.env.DEBUG) console.log(label.padEnd(16), t - last)
    last = t
  }
  const PITCH = 1.3
  // the solids standing on the ground, drawn after the loop from -LIFT (the plinth) with the walls they share
  // with a neighbour at least as tall left out (see "Ground on the map")
  const solids: { x0: number; x1: number; y0: number; y1: number; z1: number; top: boolean }[] = []

  for (const sy of [1, -1]) {
    const Y = (y: number) => sy * y
    const bx = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top = true) => {
      if (z0 === 0) solids.push({ x0, x1, y0: Math.min(Y(y0), Y(y1)), y1: Math.max(Y(y0), Y(y1)), z1, top })
      else box(stone, x0, x1, Math.min(Y(y0), Y(y1)), Math.max(Y(y0), Y(y1)), z0, z1, top)
    }
    const hip = (x0: number, x1: number, y0: number, y1: number, ze: number, h: number, pitch = PITCH) =>
      flatHip(roof, copper, x0, x1, Math.min(Y(y0), Y(y1)), Math.max(Y(y0), Y(y1)), ze, pitch, h)
    const fr = (a: XY, b: XY, o: FrontOpts) => {
      // keep fronts wound outward on both halves
      const A: XY = [a[0], Y(a[1])], B: XY = [b[0], Y(b[1])]
      const oo = o.noPinn ? { ...o, noPinn: o.noPinn.map(([x, y]) => [x, Y(y)] as XY) } : o
      if (sy > 0) front(m, A, B, oo)
      else front(m, B, A, oo)
    }

    // ---------------------------------------------------------------------
    // The long ranges round the courts (walls to 28, red hipped roofs)
    const ranges: [number, number, number, number][] = [
      [RIVER_X, -24.0, 25.9, 102.2], // river range
      [-15.2, -3.2, 14.8, 45.3], // between the courts
      [5.6, 13.0, 8.5, 102.0], // east range
      [-24.0, -18.8, 74.8, 102.2], // round the big court
      [0.0, 5.6, 74.8, 102.0],
      [-24.0, 5.6, 74.8, 80.7],
      [13.0, 50.6, 19.9, 32.0], // link to the east front
      [-24.0, 5.6, 0, 14.8], // round the dome hall
      [RIVER_X, -24.0, 0, 25.9],
    ]
    for (const [x0, x1, y0, y1] of ranges) {
      bx(x0, x1, y0, y1, 0, WALL, false)
      if (y0 > 0) hip(x0, x1, y0, y1, WALL, 5.5)
      else if (sy > 0) flatHip(roof, copper, x0, x1, -y1, y1, WALL, PITCH, 4.5) // spans the axis
    }
    // the courts' inner walls are the ranges' own; fill the court floors? (ground: no)
    mark('ranges')

    // River front: the range, with arcade, paired windows, pinnacled piers and gables
    // (in detail no pinnacle at its south end: the projection side front's taller corner pier stands there, and the spire ran into it)
    fr([RIVER_X, 102.2], [RIVER_X, 25.9], { arcade: true, rows: [[10.6, 15.4], [17, 21.2]], eave: WALL, pinnacles: true, gables: D, bay: 5.4, noPinn: D ? [[RIVER_X, 26.2]] : undefined })
    // the courtyard/side faces of the ranges get plain windows
    fr([13.0, 41.4], [13.0, 102.0], { rows: [[10.6, 15.4], [17, 21.2]], eave: WALL, bay: D ? 5.2 : 6.5 })
    fr([13.0, 32.0], [50.6, 32.0], { rows: [[3, 8], [10.6, 15.4], [17, 21.2]], eave: WALL, bay: D ? 5.2 : 6.5 })
    mark('river front')

    // ---------------------------------------------------------------------
    // Central river projection with the two spired towers
    bx(-46.9, RIVER_X, 0, 25.9, 0, 28, false)
    if (sy > 0) flatHip(roof, copper, -46.9, RIVER_X, -25.9, 25.9, 28, 1.5, 6)
    // the centre between the towers rises as a lacy screen before the drum
    bx(-46.9, -40.0, 0, 13.5, 28, 35)
    fr([-46.9, 13.5], [-46.9, 0], { rows: [[29.2, 33.6]], eave: 35, pinnacles: true, bay: 4.5 })
    if (sy > 0) {
      const F = face([-46.9, 0], [-1, 0])
      const g: P2[] = [[-6, 35], [6, 35], [0, 42]]
      const f = g.map(([a, z]) => at(F, a, z, 0.7)) // in front of the screen's pinnacles (at 0.3 their spires crossed it)
      tf(stone, f[0], f[1], f[2], F.n)
    }
    fr([-46.9, 25.9], [-46.9, 0], { arcade: true, rows: [[10.6, 16.5], [18.5, 25.5]], eave: 28, pinnacles: true, bay: 5.2 })
    if (D) fr([RIVER_X, 25.9], [-46.9, 25.9], { rows: [[10.6, 16.5], [18.5, 25.5]], eave: 28, bay: D ? 5.2 : 7.2 })
    {
      const c: XY = [-42.2, Y(21.5)]
      box(stone, c[0] - 2.9, c[0] + 2.9, c[1] - 2.9, c[1] + 2.9, -LIFT, 41.5, true) // from the ground, inside the projection (it stood on nothing at 28)
      for (const [sx, s2] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) pinn(m, [c[0] + sx * 2.5, c[1] + s2 * 2.5], 0.45, 41.5, 45, 48.5)
      turret(m, c, 2.2, 41.5, 51.5, 68.5, 8, true)
      lathe(slate, c[0], c[1], [[0.25, 68], [0, 70.5]], 4)
      for (const n of (D ? [[-1, 0], [0, 1], [0, -1], [1, 0]] : [[-1, 0]]) as XY[]) {
        const F = face([c[0] + n[0] * 2.9, c[1] + n[1] * 2.9], n)
        fanPlane(m.win, F, [[-0.6, 32.5], [0.6, 32.5], ...archPts(-0.6, 0.6, 38.5, 0.8, 1).reverse()], 0.04)
      }
    }
    mark('river centre')

    // ---------------------------------------------------------------------
    // Chamber pavilions: tall blocks with steep red roofs and four corner turrets
    bx(-24.0, 5.6, 41.4, 74.8, 0, 38.5, false)
    hip(-24.0, 5.6, 41.4, 74.8, 38.5, 10, 1.6)
    for (const [x, y] of [[-21.2, 48.6], [1.3, 48.6], [-21.2, 71.6], [1.3, 71.6]] as XY[]) turret(m, [x, Y(y)], 2.6, 38.5, 46, 57, 8, false, -LIFT)
    fr([-24.0, 74.8], [-24.0, 41.4], { rows: [[12, 19], [21.5, 29], [31, 36.5]], eave: 38.5, bay: 5.6, pinnacles: D })
    if (D) fr([5.6, 41.4], [5.6, 74.8], { rows: [[21.5, 29], [31, 36.5]], eave: 38.5, bay: 5.6 })
    if (D) fr([-24.0, 74.8], [5.6, 74.8], { rows: [[31, 36.5]], eave: 38.5, bay: 5.6 })
    mark('chambers')

    // ---------------------------------------------------------------------
    // End pavilions with their courts, roofs and four turrets
    const endBlocks: [number, number, number, number][] = [[-42.0, -18.9, 102.2, 125.9], [0.0, 22.7, 102.0, 125.9], [-18.9, 0.0, 113.5, 125.9], [-16.9, -2.1, 125.9, 132.0]]
    for (const [x0, x1, y0, y1] of endBlocks) {
      bx(x0, x1, y0, y1, 0, 25, false)
      hip(x0, x1, y0, y1, 25, 10, 2.0)
    }
    for (const [x, y] of [[-38.8, 105.5], [-38.8, 123.6], [20.4, 105.5], [20.4, 123.6]] as XY[]) turret(m, [x, Y(y)], 2.0, 25, 34, 44, 8, false, -LIFT)
    fr([-42.0, 125.9], [-42.0, 102.2], { arcade: true, rows: [[10.6, 15.4], [17, 22.6]], eave: 25, pinnacles: true, bay: 5.4 })
    if (D) fr([-42.0, 102.2], [RIVER_X, 102.2], { rows: [[10.6, 15.4], [17, 22.6]], eave: 25, bay: 4.7 })
    fr([-16.9, 125.9], [-42.0, 125.9], { rows: [[10.6, 15.4], [17, 22.6]], eave: 25, bay: D ? 4.7 : 6.3, pinnacles: D })
    fr([-2.1, 132.0], [-16.9, 132.0], { rows: [[3, 8], [10.6, 15.4], [17, 22.6]], eave: 25, bay: 4.9, pinnacles: true })
    fr([22.7, 125.9], [-2.1, 125.9], { rows: [[10.6, 15.4], [17, 22.6]], eave: 25, bay: D ? 4.7 : 6.3, pinnacles: D })
    fr([22.7, 102.0], [22.7, 125.9], { rows: [[10.6, 15.4], [17, 22.6]], eave: 25, bay: D ? 4.7 : 6.3 })
    fr([13.0, 102.0], [22.7, 102.0], { rows: [[10.6, 15.4], [17, 22.6]], eave: 25, bay: D ? 4.7 : 6.3 })
    mark('end pavilions')

    // ---------------------------------------------------------------------
    // East: the towers by the wing, the wing itself, the east front block
    {
      const c: XY = [15.1, Y(33.0)]
      bx(c[0] - 2.7, c[0] + 2.7, Y(c[1]) - 2.7, Y(c[1]) + 2.7, 0, 30, true)
      turret(m, c, 2.3, 30, 36, 50, 8)
    }
    bx(13.0, 51.0, 0, 8.5, 0, 26, false)
    if (sy > 0) flatHip(roof, copper, 13.0, 51.0, -8.5, 8.5, 26, 1.6, 7)
    bx(50.6, 66.0, 0, 38.5, 0, WALL, false)
    if (sy > 0) flatHip(roof, copper, 50.6, 66.0, -38.5, 38.5, WALL, 1.4, 4.5)
    bx(56.2, 71.5, 0, 14.4, 0, 34, false)
    if (sy > 0) flatHip(roof, copper, 56.2, 71.5, -14.4, 14.4, 34, 2.0, 13)
    fr([66.0, 38.5], [66.0, 14.4], { rows: [[3, 8], [10.6, 15.4], [17, 21.2]], eave: WALL, bay: 4.9, gables: D })
    fr([50.6, 38.5], [66.0, 38.5], { rows: [[3, 8], [10.6, 15.4], [17, 21.2]], eave: WALL, bay: 4.9 })
    fr([71.5, 14.4], [71.5, 0], { rows: [[3.5, 10], [13, 20], [22.5, 30.5]], eave: 34, bay: 4.8, pinnacles: true })
    if (D) fr([66.0, 14.4], [71.5, 14.4], { rows: [[13, 20], [22.5, 30.5]], eave: 34, bay: 5.5 })
    // corner turrets of the entrance block
    turret(m, [70.6, Y(13.6)], 1.4, 34, 41, 51, 8)
    mark('east')
  }

  // East entrance block's central gable (spans both halves)
  {
    const F = face([71.5, 0], [1, 0])
    const g: P2[] = [[-9.0, 34], [9.0, 34], [0, 48]]
    const f0 = g.map(([a, z]) => at(F, a, z, 0)), f1 = g.map(([a, z]) => at(F, a, z, 0.5))
    tf(stone, f1[0], f1[1], f1[2], F.n)
    qf(stone, f0[0], f0[2], f1[2], f1[0], [0, -1, 1])
    qf(stone, f0[2], f0[1], f1[1], f1[2], [0, 1, 1])
    fanPlane(m.win, F, Array.from({ length: D ? 16 : 8 }, (_, i) => [2.0 * Math.cos((2 * Math.PI * i) / (D ? 16 : 8)), 39.5 + 2.0 * Math.sin((2 * Math.PI * i) / (D ? 16 : 8))] as P2), 0.55)
    // the entrance arches
    for (const a of [-3, 3]) fanPlane(m.win, F, [[a - 1.6, 0.4], [a + 1.6, 0.4], ...archPts(a - 1.6, a + 1.6, 6.5, 0.75, D ? 4 : 2).reverse()], 0.05)
    // the steps up to it
  }
  mark('east gable')

  // ---------------------------------------------------------------------
  // The dome hall: sixteen-sided base and drum, ribbed red dome, lantern, spire
  {
    const N = 16, rot = Math.PI / N
    const [cx, cy] = DOME_C
    const Rb = 12.9, Rd = 11.4
    lathe(stone, cx, cy, [[Rb, -LIFT], [Rb, 30], [Rd + 0.3, 30]], N, rot)
    lathe(stone, cx, cy, D ? [[Rd, 30], [Rd, 49.1], [Rd + 0.6, 49.1], [Rd + 0.6, 50], [Rd, 50]] : [[Rd, 30], [Rd, 49.1], [Rd + 0.6, 50], [Rd, 50]], N, rot)
    // windows round the drum, two tall lights per face
    for (let k = 0; k < N; k++) {
      const th = (2 * Math.PI * k) / N
      const n: XY = [Math.cos(th), Math.sin(th)]
      const ap = Rd * Math.cos(Math.PI / N)
      const F = face([cx + n[0] * ap, cy + n[1] * ap], n)
      fanPlane(m.win, F, [[-1.05, 33.5], [1.05, 33.5], ...archPts(-1.05, 1.05, 44.5, 0.8, D ? 3 : 1).reverse()], 0.04)
      if (D) fanPlane(m.win, F, Array.from({ length: 8 }, (_, i) => [0.75 * Math.cos((2 * Math.PI * i) / 8), 47.6 + 0.75 * Math.sin((2 * Math.PI * i) / 8)] as P2), 0.04)
      // windows in the base storey
      const apb = Rb * Math.cos(Math.PI / N)
      const Fb = face([cx + n[0] * apb, cy + n[1] * apb], n)
      if (D && n[0] < 0.3) fanPlane(m.win, Fb, [[-1.1, 17], [1.1, 17], ...archPts(-1.1, 1.1, 25, 0.8, D ? 3 : 1).reverse()], 0.04)
      // buttress piers with pinnacles at the drum's corners
      const tc = th + Math.PI / N
      const rc = Rd / Math.cos(Math.PI / N)
      if (!D && k % 2) continue
      const q: XY = [cx + Math.cos(tc) * (rc + 0.5), cy + Math.sin(tc) * (rc + 0.5)]
      obox(stone, q, [Math.cos(tc), Math.sin(tc)], 0.9, 0.45, 30, 50, false)
      pinn(m, q, 0.45, 50, 54, 58.5)
      if (D) {
        const q2: XY = [cx + Math.cos(tc) * (Rb / Math.cos(Math.PI / N) + 0.2), cy + Math.sin(tc) * (Rb / Math.cos(Math.PI / N) + 0.2)]
        pinn(m, q2, 0.4, 30, 33, 36.5)
      }
    }
    // the dome: a pointed profile, red, with stone ribs
    const prof: [number, number][] = []
    const S = D ? 8 : 4
    for (let i = 0; i <= S; i++) {
      const t = i / S
      const ang = (t * Math.PI) / 2
      prof.push([Rd * (1 - 0.1 * t) * Math.cos(ang * 0.98) + 0.05, 50 + 26 * Math.pow(Math.sin(ang), 1.15)])
    }
    prof[S] = [2.4, 76]
    lathe(roof, cx, cy, prof, N, rot, true)
    for (let k = 0; k < N; k++) {
      // ribs: raised stone strips up the dome's angles
      if (!D && k % 2) continue
      const th = (2 * Math.PI * k) / N
      const d: XY = [Math.cos(th), Math.sin(th)], v: XY = [-d[1], d[0]]
      for (let i = 0; i < S; i++) {
        const [r0, z0] = prof[i], [r1, z1] = prof[i + 1]
        const w = 0.32
        const P = (r: number, z: number, s: number, o: number): V3 => [cx + d[0] * (r + o) + v[0] * s * w, cy + d[1] * (r + o) + v[1] * s * w, z]
        qf(stone, P(r0, z0, -1, 0.25), P(r0, z0, 1, 0.25), P(r1, z1, 1, 0.25), P(r1, z1, -1, 0.25), [d[0] * (z1 - z0), d[1] * (z1 - z0), r0 - r1])
        if (!D) continue
        qf(stone, P(r0, z0, -1, -0.05), P(r0, z0, -1, 0.25), P(r1, z1, -1, 0.25), P(r1, z1, -1, -0.05), [-v[0], -v[1], 0])
        qf(stone, P(r0, z0, 1, 0.25), P(r0, z0, 1, -0.05), P(r1, z1, 1, -0.05), P(r1, z1, 1, 0.25), [v[0], v[1], 0])
      }
    }
    // lantern and spire
    lathe(stone, cx, cy, D ? [[2.5, 76], [2.5, 81.2], [2.9, 81.2], [2.9, 82], [0.01, 82]] : [[2.5, 76], [2.5, 82], [0.01, 82]], 8, Math.PI / 8)
    for (let k = 0; k < (D ? 8 : 0); k++) {
      const th = (2 * Math.PI * k) / 8, n: XY = [Math.cos(th), Math.sin(th)]
      const F = face([cx + n[0] * 2.2, cy + n[1] * 2.2], n)
      fanPlane(m.win, F, [[-0.45, 77], [0.45, 77], ...archPts(-0.45, 0.45, 80.0, 0.8, 1).reverse()], 0.04)
    }
    lathe(slate, cx, cy, D ? [[1.9, 82], [0.9, 87], [0.35, 92.5], [0, 96]] : [[1.9, 82], [0.35, 92.5], [0, 96]], 8, Math.PI / 8)
    if (D) lathe(stone, cx, cy, [[0.15, 94.8], [0.3, 95.3], [0, 96.4]], 6)
  }
  mark('dome')

  // ---------------------------------------------------------------------
  // The plinth (see "Ground on the map"): the ground-standing solids from -LIFT, the floors of the river fronts'
  // arcades carried down as plain strips. The courts stay open down to y = 0 (as courts open to the ground do;
  // on the map the coarse terrain fills them).
  {
    const strip = ARC_D + 0.25
    for (const [x0, x1, y0, y1] of [[-46.9 - strip, -46.9, -25.9, 25.9], [RIVER_X - strip, RIVER_X, 25.9, 102.2], [RIVER_X - strip, RIVER_X, -102.2, -25.9], [-42.0 - strip, -42.0, 102.2, 125.9], [-42.0 - strip, -42.0, -125.9, -102.2]]) {
      solids.push({ x0, x1, y0, y1, z1: 0, top: true })
    }
    const inside = (q: XY, o: (typeof solids)[number]) => q[0] > o.x0 && q[0] < o.x1 && q[1] > o.y0 && q[1] < o.y1
    for (const b of solids) {
      const cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2
      const skip = (a: XY, e: XY) => {
        const mx = (a[0] + e[0]) / 2, my = (a[1] + e[1]) / 2
        const q: XY = Math.abs(a[0] - e[0]) < 1e-6 ? [mx + Math.sign(mx - cx) * 0.1, my] : [mx, my + Math.sign(my - cy) * 0.1]
        return solids.some((o) => o !== b && o.z1 >= b.z1 - 0.01 && inside(q, o))
      }
      prism(stone, [[b.x0, b.y0], [b.x1, b.y0], [b.x1, b.y1], [b.x0, b.y1]], -LIFT, b.z1, b.top, false, skip)
    }
    // The embankment's dress, along the plinth's outer outline (the union of the solids, merged; the courts'
    // walls are left plain): a chamfered coping projecting 0.45 m at the top, and in detail courses 0.2 m proud.
    const outline = outerOutline(solids)
    if (process.env.DEBUG) console.log('outline segments', outline.length, outline.map((o) => Math.hypot(o.b[0] - o.a[0], o.b[1] - o.a[1]).toFixed(1)).join(' '))
    // at each end of a segment, +1 where the outline turns out (a convex corner), -1 where it turns in
    const turn = (p: XY, n: XY, d: XY) => {
      const o = outline.find((q) => (q.n[0] !== n[0] || q.n[1] !== n[1]) && [q.a, q.b].some((r) => Math.abs(r[0] - p[0]) < 1e-6 && Math.abs(r[1] - p[1]) < 1e-6))
      return o ? Math.sign(o.n[0] * d[0] + o.n[1] * d[1]) : 1
    }
    for (const { a, b, n } of outline) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
      const sa = turn(a, n, [-d[0], -d[1]]), sb = turn(b, n, d)
      const P = (t: number, e: number, z: number): V3 => [a[0] + d[0] * t + n[0] * e, a[1] + d[1] * t + n[1] * e, z]
      // a wedge along the wall, e proud, its top flat at z1 and its underside bevelled down to the wall at z0; its
      // ends mitred, so the pieces of neighbouring segments meet on the corners' diagonals with no open ends
      const wedge = (e: number, z0: number, z1: number) => {
        const t0 = -sa * e, t1 = L + sb * e
        qf(stone, P(0, 0, z0), P(L, 0, z0), P(t1, e, z1), P(t0, e, z1), [n[0], n[1], -1])
        qf(stone, P(t0, e, z1), P(t1, e, z1), P(L, 0, z1), P(0, 0, z1), [0, 0, 1])
      }
      wedge(0.45, -0.9, 0) // the coping
      if (D) for (const z of [-LIFT * 0.75, -LIFT * 0.5, -LIFT * 0.25]) wedge(0.2, z - 0.35, z) // three courses
    }
    // Steps up from the ground: one broad flight at the river front's centre, from y = 0 at the water out in front of
    // the central projection up to its arcade, and one before the main entrance on Kossuth tér, from the square's
    // ground as the map draws it (15 m up there; below its foot the flight's block runs on down to y = 0).
    // Drawn as broad stepped ramps at about 28°.
    flight(m, [-46.9 - strip, 8], [-46.9 - strip, -8], [-1, 0], -LIFT)
    flight(m, [71.5, -6.5], [71.5, 6.5], [1, 0], 15 - LIFT)
  }
  mark('plinth')
  // everything stands LIFT up
  for (const p of parts) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT

  const lit = (k: number) => (_p: V3, n: V3) => (n[2] > 0.7 ? 0.3 * k : k)
  return [
    { part: stone, material: { ...finish('parliament-stone', 0xf1e7d2), floodlight: lit(1) } },
    { part: roof, material: finish('parliament-roof', 0xb36f5f) },
    { part: slate, material: finish('parliament-slate', 0x5a6670) },
    { part: m.win, material: PALETTE.window },
    { part: copper, material: PALETTE.copper },
  ]
}

if (import.meta.main) {
  const extras = { name: 'Hungarian Parliament Building', source: 'generators/budapest-parliament.ts' }
  const nl = !!process.env.NOLIMIT
  await writeModel('budapest-parliament.glb', 'Hungarian Parliament Building', build(false), nl ? 1e9 : 5000, nl ? 1e9 : 250_000, extras)
  await writeModel('budapest-parliament.detail.glb', 'Hungarian Parliament Building', build(true), nl ? 1e9 : 40_000, nl ? 1e9 : 1536 * 1024, extras)
}
