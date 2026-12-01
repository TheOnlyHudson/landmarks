/**
 * Montreal City Hall, Hôtel de Ville de Montréal (Henri-Maurice Perrault
 * and Alexander Cowper Hutchison, 1872–1878; rebuilt inside its walls by
 * Louis Parant after the 1922 fire, 1923–1926; restored 2019–2024) —
 * original procedural geometry, CC0-1.0. bun generators/montreal-city-hall.ts
 *
 * Map frame: bearing 299.2, so the long axis (min-area rectangle of OSM
 * way/20919180, 69.5 x 47.2 m) runs along x and the main front on rue
 * Notre-Dame Est (compass 119) is the model's -y face; the Champ-de-Mars
 * front is +y. Anchor -73.554140, 45.508825: area centroid of the outline.
 *
 * Identity: the Second Empire palace in grey limestone: five storeys under
 * steep grey mansards, the projecting corner pavilions with their own taller
 * mansards and tall chimney stacks, the central pavilion with its two-storey
 * columned porch, the clock stage with its pediment and the square belfry
 * lantern with a domed cap and tall finial.
 *
 * Plan: the OSM outline, drawn symmetric about x = 0 (OSM is a little
 * ragged): body x ±34.7, y -17.6..17.5; corner pavilions x ±22.5..34.7
 * projecting to y = -19.8 on the front and 0.8 m on the ends; the central
 * pavilion x ±7.3 to y = -21.0; the rear centre block x ±11.7 to y = 22.6.
 *
 * Heights. Mapterhorn (table below) falls about 5 m from rue Notre-Dame to
 * the Champ-de-Mars; y = 0 is the low rear, the front ground gF = G(0, -22).
 * Scaled from Pierre5018's square-on front photo of June 2024 (69.5 m wide
 * = 730 px, so 0.095 m/px, ground at 565 px): rusticated base storey to
 * gF+4.5, main entablature gF+17.5, attic cornice gF+21.8, mansard top
 * gF+29.5; corner pavilions to gF+23 with mansards to gF+31 and chimneys to
 * gF+36; central pavilion cornice gF+24, clock stage to gF+32.5 and its
 * pediment gF+34, lantern gF+34..39.5, cap to gF+44.5, finial gF+52.
 * Window counts per range read from the same photo. Estimated: the rear and
 * end window rhythm (from the Champ-de-Mars and Place Vauquelin photos).
 *
 * Colours: grey limestone from the 2024 photo; the mansards are the grey of
 * the restored roofs in 2024 (older photos, including Diliff's 2006 night
 * view, show green copper: the 1926 copper was replaced in the restoration).
 * Night: the stone is floodlit on all sides, windows lit.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Hôtel de Ville de Montréal, juin 2024.jpg, Pierre5018, CC BY 4.0
 *    https://commons.wikimedia.org/wiki/File:H%C3%B4tel_de_Ville_de_Montr%C3%A9al,_juin_2024.jpg
 *  - Montreal City Hall from Vauquelin Square.jpg, СССР, CC BY-SA 2.5 ca
 *  - Hotel de ville de Montreal 09.JPG, Jean Gagnon, CC BY-SA 3.0
 *  - Lieu historique national du Canada de l'Hôtel-de-Ville-de-Montréal 02,
 *    Mickael Pollard, CC BY-SA 2.0 (the Champ-de-Mars side)
 *  - Montreal City Hall Jan 2006.jpg, David Iliff, CC BY 2.5 (night)
 * Facts: Wikipedia (Montreal City Hall). OSM © OpenStreetMap contributors.
 *
 * Fix pass: the ring under the belfry's domed cap is closed on top, so
 * the cap and finial stand on it (they floated over an open 0.35 m
 * ring); the clock stage's lead top, hidden 0.1 m under its cornice's
 * top, is gone; the dormers' windows sit 5 cm off their faces (8 cm).
 *
 * Doubts: the roof colour after the 2019–2024 restoration rests on one
 * photo; the rear and end facades are simplified to the front's rhythm;
 * dormers are simple pedimented boxes; the porch columns are two tiers of
 * four.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cbox, flood, ground, grow, hip, ngon, ngonPrism, panel, qf, rect, roundArch, spire, tf, lathe, writeLod, type Rect, type Side } from './montreal-notre-dame-basilica'
import { column } from './dc-white-house'

const ID = 'montreal-city-hall'

/** Mapterhorn, tools/terrain.ts grid -73.554140 45.508825 50 10 --bearing 299.2 (rows z = -50..50, south +). */
const TERRAIN = [
  [1.0, 1.0, 1.1, 1.2, 1.2, 1.2, 1.2, 1.1, 0.9, 0.7, 0.0],
  [1.2, 1.2, 1.4, 1.4, 1.4, 1.4, 1.4, 1.4, 1.2, 0.9, 0.6],
  [4.2, 3.8, 2.0, 1.8, 2.1, 1.8, 1.8, 1.7, 1.4, 1.7, 1.4],
  [5.4, 5.2, 3.2, 3.4, 3.2, 2.7, 2.5, 2.5, 2.1, 2.5, 2.4],
  [5.4, 5.4, 5.1, 5.0, 4.4, 3.7, 3.4, 3.2, 3.1, 3.6, 3.4],
  [5.4, 5.5, 5.7, 6.1, 6.2, 6.2, 5.7, 5.2, 5.1, 4.8, 4.3],
  [5.5, 5.5, 5.9, 6.6, 6.8, 6.9, 6.7, 6.5, 5.7, 5.1, 5.2],
  [5.6, 5.7, 6.5, 7.3, 7.4, 8.2, 7.4, 7.5, 7.2, 6.0, 6.0],
  [5.6, 5.8, 6.1, 6.3, 6.5, 7.1, 6.9, 7.0, 7.1, 6.8, 6.8],
  [5.5, 5.7, 5.8, 6.0, 6.1, 6.3, 6.5, 6.7, 6.9, 7.0, 7.1],
  [5.4, 5.6, 5.7, 5.8, 5.8, 5.9, 6.7, 7.5, 7.6, 7.3, 7.2],
]
const G = ground(TERRAIN, 50, 10, 1.4)
const gF = Math.round(G(0, -24) * 10) / 10

