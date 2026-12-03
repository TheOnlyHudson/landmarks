/**
 * Cathedral of Brasília (Catedral Metropolitana Nossa Senhora Aparecida),
 * Oscar Niemeyer, 1958–70 — procedural, CC0-1.0.
 *
 *   bun generators/brasilia-cathedral.ts
 *
 * Writes models/brasilia-cathedral.glb (low) and
 * models/brasilia-cathedral.detail.glb.
 *
 * Scope: the hyperboloid of 16 curved concrete columns, the glass between
 * them (translucent, tinted blue like the Marianne Peretti stained glass),
 * the roof ring with the cross, the separate bell tower, and the four
 * bronze evangelists outside. Not the reflecting pool, the plaza, the
 * underground entrance ramp or the half-buried baptistery.
 *
 * Frame: origin at the centroid of OSM way/66379902 (-47.8755465 E
 * 15.7983445 S), bearing 0 (the cathedral is round; one column points
 * north as the OSM column parts do, roof:direction 6.3 ≈ 0 + 360/16·k).
 *
 * Evidence
 *  - OSM (OSM API, 2026-11): way/66379902 (outline, 57.6 m across),
 *    16 column parts way/826574368–826574413 (height 33), way/826854710
 *    (glass, pyramidal, 20 m); node/5401286211 "Sino" (historic=memorial)
 *    58 m NNW of the centre, taken as the bell tower's position.
 *  - Published (Wikipedia "Cathedral of Brasília"; IPHAN): hyperboloid of 16
 *    concrete columns of 90 t, 60 m across, 40 m tall; stained glass by
 *    Marianne Peretti (1990); four 3 m bronze evangelists by Alfredo
 *    Ceschiatti and Dante Croce at the entrance; free-standing bell tower
 *    with four bells.
 *  - Photos (Wikimedia Commons):
 *    1 "Brasilia Catedral 08 2005 03.jpg", Mariordo, CC BY-SA 4.0 — square-on
 *      elevation: column curve, waist, tips, cross;
 *    2 "Brasilia Cathedral Bell Tower.jpg", Cayambe, CC BY-SA 3.0 — cathedral
 *      and bell tower side by side (relative heights);
 *    3 "Brasilia Cathedral wide.jpg", Cayambe, CC BY-SA 3.0 — the pair from
 *      the street;
 *    4 "Cathedral and the bell tower.JPG", Leon petrosyan, CC BY-SA 4.0;
 *    5 "Vista Aérea da Catedral Metropolitana e Esplanada (14476179555).jpg",
 *      Mercado Viagens, CC BY 2.0 — aerial: plan, tower position;
 *    6 "Catedral Metropolitana de Brasília - Brasília - 20150603150521.jpg",
 *      Donatas Dabravolskas, CC BY-SA 4.0 — the stained glass from inside;
 *    7 "Catedral de Brasília - DSC00233.JPG", Daderot, CC0, and "Catedral
 *      Metropolitana de Brasília (16422768494).jpg", Agência Brasília, CC BY
 *      2.0 — the evangelists in a row on the approach;
 *    8 "Catedral de Brasília - DSC00257.JPG", Daderot, CC0 — the crown.
 * Measured (OSM): diameter at the feet (57.6 m), column count and bearing.
 * Published: 40 m height (the cross; column tips about 37 m, photo 1-2).
 * Estimated (photos 1, 2): column centre-line and thickness, the waist
 *   (about 16 m across at 25 m), the roof ring at 28 m, the tower (28 m,
 *   bell beam 11.6 m), statue spacing.
 * Simplified: the stained glass is one translucent blue; the statues are
 *   simple robed figures; the cross's rays are four thin bars.
 * Look-only: none.
 * Doubts: the bell tower's position is from an OSM memorial node named
 *   "Sino" checked against the aerial (photo 5); its beam's direction and
 *   the statues' exact places are estimated.
 *
 * Fixes (2026-12 sweep):
 *  - The map's ground: the nave floor was one fan (a centre and a rim), so
 *    inside the drum the lowest vertex in each cell of the map's contact
 *    grid was a column's or the glass's, at every height, and the map took
 *    the model for one built over the terrain (`follows`): it stood it on
 *    the bare z12 DEM (Mapterhorn has no z15 here), up to 0.8 m over it on
 *    the east, the glass's foot up to 1.1 m under it on the west. The floor
 *    is now eight rings, so the map reads a level floor and fills the
 *    ground under it. The fill still leaves the west about 1 m above the
 *    lowest ground (`terrain.ts grid -47.8755465 -15.7983445 60 5 --zoom
 *    12`), so the columns, glass, roof ring and cross stand LIFT = 1.15 m
 *    up on a plain round concrete plinth (r 29.2, to the columns' feet);
 *    the nave floor stays at y = 0.05, sunk inside the glass behind the
 *    plinth's inner wall, as the real nave is sunk below the plaza. The
 *    evangelists' plinths are 0.75 m, not 0.3 m, so they clear the ground
 *    on the approach. The tower is unchanged. Elevation stays 0.
 *  - The roof ring (r 7.3) sat inside the columns without touching a face
 *    and short of the glass (on the columns' centre-line, r 7.9), which
 *    also stopped short of it, leaving a slot open to the sky between the
 *    columns. The ring now reaches r 8.1 with a corner on each column's
 *    side face, and the glass runs up into the ring's band.
 *  - The bell tower's shaft had no top under the beam; now capped.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { box, fan, frame, latheFlat, latheSmooth, ngon, obox, quadN, saveLods, triN, type Mat, type XY } from './chichen-itza-el-castillo'

const N = 16
// column centre-line in the radial plane, [r, z], foot to tip (photo 1)
const CL: XY[] = [[28.8, 0], [23.6, 2.7], [19.2, 5.8], [15.5, 9.4], [12.5, 13.4], [10.3, 17.5], [8.9, 21.3], [8.0, 24.6], [7.8, 27.5], [8.2, 30.4], [9.0, 33.2], [10.1, 35.6], [11.2, 37.6]]
// thickness across the centre-line in the radial plane, at the same points
const TK = [0.3, 1.3, 2.0, 2.5, 2.8, 2.9, 2.9, 2.8, 2.6, 2.3, 1.8, 1.1, 0.2]
// tangential width (the face you see head-on), at the same points
const WD = [1.0, 1.6, 1.9, 2.15, 2.35, 2.45, 2.45, 2.4, 2.3, 2.2, 1.9, 1.4, 0.45]
const RING = 28.0 // the roof ring
/** The nave floor's rings (see Fixes) and its edge, just inside the glass's foot; the plinth's outer edge. */
const FLOOR_RINGS = 8, FLOOR_SEG = 32, FLOOR_R = 28.3, PLINTH_R = 29.2
/** How far the cathedral (not the tower or the statues) stands up on its plinth (see Fixes). */
const LIFT = 1.15
/** The evangelists' plinths: 0.75 m, not 0.3, so they clear the map's ground (see Fixes). */
const STATUE_PLINTH = 0.75

