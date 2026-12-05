/**
 * Harbour Centre and the Vancouver Lookout (555 West Hastings Street;
 * WZMH Architects, 1977) — procedural geometry, CC0-1.0, no textures.
 * bun generators/van-harbour-centre.ts
 *
 * Writes two levels of detail in one frame:
 *  - models/van-harbour-centre.glb, the low model (budget 5,000);
 *  - models/van-harbour-centre.detail.glb, drawn from zoom 16: a window
 *    panel per bay and storey, rounder saucer with the mullions of its
 *    glazing, the elevator cabs and the podium's openings.
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * centroid of the OSM outline way/139571552 (49.2847563, -123.1120063),
 * frame turned to bearing 44.5 so the tower's faces lie on the axes: +y is
 * the Cordova Street / harbour side (north-east), -y Hastings Street
 * (south-west), where the glass elevators climb the face.
 *
 * Identity, in order: the "flying saucer" on top, off-centre over the
 * Hastings face — a beige concrete bowl flaring out over two dark glass
 * bands that lean outward (the observation deck and the revolving
 * restaurant) under a wide rim, with a small drum and the white mast with
 * three discs above; the plain square beige precast tower of 28 office
 * storeys with a regular grid of punched windows; the recessed slot up the
 * middle of the Hastings face where the two glass elevators run to the
 * saucer; the low podium (the Harbour Centre mall) around the base.
 *
 * Evidence
 *  - plan and heights: OSM, all tagged, in this frame: tower shaft
 *    way/363385368 (x -23..12.6, y -21.2..14, 0-116 m, 28 levels); the core
 *    or neck under the saucer way/363385369 (x -9.8..-0.3, y -21.2..-11.5,
 *    116-128 m); the elevator shaft way/363385948 (y -23.6..-21.1, to 139 m);
 *    the saucer's stages way/363433260 (128-136 m, 30 m across),
 *    way/363433261 (136-144 m, 34 m), way/363385371 (144-148 m, 38.6 m) and
 *    way/363385373 (148-156 m, 18.5 m), all centred on (-5.3, -16.4); the
 *    mast way/363433262 (156-177 m) with its discs ways 363433263-265
 *    (about 160, 167, 173 m). Podium parts ways 363433251-259, 363434528,
 *    363434602, 1010712113 (13-31 m; glass skillion atria on the Hastings
 *    side).
 *  - published: CTBUH architectural height 147 m; roof 139.6 m from the
 *    Hastings entrance and 146 m from the Cordova entrance; antenna 177.1 m
 *    (SkyscraperPage, via Wikipedia "Harbour Centre"); 28 office storeys,
 *    observation deck and revolving restaurant above. The OSM heights match
 *    these counted from the Cordova side, which is the model's y = 0 (the
 *    lowest ground under the footprint).
 *  - terrain: Mapterhorn z15 falls about 6 m from Hastings (south-west) to
 *    Cordova (north-east) across the site, the 6.4 m between the two
 *    published roof heights. The Hastings-side podium parts are drawn to
 *    their OSM heights over that higher ground (estimated +6 m).
 *  - photos: the saucer's profile (bowl, two outward-leaning glass bands
 *    with a ring between, wide top rim, small drum, mast with three discs)
 *    from Rabich 2022 (1860, 1840) and Joe Mabel; the offset of the saucer
 *    over the Hastings face and the elevator slot from David Herrera's view
 *    up the slot; the window grid (about nine bays a face) and the beige
 *    precast colour from Rabich 1843, Kelam and Xicotencatl.
 *  - estimated: the saucer's band heights inside OSM's stages, scaled from
 *    Rabich 1860 against its 38.6 m rim (bowl from 124.5 m, glass 130.5-135.5
 *    and 137.5-142.8 m); window bays and storey groups from the photos.
 *
 * Night: the saucer's glass bands are `window` and glow, as the Lookout and
 * restaurant do; the tower's office windows glow; the saucer's concrete is
 * floodlit from below (_FLOODLIGHT).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Vancouver (BC, Canada), Harbour Centre -- 2022 -- 1840.jpg, 1843.jpg,
 *    1860.jpg, Dietmar Rabich, CC BY-SA 4.0
 *  - Harbour Centre, Vancouver, Canadá, 2017-08-14, DD 30.jpg, Diego Delso,
 *    CC BY-SA 4.0
 *  - Vancouver Lookout, Harbour Centre.jpg, David Herrera, CC BY 2.0
 *  - Vancouver - Harbour Centre 01.jpg, Joe Mabel, CC BY-SA 3.0
 *  - Harbour Centre - Vancouver.jpg, Kelam, CC BY-SA 3.0
 *  - Harbour Centre Vancouver.JPG, Xicotencatl, CC BY-SA 4.0
 *  - Harbour Centre - Vancouver (IMG 0774), Kesara Rathnayake, CC BY-SA 2.0
 *  - Harbour Centre + Seabus ramp (5587022183).jpg, Guilhem Vellut, CC BY 2.0
 * No commercial imagery, no 3D tiles; no lidar in Canada.
 *
 * Fix pass: the mast's three discs are rings whose inner edge is on the
 * mast (as discs centred on its axis they touched nothing); the detail
 * model's saucer mullions are solid bars 0.18 m out from the glass, not
 * strips 6 cm over it; the elevator slot's glass stops either side of the
 * core pier instead of running on behind it; the slot and core glass sit
 * 5 cm off their walls.
 *
 * Doubts: the north-east and north-west faces are seen only from afar; the
 * podium is simplified to OSM's blocks; the saucer's band heights are
 * estimated; the Hastings-side ground (+6 m) is read from the map terrain.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { type XY, rect, walls, cap, inset, panel } from './chi-aon-center'

const ID = 'van-harbour-centre'
const ANCHOR: [number, number] = [49.2847563, -123.1120063]
const BEARING = 44.5

const SC: XY = [-5.3, -16.4] // the saucer's axis
const lit = (p: V3, n: V3) => (p[2] > 118 && Math.hypot(p[0] - SC[0], p[1] - SC[1]) > 6 ? (n[2] < -0.2 ? 1 : 0.6) : 0)
const CONCRETE = { ...finish('hc-precast', 0xd8ccb6), floodlight: lit }
const WIN = PALETTE.window
const ROOF = PALETTE.roof
const WHITE = finish('hc-white', 0xf1eee8)
const GLASS = { ...PALETTE.glass, color: 0x8ba3b6 }

type Q = { con: Part; win: Part; roof: Part; white: Part; glass: Part }

/** A surface of revolution about (cx, cy) from [r, z]; each band to the part `pick` names; outside on the left. */
function lathe(cx: number, cy: number, prof: [number, number][], pick: (b: number) => Part, k: number, smooth = 35) {
  const bn = prof.slice(0, -1).map(([r0, z0], b) => {
    const [r1, z1] = prof[b + 1], l = Math.hypot(r1 - r0, z1 - z0) || 1
    return [(z1 - z0) / l, -(r1 - r0) / l] as [number, number]
  })
  const lim = Math.cos((smooth * Math.PI) / 180)
  const vn = (b: number, end: 0 | 1): [number, number] => {
    const own = bn[b], o = bn[b + (end ? 1 : -1)]
    if (!o || own[0] * o[0] + own[1] * o[1] < lim) return own
    const s = [own[0] + o[0], own[1] + o[1]], l = Math.hypot(s[0], s[1])
    return [s[0] / l, s[1] / l]
  }
  for (let b = 0; b < prof.length - 1; b++) {
    const [r0, z0] = prof[b], [r1, z1] = prof[b + 1]
    if (r0 === 0 && r1 === 0) continue
    const p = pick(b), n0 = vn(b, 0), n1 = vn(b, 1)
    const P = (r: number, a: number, z: number): V3 => [cx + r * Math.cos(a), cy + r * Math.sin(a), z]
    const N = (n: [number, number], a: number): V3 => [n[0] * Math.cos(a), n[0] * Math.sin(a), n[1]]
    for (let s = 0; s < k; s++) {
      const a0 = (s / k) * 2 * Math.PI, a1 = ((s + 1) / k) * 2 * Math.PI
      const A = P(r0, a0, z0), B = P(r0, a1, z0), C = P(r1, a1, z1), D = P(r1, a0, z1)
      const nA = N(n0, a0), nB = N(n0, a1), nC = N(n1, a1), nD = N(n1, a0)
      if (r0 > 1e-6) p.tri(A, B, C, undefined, undefined, undefined, [nA, nB, nC])
      if (r1 > 1e-6) p.tri(A, C, D, undefined, undefined, undefined, [nA, nC, nD])
    }
  }
}

