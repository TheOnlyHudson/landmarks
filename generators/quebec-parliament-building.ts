/**
 * Parliament Building (Hôtel du Parlement), Quebec City (Eugène-Étienne
 * Taché, 1877–86) — original procedural geometry, CC0-1.0.
 * bun generators/quebec-parliament-building.ts
 *
 * Writes models/quebec-parliament-building.glb (low) and
 * models/quebec-parliament-building.detail.glb (zoom 16: stone window
 * surrounds, pilasters between bays, bronze statue niches on the front,
 * four portico columns, finer domes and lucarnes, cresting posts).
 * The helpers come from generators/quebec-chateau-frontenac.ts.
 *
 * Map frame: bearing 228.9, so the main front (facing compass 48.9, on
 * avenue Honoré-Mercier and the Fontaine de Tourny side) is the model's -y
 * face; x east-south-east along it. Anchor -71.2141589, 46.8086882: centroid
 * of OSM relation/196002.
 *
 * Identity: the square Second Empire quadrangle in pale grey stone, light
 * blue-grey mansard roofs with lucarnes, steep straight-sided (slate and
 * weathered copper, crested) pavilion roofs at the corners and between, and the central clock tower on
 * the front: rusticated base with the portico, statue stages, clock stage
 * with round corner turrets, the tall pointed slate roof with lucarnes, the
 * open iron lantern, finial and flagpole.
 *
 * Plan: relation/196002 in the turned frame, 93 x 92 m, drawn symmetric about
 * x = 1: four ranges (front 17.8 m deep, back 15.2, sides 16.2) round a court
 * that holds the central block (x -12.7..16.1, y -9..14.4) joined to the
 * front by a stem (x -3.5..7.8); the tower bump (10.2 m) on the front and the
 * back pavilion bump (x -5.6..8.9) from the outline. The intermediate
 * pavilions (front at x = 1 ± 22, mid-side, back) are placed from the
 * photos.
 *
 * Heights over the lowest ground (the front walk), scaled from Hayden
 * Soloviev's near square-on telephoto view with the 93 m front as the ruler:
 * range cornice 21.8, mansard top 25.4, pavilion walls 23.6, pavilion roofs
 * 30.6 (front corners and front pavilions; the back and side pavilions
 * are drawn as slight breaks under the range mansard, so a front view shows
 * one roof per pavilion as in the photos), tower shaft 43
 * with a fourth stage and the clock at 39.4 (raised in review so a full stage
 * of shaft clears the roofs, as in the photos), the pointed slate roof to
 * 52.5 (published tower height 52.4 m, Wikipedia), the iron lantern to
 * 56.9, flagpole 63. Central block walls 23, mansard 27.5 (estimated, Gabriel
 * Picard aerials). Estimated: bay rhythm (about 4 m), lucarne counts, the
 * chimneys.
 *
 * Ground: Mapterhorn falls about 6 m from the back to the front (the front
 * stands over the sunken agora of the Fontaine des Abénaquis); the
 * facade's base storey and windows follow the ground of each face;
 * elevation 0. tools/terrain.ts check: ok, ok.
 *
 * Night: the stone is floodlit (the front most), windows and the clock
 * glow.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Parliament Building (Hôtel du Parlement) in Quebec City.jpg, Hayden
 *    Soloviev, CC BY 4.0 (front, square on) https://commons.wikimedia.org/wiki/File:Parliament_Building_(H%C3%B4tel_du_Parlement)_in_Quebec_City.jpg
 *  - Hôtel du Parlement du Québec - Vue aérienne 11-2024 (1)-(4).jpg, Gabriel
 *    Picard, CC BY-SA 4.0 (aerials, front and side) https://commons.wikimedia.org/wiki/File:H%C3%B4tel_du_Parlement_du_Qu%C3%A9bec_-_Vue_a%C3%A9rienne_11-2024_(4).jpg
 *  - Hôtel du Parlement - Québec, façade.jpg, Marc-Lautenbacher, CC BY-SA 4.0
 *    (the tower, close) https://commons.wikimedia.org/wiki/File:H%C3%B4tel_du_Parlement_-_Qu%C3%A9bec,_fa%C3%A7ade.jpg
 *  - Quebec city observatory view.JPG, chensiyuan, CC BY-SA 4.0 (roofs)
 * Facts: Wikipedia "Parliament Building (Quebec)". OSM © OpenStreetMap
 * contributors. No look-only sources. No commercial imagery.
 *
 * Doubts: the court faces and the back are seen only from the air; the
 * placement of the intermediate pavilions is from the photos, not a plan;
 * the 26 statues are drawn as bronze niches, not figures; the Fontaine des
 * Abénaquis and the agora are left to the map.
 *
 * Joins and flicker pass: the bronze statue niches sit on the wall (low) or
 * on the pilasters (detail) instead of 0.22 m in the air; the base-storey
 * openings are 0.05 m off the rusticated base; the upper surrounds are flat
 * frames round the panes; windows with no wall (where the ground rises into
 * the cornice) are left out; the bell-roof lucarne windows are 0.05 m off
 * their faces; the clock tower's windows and dial are 0.06 m out. The
 * granite columns before the tower door are symmetric about it (they were
 * 1.1 m off to the east).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cbox, grow, hip, qf, rect, tf, type Rect } from './dc-white-house'
import { ngon, ngonPrism, spire } from './dc-national-cathedral'
import {
  HIGH, LOW, band, chimney, dormer, edgeFace, farch, fblock, ffan, fp, fpanel, gridGround, newMats, polyHip, rectFace, rectRing, walls, windows, writeModel,
  type Face, type Lod, type Mats, type XY,
} from './quebec-chateau-frontenac'

const ID = 'quebec-parliament-building'

/** Mapterhorn, tools/terrain.ts grid at the anchor, half 70, step 10, bearing 228.9 (rows z = -70..70, south +). */
const TERRAIN = [
  [10.5, 10.1, 9.8, 9.7, 9.2, 9.0, 9.0, 9.0, 8.8, 8.5, 8.1, 7.6, 7.1, 6.6, 5.9],
  [9.9, 9.5, 9.2, 9.1, 8.8, 8.7, 8.7, 8.8, 8.7, 8.4, 8.1, 7.6, 7.0, 6.3, 5.6],
  [9.4, 9.0, 8.9, 8.9, 8.7, 8.7, 8.8, 8.8, 8.8, 8.5, 8.2, 8.0, 7.4, 6.9, 6.2],
  [8.8, 8.7, 8.7, 8.6, 8.0, 7.8, 8.0, 7.9, 7.8, 7.7, 7.8, 8.0, 7.9, 7.6, 6.4],
  [8.4, 8.5, 8.5, 8.2, 7.1, 6.9, 7.2, 7.3, 7.3, 7.3, 7.3, 7.7, 7.9, 7.6, 6.7],
  [7.9, 8.2, 8.3, 8.1, 6.7, 6.6, 6.9, 6.9, 6.9, 6.9, 7.4, 7.7, 7.8, 7.6, 7.0],
  [7.6, 7.9, 8.1, 7.8, 5.9, 6.4, 6.8, 6.9, 7.0, 7.0, 6.9, 7.7, 7.9, 7.6, 7.1],
  [7.3, 7.7, 8.0, 7.3, 5.9, 6.4, 6.7, 6.7, 6.6, 6.6, 6.7, 7.6, 8.0, 7.8, 7.1],
  [6.9, 7.4, 7.9, 7.6, 5.8, 6.4, 6.6, 6.7, 6.6, 6.5, 6.6, 7.4, 7.9, 7.8, 7.0],
  [6.5, 7.1, 7.6, 7.6, 6.1, 6.4, 6.6, 6.7, 6.6, 6.5, 6.6, 7.6, 8.0, 7.6, 6.5],
  [6.0, 6.9, 7.5, 7.6, 6.4, 5.7, 5.4, 5.5, 5.4, 5.5, 6.0, 7.5, 8.0, 7.6, 6.4],
  [5.6, 6.6, 7.2, 6.1, 4.2, 3.7, 3.1, 3.3, 3.2, 3.3, 4.6, 5.7, 7.6, 7.4, 5.9],
  [5.1, 6.2, 6.4, 2.3, 2.6, 2.6, 2.2, 1.9, 1.6, 1.7, 1.6, 0.8, 5.5, 7.0, 5.7],
  [4.7, 5.7, 5.9, 2.2, 2.5, 2.5, 1.3, 1.6, 1.4, 1.5, 0.9, 0.2, 3.9, 6.2, 4.9],
  [4.2, 5.2, 5.6, 4.5, 4.1, 3.0, 0.0, 0.2, 0.8, 1.2, 0.7, 0.0, 2.8, 5.4, 4.9],
]
const G = gridGround(TERRAIN, 70, 10, 2.3)

