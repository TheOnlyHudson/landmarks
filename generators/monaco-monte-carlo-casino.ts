/**
 * Monte Carlo Casino (Casino de Monte-Carlo) with the Salle Garnier, Monaco
 * — procedural, CC0-1.0, no textures.
 * bun generators/monaco-monte-carlo-casino.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/monaco-monte-carlo-casino.glb, the low model: Garnier's front on
 *   the Place du Casino (the central pavilion between its two short corner
 *   towers with their tiled domes, the clock attic with its segmental
 *   pediment, the glass-and-iron marquee, the two wings with their mansard
 *   and dormers); the Salle Garnier on the sea side with its twin belfry
 *   towers, the three great arched windows, the attic of oculi and the
 *   green copper dome between the towers, green mansards either side; the
 *   south-west wing with its ground-floor terrace; the north-east annex
 *   along the square (giant arched order, balustrade, ribbed dome).
 * - models/monaco-monte-carlo-casino.detail.glb, from zoom 16: the same with
 *   balusters, paired columns, belfry columns, dormer pediments, ribs on the
 *   domes, lantern stages and more window heads.
 *
 * Frame: built turned so the main axis runs from the square to the sea:
 * placement bearing 133, so +y points SE (the sea facade), +x SW (to the
 * right seen from the square), z up, metres. Origin = area centroid of the
 * OSM outline way/161769674 (lng 7.428563, lat 43.739330).
 *
 * Ground. Hill site. The annex's square front falls with the street from
 * 10.4 to 2.2 m along its 104 m; its upper orders stay level and the shop
 * storey grows (and splits in two) toward the low end. The map's terrain (Mapterhorn z15) puts the square in
 * front at 10.5 m above the lowest ground under the outline (the north-east
 * annex's far end, falling to the Avenue des Spélugues), the sea terrace
 * under the Salle Garnier at 7.5, the back of the annex at about 6. y = 0 is
 * that lowest ground; every wall runs down to it and the terrain hides what
 * is below each wall's real foot. Facade detail starts at each side's own
 * ground: GS = 10.5 (square), GT = 7.5 (sea terrace), GB = 6 (annex back).
 * Elevation 0.
 *
 * Evidence
 * - OSM: the whole casino is one outline, way/161769674 (tagged
 *   building=retail, addr Place du Casino, 2 levels; no height): Garnier's
 *   block with its projecting central pavilion (20.3 m between the tower
 *   corners, 2 m proud), the south-west side with its terrace bay, the sea
 *   facade (41 m) and the long north-east annex to 150 m along the square.
 *   The casino node (node/4416197079) sits at the main door, the Opéra de
 *   Monaco node (node/4416197078) inside the sea end. Café de Paris, the
 *   fountain and the Place du Casino locate the square to the north-west.
 * - Published (en/fr.wikipedia "Monte Carlo Casino", "Opéra de Monte-Carlo"):
 *   Charles Garnier's casino and Salle Garnier (1878–79), the atrium, the
 *   later annexes; the front on the Place du Casino, the opera's facade to
 *   the sea with its two towers.
 * - Commons photos (EVIDENCE):
 *   "Monte Carlo Casino Monaco.jpg" (Amin, CC BY-SA 4.0: the front, the
 *     pavilion, towers, clock and marquee close up),
 *   "2024-09-22 Casino de Monte Carlo.jpg" (Alexkom000, CC BY 4.0: the
 *     front square on from the gardens; heights scaled from the 20.3 m
 *     pavilion: cornice 11.3, attic 17.4, tower domes 21–22 m above the
 *     square; the tiled domes, the polychrome mansard, the green dome and
 *     the sea towers behind),
 *   "MONACO, CASINO OF MONTE-CARLO, JULY 2013. - panoramio (1).jpg"
 *     (otterboris, CC BY 3.0: the sea facade; heights scaled from the ~19.5
 *     m between the towers: podium 7, cornice 16.8, dome 26.8, towers 35 m
 *     above the terrace),
 *   "Casino de Montecarlo, Mónaco, 2016-06-23, DD 04.jpg" and "DD 06.jpg"
 *     (Diego Delso, CC BY-SA 4.0: the south-west side, the opera entrance,
 *     the long wing and its terrace; the great windows close up),
 *   "Le casino de Monte-Carlo.JPG" (Fruitpunchline, CC BY-SA 4.0),
 *   "Monte Carlo Casino, 2015.jpg" (Preslitsky, CC BY-SA 4.0: the north-east
 *     annex's giant arched order and ribbed dome),
 *   "2016 Casino de Monte Carlo 10.jpg" (Jordiferrer, CC BY-SA 4.0: the
 *     annex's terrace side),
 *   "Monte-Carlo, Opera (back or sea side of Casino) at night - panoramio.jpg"
 *     (Santiago Puig Vilado, CC BY-SA 3.0: night, floodlit),
 *   "Casino Monte-Carlo back.jpg" (Tangopaso, public domain: the sea side
 *     from the terrace).
 *
 * Estimated from the photos: everything above. Colours: the ochre-cream
 * render 0xe3d3b0 and pale trim 0xf4ead6 from the daylight photos, pulled
 * to the palette; the Salle Garnier's copper dome and mansards patina
 * 0x76a08a; the front towers' scale tiles and the mansard's polychrome
 * band an olive-gold average 0xbcae76 (gold and green tiles); zinc roofs
 * the palette roof; windows the palette window.
 *
 * Doubts: no open aerial exists, so the roofs between the front and the
 * opera are flat grey zinc as the elevated photos suggest, not surveyed. The
 * north-east annex is drawn from one street photo of its square front and
 * one of its terrace side: its dome's position and the back are estimated.
 * The opera's grand staircase to the sea terrace lies outside the outline
 * and is left to the map. Sculpture is left out or drawn as knobs.
 *
 * Night: the stone is floodlit (_FLOODLIGHT on render and trim, roofs
 * barely), windows and the marquee glow.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { at, box, fanPlane, lathe, obox, prism, qf, quadHip, railing, tf, writeModel, type PF, type P2, type XY } from './prague-st-vitus-cathedral'
import { face, knob } from './cologne-cathedral'

const GS = 10.5 // the Place du Casino
const GT = 7.5 // the sea terrace under the Salle Garnier
const GB = 6 // the annex's terrace side
// origin shift: geometry below is authored from the casino node; the
// placement anchor is the outline's centroid
const OX = -43.4, OY = 18.9

// OSM way/161769674, in the frame (from the casino node), counter-clockwise or not
const OUTLINE: XY[] = [[-124.6, -9.3], [-125.2, -3.8], [-126.5, -3.9], [-128.8, 17.3], [-127.5, 17.5], [-128.1, 22.8], [-125.8, 25.2], [-119.8, 25.8], [-120.0, 27.5], [-98.4, 29.7], [-94.7, 33.3], [-80.8, 34.7], [-81.3, 39.4], [-78.5, 43.0], [-49.7, 45.9], [-46.6, 43.1], [-46.1, 38.3], [-31.9, 39.7], [-32.2, 42.3], [-30.3, 44.3], [-25.6, 44.7], [-26.0, 48.2], [-17.4, 49.1], [-17.7, 51.5], [14.3, 54.7], [14.6, 52.4], [23.7, 53.3], [25.4, 37.0], [29.4, 35.0], [30.2, 27.7], [31.4, 27.8], [33.3, 26.0], [33.8, 21.6], [32.3, 19.8], [31.1, 19.7], [31.9, 12.1], [26.9, 11.6], [28.1, 1.0], [26.0, -1.7], [15.5, -2.7], [15.6, -4.5], [-4.7, -6.6], [-4.9, -4.8], [-18.5, -6.2], [-19.1, -1.1], [-121.7, -11.5]]

/** Keep the part of a polygon on one side of x = c (keep > 0: x ≥ c). */
function clipX(r: XY[], c: number, keep: 1 | -1): XY[] {
  const out: XY[] = []
  const inside = (p: XY) => (p[0] - c) * keep >= 0
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    if (inside(a)) out.push(a)
    if (inside(a) !== inside(b)) {
      const t = (c - a[0]) / (b[0] - a[0])
      out.push([c, a[1] + (b[1] - a[1]) * t])
    }
  }
  return out
}
function clipY(r: XY[], c: number, keep: 1 | -1): XY[] {
  return clipX(r.map(([x, y]) => [y, x] as XY), c, keep).map(([y, x]) => [x, y] as XY)
}