/** A box with a bevelled top edge, top capped in `top`. */
function block(p: Part, top: Part | null, r: XY[], z0: number, z1: number, bev = 0.4) {
  const i = inset(r, bev)
  walls(p, r, z0, z1 - bev)
  walls(p, r, z1 - bev, z1, i)
  if (top) cap(top, i, z1)
}

/** Window panels on wall a→b: n bays of width w, centred, over storey groups. */
function bayRow(p: Part, a: XY, b: XY, n: number, w: number, groups: [number, number][], s0 = 0, s1?: number) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), e = s1 ?? L, pitch = (e - s0) / n
  for (let k = 0; k < n; k++) {
    const c = s0 + (k + 0.5) * pitch
    for (const [z0, z1] of groups) panel(p, a, b, c - w / 2, c + w / 2, z0, z1, 0.05)
  }
}

function build(D: boolean): Array<{ part: Part; material: Swatch }> {
  const q: Q = { con: new Part(), win: new Part(), roof: new Part(), white: new Part(), glass: new Part() }
  const K = D ? 40 : 24 // segments around the saucer

  // ---- podium (OSM parts, simplified) ----
  // north-east block on Cordova, 26 m, with the 31 m raised part
  block(q.con, q.roof, [[-28.5, 11.9], [-22.6, 13.8], [12.6, 14.0], [12.0, -21.3], [18.0, -21.4], [18.5, 37.8], [-28.0, 37.7]], 0, 26)
  block(q.con, q.roof, rect(-23.4, 20.5, 12.6, 27.4), 26, 31)
  // the strip along the north-east edge has a sloped glass roof (way/363433253)
  // south-west (Hastings) side: blocks either side of the elevator slot and the glass atria
  block(q.con, q.roof, [[-29.2, -23.9], [-22.9, -23.9], [-23.0, -20.9], [-26.4, -20.9], [-26.2, -13.8], [-29.0, -13.7]], 0, 19)
  block(q.con, q.roof, [[-23.0, -20.9], [-22.8, -27.2], [-9.8, -27.2], [-9.8, -21.1]], 0, 26)
  block(q.con, q.roof, [[-0.5, -21.2], [-0.5, -27.3], [12.0, -27.5], [12.0, -21.3]], 0, 26)
  block(q.con, q.roof, [[-9.8, -23.4], [-9.8, -27.2], [-9.5, -41.5], [-0.5, -41.5], [-0.5, -27.3], [-0.5, -23.6]], 0, 22)
  block(q.con, q.roof, [[12.0, -21.3], [12.0, -27.5], [12.1, -40.3], [17.9, -40.1], [18.0, -21.4]].reverse() as XY[], 0, 19)
  block(q.con, q.roof, [[-22.9, -23.9], [-31.4, -32.2], [-24.6, -41.8], [-22.6, -40.0]], 0, 19)
  // glass atria: skillion roofs rising from 16 m at the street to 26 m at the tower
  for (const [x0, x1] of [[-22.7, -9.7], [-0.5, 12.0]] as [number, number][]) {
    const y0 = -41.5, y1 = -27.3
    walls(q.con, rect(x0, y0, x1, y1), 0, 15.6)
    const a: V3 = [x0, y0, 16], b: V3 = [x1, y0, 16], c: V3 = [x1, y1, 26], d: V3 = [x0, y1, 26]
    q.glass.quad(a, b, c, d)
    q.con.quad([x0, y0, 15.6], [x1, y0, 15.6], b, a)
    q.con.tri([x1, y0, 15.6], [x1, y1, 15.6], c); q.con.tri([x1, y0, 15.6], c, b)
    q.con.tri([x0, y1, 15.6], [x0, y0, 15.6], a); q.con.tri([x0, y1, 15.6], a, d)
    // glazed street front of the atrium
    panel(q.win, [x0, y0], [x1, y0], 0.8, x1 - x0 - 0.8, 1.0, 14.6, 0.05)
  }
  // podium openings: shop fronts and a band of windows
  for (const [a, b] of [[[18.5, 37.8], [-28.0, 37.7]], [[18.0, -21.4], [18.5, 37.8]], [[-28.0, 37.7], [-28.5, 11.9]]] as [XY, XY][]) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / (D ? 4.5 : 9))
    bayRow(q.win, a, b, n, D ? 3.2 : 7.0, D ? [[1.0, 5.0], [8.5, 11.0], [14.5, 17.0], [20.5, 23.0]] : [[1.0, 5.0], [9.0, 22.5]])
  }

  // ---- tower, 0-116 m ----
  const T = rect(-23.0, -21.2, 12.6, 14.0)
  const slot0 = -10.6, slot1 = 0.3 // the elevator slot on the Hastings face, x
  // the shaft, with the slot cut into its south-west face 1.8 m deep
  const shaft: XY[] = [[-23.0, -21.2], [slot0, -21.2], [slot0, -19.4], [slot1, -19.4], [slot1, -21.2], [12.6, -21.2], [12.6, 14.0], [-23.0, 14.0]]
  walls(q.con, shaft, 0, 114.8)
  walls(q.con, shaft, 114.8, 116, inset(shaft, 0.5))
  cap(q.roof, inset(shaft, 0.5), 116)
  // storeys 26-114 m: 22 office storeys of 4.0 m over the podium
  const H = 4.0, z0 = 26.2
  const g2: [number, number][] = [], g1: [number, number][] = []
  for (let z = z0; z + 2 * H <= 114.5; z += 2 * H) g2.push([z + 1.1, z + 2 * H - 1.1])
  for (let z = z0; z + H <= 114.5; z += H) g1.push([z + 1.0, z + H - 1.1])
  const groups = D ? g1 : g2
  const bw = D ? 2.3 : 2.6
  // north-east, north-west, south-east faces: nine bays each
  bayRow(q.win, [12.6, 14.0], [-23.0, 14.0], 9, bw, groups)
  bayRow(q.win, [-23.0, 14.0], [-23.0, -21.2], 9, bw, groups)
  bayRow(q.win, [12.6, -21.2], [12.6, 14.0], 9, bw, groups)
  // south-west face: three bays each side of the slot; under the podium roof line it is hidden
  bayRow(q.win, [-23.0, -21.2], [slot0, -21.2], 3, bw, groups.filter(([a]) => a > 26))
  bayRow(q.win, [slot1, -21.2], [12.6, -21.2], 3, bw, groups.filter(([a]) => a > 26))
  // the elevator slot: the shaft wall behind is glass, two elevator tracks in it, a beige core pier between
  // (the glass either side of the core pier, not behind it)
  panel(q.win, [slot0, -19.4], [slot1, -19.4], 0.3, -6.2 - slot0, 22, 116, 0.05)
  panel(q.win, [slot0, -19.4], [slot1, -19.4], -4.0 - slot0, slot1 - slot0 - 0.3, 22, 116, 0.05)
  block(q.con, null, rect(-6.2, -21.0, -4.0, -19.4), 20, 116, 0)
  // the cabs, mid-run (detail: two, one up and one down)
  for (const [x, z] of (D ? [[-8.2, 58], [-2.0, 92]] : [[-8.2, 62]]) as [number, number][]) {
    block(q.white, q.white, rect(x - 1.3, -21.2, x + 1.3, -19.5), z, z + 3.2, 0.2)
    if (D) panel(q.win, [x - 1.3, -21.2], [x + 1.3, -21.2], 0.3, 2.3, z + 0.6, z + 2.8, 0.05)
  }

  // ---- the core under the saucer and the elevator shaft, 116-139 m ----
  block(q.con, null, rect(-9.8, -21.2, -0.3, -11.5), 116, 128, 0)
  walls(q.con, rect(-9.8, -23.6, -0.5, -21.2), 116, 130)
  panel(q.win, [-9.8, -23.6], [-0.5, -23.6], 0.6, 8.7, 116, 129, 0.05)
  // track slot continues on the core's face up to the saucer
  cap(q.roof, rect(-9.8, -23.6, -0.5, -21.2), 130)

  // ---- the saucer ----
  const [cx, cy] = SC
  const prof: [number, number][] = [
    [0, 124.5], [6.4, 124.5], // flat underside of the bowl's foot
    [13.6, 129.6], // the flaring bowl
    [14.2, 129.9], [14.2, 130.5], // the lower drum
    [16.4, 135.5], // glass band 1, leaning out (observation deck)
    [16.9, 135.6], [16.9, 137.6], // the ring between
    [17.0, 137.6], [19.0, 142.8], // glass band 2, leaning out (restaurant)
    [19.4, 143.0], [19.4, 146.8], [18.9, 147.8], // the wide top rim
    [13.0, 148.4], // its flat roof
    [9.4, 148.6], [9.4, 154.0], // the upper drum
    [7.0, 155.4], [2.0, 156.0], [0, 156.0], // its shallow cap
  ]
  const pick = (b: number) => (b === 4 || b === 8 ? q.win : b === 12 ? q.roof : b >= 15 ? q.con : q.con)
  lathe(cx, cy, prof, pick, K)
  // detail: the glazing's mullions on the two leaning glass bands
  if (D) for (const [r0, z0, r1, z1] of [[14.2, 130.5, 16.4, 135.5], [17.0, 137.6, 19.0, 142.8]]) {
    const n = 48
    for (let k = 0; k < n; k++) {
      const a = (k / n) * 2 * Math.PI, da = 0.14 / r1
      // solid bars standing 0.18 m out from the glass: face and sides
      const P = (r: number, z: number, t: number, o = 0.18): V3 => [cx + (r + o) * Math.cos(t), cy + (r + o) * Math.sin(t), z]
      q.con.quad(P(r0, z0, a - da), P(r0, z0, a + da), P(r1, z1, a + da), P(r1, z1, a - da))
      q.con.quad(P(r0, z0, a + da, 0), P(r1, z1, a + da, 0), P(r1, z1, a + da), P(r0, z0, a + da))
      q.con.quad(P(r1, z1, a - da, 0), P(r0, z0, a - da, 0), P(r0, z0, a - da), P(r1, z1, a - da))
    }
  }
  // the mast with three discs, 156-177 m
  lathe(cx, cy, [[0, 156], [0.9, 156], [0.6, 176.8], [0, 177.2]], () => q.white, D ? 12 : 8)
  // the discs are rings round the mast, their inner edge on it
  const rM = (z: number) => 0.9 - (0.3 * (z - 156)) / 20.8 - 0.03
  for (const z of [160, 166.5, 172.5]) lathe(cx, cy, [[rM(z), z], [1.9, z], [1.9, z + 1.0], [rM(z + 1), z + 1.0]], () => q.white, D ? 16 : 10)

  return [
    { part: q.con, material: CONCRETE },
    { part: q.win, material: WIN },
    { part: q.roof, material: ROOF },
    { part: q.white, material: WHITE },
    { part: q.glass, material: GLASS },
  ]
}

async function write(file: string, parts: { part: Part; material: Swatch }[], maxTri: number, maxBytes: number) {
  const used = parts.filter((x) => x.part.triangles > 0)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb('Harbour Centre', used, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(false), 5000, 250_000)
  await write(`${ID}.detail.glb`, build(true), 40_000, 1536 * 1024)
}
