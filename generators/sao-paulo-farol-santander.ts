/**
 * Farol Santander (Edifício Altino Arantes, the "Banespão"; Plínio
 * Botelho do Amaral for Camargo & Mesquita, 1939–1947), Rua João Brícola
 * 24, Centro, São Paulo: original procedural geometry, CC0-1.0, no
 * textures.
 *   bun generators/sao-paulo-farol-santander.ts
 *
 * Map frame, turned to the building: x across it (bearing 132°), y along
 * it (bearing 42°), z up, metres; origin on the lowest ground under the
 * footprint. Anchor = OSM way/191607149's Nominatim centre, lng
 * -46.6340991, lat -23.5457763. Bearing 42.
 *
 * Identity, in order: the pale, Empire State-like stepped tower; the
 * colonnaded loggia band two-thirds of the way up; the setbacks above it
 * — wings, a chamfered upper stage, the finned crown block; the glazed
 * lantern (the "farol") on the crown; the tall flag mast over it; the
 * granite base with its giant columns at the entrance.
 *
 * Evidence
 *  - Plan: OSM way/191607149 (building=yes, height 161, levels 40), the
 *    lot the tower stands on, 17 × 46 m; its parts: way/425691323 (130.37 m,
 *    10 × 22 m with chamfered corners: the crown), way/425691380 (107.14 m)
 *    and way/425691363 (111.39 m) at the wings' tops, way/425691378
 *    (47.47 m) the low wing at the south-west end.
 *  - Heights: 161.22 m to the top of the mast (pt.wikipedia "Edifício
 *    Altino Arantes"), 35 storeys. The crown block's top at 130.4 m is
 *    the OSM part's height. The rest was measured on f24, the close-up of
 *    the whole tower from the north-west, scaled between those two
 *    (18.7 px/m vertically at the top, 23 px/m across the main shaft,
 *    which is drawn 38 m long): the lantern 131.5–145 m and 5.8 m across;
 *    the crown block 15.6 m long and its fins from 115.6 m; the chamfered
 *    upper stage 24.4 m long, to 123.7 m; the wings to 105.4 m (OSM's
 *    107.1 and 111.4 agree); the loggia band 80.5–92 m; the mast 0.65 m
 *    thick. Widths across (x) are scaled from the OSM crown part's
 *    proportions (estimated).
 *  - The map's terrain here is Mapterhorn z12 only (z13–z15 404) and
 *    falls about 8 m across the lot to the north-east; y = 0 is the lowest
 *    ground; every height is over the ground at the tower's middle, which
 *    the terrain puts 5 m higher (estimated).
 *  - The base: f29 and f31, four storeys of pink-beige granite with giant
 *    columns at the entrance on Rua João Brícola. Drawn as a granite base
 *    14 m tall with tall window panels; the columns are left out.
 *  - Colour: the tower's white render (f24, f2, f61), the palette's
 *    stone; the base granite #d9c6b8 (f31).
 *  - Night: f60 shows the upper stages floodlit (red, in Santander's
 *    colour) and the windows lit. The upper stages, the crown and the
 *    lantern carry the floodlight attribute; the lantern glazing is
 *    `window`.
 *  - Photos (EVIDENCE):
 *    - f24 Dornicke, "Altino Arantes Building (cropped).jpg", public domain.
 *      https://commons.wikimedia.org/wiki/File:Altino_Arantes_Building_(cropped).jpg
 *    - f2 Donatas Dabravolskas, "Altino Arantes and Others 2.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Altino_Arantes_and_Others_2.jpg
 *    - f29 Hedestad, "Farol Santander (2021) 4.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Farol_Santander_(2021)_4.jpg
 *    - f31 Hedestad, "Farol Santander (2021) 1.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Farol_Santander_(2021)_1.jpg
 *    - f60 Donatas Dabravolskas, "Edifício Altino Arantes - São Paulo -
 *      20220725211300.jpg", CC BY-SA 4.0 (night).
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Altino_Arantes_-_S%C3%A3o_Paulo_-_20220725211300.jpg
 *    - f61 Webysther Nunes, "Webysther 20190306131041 - Edifício Altino
 *      Arantes.jpg", CC BY-SA 4.0 (aerial).
 *      https://commons.wikimedia.org/wiki/File:Webysther_20190306131041_-_Edif%C3%ADcio_Altino_Arantes.jpg
 *  No look-only sources. No commercial imagery. No lidar here.
 *
 * Invented or simplified: the punched windows are grouped three storeys
 * to a panel in each bay; the loggia's pilasters are drawn as plain proud
 * piers; the flag, the antennas and the dishes are left out; the crown's
 * fins are plain proud ribs. Doubts: the widths across the tower (x), which
 * no licensed photo shows square-on; the back (south-east) faces' window
 * rhythm, assumed the same as the front.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { gridGround } from './sao-paulo-copan'
import { type XY, capPoly, ccw, circle, edgePanels, prism, smoothWall, save, wall, type PanelOpts } from './atl-flatiron-building'

const ID = 'sao-paulo-farol-santander'
const NAME = 'Farol Santander'
const ANCHOR = { lng: -46.6340991, lat: -23.5457763 }
const BEARING = 42

/** OSM way/191607149, the lot, in the turned frame. */
const LOT: XY[] = [
  [-3.83, -27.43], [-7.82, -23.61], [-7.78, -21.22], [-7.48, -0.00], [-7.21, 19.11], [9.20, 13.30], [9.22, 11.44],
  [8.74, 10.67], [7.68, 10.23], [7.61, 8.11], [7.54, 5.54], [7.49, 3.71], [7.43, -6.04], [7.42, -8.40],
  [7.52, -14.92], [4.53, -17.57], [2.71, -17.51], [2.55, -20.15], [-1.59, -20.15], [-1.70, -21.31], [0.20, -23.56],
]

