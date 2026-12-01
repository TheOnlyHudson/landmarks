/**
 * Museu Paulista (Museu do Ipiranga), São Paulo — procedural, CC0-1.0, no
 * textures. bun generators/sao-paulo-museu-paulista.ts
 *
 * Frame: x along the 123 m front (model east), y across it, the garden
 * front and its portico facing +y; placed at bearing 355, so the front
 * faces 355° (the gardens and the Monumento à Independência). Anchor
 * -46.60972, -23.58556, the middle of the OSM outline way/166784137.
 *
 * Tommaso Gaudenzio Bezzi's palace (1885-90), restored and reopened in
 * 2022. pt.wikipedia: 123 m long, 16 m deep. Plan from the OSM outline and
 * its 66 building:parts (relations 11191986/7), in this frame:
 * - end pavilions x ±44.6..61.5, y -11.0..6.2, 17.2 m, a low pyramidal
 *   lantern on each (OSM 17.7);
 * - wings x ±21.3..44.6, y -10.1..5.3, 13 m;
 * - flanking sections x ±12.5..21.3, y -11.6..6.8, 17.7 m;
 * - the central block x -12.5..13, y -11.6..6.8, its attic to 20.7-21 m;
 * - the front pavilion y 6.8..12.8 and the portico y 12.7..16.7: a 7 m
 *   arcaded base, eight columns (OSM parts, 14 m) on the upper storey, the
 *   entablature to ~17.5 m and a pediment;
 * - the rear pavilion y -20.6..-11.6, gabled to 18.7 m.
 * Heights read off p3 against the OSM wing and pavilion heights: wings
 * 13.4, pavilions 17.2, entablature 17, pediment apex 20.2, attic 21.5 m.
 * The window rhythm (arched ground floor, arched loggia on the wings, square
 * windows and oculi in the centre) is from p1-p3; the rear front from p4 and
 * the plan only (ESTIMATED).
 *
 * Colours from p1-p3: ochre render with cream columns, cornices and
 * balustrades, a grey roof. Night: the facade is floodlit.
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Museu do Ipiranga 2018 001.jpg — Mike Peel, CC BY-SA 4.0
 *  p2 Museu do Ipiranga em outubro de 2026.jpg — Boaventuravinicius, CC BY-SA 3.0
 *  p3 Museu do Ipiranga, São Paulo (SP).jpg — Marcos Elias de Oliveira Júnior, CC0
 *  p4 Visão lateral do Museu do Ipiranga.jpg — Enohlar, CC0
 *  p5 Museu do Ipiranga - 17-09-22.jpg — Lia Ximenes, CC BY-SA 4.0
 * Look-only sources: none. Doubts: the rear (south) front and the roofs are
 * not seen in any photo found; balustrade statues and urns are left out.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bbox, box, faces, farch, fblock, fgable, finishModel, flen as len, fpanel, ledge, parapet, rect, type Face, type Rect } from './sao-paulo-ipiranga-west-kit'

const wall = new Part(), trim = new Part(), win = new Part(), roof = new Part()

const PLINTH = 1.8 // the raised basement the palace stands on
const sym = (x0: number, x1: number, y0: number, y1: number): Rect[] => [rect(x0, x1, y0, y1), rect(-x1, -x0, y0, y1)]

/** A cornice, balustrade and roof over a block. */
function top(r: Rect, z: number, bal = 1.1) {
  ledge(trim, r, z - 0.9, 0.55, 0.9)
  parapet(trim, rect(r.x0 + 0.1, r.x1 - 0.1, r.y0 + 0.1, r.y1 - 0.1), z, z + bal, 0.35)
  box(roof, rect(r.x0 + 0.4, r.x1 - 0.4, r.y0 + 0.4, r.y1 - 0.4), z - 0.5, z + 0.1, { top: true })
}
/** Plinth and string course round a block. */
function base(r: Rect, z1: number, course = 7.0) {
  box(wall, r, 0, z1, { top: false })
  ledge(trim, r, 0, 0.25, PLINTH)
  ledge(trim, r, course, 0.2, 0.45)
}
/** A window with a cream frame. */
function framed(f: Face, s: number, w: number, z0: number, z1: number, arch = false) {
  if (arch) {
    farch(trim, f, s, w + 0.7, z0 - 0.3, z1 - w / 2, 0.04, 6)
    farch(win, f, s, w, z0, z1 - w / 2, 0.09, 6)
  } else {
    fpanel(trim, f, s - w / 2 - 0.35, s + w / 2 + 0.35, z0 - 0.35, z1 + 0.35, 0.04)
    fpanel(win, f, s - w / 2, s + w / 2, z0, z1, 0.09)
  }
}
/** n bays across a face between s0 and s1. */
function bays(f: Face, s0: number, s1: number, n: number, fn: (s: number) => void) {
  const p = (s1 - s0) / n
  for (let i = 0; i < n; i++) fn(s0 + p * (i + 0.5))
}