type M = { stone: Part; trim: Part; roof: Part; win: Part; door: Part; dark: Part }

const XE = 34.7, YS = -17.6, YN = 17.5
const CP = 22.5 // corner pavilions from |x| = 22.5
const YP = -19.8 // corner pavilions' front
const XC = 7.3, YC = -21.0 // central pavilion

/** A row of round-headed windows centred on `cs`, one per storey band. */
function wins(m: M, side: Side, at: number, cs: number[], w: number, bands: [number, number][], g: (a: number) => number, round = true) {
  for (const c of cs) for (const [z0, z1] of bands) {
    const lo = Math.max(z0, g(c) + 0.9)
    if (z1 - lo < 1.2) continue
    if (round) roundArch(m.win, side, at, c - w / 2, c + w / 2, lo, z1, 0.05, 4)
    else panel(m.win, side, at, c - w / 2, c + w / 2, lo, z1, 0.05)
  }
}
const spread = (a0: number, a1: number, n: number) => Array.from({ length: n }, (_, k) => a0 + ((k + 0.5) * (a1 - a0)) / n)

/** A pedimented dormer on a mansard slope facing `side`, its face at `at`. */
function dormer(m: M, side: Side, at: number, c: number, z0: number, w = 1.8, h = 2.4) {
  const ns = side === 'n' || side === 's', sgn = side === 'n' || side === 'e' ? 1 : -1
  const d = 1.8
  const r = ns ? rect(c - w / 2, c + w / 2, Math.min(at, at - sgn * d), Math.max(at, at - sgn * d)) : rect(Math.min(at, at - sgn * d), Math.max(at, at - sgn * d), c - w / 2, c + w / 2)
  cbox(m.trim, r, z0, z0 + h, { top: m.roof })
  const P = (a: number, z: number, k: number): V3 => (ns ? [a, at + sgn * k, z] : [at + sgn * k, a, z])
  tf(m.trim, P(c - w / 2 - 0.15, z0 + h, 0.05), P(c + w / 2 + 0.15, z0 + h, 0.05), P(c, z0 + h + 0.9, 0.05), ns ? [0, sgn, 0] : [sgn, 0, 0])
  qf(m.roof, P(c - w / 2 - 0.15, z0 + h, 0.05), P(c, z0 + h + 0.9, 0.05), P(c, z0 + h + 0.9, -d), P(c - w / 2 - 0.15, z0 + h, -d), ns ? [-1, 0, 1] : [0, -1, 1])
  qf(m.roof, P(c + w / 2 + 0.15, z0 + h, 0.05), P(c, z0 + h + 0.9, 0.05), P(c, z0 + h + 0.9, -d), P(c + w / 2 + 0.15, z0 + h, -d), ns ? [1, 0, 1] : [0, 1, 1])
  roundArch(m.win, side, at, c - w / 2 + 0.35, c + w / 2 - 0.35, z0 + 0.3, z0 + h - 0.3, 0.05, 4)
}

