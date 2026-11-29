/**
 * Toronto City Hall (100 Queen St W; Viljo Revell with John B. Parkin
 * Associates, 1961-65) — procedural geometry, CC0-1.0.
 * bun generators/tor-city-hall.ts
 *
 * Writes two levels of detail in one frame:
 *  - models/tor-city-hall.glb, the low model (budget 5,000);
 *  - models/tor-city-hall.detail.glb, drawn from zoom 16: the same massing
 *    with denser ribs on the towers' backs, a ribbon of glass per storey on
 *    the concave faces, the podium's colonnade and the council chamber's
 *    full ring of V-struts.
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * centroid of the OSM podium outline way/198500761 (43.6535302,
 * -79.3839547), turned to bearing 343.5 so the podium's west edge (Bay St
 * side, compass 343.5) runs along +y and Nathan Phillips Square is to -y.
 *
 * Identity, in order: two crescent towers of unequal height, their concave
 * glass faces turned to each other round the council chamber and their
 * convex backs of ribbed precast concrete; the white saucer of the council
 * chamber on its glass drum between them, with a ring of V-struts under the
 * rim; the long low podium with its deep fascia over a shaded colonnade,
 * and the curved ramp from the square up to the podium roof.
 *
 * Evidence
 *  - plan: OSM. Podium outline way/198500761; West Tower way/27767543 and
 *    East Tower way/27767544, with the upper floors' overhang on the concave
 *    sides as way/963504341 and way/963504342; Council Chamber
 *    way/27767545, its drum way/963504345 and column way/293907515;
 *    connectors way/963504343, way/963504344. In polar form about the
 *    chamber's centre (C below) every tower ring is concentric (measured):
 *    East Tower outer r 42.3, west 41.0; concave faces r 29.2 with the
 *    overhang, 31.8 at the recessed base; East spans -47..86 deg, West
 *    104..215 deg; ends radial. Chamber saucer r 23.6, drum r 13.0.
 *  - heights: East Tower 99.5 m, 27 storeys; West Tower 79.4 m, 20 storeys
 *    (published, Wikipedia "Toronto City Hall"; OSM agrees). Podium 8 m
 *    (OSM, "guesstimate"; consistent with photos: two storeys under the
 *    fascia). Saucer: estimated from Alaney2k's photo scaled by its 47 m
 *    width: drum 5 m, underside 3.4 m, strut band 3.2 m, rim 0.8 m, dome
 *    rise 3.6 m, top ~24 m (OSM's 25 m is a guess).
 *  - details from photos: the ribbed backs and the bands of the concave
 *    glass, concrete returns at the ends of the concave faces and a
 *    concrete band over the top floor (Decq, Vågen, Hodnett); the recessed
 *    storey under the concave faces at podium-roof level and the strut ring
 *    (Alaney2k); the podium colonnade and the ramp (Vågen, Hodnett).
 *  - colours: precast concrete warm light grey (#aaa9aa..#af9d86 in the
 *    photos), dome near white (#eceeee), glass dark slate (#52626d): pulled
 *    to the palette's lightness. Green roof on the podium (2010), from
 *    Alaney2k's photo.
 *
 * Night: the office floors glow behind the concave glass, the drum and the
 * chamber's clerestory are lit (window), and the towers' concrete is
 * floodlit (_FLOODLIGHT, 0.55 on the towers, 0.2 on the podium).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - City Hall, Toronto, Ontario.jpg, Jerome Decq, CC BY 2.0 (from the
 *    south-west, high)
 *  - Toronto city hall August 2017 01.jpg, Arild Vågen, CC BY-SA 4.0 (from
 *    the south-south-east)
 *  - Toronto City Hall - Toronto, Ontario 2019-05-10 (01).jpg, Ryan Hodnett,
 *    CC BY-SA 4.0 (from the south-south-east)
 *  - Toronto - ON - Rathaus und Nathan Phillips Square.jpg, Taxiarchos228,
 *    CC BY 3.0 (from the south-east)
 *  - Toronto City Hall Council Chamber and green roof.jpg, Alaney2k,
 *    CC BY-SA 4.0 (the saucer from the podium roof)
 *  - Ontario Superior Court of Justice and Toronto City Hall, Toronto,
 *    Ontario.jpg, Ken Lund, CC BY-SA 2.0 (the West Tower's back from
 *    University Avenue, west)
 * No commercial imagery, no 3D tiles, no 3D city model; no lidar in Canada.
 *
 * Doubts: the podium's height is OSM's guess; the north side is seen only
 * in distant views; the connectors from the drum to the towers
 * (way/963504343-344) are inside the podium and not drawn. The ribs are
 * drawn at about half their real density.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { type XY, walls, cap, inset } from './chi-aon-center'

// the towers are floodlit at night (their backs most), the podium faintly
const CONC = { ...finish('tch-concrete', 0xd2cdc2), floodlight: (p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : p[2] > 9 ? 0.55 : 0.2) }
const DOME = finish('tch-dome', 0xe6e8e5)
const GREEN = finish('tch-green-roof', 0x9cab84)
const WIN = PALETTE.window
const ROOF = PALETTE.roof

const C: XY = [-1.73, -3.87] // the chamber's centre, and the towers'
const DECK = 8 // podium roof
const STOREY = 3.4

const PODIUM: XY[] = [[-58.7, 53.9], [-58.7, -43.6], [-18.6, -53.4], [19.1, -53.6], [53.6, -53.6], [53.5, -36.3], [55.5, -36.1], [55.5, 54.5]]
// the ramp's south-west edge (the outline's curve), from the square up to the podium
const RAMP: XY[] = [[53.7, -77.7], [51.9, -74.0], [47.7, -68.7], [43.8, -64.7], [39.6, -61.1], [34.4, -58.0], [29.6, -55.7], [25.1, -54.5], [19.1, -53.6]]

type Q = { conc: Part; win: Part; roof: Part; dome: Part; green: Part }
const pol = (r: number, a: number): XY => [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a)]
const D2R = Math.PI / 180

/** A vertical cylindrical wall band, r from angle a0 to a1 (radians), facing out (or in, toward C). */
function arcWall(p: Part, r: number, a0: number, a1: number, z0: number, z1: number, seg: number, facingIn: boolean) {
  for (let k = 0; k < seg; k++) {
    const t0 = a0 + (a1 - a0) * k / seg, t1 = a0 + (a1 - a0) * (k + 1) / seg
    const A = pol(r, t0), B = pol(r, t1)
    const n0: V3 = [Math.cos(t0), Math.sin(t0), 0], n1: V3 = [Math.cos(t1), Math.sin(t1), 0]
    const s = facingIn ? -1 : 1
    const N0: V3 = [n0[0] * s, n0[1] * s, 0], N1: V3 = [n1[0] * s, n1[1] * s, 0]
    p.tri([A[0], A[1], z0], [B[0], B[1], z0], [B[0], B[1], z1], undefined, undefined, undefined, [N0, N1, N1])
    p.tri([A[0], A[1], z0], [B[0], B[1], z1], [A[0], A[1], z1], undefined, undefined, undefined, [N0, N1, N0])
  }
}
/** An annular sector cap between r0 and r1 at z, up or down. */
function arcCap(p: Part, r0: number, r1: number, a0: number, a1: number, z: number, seg: number, up = true) {
  for (let k = 0; k < seg; k++) {
    const t0 = a0 + (a1 - a0) * k / seg, t1 = a0 + (a1 - a0) * (k + 1) / seg
    const A = pol(r0, t0), B = pol(r1, t0), Cc = pol(r1, t1), Dd = pol(r0, t1)
    const P = (q: XY): V3 => [q[0], q[1], z]
    if (up) p.quad(P(A), P(B), P(Cc), P(Dd)); else p.quad(P(A), P(Dd), P(Cc), P(B))
  }
}
/** A radial end wall from r0 to r1 at angle a, facing toward increasing (side=1) or decreasing angle. */
function endWall(p: Part, r0: number, r1: number, a: number, z0: number, z1: number, side: 1 | -1) {
  const A = pol(r0, a), B = pol(r1, a)
  const P = (q: XY, z: number): V3 => [q[0], q[1], z]
  if (side > 0) p.quad(P(B, z0), P(A, z0), P(A, z1), P(B, z1)); else p.quad(P(A, z0), P(B, z0), P(B, z1), P(A, z1))
}

