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
 * drawn at about half their real density. The ramp follows the photos
 * rather than OSM at its foot: OSM tapers it to a point between the curve
 * and a straight east side (x 53.7), but the photos show a walk about 8 m
 * wide right down to the square, so the band's lower 10 m stands up to 7 m
 * east of the outline (OSM may stop where the walls leave the ground). Where
 * the band runs along the podium the fascia stands over its inner edge; the
 * podium's coping runs on across the head of the ramp (the real roof edge
 * is open there).
 *
 * Fixed (ramp looked hollow): the ramp was offset to the wrong side of the
 * OSM curve (the "left of travel" normal points south-west, not north-east),
 * so it stood 6.5 m outside the footprint with an open gap to the podium
 * and an open top end, and its parapets were open boxes at both ends. It is
 * now a closed solid band of constant width inside the curve: walk, both
 * side walls to the base, the foot face and an end wall at the fascia line,
 * with closed parapets. Also the podium coping's inner face was wound
 * outward (the reversed ring drawn top-down), so it was culled from the
 * roof; it is now drawn bottom-up and faces the roof. Flicker: the green
 * roof lay 5 cm over the grey roof, so it is now planting beds 0.25 m high
 * with a concrete kerb; the tower glass was drawn on chords of its own,
 * which crossed the concrete's chords and came within 0.03 m of it, so it
 * now follows the wall's chords exactly 0.06 m in (glassArc).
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
// the ramp's outer (south-west) edge, the outline's curve, from the foot in
// the square up to the podium; the walk is RAMP_W wide (Vågen, Hodnett:
// about 8 m, constant to the square), its foot FOOT above the model's base,
// the square's grade there (tools/terrain.ts)
const RAMP_W = 8
const FOOT = 1.0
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
/**
 * Glass on the inside of a concave wall drawn by arcWall(r, a0, a1, seg):
 * panels on the wall's own chords, from angle g0 to g1, set 0.06 m in
 * toward C. Panels on chords of their own would cross the wall's chords and
 * come within 0.03 m of the concrete, which flickers.
 */
function glassArc(p: Part, r: number, a0: number, a1: number, g0: number, g1: number, z0: number, z1: number, seg: number, gap = 0.06) {
  for (let k = 0; k < seg; k++) {
    const t0 = a0 + (a1 - a0) * k / seg, t1 = a0 + (a1 - a0) * (k + 1) / seg
    const s0 = Math.max(t0, g0), s1 = Math.min(t1, g1)
    if (s1 <= s0 + 1e-9) continue
    // the wall's corners moved in along the radius so both neighbouring
    // chords stay exactly `gap` off the wall, and the panels share corners
    const ri = r - gap / Math.cos((t1 - t0) / 2), A = pol(ri, t0), B = pol(ri, t1)
    const at = (t: number): XY => { const u = (t - t0) / (t1 - t0); return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u] }
    const P = at(s0), Q = at(s1)
    const N0: V3 = [-Math.cos(s0), -Math.sin(s0), 0], N1: V3 = [-Math.cos(s1), -Math.sin(s1), 0]
    p.tri([P[0], P[1], z0], [Q[0], Q[1], z0], [Q[0], Q[1], z1], undefined, undefined, undefined, [N0, N1, N1])
    p.tri([P[0], P[1], z0], [Q[0], Q[1], z1], [P[0], P[1], z1], undefined, undefined, undefined, [N0, N1, N0])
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
  glassArc(q.win, rb, a0, a1, a0 + 2.5 / rb, a1 - 2.5 / rb, DECK + 0.3, zr - 0.6, seg)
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
  for (let z = zr + 0.6; z + h <= zTop + 0.01; z += h) glassArc(q.win, ri, a0, a1, g0, g1, z + gap / 2, z + h - gap / 2, seg)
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

/** A planar convex face, fanned from its first corner, skipping slivers (the ramp's foot is a point). */
function face(p: Part, v: V3[]) {
  for (let i = 1; i < v.length - 1; i++) {
    const a = v[0], b = v[i], c = v[i + 1]
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    if (Math.hypot(u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]) > 1e-6) p.tri(a, b, c)
  }
}
/**
 * A closed four-sided block, corners r counter-clockwise from above, with
 * per-corner bottom and top; the r[0]-r[1] / r[2]-r[3] ends are drawn when
 * `startEnd` / `endEnd` (left open where a neighbour continues).
 */
