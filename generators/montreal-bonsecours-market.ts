/**
 * Bonsecours Market, Marché Bonsecours (William Footner, 1844–1847;
 * alterations by George Browne, 1860) — original procedural geometry,
 * CC0-1.0. bun generators/montreal-bonsecours-market.ts
 *
 * Map frame: bearing 108.4: the 163 m long axis (min-area rectangle of OSM
 * way/87389029) runs along x, the rue Saint-Paul front with the Doric
 * portico is the model's -y face (compass 288), the rue de la Commune /
 * river front is +y; +x is the south-west ("west") end. Anchor -73.551509,
 * 45.508941: area centroid of the outline.
 *
 * Identity: the long neoclassical greystone hall with its silver tin dome
 * on a windowed drum and open lantern, the six-column Greek Doric portico
 * under the dome on rue Saint-Paul, the pedimented end pavilions with their
 * columns in antis, the lower pavilions along both fronts, grey slate
 * roofs.
 *
 * Plan: the OSM outline, drawn symmetric about x = 0 and y = 0: the main
 * range x ±62.7, y ±9.8; the end pavilions x ±62.7..78, y ±12, and the end
 * porches x ±78..81.7, y ±9.8; the intermediate pavilions x ±29.4..42.6;
 * the portico x ±9.8 out to y = -13.3. The part way/207977352 (Le Cabaret
 * du Roy) is inside the outline and is replaced too.
 *
 * Heights. Mapterhorn (table below): the site falls 5.6 m from rue
 * Saint-Paul to the river side, so the river front shows one storey more;
 * y = 0 is the river side, the Saint-Paul street sP = G(0, -14). Scaled from
 * Daderot's frontal photo of the portico (CC0) with its columns as the ruler
 * (taken as 8 m, an estimate; no published heights found): columns sP..
 * sP+8, pediment to sP+13.5, the dome block's cornice sP+16, drum sP+16..
 * 24.5 (radius 6.2 from the drum's width, 12.2 m across), dome crown
 * sP+31, lantern to sP+35, mast to sP+42; range eaves sP+11 and ridge
 * sP+15; intermediate pavilions sP+12.5; end pavilions sP+15 with
 * pediments to sP+19 and their porches sP+10 with pediments to sP+14 (from
 * shankar s.'s view of the west end). Window rows per front from the photos.
 *
 * Colours: warm grey Montreal greystone, cream-painted portico columns and
 * pediment woodwork, dark grey slate roofs, the silver tin dome.
 * Night: the stone is floodlit softly, the dome strongly; windows lit.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Bonsecours Market - Montreal, Canada - DSC07369.jpg, Daderot, CC0
 *    https://commons.wikimedia.org/wiki/File:Bonsecours_Market_-_Montreal,_Canada_-_DSC07369.jpg
 *  - Marché Bonsecours.jpg, Gribeco, CC BY 2.5 (the river front)
 *  - Bonsecours Market 324.jpg, Wilfredor, CC BY-SA 4.0 (rue Saint-Paul)
 *  - Marche' Bonsecours Bonsecours Market (8391000865).jpg, shankar s., CC BY
 *    2.0 (west end); Marche Bonsecours - 01.jpg, Jeangagnon, CC BY-SA 4.0
 *    (east end)
 *  - Le marché Bonsecours1.jpg, The Cosmonaut, CC BY-SA 2.5 ca (dome)
 * Facts: Wikipedia (Bonsecours Market). OSM © OpenStreetMap contributors.
 *
 * Fix pass: the two trim rings under the drum and under the dome are
 * closed on top, so the drum and the dome stand on them (an open 0.25-
 * 0.5 m ring showed through, and the drum and dome floated); the centre
 * block's cornice is a ledge round its roof instead of a lid stacked on
 * it; the river door has no window panel behind it and sits 5 cm off the
 * wall; the portico doors stop under the string course.
 *
 * Doubts: no published heights, all scaled from photos with the column
 * height assumed; the end pavilions are drawn alike at both ends; window
 * counts are regularised; the roof plan has no aerial (hips assumed).
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cbox, flood, ground, grow, hip, lathe, ngonPrism, panel, qf, rect, roundArch, tf, writeLod, type Rect, type Side } from './montreal-notre-dame-basilica'
import { column } from './dc-white-house'

const ID = 'montreal-bonsecours-market'

/** Mapterhorn, tools/terrain.ts grid -73.551509 45.508941 90 10 --bearing 108.4, rows z = -30..30 (south +), x = -90..90. */
const TERRAIN = [
  [1.1, 0.9, 0.6, 0.4, 0.4, 0.3, 0.3, 0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.3, 0.3, 0.3, 0.4, 0.4],
  [1.8, 1.3, 0.8, 0.7, 0.6, 0.5, 0.5, 0.5, 0.4, 0.4, 0.4, 0.3, 0.3, 0.2, 0.2, 0.2, 0.1, 0.1, 0.1],
  [3.2, 1.9, 1.3, 1.1, 0.9, 1.1, 1.0, 0.9, 0.9, 1.0, 0.8, 0.7, 0.8, 0.7, 0.6, 0.7, 0.8, 0.7, 0.7],
  [4.5, 4.3, 3.8, 3.0, 3.1, 3.8, 3.7, 3.6, 3.4, 3.6, 3.4, 3.4, 3.3, 3.1, 3.0, 3.0, 3.1, 2.4, 2.0],
  [5.8, 5.9, 6.3, 5.4, 5.6, 6.4, 6.3, 6.4, 6.2, 6.3, 6.3, 6.2, 5.9, 5.7, 5.5, 5.3, 5.4, 4.0, 3.4],
  [6.7, 6.5, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.3, 6.2, 6.2, 6.0, 5.9, 5.7, 5.5, 5.3, 5.0, 4.7, 4.4],
  [7.1, 6.8, 6.7, 6.7, 6.5, 6.5, 6.5, 6.3, 6.4, 6.3, 6.1, 6.0, 5.8, 5.7, 5.5, 5.3, 5.1, 5.0, 4.7],
]
// The table spans x ±90 but z only ±30: `ground` reads it as a ±90 square,
// so y is shifted by 60 to land z = -30..30 on its rows.
const G0 = ground(TERRAIN.map((r) => r), 90, 10, 0.6)
const G = (x: number, y: number) => G0(x, y + 60)
const sP = Math.round(G(0, -14) * 10) / 10