// Plan (OSM relation/196002 in the turned frame, made symmetric about x = XC).
const XC = 1.0
const X0 = -45.5, X1 = 47.5, Y0 = -43.9, Y1 = 48.2
const DEPTH_F = 17.8, DEPTH_B = 15.2, DEPTH_S = 16.2
// Heights over the lowest ground (the front walk), scaled from the
// square-on photo (Hayden Soloviev) with the 93 m front as the ruler.
const CORNICE = 21.8, MANSARD = 25.4, PAV = 23.6, DOME = 30.6, LOWTOP = 27.6

type Mt = Mats & { cu: Part }

/** Stone walls for a range between two heights, with a heavy cornice. */
function walling(M: Mt, ring: XY[], z1: number) {
  walls(M.wall, ring, 0, z1)
  band(M.stone, ring, 0.45, z1 - 1.1, z1, true)
}

/**
 * The Second Empire facade on one face: rusticated ground floor with round-
 * headed windows, a two-storey grouped panel above with a string course and
 * a top storey, stone pilasters between bays.
 */
function facade(M: Mt, f: Face, z1: number, L: Lod, o: { bays?: number; statues?: boolean; door?: number } = {}) {
  const gx = f.o[0] + f.u[0] * f.len / 2 + f.n[0] * 3, gy = f.o[1] + f.u[1] * f.len / 2 + f.n[1] * 3
  const g = G(gx, gy)
  const m = 1.2, span = f.len - 2 * m
  const nb = o.bays ?? Math.max(1, Math.round(span / (L.detail ? 3.6 : 5.0)))
  const z1g = g + 5.2, z2 = g + 15.6
  // rusticated base storey and string courses
  fpanel(M.stone, f, 0, f.len, 0, z1g, 0.12)
  fpanel(M.stone, f, 0, f.len, z1g, z1g + 0.6, 0.2)
  fpanel(M.stone, f, 0, f.len, z2, z2 + 0.5, 0.18)
  for (let b = 0; b < nb; b++) {
    const c = m + (span * (b + 0.5)) / nb
    // (the base-storey openings 0.05 m off the 0.12 m rusticated base: at
    // 0.15 they lay 0.03 m off it and flickered)
    if (o.door !== undefined && Math.abs(c - o.door) < span / nb / 2) {
      farch(M.lit, f, c - 1.3, c + 1.3, g, g + 4.6, 0.17, 6)
    } else if (L.detail) farch(M.win, f, c - 0.8, c + 0.8, g + 1.2, g + 4.5, 0.17, 6)
    else fpanel(M.win, f, c - 0.75, c + 0.75, g + 1.2, g + 4.2, 0.17)
    // a window per storey on this low building (round-headed on the piano
    // nobile), with stone between them; no tall strips. (A window is left
    // out where the ground rises so high that it has no wall: they were
    // drawn upside down, facing in, behind the cornice.)
    const zm = (z1g + z2) / 2
    farch(M.win, f, c - 0.85, c + 0.85, z1g + 1.1, zm - 0.6, 0.06, L.detail ? 6 : 3)
    fpanel(M.win, f, c - 0.8, c + 0.8, zm + 0.7, z2 - 0.8, 0.06)
    if (z1 - 1.8 - (z2 + 1.1) > 0.8) fpanel(M.win, f, c - 0.75, c + 0.75, z2 + 1.1, z1 - 1.8, 0.06)
    // pilasters between bays
    if (b > 0 && L.detail) fblock(M.stone, f, c - span / nb / 2 - 0.3, c - span / nb / 2 + 0.3, z1g + 0.6, z1 - 1.1, 0.18, false)
    if (o.statues && b % 2 === 1) {
      // a statue niche in bronze between the windows of the piano nobile: on
      // the wall (low) or on the pilaster's face (detail); it stood 0.22 m
      // off the wall, in the air in the low model and 0.04 m off the
      // pilaster in the detail one
      const s = c - span / nb / 2, hw = L.detail ? 0.25 : 0.45
      farch(M.cu, f, s - hw, s + hw, z1g + 1.6, zm + 0.4, L.detail ? 0.24 : 0.06, L.detail ? 6 : 3)
    }
    if (L.detail) surround(M, f, c, z1g, zm, z2)
  }
}