function solid(p: Part, r: XY[], bot: number[], top: number[], startEnd: boolean, endEnd: boolean) {
  const P = (i: number, z: number): V3 => [r[i][0], r[i][1], z]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    if ((i === 0 && !startEnd) || (i === 2 && !endEnd)) continue
    face(p, [P(i, bot[i]), P(j, bot[j]), P(j, top[j]), P(i, top[i])])
  }
  face(p, [P(0, top[0]), P(1, top[1]), P(2, top[2]), P(3, top[3])])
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
    // the coping's inner face, turned toward the roof (the ring reversed, bottom to top)
    walls(q.conc, [...lip].reverse() as XY[], DECK, DECK + 1.0)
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
    // raised 0.25 m as planting beds with a concrete kerb, clear of the grey
    // roof (a sheet 5 cm over it flickered)
    walls(q.conc, r, DECK, DECK + 0.25)
    cap(q.green, r, DECK + 0.25)
  }

  // ---- the ramp from the square to the podium roof ----
  // A closed solid band RAMP_W wide, level across, inside the OSM curve (its
  // outer, west wall) toward the podium. It starts at the square's grade at
  // the foot (Vågen, Hodnett: the walk is flush with the square), its walls
  // carried down to the model's base below the drawn ground, and climbs
  // along the curve to the deck where the curve meets the fascia line. The
  // band is cut at the fascia line and closed there with an end wall; the
  // podium's fascia stands over the part of the walk that runs along it,
  // and the parapets run into the podium's coping.
  {
    const yF = PODIUM[3][1] - 1.6 // the deck ring's south edge: the fascia line
    // the curve, with a point added where it crosses the fascia line
    const C: XY[] = []
    for (let i = 0; i < RAMP.length; i++) {
      const a = RAMP[i], b = RAMP[i + 1]
      C.push(a)
      if (b && a[1] < yF && b[1] > yF) { const t = (yF - a[1]) / (b[1] - a[1]); C.push([a[0] + (b[0] - a[0]) * t, yF]) }
    }
    const n = C.length
    const s = [0]; for (let i = 1; i < n; i++) s.push(s[i - 1] + Math.hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1]))
    const f = C.findIndex(p => p[1] >= yF - 1e-6) // the curve's fascia point
    const h = s.map(v => FOOT + (DECK - FOOT) * Math.min(1, v / s[f]))
    // unit normal to the right of travel: in, toward the podium
    const nrm = (i: number): XY => {
      const a = C[Math.max(0, i - 1)], b = C[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy)
      return [dy / l, -dx / l]
    }
    const off = (i: number, d: number): XY => { const m = nrm(i); return [C[i][0] + m[0] * d, C[i][1] + m[1] * d] }
    const I = C.map((_, i) => off(i, RAMP_W))
    type P3 = [number, number, number]
    // clip a polygon (plan + height) to the south of the fascia line
    const clip = (poly: P3[]): P3[] => {
      const out: P3[] = []
      for (let k = 0; k < poly.length; k++) {
        const a = poly[k], b = poly[(k + 1) % poly.length], ina = a[1] <= yF + 1e-9, inb = b[1] <= yF + 1e-9
        if (ina) out.push(a)
        if (ina !== inb) { const t = (yF - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * t, yF, a[2] + (b[2] - a[2]) * t]) }
      }
      return out
    }
    const wall = (a: P3, b: P3) => face(q.conc, [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], b[2]], [a[0], a[1], a[2]]])
    const onCut = (p: P3) => Math.abs(p[1] - yF) < 1e-6
    for (let i = 0; i < n - 1; i++) {
      // one strip, counter-clockwise: C_i, I_i, I_i+1, C_i+1
      const ring: P3[] = [[...C[i], h[i]], [...I[i], h[i]], [...I[i + 1], h[i + 1]], [...C[i + 1], h[i + 1]]]
      if (ring.every(p => p[1] > yF + 1e-9)) continue
      const top = clip(ring)
      if (top.length < 3) continue
      face(q.roof, top.map(p => [p[0], p[1], p[2]] as V3))
      // side walls: the inner and outer edges, the foot, and the cut along the fascia line
      for (const [a, b, draw] of [[ring[1], ring[2], true], [ring[3], ring[0], true], [ring[0], ring[1], i === 0]] as [P3, P3, boolean][]) {
        if (!draw) continue
        const seg = clip([a, b]) // a two-point "polygon": the part south of the line
        if (seg.length >= 2) wall(seg[0], seg[1])
      }
      for (let k = 0; k < top.length; k++) {
        const a = top[k], b = top[(k + 1) % top.length]
        if (onCut(a) && onCut(b) && Math.hypot(b[0] - a[0], b[1] - a[1]) > 1e-6) wall(a, b)
      }
    }
    // parapets 1 m high, 0.35 m thick, on both edges from the foot to the
    // fascia line, closed at both ends
    const t = 0.35
    const parapet = (outerE: XY[], innerE: XY[], hh: number[]) => {
      for (let i = 0; i < outerE.length - 1; i++) {
        const j = i + 1
        solid(q.conc, [outerE[i], innerE[i], innerE[j], outerE[j]], [hh[i], hh[i], hh[j], hh[j]], [hh[i] + 1, hh[i] + 1, hh[j] + 1, hh[j] + 1], i === 0, j === outerE.length - 1)
      }
    }
    parapet(C.slice(0, f + 1), C.slice(0, f + 1).map((_, i) => off(i, t)), h.slice(0, f + 1))
    {
      // the inner edge, cut where it reaches the fascia line
      const k = I.findIndex(p => p[1] >= yF), u = (yF - I[k - 1][1]) / (I[k][1] - I[k - 1][1])
      const lerp = (a: XY, b: XY): XY => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]
      const inE = [...I.slice(0, k), lerp(I[k - 1], I[k])]
      const inI = [...C.slice(0, k).map((_, i) => off(i, RAMP_W - t)), lerp(off(k - 1, RAMP_W - t), off(k, RAMP_W - t))]
      const hh = [...h.slice(0, k), h[k - 1] + (h[k] - h[k - 1]) * u]
      // the inside of the walk first, so the ring runs counter-clockwise
      parapet(inI, inE, hh)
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