/** Mapterhorn z12 under the site in the turned frame (`terrain.ts grid --bearing 42`, 10 m steps, -30 to 30, rows +y to -y). */
const TERRAIN = [
  [6.4, 5.3, 4.2, 3.1, 2.0, 1.0, 0.0],
  [7.7, 7.1, 6.2, 5.3, 4.2, 3.3, 2.4],
  [9.3, 8.9, 8.2, 7.2, 6.4, 5.4, 4.3],
  [11.1, 10.7, 9.8, 8.9, 8.0, 6.9, 5.8],
  [12.7, 12.2, 11.4, 10.3, 9.1, 8.1, 6.9],
  [13.5, 13.1, 12.5, 11.1, 10.0, 8.4, 7.2],
  [13.7, 13.1, 12.3, 11.5, 9.7, 8.2, 7.0],
]
const RAW = gridGround(TERRAIN, 30, 10, 0)
const LOW = Math.min(...LOT.map(RAW))
const ground = (p: XY) => Math.max(0, RAW(p) - LOW)

const LIFT = 5
const Z = (h: number) => h + LIFT
const CY = -2 // the tower's middle, along y

/** A rectangle centred on the tower's axis with its corners cut by `c`, counter-clockwise. */
function cham(hx: number, hy: number, c: number, cy = CY): XY[] {
  return [[-hx + c, cy - hy], [hx - c, cy - hy], [hx, cy - hy + c], [hx, cy + hy - c], [hx - c, cy + hy], [-hx + c, cy + hy], [-hx, cy + hy - c], [-hx, cy - hy + c]]
}

const BAYS: PanelOpts = { group: 11.1, gap: 3.2, bay: 3.4, pier: 1.9, margin: 1.0, min: 3 }

function panelsOn(p: Part, ring: XY[], z0: number, z1: number, o: PanelOpts = BAYS) {
  for (let i = 0; i < ring.length; i++) edgePanels(p, ring[i], ring[(i + 1) % ring.length], z0, z1, o)
}

/** A proud vertical rib on the face at x = ±hx (side ±1), centred at y, from z0 to z1. */
function rib(p: Part, side: number, hx: number, y: number, w: number, d: number, z0: number, z1: number) {
  const x0 = side * hx, x1 = side * (hx + d)
  const r: XY[] = ccw([[x0, y - w / 2], [x1, y - w / 2], [x1, y + w / 2], [x0, y + w / 2]])
  prism(p, r, z0, z1, p, 0)
}

