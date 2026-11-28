/**
 * Stockholm City Hall (Stockholms stadshus), Kungsholmen — procedural,
 * CC0-1.0, no textures.
 * bun generators/stockholm-city-hall.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/stockholm-city-hall.glb, the low model: the dark-red brick
 *   ranges round the open court (Borgargården) and the roofed Blue Hall,
 *   their green copper hipped roofs (red tile on the west block); the
 *   106 m tower at the south-east corner with its brick shaft, the green
 *   copper roof, gallery and open lantern, the gilded onion and the Three
 *   Crowns; the open arcaded loggia under the south range facing Riddar-
 *   fjärden, with the passage through to the court; the five small towers
 *   (Måntornet, the two copper spires on the court, the north-west tower
 *   and Karintornet) with their lanterns and onions; the window rows.
 * - models/stockholm-city-hall.detail.glb, drawn from zoom 16: the same,
 *   with round arches and granite columns with capitals in the loggia and
 *   the court passage, the lantern's columns and gallery rail, the small
 *   gilded finials, eaves cornices, the frieze of small arched windows
 *   under the south eaves and finer window surrounds.
 *
 * Frame: built turned to the building's axes. The south front runs at
 * 83.2° true (OSM relation/29368 edges), so the placement bearing is 353.2:
 * +x runs east along the water front towards the tower, -y is the
 * Riddarfjärden side (south), +y Hantverkargatan. Origin = area centroid of
 * the outline relation/29368 (lng 18.0547588, lat 59.3274625).
 *
 * Evidence
 * - OSM relation/29368 (building=townhall, brick, colour #B98674, copper
 *   roofs) and its parts, in this frame: the tower way/35007887 (x 59–75,
 *   y -38…-21; 86 m) and its top way/1376971756 (to 106 m); the south
 *   range way/1376971758 (4–32 m, gabled, roof 7 m, over the arcade) with
 *   the loggia columns way/1415612015… (4 m; a front row at y -33.2 every
 *   4.15 m from x -13 to 54, two rows at y -25 and -21 from x 8 to 42); the
 *   east range way/1376971757 and north range way/1376971759 (32 m, roof
 *   7 m); the west block way/1418252038 (28 m, roof 3 m) round the Blue
 *   Hall way/1418252039 (32 m, hipped) and the block way/1418252040 (32 m,
 *   skillion); Måntornet way/1415673760 (50 m), Södra koppartornet
 *   way/1416248918 (44 m), Norra koppartornet way/1416248919 (35 m), the
 *   north-west tower way/1436706197 (48 m), Karintornet way/1436706198
 *   (50 m); ground passages way/1416273989, 1416273990, 1416518642,
 *   1416518643 (4 m). © OpenStreetMap contributors.
 * - Published (Wikipedia "Stockholm City Hall"): tower 106 m with the Three
 *   Crowns at the top; Ragnar Östberg, 1911–1923; about eight million
 *   bricks.
 * - Photos (Wikimedia Commons), each looked at beside renders:
 *   "Stockholms stadshus Mars 2014.jpg" (ArildV, CC BY-SA 3.0:
 *     from the south-east across the water: scaled from the 106 m top,
 *     the brick shaft to 68 m, the low copper roof, gallery 71–74 m, the
 *     open lantern to 87.5 m, the cap and gilded onion to 99.5 m, the
 *     crowns to 106 m; the arcade, window rows and copper roofs),
 *   "Stockholms stadshus February 2026 02.jpg", "… 05.jpg", "… 06.jpg",
 *     "… 07.jpg" (ArildV, CC BY-SA 4.0: the south front from the ice),
 *   "Stockholm town hall.jpg" (ThibautRe, CC BY-SA 4.0: from the south-
 *     east),
 *   "Stockholms Stadshuset City Hall Stockholm 2016 01.jpg" (Julian
 *     Herzog, CC BY 4.0: the south-west),
 *   "Stockholms stadshus September 2014.jpg" (Arild Vågen, CC BY-SA 4.0:
 *     from above, the court-side tiled slopes, the tower top),
 *   "Borgargården Stockholms stadshus 2022-09-20 01.jpg" (Leonhard Lenz,
 *     CC0: the court, the copper-spired court towers, the north range),
 *   "Stockholms stadshus borgargården 2012.jpg" (Holger.Ellgaard, CC BY-SA
 *     3.0: the court passage's columns and arches),
 *   "Stockholms stadshus 2019 08 16 tornet 01.jpg" (Manfred Werner, CC
 *     BY-SA 4.0: the tower's top close up),
 *   "Stockholms stadshus flygfoto 1920.jpg" (public domain: the plan from
 *     the air) and "Stockholms innerstad - KMB - 16000300023353.jpg" (Jan
 *     Norrman, CC BY 2.5: aerial from the west).
 *
 * Measured / published / estimated: plan, range and small-tower heights
 * from OSM; the tower's stages photo-scaled to the published 106 m (OSM's
 * 86 m sits at the lantern's middle); the ranges' walls 19.5 m and ridges 27.5 m photo-scaled (OSM's 32 m
 * with 7 m roofs reads too tall against the tower in every photo);
 * window rows, arcade spans and the small towers' lanterns estimated.
 *
 * Colours: the brick reads dark red-brown (#8a4532–#a0553f in sun), pulled
 * to palette lightness 0xb5705e (OSM #B98674); the copper green 0x80a28d
 * (palette copper); the west block's tiles red 0xbf7458; gilding 0xd6b356;
 * granite columns pale 0xd8cbc0; windows slate.
 *
 * Doubts: the north front and the Blue Hall's roof furniture are seen only
 * in aerials; the court-side roof slopes are drawn in copper like the
 * outer ones; the tower's small windows are reduced to a few slits.
 *
 * Night: the brick is floodlit warm: _FLOODLIGHT on the brick, strongest on
 * the tower; windows glow.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { at, box, fanPlane, hipRoof, lathe, obox, prism, qf, tf, tubePath, writeModel, type P2, type PF, type XY } from './prague-st-vitus-cathedral'

type M = { brick: Part; cu: Part; tile: Part; gold: Part; win: Part; gran: Part; D: boolean }

const WALL = 19.5, RIDGE = 27.5
const face = (o: XY, u: XY, n: XY, z = 0): PF => ({ o: [o[0], o[1], z], u: [u[0], u[1], 0], n: [n[0], n[1], 0] })

/** A range: brick walls to `wall`, hipped roof to `ridge` in `roof`. */
function range(m: M, ring: XY[], wall: number, ridge: number, roof: Part, z0 = 0, skip?: (a: XY, b: XY) => boolean) {
  prism(m.brick, ring, z0, wall, false, z0 > 0, skip)
  const ov = 0.6
  const c: XY = [ring.reduce((s, p) => s + p[0], 0) / ring.length, ring.reduce((s, p) => s + p[1], 0) / ring.length]
  const big = ring.map(([x, y]) => [x + Math.sign(x - c[0]) * ov, y + Math.sign(y - c[1]) * ov] as XY)
  const xs = ring.map((p) => p[0]), ys = ring.map((p) => p[1])
  const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys)
  const half = Math.abs(w - h) / 2
  const ridgePts: XY[] = w > h ? [[c[0] - half, c[1]], [c[0] + half, c[1]]] : [[c[0], c[1] - half], [c[0], c[1] + half]]
  hipRoof(roof, big, wall - 0.3, ridgePts, ridge)
  // the underside of the eaves
  prism(roof, big, wall - 0.55, wall - 0.3, false, true)
}

