/**
 * Estádio do Pacaembu, Estádio Municipal Paulo Machado de Carvalho (São
 * Paulo; Escritório Técnico Ramos de Azevedo, Severo & Villares, opened 27
 * April 1940; since 2024 Mercado Livre Arena Pacaembu) — procedural,
 * CC0-1.0, no textures.  bun generators/sao-paulo-pacaembu.ts
 *
 * Map frame: x east, y north, z up, metres, bearing 359 (the horseshoe's
 * arms, OSM grandstand way/420948329, run at 179). Anchor -46.6653,
 * -23.5478, the point the OSM was read about; the horseshoe's curve is to
 * the north (y 11-46) on Praça Charles Miller, its arms run south to
 * y -182..-189.
 *
 * Identity, in order: the horseshoe of open concrete stands sunk in the
 * Pacaembu valley, closed to the north and open to the south (OSM; ebert,
 * aerial from the north); the Art Deco facade on the curve, facing the
 * praça (ebert, gawiga: tall pale pilasters, glazing between); the
 * colonnade along the rim of the north curve and its two flag pylons
 * (peel030); the plain concrete band of concourse buildings round the back
 * of the arms (OSM building=stadium way/376316140).
 *
 * Plan, from OSM in this frame (fitted by hand): the stands follow a path
 * along the horseshoe, the arms straight and the curve an ellipse about
 * (4.5, -35): seat front half-axes 53.3 x 46.3 (x -48 / 58.5 on the arms,
 * y 11 at the north apex), back of the seats 79 x 76 (x -74 / 84, y 41),
 * the outer band to 87.5 x 81.2 (x -82 / 93, y 46). The west entrance wing
 * (x -106..-82, y -92..-74) is part of the same OSM way.
 *
 * Heights: ESTIMATED. The seats rise from 1.5 m to 16 m (peel030 shows the
 * north curve's stand about 40 rows deep under the colonnade); the band
 * behind the arms and the back of the north stand 17 m above the field;
 * the facade 12 m, its central portico 15 m (ebert), with a roof terrace
 * sloping up from the facade to the stand's back; the colonnade 4 m over the
 * rim; the flag pylons to 34 m (peel030: about twice the colonnade's
 * height above the rim). OSM's heights (8.46 m for the band, 3.03 m for
 * the grandstand) are measured from the slopes round it, not the field.
 *
 * Elevation 0: the field lies at the bottom of the valley, about level with
 * Praça Charles Miller (ebert, gawiga: the facade stands on the praça and
 * the field shows behind it at the same level); the map's terrain
 * (Mapterhorn z12) reads the field and the praça within 2 m of each other
 * and the hillsides 15-40 m up to the west and east, so the arms' outer
 * walls sink into the hills, as the real stands are cut into them.
 *
 * Colours: the 1940 facade is pale render (ebert, gawiga); the stands are
 * bare grey concrete here (peel012 and peel030, 2017, show green, yellow
 * and orange painted sectors, which the 2020-24 renovation is not known to
 * have kept); the glazing dark.
 *
 * terrain.ts check (z12): 2,700 of 21,500 m² of tops under the drawn
 * terrain, deepest 6.4 m, at the south ends of the arms and along the
 * arms' outer band, where the coarse terrain climbs the valley sides.
 * Kept true to the photos.
 *
 * Evidence (all EVIDENCE):
 *  - OSM: building=stadium way/376316140, grandstand way/420948329,
 *    leisure=stadium way/666148829 (Q655175), Museu do Futebol
 *    node/1770102280 under the north stands, Praça Charles Miller
 *    way/146401578.
 *  - Photos:
 *    - ebert: Carlos Ebert, "Pacaembu stadium" (Flickr 8705442229),
 *      CC BY 2.0: aerial from the north over the praça (2013, with the
 *      Tobogã still closing the south end).
 *      https://www.flickr.com/photos/42042512@N00/8705442229
 *    - peel012, peel030: Mike Peel, "Estádio do Pacaembu, Sao Paulo 2017
 *      012.jpg" and "030.jpg", CC BY-SA 4.0: the south end and the north
 *      curve with its colonnade and flag pylons.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Pacaembu,_Sao_Paulo_2017_030.jpg
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Pacaembu,_Sao_Paulo_2017_012.jpg
 *    - gawiga: Gawiga, "View from outside the Pacaembu Stadium.jpg",
 *      CC BY-SA 4.0: the praça from between the facade's pilasters.
 *      https://commons.wikimedia.org/wiki/File:View_from_outside_the_Pacaembu_Stadium.jpg
 *  - No lidar, NAIP or commercial imagery.
 *
 * Not modelled: the building that replaced the Tobogã at the south end in
 * the 2020-24 renovation. OSM doesn't map it and no open photo of it was
 * found, so the south end is left open, as the 1940 horseshoe was. Also
 * simplified: one smooth rake for the stands; the facade's pilasters and
 * glazing as a band of tall slate panels; the stairs, the players' tunnel
 * and the scoreboard left out. Doubts: every height; the stands' colours
 * after the renovation; the south end; the west entrance wing's 30 m, which
 * rests on the map's coarse terrain for the hillside street's level.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { face, strip, nrm3, rayHit } from './seoul-world-cup-stadium'
import { beam } from './sao-paulo-morumbis'

const CX = 4.5, CY = -35, Y_END = -182
/** Radii (x, y) of the curve and the arms' offsets, at fraction f across the section (0 seat front .. 1 seat back .. BAND outer). */
const RX = (f: number) => 53.3 + (79 - 53.3) * f
const RY = (f: number) => 46.3 + (76 - 46.3) * f
const BAND_F = (87.5 - 53.3) / (79 - 53.3) // the band's outer face, in the same f