type M = { stone: Part; trim: Part; roof: Part; tin: Part; win: Part; door: Part }

/** Windows on a face: one panel per bay and storey band, above the ground there. */
function bays(m: M, side: Side, at: number, a0: number, a1: number, n: number, w: number, bands: [number, number][], g: (a: number) => number, arch = false) {
  for (let k = 0; k < n; k++) {
    const c = a0 + ((k + 0.5) * (a1 - a0)) / n
    for (const [z0, z1] of bands) {
      const lo = Math.max(z0, g(c) + 0.8)
      if (z1 - lo < 1.2) continue
      if (arch) roundArch(m.win, side, at, c - w / 2, c + w / 2, lo, z1, 0.05, 4)
      else panel(m.win, side, at, c - w / 2, c + w / 2, lo, z1, 0.05)
    }
  }
}

/** A gable roof whose ridge runs along x, gables at both x ends. */
function gableX(m: M, r: Rect, z0: number, z1: number, ends = true) {
  const ym = (r.y0 + r.y1) / 2
  qf(m.roof, [r.x0, r.y0, z0], [r.x1, r.y0, z0], [r.x1, ym, z1], [r.x0, ym, z1], [0, -1, (r.y1 - r.y0) / 2 / (z1 - z0)])
  qf(m.roof, [r.x0, r.y1, z0], [r.x1, r.y1, z0], [r.x1, ym, z1], [r.x0, ym, z1], [0, 1, (r.y1 - r.y0) / 2 / (z1 - z0)])
  if (ends) {
    tf(m.stone, [r.x0, r.y0, z0], [r.x0, r.y1, z0], [r.x0, ym, z1], [-1, 0, 0])
    tf(m.stone, [r.x1, r.y0, z0], [r.x1, r.y1, z0], [r.x1, ym, z1], [1, 0, 0])
  }
}