/**
 * The stone surround of a bay's two upper windows (detail model): a flat
 * frame 0.12 m out with the windows' own outlines as its openings, the
 * arch's spandrels filled. It was a filled panel 0.03 m out behind the
 * panes, within centimetres of wall and panes, flickering.
 */
function surround(M: Mt, f: Face, c: number, z1g: number, zm: number, z2: number) {
  const d = 0.12, x0 = c - 1.15, x1 = c + 1.15, a = c - 0.85, b = c + 0.85, za = z1g + 0.9, zt = z2 - 0.6
  fpanel(M.stone, f, x0, a, za, zt, d)
  fpanel(M.stone, f, b, x1, za, zt, d)
  fpanel(M.stone, f, a, b, za, z1g + 1.1, d)
  fpanel(M.stone, f, a, b, zm - 0.6, zm + 0.7, d)
  fpanel(M.stone, f, a, b, z2 - 0.8, zt, d)
  // the round head's spandrels: the farch above has 6 segments, radius 0.85
  const r = 0.85, top = zm - 0.6, spring = top - r, seg = 6
  const arcPt = (k: number): XY => [c + r * Math.cos((Math.PI * k) / seg), spring + r * Math.sin((Math.PI * k) / seg)]
  const right: XY[] = [[b, top]], left: XY[] = [[a, top]]
  for (let k = 0; k <= seg / 2; k++) right.push(arcPt(k))
  for (let k = seg / 2; k <= seg; k++) left.push(arcPt(k))
  ffan(M.stone, f, right, d)
  ffan(M.stone, f, left, d)
  // and the side strips beside the middle window (0.8 wide, the frame's 0.85)
  fpanel(M.stone, f, a, c - 0.8, zm + 0.7, z2 - 0.8, d)
  fpanel(M.stone, f, c + 0.8, b, zm + 0.7, z2 - 0.8, d)
}