// Wings: two storeys, arched windows below, the arched loggia above.
for (const r of sym(21.3, 44.6, -10.1, 5.3)) {
  base(r, 12.3)
  top(r, 12.3)
  const F = faces(r)
  for (const f of [F.n, F.s]) bays(f, 0.6, len(f) - 0.6, 6, (s) => {
    framed(f, s, 1.7, PLINTH + 0.9, 6.3, true)
    framed(f, s, 2.1, 7.9, 11.6, true)
  })
}

// End pavilions: three storeys of windows, cornice, balustrade and a low lantern roof.
for (const r of sym(44.6, 61.5, -11.0, 6.2)) {
  base(r, 16.2)
  top(r, 16.2)
  const F = faces(r)
  for (const f of [F.n, F.s, F.e, F.w]) {
    const L = len(f)
    if ((f === F.w && r.x0 > 0) || (f === F.e && r.x0 < 0)) continue // against the wing
    bays(f, 1.5, L - 1.5, 4, (s) => {
      framed(f, s, 1.5, PLINTH + 1.0, 5.8, true)
      framed(f, s, 1.6, 8.0, 11.2)
      fpanel(win, f, s - 0.6, s + 0.6, 13.0, 14.5, 0.09)
    })
    // Corner pilasters.
    for (const s of [0.9, L - 0.9]) fblock(trim, f, s - 0.7, s + 0.7, PLINTH, 15.3, 0, 0.18, { top: false })
  }
  const cx = (r.x0 + r.x1) / 2, cy = (r.y0 + r.y1) / 2
  // Pyramidal lantern roof (OSM 17.7 over the parapet).
  const q = rect(cx - 3.4, cx + 3.4, cy - 3.3, cy + 3.3), z = 16.3
  box(roof, q, z, z + 1.0, { top: false })
  const c: V3 = [cx, cy, z + 2.6]
  const k: V3[] = [[q.x0, q.y0, z + 1.0], [q.x1, q.y0, z + 1.0], [q.x1, q.y1, z + 1.0], [q.x0, q.y1, z + 1.0]]
  for (let i = 0; i < 4; i++) roof.tri(k[i], k[(i + 1) % 4], c)
}

// Flanking sections of the centre.
for (const r of sym(12.5, 21.3, -11.6, 6.8)) {
  base(r, 16.8)
  top(r, 16.8, 0.9)
  const F = faces(r)
  for (const f of [F.n, F.s]) {
    const L = len(f)
    bays(f, 1.0, L - 1.0, 2, (s) => {
      framed(f, s, 1.6, PLINTH + 0.9, 6.0, true)
      framed(f, s, 1.6, 8.3, 12.6)
      fpanel(trim, f, s - 0.95, s + 0.95, 13.4, 14.0, 0.06)
    })
    for (const s of [0.6, L - 0.6]) fblock(trim, f, s - 0.6, s + 0.6, PLINTH, 15.9, 0, 0.18, { top: false })
  }
}

// Central block with the attic.
{
  const r = rect(-12.5, 13.0, -11.6, 6.8)
  base(r, 17.4)
  ledge(trim, r, 16.6, 0.6, 0.9)
  box(roof, rect(-12.4, 12.9, -11.5, 6.7), 17.2, 17.45)
  const att = rect(-11.0, 11.5, -10.2, 5.4)
  bbox(wall, att, 17.4, 21.0, 0.3)
  ledge(trim, att, 20.6, 0.4, 0.9, true)
  box(roof, rect(-9, 9.5, -8.6, 3.8), 21.4, 21.8)
  const A = faces(att)
  for (const f of [A.n, A.s]) bays(f, 2, len(f) - 2, 5, (s) => fpanel(win, f, s - 0.7, s + 0.7, 18.3, 19.8, 0.06))
  const F = faces(r)
  bays(F.s, 1.5, len(F.s) - 1.5, 5, (s) => {
    framed(F.s, s, 1.6, PLINTH + 0.9, 6.0, true)
    framed(F.s, s, 1.6, 8.3, 12.6)
  })
}