/** Resample a polyline (and per-point values) to n points by arc length. */
function resample(pts: XY[], vals: number[][], n: number) {
  const d = [0]
  for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
  const out: { p: XY; v: number[] }[] = []
  for (let k = 0; k < n; k++) {
    const s = (d[d.length - 1] * k) / (n - 1)
    let i = 0
    while (i < d.length - 2 && d[i + 1] < s) i++
    const t = (s - d[i]) / (d[i + 1] - d[i] || 1)
    out.push({ p: [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t], v: vals.map((a) => a[i] + (a[i + 1] - a[i]) * t) })
  }
  return out
}

function build(detail: boolean): Mat[] {
  const concrete = new Part()
  const glass = new Part()
  const bronze = new Part() // statues and bells
  const metal = new Part() // the cross
  const floor = new Part() // the nave floor seen through the glass

  const S = detail ? 30 : 13
  const prof = resample(CL, [TK, WD], S)
  // the profile's two edges in (r, z): inner (towards the axis) and outer
  const edges = prof.map(({ p, v }, k) => {
    const a = prof[Math.max(0, k - 1)].p, b = prof[Math.min(S - 1, k + 1)].p
    const tr = b[0] - a[0], tz = b[1] - a[1], l = Math.hypot(tr, tz) || 1
    const nr = tz / l, nz = -tr / l // normal pointing outward-ish (towards +r below the waist)
    const h = v[0] / 2
    return { o: [p[0] + nr * h, Math.max(0, p[1] + nz * h)] as XY, i: [p[0] - nr * h, Math.max(0, p[1] - nz * h)] as XY, w: v[1] / 2, c: p }
  })

  for (let c = 0; c < N; c++) {
    const th = Math.PI / 2 + (c / N) * Math.PI * 2 // column 0 points north
    const er: XY = [Math.cos(th), Math.sin(th)], et: XY = [-er[1], er[0]]
    const P = ([r, z]: XY, s: number): V3 => [er[0] * r + et[0] * s, er[1] * r + et[1] * s, z]
    for (let k = 0; k < S - 1; k++) {
      const A = edges[k], B = edges[k + 1]
      // outer face, inner face, two side faces
      quadN(concrete, P(A.o, -A.w), P(A.o, A.w), P(B.o, B.w), P(B.o, -B.w), [er[0] * (B.o[1] - A.o[1]), er[1] * (B.o[1] - A.o[1]), -(B.o[0] - A.o[0])])
      quadN(concrete, P(A.i, A.w), P(A.i, -A.w), P(B.i, -B.w), P(B.i, B.w), [-er[0] * (B.i[1] - A.i[1]), -er[1] * (B.i[1] - A.i[1]), B.i[0] - A.i[0]])
      for (const sg of [-1, 1]) quadN(concrete, P(A.o, sg * A.w), P(A.i, sg * A.w), P(B.i, sg * B.w), P(B.o, sg * B.w), [et[0] * sg, et[1] * sg, 0])
    }
  }

  // glass between neighbouring columns, along their centre-lines, up to the ring
  {
    const g = edges.filter((e) => e.c[1] <= RING + 0.01)
    // and one last edge inside the roof ring's band, so the glass runs into
    // the ring instead of stopping short of it
    {
      const zg = RING - 0.4, k = edges.findIndex((e) => e.c[1] > zg)
      const A = edges[k - 1], B = edges[k], t = (zg - A.c[1]) / (B.c[1] - A.c[1])
      if (g[g.length - 1].c[1] < zg - 0.01) g.push({ ...A, c: [A.c[0] + (B.c[0] - A.c[0]) * t, zg], w: A.w + (B.w - A.w) * t })
    }
    for (let c = 0; c < N; c++) {
      const t0 = Math.PI / 2 + (c / N) * Math.PI * 2, t1 = Math.PI / 2 + ((c + 1) / N) * Math.PI * 2
      const P = (r: number, z: number, t: number, off: number): V3 => {
        const a = t + off / Math.max(r, 1)
        return [Math.cos(a) * r, Math.sin(a) * r, z]
      }
      for (let k = 0; k < g.length - 1; k++) {
        const A = g[k], B = g[k + 1]
        const a0 = P(A.c[0], A.c[1], t0, A.w), a1 = P(A.c[0], A.c[1], t1, -A.w), b1 = P(B.c[0], B.c[1], t1, -B.w), b0 = P(B.c[0], B.c[1], t0, B.w)
        const mid: V3 = [(a0[0] + a1[0]) / 2, (a0[1] + a1[1]) / 2, 0]
        quadN(glass, a0, a1, b1, b0, mid)
      }
    }
  }

  // roof ring and slab at the waist, the cross on top
  // its rim reaches just past the columns' centre-line (r 7.9 there), so
  // it closes over the glass, with a corner on each column's side face
  {
    const rr = 8.1, a0 = Math.PI / 2 + Math.asin(1.15 / rr)
    latheFlat(concrete, 0, 0, [[0, RING - 0.9], [rr - 0.3, RING - 0.9], [rr, RING - 0.4], [rr - 0.3, RING + 0.15], [0, RING + 0.15]], detail ? 32 : 16, a0, false)
  }
  {
    const z0 = RING + 0.15, zTop = 40
    box(metal, -0.18, 0.18, -0.18, 0.18, z0, zTop)
    box(metal, -2.4, 2.4, -0.15, 0.15, zTop - 2.4, zTop - 2.1)
    box(metal, -0.15, 0.15, -2.4, 2.4, zTop - 2.4, zTop - 2.1)
    if (detail) for (const a of [Math.PI / 4, -Math.PI / 4]) {
      const u: XY = [Math.cos(a), Math.sin(a)]
      obox(metal, [0, 0], u, 1.6, 0.08, zTop - 2.33, zTop - 2.17)
    }
  }
  // the nave floor, a little above y = 0 inside the glass (the real nave
  // is sunk below the plaza; this is what shows through the glass)
  // as rings, not one fan, so the map reads it as the level floor it is
  // (see Fixes: with only its rim and centre the map took the model for
  // one built over the terrain)
  {
    const nr = FLOOR_RINGS, ns = FLOOR_SEG
    const rings = Array.from({ length: nr }, (_, i) => ngon(0, 0, (FLOOR_R * (i + 1)) / nr, 0.05, ns, i % 2 ? Math.PI / ns : 0))
    fan(floor, rings[0], true)
    for (let i = 0; i < nr - 1; i++) {
      const a = rings[i], b = rings[i + 1]
      for (let k = 0; k < ns; k++) {
        const k1 = (k + 1) % ns
        if (i % 2 === 0) { floor.tri(a[k], b[k], b[k1]); floor.tri(a[k], b[k1], a[k1]) }
        else { floor.tri(a[k], b[k1], a[k1]); floor.tri(a[k], b[k], b[k1]) }
      }
    }
  }
  box(floor, -2.2, 2.2, -1.0, 1.0, 0.05, 1.1) // altar

  // ---- the round plinth (see Fixes): the columns, glass, ring and cross go
  // up by LIFT onto a plain concrete ring; the nave floor stays down, sunk
  // below the plinth's top inside the glass as the real nave is below the
  // plaza
  for (const p of [concrete, glass, metal]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT
  {
    const a0 = FLOOR_RINGS % 2 ? 0 : Math.PI / FLOOR_SEG, zt = LIFT + 0.05
    const inner = ngon(0, 0, FLOOR_R, 0.05, FLOOR_SEG, a0), outer = ngon(0, 0, PLINTH_R, 0, FLOOR_SEG, a0)
    const up = (r: V3[], z: number) => r.map(([x, y]) => [x, y, z] as V3)
    concrete.loft([outer, up(outer, zt)]) // the outer wall
    concrete.loft([up(inner, zt), inner]) // the inner wall, facing the nave
    for (let k = 0; k < FLOOR_SEG; k++) { const j = (k + 1) % FLOOR_SEG; concrete.quad(up(outer, zt)[k], up(outer, zt)[j], up(inner, zt)[j], up(inner, zt)[k]) }
  }

  // ---- the bell tower (OSM node "Sino", 58 m NNW)
  {
    const T: XY = [-23.3, 53.3]
    const r = Math.hypot(T[0], T[1])
    const u: XY = [-T[1] / r, T[0] / r] // beam runs across the line to the cathedral
    const F = frame(T, u)
    // a fin-like shaft: wide and thin at the foot, square above
    const ring = (hu: number, hv: number, z: number): V3[] => [F(-hu, -hv, z), F(hu, -hv, z), F(hu, hv, z), F(-hu, hv, z)]
    const prof: [number, number, number][] = [[3.4, 1.1, 0], [1.6, 0.8, 6], [0.8, 0.65, 14], [0.6, 0.6, 24.2]]
    const rings = prof.map(([a, b, z]) => ring(a, b, z))
    concrete.loft(rings)
    fan(concrete, rings[rings.length - 1], true) // the shaft's top, under the beam
    // the bell beam: a deck, five fins rising from it, a back plate
    const L = 5.8, Dp = 1.2, zb = 24.2
    concrete.loft([ring(L, Dp, zb), ring(L, Dp, zb + 0.9)])
    fan(concrete, ring(L, Dp, zb + 0.9), true)
    fan(concrete, ring(L, Dp, zb), false)
    for (let k = 0; k <= 4; k++) {
      const a = -L + 0.2 + (k * (2 * L - 0.4)) / 4
      const fr: V3[] = [F(a - 0.17, -Dp, zb + 0.9), F(a + 0.17, -Dp, zb + 0.9), F(a + 0.17, Dp, zb + 0.9), F(a - 0.17, Dp, zb + 0.9)]
      concrete.loft([fr, fr.map(([x, y, z]) => [x, y, z + 2.4] as V3)])
      fan(concrete, fr.map(([x, y, z]) => [x, y, z + 2.4] as V3), true)
    }
    // bells hanging from a bar in each bay
    for (let k = 0; k < 4; k++) {
      const a = -L + 0.2 + ((k + 0.5) * (2 * L - 0.4)) / 4
      const c = F(a, 0, 0)
      box(metal, c[0] - 0.06, c[0] + 0.06, c[1] - 0.06, c[1] + 0.06, zb + 2.0, zb + 2.6)
      latheSmooth(bronze, c[0], c[1], [[0.55, zb + 1.0], [0.5, zb + 1.15], [0.38, zb + 1.5], [0.3, zb + 1.9], [0.0, zb + 2.05]], detail ? 12 : 6)
    }
    void quadN
    void triN
  }

  // ---- the four evangelists on the approach, in a row towards the tower
  {
    const dir: XY = [-0.40, 0.92] // towards the bell tower
    const side: XY = [dir[1], -dir[0]]
    for (let k = 0; k < 4; k++) {
      const d = 33 + k * 4.2, s = (k % 2 ? 1 : -1) * 1.6
      const cx = dir[0] * d + side[0] * s, cy = dir[1] * d + side[1] * s
      // plinth, STATUE_PLINTH tall (see Fixes), the figure on it
      const h = STATUE_PLINTH, up = (prof: XY[]): XY[] => prof.map(([r, z]) => [r, z - 0.3 + h])
      box(concrete, cx - 0.6, cx + 0.6, cy - 0.6, cy + 0.6, 0, h)
      const robe: XY[] = [[0.42, 0.3], [0.36, 1.4], [0.33, 2.4], [0.2, 2.62]]
      latheFlat(bronze, cx, cy, up(robe), detail ? 10 : 6, 0, false)
      latheFlat(bronze, cx, cy, up([[0.2, 2.62], [0.17, 2.85], [0.14, 3.05], [0, 3.12]]), detail ? 8 : 5)
    }
  }

  return [
    { part: concrete, material: { ...finish('cathedral-concrete', 0xf1efe9), floodlight: (_p: V3, n: V3) => (n[2] > 0.85 ? 0.2 : 0.85) } },
    { part: glass, material: { ...finish('glass', 0x4c6f8c, 0.2), opacity: 0.62, doubleSided: true } },
    { part: bronze, material: finish('cathedral-bronze', 0x5f6c5c) },
    { part: metal, material: finish('metal', 0x8f949a, 0.5) },
    { part: floor, material: finish('cathedral-floor', 0xd9d2c4) },
  ]
}

if (import.meta.main) {
  const extras = { bearing: 0, osm: 'way/66379902' }
  await saveLods('brasilia-cathedral', 'Cathedral of Brasília', build(false), build(true), extras, 5000)
}