/**
 * One crescent tower: outer (convex) back from ro, concave glass face at ri,
 * recessed to rb for the storey above the podium; angles a0..a1 in degrees.
 */
function tower(q: Q, D: boolean, ro: number, ri: number, rb: number, a0d: number, a1d: number, top: number) {
  const a0 = a0d * D2R, a1 = a1d * D2R
  const span = a1d - a0d, seg = Math.round(span / (D ? 3 : 5))
  const zr = DECK + 4.4 // underside of the overhang over the recessed storey
  // the recessed storey: concave wall at rb with glazing, soffit above
  arcWall(q.conc, rb, a0, a1, DECK, zr, seg, true)
  arcWall(q.win, rb - 0.06, a0 + 2.5 / rb, a1 - 2.5 / rb, DECK + 0.3, zr - 0.6, seg, true)
  arcCap(q.conc, ri, rb, a0, a1, zr, seg, false)
  // main shaft
  arcWall(q.conc, ro, a0, a1, DECK, top - 0.6, seg, false)
  arcWall(q.conc, ri, a0, a1, zr, top - 0.6, seg, true)
  endWall(q.conc, rb, ro, a0, DECK, zr, -1); endWall(q.conc, ri, ro, a0, zr, top - 0.6, -1)
  endWall(q.conc, rb, ro, a1, DECK, zr, 1); endWall(q.conc, ri, ro, a1, zr, top - 0.6, 1)
  // bevelled roof edge: in by 0.5 over the last 0.6 m, then the roof
  {
    const b = 0.5, da = b / ro, db = b / ri
    const n = seg
    for (let k = 0; k < n; k++) {
      const t0 = a0 + (a1 - a0) * k / n, t1 = a0 + (a1 - a0) * (k + 1) / n
      const T = (r: number, t: number, z: number): V3 => { const p = pol(r, t); return [p[0], p[1], z] }
      q.conc.quad(T(ro, t0, top - 0.6), T(ro, t1, top - 0.6), T(ro - b, t1, top), T(ro - b, t0, top))
      q.conc.quad(T(ri, t1, top - 0.6), T(ri, t0, top - 0.6), T(ri + b, t0, top), T(ri + b, t1, top))
    }
    // the ends' bevels
    const E = (r: number, t: number, z: number): V3 => { const p = pol(r, t); return [p[0], p[1], z] }
    q.conc.quad(E(ro, a0, top - 0.6), E(ro - b, a0 + da, top), E(ri + b, a0 + db, top), E(ri, a0, top - 0.6))
    q.conc.tri(E(ro, a0, top - 0.6), E(ro, a0 + da, top - 0.6), E(ro - b, a0 + da, top))
    q.conc.quad(E(ri, a1, top - 0.6), E(ri + b, a1 - db, top), E(ro - b, a1 - da, top), E(ro, a1, top - 0.6))
    q.conc.tri(E(ro - b, a1 - da, top), E(ro, a1 - da, top - 0.6), E(ro, a1, top - 0.6))
    // roof: a narrow sector, slightly in from the bevels
    arcCap(q.roof, ri + b, ro - b, a0 + da, a1 - da, top, seg)
  }
  // concave face: glass between concrete returns at the ends and a band at the top
  const ret = D ? 3.2 : 3.6 // concrete return at each end, metres of arc
  const g0 = a0 + ret / ri, g1 = a1 - ret / ri
  const zTop = top - 2.4
  const per = D ? 1 : 2, h = STOREY * per, gap = D ? 0.9 : 1.3
  for (let z = zr + 0.6; z + h <= zTop + 0.01; z += h) arcWall(q.win, ri - 0.06, g0, g1, z + gap / 2, z + h - gap / 2, seg, true)
  // convex back: precast ribs, bold, at about half the real density
  const pitch = D ? 2.2 : 4.4, w = D ? 0.7 : 1.1, dep = D ? 0.4 : 0.45
  const L = (a1 - a0) * ro, n = Math.floor((L - 3) / pitch)
  const off = (L - n * pitch) / 2
  for (let k = 0; k <= n; k++) {
    const s = off + k * pitch, t0 = a0 + (s - w / 2) / ro, t1 = a0 + (s + w / 2) / ro
    const T = (r: number, t: number, z: number): V3 => { const p = pol(r, t); return [p[0], p[1], z] }
    const z0 = DECK + 0.5, z1 = top - 1.2
    q.conc.quad(T(ro + dep, t0, z0), T(ro + dep, t1, z0), T(ro + dep, t1, z1), T(ro + dep, t0, z1))
    q.conc.quad(T(ro, t0, z0), T(ro + dep, t0, z0), T(ro + dep, t0, z1), T(ro, t0, z1))
    q.conc.quad(T(ro + dep, t1, z0), T(ro, t1, z0), T(ro, t1, z1), T(ro + dep, t1, z1))
    q.conc.quad(T(ro, t0, z1), T(ro + dep, t0, z1), T(ro + dep, t1, z1), T(ro, t1, z1))
  }
}