// Front pavilion and the portico: arcaded base, eight columns, entablature, pediment.
{
  const back = rect(-11.3, 11.8, 6.8, 12.8)
  box(wall, back, 0, 17.4, { top: false })
  const pr = rect(-12.5, 13.0, 12.7, 16.7)
  base(pr, 7.0, 6.4)
  box(trim, rect(-12.3, 12.8, 12.7, 16.5), 6.4, 7.0)
  const P = faces(pr)
  for (const s of [6.5, 12.75, 19.0]) framed(P.n, s, 2.6, PLINTH + 0.3, 6.0, true)
  framed(P.e, 2.0, 1.8, PLINTH + 0.6, 5.6, true)
  framed(P.w, 2.0, 1.8, PLINTH + 0.6, 5.6, true)
  // Upper storey wall behind the columns, its windows and oculi.
  const wallR = rect(-11.8, 12.3, 12.7, 14.6)
  box(wall, wallR, 7.0, 14.2, { top: false })
  const W = faces(wallR)
  for (const s of [5.4, 12.05, 18.7]) {
    framed(W.n, s, 1.9, 8.0, 11.0)
    farch(win, W.n, s, 1.3, 12.0, 12.65, 0.09, 8)
  }
  // Paired columns (OSM column parts), 1 m diameter, on the arcade.
  const xs = [-11.3, -9.8, -4.1, -2.6, 3.0, 4.5, 10.2, 11.7]
  for (const x of xs) {
    const R = 0.5, n = 10
    for (let i = 0; i < n; i++) {
      const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n
      const nm = (a: number): V3 => [Math.cos(a), Math.sin(a), 0]
      const Q = (a: number, z: number): V3 => [x + R * Math.cos(a), 16.0 + R * Math.sin(a), z]
      trim.tri(Q(a0, 7.0), Q(a1, 7.0), Q(a1, 14.2), undefined, undefined, undefined, [nm(a0), nm(a1), nm(a1)])
      trim.tri(Q(a0, 7.0), Q(a1, 14.2), Q(a0, 14.2), undefined, undefined, undefined, [nm(a0), nm(a1), nm(a0)])
    }
    box(trim, rect(x - 0.6, x + 0.6, 15.4, 16.6), 14.0, 14.5, { bottom: true })
  }
  // Entablature and pediment.
  bbox(trim, rect(-12.4, 12.9, 12.6, 16.8), 14.5, 17.0, 0.25, true)
  const E = faces(rect(-12.4, 12.9, 12.6, 16.8))
  fgable(trim, E.n, 0, 25.3, 17.0, 3.2, -4.0, 0.15, true)
  // Front pavilion roof behind the pediment.
  box(roof, rect(-11.3, 11.8, 6.8, 12.8), 17.2, 17.6)
}

// Rear pavilion (south), gabled.
{
  const r = rect(-12.0, 12.5, -20.6, -11.6)
  base(r, 17.0)
  ledge(trim, r, 16.2, 0.5, 0.8)
  const F = faces(r)
  bays(F.s, 2, len(F.s) - 2, 3, (s) => {
    framed(F.s, s, 2.0, PLINTH + 0.9, 6.2, true)
    framed(F.s, s, 1.9, 8.2, 13.0, true)
  })
  fgable(trim, F.s, 0, len(F.s), 17.0, 2.0, -9.0, 0, true)
  for (const f of [F.e, F.w]) bays(f, 1, len(f) - 1, 2, (s) => framed(f, s, 1.5, 8.2, 12.4))
}

const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : n[1] > 0.5 ? 0.9 : 0.55)
await finishModel('sao-paulo-museu-paulista', 'Museu Paulista (Museu do Ipiranga)', [
  { part: wall, material: { ...finish('ipiranga-ochre', 0xe6c98c), floodlight: lit } },
  { part: trim, material: { ...PALETTE.trim, floodlight: lit } },
  { part: win, material: PALETTE.window },
  { part: roof, material: PALETTE.roof },
], { bearing: 355, osm: 'way/166784137', footprint: [123, 37.3], height: 21.8 })
