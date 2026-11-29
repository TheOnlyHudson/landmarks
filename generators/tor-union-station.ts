/**
 * Union Station, Toronto (65 Front St W; Ross and Macdonald with Hugh Jones
 * and John M. Lyle, head house 1914-20, opened 1927; train shed 1929-30, A.
 * R. Ketterson; shed restored and central glass atrium by Zeidler, 2010-21)
 * — procedural geometry, CC0-1.0.
 * bun generators/tor-union-station.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the centroid of the
 * OSM station outline way/14744491 (43.6447360, -79.3805107), frame turned
 * to bearing 343.7 so Front Street runs along +x.
 *
 * The OSM outline covers the head house on Front Street and the whole
 * train shed behind it, so the model draws both (replacing the outline
 * would otherwise leave the shed blank on the map):
 *  - the Beaux-Arts head house, 229 m along Front Street: the central block
 *    with the colonnade of 22 Tuscan columns, its attic and the Great Hall's
 *    hipped roof; the west and east office wings with their three-storey
 *    window bays and light courts; the low pyramid-roofed end pavilions;
 *  - the Bush train shed as its long ridge-and-furrow roof strips over the
 *    tracks, east and west sections, on posts along its edges;
 *  - the 2010s glass atrium over the shed's centre, higher than the shed.
 * Left out: platform canopies outside the outline, the glass roofs of the
 * moat along Front Street beyond a low glazed strip, the York and Bay
 * concourse interiors.
 *
 * Ground: Front Street is about 3.6 m above the lowest ground under the
 * outline (Mapterhorn grid: the head house front 3.4-4.6 m, the track deck
 * 6.3-6.8 m, Bremner Blvd side 0.1-1.4 m above the lowest point). The
 * head house is built from y = 0 with its facade starting at FRONT = 3.6 m;
 * the shed roofs stand over the map's track deck.
 *
 * Evidence
 *  - plan: OSM outline and parts: the central block (way/290168050,
 *    -028), Great Hall roof (way/290168042: hipped, 26.5-32.5 m), the end
 *    pavilions (way/290168044, -047: pyramidal 17-19.5 m), the colonnade
 *    entablature (way/951328327, -331: 12-19 m) and columns (12 m), the
 *    wing light courts (way/290168035, -038, -040: 5-6 m), the shed roofs
 *    (way/1550729284, -285) and the atrium (way/300884212).
 *  - published (Wikipedia "Union Station (Toronto)"): 229 m frontage; 22
 *    Tuscan columns of Bedford limestone, 12 m; 14 three-storey bays each
 *    side of the colonnade, three windows to a bay; beige Indiana and
 *    Queenston limestone; dentil cornice with a recessed hipped roof;
 *    Great Hall 76 m long, 27 m high, four-storey arched windows at its
 *    ends; Bush shed 1929-30; Zeidler glass atrium of about 5,000 m2.
 *  - estimated from photos: wing cornice 17 m above Front Street (the
 *    pavilions' OSM base), window bay sizes, shed roof at 13 m above the
 *    lowest ground (about 6.5 m over the track deck), atrium eaves 21 m and
 *    crown 24 m (Vågen's aerial from the CN Tower).
 *  - colours: buff-beige limestone (Payne 2026, VynedJ 2026); Great Hall
 *    roof dark grey and shed roofs pale grey (Vågen aerial, Lund aerial);
 *    atrium glass pale green-grey.
 *
 * Night: the head house is floodlit warm along Front Street (Liu's 2026
 * night photo); its windows glow; the shed and atrium glass stay dark.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Union Station Toronto August 2017 03.jpg and 02.jpg, Arild Vågen,
 *    CC BY-SA 4.0 (aerials from the CN Tower)
 *  - Front Street at Bay Street in Toronto, May 22 2026.jpg, Dillan Payne,
 *    CC BY-SA 4.0 (east wing and colonnade from the north-east)
 *  - Front of Union Station in Toronto, April 3 2026.jpg, Dillan Payne,
 *    CC BY-SA 4.0 (colonnade)
 *  - Union Station, Toronto 20260630.jpg, VynedJ, CC BY 4.0 (from the
 *    north-west)
 *  - Union Station Toronto 2026-05-11.jpg, JK Liu, CC BY-SA 4.0 (night)
 *  - Union Station, Toronto (30427373561).jpg, remundo, CC BY-SA 2.0
 *  - Union Station on Front Street.jpg, Doug Letterman, CC BY 2.0
 *  - Royal Bank Plaza, Toronto, Ontario (29889523112).jpg, Ken Lund,
 *    CC BY-SA 2.0 (Great Hall roof and east wing from the CN Tower)
 * No commercial imagery, no 3D tiles; no lidar in Canada.
 *
 * Doubts: the south (track) side of the head house is barely photographed;
 * the strip between head house and shed (y 21-33) is drawn as a plain
 * 13 m roof block. Shed and atrium heights are estimates. The colonnade's
 * end bays are simplified.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, rect, walls, cap, inset, panel, save } from './chi-aon-center'

const FRONT = 3.6 // Front Street above y = 0
const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : n[1] > 0.3 ? 1 : n[1] > -0.3 ? 0.7 : 0.15) * (p[1] > 30 && p[2] < 34 ? 1 : 0)
const STONE = { ...finish('union-limestone', 0xd8c7a3), floodlight: lit }
const WIN = PALETTE.window
const ROOF = { ...PALETTE.roof, color: 0x8a9096 }
const SHED = finish('union-shed', 0xc4c7c6)
const GLASS = { ...PALETTE.glass, color: 0x9fb8b6 }
const DOOR = { ...PALETTE.entrance, color: 0xa08a6a }

function box(p: Part, top: Part | null, r: XY[], z0: number, z1: number, bev = 0) {
  if (bev > 0) {
    const i = inset(r, bev)
    walls(p, r, z0, z1 - bev); walls(p, r, z1 - bev, z1, i)
    if (top) cap(top, i, z1)
  } else { walls(p, r, z0, z1); if (top) cap(top, r, z1) }
}
/** A cornice: a slab projecting `out` beyond ring r, from z0 to z1, bevelled under. */
function cornice(p: Part, r: XY[], z0: number, z1: number, out = 0.8) {
  const o = inset(r, -out)
  walls(p, r, z0, z0 + 0.01, o) // soffit slope
  walls(p, o, z0 + 0.01, z1)
  for (let i = 0; i < r.length; i++) {
    const j = (i + 1) % r.length
    p.quad([o[i][0], o[i][1], z1], [o[j][0], o[j][1], z1], [r[j][0], r[j][1], z1], [r[i][0], r[i][1], z1])
  }
}
/** Window bays along a wall a→b (ring order): n panels between `end` margins. */
function bays(p: Part, a: XY, b: XY, n: number, z0: number, z1: number, end = 1.2, pier = 1.2) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), w = (L - 2 * end - (n - 1) * pier) / n
  for (let k = 0; k < n; k++) panel(p, a, b, end + k * (w + pier), end + k * (w + pier) + w, z0, z1, 0.05)
}
/** A round-headed window flush on wall a→b: jambs s0..s1, sill z0, springing zs, semicircular head. */
function arch(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, zs: number, out = 0.05) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
  const P = (s: number, z: number): V3 => [a[0] + u[0] * s + n[0] * out, a[1] + u[1] * s + n[1] * out, z]
  p.quad(P(s0, z0), P(s1, z0), P(s1, zs), P(s0, zs))
  const r = (s1 - s0) / 2, c = (s0 + s1) / 2, seg = 10
  for (let k = 0; k < seg; k++) {
    const t0 = Math.PI - (k * Math.PI) / seg, t1 = Math.PI - ((k + 1) * Math.PI) / seg
    p.tri(P(c, zs), P(c + r * Math.cos(t0), zs + r * Math.sin(t0)), P(c + r * Math.cos(t1), zs + r * Math.sin(t1)))
  }
}
/** Hipped roof over a rectangle from eave z0 to ridge z1. */
function hip(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) {
  const h = Math.min(x1 - x0, y1 - y0) / 2, cy = (y0 + y1) / 2, cx = (x0 + x1) / 2
  const A: V3 = [x0, y0, z0], B: V3 = [x1, y0, z0], C: V3 = [x1, y1, z0], D: V3 = [x0, y1, z0]
  const wide = x1 - x0 >= y1 - y0
  const R1: V3 = wide ? [x0 + h, cy, z1] : [cx, y0 + h, z1], R2: V3 = wide ? [x1 - h, cy, z1] : [cx, y1 - h, z1]
  if (wide) { p.quad(A, B, R2, R1); p.tri(B, C, R2); p.quad(C, D, R1, R2); p.tri(D, A, R1) }
  else { p.tri(A, B, R1); p.quad(B, C, R2, R1); p.tri(C, D, R2); p.quad(D, A, R1, R2) }
}
function pyramid(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) {
  const T: V3 = [(x0 + x1) / 2, (y0 + y1) / 2, z1]
  const c: V3[] = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]
  for (let i = 0; i < 4; i++) p.tri(c[i], c[(i + 1) % 4], T)
}