function build(): M {
  const m: M = { stone: new Part(), trim: new Part(), roof: new Part(), tin: new Part(), win: new Part(), door: new Part() }
  const S = (k: number) => sP + k
  const EAVE = S(11), RIDGE = S(15)
  const bandsS: [number, number][] = [[S(0.9), S(3.6)], [S(4.6), S(7.0)], [S(8.0), S(10.2)]]
  const bandsN: [number, number][] = [[0.9, 3.8], ...bandsS]
  const gS = (x: number) => G(x, -9.8), gN = (x: number) => G(x, 9.8)

  // ---- The main range, in four runs between the pavilions and the centre.
  const RANGE = rect(-62.7, 62.7, -9.8, 9.8)
  cbox(m.stone, RANGE, 0, EAVE, { top: false })
  cbox(m.trim, grow(RANGE, 0.35), EAVE - 0.6, EAVE, { top: true, bottom: true })
  cbox(m.trim, grow(RANGE, 0.15), S(3.9), S(4.2), { top: true, bottom: true })
  hip(m.roof, grow(RANGE, 0.45), EAVE, RIDGE, 9.0, m.roof, 7.0)
  for (const [a0, a1] of [[-62.7, -42.6], [-29.4, -9.8], [9.8, 29.4], [42.6, 62.7]]) {
    const n = Math.round((a1 - a0) / 3.6)
    bays(m, 's', -9.8, a0 + 0.6, a1 - 0.6, n, 1.5, bandsS, gS)
    bays(m, 'n', 9.8, a0 + 0.6, a1 - 0.6, n, 1.5, bandsN, gN)
  }
  // chimneys on the ridge line, as in the photos
  for (const x of [-52, -20, 20, 52]) cbox(m.stone, rect(x - 0.8, x + 0.8, -0.7, 0.7), RIDGE - 1.5, RIDGE + 1.6, { top: m.roof })

  // ---- The intermediate pavilions.
  for (const s of [-1, 1]) {
    const P = s < 0 ? rect(-42.6, -29.4, -10.3, 12.0) : rect(29.4, 42.6, -10.3, 12.0)
    cbox(m.stone, P, 0, S(12.5), { top: false })
    cbox(m.trim, grow(P, 0.35), S(11.9), S(12.5), { top: true, bottom: true })
    hip(m.roof, grow(P, 0.4), S(12.5), S(16), 5.0)
    bays(m, 's', P.y0, P.x0 + 0.8, P.x1 - 0.8, 3, 1.5, bandsS, gS)
    bays(m, 'n', P.y1, P.x0 + 0.8, P.x1 - 0.8, 3, 1.5, bandsN, gN)
    for (const a of [P.x0 + 0.5, P.x1 - 0.5]) for (const [side, at] of [['s', P.y0], ['n', P.y1]] as [Side, number][]) block(m.trim, side, at, a - 0.5, a + 0.5, side === 's' ? S(0) : 0, S(11.9), 0.25)
  }

  // ---- The end pavilions and their porches (both ends alike).
  for (const s of [-1, 1] as const) {
    const P = s < 0 ? rect(-78, -62.7, -12, 12.1) : rect(62.7, 78, -12, 12.1)
    cbox(m.stone, P, 0, S(15), { top: false })
    cbox(m.trim, grow(P, 0.35), S(14.4), S(15), { top: true, bottom: true })
    gableX(m, grow(P, 0.3), S(15), S(19))
    bays(m, 's', P.y0, P.x0 + 1, P.x1 - 1, 4, 1.5, [...bandsS, [S(11.6), S(13.6)]], gS)
    bays(m, 'n', P.y1, P.x0 + 1, P.x1 - 1, 4, 1.5, [...bandsN, [S(11.6), S(13.6)]], gN)
    // the porch with its columns in antis and pediment
    const Q = s < 0 ? rect(-81.7, -78, -9.8, 9.8) : rect(78, 81.7, -9.8, 9.8)
    const xo = s < 0 ? Q.x0 : Q.x1, end: Side = s < 0 ? 'w' : 'e'
    cbox(m.stone, rect(Math.min(xo, xo - s * 3.7), Math.max(xo, xo - s * 3.7), -9.8, -6.6), 0, S(10), { top: false })
    cbox(m.stone, rect(Math.min(xo, xo - s * 3.7), Math.max(xo, xo - s * 3.7), 6.6, 9.8), 0, S(10), { top: false })
    cbox(m.stone, rect(Math.min(xo, xo - s * 3.7), Math.max(xo, xo - s * 3.7), -6.6, 6.6), S(8.2), S(10), { top: false, bottom: true })
    cbox(m.stone, rect(Math.min(xo - s * 3.0, xo - s * 3.7), Math.max(xo - s * 3.0, xo - s * 3.7), -6.6, 6.6), 0, S(8.2), { top: false })
    panel(m.door, end, xo - s * 3.0, -1.4, 1.4, S(0), S(4.2), 0.05)
    for (const y of [-2.2, 2.2]) column(m.trim, xo - s * 1.2, y, 0.55, S(0.3), S(8.2), 10)
    cbox(m.trim, grow(Q, 0.3), S(9.4), S(10), { top: false, bottom: true })
    const R = grow(Q, 0.3)
    qf(m.roof, [R.x0, R.y0, S(10)], [R.x1, R.y0, S(10)], [R.x1, 0, S(14)], [R.x0, 0, S(14)], [0, -1, 2.5])
    qf(m.roof, [R.x0, R.y1, S(10)], [R.x1, R.y1, S(10)], [R.x1, 0, S(14)], [R.x0, 0, S(14)], [0, 1, 2.5])
    tf(m.trim, [xo + s * 0.3, R.y0, S(10)], [xo + s * 0.3, R.y1, S(10)], [xo + s * 0.3, 0, S(14)], [s, 0, 0])
    bays(m, end, xo, -9.0, 9.0, 4, 1.4, [[1, 3.8]], (y) => G(xo, y))
    for (const y of [-8.2, 8.2]) panel(m.win, end, xo, y - 0.7, y + 0.7, S(5.0), S(7.4), 0.05)
  }

  // ---- The centre: the dome block, the Doric portico, the river pediment.
  {
    const C = rect(-9.8, 9.8, -9.8, 10.4)
    cbox(m.stone, C, 0, S(16), { top: m.roof })
    // cornice: its top is a ledge round the roof, not a second lid over it
    cbox(m.trim, grow(C, 0.4), S(15.3), S(16), { top: false, bottom: true })
    {
      const O = grow(C, 0.4), z = S(16)
      const i: V3[] = [[C.x0, C.y0, z], [C.x1, C.y0, z], [C.x1, C.y1, z], [C.x0, C.y1, z]]
      const o: V3[] = [[O.x0, O.y0, z], [O.x1, O.y0, z], [O.x1, O.y1, z], [O.x0, O.y1, z]]
      for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; qf(m.trim, o[k], o[j], i[j], i[k], [0, 0, 1]) }
    }
    // river-side pediment
    tf(m.trim, [-9.9, 10.8, S(11)], [9.9, 10.8, S(11)], [0, 10.8, S(14.6)], [0, 1, 0])
    cbox(m.trim, rect(-10.2, 10.2, 10.4, 10.8), S(10.4), S(11), { top: true, bottom: true })
    // (no window behind the river door: the centre bay's lowest band is left out)
    bays(m, 'n', 10.4, -8.6, 8.6, 5, 1.5, bandsN.slice(1), gN)
    bays(m, 'n', 10.4, -8.6, -1.72, 2, 1.5, bandsN.slice(0, 1), gN)
    bays(m, 'n', 10.4, 1.72, 8.6, 2, 1.5, bandsN.slice(0, 1), gN)
    roundArch(m.door, 'n', 10.4, -1.6, 1.6, 0.4, 4.6, 0.05, 6)
    // the portico: six Doric columns, entablature, pediment
    const Y0 = -13.3
    for (let k = 0; k < 6; k++) column(m.trim, -8.2 + k * 3.28, Y0 + 0.9, 0.55, S(0.3), S(8.0), 10)
    cbox(m.trim, rect(-9.8, 9.8, Y0, -9.8), S(8.0), S(9.8), { top: false, bottom: true })
    cbox(m.stone, rect(-9.9, 9.9, Y0 - 0.2, -9.8), S(-0.6), S(0.3), { top: true })
    tf(m.trim, [-9.9, Y0, S(9.8)], [9.9, Y0, S(9.8)], [0, Y0, S(13.5)], [0, -1, 0])
    qf(m.roof, [-10.1, Y0 - 0.2, S(9.8)], [0, Y0 - 0.2, S(13.6)], [0, -9.8, S(13.6)], [-10.1, -9.8, S(9.8)], [-1, 0, 2.7])
    qf(m.roof, [10.1, Y0 - 0.2, S(9.8)], [0, Y0 - 0.2, S(13.6)], [0, -9.8, S(13.6)], [10.1, -9.8, S(9.8)], [1, 0, 2.7])
    for (const x of [-4.9, 0, 4.9]) panel(m.door, 's', -9.8, x - 1.0, x + 1.0, S(0.3), S(3.8), 0.05) // under the string course
    bays(m, 's', -9.8, -8.6, 8.6, 5, 1.4, [[S(5.2), S(7.4)]], () => 0)
    // corner stacks on the dome block
    for (const x of [-8.3, 8.3]) cbox(m.stone, rect(x - 0.9, x + 0.9, -8.6, -6.8), S(16), S(17.6), { top: m.roof })
    // the drum, its windows and pilasters, the dome and the lantern
    const cy = 0.3, R = 7.6
    const D = (k: number) => S(16 + (k - 16) * 1.25)
    ngonPrism(m.stone, 0, cy, R + 0.3, 16, D(16), D(18.5), { top: false })
    ngonPrism(m.trim, 0, cy, R + 0.5, 16, D(18.3), D(18.8), { top: true, bottom: true }) // closed: the drum stands on it
    ngonPrism(m.trim, 0, cy, R, 16, D(18.8), D(24.2), { top: false })
    for (let k = 0; k < 16; k++) {
      if (k % 2) continue
      const a = ((k + 0.5) / 16) * 2 * Math.PI
      const nx = Math.cos(a), ny = Math.sin(a)
      const P = (u: number, z: number): V3 => [nx * (R * 0.98 + 0.04) - ny * u, cy + ny * (R * 0.98 + 0.04) + nx * u, z]
      const w = 0.75, z0 = D(19.6), z1 = D(23.2)
      qf(m.win, P(-w, z0), P(w, z0), P(w, z1 - w), P(-w, z1 - w), [nx, ny, 0])
      for (let j = 0; j < 4; j++) {
        const t0 = (Math.PI * j) / 4, t1 = (Math.PI * (j + 1)) / 4
        tf(m.win, P(0, z1 - w), P(w * Math.cos(t0), z1 - w + w * Math.sin(t0)), P(w * Math.cos(t1), z1 - w + w * Math.sin(t1)), [nx, ny, 0])
      }
    }
    ngonPrism(m.trim, 0, cy, R + 0.55, 16, D(24.2), D(24.9), { top: true, bottom: true }) // closed: the dome stands on it
    lathe(m.tin, 0, cy, [[R + 0.3, D(24.9)], [R + 0.1, D(25.6)], [R - 0.4, D(27.4)], [R - 1.5, D(29.1)], [R - 3.0, D(30.4)], [1.6, D(31.0)], [0, D(31.1)]], 16, Math.PI / 16)
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * 2 * Math.PI
      ngonPrism(m.trim, 1.25 * Math.cos(a), cy + 1.25 * Math.sin(a), 0.16, 4, D(31.0), D(33.6), { top: false })
    }
    ngonPrism(m.trim, 0, cy, 1.7, 12, D(30.6), D(31.1), { top: false, bottom: true })
    ngonPrism(m.trim, 0, cy, 1.55, 12, D(33.6), D(34.2), { top: true, bottom: true })
    lathe(m.tin, 0, cy, [[1.2, D(34.2)], [0.8, D(34.9)], [0.3, D(35.3)], [0, D(35.4)]], 12)
    ngonPrism(m.tin, 0, cy, 0.09, 4, D(35.3), D(42), { top: true })
  }
  return m
}

const stoneLight = (_p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : 0.55)
const materials = (m: M): Array<{ part: Part; material: MaterialSpec }> => [
  { part: m.stone, material: { ...finish('bonsecours-greystone', 0xb9b5ab), floodlight: stoneLight } },
  { part: m.trim, material: { ...finish('bonsecours-trim', 0xe2ddcf), floodlight: stoneLight } },
  { part: m.roof, material: finish('bonsecours-slate', 0x7f858b) },
  { part: m.tin, material: { ...finish('bonsecours-tin', 0xd6d9db, 0.5), floodlight: flood(1) } },
  { part: m.win, material: PALETTE.window },
  { part: m.door, material: { ...PALETTE.entrance, color: 0x6d6452 } },
]

if (import.meta.main) {
  await writeLod(`${ID}.glb`, 'Bonsecours Market', materials(build()), { height: sP + 42, anchor: [45.508941, -73.551509], bearing: 108.4 })
}