/** A mansard: steep lower slope from the cornice to a flat top, dormers in it. */
function mansard(M: Mt, r: Rect, z0: number, z1: number, L: Lod, dormers = true) {
  const R = grow(r, 0.2)
  hip(M.roof, R, z0, z1, 1.6, M.roof)
  if (!dormers) return
  for (const side of ['s', 'e', 'n', 'w'] as const) {
    const F = rectFace(R, side)
    const n = Math.max(1, Math.floor((F.len - 3) / (L.detail ? 3.6 : 9)))
    for (let k = 0; k < n; k++) {
      const s = 1.5 + ((F.len - 3) * (k + 0.5)) / n
      lucarne(M, F, s, z0, (z1 - z0) / 1.6, L)
    }
  }
}

/** A Second Empire lucarne: stone face with a round-headed window and a curved pediment. */
function lucarne(M: Mt, F: Face, s: number, z0: number, g: number, L: Lod) {
  const w = 1.6, h = 2.3, d = 0.25
  fpanel(M.stone, F, s - w / 2, s + w / 2, z0, z0 + h, -d)
  farch(M.win, F, s - 0.45, s + 0.45, z0 + 0.3, z0 + h - 0.2, -d + 0.05, L.detail ? 5 : 2)
  // a little round pediment and the roof plane back into the slope
  const top: XY[] = []
  for (let k = 0; k <= 4; k++) { const t = (Math.PI * k) / 4; top.push([s + (w / 2) * Math.cos(t), z0 + h + 0.55 * Math.sin(t)]) }
  for (let i = 1; i < top.length - 1; i++) {
    const a = fp(F, top[0][0], top[0][1], -d), b = fp(F, top[i][0], top[i][1], -d), c = fp(F, top[i + 1][0], top[i + 1][1], -d)
    tf(M.stone, a, b, c, [F.n[0], F.n[1], 0])
  }
  const zt = z0 + h + 0.3, run = d + (zt - z0) / g
  qf(M.roof, fp(F, s - w / 2, zt, -d), fp(F, s + w / 2, zt, -d), fp(F, s + w / 2, zt, -run), fp(F, s - w / 2, zt, -run), [0, 0, 1])
}