function build(): M {
  const m: M = { stone: new Part(), trim: new Part(), roof: new Part(), win: new Part(), door: new Part(), dark: new Part() }
  const H = (k: number) => gF + k
  const BASE = H(4.5), ENT = H(17.5), ATTIC = H(21.8), MTOP = H(29.5)
  const PW = H(23), PTOP = H(32) // corner pavilions
  const CW = H(24)

  // ---- The main ranges: body block, attic and mansard.
  const BODY = rect(-CP, CP, YS, YN)
  cbox(m.stone, BODY, 0, ATTIC, { top: false })
  cbox(m.stone, rect(-XE, XE, YS + 2.2, YN - 2.2), 0, ATTIC, { top: false })
  for (const [z0, z1, d] of [[BASE - 0.4, BASE, 0.25], [ENT - 0.8, ENT, 0.45], [ATTIC - 0.5, ATTIC, 0.5]] as const) cbox(m.trim, grow(BODY, d), z0, z1, { top: true, bottom: true })
  hip(m.roof, grow(BODY, 0.2, 0.2), ATTIC, MTOP, 3.4, m.dark, 3.4)
  // rear centre block
  {
    const R = rect(-11.7, 11.7, YN - 1, 22.6)
    cbox(m.stone, R, 0, ATTIC, { top: false, c: 2.5 })
    hip(m.roof, grow(R, 0.2), ATTIC, MTOP - 1, 4.5, m.dark)
    wins(m, 'n', 22.6, spread(-9, 9, 5), 1.5, [[2.2, 5.0], [H(6), H(9.8)], [H(11.5), H(15.6)], [H(18.3), H(21.0)]], () => 0)
  }

  // facade windows on the ranges between the pavilions
  const bands: [number, number][] = [[H(0.9), H(3.9)], [H(6), H(10.2)], [H(11.6), H(16.0)], [H(18.3), H(21.0)]]
  const rearBands: [number, number][] = [[1.6, 4.6], ...bands]
  for (const s of [-1, 1]) {
    const a0 = s < 0 ? -CP : XC, a1 = s < 0 ? -XC : CP
    wins(m, 's', YS, spread(a0, a1, 5), 1.9, bands, (a) => G(a, YS))
    wins(m, 'n', YN, spread(s < 0 ? -CP : 11.7, s < 0 ? -11.7 : CP, 4), 1.9, rearBands, (a) => G(a, YN))
    for (const c of spread(a0, a1, 5)) { dormer(m, 's', YS + 0.45, c, ATTIC + 1.6); dormer(m, 'n', YN - 0.45, c, ATTIC + 1.6) }
    // pilasters between the bays, base to entablature
    for (let k = 0; k <= 5; k++) {
      const x = a0 + (k * (a1 - a0)) / 5
      block(m.trim, 's', YS, x - 0.35, x + 0.35, BASE, ENT - 0.8, 0.3)
    }
  }

  // ---- The corner pavilions.
  for (const s of [-1, 1] as const) {
    const P = s < 0 ? rect(-XE - 0.8, -CP, YP, YN + 0.4) : rect(CP, XE + 0.8, YP, YN + 0.4)
    cbox(m.stone, P, 0, PW, { top: false })
    for (const [z0, z1, d] of [[BASE - 0.4, BASE, 0.25], [ENT - 0.8, ENT, 0.45], [PW - 0.6, PW, 0.55]] as const) cbox(m.trim, grow(P, d), z0, z1, { top: true, bottom: true })
    hip(m.roof, grow(P, 0.3), PW, PTOP, 2.4, m.dark)
    // cresting rail on the flat top
    cbox(m.dark, grow(P, -2.4), PTOP, PTOP + 0.6, { top: true })
    // paired pilasters at the front corners and windows, 3 bays each face
    const cx = (P.x0 + P.x1) / 2
    for (const a of [P.x0 + 0.6, P.x1 - 0.6]) block(m.trim, 's', P.y0, a - 0.5, a + 0.5, BASE, ENT - 0.8, 0.35)
    wins(m, 's', P.y0, spread(P.x0 + 1.2, P.x1 - 1.2, 3), 1.6, ([...bands, [H(21.8), H(22.4)]] as [number, number][]).slice(0, 4), (a) => G(a, P.y0))
    wins(m, 'n', P.y1, spread(P.x0 + 1.2, P.x1 - 1.2, 3), 1.9, rearBands, (a) => G(a, P.y1))
    const end: Side = s < 0 ? 'w' : 'e', at = s < 0 ? P.x0 : P.x1
    wins(m, end, at, spread(P.y0 + 1, P.y1 - 1, 9), 1.9, rearBands, (a) => G(at, a))
    dormer(m, 's', P.y0 + 0.4, cx, PW + 1.0, 2.6, 3.0)
    dormer(m, 'n', P.y1 - 0.4, cx, PW + 1.0, 2.6, 3.0)
    dormer(m, end, at - s * 0.4, 0, PW + 1.0, 2.6, 3.0)
    // the tall chimney stacks on the pavilions' inner side
    const ch = rect(s * (CP + 1.0) - 1.0, s * (CP + 1.0) + 1.0, -9.5, -7.5)
    cbox(m.stone, ch, PW - 2, H(36), { top: m.dark, c: 0.2 })
    cbox(m.trim, grow(ch, 0.25), H(34.8), H(35.4), { top: true, bottom: true })
  }

  // ---- The central pavilion, its porch, the clock stage and the lantern.
  {
    const C = rect(-XC, XC, YC, YS + 2)
    cbox(m.stone, C, 0, CW, { top: false })
    for (const [z0, z1, d] of [[BASE - 0.4, BASE, 0.25], [ENT - 0.8, ENT, 0.45], [CW - 0.6, CW, 0.55]] as const) cbox(m.trim, grow(C, d), z0, z1, { top: true, bottom: true })
    hip(m.roof, grow(C, 0.3), CW, H(28), 2.5, m.dark)
    // the porch: two tiers of four columns before the door, a balcony between
    for (const x of [-3.9, -1.3, 1.3, 3.9]) {
      column(m.trim, x, YC - 1.6, 0.42, H(1.2), H(10.2), 8)
      column(m.trim, x, YC - 1.6, 0.36, H(11.0), H(17.0), 8)
    }
    cbox(m.trim, rect(-5.0, 5.0, YC - 2.4, YC), H(10.2), H(11.0), { top: true, bottom: true })
    cbox(m.trim, rect(-5.0, 5.0, YC - 2.4, YC), H(17.0), H(17.8), { top: true, bottom: true })
    // the porch's pediment
    tf(m.trim, [-5.2, YC - 2.4, H(17.8)], [5.2, YC - 2.4, H(17.8)], [0, YC - 2.4, H(20.2)], [0, -1, 0])
    qf(m.dark, [-5.2, YC - 2.4, H(17.8)], [0, YC - 2.4, H(20.2)], [0, YC, H(20.2)], [-5.2, YC, H(17.8)], [-1, 0, 2])
    qf(m.dark, [5.2, YC - 2.4, H(17.8)], [0, YC - 2.4, H(20.2)], [0, YC, H(20.2)], [5.2, YC, H(17.8)], [1, 0, 2])
    for (const x of [-XC + 0.5, XC - 0.5]) block(m.trim, 's', YC, x - 0.5, x + 0.5, BASE, CW - 0.6, 0.35)
    cbox(m.stone, rect(-5.0, 5.0, YC - 2.4, YC), gF - 0.4, H(1.2), { top: true }) // the porch platform
    roundArch(m.door, 's', YC, -1.5, 1.5, H(1.2), H(7.4), 0.06, 6)
    wins(m, 's', YC, [-5.6, 5.6], 1.4, bands, (a) => G(a, YC))
    wins(m, 's', YC, [-2.6, 0, 2.6], 1.4, [[H(11.6), H(16.0)], [H(18.3), H(21.6)]], () => 0)
    // the clock stage with its pediment
    const K = rect(-4.6, 4.6, YC + 0.4, YC + 6.4)
    cbox(m.stone, K, CW - 2, H(32.5), { top: false }) // the cornice's top closes it
    cbox(m.trim, grow(K, 0.35), H(32.0), H(32.6), { top: true, bottom: true })
    tf(m.trim, [K.x0 - 0.35, K.y0 - 0.35, H(32.6)], [K.x1 + 0.35, K.y0 - 0.35, H(32.6)], [0, K.y0 - 0.35, H(34.4)], [0, -1, 0])
    qf(m.dark, [K.x0 - 0.35, K.y0 - 0.35, H(32.6)], [0, K.y0 - 0.35, H(34.4)], [0, K.y1, H(34.4)], [K.x0 - 0.35, K.y1, H(32.6)], [-1, 0, 2])
    qf(m.dark, [K.x1 + 0.35, K.y0 - 0.35, H(32.6)], [0, K.y0 - 0.35, H(34.4)], [0, K.y1, H(34.4)], [K.x1 + 0.35, K.y1, H(32.6)], [1, 0, 2])
    tf(m.trim, [K.x0 - 0.35, K.y1, H(32.6)], [K.x1 + 0.35, K.y1, H(32.6)], [0, K.y1, H(34.4)], [0, 1, 0])
    const clock = ngon(0, 0, 1.25, 12, 0)
    for (let k = 0; k < 12; k++) {
      const a = clock[k], b = clock[(k + 1) % 12]
      tf(m.trim, [0, K.y0 - 0.06, H(29.3)], [a[0], K.y0 - 0.06, H(29.3) + a[1]], [b[0], K.y0 - 0.06, H(29.3) + b[1]], [0, -1, 0])
    }
    // the belfry lantern, its domed cap and finial
    const cy = (K.y0 + K.y1) / 2
    const L = rect(-2.3, 2.3, cy - 2.3, cy + 2.3)
    cbox(m.stone, grow(L, 0.4), H(32.5), H(34.2), { top: m.dark })
    cbox(m.stone, L, H(34.2), H(39.5), { top: false })
    for (const side of ['s', 'n', 'e', 'w'] as const) {
      const ns = side === 's' || side === 'n'
      const at = side === 's' ? L.y0 : side === 'n' ? L.y1 : side === 'e' ? L.x1 : L.x0
      const c = ns ? 0 : cy
      roundArch(m.win, side, at, c - 1.0, c + 1.0, H(35.0), H(38.6), 0.05, 4)
    }
    cbox(m.trim, grow(L, 0.35), H(39.3), H(39.9), { top: true, bottom: true }) // closed: the cap stands on it
    lathe(m.dark, 0, cy, [[2.65, H(39.9)], [2.4, H(41.0)], [1.8, H(42.6)], [0.9, H(44.0)], [0.4, H(44.5)], [0, H(44.6)]], 8, Math.PI / 8)
    ngonPrism(m.dark, 0, cy, 0.42, 6, H(44.4), H(46.0), { top: false })
    spire(m.dark, ngon(0, cy, 0.42, 6, H(46.0)), [0, cy, H(52)])
  }
  return m
}

const light = flood(1)
const materials = (m: M): Array<{ part: Part; material: MaterialSpec }> => [
  { part: m.stone, material: { ...finish('city-hall-limestone', 0xc3c2bc), floodlight: light } },
  { part: m.trim, material: { ...finish('city-hall-trim', 0xd9d8d2), floodlight: light } },
  { part: m.roof, material: finish('city-hall-mansard', 0x8f9296) },
  { part: m.dark, material: finish('city-hall-lead', 0x6e7176) },
  { part: m.win, material: PALETTE.window },
  { part: m.door, material: { ...PALETTE.entrance, color: 0x7a5a42 } },
]

if (import.meta.main) {
  await writeLod(`${ID}.glb`, 'Montreal City Hall', materials(build()), { height: gF + 52, anchor: [45.508825, -73.55414], bearing: 299.2 })
}