/** Semicircle-headed panel from z0 to z1 (z1 = crown), centred at ac, width w. */
function roundHead(ac: number, w: number, z0: number, z1: number, seg: number): P2[] {
  const r = w / 2, zs = z1 - r
  const pts: P2[] = [[ac - r, z0]]
  for (let i = 0; i <= seg; i++) {
    const t = Math.PI - (Math.PI * i) / seg
    pts.push([ac + r * Math.cos(t), zs + r * Math.sin(t)])
  }
  pts.push([ac + r, z0])
  return pts
}
const circle = (ac: number, zc: number, r: number, n: number): P2[] => Array.from({ length: n }, (_, i) => [ac + r * Math.cos((2 * Math.PI * i) / n), zc + r * Math.sin((2 * Math.PI * i) / n)] as P2)

function build(D: boolean) {
  const wall = new Part(), trim = new Part(), green = new Part(), tile = new Part(), roof = new Part(), win = new Part()
  const SEG = D ? 8 : 4
  const RN = D ? 16 : 10

  /** A projecting moulding (cornice, string course, sill band) along a face. */
  const band = (F: PF, a0: number, a1: number, z0: number, z1: number, d: number, p = trim) => {
    const A = at(F, a0, 0, d / 2 - 0.05), B = at(F, a1, 0, d / 2 - 0.05)
    const L = Math.hypot(B[0] - A[0], B[1] - A[1])
    obox(p, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], [F.u[0], F.u[1]], L / 2, d / 2 + 0.05, z0, z1, true, true)
  }
  /** A balustrade along a face, on top of a wall at z. */
  const balustrade = (F: PF, a0: number, a1: number, z: number, h = 1.0, inset = 0.3) => {
    const A = at(F, a0, 0, -inset), B = at(F, a1, 0, -inset)
    railing(trim, [[A[0], A[1]], [B[0], B[1]]], z, h, 0.4, D, 0.9)
  }
  const rect = (F: PF, a0: number, a1: number, z0: number, z1: number, p = win, d = 0.05) => fanPlane(p, F, [[a0, z0], [a1, z0], [a1, z1], [a0, z1]], d)
  const arch = (F: PF, ac: number, w: number, z0: number, z1: number, p = win, d = 0.05) => fanPlane(p, F, roundHead(ac, w, z0, z1, SEG), d)

  // ---------------------------------------------------------------------
  // Main volumes: the outline split into Garnier's casino (x ≥ -18.5) and
  // the north-east annex.
  const garnier = clipX(OUTLINE, -18.5, 1)
  const annex = clipX(OUTLINE, -18.5, -1)
  const front = clipY(garnier, 27.5, -1) // the casino block, square to the opera
  const opera = clipY(garnier, 27.5, 1) // the Salle Garnier
  prism(wall, front, 0, GS + 11.3, false)
  prism(roof, front, GS + 11.3, GS + 11.31, true) // roof deck behind the balustrade
  prism(wall, opera, 0, GT + 16.8, false)
  prism(roof, opera, GT + 16.8, GT + 16.81, true)
  prism(wall, annex, 0, GS + 14.5, false)
  prism(roof, annex, GS + 14.5, GS + 14.51, true)

  // ---------------------------------------------------------------------
  // The front on the Place du Casino. The pavilion spans x -4.95..15.35,
  // towers 6 m square at its ends; wings either side.
  const XC = 5.2 // the axis of the front
  const FW = face([XC, -5.4], [0, -1]) // wing face (y ≈ -5.4); a = x - XC
  const FP = face([XC, -6.6], [0, -1]) // pavilion face
  const zc = GS + 11.3 // main cornice
  // the pavilion's projection
  box(wall, -4.95, 15.35, -6.6, -4.8, 0, zc, false)
  // cornice and balustrade, both wings
  for (const s of [-1, 1]) {
    const a0 = s < 0 ? -23.6 : 10.15, a1 = s < 0 ? -10.15 : 22.8
    band(FW, a0, a1, zc - 0.9, zc, 0.8)
    band(FW, a0, a1, GS + 5.4, GS + 5.9, 0.6) // first-floor balcony line
    balustrade(FW, a0 + 0.3, a1 - 0.3, zc)
    // windows: three bays a wing, ground (square heads) and first floor
    for (const k of [0, 1, 2]) {
      const ac = s < 0 ? -12.6 - 4.1 * k : 12.6 + 4.1 * k
      rect(FW, ac - 0.95, ac + 0.95, GS + 1.0, GS + 4.6)
      rect(FW, ac - 0.9, ac + 0.9, GS + 6.4, GS + 9.9)
      if (D) band(FW, ac - 1.3, ac + 1.3, GS + 10.1, GS + 10.45, 0.25)
    }
    // mansard behind the balustrade: polychrome tile slope, flat zinc top
    const xa = XC + a0, xb = XC + a1
    qf(tile, [xa, -4.5, zc], [xb, -4.5, zc], [xb, -3.9, zc + 3.6], [xa, -3.9, zc + 3.6], [0, -3.6, 0.6])
    box(roof, xa, xb, -3.9, 8, zc, zc + 3.6, true)
    // two dormers a wing (pale stone, round pediments, window)
    for (const k of [0, 1]) {
      const ac = s < 0 ? -12.6 - 4.1 * k : 12.6 + 4.1 * k
      const x = XC + ac
      box(trim, x - 1.2, x + 1.2, -4.4, -2.2, zc, zc + 3.4, true)
      const FD = face([XC, -4.4], [0, -1])
      rect(FD, ac - 0.6, ac + 0.6, zc + 0.6, zc + 2.6, win, 0.04)
      lathe(trim, x, -4.4, [[0, zc + 3.4], [1.3, zc + 3.4], [0, zc + 4.6]], 4, Math.PI / 4)
    }
  }
  // the pavilion between the towers: three doors, three windows, the attic
  for (const k of [-1, 0, 1]) {
    const ac = 2.65 * k
    arch(FP, ac, 1.9, GS + 0.3, GS + 4.6, win)
    rect(FP, ac - 0.8, ac + 0.8, GS + 6.4, GS + 9.9)
  }
  band(FP, -10.15, 10.15, zc - 0.9, zc, 0.9)
  band(FP, -10.15, 10.15, GS + 5.4, GS + 5.9, 0.6)
  // attic storey between the towers, with the clock and segmental pediment
  box(wall, XC - 4.15, XC + 4.15, -6.6, -1.5, zc, GS + 15.6, false)
  box(roof, XC - 4.15, XC + 4.15, -6.0, -1.5, GS + 15.6, GS + 15.61, true)
  {
    const pts: P2[] = []
    const n = SEG + 2
    for (let i = 0; i <= n; i++) { const t = Math.PI - (Math.PI * i) / n; pts.push([2.4 * Math.cos(t), GS + 15.6 + 1.6 * Math.sin(t)]) }
    fanPlane(trim, FP, pts, 0.3)
    fanPlane(trim, { ...FP, n: [0, 1, 0], o: [FP.o[0], FP.o[1] + 0.6, 0] }, pts.map(([a, z]) => [-a, z] as P2), 0)
    // the clock face (glows a little as a lit dial)
    fanPlane(trim, FP, circle(0, GS + 14.6, 1.25, RN), 0.12)
    fanPlane(win, FP, circle(0, GS + 14.6, 0.95, RN), 0.2)
    // the green bronze figures either side of the clock
    for (const s of [-1, 1]) knob(green, [XC + 2.0 * s, -6.9], GS + 15.6, 0.45, 2.2)
  }
  band(FP, -4.4, 4.4, GS + 15.4, GS + 15.9, 0.6)
  // the corner towers (corner pavilions): shaft, oculus, cornice, tiled dome, lantern
  for (const s of [-1, 1]) {
    const cx = XC + s * 7.15, cy = -3.6
    box(wall, cx - 3.0, cx + 3.0, -6.6, -0.6, zc, GS + 17.4, false)
    const FT = face([cx, -6.6], [0, -1])
    band(FT, -3.2, 3.2, GS + 17.0, GS + 17.6, 0.6)
    fanPlane(trim, FT, circle(0, GS + 14.6, 1.05, RN), 0.15)
    fanPlane(win, FT, circle(0, GS + 14.6, 0.75, RN), 0.25)
    // niche with a statue on the main storey
    arch(FT, 0, 1.4, GS + 6.0, GS + 10.0, win, 0.05)
    // drum and dome (tiles), lantern (trim), finial (green)
    lathe(trim, cx, cy, [[3.05, GS + 17.6], [3.05, GS + 18.2], [2.85, GS + 18.2]], RN)
    const prof: [number, number][] = []
    for (let i = 0; i <= SEG; i++) {
      const t = (Math.PI / 2) * (i / SEG)
      prof.push([2.85 * Math.cos(t) * (1 + 0.08 * Math.sin(2 * t)), GS + 18.2 + 3.6 * Math.sin(t)])
    }
    prof[prof.length - 1][0] = 0.7
    prof[prof.length - 1][1] = GS + 21.8
    lathe(tile, cx, cy, prof, RN, 0, true)
    lathe(trim, cx, cy, [[0.7, GS + 21.8], [0.6, GS + 21.8], [0.6, GS + 22.8], [0.85, GS + 22.8], [0, GS + 23.5]], D ? 8 : 6)
    lathe(green, cx, cy, [[0.14, GS + 23.4], [0.14, GS + 25.0], [0, GS + 25.1]], 4)
  }
  // the marquee over the doors: iron and glass on brackets
  {
    const y0 = -6.6, y1 = -10.2, z = GS + 5.2
    box(roof, XC - 9.6, XC + 9.6, y1, y0, z, z + 0.45, true, true)
    box(win, XC - 9.4, XC + 9.4, y1 - 0.05, y1 + 0.3, z - 0.55, z + 0.25, false) // the lit fringe
    for (const k of [-1, 1]) obox(roof, [XC + 9.0 * k, y1 + 0.5], [1, 0], 0.12, 0.12, GS, z, false)
  }
  // ground-floor plinth line and steps
  box(trim, XC - 9.0, XC + 9.0, -7.9, -6.6, GS - 0.5, GS + 0.6, true)

  // ---------------------------------------------------------------------
  // South-west side: the long wing, its ground-floor terrace bay (OSM) and
  // the opera entrance pavilion.
  const FS = face([28.0, 6], [1, 0]) // a = y - 6 (towards the sea)
  band(FS, -7.5, 21.5, zc - 0.9, zc, 0.8)
  balustrade(FS, -7.4, 21.4, zc)
  for (let k = 0; k < 6; k++) {
    const ac = -5.0 + 4.3 * k
    arch(FS, ac, 1.8, GS - 0.8, GS + 4.2)
    rect(FS, ac - 0.85, ac + 0.85, GS + 6.4, GS + 9.9)
  }
  // the terrace bay along the wing (OSM 12–28): one storey, balustrade on top
  {
    const bay: XY[] = [[26.9, 11.6], [31.9, 12.1], [31.1, 19.7], [32.3, 19.8], [33.8, 21.6], [33.3, 26.0], [31.4, 27.8], [30.2, 27.7], [27.5, 27.5]]
    prism(wall, bay, 0, GS + 4.9, true)
    const FB = face([32.6, 20], [1, 0.05])
    band(FB, -8.5, 8.0, GS + 4.4, GS + 4.9, 0.6)
    balustrade(FB, -7.8, 7.5, GS + 4.9, 0.9, 0.5)
    for (let k = 0; k < 4; k++) arch(FB, -6.0 + 3.6 * k, 1.9, GS - 1.0, GS + 3.6, win, 0.08)
  }
  // the opera's entrance pavilion on the south-west (OSM 28–37), taller, with its portal
  {
    box(wall, 23.5, 29.6, 27.5, 36.5, 0, GT + 18.0, true)
    const FO = face([29.6, 32], [1, 0])
    band(FO, -4.6, 4.6, GT + 17.2, GT + 18.0, 0.7)
    balustrade(FO, -4.4, 4.4, GT + 18.0, 1.0, 0.4)
    arch(FO, 0, 3.4, GS - 1.5, GS + 5.0, win, 0.06)
    lathe(trim, 29.6, 32, [[2.3, GS + 5.0], [2.3, GS + 5.6], [0, GS + 5.6]], 4, Math.PI / 4)
    fanPlane(trim, FO, circle(0, GS + 9.2, 1.4, RN), 0.12)
    for (const s of [-1, 1]) rect(FO, s * 3.0 - 0.7, s * 3.0 + 0.7, GS + 6.2, GS + 10.0)
  }
  // the sea end of the south-west side (opera)
  {
    const FE = face([24.6, 45], [0.995, 0.1])
    for (let k = 0; k < 3; k++) arch(FE, -6.0 + 4.0 * k, 1.8, GT + 8.4, GT + 13.4)
  }

  // ---------------------------------------------------------------------
  // The Salle Garnier on the sea side: twin towers, great windows, dome.
  const SX = 3.0 // axis of the sea facade
  const FY = face([SX, 53.57], [-0.0995, 0.995]) // the sea facade, slightly skew as in OSM
  const TX = 9.75 // tower half-spacing
  // podium (white), main storey, cornice, attic of oculi between the towers
  band(FY, -20.3, 20.3, GT + 6.6, GT + 7.2, 0.8)
  band(FY, -20.3, 20.3, GT + 15.9, GT + 16.8, 1.0)
  prism(trim, ([[-9.4, -0.6], [9.4, -0.6], [9.4, 0.7], [-9.4, 0.7]] as P2[]).map(([a, d]) => { const q = at(FY, a, 0, d); return [q[0], q[1]] as XY }), 0, GT + 6.6, true)
  // the three great arched windows of the main storey (and the panels below them)
  for (const k of [-1, 0, 1]) {
    const ac = 4.25 * k
    arch(FY, ac, 3.4, GT + 7.6, GT + 14.6, win, 0.08)
    rect(FY, ac - 1.5, ac + 1.5, GT + 1.0, GT + 5.6, win, 0.76)
    if (D) for (const s of [-1, 1]) obox(trim, [at(FY, ac + s * 2.1, 0, 0.35)[0], at(FY, ac + s * 2.1, 0, 0.35)[1]], [FY.u[0], FY.u[1]], 0.3, 0.3, GT + 7.2, GT + 14.6, true)
  }
  // attic with three oculi
  {
    const pts: XY[] = [[-TX + 2.7, -2.6], [TX - 2.7, -2.6], [TX - 2.7, 0.1], [-TX + 2.7, 0.1]]
    const ring = pts.map(([a, d]) => { const p = at(FY, a, 0, d); return [p[0], p[1]] as XY })
    prism(wall, ring, GT + 16.8, GT + 20.2, true)
    for (const k of [-1, 0, 1]) {
      fanPlane(trim, FY, circle(4.25 * k, GT + 18.5, 1.05, RN), 0.16)
      fanPlane(win, FY, circle(4.25 * k, GT + 18.5, 0.75, RN), 0.24)
    }
    band(FY, -TX + 2.7, TX - 2.7, GT + 20.0, GT + 20.6, 0.7)
    // the green crest over the centre of the attic
    const c = at(FY, 0, 0, -0.6)
    lathe(green, c[0], c[1], [[1.8, GT + 20.6], [1.3, GT + 22.2], [0, GT + 22.6]], 4, 0.1)
  }
  // the dome over the hall: copper, its crown and lantern
  {
    const cx = SX - 0.8, cy = 41.5, r = 9.0, z0 = GT + 18.8
    lathe(wall, cx, cy, [[r + 0.2, GT + 16.8], [r + 0.2, z0], [r - 0.2, z0]], RN * 2)
    const prof: [number, number][] = []
    const n = D ? 10 : 6
    for (let i = 0; i <= n; i++) {
      const t = (Math.PI / 2) * (i / n)
      prof.push([r * Math.cos(t), z0 + 7.2 * Math.sin(t)])
    }
    prof[prof.length - 1][0] = 2.2
    lathe(green, cx, cy, prof, D ? 32 : 16, 0, true)
    // crown: a green openwork cresting, drawn as a band and knobs
    lathe(green, cx, cy, [[2.2, z0 + 7.2], [2.2, z0 + 8.6], [1.4, z0 + 8.6], [0, z0 + 9.4]], 8)
    for (let i = 0; i < 8; i++) knob(green, [cx + 2.2 * Math.cos((i * Math.PI) / 4), cy + 2.2 * Math.sin((i * Math.PI) / 4)], z0 + 8.4, 0.35, 1.3)
    // ribs and oeil-de-boeuf dormers (detail)
    if (D) for (let i = 0; i < 8; i++) {
      const t = (i * Math.PI) / 4 + Math.PI / 8
      const d: XY = [Math.cos(t), Math.sin(t)]
      const c: XY = [cx + d[0] * (r - 0.6), cy + d[1] * (r - 0.6)]
      obox(green, c, [-d[1], d[0]], 0.9, 0.8, z0, z0 + 2.3, true)
      fanPlane(win, face([cx + d[0] * (r + 0.2), cy + d[1] * (r + 0.2)], d), circle(0, z0 + 1.3, 0.6, 8), 0.02)
    }
  }
  // green mansards over the side parts of the opera
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? -17.4 : SX + TX + 2.5, x1 = s < 0 ? SX - TX - 2.5 : 23.4
    const zr = GT + 16.8
    const off = s < 0 ? 0 : -2.3 // the outline steps back 2.3 m east of the towers
    const FYs: PF = { ...FY, o: at(FY, 0, 0, off) }
    qf(green, [x0, 30, zr], [x1, 30, zr], [x1, 32, zr + 2.6], [x0, 32, zr + 2.6], [0, -2.6, 2])
    qf(green, [x0, 51.2 + off + (x0 - SX) * 0.1, zr], [x1, 51.2 + off + (x1 - SX) * 0.1, zr], [x1, 49.2 + off + (x1 - SX) * 0.1, zr + 2.6], [x0, 49.2 + off + (x0 - SX) * 0.1, zr + 2.6], [0, 2.6, 2])
    box(roof, x0, x1, 32, 49.2 + off + ((x0 + x1) / 2 - SX) * 0.1, zr + 2.59, zr + 2.6, true)
    // side bays: two windows each on the main storey
    for (const a of s < 0 ? [-16.5, -13.0] : [13.0, 16.5]) {
      rect(FYs, a - 0.8, a + 0.8, GT + 8.2, GT + 13.6)
      rect(FYs, a - 0.8, a + 0.8, GT + 1.5, GT + 5.4)
    }
  }
  // the two towers
  for (const s of [-1, 1]) {
    const c0 = at(FY, s * TX, 0, -2.6)
    const cx = c0[0], cy = c0[1]
    const h = 2.55
    obox(wall, [cx, cy], [FY.u[0], FY.u[1]], h, h, 0, GT + 22.6, false)
    // the shaft's own windows over the cornice
    for (const [nx, ny] of [[FY.n[0], FY.n[1]], [FY.u[0], FY.u[1]], [-FY.u[0], -FY.u[1]], [-FY.n[0], -FY.n[1]]] as XY[]) arch(face([cx + nx * h, cy + ny * h], [nx, ny]), 0, 1.3, GT + 17.6, GT + 21.0, win, 0.03)
    // ledges
    for (const z of [GT + 16.0, GT + 22.0]) obox(trim, [cx, cy], [FY.u[0], FY.u[1]], h + 0.3, h + 0.3, z, z + 0.8, true, true)
    // the belfry stage: open on four sides (detail: corner columns), dark arches in low
    const zb0 = GT + 22.8, zb1 = GT + 28.2
    if (D) {
      for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const p: XY = [cx + FY.u[0] * i * (h - 0.5) + FY.n[0] * j * (h - 0.5), cy + FY.u[1] * i * (h - 0.5) + FY.n[1] * j * (h - 0.5)]
        lathe(trim, p[0], p[1], [[0.42, zb0], [0.42, zb1], [0, zb1]], 8)
      }
      obox(wall, [cx, cy], [FY.u[0], FY.u[1]], h - 1.0, h - 1.0, zb0, zb1, false)
    } else {
      obox(wall, [cx, cy], [FY.u[0], FY.u[1]], h - 0.2, h - 0.2, zb0, zb1, false)
      for (const [nx, ny] of [[FY.n[0], FY.n[1]], [-FY.n[0], -FY.n[1]], [FY.u[0], FY.u[1]], [-FY.u[0], -FY.u[1]]] as XY[]) {
        arch(face([cx + nx * (h - 0.2), cy + ny * (h - 0.2)], [nx, ny]), 0, 2.6, zb0 + 0.4, zb1 - 0.3, win, 0.03)
      }
    }
    obox(trim, [cx, cy], [FY.u[0], FY.u[1]], h + 0.25, h + 0.25, zb1, zb1 + 0.7, true, true)
    // the dome (cream), lantern, green cap and finial
    const prof: [number, number][] = []
    for (let i = 0; i <= SEG; i++) {
      const t = (Math.PI / 2) * (i / SEG)
      prof.push([2.3 * Math.cos(t), zb1 + 0.7 + 3.0 * Math.sin(t)])
    }
    prof[prof.length - 1][0] = 0.9
    lathe(trim, cx, cy, prof, RN, 0, true)
    const zl = zb1 + 3.7
    lathe(wall, cx, cy, [[0.9, zl], [0.9, zl + 2.4], [1.15, zl + 2.4], [1.15, zl + 2.7]], D ? 8 : 6)
    lathe(green, cx, cy, [[1.15, zl + 2.7], [0.2, zl + 3.9], [0.12, zl + 5.2], [0, zl + 5.3]], D ? 8 : 6)
    if (D) for (const a of [0, 1, 2, 3]) fanPlane(win, face([cx + Math.cos(a * Math.PI / 2 + 0.1) * 0.92, cy + Math.sin(a * Math.PI / 2 + 0.1) * 0.92], [Math.cos(a * Math.PI / 2 + 0.1), Math.sin(a * Math.PI / 2 + 0.1)]), roundHead(0, 0.8, zl + 0.3, zl + 1.9, 4), 0.03)
  }

  // ---------------------------------------------------------------------
  // The north-east annex along the square: giant arched order over shops,
  // balustrade, a ribbed dome, and its lower terrace side to the sea.
  {
    const z1 = GS + 14.5
    // square front: from x -18.5 to -121.7 along the outline's front line
    const p0: XY = [-18.5, -6.2], p1: XY = [-121.7, -11.5]
    const L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1])
    const u: XY = [(p1[0] - p0[0]) / L, (p1[1] - p0[1]) / L]
    const n: XY = [-u[1], u[0]] // out to the square
    const F: PF = { o: [p0[0], p0[1], 0], u: [u[0], u[1], 0], n: [n[0], n[1], 0] }
    // note: F.u runs away from the casino; a = distance from the casino corner
    band(F, 0, L, z1 - 1.0, z1, 0.9)
    band(F, 0, L, GS + 4.8, GS + 5.3, 0.6)
    balustrade(F, 0.3, L - 0.3, z1, 1.0, 0.3)
    const bays = Math.floor((L - 4) / 5.4)
    for (let k = 0; k < bays; k++) {
      const ac = 4 + 5.4 * (k + 0.5)
      // shop fronts from the street, which falls ~8 m along the annex
      // (Mapterhorn: 10.4 at the casino end, 2.2 at the far end)
      const g = GS - 8.2 * (ac / L)
      if (GS + 4.3 - g > 6.5) {
        rect(F, ac - 1.6, ac + 1.6, g + 0.6, GS - 0.6)
        rect(F, ac - 1.6, ac + 1.6, GS + 0.4, GS + 4.3)
        band(F, ac - 2.7, ac + 2.7, GS - 0.4, GS + 0.1, 0.5)
      } else rect(F, ac - 1.6, ac + 1.6, g + 0.6, GS + 4.3)
      arch(F, ac, 2.6, GS + 6.0, GS + 12.6) // the giant arched windows
      if (D) for (const s of [-1, 1]) {
        const q = at(F, ac + s * 2.45, 0, 0.35)
        lathe(trim, q[0], q[1], [[0.32, GS + 5.3], [0.32, z1 - 1.0], [0, z1 - 1.0]], 8)
      }
    }
    // the ribbed dome near the casino end, with a balustrade round its foot
    const dc = at(F, 22, 0, -9)
    lathe(wall, dc[0], dc[1], [[6.6, z1], [6.6, z1 + 1.6], [6.2, z1 + 1.6]], RN * 2)
    const prof: [number, number][] = []
    for (let i = 0; i <= SEG; i++) { const t = (Math.PI / 2) * (i / SEG); prof.push([6.2 * Math.cos(t), z1 + 1.6 + 5.6 * Math.sin(t)]) }
    prof[prof.length - 1][0] = 1.4
    lathe(trim, dc[0], dc[1], prof, D ? 24 : 12, 0, true)
    lathe(trim, dc[0], dc[1], [[1.4, z1 + 7.2], [1.4, z1 + 8.2], [0, z1 + 8.6]], 8)
    if (D) for (let i = 0; i < 12; i++) {
      const t = (i * Math.PI) / 6
      const q: XY = [dc[0] + Math.cos(t) * 4.9, dc[1] + Math.sin(t) * 4.9]
      obox(trim, q, [Math.cos(t), Math.sin(t)], 1.2, 0.15, z1 + 1.6, z1 + 5.6, true)
    }
    // the corner pavilion at the junction with the casino: a taller arched bay
    const cp = at(F, 3.0, 0, -2.2)
    obox(wall, [cp[0], cp[1]], u, 3.0, 2.6, 0, z1 + 3.0, true)
    arch(face([at(F, 3.0, 0, 0.4)[0], at(F, 3.0, 0, 0.4)[1]], n), 0, 3.0, GS + 0.6, GS + 9.5)
    band(face([at(F, 0, 0, 0.4)[0], at(F, 0, 0, 0.4)[1]], n), 0, 6.0, z1 + 2.4, z1 + 3.0, 0.5)
    knob(trim, [cp[0], cp[1]], z1 + 3.0, 0.8, 3.2)
    // the terrace side (to the sea): two storeys of arched and square windows
    const b0: XY = [-78.5, 43.0], b1: XY = [-17.4, 49.1]
    const Lb = Math.hypot(b1[0] - b0[0], b1[1] - b0[1])
    const ub: XY = [(b1[0] - b0[0]) / Lb, (b1[1] - b0[1]) / Lb]
    const FBk: PF = { o: [b0[0], b0[1], 0], u: [ub[0], ub[1], 0], n: [-ub[1], ub[0], 0] }
    band(FBk, 0, Lb, z1 - 1.0, z1, 0.8)
    balustrade(FBk, 0.3, Lb - 0.3, z1, 1.0, 0.3)
    for (let k = 0; k < Math.floor(Lb / 4.6); k++) {
      const ac = 2.3 + 4.6 * k
      arch(FBk, ac, 2.0, GB + 1.5, GB + 7.5, win, 1.0)
      rect(FBk, ac - 0.9, ac + 0.9, GB + 9.5, GB + 13.5, win, 1.0)
    }
  }

  // the glazed roof lanterns over the gaming rooms (hipped, zinc and glass,
  // as the elevated photos show them): one behind the front, three on the annex
  const lantern = (x0: number, x1: number, y0: number, y1: number, z: number, h: number) => {
    box(trim, x0, x1, y0, y1, z, z + 0.8, false)
    quadHip(roof, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z + 0.8, z + 0.8 + h)
  }
  lantern(-12, 22, 6, 24, GS + 11.3, 3.0)
  for (const [x0, x1] of [[-40, -58], [-64, -86], [-92, -114]] as [number, number][]) lantern(x1, x0, 6, 30, GS + 14.5, 3.2)

  // shift to the outline's centroid
  const parts = [wall, trim, green, tile, roof, win]
  for (const p of parts) for (let i = 0; i < p.pos.length; i += 3) {
    p.pos[i] -= OX
    p.pos[i + 2] += OY // glTF z = -map y
  }
  return parts
}

const floodlit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.8)
const WALL = { ...finish('casino-render', 0xe3d3b0), floodlight: floodlit }
const TRIM = { ...finish('casino-trim', 0xf4ead6), floodlight: floodlit }
const GREEN = { ...finish('patina', 0x76a08a), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : 0.45) }
const TILE = finish('casino-tiles', 0xc8b47c)

async function main() {
  for (const D of [false, true]) {
    const [wall, trim, green, tile, roof, win] = build(D)
    await writeModel(D ? 'monaco-monte-carlo-casino.detail.glb' : 'monaco-monte-carlo-casino.glb', 'Monte Carlo Casino', [
      { part: wall, material: WALL },
      { part: trim, material: TRIM },
      { part: green, material: GREEN },
      { part: tile, material: TILE },
      { part: roof, material: PALETTE.roof },
      { part: win, material: PALETTE.window },
    ], D ? 40000 : 6500, D ? 1_500_000 : 250_000, { generator: 'generators/monaco-monte-carlo-casino.ts' })
  }
}

if (import.meta.main) await main()
