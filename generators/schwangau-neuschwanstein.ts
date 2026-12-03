/**
 * Neuschwanstein Castle (Schloss Neuschwanstein), Schwangau — procedural,
 * CC0-1.0, no textures.
 * bun generators/schwangau-neuschwanstein.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/schwangau-neuschwanstein.glb, the low model: the white limestone
 *   Palas with its steep slate roof, orange-framed dormers, gables with
 *   corner turrets, the west balcony oriel; the tall slim north stair tower
 *   with its corbelled gallery, upper stage, grey-blue cone and the little
 *   stair turret beside it; the round south tower on the long facade; the
 *   Kemenate, the courtyard gallery and Ritterhaus with its round turret;
 *   the square tower (Viereckturm) with its arcaded crown, round top stage
 *   and low cone; the red-brick gatehouse (Torbau) with its tan stepped
 *   gable, crenellated gate pavilion with bartizans, and the two round
 *   corner towers.
 * - models/schwangau-neuschwanstein.detail.glb, drawn from zoom 16: the same
 *   with merlons on every crenellation, colonnettes in the windows, a second
 *   row of small dormers, round window heads in more segments, the gate's
 *   archivolt and the blind arcading of the stepped gable.
 *
 * Frame: built turned to the ridge the castle stands on. The Palas (OSM
 * way/221599090) runs at 62.4° true, so the placement bearing is 332.4: +x
 * runs from the Palas (WSW) to the gatehouse (ENE), +y is NNW, z up,
 * metres. Origin = area-weighted centroid of the castle's buildings (lng
 * 10.749467, lat 47.557506).
 *
 * Ground. The castle stands on a rock ridge with 30 m of relief under the
 * footprint (Mapterhorn z15: the gorge-side foot of the Kemenate and Palas
 * lowest, the upper courtyard about 18 m higher). As the batch notes ask,
 * the rock is not modelled: every wall runs down to y = 0, the lowest
 * ground under the footprint (945.45 m, as `terrain.ts check` reports; G0
 * below is that in the grid's metres above 897.25 m, the table the levels
 * were read from), and the map's terrain
 * hides what is below each building's real foot. Levels read off the grid
 * (bearing 332.4): upper courtyard 71.6, lower courtyard and gatehouse 64.4,
 * the Palas' gorge-side foot 67, the ground north of the Ritterhaus 59. The
 * courtyard terrace's east end is built to 75.3, where the terrain stands
 * higher at the courtyard's south-east corner. Elevation 0.
 *
 * Evidence
 * - OSM (ids are the replaces list): Palas way/221599090 and its parts
 *   way/223110819 (west block, 46 m, roof 12) and way/223140032 (east
 *   block, 45 m, roof 12), the north stair tower way/1573767747 (46) with
 *   its cone way/221599097 (45–65) and stair turret way/223116018 (53–61),
 *   the south tower way/223140028 (52, cone 10), the courtyard-gable
 *   turrets way/223145711/712 (25–39), the west oriel way/223145713
 *   (15–23), annexes way/223140029, way/223179003/004, way/223069512;
 *   Kemenate way/221599087 (18, roof 5) with its turret way/223110824 (22);
 *   courtyard way/221599101; gallery way/223069513; Ritterhaus
 *   way/223311650 and parts (26.5–31, turret way/223069511 36);
 *   Viereckturm way/221599098 (33) with way/223069515 (28–33),
 *   way/1573767743 (32–38) and cone way/223069514 (38–45); the lower
 *   courtyard wing way/221599086 (14); the Torbau way/221599096 with its
 *   brick wings way/223110818/825 (12), centre way/223110820 (17.5), gable
 *   block way/951894999 (12–22, brick), gate pavilion way/223110823 (12,
 *   sandstone) and round towers way/221599083/084 (20).
 * - Published (de.wikipedia "Schloss Neuschwanstein"): the north stair
 *   tower 65 m, the square tower 45 m, the Palas five storeys, the complex
 *   about 150 m long; white limestone facades, the Torbau red brick outside
 *   and yellow limestone to the courtyard, its roof cornice battlemented.
 * - Commons daylight photos (EVIDENCE):
 *   "Neuschwanstein Castle from Marienbrücke, 2011 May.jpg" (Ximonic, Simo
 *     Räsänen, CC BY-SA 3.0: the south side; heights scaled from the 65 m
 *     tower: Palas eaves 31 and ridge 44 above its gorge-side foot, south
 *     tower 42 + cone to 52, the square tower's top level with the ridge),
 *   "Schloss Neuschwanstein 2013.jpg" (Thomas Wolf, www.foto-tw.de,
 *     CC BY-SA 3.0 de: the same side, the dormers and turrets),
 *   "Castle Neuschwanstein.jpg" (Softeis, CC BY-SA 3.0),
 *   "Neuschwanstein Castle 06.jpg" and "Neuschwanstein Castle 14.jpg" (Llez,
 *     CC BY-SA 3.0: the south side; the gatehouse's stepped gable and
 *     bartizans close up),
 *   "Schwangau - Schloss Neuschwanstein (a).JPG" and "(b).JPG" (C.Stadler/
 *     Bwag, CC BY-SA 4.0: from the east, elevated: the gatehouse front, the
 *     square tower, the courtyard gable of the Palas and the stair tower),
 *   "Neuschwanstein Castle, Germany, 20250501 1642 8441.jpg" (Jakub Hałun,
 *     CC BY 4.0: the south side from further off).
 *
 * Estimated from the photos: the gallery of the stair tower 43.5–46.7 above
 * the Palas foot, its upper stage to 53, the cone 53.3–65; the courtyard
 * gable turrets corbelled from 22, cones 34–40.5; the gatehouse wings 12 m
 * with a crenellated parapet, the stepped gable 12.5–24, the corner towers
 * 19.5/20.5 + cone, 5 m across (OSM 4.4); the square tower's crown 28–33,
 * round stage 33–38, cone 38.4–45; the Ritterhaus eaves 25 above its north
 * ground. Window panels are grouped over two storeys (5 + 7.5 + 6 m rows)
 * per bay, as STYLE asks, though the real facade has a window in every
 * storey. Colours from the photos, pulled to the palette: limestone
 * 0xe6e2d8, tan sandstone 0xd6c7a2, brick 0xbb6a55, slate grey-blue
 * 0x5e6770, doors oak.
 *
 * Doubts: the Palas' east block is set back 4.3 m from the west block on
 * the south side, as OSM draws it; the photos don't show the step clearly.
 * The north side is seen only from the east. The real roofs carry more
 * pinnacles and dormers; sculpture, the courtyard frescoes and the lion on
 * the courtyard gable are drawn as a knob. The forecourt terrace before the
 * gate is ground and left out.
 *
 * Flicker and gap fixes (zfight/floating checks): G0 was given in a
 * 892.14 m table while the levels were read off the 897.25 m one, which
 * put every level 5.1 m low and the gate door, the gatehouse wings' lower
 * windows and the Kemenate's arch under the map's ground; G0 is now 48.2.
 * The Palas and gatehouse-wing cornices stood flush with the walls at
 * their ends (sandstone on limestone/brick) and were open below: now
 * closed boxes 0.3 m proud all round. The Palas roofs ran through the gable
 * slabs (slate under limestone); they now stop at the slabs' inner faces,
 * and the west roof's end over the narrower east block is closed. The
 * stepped gable's copings were flush with the step sides: now 0.15 m
 * proud and 0.1 m above the brick. The gate pavilion no longer sinks into
 * the front beside the brick. Panes on the round towers lie on the
 * lathes' flat faces. Crenellated rings are closed, the tower stages have
 * floors on them and the cones soffits down to the wall, so nothing
 * floats; the corbelled turrets and bartizans close to a point below; the
 * gatehouse centre's west gable end and soffits under the overhanging
 * eaves close the slits. The Kemenate arch moved to the gully in the
 * ground at the wall's foot (x 0.8), its sill 0.7 m up.
 *
 * Night: the castle is floodlit; the stone carries _FLOODLIGHT, windows
 * glow.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archPts, at, box, ebox, fanPlane, hipRoof, lathe, obox, prism, qf, tf, tubePath, writeModel, type P2, type PF, type XY } from './prague-st-vitus-cathedral'
import { D2R, dir, face, gableSlab, knob, spike, xy } from './cologne-cathedral'

// ---------------------------------------------------------------------------
// Levels, in metres above the lowest ground under the footprint (G0). The
// map's terrain (Mapterhorn) is read in "table" metres above 892.14 m.

const G0 = 48.2
const T = (t: number) => t - G0
const B = T(67) // the Palas' foot on the gorge side
const UC = T(71.6) // upper courtyard
const LC = T(64.4) // lower courtyard, gatehouse
const NG = T(59) // the ground north of the Ritterhaus

// Palas
const PW = { x0: -67.2, x1: -43.6, y0: -9.9, y1: 15.1 } // west block
const PE = { x0: -43.6, x1: -9.6, y0: -5.6, y1: 11.9 } // east block
const P_EAVE = B + 31, P_RIDGE = B + 44
const NT: XY = [-46.7, 16.05], NT_R = 4.0 // north stair tower
const ST: XY = [-41.5, -6.6], ST_R = 2.9 // south tower

// ---------------------------------------------------------------------------

/** A crenellated parapet round a circle (merlons in detail; a plain ring in low). */
function crenRing(p: Part, c: XY, r: number, z: number, h: number, n: number, D: boolean) {
  // a closed ring: outer wall, top, inner wall and underside, so nothing reads through it
  if (!D) { lathe(p, c[0], c[1], [[r - 0.45, z], [r, z], [r, z + h], [r - 0.45, z + h], [r - 0.45, z]], n); return }
  lathe(p, c[0], c[1], [[r - 0.45, z], [r, z], [r, z + h * 0.45], [r - 0.45, z + h * 0.45], [r - 0.45, z]], n)
  for (let i = 0; i < n; i += 2) {
    const t = (360 * (i + 0.5)) / n, d = dir(t)
    obox(p, [c[0] + d[0] * (r - 0.22), c[1] + d[1] * (r - 0.22)], [-d[1], d[0]], Math.PI * r / n * 0.95, 0.22, z + h * 0.45, z + h, true)
  }
}
/** Crenellations along a straight wall top, outward normal n. */
function crenLine(p: Part, a: XY, b: XY, n: XY, z: number, h: number, D: boolean) {
  const off = (q: XY, s: number): XY => [q[0] + n[0] * s, q[1] + n[1] * s]
  if (!D) { ebox(p, off(a, -0.2), off(b, -0.2), 0.45, z, z + h); return }
  ebox(p, off(a, -0.2), off(b, -0.2), 0.45, z, z + h * 0.45)
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(L / 1.6))
  for (let i = 0; i < m; i++) {
    const s0 = (i + 0.25) / m, s1 = (i + 0.75) / m
    ebox(p, off([a[0] + (b[0] - a[0]) * s0, a[1] + (b[1] - a[1]) * s0], -0.2), off([a[0] + (b[0] - a[0]) * s1, a[1] + (b[1] - a[1]) * s1], -0.2), 0.45, z + h * 0.45, z + h)
  }
}

