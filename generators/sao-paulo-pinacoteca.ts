/**
 * Pinacoteca do Estado de São Paulo — procedural, CC0-1.0, no textures.
 * bun generators/sao-paulo-pinacoteca.ts
 *
 * Frame: x across the building (model west faces the Jardim da Luz, model
 * east Avenida Tiradentes), y along it, z up, metres. Placed at bearing
 * 16.5°. Anchor -46.633915, -23.534289, the centre of the OSM outline
 * way/231110974 (height 20.1 m, Prefeitura survey), so the plan reads
 * symmetric about y = 0.
 *
 * Ramos de Azevedo and Domiciano Rossi's Liceu de Artes e Ofícios (1900),
 * left in bare brick when its dome was never built; three storeys round two
 * inner courts and a central hall, which Paulo Mendes da Rocha roofed in
 * steel and glass in 1998 (pt.wikipedia). From the outline in this frame:
 * - a 50 x 77 m block, x -26.6..23.2, y -38.3..38.6;
 * - corner pavilions about 10 x 12 m proud by ~0.8 m;
 * - the garden (west) front's central loggia, x -28.9..-26.6, y -14..14:
 *   two tiers of columns under a balcony, open bays behind, and a small
 *   pediment over the central door (photo p1);
 * - the Avenida Tiradentes (east) front's central pavilion, x 23.2..29.3,
 *   y -12.5..13, the original entrance under the planned dome.
 * Heights: 20.1 m to the parapet (OSM); storeys of about 6.5, 6.5 and 5.3 m
 * read off p1 against that height. The east pavilion's attic is ESTIMATED.
 *
 * Colours from p1, p3 and p5: warm red-brown brick everywhere, pale stone
 * window frames, cornice and balustrades, a grey flat roof with the glass
 * court roofs. Night: the brick is lit from the garden and the street.
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Pinacoteca de São Paulo, Brazil.jpg — Wilfredor, CC BY-SA 4.0
 *  p3 Pinacoteca do Estado de São Paulo (Lado oposto).jpg — Boaventuravinicius, CC BY-SA 4.0
 *  p4 2018-12-06 - Pinacoteca de São Paulo - 05.jpg — Oleg Yunakov, CC BY-SA 4.0 (inner court)
 *  p5 2023-01-07 Pinacoteca do Estado de São Paulo.jpg — Eugenio Hansen, OFS, CC BY-SA 4.0
 * Look-only sources: none. Doubts: no photo of the east (Avenida Tiradentes)
 * front was found under an open licence, so its pavilion follows the OSM
 * outline and the garden front's language; the court roofs are placed from
 * the plan description, not measured.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { box, cylinder, parapet as parapetWall, faces, fblock, fgable, finishModel, fpanel, ledge, rect, type Face, type Rect } from './sao-paulo-luz-kit'

const brick = new Part(), stone = new Part(), win = new Part(), roof = new Part(), glass = new Part()

const TOP = 18.3 // cornice
const PARAPET = 20.1

/** A window with a pale frame: frame panel, then the glass a little prouder. */
function framed(f: Face, s: number, w: number, z0: number, z1: number, d = 0.05) {
  fpanel(stone, f, s - w / 2 - 0.3, s + w / 2 + 0.3, z0 - 0.3, z1 + 0.4, d)
  fpanel(win, f, s - w / 2, s + w / 2, z0, z1, d + 0.04)
}
/** Three storeys of windows over s0..s1 in n bays. */
function bays(f: Face, s0: number, s1: number, n: number, ground = true) {
  const pitch = (s1 - s0) / n
  for (let i = 0; i < n; i++) {
    const s = s0 + pitch * (i + 0.5)
    if (ground) framed(f, s, 1.5, 1.8, 5.2)
    framed(f, s, 1.5, 8.0, 11.8)
    framed(f, s, 1.2, 14.9, 16.7)
  }
}
/** Ledges round a block: plinth, the two floor bands, cornice and parapet. */
function bands(r: Rect, top = TOP, parapet = PARAPET) {
  ledge(stone, r, 1.0, 0.25, 0.4)
  ledge(brick, r, 6.4, 0.25, 0.4)
  ledge(brick, r, 12.9, 0.25, 0.4)
  ledge(stone, r, top, 0.7, 1.0)
  parapetWall(brick, rect(r.x0 + 0.1, r.x1 - 0.1, r.y0 + 0.1, r.y1 - 0.1), top + 1.0, parapet)
}

// Core block.
const core = rect(-26.6, 23.2, -38.3, 38.6)
box(brick, core, 0, TOP, { top: false })
bands(core)
{
  const F = faces(core)
  // Long fronts between the corner pavilions (s from each face's start).
  bays(F.w, 12.2, 24.6, 3); bays(F.w, 53, 65, 3)
  bays(F.e, 12.2, 25.2, 3); bays(F.e, 51.6, 64.7, 3)
  // Short fronts between the pavilions.
  bays(F.n, 11, 38.8, 6); bays(F.s, 11, 38.8, 6)
}