const COURT: XY = [28, 4]
/** Roof slopes turned to the court are red tile, the outer ones copper (as the aerials show). */
function courtRoof(m: M, ring: XY[], wall: number, ridge: number, z0 = 0) {
  const tmp = new Part()
  range({ ...m, brick: m.brick }, ring, wall, ridge, tmp, z0)
  for (let i = 0; i < tmp.pos.length; i += 9) {
    const P = (k: number): V3 => [tmp.pos[i + k * 3], -tmp.pos[i + k * 3 + 2], tmp.pos[i + k * 3 + 1]]
    const a = P(0), b = P(1), c = P(2)
    const nx = tmp.nrm[i], ny = -tmp.nrm[i + 2], nz = tmp.nrm[i + 1]
    const cx = (a[0] + b[0] + c[0]) / 3, cy = (a[1] + b[1] + c[1]) / 3
    const toCourt = nx * (COURT[0] - cx) + ny * (COURT[1] - cy) > 0 && nz > 0.2
    const inCourtSpan = cx > 0 && cx < 56 && cy > -24 && cy < 33
    ;(toCourt && inCourtSpan ? m.tile : m.cu).tri(a, b, c)
  }
}

/** Round arches as spandrels over a row of openings on face F: openings [a0,a1] up to zs, crown zc, wall top zt. */
function arcade(m: M, F: PF, spans: [number, number][], zs: number, zt: number, d = 0) {
  const seg = m.D ? 8 : 4
  for (const [a0, a1] of spans) {
    const r = (a1 - a0) / 2, ac = (a0 + a1) / 2
    for (let i = 0; i < seg; i++) {
      const t0 = Math.PI - (Math.PI * i) / seg, t1 = Math.PI - (Math.PI * (i + 1)) / seg
      const p0: P2 = [ac + r * Math.cos(t0), zs + r * Math.sin(t0)], p1: P2 = [ac + r * Math.cos(t1), zs + r * Math.sin(t1)]
      qf(m.brick, at(F, p0[0], p0[1], d), at(F, p1[0], p1[1], d), at(F, p1[0], zt, d), at(F, p0[0], zt, d), [F.n[0], F.n[1], 0])
    }
  }
}