/** A round-headed window panel (semicircular head), with colonnettes in detail. */
function rwin(win: Part, fr: Part, F: PF, a0: number, a1: number, z0: number, z1: number, D: boolean, lights = 1) {
  const w = a1 - a0, zs = z1 - w / 2
  fanPlane(win, F, [[a0, z0], ...archPts(a0, a1, zs, 0.5, D ? 4 : 2), [a1, z0]], 0.05)
  if (!D || lights < 2) return
  for (let i = 1; i < lights; i++) tubePath(fr, F, [[a0 + (w * i) / lights, z0], [a0 + (w * i) / lights, zs + 0.2]], 0.09, 0, 0.2, false, false, false)
}

/** A cone roof on a round tower: a soffit from the wall (rin) out to the eave, so it sits on the tower. */
function coneRoof(p: Part, c: XY, r: number, z0: number, apex: number, n: number, eave = 0.35, rin = r) {
  lathe(p, c[0], c[1], [[rin, z0 - 0.3], [r + eave, z0 - 0.3], [r + eave, z0], [0, apex]], n)
}

/** The wall plane of the flat side of an n-sided lathe (rot 0) nearest the bearing deg, so panes lie on it. */
function facet(c: XY, r: number, n: number, deg: number) {
  const k = Math.round((deg / 360) * n - 0.5), d = dir((360 * (k + 0.5)) / n), a = r * Math.cos(Math.PI / n)
  return face([c[0] + d[0] * a, c[1] + d[1] * a], d)
}