function build() {
  const stone = new Part(), granite = new Part(), win = new Part(), roof = new Part()

  // --- The lot: the granite base, then the low wings round the tower to 47 m.
  const lot = ccw(LOT)
  wall(granite, lot, 0, Z(14))
  for (let i = 0; i < lot.length; i++) {
    // the base's tall windows, from the street on each side (the lot falls to the north-east)
    const a = lot[i], b = lot[(i + 1) % lot.length], z0 = Math.max(Z(2), Math.max(ground(a), ground(b)) + 1)
    if (Z(12) - z0 >= 3) edgePanels(win, a, b, z0, Z(12), { group: 10, gap: 1.2, bay: 3.6, pier: 1.8, margin: 0.8, min: 3 })
  }
  prism(stone, lot, Z(14), Z(47.5), roof, 0.3)
  panelsOn(win, lot, Z(15), Z(46))

  // --- Tier A: the main shaft, to the loggia's cornice.
  const A = cham(7.4, 19, 1.2)
  prism(stone, A, Z(47), Z(92), roof, 0.4)
  panelsOn(win, A, Z(47.5), Z(80))
  // the loggia: a sill band, proud piers and a heavy cornice over the middle of the long faces
  for (const s of [-1, 1]) {
    const band = (z0: number, z1: number, d: number) => prism(stone, ccw([[s * 7.4, CY - 11.5], [s * (7.4 + d), CY - 11.5], [s * (7.4 + d), CY + 11.5], [s * 7.4, CY + 11.5]]), z0, z1, stone, 0.2)
    band(Z(80.5), Z(81.6), 0.9)
    band(Z(90.6), Z(92.4), 1.2)
    for (let k = 0; k < 9; k++) rib(stone, s, 7.4, CY - 10.6 + k * 2.65, 0.75, 0.6, Z(81.6), Z(90.6))
    for (let k = 0; k < 8; k++) {
      const y = CY - 9.3 + k * 2.65, x = s * 7.46
      win.quad(...(s > 0
        ? [[x, y - 0.8, Z(82.4)], [x, y + 0.8, Z(82.4)], [x, y + 0.8, Z(89.8)], [x, y - 0.8, Z(89.8)]]
        : [[x, y + 0.8, Z(82.4)], [x, y - 0.8, Z(82.4)], [x, y - 0.8, Z(89.8)], [x, y + 0.8, Z(89.8)]]) as [V3, V3, V3, V3])
    }
  }
  // the short faces keep their windows up through the loggia's height
  edgePanels(win, A[2], A[3], Z(81), Z(91.5), BAYS)
  edgePanels(win, A[6], A[7], Z(81), Z(91.5), BAYS)

  // --- Tier B: the wings, to 105.4 m.
  const B = cham(6.8, 17, 1.0)
  prism(stone, B, Z(92), Z(105.4), roof, 0.4)
  panelsOn(win, B, Z(92.5), Z(105))

  // --- Tier C: the chamfered upper stage, to 123.7 m.
  const C = cham(5.6, 12.2, 1.8)
  prism(stone, C, Z(105.4), Z(123.7), roof, 0.4)
  panelsOn(win, C, Z(105.8), Z(115.2), { ...BAYS, group: 9.4, gap: 2.2 })

  // --- The crown block, flush with tier C's long faces, to 130.4 m, with its fins.
  const D = cham(5.6, 7.8, 0.6)
  prism(stone, D, Z(123.7), Z(130.4), roof, 0.5)
  for (const s of [-1, 1]) for (let k = 0; k < 6; k++) rib(stone, s, 5.6, CY - 6.25 + k * 2.5, 0.7, 0.55, Z(115.6), Z(128.6))
  for (const s of [-1, 1]) for (let k = 0; k < 2; k++) {
    // on the short ends, two fins each
    const y0 = s > 0 ? CY + 7.8 : CY - 7.8 - 0.55, x = -1.4 + k * 2.8
    prism(stone, ccw([[x - 0.35, y0], [x + 0.35, y0], [x + 0.35, y0 + 0.55], [x - 0.35, y0 + 0.55]]), Z(123.7), Z(128.6), stone, 0)
  }

  // --- The lantern: plinth, glazed drum between piers, gallery, dome; the mast.
  const P = cham(3.4, 5.4, 0.5)
  prism(stone, P, Z(130.4), Z(131.6), roof, 0.2)
  const c: XY = [0, CY], R = 2.9
  smoothWall(stone, circle(c, R, 12), Z(131.6), Z(143.4))
  for (let k = 0; k < 12; k++) {
    const a0 = (k / 12) * 2 * Math.PI + 0.09, a1 = ((k + 1) / 12) * 2 * Math.PI - 0.09, r = R + 0.05
    for (const [z0, z1] of [[Z(132.3), Z(137.3)], [Z(138.0), Z(142.8)]]) {
      win.quad([c[0] + r * Math.cos(a0), c[1] + r * Math.sin(a0), z0], [c[0] + r * Math.cos(a1), c[1] + r * Math.sin(a1), z0], [c[0] + r * Math.cos(a1), c[1] + r * Math.sin(a1), z1], [c[0] + r * Math.cos(a0), c[1] + r * Math.sin(a0), z1])
    }
  }
  const gal = circle(c, R + 0.4, 12)
  wall(stone, gal, Z(143.4), Z(144.0))
  capPoly(stone, gal, Z(143.4), false)
  // the dome: a low cap from the gallery to the mast
  const rings = [0, 0.45, 0.8, 1].map((t) => circle(c, (R + 0.1) * Math.cos((t * Math.PI) / 2) + 0.35 * t, 12).map(([x, y]) => [x, y, Z(144.0) + 1.3 * Math.sin((t * Math.PI) / 2)] as V3))
  roof.loft(rings)
  roof.cap(rings[rings.length - 1], true)
  smoothWall(roof, circle(c, 0.33, 8), Z(145), Z(160.7))
  smoothWall(roof, circle(c, 0.5, 8), Z(160.7), Z(161.2))
  capPoly(roof, circle(c, 0.5, 8), Z(161.2), true)

  // Floodlit at night from the wings up (f60).
  const lit = (p: V3, n: V3) => (p[2] > Z(92) ? (n[2] > 0.7 ? 0.2 : 0.9) : 0)
  return [
    { part: stone, material: { ...PALETTE.stone, floodlight: lit } },
    { part: granite, material: finish('farol-granite', 0xd9c6b8) },
    { part: win, material: PALETTE.window },
    { part: roof, material: { ...PALETTE.roof, floodlight: lit } },
  ]
}

if (import.meta.main) await save(ID, NAME, build(), { anchor: ANCHOR, bearing: BEARING }, 6500)