/** A smooth surface of revolution about C from a (radius, z) profile. */
function lathe(p: Part, prof: XY[], seg: number) {
  for (let k = 0; k < seg; k++) {
    const a = (k / seg) * 2 * Math.PI, b = ((k + 1) / seg) * 2 * Math.PI
    for (let i = 0; i < prof.length - 1; i++) {
      const [r0, z0] = prof[i], [r1, z1] = prof[i + 1]
      const dz = z1 - z0, dr = r1 - r0, l = Math.hypot(dz, dr) || 1
      const nr = dz / l, nz = -dr / l
      const P = (r: number, t: number, z: number): V3 => { const q = pol(r, t); return [q[0], q[1], z] }
      const N = (t: number): V3 => [nr * Math.cos(t), nr * Math.sin(t), nz]
      if (r0 > 1e-6) p.tri(P(r0, a, z0), P(r0, b, z0), P(r1, b, z1), undefined, undefined, undefined, [N(a), N(b), N(b)])
      if (r1 > 1e-6) p.tri(P(r0, a, z0), P(r1, b, z1), P(r1, a, z1), undefined, undefined, undefined, [N(a), N(b), N(a)])
    }
  }
}
/** A square bar from A to B, w across, for struts and columns. */
function bar(p: Part, A: V3, B: V3, w: number) {
  const d: V3 = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], l = Math.hypot(...d)
  const u: V3 = [d[0] / l, d[1] / l, d[2] / l]
  let s: V3 = Math.abs(u[2]) < 0.9 ? [-u[1], u[0], 0] : [1, 0, 0]
  const sl = Math.hypot(...s); s = [s[0] / sl, s[1] / sl, s[2] / sl]
  const t: V3 = [u[1] * s[2] - u[2] * s[1], u[2] * s[0] - u[0] * s[2], u[0] * s[1] - u[1] * s[0]]
  const h = w / 2
  const ring = (P: V3) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => [P[0] + (s[0] * a + t[0] * b) * h, P[1] + (s[1] * a + t[1] * b) * h, P[2] + (s[2] * a + t[2] * b) * h] as V3)
  const r0 = ring(A), r1 = ring(B)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    p.quad(r0[j], r0[i], r1[i], r1[j])
  }
}