function build(detail: boolean) {
  const D = detail
  const lime = new Part(), sand = new Part(), brick = new Part(), roof = new Part(), win = new Part(), door = new Part()
  const parts = [lime, sand, brick, roof, win, door]
  let last = 0
  const mark = (label: string) => {
    const t = parts.reduce((s, q) => s + q.triangles, 0)
    if (process.env.DEBUG) console.log(label.padEnd(14), t - last)
    last = t
  }
  const N = D ? 16 : 10 // sides round a tower

  /** A gabled roof with its ridge along x over a rect, eaves ze, ridge zr; gable triangles optional. */
  function roofX(x0: number, x1: number, y0: number, y1: number, ze: number, zr: number, ends = true, mat = roof, wall?: [number, number]) {
    const ym = (y0 + y1) / 2
    // soffits under the eaves' overhang past the walls (wy0..wy1), so the eaves don't read through from below
    if (wall) for (const [a, b] of [[y0, wall[0]], [wall[1], y1]]) qf(mat, [x0, a, ze], [x1, a, ze], [x1, b, ze], [x0, b, ze], [0, 0, -1])
    qf(mat, [x0, y0, ze], [x1, y0, ze], [x1, ym, zr], [x0, ym, zr], [0, -(zr - ze), ym - y0])
    qf(mat, [x0, y1, ze], [x1, y1, ze], [x1, ym, zr], [x0, ym, zr], [0, zr - ze, y1 - ym])
    if (ends) {
      tf(lime, [x0, y0, ze], [x0, y1, ze], [x0, ym, zr], [-1, 0, 0])
      tf(lime, [x1, y0, ze], [x1, y1, ze], [x1, ym, zr], [1, 0, 0])
    }
  }
  /** A row of window bays on a wall plane: panels grouped over storeys. */
  function bays(F: PF, a0: number, a1: number, n: number, rows: [number, number][], ww: number, lights = 2) {
    const step = (a1 - a0) / n
    for (let i = 0; i < n; i++) {
      const ac = a0 + step * (i + 0.5)
      for (const [z0, z1] of rows) rwin(win, lime, F, ac - ww / 2, ac + ww / 2, z0, z1, D, lights)
    }
  }
  /** A dormer on a roof slope: front wall (brick-orange frame), window, little gable roof. */
  function dormer(c: XY, n: XY, z: number, w = 1.6, h = 2.0) {
    const u: XY = [-n[1], n[0]]
    obox(brick, c, u, w / 2, 0.9, z, z + h, false)
    const F = face([c[0] + n[0] * 0.9, c[1] + n[1] * 0.9], n)
    fanPlane(win, F, [[-w * 0.3, z + 0.2], [w * 0.3, z + 0.2], [w * 0.3, z + h - 0.2], [-w * 0.3, z + h - 0.2]], 0.06)
    const a: XY = [c[0] - u[0] * (w / 2 + 0.15), c[1] - u[1] * (w / 2 + 0.15)], b: XY = [c[0] + u[0] * (w / 2 + 0.15), c[1] + u[1] * (w / 2 + 0.15)]
    const f0 = (q: XY, s: number): V3 => [q[0] + n[0] * s, q[1] + n[1] * s, z + h]
    const ap = (s: number): V3 => [c[0] + n[0] * s, c[1] + n[1] * s, z + h + w * 0.6]
    qf(roof, f0(a, 1.05), f0(a, -1.0), ap(-1.0), ap(1.05), [-u[0], -u[1], 0.8])
    qf(roof, f0(b, 1.05), f0(b, -1.0), ap(-1.0), ap(1.05), [u[0], u[1], 0.8])
    tf(brick, f0(a, 0.9), f0(b, 0.9), ap(0.9), [n[0], n[1], 0])
  }

  // =========================================================================
  // Palas
  {
    const { x0: wx0, x1: wx1, y0: wy0, y1: wy1 } = PW, { x0: ex0, x1: ex1, y0: ey0, y1: ey1 } = PE
    box(lime, wx0, wx1, wy0, wy1, 0, P_EAVE, false)
    box(lime, ex0, ex1, ey0, ey1, 0, P_EAVE, false)
    // cornice
    // cornices: closed boxes standing 0.3 clear of every wall face they pass
    box(sand, wx0 - 0.3, wx1 + 0.3, wy0 - 0.3, wy1 + 0.3, P_EAVE - 0.6, P_EAVE, true, true)
    box(sand, ex0 - 0.3, ex1 + 0.3, ey0 - 0.3, ey1 + 0.3, P_EAVE - 0.6, P_EAVE, true, true)
    // roofs run between the gable slabs (not through them); the wider west roof is closed
    // where it ends over the narrower east block
    roofX(wx0 + 0.4, wx1, wy0 - 0.3, wy1 + 0.3, P_EAVE, P_RIDGE, false)
    tf(lime, [wx1, wy0 - 0.3, P_EAVE], [wx1, wy1 + 0.3, P_EAVE], [wx1, (wy0 + wy1) / 2, P_RIDGE], [1, 0, 0])
    roofX(wx1 - 0.5, ex1 - 0.4, ey0 - 0.3, ey1 + 0.3, P_EAVE, P_RIDGE, false)
    // the west gable (towards the gorge): stepped corners with turrets, a knight on top
    {
      const ym = (wy0 + wy1) / 2
      const F = face([wx0, ym], [-1, 0])
      gableSlab(lime, F, -(wy1 - wy0) / 2 - 0.3, (wy1 - wy0) / 2 + 0.3, P_EAVE, P_RIDGE + 1.0, -0.4, 0.4, true)
      for (const s of [-1, 1]) {
        const c: XY = [wx0 + 0.6, ym + s * ((wy1 - wy0) / 2 - 0.4)]
        lathe(lime, c[0], c[1], [[0, P_EAVE - 5.2], [1.0, P_EAVE - 4], [1.0, P_EAVE + 3]], D ? 10 : 6)
        coneRoof(roof, c, 1.0, P_EAVE + 3, P_EAVE + 8.5, D ? 10 : 6, 0.15)
      }
      knob(sand, [wx0 + 0.2, ym], P_RIDGE + 1.0, 0.6, 3.2)
      // the throne hall's balcony: a two-storey oriel on the gable front
      box(lime, wx0 - 2.6, wx0, ym - 5, ym + 5, B + 13, B + 23, true, true)
      box(sand, wx0 - 3.0, wx0, ym - 5.4, ym + 5.4, B + 12.4, B + 13, true, true)
      const Fo = face([wx0 - 2.6, ym], [-1, 0])
      bays(Fo, -4.5, 4.5, 3, [[B + 14, B + 18.5], [B + 19.3, B + 22.3]], 1.8, 2)
      bays(F, -12, 12, 6, [[B + 5, B + 10.5]], 1.6)
      bays(F, -12, -5.5, 2, [[B + 14, B + 21], [B + 24, B + 29]], 1.7)
      bays(F, 5.5, 12, 2, [[B + 14, B + 21], [B + 24, B + 29]], 1.7)
      bays(F, -4, 4, 3, [[B + 25, B + 29.5]], 1.6)
    }
    // the east (courtyard) gable with its flanking turrets and the lion
    {
      const ym = (ey0 + ey1) / 2
      const F = face([ex1, ym], [1, 0])
      gableSlab(lime, F, -(ey1 - ey0) / 2 - 0.3, (ey1 - ey0) / 2 + 0.3, P_EAVE, P_RIDGE + 1.5, -0.4, 0.5, true)
      for (const [c, r] of [[[-9.65 + 0.6, 10.9], 1.15], [[-10.6 + 0.6, -5.1], 1.15]] as [XY, number][]) {
        lathe(lime, c[0], c[1], [[0, B + 21.5], [r * 0.4, B + 22], [r, B + 25], [r, B + 34]], D ? 10 : 6)
        coneRoof(roof, c, r, B + 34, B + 40.5, D ? 10 : 6, 0.15)
      }
      knob(sand, [ex1 + 0.3, ym], P_RIDGE + 1.5, 0.7, 3.4)
      bays(F, -7.5, 7.5, 4, [[UC + 1.5, UC + 6.5], [B + 15, B + 21], [B + 23.5, B + 29.5]], 1.6, 2)
      bays({ ...F, o: [F.o[0] + 0.5, F.o[1], 0] }, -3, 3, 2, [[B + 32.5, B + 37]], 1.3, 2)
    }
    // long sides
    const rows: [number, number][] = [[B + 5, B + 10.5], [B + 13, B + 20.5], [B + 23, B + 29]]
    bays(face([(wx0 + wx1) / 2, wy0], [0, -1]), -11, 11, 5, rows, 2.3)
    bays(face([(wx0 + wx1) / 2, wy1], [0, 1]), -11, 6, 4, rows, 2.3)
    bays(face([(ex0 + ex1) / 2 + 2.5, ey0], [0, -1]), -12.5, 14.5, 6, rows, 2.3)
    bays(face([(ex0 + ex1) / 2 + 6, ey1], [0, 1]), -9, 10, 4, [[B + 13, B + 20.5], [B + 23, B + 29]], 2.3)
    // annexes on the north side and the south-east
    box(lime, -43.4, -38.3, 5.7, 15.2, 0, B + 33, true)
    hipRoof(roof, [[-43.4, 5.7], [-38.3, 5.7], [-38.3, 15.2], [-43.4, 15.2]], B + 33, [[-40.85, 9], [-40.85, 12]], B + 36)
    box(lime, -25.2, -20.0, 5.2, 16.7, 0, B + 34, true)
    hipRoof(roof, [[-25.2, 5.2], [-20.0, 5.2], [-20.0, 16.7], [-25.2, 16.7]], B + 34, [[-22.6, 8], [-22.6, 14]], B + 38.5)
    box(lime, -20.5, -11.3, 9.6, 14.2, 0, B + 28, true)
    box(lime, -26.2, -15.2, -9.1, -4.5, 0, UC + 15, true)
    bays(face([-20.7, -9.1], [0, -1]), -4.5, 4.5, 2, [[UC + 3, UC + 8], [UC + 10, UC + 14]], 1.5)
    // dormers (orange frames, as in every photo)
    for (const x of [-63, -57.5, -52, -36, -29.5, -23, -16.5]) {
      const inW = x < wx1
      dormer([x, (inW ? wy0 : ey0) + 3.0], [0, -1], P_EAVE + 1.2, 2.2, 2.8)
      dormer([x, (inW ? wy1 : ey1) - 3.0], [0, 1], P_EAVE + 1.2, 2.2, 2.8)
      if (D) {
        dormer([x + 2.7, (inW ? wy0 : ey0) + 7.4], [0, -1], P_EAVE + 7.0, 1.2, 1.5)
        dormer([x + 2.7, (inW ? wy1 : ey1) - 7.4], [0, 1], P_EAVE + 7.0, 1.2, 1.5)
      }
    }
    // small pinnacles on the roof edges
    for (const [x, y] of [[wx0 + 0.6, wy0], [wx0 + 0.6, wy1], [ex1 - 0.6, ey0], [ex1 - 0.6, ey1], [wx1, wy0], [-27, ey0], [-27, ey1]] as XY[]) spike(roof, [x, y], 0.35, P_EAVE, P_EAVE + 2.5, P_EAVE + 6.5)
  }
  mark('palas')

  // North stair tower: the tallest, with its gallery, upper stage, cone and stair turret.
  {
    const [cx, cy] = NT
    lathe(lime, cx, cy, [[NT_R, 0], [NT_R, B + 43.5]], N)
    // corbelled gallery
    lathe(sand, cx, cy, [[NT_R, B + 43.5], [NT_R + 0.8, B + 45], [NT_R + 0.8, B + 45.4]], N)
    crenRing(lime, NT, NT_R + 0.8, B + 45.4, 1.3, N, D)
    // upper stage, a little slimmer, with arcaded windows
    lathe(lime, cx, cy, [[NT_R + 0.35, B + 45.4], [NT_R - 0.6, B + 45.4], [NT_R - 0.6, B + 53]], N)
    lathe(sand, cx, cy, [[NT_R - 0.6, B + 52.4], [NT_R - 0.2, B + 53], [NT_R - 0.2, B + 53.3]], N)
    coneRoof(roof, NT, NT_R - 0.2, B + 53.3, B + 65, N)
    knob(roof, NT, B + 64.6, 0.3, 1.6)
    for (let i = 0; i < 6; i++) {
      const t = 30 + 60 * i
      rwin(win, lime, facet(NT, NT_R - 0.6, N, t), -0.6, 0.6, B + 47.5, B + 51.5, D)
      const F1 = facet(NT, NT_R, N, t)
      for (const [z0, z1] of [[B + 14, B + 18], [B + 24, B + 28], [B + 34, B + 38]]) if (i % 2 === 0 || D) rwin(win, lime, F1, -0.55, 0.55, z0, z1, D)
    }
    // the little stair turret beside the cone
    const tc: XY = [-49.75 - 0.6, 14.95 - 0.4]
    lathe(lime, tc[0], tc[1], [[0, B + 49.8], [0.25, B + 50], [0.95, B + 52], [0.95, B + 59]], D ? 10 : 6)
    coneRoof(roof, tc, 0.95, B + 59, B + 63, D ? 10 : 6, 0.15)
  }
  // South tower on the long facade.
  {
    const [cx, cy] = ST
    lathe(lime, cx, cy, [[ST_R, 0], [ST_R, B + 40]], N)
    lathe(sand, cx, cy, [[ST_R, B + 40], [ST_R + 0.4, B + 41.2], [ST_R + 0.4, B + 42]], N)
    coneRoof(roof, ST, ST_R + 0.4, B + 42, B + 52, N)
    knob(roof, ST, B + 51.6, 0.25, 1.4)
    for (let i = 0; i < 5; i++) {
      const F = facet(ST, ST_R, N, -150 + 30 * i)
      for (const [z0, z1] of [[B + 14, B + 18], [B + 24, B + 28], [B + 34, B + 38]]) if (i % 2 === 0 || D) rwin(win, lime, F, -0.5, 0.5, z0, z1, D)
    }
  }
  mark('palas towers')

  // =========================================================================
  // Upper courtyard: its terrace, the Kemenate on the south, the Ritterhaus and gallery on the north.
  // the courtyard terrace (OSM way/221599101), its east end raised a little where the Bergfried was to stand
  prism(lime, [[22, 7.2], [8.3, 8.1], [-9.6, 9.5], [-9.8, 6.0], [-10.6, -4.5], [-10.6, -5.6], [-3.3, -6.0], [-3.6, -10.0], [13.2, -11.2], [12.9, -15.9], [14.6, -16.1], [14.3, -19.7], [22, -20.55]], 0, UC, true)
  prism(lime, [[22, -20.55], [22.4, -20.6], [23.1, -21.8], [32.6, -22.6], [33.2, -14.0], [37.9, -14.3], [38.2, -10.4], [42.0, -7.3], [42.3, -2.3], [39.0, 1.7], [39.3, 4.7], [35.0, 5.0], [35.1, 6.2], [22, 7.2]], 0, T(75.3), true)
  {
    // Kemenate
    box(lime, -9.2, 14.6, -22.7, -9.0, 0, UC + 13, false)
    roofX(-9.2, 14.6, -22.9, -8.8, UC + 13, UC + 18, true, roof, [-22.7, -9.0])
    bays(face([2.7, -22.7], [0, -1]), -10, 10, 5, [[UC - 9, UC - 3], [UC + 1.5, UC + 6], [UC + 8, UC + 12]], 1.5)
    bays(face([2.7, -9.0], [0, 1]), -10, 10, 5, [[UC + 1.5, UC + 6], [UC + 8, UC + 12]], 1.5)
    // the substructure arch on the gorge side
    // (in the gully the map's ground dips to at the wall's foot, so its sill is not under the terrain)
    fanPlane(door, face([0.8, -22.7], [0, -1]), [[-2.0, 0.7], [2.0, 0.7], ...archPts(-2.0, 2.0, 4.6, 0.5, D ? 4 : 2).reverse()], 0.05)
    // corner turret
    box(lime, -12.1, -6.4, -19.6, -14.1, 0, UC + 17, false)
    hipRoof(roof, [[-12.4, -19.9], [-6.1, -19.9], [-6.1, -13.8], [-12.4, -13.8]], UC + 17, [[-9.25, -16.85]], UC + 22.5)
    box(lime, -15.8, -8.8, -14.3, -9.1, 0, UC + 10, true)
    for (const x of [-4, 5, 11]) dormer([x, -22.7 + 2.2], [0, -1], UC + 13.3, 1.4, 1.6)
  }
  {
    // gallery along the north side of the courtyard and the Ritterhaus
    box(lime, -11.5, 35.4, 6.2, 13.5, 0, UC + 4, false)
    roofX(-11.5, 35.4, 6.0, 13.7, UC + 4, UC + 6.5, true, roof, [6.2, 13.5])
    bays(face([12, 6.2], [0, -1]), -22, 22, 12, [[UC + 0.6, UC + 3.4]], 1.6, 3)
    box(lime, -6.4, 20.4, 11.5, 21.5, 0, NG + 25, false)
    roofX(-6.6, 20.6, 11.3, 21.7, NG + 25, NG + 30.5, true, roof, [11.5, 21.5])
    bays(face([7, 21.5], [0, 1]), -12, 12, 7, [[NG + 4, NG + 9], [NG + 11, NG + 16.5], [NG + 18.5, NG + 23.5]], 1.4)
    bays(face([7, 11.5], [0, -1]), -12, 12, 7, [[UC + 6, UC + 9.5]], 1.4)
    const tc: XY = [15.3, 17.6]
    lathe(lime, tc[0], tc[1], [[2.1, 0], [2.1, NG + 32]], N)
    coneRoof(roof, tc, 2.1, NG + 32, NG + 37, N)
  }
  mark('courtyard')

  // Square tower (Viereckturm): square body, arcaded machicolation crown, round top stage, low cone.
  {
    const c: XY = [39.85, 9.35], h = 4.85, base = LC
    box(lime, c[0] - h, c[0] + h, c[1] - h, c[1] + h, 0, base + 28, false)
    // corbelled crown, wider, with tall pointed arches
    box(lime, c[0] - h - 0.75, c[0] + h + 0.75, c[1] - h - 0.75, c[1] + h + 0.75, base + 28, base + 33, true, true)
    for (const n of [[1, 0], [-1, 0], [0, 1], [0, -1]] as XY[]) {
      const F = face([c[0] + n[0] * (h + 0.75), c[1] + n[1] * (h + 0.75)], n)
      for (const a of [-3.6, -1.2, 1.2, 3.6]) fanPlane(win, F, [[a - 0.75, base + 29.2], [a + 0.75, base + 29.2], ...archPts(a - 0.75, a + 0.75, base + 31.3, 0.8, 2).reverse()].reverse() as P2[], 0.05)
      if (D) for (const a of [-3.6, -1.2, 1.2, 3.6]) tubePath(sand, F, [[a - 0.6, base + 28.1], [a, base + 27.4], [a + 0.6, base + 28.1]], 0.2, 0, 0.5, false)
      const F0 = face([c[0] + n[0] * h, c[1] + n[1] * h], n)
      for (const [z0, z1] of [[base + 10, base + 14], [base + 19, base + 23]]) rwin(win, lime, F0, -0.6, 0.6, z0, z1, D)
    }
    // round top stage
    lathe(lime, c[0], c[1], [[3.4, base + 33], [3.4, base + 38]], N)
    crenRing(lime, c, 3.55, base + 37.2, 1.2, N, D)
    for (let i = 0; i < 4; i++) rwin(win, lime, facet(c, 3.4, N, 45 + 90 * i), -0.5, 0.5, base + 34, base + 36.6, D)
    coneRoof(roof, c, 3.9, base + 38.4, base + 45, N, 0.4, 3.55)
    knob(roof, c, base + 44.6, 0.25, 1.4)
  }
  mark('square tower')

  // =========================================================================
  // Lower courtyard: the north wing, and the gatehouse (Torbau).
  {
    box(lime, 44.3, 62.4, 7.9, 12.4, 0, LC + 11, false)
    roofX(44.3, 62.4, 7.7, 12.6, LC + 11, LC + 14, true, roof, [7.9, 12.4])
    bays(face([53, 7.9], [0, -1]), -8, 8, 5, [[LC + 2, LC + 5.5], [LC + 7, LC + 10]], 1.3)

    const xf = 68.0 // front (east) face of the wings
    const yc = -7.1 // the gate axis
    // wings: red brick outside, crenellated parapets, low hipped roofs
    for (const [y0, y1] of [[-24.6, -10.6], [-3.6, 11.2]]) {
      box(brick, 60.5, xf, y0, y1, 0, LC + 12, false)
      box(sand, 60.2, xf + 0.3, y0 - 0.3, y1 + 0.3, LC + 11.4, LC + 12, true, true)
      crenLine(sand, [xf + 0.3, y0], [xf + 0.3, y1], [1, 0], LC + 12, 1.1, D)
      crenLine(sand, [60.3, y0], [60.3, y1], [-1, 0], LC + 12, 1.1, D)
      hipRoof(roof, [[60.8, y0 + 0.3], [xf - 0.3, y0 + 0.3], [xf - 0.3, y1 - 0.3], [60.8, y1 - 0.3]], LC + 12, [[(60.8 + xf) / 2, y0 + 3], [(60.8 + xf) / 2, y1 - 3]], LC + 14)
      // windows: round-headed, two rows, in tan frames
      const F = face([xf, (y0 + y1) / 2], [1, 0])
      const n = Math.round((y1 - y0) / 3.6)
      bays(F, -(y1 - y0) / 2 + 0.8, (y1 - y0) / 2 - 0.8, n, [[LC + 2.6, LC + 5.4], [LC + 7.2, LC + 10.0]], 1.1)
      const Fb = face([60.5, (y0 + y1) / 2], [-1, 0])
      bays(Fb, -(y1 - y0) / 2 + 0.8, (y1 - y0) / 2 - 0.8, n, [[LC + 2.6, LC + 5.4], [LC + 7.2, LC + 10.0]], 1.1)
    }
    // the central block behind the gate, and its stepped gable to the front
    box(brick, 60.0, xf, -10.7, -3.5, 0, LC + 17.5, false)
    roofX(60.0, xf, -10.9, -3.3, LC + 17.5, LC + 19.5, false, roof, [-10.7, -3.5])
    tf(brick, [60.0, -10.9, LC + 17.5], [60.0, -3.3, LC + 17.5], [60.0, -7.1, LC + 19.5], [-1, 0, 0]) // its west gable end, open before
    {
      const F = face([xf, yc], [1, 0])
      const steps = 6, hw = 5.0, z0 = LC + 12.5, z1 = LC + 24
      for (let i = 0; i < steps; i++) {
        const w = hw * (1 - i / steps), za = z0 + ((z1 - z0) * i) / steps, zb = z0 + ((z1 - z0) * (i + 1)) / steps
        box(i === 0 ? brick : brick, xf - 0.8, xf, yc - w, yc + w, za, zb, true)
        // tan coping on each step
        for (const s of [-1, 1]) { const ya = yc + s * (w + 0.15), yb = yc + s * (w - 0.7); box(sand, xf - 1.0, xf + 0.15, Math.min(ya, yb), Math.max(ya, yb), zb - 0.35, zb + 0.2, true, true) }
      }
      if (D) for (let i = 1; i < 5; i++) {
        const a = -3 + 1.2 * (i - 1) + 0.6
        fanPlane(sand, F, [[a - 0.4, z0], [a + 0.4, z0], [a + 0.4, z0 + 2.6 + (i === 2 || i === 3 ? 2.2 : 0.8)], [a - 0.4, z0 + 2.6 + (i === 2 || i === 3 ? 2.2 : 0.8)]], 0.06)
      }
    }
    // gate pavilion: tan stone, projecting, crenellated, with two corbelled bartizans
    {
      const px0 = xf, px1 = 69.6, py0 = yc - 3.6, py1 = yc + 3.6
      box(sand, px0, px1, py0, py1, 0, LC + 13.5, true) // set against the front, not sunk 0.2 into it beside the brick
      crenLine(sand, [px1, py0], [px1, py1], [1, 0], LC + 13.5, 1.2, D)
      const F = face([px1, yc], [1, 0])
      fanPlane(door, F, [[-1.7, LC], [1.7, LC], ...archPts(-1.7, 1.7, LC + 3.6, 0.5, D ? 6 : 3).reverse()], 0.05)
      if (D) tubePath(sand, F, [[-2.1, LC], ...archPts(-2.1, 2.1, LC + 3.6, 0.5, 6), [2.1, LC]], 0.25, 0, 0.4)
      rwin(win, sand, F, -0.4, 0.4, LC + 8, LC + 9.8, D)
      for (const s of [-1, 1]) {
        const c: XY = [px1 + 0.2, yc + s * 3.6]
        lathe(sand, c[0], c[1], [[0, LC + 8.9], [0.2, LC + 9.0], [1.3, LC + 11.2], [1.3, LC + 13.2]], D ? 10 : 6)
        crenRing(sand, c, 1.3, LC + 13.2, 1.0, D ? 10 : 6, D)
      }
    }
    // the corner towers: tall, round, pale, crenellated, with dark cones
    for (const [c, top] of [[[68.6, 10.6], LC + 19.5], [[66.6, -25.1], LC + 20.5]] as [XY, number][]) {
      const r = 2.5
      lathe(sand, c[0], c[1], [[r, 0], [r, top - 2.2], [r + 0.4, top - 1.4]], N)
      crenRing(sand, c, r + 0.4, top - 1.4, 1.4, N, D)
      lathe(lime, c[0], c[1], [[r - 0.05, top - 1.4], [r - 0.4, top - 1.4], [r - 0.4, top + 0.6]], N)
      coneRoof(roof, c, r - 0.2, top + 0.6, top + 4.2, N, 0.2, r - 0.4)
      for (let i = 0; i < 3; i++) {
        const F = facet(c, r, N, -60 + 60 * i)
        for (const [z0, z1] of [[LC + 4, LC + 6], [LC + 10, LC + 12]]) rwin(win, sand, F, -0.4, 0.4, z0, z1, D)
      }
    }
  }
  mark('gatehouse')

  const lit = (base: number) => (_p: V3, n: V3) => (n[2] > 0.7 ? 0.3 : base)
  return [
    { part: lime, material: { ...finish('neuschwanstein-limestone', 0xe6e2d8), floodlight: lit(0.9) } },
    { part: sand, material: { ...finish('neuschwanstein-sandstone', 0xd6c7a2), floodlight: lit(0.9) } },
    { part: brick, material: { ...finish('neuschwanstein-brick', 0xbb6a55), floodlight: lit(0.8) } },
    { part: roof, material: finish('neuschwanstein-slate', 0x5e6770) },
    { part: win, material: PALETTE.window },
    { part: door, material: finish('neuschwanstein-oak', 0x7a5a3e) },
  ]
}

if (import.meta.main) {
  const extras = { name: 'Neuschwanstein Castle', source: 'generators/schwangau-neuschwanstein.ts' }
  const nl = !!process.env.NOLIMIT
  await writeModel('schwangau-neuschwanstein.glb', 'Neuschwanstein Castle', build(false), nl ? 1e9 : 5000, nl ? 1e9 : 255_000, extras)
  await writeModel('schwangau-neuschwanstein.detail.glb', 'Neuschwanstein Castle', build(true), nl ? 1e9 : 40_000, nl ? 1e9 : 1536 * 1024, extras)
}
