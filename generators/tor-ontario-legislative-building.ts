/**
 * Ontario Legislative Building, Queen's Park, Toronto (Richard A. Waite,
 * 1886-93; west wing rebuilt by E. J. Lennox after the 1909 fire) —
 * procedural geometry, CC0-1.0.
 * bun generators/tor-ontario-legislative-building.ts
 *
 * Uses the masonry kit in tor-old-city-hall.ts (merge that generator first).
 *
 * Writes two levels of detail in one frame:
 *  - models/tor-ontario-legislative-building.glb, the low model (6,500);
 *  - models/tor-ontario-legislative-building.detail.glb, drawn from zoom
 *    16: the same massing with a window per real opening, round heads on
 *    the arched storeys, string courses, dormers and the front's oculi.
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * centroid of OSM way/15089986 (43.6625689, -79.3916630), turned to
 * bearing 343.5 so the front faces down University Avenue along -y.
 *
 * Identity, in order: the symmetrical front — a central block under a tall
 * steep hipped slate roof, between four towers whose drums carry green
 * copper domes, with a three-arched porte-cochère and big round-arched
 * windows over it; long lower wings to either side ending in gabled
 * pavilions under steep hipped roofs; the wings running north to rear
 * pavilions, and the flat-roofed north block behind; rough pink-brown
 * Credit Valley sandstone throughout, darker bands, grey slate.
 *
 * Evidence
 *  - plan: OSM way/15089986 (outline, tagged "Heights are estimated") and
 *    its 82 building:parts (way/960958805-889, way/991538589-606 are the
 *    Whitney Block's and are not used). Every block below is a part's
 *    extent in this frame.
 *  - heights: OSM's estimates, checked against DXR's frontal photo scaled
 *    by the towers' 45 m: dome tops 45 m (OSM), tower walls ~33 m, drum
 *    and dome over them (photo); central roof ridge 56 m (OSM's 60 m reads
 *    high against the photo, corrected for the roof standing ~25 m behind
 *    the front); central eave 34 m; wings' eaves 22 m (OSM and photo);
 *    front pavilions eave 26, top 41 (photo; OSM 43); porte-cochère 11 m
 *    (OSM). North block 20 m flat (OSM).
 *  - terrain (Mapterhorn): the drive in front stands ~2.5 m over the
 *    lowest ground under the footprint (at the north end), so the front
 *    steps run from 2 to 3 m and the porch arches spring from there;
 *    elevation 0.
 *  - details from photos: the porte-cochère's three round arches, the three
 *    great arched windows and row of oculi over it, the rose window in the
 *    west front tower, the central roof's gabled dormer, the pavilions' big
 *    front gables (DXR, Sokolov, Payne); the north and east sides (Bahga).
 *  - colours: sandstone pink-brown (#81716b..#736b65 in DXR's backlit view,
 *    warm pink-orange in Sokolov's sunlit one), pulled to the palette's
 *    lightness; slate #7a7e80; copper domes grey-green (#575e61), drawn as
 *    verdigris.
 *
 * Night: the stone is floodlit and the windows glow.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Ontario Legislative Building, Toronto, South view 20170417 1.jpg, DXR,
 *    CC BY-SA 4.0
 *  - Ontario Legislative Building, Toronto.jpg and Ontario Legislative
 *    Building.jpg, Maksim Sokolov, CC BY-SA 4.0 (south, south-south-west)
 *  - Ontario Legislative Building, May 22 2026.jpg, Dillan Payne,
 *    CC BY-SA 4.0 (south)
 *  - Massive Legislative Assembly of Ontario (9162203664).jpg, Richie
 *    Diesterheft, CC BY 2.0 (south)
 *  - Legislative Assembly of Ontario, Toronto. View from north-east.jpg,
 *    and ... View from north-west.jpg, Sarbjit Bahga, CC BY-SA 4.0
 * No commercial imagery, no 3D tiles, no 3D city model; no lidar in Canada.
 *
 * Doubts: every OSM height is an estimate, and only the front is well
 * photographed; the north block and the rear pavilions are drawn plainly
 * from Bahga's two views. The 1909-12 west wing differs in detail from
 * the east; it is drawn with the same massing as OSM's parts show.
 *
 * Flicker fix: the brownstone plinths of the wings, pavilions and north
 * block were walls 0.03 m off the sandstone; they are now solid courses
 * 0.2 m proud, 1.58 m tall (the drive's ground stands up to 1.66 m, so the
 * top stays clear of it; the windows start at 1.6). The towers' stone cap
 * at 33 m lay on the top of their brownstone course; it now covers only
 * the tower inside it. The pavilion pinnacles' slate caps (1.3 m square)
 * lay in the plane of the big gables' cheeks; they are 1.0 m.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, rectR, inset, box, hip, gable, arch, bays, course, wallDormer, roofDormer, bar, cylinder, circleR, walls, cap, onWall, writeModel, type Row } from './tor-old-city-hall'

const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : p[2] < 36 ? 0.9 : 0.6)
const STONE = { ...finish('qp-sandstone', 0xbb8f7d), floodlight: lit }
const BAND = { ...finish('qp-brownstone', 0x9e6f62), floodlight: lit }
const SLATE = finish('qp-slate', 0x8b8e93)
const COPPER = finish('qp-copper', 0x74a796)
const WIN = PALETTE.window

type Q = { stone: Part; band: Part; slate: Part; copper: Part; win: Part }

// storeys: raised basement, principal floor (round-headed), second floor (round-headed), attic
const ROWS: Row[] = [{ z0: 1.6, z1: 4.8 }, { z0: 6.6, z1: 11.8, round: true }, { z0: 13.6, z1: 18.6, round: true }]
const HIGH: Row[] = [...ROWS, { z0: 20.4, z1: 24.0, round: true }]

function build(D: boolean) {
  const q: Q = { stone: new Part(), band: new Part(), slate: new Part(), copper: new Part(), win: new Part() }
  const rows = (r: Row[]) => (D ? r : r.map(x => ({ ...x, round: false })))
  const W = (a: XY, b: XY, r: Row[], pitch = 3.6, end = 1.4) => bays(q.win, a, b, rows(r), pitch, D ? 1.4 : 1.7, end, D ? 6 : 0)
  const crest = (A: V3, B: V3) => bar(q.copper, [A[0], A[1], A[2] + 0.2], [B[0], B[1], B[2] + 0.2], D ? 0.4 : 0.55, 0.5)

  // ---- the central block: walls to 34, tall hipped roof to 56 ----
  {
    const x0 = -17.3, y0 = -50.3, x1 = 16.4, y1 = -22.8
    box(q.stone, null, x0, y0, x1, y1, 0, 34)
    hip(q.slate, x0, y0, x1, y1, 34, 56, 0.6, 3)
    crest([-2, -36.5, 56], [1.0, -36.5, 56])
    bar(q.copper, [-0.45, -36.5, 56], [-0.45, -36.5, 60], 0.45)
    // the front: three great round-arched windows over the porch, a row of oculi, a gabled dormer
    const a: XY = [-10.2, y0], b: XY = [9.9, y0], { L, P } = onWall(a, b)
    for (let k = 0; k < 3; k++) { const c = L / 2 + (k - 1) * 6.2; arch(q.win, a, b, c - 2.3, c + 2.3, 12.4, 17.6, D ? 10 : 6) }
    for (let k = 0; k < 4; k++) {
      const c = L / 2 + (k - 1.5) * 4.4, R = 1.15, n = D ? 12 : 8
      for (let i = 0; i < n; i++) {
        const t0 = (i / n) * 2 * Math.PI, t1 = ((i + 1) / n) * 2 * Math.PI
        q.win.tri(P(c, 23.8, 0.06), P(c + R * Math.cos(t0), 23.8 + R * Math.sin(t0), 0.06), P(c + R * Math.cos(t1), 23.8 + R * Math.sin(t1), 0.06))
      }
    }
    W(a, b, [{ z0: 27.0, z1: 31.6, round: true }], 3.0, 3.0)
    wallDormer(q.stone, q.slate, q.win, a, b, L / 2, 9.0, 32.5, 44.0, 6.0, { z0: 35.0, z1: 40.0, round: true, w: 3.2 })
    course(q.band, rectR(x0, y0, x1, y1), 33.0, 1.0, 0.35)
    // side and back faces of the block above the wings
    W([x1, y0], [x1, -29.5], [{ z0: 24.0, z1: 30.0, round: true }], 3.4, 1.2)
    W([x0, -29.5], [x0, y0], [{ z0: 24.0, z1: 30.0, round: true }], 3.4, 1.2)
  }
  // the porte-cochère: three round arches, 11 m, with a balcony parapet
  {
    box(q.stone, q.band, -10.2, -54.4, 9.9, -50.3, 0, 10.0)
    walls(q.stone, rectR(-10.2, -54.4, 9.9, -50.3), 10.0, 11.0)
    const a: XY = [-10.2, -54.4], b: XY = [9.9, -54.4]
    for (let k = 0; k < 3; k++) { const c = 10.05 + (k - 1) * 6.0; arch(q.win, a, b, c - 2.0, c + 2.0, 3.0, 6.4, D ? 10 : 6) }
    course(q.band, rectR(-10.2, -54.4, 9.9, -50.3), 7.6, 0.6, 0.25)
    // steps
    // the drive in front stands ~2.5 m over the model's lowest ground (Mapterhorn grid): steps from 2.0 to 3.0
    for (let k = 0; k < (D ? 4 : 2); k++) box(q.band, q.band, -10.2, -57.4 + k * (D ? 0.75 : 1.5), 9.9, -54.4, 0, 2.0 + (k + 1) * (D ? 0.25 : 0.5))
  }
  // the four towers: square to 33, round drum to 37.5, copper dome to 45
  for (const [cx, cy, front] of [[-14.3, -49.4, 1], [13.9, -49.3, 1], [-14.6, -24.0, 0], [13.6, -23.5, 0]] as [number, number, number][]) {
    const h = 4.1
    box(q.stone, null, cx - h, cy - h, cx + h, cy + h, 0, 33)
    course(q.band, rectR(cx - h, cy - h, cx + h, cy + h), 32.0, 1.0, 0.35)
    cap(q.stone, rectR(cx - h, cy - h, cx + h, cy + h), 33.0) // the course's own top covers the ledge
    const seg = D ? 16 : 10
    cylinder(q.stone, cx, cy, 3.8, 33, 37.6, seg)
    course(q.band, circleR(cx, cy, 3.8, seg), 37.0, 0.6, 0.3)
    // dome: a raised hemisphere
    const prof: [number, number][] = [[4.3, 37.6], [4.2, 39.3], [3.7, 41.1], [2.9, 42.6], [1.7, 43.8], [0, 44.6]]
    for (let k = 0; k < seg; k++) {
      const t0 = (k / seg) * 2 * Math.PI, t1 = ((k + 1) / seg) * 2 * Math.PI
      for (let i = 0; i < prof.length - 1; i++) {
        const [r0, z0] = prof[i], [r1, z1] = prof[i + 1]
        const Pt = (r: number, t: number, z: number): V3 => [cx + r * Math.cos(t), cy + r * Math.sin(t), z]
        const nr = (z1 - z0), nz = (r0 - r1), l = Math.hypot(nr, nz)
        const N = (t: number): V3 => [nr / l * Math.cos(t), nr / l * Math.sin(t), nz / l]
        q.copper.tri(Pt(r0, t0, z0), Pt(r0, t1, z0), Pt(r1, t1, z1), undefined, undefined, undefined, [N(t0), N(t1), N(t1)])
        if (r1 > 0) q.copper.tri(Pt(r0, t0, z0), Pt(r1, t1, z1), Pt(r1, t0, z1), undefined, undefined, undefined, [N(t0), N(t1), N(t0)])
      }
    }
    bar(q.copper, [cx, cy, 44.2], [cx, cy, 46.0], 0.35)
    // windows: a slot per storey on the outer faces; the drum's arched lights
    const r = rectR(cx - h, cy - h, cx + h, cy + h)
    for (let i = 0; i < 4; i++) {
      if (front && i === 2) continue
      if (!front && i === 0) continue
      const a = r[i], b = r[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const tr: Row[] = front ? [...HIGH, { z0: 26.0, z1: 30.4, round: true }] : [{ z0: 26.0, z1: 30.4, round: true }]
      for (const row of rows(tr)) arch(q.win, a, b, L / 2 - 0.8, L / 2 + 0.8, row.z0, row.round ? row.z1 - 0.8 : row.z1, D ? 6 : 0)
    }
    // the rose window on the west front tower
    if (front && cx < 0) {
      const { P } = onWall(r[0], r[1]), n = D ? 16 : 10
      for (let i = 0; i < n; i++) {
        const t0 = (i / n) * 2 * Math.PI, t1 = ((i + 1) / n) * 2 * Math.PI
        q.win.tri(P(4.1, 26.0, 0.07), P(4.1 + 2.0 * Math.cos(t0), 26.0 + 2.0 * Math.sin(t0), 0.07), P(4.1 + 2.0 * Math.cos(t1), 26.0 + 2.0 * Math.sin(t1), 0.07))
      }
    }
    for (let k = 0; k < (D ? 8 : 4); k++) {
      const t = ((k + 0.5) / (D ? 8 : 4)) * 2 * Math.PI
      const a: XY = [cx + 3.8 * Math.cos(t - 0.25), cy + 3.8 * Math.sin(t - 0.25)], b: XY = [cx + 3.8 * Math.cos(t + 0.25), cy + 3.8 * Math.sin(t + 0.25)]
      arch(q.win, a, b, 0.1, Math.hypot(b[0] - a[0], b[1] - a[1]) - 0.1, 33.8, 35.6, 0, 0.1)
    }
  }
  // the block behind the centre (x -17.7..16.8, y -22.8..-2.8): eave 22, hipped to 30
  box(q.stone, null, -17.7, -22.8, 16.8, -2.8, 0, 22)
  hip(q.slate, -17.7, -22.8, 16.8, -2.8, 22, 30, 0.5)
  for (const [x0, y0, x1, y1] of [[6.6, -13.8, 16.8, 1.5], [-18.4, -9.4, -7.9, 1.2]]) {
    box(q.stone, null, x0, y0, x1, y1, 0, 28)
    hip(q.slate, x0, y0, x1, y1, 28, 36, 0.4, 0)
  }

  // ---- the wings to east and west: eave 22, hipped slate roofs with dormers ----
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? -47.7 : 16.4, x1 = s < 0 ? -17.3 : 47.1, y0 = -30.0, y1 = -3.0
    box(q.stone, null, x0, y0, x1, y1, 0, 22)
    hip(q.slate, x0, y0, x1, y1, 22, 30, 0.5)
    crest([x0 + 13.5, -16.5, 30], [x1 - 13.5, -16.5, 30])
    W([x0, y0], [x1, y0], HIGH.slice(0, 3), 3.6, 2.0)
    W([x0, y0], [x1, y0], [{ z0: 19.4, z1: 21.0 }], 3.6, 2.0)
    for (const x of D ? [x0 + 6, x0 + 12, x1 - 12, x1 - 6, (x0 + x1) / 2] : [x0 + 7.5, (x0 + x1) / 2, x1 - 7.5]) roofDormer(q.stone, q.slate, q.win, x, y0 + 1.8, 0, -1, D ? 2.4 : 2.8, 23.8, 2.6, 3.2, D)
    course(q.band, rectR(x0, y0, x1, y1), 20.6, D ? 0.7 : 0.9, 0.25)
    course(q.band, rectR(x0, y0, x1, y1), 0, 1.58, 0.2)
    if (D) course(q.band, rectR(x0, y0, x1, y1), 6.0, 0.5, 0.2)
  }
  // link between the east wing and its pavilion (OSM way/960958814) and its twin on the west
  box(q.stone, q.slate, 37.0, -36.0, 47.6, -0.1, 0, 20)
  box(q.stone, q.slate, -47.7, -36.0, -43.9, -3.4, 0, 20)

  // ---- front pavilions: eave 26, steep hipped roofs to 41, big gables to the front ----
  for (const [x0, y0, x1, y1] of [[-61.0, -42.9, -43.9, -19.3], [47.1, -42.6, 63.1, -19.4]]) {
    box(q.stone, null, x0, y0, x1, y1, 0, 26)
    hip(q.slate, x0, y0, x1, y1, 26, 41, 0.6, 3)
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
    crest([cx, cy - 1.5, 41], [cx, cy + 1.5, 41])
    const r = rectR(x0, y0, x1, y1), west = x0 < 0
    W(r[0], r[1], rows(HIGH), 3.4, 1.6)
    W(west ? r[3] : r[1], west ? r[0] : r[2], rows(HIGH), 3.6, 1.6)
    wallDormer(q.stone, q.slate, q.win, r[0], r[1], (x1 - x0) / 2, 14.0, 23.0, 40.0, 7.5, { z0: 27.6, z1: 33.6, round: true, w: 4.2 })
    // corner pinnacle-turrets on the gable's shoulders
    for (const x of [x0 + 0.9, x1 - 0.9]) {
      cylinder(q.stone, x, y0 + 0.9, 0.9, 20, 30, D ? 10 : 6)
      bar(q.slate, [x, y0 + 0.9, 30], [x, y0 + 0.9, 32.5], 1.0)
    }
    course(q.band, r, 0, 1.58, 0.2)
    course(q.band, r, 24.8, D ? 0.8 : 1.0, 0.3)
    if (D) course(q.band, r, 6.0, 0.5, 0.2)
  }

  // ---- side ranges running north, and the rear pavilions ----
  for (const [x0, y0, x1, y1, rc] of [[43.0, -19.4, 63.0, 13.3, 52.6], [-62.8, -19.3, -44.4, 12.4, -53.2]]) {
    box(q.stone, null, x0, y0, x1, y1, 0, 22)
    gable(q.slate, null, x0, y0, x1, y1, 22, 31, 'y', 0.5, 0, [false, false], rc)
    crest([rc, y0, 31], [rc, y1, 31])
    const outer: [XY, XY] = x0 > 0 ? [[x1, y0], [x1, y1]] : [[x0, y1], [x0, y0]]
    W(outer[0], outer[1], HIGH.slice(0, 3), 3.6, 1.6)
    const inner: [XY, XY] = x0 > 0 ? [[x0, y1], [x0, y0]] : [[x1, y0], [x1, y1]]
    if (D) W(inner[0], inner[1], HIGH.slice(0, 3), 3.6, 1.6)
  }
  // the outer ends' additions (OSM way/960958807-808) and their porches
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? -65.4 : 62.7, x1 = s < 0 ? -62.4 : 65.9
    box(q.stone, q.slate, x0, -20.9, x1, -2.2, 0, 22)
    const px0 = s < 0 ? -74.3 : 65.7, px1 = s < 0 ? -65.2 : 75.2
    box(q.stone, q.band, px0, -20.9, px1, -8.2, 0, 9)
    const face: [XY, XY] = s < 0 ? [[px0, -8.2], [px0, -20.9]] : [[px1, -20.9], [px1, -8.2]]
    arch(q.win, face[0], face[1], 6.35 - 2.2, 6.35 + 2.2, 0.6, 4.8, D ? 10 : 6)
  }
  for (const [x0, y0, x1, y1] of [[40.1, 13.3, 64.7, 35.8], [-66.0, 12.4, -41.5, 31.8]]) {
    box(q.stone, null, x0, y0, x1, y1, 0, 22)
    hip(q.slate, x0, y0, x1, y1, 22, 35, 0.5, 4)
    const r = rectR(x0, y0, x1, y1)
    for (let i = 0; i < 4; i++) W(r[i], r[(i + 1) % 4], HIGH.slice(0, 3), 3.6, 1.8)
    course(q.band, r, 20.6, 0.8, 0.25)
    // tall chimneys (Bahga's north-east view)
    for (const [cx, cy] of [[x0 + 3, y1 - 6], [x1 - 3, y1 - 6]]) box(q.stone, q.band, cx - 1.1, cy - 1.1, cx + 1.1, cy + 1.1, 20, 39)
  }
  // a round stair tower on the west range (OSM way/960958844) and small parts
  cylinder(q.stone, -39.6, 22.5, 3.0, 0, 29, D ? 14 : 10)
  cap(q.slate, circleR(-39.6, 22.5, 3.0, D ? 14 : 10), 29)
  box(q.stone, q.slate, -66.0, 31.7, -41.9, 34.7, 0, 15)
  box(q.stone, q.slate, 36.1, 19.2, 44.0, 27.9, 0, 23)

  // ---- the north block: flat-roofed, 20 m, and its link and bays ----
  box(q.stone, null, -22.0, 23.0, 17.6, 68.7, 0, 19.2)
  walls(q.stone, rectR(-22.0, 23.0, 17.6, 68.7), 19.2, 20.0)
  cap(q.slate, rectR(-21.4, 23.6, 17.0, 68.1), 19.4)
  walls(q.stone, rectR(-21.4, 23.6, 17.0, 68.1).reverse() as XY[], 19.4, 20.0)
  for (let k = 0; k < 4; k++) {
    const o = rectR(-22.0, 23.0, 17.6, 68.7), i = rectR(-21.4, 23.6, 17.0, 68.1), j = (k + 1) % 4
    q.stone.quad([o[k][0], o[k][1], 20], [o[j][0], o[j][1], 20], [i[j][0], i[j][1], 20], [i[k][0], i[k][1], 20])
  }
  {
    const r = rectR(-22.0, 23.0, 17.6, 68.7)
    W(r[1], r[2], ROWS, 3.6, 2.0); W(r[2], r[3], ROWS, 3.6, 2.0); W(r[3], r[0], ROWS, 3.6, 2.0)
    course(q.band, r, 0, 1.58, 0.2)
    course(q.band, r, 18.4, 0.8, 0.3)
  }
  box(q.stone, q.slate, -4.9, -2.8, 3.5, 23.1, 0, 18)
  for (const [cx, cy] of [[-22.0, 44.3], [17.6, 44.7]]) {
    cylinder(q.stone, cx, cy, 5.0, 0, 19, D ? 16 : 10)
    cap(q.slate, circleR(cx, cy, 5.0, D ? 16 : 10), 19)
  }

  return [
    { part: q.stone, material: STONE },
    { part: q.band, material: BAND },
    { part: q.slate, material: SLATE },
    { part: q.copper, material: COPPER },
    { part: q.win, material: WIN },
  ]
}

if (import.meta.main) {
  const anchor: [number, number] = [43.6625689, -79.391663]
  await writeModel('tor-ontario-legislative-building.glb', 'Ontario Legislative Building', anchor, 343.5, build(false), 6500, 250_000)
  await writeModel('tor-ontario-legislative-building.detail.glb', 'Ontario Legislative Building', anchor, 343.5, build(true), 40_000, 1536 * 1024)
}