function column(m: M, c: XY, r: number, z0: number, z1: number) {
  const n = m.D ? 10 : 6
  if (m.D) {
    lathe(m.gran, c[0], c[1], [[r * 1.25, z0], [r * 1.25, z0 + 0.25], [r, z0 + 0.4], [r * 0.9, z1 - 0.55], [r * 1.35, z1 - 0.15]], n)
    obox(m.gran, c, [1, 0], r * 1.45, r * 1.45, z1 - 0.15, z1, true)
  } else lathe(m.gran, c[0], c[1], [[r, z0], [r * 0.9, z1 - 0.35], [r * 1.3, z1]], n)
}

/** A small tower: square brick shaft, copper lantern with onion and spire. */
function smallTower(m: M, c: XY, hw: number, top: number, onion: boolean) {
  const D = m.D
  const shaftTop = top - (onion ? 15 : 12)
  box(m.brick, c[0] - hw, c[0] + hw, c[1] - hw, c[1] + hw, 0, shaftTop, false)
  box(m.cu, c[0] - hw - 0.25, c[0] + hw + 0.25, c[1] - hw - 0.25, c[1] + hw + 0.25, shaftTop, shaftTop + 0.6, true, true)
  const r = hw * 0.75, n = D ? 12 : 8
  if (onion) {
    // octagonal open lantern, onion, spire
    lathe(m.cu, c[0], c[1], [[r, shaftTop + 0.6], [r, shaftTop + 4.5], [r * 1.15, shaftTop + 4.5], [r * 1.15, shaftTop + 5.0]], 8, Math.PI / 8)
    lathe(m.cu, c[0], c[1], [[r * 0.8, shaftTop + 5.0], [r * 1.25, shaftTop + 6.6], [r * 0.9, shaftTop + 8.2], [r * 0.25, shaftTop + 9.2], [r * 0.15, top - 3]], n, 0, true)
    lathe(m.cu, c[0], c[1], [[0.12, top - 3], [0, top]], 6)
    lathe(m.gold, c[0], c[1], [[0.001, top - 1.6], [0.35, top - 1.3], [0, top - 1.0]], 6)
    for (let k = 0; k < 4; k++) {
      const t = (Math.PI / 2) * k
      const F = face([c[0] + Math.cos(t) * r, c[1] + Math.sin(t) * r], [-Math.sin(t), Math.cos(t)], [Math.cos(t), Math.sin(t)])
      fanPlane(m.win, F, [[-r * 0.3, shaftTop + 1.2], [r * 0.3, shaftTop + 1.2], [r * 0.3, shaftTop + 3.4], [-r * 0.3, shaftTop + 3.4]], 0.05)
    }
  } else {
    // a slender copper spire on a lantern
    lathe(m.cu, c[0], c[1], [[r, shaftTop + 0.6], [r, shaftTop + 3.6], [r * 1.1, shaftTop + 3.6], [r * 0.35, shaftTop + 6], [r * 0.12, top - 1], [0, top]], 8, Math.PI / 8)
    lathe(m.gold, c[0], c[1], [[0.001, top - 1.3], [0.3, top - 1.0], [0, top - 0.7]], 6)
  }
}