/**
 * A point on the horseshoe: s runs 0..1 along the east arm (from its south
 * end north), round the curve, and down the west arm; f across it.
 */
function H(s: number, f: number, z: number): V3 {
  const armLen = CY - Y_END, curveLen = Math.PI * 60, total = 2 * armLen + curveLen
  const u = s * total
  const rx = RX(f), ry = RY(f)
  if (u <= armLen) return [CX + rx, Y_END + u, z]
  if (u >= armLen + curveLen) return [CX - rx, CY - (u - armLen - curveLen), z]
  const t = ((u - armLen) / curveLen) * Math.PI
  return [CX + rx * Math.cos(t), CY + ry * Math.sin(t), z]
}
/** Outward horizontal normal at s. */
function Hn(s: number): V3 {
  const a = H(s - 1e-4, 0.5, 0), b = H(s + 1e-4, 0.5, 0)
  return nrm3([b[1] - a[1], -(b[0] - a[0]), 0])
}

export function build() {
  const concrete = new Part(), render = new Part(), dark = new Part(), seats = new Part()
  const armN = 8, curveN = 28
  const armLen = CY - Y_END, curveLen = Math.PI * 60, total = 2 * armLen + curveLen
  const ss = [
    ...Array.from({ length: armN }, (_, i) => (i / armN) * (armLen / total)),
    ...Array.from({ length: curveN }, (_, i) => (armLen + (i / curveN) * curveLen) / total),
    ...Array.from({ length: armN + 1 }, (_, i) => (armLen + curveLen + (i / armN) * armLen) / total),
  ]
  const row = (f: number, z: number) => ss.map((s) => H(s, f, z))
  /** Outward hint: across the arms below the curve's centre, radial about it above. */
  const OUT = (q: V3): V3 => (q[1] < CY ? [Math.sign(q[0] - CX), 0, 0] : nrm3([(q[0] - CX) / RX(0.5) ** 2, (q[1] - CY) / RY(0.5) ** 2, 0]))
  const IN = (q: V3): V3 => { const o = OUT(q); return [-o[0], -o[1], 0] }

  // --- Pitch wall and the single rake of seats.
  strip(dark, row(0, 0), row(0, 1.5), IN, false, true)
  strip(seats, row(0, 1.5), row(1, 16), (q) => { const i = IN(q); return [i[0] * 0.5, i[1] * 0.5, 1] }, false)
  // --- Stairways down the rake every 12 m or so (peel030, peel012: pale stairs between the seat blocks).
  {
    const nA = Math.round(total / 12), dS = 0.6 / total
    for (let k = 1; k < nA; k++) {
      const sk = k / nA
      const q = (s: number, f: number) => { const p = H(s, f, 1.5 + (16 - 1.5) * f); return [p[0], p[1], p[2] + 0.1] as V3 }
      face(concrete, [q(sk - dS, 0.03), q(sk + dS, 0.03), q(sk + dS, 0.97), q(sk - dS, 0.97)], [0, 0, 1])
    }
  }

  // --- The band: a flat-roofed concourse building behind the arms, its walls to the field's level.
  strip(concrete, row(1, 16), row(1, 17), IN, false, true)
  const c0 = armLen / total, c1 = (armLen + curveLen) / total
  const armRow = (f: number, z: number, east: boolean) => ss.filter((x) => (east ? x <= c0 + 1e-6 : x >= c1 - 1e-6)).map((x) => H(x, f, z))
  for (const east of [true, false]) {
    strip(concrete, armRow(1, 17, east), armRow(BAND_F, 17, east), () => [0, 0, 1], false, true)
    strip(concrete, armRow(BAND_F, 0, east), armRow(BAND_F, 17, east), OUT, false, true)
  }
  // the arms' south ends: walls closing the stands' section
  for (const s of [0, 1]) {
    const prof: Array<[number, number]> = [[0, 0], [0, 1.5], [1, 16], [1, 17], [BAND_F, 17], [BAND_F, 0]]
    face(concrete, prof.map(([f, z]) => H(s, f, z)), [0, -1, 0])
  }

  // --- The facade building on Praça Charles Miller: between the curved back of the north stand and the
  // OSM front (a segmental arc between two short straight wings at y 17), and down the arms to y -35.
  const FRONT: Array<[number, number]> = [[93, -60], [93, 17.1], [76.5, 17.2], [66.2, 21.4], [57.1, 29.2], [49.6, 34.2], [41.6, 38.3],
    [33.3, 41.7], [24.6, 44.1], [15.8, 45.6], [6.8, 46.2], [-2.2, 45.8], [-11.1, 44.6], [-19.8, 42.4], [-28.2, 39.3], [-36.3, 35.3],
    [-43.9, 30.6], [-51.0, 25.0], [-55.0, 21.4], [-65.9, 17.1], [-82.2, 17.1], [-82.2, -60]]
  const fm = 30
  const fts = Array.from({ length: fm + 1 }, (_, i) => (i / fm) * Math.PI)
  const back = fts.map((t) => [CX + RX(1) * Math.cos(t), CY + RY(1) * Math.sin(t)] as [number, number])
  const front = back.map(([x, y]) => {
    const phi = Math.atan2(y - CY, x - CX)
    const r = rayHit(FRONT.map(([fx, fy]) => [fx - CX, fy - CY] as [number, number]), phi)
    return [CX + r * Math.cos(phi), CY + r * Math.sin(phi)] as [number, number]
  })
  const ZF = 12, ZP = 15 // facade top; the central portico's top
  const portico = (x: number) => Math.abs(x - 4.5) < 14
  const zTop = (x: number) => (portico(x) ? ZP : ZF)
  const v3 = (p: [number, number], z: number): V3 => [p[0], p[1], z]
  for (let i = 0; i < fm; i++) {
    const zt = zTop((front[i][0] + front[i + 1][0]) / 2)
    // roof terrace from the stand's back (17 m) down to the facade's top, and the facade itself
    face(concrete, [v3(back[i], 17), v3(back[i + 1], 17), v3(front[i + 1], zt), v3(front[i], zt)], [0, 0, 1])
    const fa = front[i], fb = front[i + 1]
    const nrm: V3 = [fb[1] - fa[1], -(fb[0] - fa[0]), 0]
    face(render, [v3(fa, 0), v3(fb, 0), v3(fb, zt), v3(fa, zt)], nrm)
    // tall glazed openings between the pilasters
    const o = nrm3(nrm), L = (t: number, z: number): V3 => [fa[0] + (fb[0] - fa[0]) * t + o[0] * 0.06, fa[1] + (fb[1] - fa[1]) * t + o[1] * 0.06, z]
    if (Math.hypot(fb[0] - fa[0], fb[1] - fa[1]) > 3) face(dark, [L(0.22, 1.5), L(0.78, 1.5), L(0.78, zt - 3), L(0.22, zt - 3)], nrm)
  }
  // the portico's side walls where it steps up from the facade
  for (let i = 0; i < fm; i++) {
    const pa = portico((front[i][0] + front[i + 1][0]) / 2), pb = i + 1 < fm && portico((front[i + 1][0] + front[i + 2][0]) / 2)
    if (pa !== pb && i + 1 < fm) {
      // the wedge between the two terrace slopes: the facade's top, the portico's top, the stand's back
      const f = front[i + 1], k = back[i + 1]
      face(render, [v3(f, ZF), v3(f, ZP), v3(k, 17)], [front[i + 1][0] - 4.5 > 0 ? 1 : -1, 0, 0])
    }
  }

  // --- The rim colonnade over the north curve: columns and a lintel, and the two flag pylons.
  // (on the stand's back edge, a metre behind the last row)
  const rimF = 1.05
  const fs = ss.filter((x) => x >= c0 - 1e-6 && x <= c1 + 1e-6)
  for (let i = 0; i < fs.length; i += 1) {
    const p = H(fs[i], rimF, 17)
    beam(render, [p, [p[0], p[1], 21]], 0.8, 0.8, Hn(fs[i]))
  }
  const lintel = fs.map((s) => H(s, rimF, 21.4))
  beam(render, lintel, 1.4, 0.9, [0, 0, 1])
  for (const s of [c0 + 0.34 * (c1 - c0), c0 + 0.66 * (c1 - c0)]) {
    const p = H(s, rimF, 17)
    beam(concrete, [p, [p[0], p[1], 34]], 1.6, 1.6, Hn(s))
  }

  // --- The west entrance wing, up on the hillside street: the map's terrain puts that street 22-24 m above
  // the field, and OSM's 8.46 m for the building is from it, so its top is at 30 m and its walls run down
  // into the hill.
  const wing: Array<[number, number]> = [[-106.5, -90.2], [-82, -90.2], [-82, -74.2], [-106.5, -74.2]]
  const zw = 30
  for (let i = 0; i < 4; i++) {
    const [ax, ay] = wing[i], [bx, by] = wing[(i + 1) % 4]
    face(render, [[ax, ay, 0], [bx, by, 0], [bx, by, zw], [ax, ay, zw]], [by - ay, -(bx - ax), 0])
  }
  face(concrete, wing.map(([x, y]) => [x, y, zw] as V3), [0, 0, 1])

  const lit = (_p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : 0.7)
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: concrete, material: finish('pacaembu-concrete', 0xc9c6be) },
    { part: render, material: { ...finish('pacaembu-render', 0xece2cf), floodlight: lit } },
    { part: dark, material: { ...PALETTE.window, color: 0x67737c } },
    { part: seats, material: finish('pacaembu-stand', 0xb4b1aa) },
  ]
  return parts
}

if (import.meta.main) {
  const parts = build()
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  if (triangles > 6500) throw new Error(`triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Estádio do Pacaembu', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
    bearing: 359, elevation: 0, height: 34,
  })
  if (glb.length > 250_000) throw new Error(`size budget exceeded: ${glb.length}`)
  const out = new URL('../models/sao-paulo-pacaembu.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