function build() {
  const stone = new Part(), win = new Part(), roof = new Part(), shed = new Part(), glass = new Part(), door = new Part()
  const F = FRONT
  const WY = 72.4, BACK = 33.3, WING = F + 17 // wing front, back, cornice top
  const SH = 13.0 // shed roof and the strip behind the head house

  // ---------------- head house -----------------
  // west wing (x -108.4..-32.6) and east wing (47.9..119.3)
  for (const [x0, x1] of [[-108.4, -32.6], [47.9, 119.3]] as [number, number][]) {
    const r = rect(x0, BACK, x1, WY)
    box(stone, null, r, 0, WING - 1.4)
    cornice(stone, r, WING - 1.4, WING - 0.6, 0.7)
    // parapet with a flat roof behind it
    walls(stone, inset(r, -0.7), WING - 0.6, WING)
    cap(roof, inset(r, -0.7), WING)
  }
  // light courts: low skylit roofs inside the wings are hidden by the wing roofs here (drawn flat at WING)
  // corner pavilions with pyramid roofs (OSM 17-19.5 m), 1.8 m proud of the wing front
  for (const [x0, x1] of [[-108.4, -94.5], [105.1, 119.9]] as [number, number][]) {
    const r = rect(x0, 62.8, x1, 74.2)
    box(stone, null, r, 0, WING - 0.4)
    cornice(stone, r, WING - 1.4, WING - 0.4, 0.5)
    pyramid(roof, x0 - 0.5, 62.3, x1 + 0.5, 74.7, WING - 0.4, F + 19.8)
    // tall round-headed window on the front (Payne 2026)
    const a: XY = [x0, 74.2], b: XY = [x1, 74.2]
    const L = x1 - x0
    arch(win, b, a, L / 2 - 2.6, L / 2 + 2.6, F + 1.2, F + 10.5)
  }
  // central block: body to the entablature, attic, Great Hall roof
  const CX0 = -32.6, CX1 = 48.0
  box(stone, null, rect(CX0, BACK, CX1, 68.7), 0, F + 19)
  cap(roof, rect(CX0, 62.3, CX1, 68.7), F + 19)
  const attic = rect(CX0, BACK, CX1, 62.3)
  box(stone, null, attic, F + 19, F + 25.6)
  cornice(stone, attic, F + 25.6, F + 26.5, 0.6)
  hip(roof, CX0 - 0.6, BACK - 0.6, CX1 + 0.6, 62.9, F + 26.5, F + 34.5)
  // portico: entablature over the columns, front at 74.8, soffit at 12 m
  const ent = rect(-31.8, 68.7, 47.2, 74.8)
  walls(stone, ent, F + 12, F + 17.6)
  cap(stone, ent, F + 12, false)
  cornice(stone, ent, F + 17.4, F + 19, 1.0)
  // 22 Tuscan columns, 1.6 m diameter, evenly spaced, on the street
  for (let k = 0; k < 22; k++) {
    const cx = -30.0 + (k * (45.6 - -30.0)) / 21, cy = 73.6, R = 0.85, seg = 8
    const ring: V3[] = Array.from({ length: seg }, (_, i) => [cx + R * Math.cos((i / seg) * 2 * Math.PI), cy + R * Math.sin((i / seg) * 2 * Math.PI), 0])
    const ring2: V3[] = ring.map(([x, y]) => [cx + (x - cx) * 0.85, cy + (y - cy) * 0.85, F + 11.2])
    const capR: V3[] = ring.map(([x, y]) => [cx + (x - cx) * 1.15, cy + (y - cy) * 1.15, F + 11.4])
    const capT: V3[] = capR.map(([x, y]) => [x, y, F + 12])
    stone.loft([ring, ring2, capR, capT])
    walls(stone, rect(cx - 1.05, cy - 1.05, cx + 1.05, cy + 1.05), 0, F + 0.7)
  }
  // the wall behind the columns, in shadow: five great round-headed openings (the Great
  // Hall's entrance arches and windows, Payne 2026) with doors at their feet
  {
    const a: XY = [CX1 - 1.5, 68.7], b: XY = [CX0 + 1.5, 68.7], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = 5, p = L / n
    for (let k = 0; k < n; k++) {
      arch(win, a, b, k * p + 2.6, (k + 1) * p - 2.6, F + 5.2, F + 11.6 - (p - 5.2) / 2)
      panel(door, a, b, k * p + 3.6, (k + 1) * p - 3.6, F, F + 4.6, 0.05)
    }
  }
  // Great Hall: four-storey arched windows at both ends of the attic, clerestory bays on its south side (the Front Street side of the attic reads plain in every photo)
  arch(win, [CX0, 62.3], [CX0, BACK], 8.5, 20.5, F + 19.6, F + 20.2)
  arch(win, [CX1, BACK], [CX1, 62.3], 8.5, 20.5, F + 19.6, F + 20.2)
  bays(win, [CX0, BACK], [CX1, BACK], 9, F + 20.2, F + 24.6, 3, 2.2)

  // wing facades: 14 three-storey bays each side of the colonnade between broad stone piers:
  // a tall opening per bay over storeys 2-4 (split once by a stone spandrel), a round-headed
  // opening in the ground storey
  const tall = (a: XY, b: XY, n: number) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), pitch = (L - 2) / n, w = pitch * 0.52
    for (let k = 0; k < n; k++) {
      const s0 = 1 + k * pitch + (pitch - w) / 2
      for (const [z0, z1] of [[F + 4.4, F + 7.6], [F + 8.4, F + 14.2]]) panel(win, a, b, s0, s0 + w, z0, z1, 0.05)
      arch(win, a, b, s0, s0 + w, F + 0.6, F + 3.7 - w / 2)
    }
  }
  tall([-36.8, WY], [-94.4, WY], 14)
  tall([105.0, WY], [50.3, WY], 14)
  tall([-108.4, 62.8], [-108.4, BACK], 7)
  tall([119.3, BACK], [119.3, 61.2], 7)
  for (const [a, b] of [[[-108.4, BACK], [-32.6, BACK]], [[47.9, BACK], [119.3, BACK]]] as [XY, XY][]) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = 14, pitch = (L - 2) / n, w = pitch * 0.52
    for (let k = 0; k < n; k++) panel(win, a, b, 1 + k * pitch + (pitch - w) / 2, 1 + k * pitch + (pitch + w) / 2, SH + 0.8, F + 14.2, 0.05)
  }

  // the moat's low glazed roofs in front of the wings (OSM way/951328324, -325)
  for (const [x0, x1] of [[-94.4, -36.9], [50.2, 105.0]] as [number, number][]) {
    box(stone, null, rect(x0, WY, x1, 84.5), 0, F + 0.4)
    const seg = 6
    for (let k = 0; k < seg; k++) {
      const t0 = (k / seg) * Math.PI, t1 = ((k + 1) / seg) * Math.PI, cyy = (WY + 84.5) / 2, rr = (84.5 - WY) / 2
      const y0 = cyy - rr * Math.cos(t0), y1 = cyy - rr * Math.cos(t1), z0 = F + 0.4 + 0.9 * Math.sin(t0), z1 = F + 0.4 + 0.9 * Math.sin(t1)
      glass.quad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1])
    }
  }

  // ---------------- strip between head house and shed, and the west annex -----------------
  box(stone, roof, rect(-108.4, 21.2, 119.3, BACK), 0, SH, 0.4)
  box(stone, roof, [[-169.1, 21.1], [-108.5, 21.1], [-108.5, 33.6], [-143.1, 33.2], [-143.3, 37.3], [-169.2, 37.0]], 0, SH, 0.4)

  // ---------------- train shed -----------------
  // long roof strips along the tracks (x), 5 m roofs and 2.4 m glazed slots, on posts at the edges
  const strips = (x0: number, x1: number, y0: number, y1: number) => {
    const pitch = 7.4, n = Math.round((y1 - y0) / pitch), p = (y1 - y0) / n
    for (let k = 0; k < n; k++) {
      const a = y0 + k * p, b = a + p - 2.4
      // a shallow ridge per strip
      const m = (a + b) / 2
      shed.quad([x0, a, SH - 0.6], [x1, a, SH - 0.6], [x1, m, SH], [x0, m, SH])
      shed.quad([x0, m, SH], [x1, m, SH], [x1, b, SH - 0.6], [x0, b, SH - 0.6])
      shed.quad([x0, b, SH - 1.4], [x1, b, SH - 1.4], [x1, a, SH - 1.4], [x0, a, SH - 1.4]) // underside
      for (const [xa, xb] of [[x0, x1]]) {
        shed.quad([xa, a, SH - 1.4], [xa, b, SH - 1.4], [xa, b, SH - 0.6], [xa, a, SH - 0.6]) // west end
        shed.tri([xa, a, SH - 0.6], [xa, b, SH - 0.6], [xa, m, SH])
        shed.quad([xb, b, SH - 1.4], [xb, a, SH - 1.4], [xb, a, SH - 0.6], [xb, b, SH - 0.6]) // east end
        shed.tri([xb, b, SH - 0.6], [xb, a, SH - 0.6], [xb, m, SH])
      }
      shed.quad([x0, a, SH - 1.4], [x1, a, SH - 1.4], [x1, a, SH - 0.6], [x0, a, SH - 0.6])
      shed.quad([x1, b, SH - 1.4], [x0, b, SH - 1.4], [x0, b, SH - 0.6], [x1, b, SH - 0.6])
      // glazed slot between this strip and the next
      if (k < n - 1) glass.quad([x0, b, SH - 1.0], [x1, b, SH - 1.0], [x1, b + 2.4, SH - 1.0], [x0, b + 2.4, SH - 1.0])
      // posts under every other strip, about every 40 m
      if (k % 2 === 0) for (let x = x0 + 3; x < x1 - 1; x += Math.max(28, (x1 - x0 - 6) / Math.round((x1 - x0) / 40))) box(shed, null, rect(x - 0.35, m - 0.35, x + 0.35, m + 0.35), 0, SH - 1.4)
    }
  }
  strips(-168.3, -30.8, -69.8, 21.2)
  strips(42.1, 73.7, -69.6, 21.1)
  strips(73.7, 186.3, -56.2, 21.1)

  // central glass atrium: a shallow vault along x over y -77.9..21.4, eaves 21 m, crown 24 m
  {
    const x0 = -30.8, x1 = 42.1, y0 = -77.9, y1 = 21.4, EA = 21, CR = 24, seg = 8
    const yz = (t: number): [number, number] => [y0 + (y1 - y0) * t, EA + (CR - EA) * Math.sin(Math.PI * t)]
    for (let k = 0; k < seg; k++) {
      const [ya, za] = yz(k / seg), [yb, zb] = yz((k + 1) / seg)
      glass.quad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb])
      // gable ends
      glass.quad([x0, yb, EA - 3], [x0, ya, EA - 3], [x0, ya, za], [x0, yb, zb])
      glass.quad([x1, ya, EA - 3], [x1, yb, EA - 3], [x1, yb, zb], [x1, ya, za])
    }
    // steel ribs every ~9 m along x, and the deep fascia round the eaves
    for (let x = x0 + 4.5; x < x1; x += 9.1) {
      for (let k = 0; k < seg; k++) {
        const [ya, za] = yz(k / seg), [yb, zb] = yz((k + 1) / seg)
        shed.quad([x - 0.35, ya, za + 0.25], [x + 0.35, ya, za + 0.25], [x + 0.35, yb, zb + 0.25], [x - 0.35, yb, zb + 0.25])
      }
    }
    box(shed, null, rect(x0, y0, x1, y1), EA - 3, EA)
    cap(shed, rect(x0, y0, x1, y1), EA - 3, false)
    for (const [x, y] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1], [(x0 + x1) / 2, y0], [(x0 + x1) / 2, y1]] as XY[])
      box(shed, null, rect(x - 0.6, y - 0.6, x + 0.6, y + 0.6), 0, EA - 3)
  }

  return [
    { part: stone, material: STONE },
    { part: win, material: WIN },
    { part: roof, material: ROOF },
    { part: shed, material: SHED },
    { part: glass, material: GLASS },
    { part: door, material: DOOR },
  ]
}

if (import.meta.main) await save('tor-union-station', 'Union Station', [43.644736, -79.3805107], 343.7, build(), 6500)