// Corner pavilions, a little proud and a little taller.
for (const [x0, x1] of [[-27.4, -16.6], [12.8, 24.0]]) for (const [y0, y1] of [[-39.2, -26.9], [27.0, 39.4]]) {
  const r = rect(x0, x1, y0, y1)
  box(brick, r, 0, TOP + 0.6, { top: false })
  bands(r, TOP + 0.6, PARAPET + 0.9)
  const F = faces(r)
  for (const f of [F.n, F.s, F.e, F.w]) {
    const L = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1])
    bays(f, L / 2 - 3.4, L / 2 + 3.4, 2)
  }
}

// Flat roof with the glass court roofs and the central hall's skylight.
{
  const z = PARAPET - 0.9
  roof.cap([[-26.5, -38.2, z], [23.1, -38.2, z], [23.1, 38.5, z], [-26.5, 38.5, z]], true)
  for (const r of [rect(-14, 10.5, -28, -9), rect(-14, 10.5, 9, 28)]) {
    box(stone, r, z, z + 0.6)
    box(glass, rect(r.x0 + 0.3, r.x1 - 0.3, r.y0 + 0.3, r.y1 - 0.3), z + 0.6, z + 1.0)
  }
  box(stone, rect(-7.5, 4, -5.8, 5.8), z, z + 2.4)
  box(glass, rect(-7.1, 3.6, -5.4, 5.4), z + 2.4, z + 2.9)
}

// Garden front: the two-tier columned loggia with its balcony and pediment.
{
  const x0 = -28.9, x1 = -26.6, y0 = -14.2, y1 = 13.8
  box(stone, rect(x0, x1, y0, y1), 6.3, 6.9, { bottom: true })
  box(stone, rect(x0, x0 + 0.25, y0, y1), 6.9, 7.9)
  box(stone, rect(x0, x1, y0, y1), 12.8, 13.4, { bottom: true })
  box(brick, rect(x0, x1, y0, y1), 13.4, TOP)
  ledge(stone, rect(x0, x1, y0, y1), TOP, 0.6, 1.0, true)
  const n = 8
  for (let i = 0; i < n; i++) {
    const y = y0 + 0.8 + ((y1 - y0 - 1.6) * i) / (n - 1)
    cylinder(stone, x0 + 0.7, y, 0.42, 0, 6.3, 10)
    cylinder(stone, x0 + 0.7, y, 0.36, 7.9, 12.8, 10)
  }
  const back = faces(rect(x1 - 0.01, x1, y0, y1)).w
  for (let i = 0; i < 5; i++) {
    const s = 3 + i * 5.5
    fpanel(stone, back, s - 2.4, s + 2.4, 0.2, 6.3, 0.05)
    fpanel(stone, back, s - 2.4, s + 2.4, 6.9, 12.8, 0.05)
    fpanel(win, back, s - 0.8, s + 0.8, 0.4, 4.8, 0.1)
    fpanel(win, back, s - 0.8, s + 0.8, 7.9, 11.6, 0.1)
  }
  const F = faces(rect(x0, x1, y0, y1))
  for (let i = 0; i < 5; i++) framed(F.w, 3 + i * 5.5, 1.4, 14.2, 16.9)
  // The small pediment over the central garden door, at the balcony.
  fblock(stone, F.w, 11.5, 16.5, 5.2, 6.3, 0, 0.5)
  fgable(stone, F.w, 11.5, 16.5, 6.9, 1.4, 0, 0.5)
}

// Avenida Tiradentes front: the projecting central pavilion of the old entrance.
{
  const r = rect(23.2, 29.3, -12.5, 13.0)
  box(brick, r, 0, TOP + 0.6, { top: false })
  bands(r, TOP + 0.6, PARAPET + 0.9)
  roof.cap([[23.3, -12.4, PARAPET], [29.2, -12.4, PARAPET], [29.2, 12.9, PARAPET], [23.3, 12.9, PARAPET]], true)
  const F = faces(r)
  for (let i = 0; i < 3; i++) {
    const s = 6.5 + i * 6.25
    fpanel(stone, F.e, s - 1.9, s + 1.9, 0.6, 12.2, 0.05)
    fpanel(win, F.e, s - 1.5, s + 1.5, 1.0, 11.8, 0.09)
    framed(F.e, s, 1.4, 14.2, 16.9)
  }
  for (const f of [F.n, F.s]) bays(f, 0, 6.1, 1)
  fblock(stone, F.e, 4.5, 21, PARAPET + 0.9, PARAPET + 2.0, -0.4, 0.3)
  fgable(stone, F.e, 4.5, 21, PARAPET + 2.0, 2.6, -0.4, 0.3)
}

const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : Math.abs(n[0]) > 0.5 ? 0.75 : 0.45)
await finishModel('sao-paulo-pinacoteca', 'Pinacoteca do Estado de São Paulo', [
  { part: brick, material: { ...finish('pina-brick', 0xc6927a), floodlight: lit } },
  { part: stone, material: { ...finish('pina-stone', 0xe9dcc6), floodlight: lit } },
  { part: win, material: PALETTE.window },
  { part: roof, material: PALETTE.roof },
  { part: glass, material: PALETTE.glass },
], { bearing: 16.5, osm: 'way/231110974', footprint: [58.7, 78.6], height: 23 })