function mainTower(m: M) {
  const D = m.D
  const x0 = 59, x1 = 75, y0 = -38, y1 = -21
  const c: XY = [(x0 + x1) / 2, (y0 + y1) / 2]
  const SH = 68
  box(m.brick, x0, x1, y0, y1, 0, SH, false)
  // corbelled cornice and the low copper pyramid roof
  box(m.brick, x0 - 0.35, x1 + 0.35, y0 - 0.35, y1 + 0.35, SH - 1.0, SH, false, true)
  hipRoof(m.cu, [[x0 - 0.9, y0 - 0.9], [x1 + 0.9, y0 - 0.9], [x1 + 0.9, y1 + 0.9], [x0 - 0.9, y1 + 0.9]], SH, [c], SH + 4.2)
  // a few slit windows and the tall paired niches near the top on each face
  const faces: PF[] = [face([c[0], y0], [1, 0], [0, -1]), face([x1, c[1]], [0, 1], [1, 0]), face([c[0], y1], [-1, 0], [0, 1]), face([x0, c[1]], [0, -1], [-1, 0])]
  for (const F of faces) {
    for (const a of [-2.2, 2.2]) {
      const pts: P2[] = [[a - 0.55, 58], [a + 0.55, 58], [a + 0.55, 64.5], [a, 65.3], [a - 0.55, 64.5]]
      fanPlane(m.win, F, pts, 0.05)
    }
    for (const z of D ? [22, 32, 42, 50] : [30, 46]) fanPlane(m.win, F, [[-0.4, z], [0.4, z], [0.4, z + 2.2], [-0.4, z + 2.2]], 0.05)
  }
  // the lantern: gallery, open columned stage, cap with finials
  const zg = 71.6
  lathe(m.cu, c[0], c[1], [[3.4, zg - 0.6], [4.0, zg], [4.0, zg + 2.6], [4.4, zg + 2.6], [4.4, zg + 3.1], [3.2, zg + 3.1]], D ? 16 : 8, Math.PI / 8)
  const zl = zg + 3.1
  if (D) {
    for (let k = 0; k < 24; k++) {
      const t = (2 * Math.PI * k) / 24
      obox(m.cu, [c[0] + Math.cos(t) * 4.25, c[1] + Math.sin(t) * 4.25], [Math.cos(t), Math.sin(t)], 0.06, 0.06, zl, zl + 1.1, false)
    }
    lathe(m.cu, c[0], c[1], [[4.3, zl + 1.1], [4.3, zl + 1.25], [4.15, zl + 1.25]], 16, Math.PI / 8)
  }
  const R = 3.3, nc = 8
  lathe(m.cu, c[0], c[1], [[R * 0.55, zl], [R * 0.55, 87.5]], 8, Math.PI / 8) // the core with the bells
  for (let k = 0; k < nc; k++) {
    const t = (2 * Math.PI * k) / nc + Math.PI / 8
    const p: XY = [c[0] + Math.cos(t) * R, c[1] + Math.sin(t) * R]
    lathe(m.cu, p[0], p[1], [[0.34, zl], [0.3, 87.5]], D ? 8 : 4)
  }
  lathe(m.cu, c[0], c[1], [[R + 0.5, 87.4], [R + 0.9, 88.2], [R + 0.9, 88.9], [R * 0.7, 89.6], [0, 89.6]], D ? 16 : 8, Math.PI / 8)
  if (D) {
    for (let k = 0; k < 8; k++) {
      const t = (2 * Math.PI * k) / 8 + Math.PI / 8
      lathe(m.gold, c[0] + Math.cos(t) * (R + 0.7), c[1] + Math.sin(t) * (R + 0.7), [[0.001, 88.9], [0.22, 89.3], [0, 90.2]], 6)
    }
  }
  // the gilded onion, the spire and the Three Crowns
  lathe(m.gold, c[0], c[1], [[1.0, 89.6], [1.9, 91.6], [2.3, 93.6], [1.8, 96.0], [0.7, 98.3], [0.25, 99.5]], D ? 14 : 8, 0, true)
  lathe(m.gold, c[0], c[1], [[0.25, 99.5], [0.12, 103.4], [0, 103.6]], 6)
  box(m.gold, c[0] - 2.2, c[0] + 2.2, c[1] - 0.08, c[1] + 0.08, 102.7, 102.95, true, true)
  for (const dx of [-2.0, 0, 2.0]) {
    const zc = dx === 0 ? 104.6 : 103.1
    const cx = c[0] + dx
    if (dx === 0) box(m.gold, cx - 0.07, cx + 0.07, c[1] - 0.07, c[1] + 0.07, 103.4, zc, true)
    // a crown: band and five points (a rim and a cone of points in the low model)
    lathe(m.gold, cx, c[1], [[0.45, zc], [0.5, zc + 0.35], [0.62, zc + 0.9], [0.001, zc + 0.95]], D ? 10 : 6)
    if (D) for (let k = 0; k < 5; k++) {
      const t = (2 * Math.PI * k) / 5
      lathe(m.gold, cx + Math.cos(t) * 0.5, c[1] + Math.sin(t) * 0.5, [[0.12, zc + 0.85], [0, zc + 1.35]], 4)
    }
    lathe(m.gold, cx, c[1], [[0.001, zc + 0.95], [0.12, zc + 1.1], [0, zc + 1.4]], 5)
  }
}

