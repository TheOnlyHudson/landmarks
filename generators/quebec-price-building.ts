/**
 * Price Building (Édifice Price), Quebec City (Ross and Macdonald, 1929–31) —
 * original procedural geometry, CC0-1.0. bun generators/quebec-price-building.ts
 *
 * Map frame: bearing 182, so the front on rue Sainte-Anne (facing the City
 * Hall gardens, north) is the model's -y face. Anchor -71.2080722,
 * 46.8129276: centroid of OSM way/27336877.
 *
 * Identity: the slender grey limestone Art Deco tower with strong piers and
 * recessed bays, arched windows at the top of the shaft, corner shoulders,
 * a narrower top stage and the steep copper hipped roof with its little
 * lantern and flagpole, on a five-storey podium.
 *
 * Plan: way/27336877 (the lot, 24 m on Sainte-Anne) for the podium; the
 * shaft (17 x 22 m), its setback and the top stage (11 x 16 m) measured from
 * Gabriel Picard's square-on front and Hayden Soloviev's side view.
 *
 * Heights: published roof height 82 m (Wikipedia; OSM height 82), taken as
 * the copper roof's ridge plus lantern; the rest scaled from the two
 * photos: front base 8.5, back wings 20, setback 43, shaft 56 (shoulders
 * 58.6), top stage 66, roof ridge 79 (steeper after review), lantern 82.5,
 * flagpole 87.5. Estimated: bay counts (4 by 5), the dormers.
 *
 * Ground: flat (Mapterhorn relief 1.3 m); elevation 0. tools/terrain.ts
 * check: ok, ok.
 *
 * Night: the shaft is floodlit and the copper roof lit (green in the
 * photos), windows glow.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Édifice Price 2024.jpg, Gabriel Picard, CC BY-SA 4.0 (north, front)
 *    https://commons.wikimedia.org/wiki/File:%C3%89difice_Price_2024.jpg
 *  - Édifice Price.jpg, Hayden Soloviev, CC BY 4.0 (west) https://commons.wikimedia.org/wiki/File:%C3%89difice_Price.jpg
 *  - Édifice Price above the City Hall gardens, Vieux-Québec.jpg, Wilfredor,
 *    CC BY-SA 4.0 (dusk, lit) https://commons.wikimedia.org/wiki/File:%C3%89difice_Price_above_the_City_Hall_gardens,_Vieux-Qu%C3%A9bec.jpg
 *  - Vieux-Québec - Vue aérienne 2024 (2).jpg, Gabriel Picard, CC BY-SA 4.0
 * Facts: Wikipedia "Price Building". OSM © OpenStreetMap contributors. No
 * look-only sources.
 *
 * Doubts: OSM's lot outline is simplified (a pentagon); the back wings and
 * the depth of the shaft are estimated; the roof height is ambiguous between
 * the two photos (the side view makes it about 10 % taller).
 *
 * Flicker pass: the ground storey's cladding is a solid block 0.1 m proud
 * with its windows 0.06 m off it (they sat 2 cm off a flat panel); on the
 * front it stops at the entrance frame, and the windows hidden behind that
 * frame or the shaft's proud face are left out; the lower shaft has no top
 * cap under the setback band's top.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cbox, grow, hip, qf, rect, tf } from './dc-white-house'
import { ngonPrism } from './dc-national-cathedral'
import { band, faces, farch, fblock, fpanel, polyHip, rectFace, rectRing, walls, writeModel, type Face, type XY } from './quebec-chateau-frontenac'

const ID = 'quebec-price-building'

// Plan: OSM way/27336877 turned to bearing 182, so the front on rue
// Sainte-Anne (facing the City Hall gardens, north) is the model's -y face.
const LOT: XY[] = [[-8.8, -15.2], [14.0, -15.9], [14.9, 3.1], [8.0, 11.3], [-7.9, 11.7]]
// Heights (see header): podium wings, the shaft with a slight setback,
// the narrower top stage, the copper hipped roof and its lantern.
const POD = 20, BASE = 8.5, SET = 43, SHAFT = 56, TOP = 66, ROOF = 79, LANTERN = 82.5
const SH1 = rect(-5.9, 11.1, -15.6, 6.6)
const SH2 = grow(SH1, -1.4)
const ST = rect(-2.4, 7.6, -12.3, 3.1)
/** The back half of the lot (the six-storey wings behind and beside the shaft). */
const BACK: XY[] = [[-8.5, -6], [14.5, -6], [14.9, 3.1], [8.0, 11.3], [-7.9, 11.7]]

type M = { stone: Part; trim: Part; roof: Part; win: Part; lit: Part; dark: Part }

/**
 * Art Deco bays: projecting stone piers between recessed bays, windows
 * grouped two storeys to a panel with a stone spandrel between groups.
 */
