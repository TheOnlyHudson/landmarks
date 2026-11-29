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
  latheFlat(concrete, 0, 0, [[0, RING - 0.9], [7.0, RING - 0.9], [7.3, RING - 0.4], [7.0, RING + 0.15], [0, RING + 0.15]], detail ? 32 : 16, 0, false)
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
  fan(floor, ngon(0, 0, 27.5, 0.05, detail ? 32 : 16), true)
  box(floor, -2.2, 2.2, -1.0, 1.0, 0.05, 1.1) // altar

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
      box(concrete, cx - 0.6, cx + 0.6, cy - 0.6, cy + 0.6, 0, 0.3) // plinth
      const robe: XY[] = [[0.42, 0.3], [0.36, 1.4], [0.33, 2.4], [0.2, 2.62]]
      latheFlat(bronze, cx, cy, robe, detail ? 10 : 6, 0, false)
      latheFlat(bronze, cx, cy, [[0.2, 2.62], [0.17, 2.85], [0.14, 3.05], [0, 3.12]], detail ? 8 : 5)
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