function build(D: boolean) {
  const m: M = { brick: new Part(), cu: new Part(), tile: new Part(), gold: new Part(), win: new Part(), gran: new Part(), D }

  // west block round the Blue Hall (tiled), the Blue Hall, the block between it and the court
  range(m, [[-61, -33], [-49, -33], [-49, 33.5], [-61, 33]], 18, 23, m.tile)
  range(m, [[-49, -33], [-24, -33], [-24, -25], [-49, -25]], 18, 23, m.tile)
  range(m, [[-49, 24], [-20, 25], [-20, 35], [-49, 33.5]], 18, 23, m.tile)
  range(m, [[-49, -25], [-18, -25], [-20, 25], [-49, 24]], 21, 27, m.cu)
  courtRoof(m, [[-18, -25], [7, -17], [6, 24], [-20, 25]], 19.5, 25.5)
  // north and east ranges
  courtRoof(m, [[-20, 24], [67, 26], [67, 40], [-20, 37]], WALL, RIDGE)
  courtRoof(m, [[49, -21], [68, -21], [67, 26], [49, 26]], WALL, RIDGE)
  // the south range, over the loggia: brick from 5.5 m up, closed ends below
  const SY0 = -34, SY1 = -16, SX0 = -24, SX1 = 59
  courtRoof(m, [[SX0, SY0], [SX1, SY0], [SX1, SY1], [SX0, SY1]], WALL, RIDGE, 5.5)
  box(m.brick, SX0, -14.5, SY0, SY1, 0, 5.6, false)
  box(m.brick, 55.5, SX1, SY0, SY1, 0, 5.6, false)
  // inside the loggia: back wall where the range is closed, open through to the court between x 8 and 46
  box(m.brick, -14.5, 8, -27, SY1, 0, 5.6, false)
  box(m.brick, 46, 55.5, -27, SY1, 0, 5.6, false)
  box(m.brick, -14.5, 55.5, SY0 + 0.2, SY1 - 0.2, 5.45, 5.6, false, true) // loggia ceiling
  // the front arcade: columns every 4.15 m, round arches over them
  const xs: number[] = []
  for (let x = -12.9; x <= 54.5; x += 4.15) xs.push(x)
  const Fs = face([0, SY0], [1, 0], [0, -1])
  const spans: [number, number][] = []
  for (let i = 0; i < xs.length - 1; i++) spans.push([xs[i] + 0.4, xs[i + 1] - 0.4])
  spans.unshift([-14.5 + 0.0, xs[0] - 0.4]); spans.push([xs[xs.length - 1] + 0.4, 55.5])
  arcade(m, Fs, spans, 3.6, 5.6)
  for (const x of xs) column(m, [x, -33.4], 0.42, 0, 3.6)
  // the court passage: two rows of columns, arches on the court face
  const Fc = face([0, SY1], [-1, 0], [0, 1])
  const cs: number[] = []
  for (let x = 8; x <= 46.1; x += 4.2) cs.push(x)
  arcade(m, Fc, cs.slice(0, -1).map((x, i) => [-(cs[i + 1] - 0.35), -(x + 0.35)] as [number, number]), 3.6, 5.6)
  for (const x of cs) { column(m, [x, -17], 0.42, 0, 3.6); if (D) column(m, [x, -21], 0.42, 0, 3.6); column(m, [x, -25], 0.42, 0, 3.6) }

  // windows: the south front's tall windows, and the frieze of small arched ones under the eaves
  for (let i = 0; i < xs.length; i++) {
    const a = xs[i] + 2.07
    if (a > 54) continue
    fanPlane(m.win, Fs, [[a - 0.8, 7.4], [a + 0.8, 7.4], [a + 0.8, 11.4], [a - 0.8, 11.4]], 0.05)
    if (D) fanPlane(m.win, Fs, [[a - 0.6, 12.6], [a + 0.6, 12.6], [a + 0.6, 14.4], [a - 0.6, 14.4]], 0.05)
    const fr = D ? [-1.0, 0, 1.0] : [-0.7, 0.7]
    for (const da of fr) {
      const b = a + da
      const pts: P2[] = [[b - 0.3, 16.2], [b + 0.3, 16.2], [b + 0.3, 17.4], [b, 17.75], [b - 0.3, 17.4]]
      fanPlane(m.win, Fs, pts, 0.05)
    }
  }
  // the east front's tall narrow windows (the Golden Hall's side), and the west and north rows
  const Fe = face([67.7, 0], [0, 1], [1, 0])
  for (let y = -17; y < 24; y += 3.6) fanPlane(m.win, Fe, [[y - 0.55, 4.5], [y + 0.55, 4.5], [y + 0.55, 14.5], [y, 15.3], [y - 0.55, 14.5]], 0.05)
  const Fw = face([-61, 0], [0, -1], [-1, 0]), Fn = face([0, 37.9], [-1, 0], [0, 1])
  for (let y = -30; y <= 30; y += 4) for (const z of [3.5, 8.5, 13.5]) fanPlane(m.win, Fw, [[-y - 0.7, z], [-y + 0.7, z], [-y + 0.7, z + 2.6], [-y - 0.7, z + 2.6]], 0.05)
  for (let x = -16; x <= 64; x += 4) for (const z of [3.5, 8.5, 13.5]) fanPlane(m.win, Fn, [[-x - 0.7, z], [-x + 0.7, z], [-x + 0.7, z + 2.6], [-x - 0.7, z + 2.6]], 0.05)
  // court faces: tall windows on the north range, round-headed on the east
  const Fcn = face([28, 24.6], [1, 0], [0, -1])
  for (let x = 10; x <= 46; x += 4.5) fanPlane(m.win, Fcn, [[x - 28 - 0.8, 6], [x - 28 + 0.8, 6], [x - 28 + 0.8, 12], [x - 28, 12.8], [x - 28 - 0.8, 12]], 0.05)

  mainTower(m)
  smallTower(m, [-21.5, -35], 2.6, 50, true) // Måntornet
  smallTower(m, [4.7, -13.5], 2.3, 44, false) // Södra koppartornet
  smallTower(m, [4.0, 17.2], 2.3, 35, false) // Norra koppartornet
  smallTower(m, [-22.5, 35.2], 3.0, 48, true) // north-west tower
  smallTower(m, [68.9, 34.4], 2.9, 50, true) // Karintornet

  const floodlight = (p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : p[0] > 58 && p[1] < -20 ? 1 : 0.75)
  return [
    { part: m.brick, material: { ...finish('stockholm-brick', 0xa9614e), floodlight } },
    { part: m.cu, material: finish('stockholm-copper', 0x6f927f) },
    { part: m.tile, material: finish('stockholm-tile', 0xcd7b55) },
    { part: m.gold, material: finish('stockholm-gilt', 0xd6b356, 0.5) },
    { part: m.win, material: PALETTE.window },
    { part: m.gran, material: finish('stockholm-granite', 0xd8cbc0) },
  ]
}

if (import.meta.main) {
  const extras = { name: 'Stockholm City Hall', bearing: 353.2 }
  await writeModel('stockholm-city-hall.glb', 'Stockholm City Hall', build(false), 6500, 250_000, extras)
  await writeModel('stockholm-city-hall.detail.glb', 'Stockholm City Hall (detail)', build(true), 40_000, 1_500_000, extras)
}