function deco(m: M, f: Face, z0: number, z1: number, nb: number, o: { arch?: number; storey?: number } = {}) {
  const st = o.storey ?? 3.4, mg = 0.9, span = f.len - 2 * mg, bw = span / nb
  for (let b = 0; b <= nb; b++) {
    const s = mg + b * bw
    fblock(m.trim, f, Math.max(0, s - 0.32), Math.min(f.len, s + 0.32), z0, z1 + 0.6, 0.35, true)
  }
  const ns = Math.max(1, Math.round((z1 - z0) / st))
  const h = (z1 - z0) / ns
  for (let b = 0; b < nb; b++) {
    const c = mg + (b + 0.5) * bw, w = Math.min(1.5, bw - 1.1)
    for (let s = 0; s < ns; s += 2) {
      const za = z0 + s * h + 0.6, zb = z0 + Math.min(ns, s + 2) * h - 0.6
      if (o.arch && s + 2 >= ns) farch(m.win, f, c - w / 2, c + w / 2, za, zb, 0.05, 5)
      else fpanel(m.win, f, c - w / 2, c + w / 2, za, zb, 0.05)
    }
  }
}

function build(): M {
  const m: M = { stone: new Part(), trim: new Part(), roof: new Part(), win: new Part(), lit: new Part(), dark: new Part() }
  // ---- Podium wings on the whole lot.
  // a two-storey stone base across the whole lot front, the shaft rising
  // straight out of it; six-storey wings fill the back of the lot
  walls(m.stone, LOT, 0, BASE)
  band(m.trim, LOT, 0.4, BASE - 0.7, BASE, false)
  polyHip(m.roof, LOT.map(([x, y]) => [x, y] as XY), BASE, BASE + 0.3, 0.4, m.dark)
  walls(m.stone, BACK, 0, POD)
  band(m.trim, BACK, 0.4, POD - 0.8, POD, false)
  polyHip(m.roof, BACK, POD, POD + 0.4, 0.4, m.dark)
  // the ground storey's stone cladding is a solid block 0.1 m proud with the
  // windows 0.06 m off it; on the front it stops at the entrance's frame (the
  // shaft's face crosses the lot's slanted front behind that frame)
  const ENT = [SH1.x0 + (SH1.x1 - SH1.x0) / 2 - 3.0, SH1.x0 + (SH1.x1 - SH1.x0) / 2 + 3.0]
  for (const f of faces(LOT)) {
    if (f.len < 4) continue
    const front = f.n[1] < -0.9, X = (s: number) => f.o[0] + f.u[0] * s
    const sE = front ? ENT.map((x) => (x - f.o[0]) / f.u[0]).sort((a, b) => a - b) : [f.len, f.len]
    fblock(m.trim, f, 0, sE[0], 0, 4.6, 0.1)
    if (sE[1] < f.len) fblock(m.trim, f, sE[1], f.len, 0, 4.6, 0.1)
    const nb = Math.max(1, Math.round((f.len - 2) / 3.4))
    for (let b = 0; b < nb; b++) {
      const c = 1 + (f.len - 2) * (b + 0.5) / nb
      // (none behind the entrance frame, or behind the shaft's face where it
      // stands proud of the lot's front)
      if (front && X(c) > SH1.x0 && Math.min(X(c - 0.7), X(c + 0.7)) < ENT[1]) continue
      fpanel(m.win, f, c - 0.7, c + 0.7, 1.0, 4.0, 0.16)
    }
  }
  for (const f of faces(BACK)) {
    if (f.len < 4 || f.n[1] < -0.9) continue
    const nb = Math.max(1, Math.round((f.len - 2) / 3.4))
    for (let b = 0; b < nb; b++) {
      const c = 1 + (f.len - 2) * (b + 0.5) / nb
      for (const [za, zb] of [[BASE + 0.8, 13.6], [14.4, POD - 1.4]]) fpanel(m.win, f, c - 0.7, c + 0.7, za, zb, 0.05)
    }
  }
  for (const f of faces(BACK)) if (f.n[1] < -0.9) {
    // the wings' front walls either side of the shaft
    for (const [a, b] of [[0.8, 1.9], [f.len - 6.2, f.len - 5.1]]) if (b < f.len) fpanel(m.win, f, a, b, BASE + 0.8, POD - 1.4, 0.05)
  }
  // ---- The shaft: to the small setback at 43 m, then to the shoulders at 56 m.
  cbox(m.stone, SH1, 0, SET, { top: false })
  cbox(m.stone, SH2, SET, SHAFT, { top: true })
  cbox(m.trim, grow(SH1, 0.15), SET - 0.5, SET, { top: true, bottom: true })
  for (const side of ['s', 'e', 'n', 'w'] as const) {
    const f1 = rectFace(SH1, side), f2 = rectFace(SH2, side)
    const nb = side === 's' || side === 'n' ? 4 : 5
    deco(m, f1, POD + 0.6, SET - 0.6, nb)
    deco(m, f2, SET + 0.4, SHAFT - 1.2, nb, { arch: 1 })
    if (side === 's') {
      // the arched entrance in the centre of the front, in a stone frame
      fpanel(m.trim, f1, f1.len / 2 - 3.0, f1.len / 2 + 3.0, 0, 8.5, 0.12)
      farch(m.lit, f1, f1.len / 2 - 2.0, f1.len / 2 + 2.0, 0.6, 7.6, 0.16, 6)
      deco(m, f1, BASE + 0.5, POD - 0.6, 4)
    } else if (side !== 'n') {
      deco(m, f1, BASE + 0.5, POD - 0.6, 5)
    }
  }
  // shoulders: stepped corner piers and pinnacles round the top of the shaft
  for (const [x, y] of [[SH2.x0, SH2.y0], [SH2.x1, SH2.y0], [SH2.x1, SH2.y1], [SH2.x0, SH2.y1]] as XY[]) {
    const sx = Math.sign(x - 2.6), sy = Math.sign(y + 4.5)
    cbox(m.trim, rect(x - (sx > 0 ? 2.6 : 0), x + (sx < 0 ? 2.6 : 0), y - (sy > 0 ? 2.6 : 0), y + (sy < 0 ? 2.6 : 0)), SHAFT, SHAFT + 2.6, { top: true, b: 0.3 })
  }
  cbox(m.trim, grow(SH2, 0.2), SHAFT - 0.4, SHAFT + 0.2, { top: false, bottom: true })
  // ---- The top stage, its cornice, the steep copper roof and the lantern.
  cbox(m.stone, ST, SHAFT, TOP, { top: false })
  cbox(m.trim, grow(ST, 0.5), TOP - 1.0, TOP, { top: false, bottom: true, b: 0.2 })
  for (const side of ['s', 'e', 'n', 'w'] as const) {
    const f = rectFace(ST, side)
    deco(m, f, SHAFT + 2.8, TOP - 1.2, side === 's' || side === 'n' ? 3 : 4)
  }
  const RR = grow(ST, 0.5)
  hip(m.roof, RR, TOP, ROOF, 5.3, m.roof, 7.8)
  // dormers: one small gabled dormer centred on each slope
  for (const side of ['s', 'e', 'n', 'w'] as const) {
    const F = rectFace(RR, side)
    const ins = side === 's' || side === 'n' ? 7.8 : 5.3
    const run = ins * 0.35, z = TOP + (ROOF - TOP) * 0.35
    const P = (s: number, zz: number, d: number): V3 => [F.o[0] + F.u[0] * s - F.n[0] * d, F.o[1] + F.u[1] * s - F.n[1] * d, zz]
    const c = F.len / 2
    const q = [P(c - 0.7, z, run), P(c + 0.7, z, run), P(c + 0.7, z + 1.6, run), P(c - 0.7, z + 1.6, run)]
    const nn: V3 = [F.n[0], F.n[1], 0]
    qf(m.roof, q[0], q[1], q[2], q[3], nn)
    tf(m.roof, q[3], q[2], P(c, z + 2.4, run), nn)
  }
  cbox(m.roof, rect(1.6, 3.6, -5.6, -3.6), ROOF - 0.5, LANTERN - 1.4, { top: false })
  hip(m.roof, rect(1.4, 3.8, -5.8, -3.4), LANTERN - 1.4, LANTERN, 1.15, m.roof)
  ngonPrism(m.dark, 2.6, -4.6, 0.08, 4, LANTERN, LANTERN + 5, { top: true })
  return m
}

const light = (p: V3, n: V3) => (n[2] > 0.6 ? 0.2 : p[2] > POD ? 1 : 0.5)

if (import.meta.main) {
  const m = build()
  await writeModel(`${ID}.glb`, 'Price Building (Édifice Price)', [
    { part: m.stone, material: { ...finish('price-limestone', 0xd8d1c2), floodlight: light } },
    { part: m.trim, material: { ...finish('price-trim', 0xe6dfd0), floodlight: light } },
    { part: m.roof, material: { ...finish('price-copper', 0x5d7a66), floodlight: (p, n) => (p[2] > TOP ? 0.7 : 0) } },
    { part: m.dark, material: PALETTE.roof },
    { part: m.win, material: PALETTE.window },
    { part: m.lit, material: PALETTE.entrance },
  ], { height: 87, anchor: [46.8129276, -71.2080722], bearing: 182 }, 5000, 250 * 1024)
}