/**
 * A pavilion roof: a steep straight-sided mansard in slate and weathered
 * copper from the cornice to a small deck ringed by iron cresting, with a
 * stone lucarne in each face.
 */
function bell(M: Mt, r: Rect, z0: number, z1: number, L: Lod) {
  const R = grow(r, 0.3)
  const w = Math.min(R.x1 - R.x0, R.y1 - R.y0) / 2
  const ins = Math.min(w - 1.2, 2.4)
  hip(M.cu, R, z0, z1, ins, M.roof)
  // cresting: a bold rail with posts round the deck
  const top = grow(R, -ins)
  const ring: XY[] = rectRing(top)
  band(M.cu, ring, 0.05, z1, z1 + 0.9, true)
  if (L.detail) for (const [x, y] of ring) ngonPrism(M.cu, x, y, 0.2, 4, z1, z1 + 1.8, { top: true })
  for (const side of ['s', 'e', 'n', 'w'] as const) {
    const F = rectFace(R, side)
    const n = L.detail && F.len > 12 ? 2 : 1
    for (let k = 0; k < n; k++) {
      const c = F.len * (k + 0.5) / n
      const zl = z0 + 0.3, g = (z1 - z0) / ins, d = 0.5
      fpanel(M.stone, F, c - 1.1, c + 1.1, zl, zl + 3.0, -d + 0.4 / g)
      // (0.05 m off the lucarne's face: it was 0.05/g, under 0.02 m on the steep roof)
      farch(M.win, F, c - 0.55, c + 0.55, zl + 0.4, zl + 2.6, -d + 0.4 / g + 0.05, L.detail ? 6 : 3)
    }
  }
}

/** A pavilion: taller stone walls, pilaster quoins, the bell roof and chimney stacks. */
function pavilion(M: Mt, r: Rect, faces: Array<'s' | 'e' | 'n' | 'w'>, L: Lod, top = DOME, statues = false) {
  if (top === LOWTOP) {
    // back and side pavilions: a slight forward break under the range's own
    // mansard (no separate roof), so the front view shows one roof per end
    walling(M, rectRing(r), CORNICE)
    for (const side of faces) {
      const f = rectFace(r, side)
      facade(M, f, CORNICE, L, { bays: 3 })
      fblock(M.stone, f, 0, 0.9, 0, CORNICE - 1.1, 0.2, false)
      fblock(M.stone, f, f.len - 0.9, f.len, 0, CORNICE - 1.1, 0.2, false)
    }
    mansard(M, r, CORNICE, MANSARD, L)
    return
  }
  walling(M, rectRing(r), PAV)
  for (const side of faces) {
    const f = rectFace(r, side)
    facade(M, f, PAV, L, { bays: 3, statues })
    fblock(M.stone, f, 0, 0.9, 0, PAV - 1.1, 0.2, false)
    fblock(M.stone, f, f.len - 0.9, f.len, 0, PAV - 1.1, 0.2, false)
  }
  bell(M, r, PAV, top, L)
}