/**
 * A closed four-sided block over corners r (counter-clockwise from above),
 * bottom z0 (or per-corner `bot`), top per corner; sides in `side`, top in
 * `top`. `startEnd`/`endEnd` say whether to close the r[3]-r[0] / r[1]-r[2]
 * ends (left open where a neighbour continues).
 */
function prism(side: Part, top: Part, r: XY[], z0: number, zt: number[], startEnd = true, endEnd = true, bot?: number[]) {
  const zb = bot ?? r.map(() => z0)
  const P = (i: number, z: number): V3 => [r[i][0], r[i][1], z]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    if (i === 1 && !endEnd) continue
    if (i === 3 && !startEnd) continue
    side.quad(P(i, zb[i]), P(j, zb[j]), P(j, zt[j]), P(i, zt[i]))
  }
  top.quad(P(0, zt[0]), P(1, zt[1]), P(2, zt[2]), P(3, zt[3]))
}

function build(D: boolean) {
  const q: Q = { conc: new Part(), win: new Part(), roof: new Part(), dome: new Part(), green: new Part() }

  // ---- podium: ground storey recessed behind a colonnade, upper storey, deep fascia ----
  const pod = PODIUM
  const outer = inset(pod, -1.2), deck = inset(pod, -1.6)
  walls(q.win, pod, 0, 4.6) // the glazed, shaded ground storey
  // soffit under the upper storey
  for (let k = 0; k < pod.length; k++) {
    const j = (k + 1) % pod.length
    q.conc.quad([pod[k][0], pod[k][1], 4.6], [pod[j][0], pod[j][1], 4.6], [outer[j][0], outer[j][1], 4.6], [outer[k][0], outer[k][1], 4.6])
  }
  walls(q.conc, outer, 4.6, 5.4)
  {
    // the upper storey's band of windows, set back under the fascia
    const mid = inset(pod, -0.4)
    walls(q.win, mid, 5.4, 6.2)
    for (let k = 0; k < pod.length; k++) {
      const j = (k + 1) % pod.length
      q.conc.quad([outer[k][0], outer[k][1], 5.4], [outer[j][0], outer[j][1], 5.4], [mid[j][0], mid[j][1], 5.4], [mid[k][0], mid[k][1], 5.4])
      q.conc.quad([mid[k][0], mid[k][1], 6.2], [mid[j][0], mid[j][1], 6.2], [deck[j][0], deck[j][1], 6.2], [deck[k][0], deck[k][1], 6.2])
    }
  }
  // fascia, bevelled at the top, with a parapet lip
  walls(q.conc, deck, 6.2, DECK + 0.6)
  {
    const lip = inset(deck, 0.5)
    walls(q.conc, deck, DECK + 0.6, DECK + 1.0, lip)
    walls(q.conc, [...lip].reverse() as XY[], DECK + 1.0, DECK)
    cap(q.roof, lip, DECK)
  }
  // colonnade: columns along the fascia line, under the soffit
  {
    const pitch = D ? 7.5 : 15
    const colRing = inset(pod, -0.75)
    for (let k = 0; k < colRing.length; k++) {
      const a = colRing[k], b = colRing[(k + 1) % colRing.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 10) continue
      const n = Math.floor(L / pitch)
      for (let i = 1; i < n; i++) {
        const t = i / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t
        bar(q.conc, [x, y, 0], [x, y, 4.6], D ? 0.8 : 1.0)
      }
    }
  }
  // green roof on the podium, south of the chamber (2010), set on the deck
  for (const [x0, x1] of [[-46, -16], [12, 44]]) {
    const r: XY[] = [[x0, -44], [x1, -44], [x1, -32], [x0, -32]]
    cap(q.green, r, DECK + 0.05)
  }

  // ---- the ramp from the square to the podium roof ----
  {
    const n = RAMP.length, W = 6.5
    const inner: XY[] = RAMP.map((p, i) => {
      const a = RAMP[Math.max(0, i - 1)], b = RAMP[Math.min(n - 1, i + 1)]
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy)
      return [p[0] - dy / l * W, p[1] + dx / l * W] as XY // to the left of travel: north-east
    })
    // length along the ramp, for the slope
    const s = [0]; for (let i = 1; i < n; i++) s.push(s[i - 1] + Math.hypot(RAMP[i][0] - RAMP[i - 1][0], RAMP[i][1] - RAMP[i - 1][1]))
    const zAt = (i: number) => 1.0 + (DECK - 1.0) * s[i] / s[n - 1]
    const lerpXY = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    for (let i = 0; i < n - 1; i++) {
      const A = RAMP[i], B = RAMP[i + 1], Ai = inner[i], Bi = inner[i + 1], za = zAt(i), zb = zAt(i + 1)
      // the ramp's solid body; the walking surface is roof
      prism(q.conc, q.roof, [A, B, Bi, Ai], 0, [za, zb, zb, za], i === 0, false)
      // parapets 1 m high, 0.35 m thick, on both edges
      const k = 0.35 / W
      prism(q.conc, q.conc, [A, B, lerpXY(B, Bi, k), lerpXY(A, Ai, k)], 0, [za + 1, zb + 1, zb + 1, za + 1], false, false, [za, zb, zb, za])
      prism(q.conc, q.conc, [lerpXY(A, Ai, 1 - k), lerpXY(B, Bi, 1 - k), Bi, Ai], 0, [za + 1, zb + 1, zb + 1, za + 1], false, false, [za, zb, zb, za])
    }
  }

  // ---- the towers ----
  tower(q, D, 42.3, 29.2, 31.8, -47, 86, 99.5) // East Tower, 27 storeys
  tower(q, D, 41.0, 29.0, 31.6, 104, 215, 79.4) // West Tower, 20 storeys

  // ---- the council chamber ----
  {
    const seg = D ? 40 : 24
    // glass drum on the podium roof, with a concrete band under the saucer
    lathe(q.win, [[13.0, DECK], [13.0, DECK + 4.4]], seg)
    lathe(q.conc, [[13.0, DECK + 4.4], [13.0, 13.0]], seg)
    // the saucer: underside cone, clerestory, rim, shallow dome
    lathe(q.conc, [[12.6, 13.0], [16.5, 14.2], [20.8, 16.4], [21.0, 16.4]], seg)
    lathe(q.win, [[19.9, 16.4], [19.9, 19.6]], seg)
    lathe(q.dome, [[23.6, 19.6], [23.8, 19.9], [23.8, 20.4], [23.2, 20.8], [20.5, 21.9], [16, 22.9], [10, 23.6], [0, 24.0]], seg)
    // rim underside: a flat ring from the clerestory out to the rim
    lathe(q.dome, [[19.9, 19.6], [23.6, 19.6]], seg)
    // cone top ring under the clerestory
    lathe(q.conc, [[21.0, 16.4], [19.9, 16.4]], seg)
    // V-struts from the cone's edge to the rim
    const nv = D ? 24 : 12
    for (let k = 0; k < nv; k++) {
      const t = (k / nv) * 2 * Math.PI, dt = Math.PI / nv * 0.9
      const foot = pol(20.6, t)
      for (const s of [-1, 1]) {
        const head = pol(22.4, t + s * dt)
        bar(q.conc, [foot[0], foot[1], 16.5], [head[0], head[1], 19.6], D ? 0.45 : 0.6)
      }
    }
  }

  return [
    { part: q.conc, material: CONC },
    { part: q.win, material: WIN },
    { part: q.roof, material: ROOF },
    { part: q.dome, material: DOME },
    { part: q.green, material: GREEN },
  ]
}

async function write(file: string, parts: { part: Part; material: Swatch }[], maxTri: number, maxBytes: number) {
  const used = parts.filter(x => x.part.triangles > 0)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Toronto City Hall', used, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [43.6535302, -79.3839547], bearing: 343.5 })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write('tor-city-hall.glb', build(false), 5000, 250_000)
  await write('tor-city-hall.detail.glb', build(true), 40_000, 1536 * 1024)
}