function build(L: Lod): Mt {
  const M = { ...newMats(), cu: new Part() } as Mt
  const XL = X0 + DEPTH_S, XR = X1 - DEPTH_S, YF = Y0 + DEPTH_F, YB = Y1 - DEPTH_B
  // ---- The four ranges round the court.
  // (split between the pavilions, so no facade is drawn inside one)
  const ranges: Array<[Rect, Array<'s' | 'e' | 'n' | 'w'>]> = [
    [rect(XL, XC - 27.2, Y0, YF), ['s', 'n']],
    [rect(XC - 16.8, XC + 16.8, Y0, YF), ['s', 'n']],
    [rect(XC + 27.2, XR, Y0, YF), ['s', 'n']],
    [rect(XL, -5.6, YB, Y1), ['n', 's']],
    [rect(8.9, XR, YB, Y1), ['n', 's']],
    [rect(X0, XL, YF, -4), ['w', 'e']],
    [rect(X0, XL, 9, YB), ['w', 'e']],
    [rect(XR, X1, YF, -4), ['e', 'w']],
    [rect(XR, X1, 9, YB), ['e', 'w']],
  ]
  for (const [r, fs] of ranges) {
    walling(M, rectRing(r), CORNICE)
    for (const s of fs) facade(M, rectFace(r, s), CORNICE, L, { statues: s === 's' && r.y0 === Y0, door: undefined })
    mansard(M, r, CORNICE, MANSARD, L)
  }
  // ---- Corner pavilions.
  pavilion(M, rect(X0 - 0.8, XL, Y0 - 0.8, YF), ['s', 'w', 'n', 'e'], L)
  pavilion(M, rect(XR, X1 + 0.8, Y0 - 0.8, YF), ['s', 'e', 'n', 'w'], L)
  // the back and side pavilions are lower than the front ones, so a front
  // view shows one roof per pavilion (as in the photos)
  pavilion(M, rect(X0 - 0.8, XL, YB, Y1 + 0.8), ['n', 'w', 's', 'e'], L, LOWTOP)
  pavilion(M, rect(XR, X1 + 0.8, YB, Y1 + 0.8), ['n', 'e', 's', 'w'], L, LOWTOP)
  // ---- Intermediate pavilions: two on the front, one mid-side, one at the back.
  for (const sx of [-1, 1]) pavilion(M, rect(XC + sx * 22 - 5.2, XC + sx * 22 + 5.2, Y0 - 1.6, YF), ['s'], L, DOME - 1, true)
  pavilion(M, rect(X0 - 1.6, XL, -4, 9), ['w'], L, LOWTOP)
  pavilion(M, rect(XR, X1 + 1.6, -4, 9), ['e'], L, LOWTOP)
  pavilion(M, rect(-5.6, 8.9, YB, Y1 + 1.0), ['n'], L, LOWTOP)
  // ---- The stem from the front range to the central block, and the
  // central block over the chambers (taller, with its own bell roof).
  {
    const stem = rect(-3.5, 7.8, YF, -9)
    walling(M, rectRing(stem), CORNICE)
    facade(M, rectFace(stem, 'e'), CORNICE, L)
    facade(M, rectFace(stem, 'w'), CORNICE, L)
    mansard(M, stem, CORNICE, MANSARD, L)
    const core = rect(-12.7, 16.1, -9, 14.4)
    walling(M, rectRing(core), 23)
    for (const s of ['s', 'e', 'n', 'w'] as const) facade(M, rectFace(core, s), 23, L)
    mansard(M, core, 23, 27.5, L)
    // a lantern over the Assembly chamber
    cbox(M.roof, rect(-2.5, 6.9, -2.0, 7.4), 27.5, 29.5, { top: true })
  }

  // ---- The clock tower on the axis of the front (OSM bump: 10.2 m square).
  {
    const T = rect(-2.0, 6.0, -46.6, -38.2)
    const cx = 2.0, cy = -42.4
    const SH = 43
    const g = G(cx, -50)
    cbox(M.wall, T, 0, SH, { top: false })
    // stages: rusticated base with the main door and its portico, the
    // statue stage, the clock stage; a cornice at each
    for (const z of [g + 5.8, CORNICE - 1.1, 30.5, 36.0]) cbox(M.stone, grow(T, 0.35), z, z + 1.0, { top: true, bottom: true })
    cbox(M.stone, grow(T, 0.5), SH - 1.2, SH, { top: true, bottom: true })
    for (const side of ['s', 'e', 'w', 'n'] as const) {
      const f = rectFace(T, side)
      const c = f.len / 2
      fblock(M.stone, f, 0, 1.2, 0, SH - 1.2, 0.25, false)
      fblock(M.stone, f, f.len - 1.2, f.len, 0, SH - 1.2, 0.25, false)
      if (side === 's') {
        farch(M.lit, f, c - 1.6, c + 1.6, g, g + 5.2, 0.15, 6)
        // the portico: granite columns either side of the door, an entablature
        // (set symmetrically about the door, c = 4.0 on the 8 m tower face:
        // they were placed for a 10.2 m face, centred 1.1 m east of the door,
        // the east pair standing past the tower's corner; the entablature now
        // reaches over the outer columns)
        for (const t of L.detail ? [-2.78, -2.0, 2.0, 2.78] : [-2.2, 2.2]) {
          const p = fp(f, c + t, 0, 1.4)
          ngonPrism(M.cu, p[0], p[1], 0.38, L.detail ? 10 : 6, 0, g + 5.6, { top: false })
        }
        fblock(M.stone, f, c - 3.4, c + 3.4, g + 5.6, g + 6.6, 2.0, true, true)
        // statues in niches flanking the windows above (bronze)
        for (const s of [c - 2.6, c + 2.6]) {
          farch(M.cu, f, s - 0.6, s + 0.6, g + 8.0, g + 12.2, 0.12, 5)
          farch(M.cu, f, s - 0.55, s + 0.55, g + 15.0, g + 19.0, 0.12, 5)
        }
        farch(M.win, f, c - 1.0, c + 1.0, g + 7.6, g + 12.6, 0.06, 5)
        fpanel(M.win, f, c - 0.9, c + 0.9, g + 14.6, g + 19.4, 0.06)
      } else {
        farch(M.win, f, c - 1.0, c + 1.0, g + 7.6, g + 12.6, 0.06, 5)
        if (side !== 'n') fpanel(M.win, f, c - 0.9, c + 0.9, g + 14.6, g + 19.4, 0.06)
      }
      fpanel(M.win, f, c - 1.0, c + 1.0, CORNICE + 0.8, 29.6, 0.06)
      farch(M.win, f, c - 0.9, c + 0.9, 31.6, 35.4, 0.06, 5)
      // the clock face
      const pts = ngon(0, 0, 1.5, 12, 0)
      for (let k = 0; k < 12; k++) {
        const a = pts[k], b = pts[(k + 1) % 12]
        tf(M.lit, fp(f, c, 39.4, 0.06), fp(f, c + a[0], 39.4 + a[1], 0.06), fp(f, c + b[0], 39.4 + b[1], 0.06), [f.n[0], f.n[1], 0])
      }
    }
    // round corner turrets at the top stage, with little domes
    for (const [x, y] of [[T.x0, T.y0], [T.x1, T.y0], [T.x1, T.y1], [T.x0, T.y1]] as XY[]) {
      ngonPrism(M.stone, x, y, 1.05, 10, 36.0, SH + 0.6, { top: false })
      const r0 = ngon(x, y, 1.15, 10, SH + 0.6), r1 = ngon(x, y, 0.8, 10, SH + 1.6), r2 = ngon(x, y, 0.3, 10, SH + 2.3)
      M.roof.loft([r0, r1, r2])
      spire(M.roof, r2, [x, y, SH + 3.4])
    }
    // the tall pointed roof: a steep, slightly concave square pyramid in
    // blue-grey slate with lucarnes, an open iron lantern near the top, a
    // needle finial and the flagpole
    const D = grow(T, 0.2)
    const prof: Array<[number, number]> = [[0, SH], [0.4, SH + 2.2], [1.05, SH + 4.4], [1.9, SH + 6.6], [2.8, SH + 8.4], [3.5, SH + 9.5]]
    const rings = prof.map(([i, z]) => { const q = grow(D, -i); return [[q.x0, q.y0, z], [q.x1, q.y0, z], [q.x1, q.y1, z], [q.x0, q.y1, z]] as V3[] })
    M.roof.loft(rings)
    M.roof.cap(rings[rings.length - 1], true)
    for (const side of ['s', 'e', 'n', 'w'] as const) {
      const F = rectFace(D, side)
      fpanel(M.stone, F, F.len / 2 - 1.1, F.len / 2 + 1.1, SH + 0.3, SH + 4.2, -0.6)
      farch(M.win, F, F.len / 2 - 0.55, F.len / 2 + 0.55, SH + 0.7, SH + 3.8, -0.55, 4)
      tf(M.stone, fp(F, F.len / 2 - 1.1, SH + 4.2, -0.6), fp(F, F.len / 2 + 1.1, SH + 4.2, -0.6), fp(F, F.len / 2, SH + 5.6, -0.6), [F.n[0], F.n[1], 0])
    }
    const zc = SH + 9.5
    for (let k = 0; k < 8; k++) {
      const t = (2 * Math.PI * k) / 8
      ngonPrism(M.cu, cx + 0.75 * Math.cos(t), cy + 0.75 * Math.sin(t), 0.14, 4, zc, zc + 2.0, { top: false })
    }
    const crown = ngon(cx, cy, 1.0, 8, zc + 2.0)
    M.cu.loft([ngon(cx, cy, 0.8, 8, zc + 1.8), crown])
    spire(M.cu, crown, [cx, cy, zc + 4.4])
    ngonPrism(M.stone, cx, cy, 0.12, 4, zc + 4.2, 63, { top: true })
  }

  // ---- Chimney stacks on the ranges.
  const stacks: XY[] = [[-20, -36], [22, -36], [-38, 20], [40, 20], [-20, 40], [22, 40], [-38, -15], [40, -15]]
  for (const [x, y] of L.detail ? stacks : stacks.slice(0, 4)) chimney(M, x, y, 21, MANSARD + 2.2, 1.6, 0.9)
  return M
}

const light = (p: V3, n: V3) => (n[2] > 0.6 ? 0.15 : p[1] < -36 ? 1 : 0.8)

async function write(L: Lod, file: string, maxTris: number, maxBytes: number) {
  const M = build(L)
  await writeModel(file, 'Parliament Building (Hôtel du Parlement)', [
    { part: M.wall, material: { ...finish('parlement-stone', 0xddd5c5), floodlight: light } },
    { part: M.stone, material: { ...finish('parlement-trim', 0xece3d2), floodlight: light } },
    { part: M.roof, material: finish('parlement-roof', 0x9eabb2) },
    { part: M.cu, material: finish('parlement-copper', 0x7f8e8b) },
    { part: M.win, material: PALETTE.window },
    { part: M.lit, material: PALETTE.entrance },
  ], { height: 63, anchor: [46.8086882, -71.2141589], bearing: 228.9 }, maxTris, maxBytes)
}

if (import.meta.main) {
  await write(LOW, `${ID}.glb`, 6500, 250 * 1024)
  await write(HIGH, `${ID}.detail.glb`, 40000, 1536 * 1024)
}
