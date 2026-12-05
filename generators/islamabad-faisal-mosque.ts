/**
 * Faisal Mosque, Islamabad: procedural, CC0-1.0.
 * bun generators/islamabad-faisal-mosque.ts
 *
 * Vedat Dalokay's tent mosque (1986): the prayer hall's eight sloped
 * triangular concrete shells meeting at a peak over a square plan, with a
 * ribbed (west, north, south) or latticed (east, the courtyard) triangular
 * gable recessed under each side's shell edge, a glazed strip down each
 * diagonal valley, the four pencil minarets on the hall's diagonals, and the
 * raised courtyard platform with its flat-roofed porticoes round three sides.
 * Writes models/islamabad-faisal-mosque.glb (low) and
 * models/islamabad-faisal-mosque.detail.glb (the gable ribs at their real
 * pitch, the minarets' grooves and bands, twice the portico columns).
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 346 so the
 * hall's sides run along the axes (the qibla, the hall's back, faces model
 * west). Origin: the area centroid of the complex outline (relation/12715128),
 * lng 73.0380383 lat 33.7299009, on the lowest ground under it (its east end).
 *
 * OSM (ODbL): relation/12715128 (the complex outline, "Faisal Mosque",
 * height 8: the courtyard platform and the hall's terrace); the hall's eight
 * white shells relation/3347821, 3347822, 3347823, 3347824, 3347827,
 * 3347829, 3347830, 3347831 (height 55, roof:height 45, skillion) and the
 * four glass valley slivers relation/3347825, 3347826, 3347828, 3347832
 * (roof:material glass); the minarets way/248650054, 248650056, 248650061,
 * 248650067 (height 90) on their bases way/153399795, 248650059, 248650063,
 * 248650075 (11 m square, height 50 as a pyramid: the flared foot); the
 * apex's four fins way/248650055, 248650058, 248650071, 248650073 (60).
 * The OSM plan gives the hall square (81 x 75 m between the shell corners,
 * drawn 78 m square on the minarets' centre, which is 2.5 m east of OSM's
 * hall centre; the photos show it square and centred), the shells' plan
 * (each white shell: a corner, the mid-point of a side and the centre; the
 * glass slivers along the diagonals, 5.5 m wide at the corner), and the
 * minarets' square, 92.5 m between centres.
 *
 * Heights. Published: minarets 88-90 m (Wikipedia, "Faisal Mosque"; OSM
 * 90). Measured from "Faisal Mosque Front Sunset.jpg" (east, square on;
 * the front and back minaret pairs put the camera about 173 m from the
 * hall's centre, so each depth has its own scale), with the minaret at 82 m
 * above the 8.5 m platform: the shells' peak 35 m above the platform, the
 * gables' apexes 24 m (the side gables' tops show as the shoulders of the
 * silhouette, about 11 m under the peak), the apex fins to 41 m, the
 * crescent's top 47 m;
 * the minaret's gallery at 57 to 62 m, its spire from 65 m; foot 6 m tall
 * and 9.6 m square (OSM 11 m: the foot's skirt), shaft 7.2 m tapering to
 * 5.6 m (review: the first pass's 5.6 m read too thin against the photos).
 * Platform 8 m above the lowest ground (OSM height 8; the map's z12 terrain
 * falls about 7 m from the hall to the east end, so the hall's terrace is
 * near grade at the back and the courtyard is reached up stairs at the east,
 * as the photos show).
 *
 * Estimated: the gables recessed 2.5 m under the shell edge; the shells
 * 1.2 m thick; rib pitch 3.1 m (detail) / 3.6 m (low), ribs 1.25-1.4 m wide and
 * 2.2 m deep (counted from "Faisal Mosque 1.jpg": about 22 ribs a side); the
 * east gable's lattice and the entrance porch under it (from "Faisal Mosque
 * Front Sunset.jpg"); the porticoes' plan (a U round the courtyard's north,
 * east and south edges, 14 to 18 m deep, roof 7 m above the platform, from
 * the aerials "Top Aerial view of Faisal Mosque.jpg" and "Aerial view of
 * Faisal Mosque complex.jpg"), left open across the south notch the OSM
 * outline shows (x 5 to 73). The courtyard platform's top is drawn (it is
 * the structure the model replaces); its pools, planters and paving are not.
 *
 * Photos (Wikimedia Commons; evidence):
 * - "Faisal Mosque 1.jpg", Guilhem Vellut, CC BY 2.0 (north side, square on)
 * - "Ali Mujtaba WLM2015 FAISAL MOSQUE m 10.jpg", Ali Mujtaba, CC BY-SA 4.0 (south-west corner)
 * - "Faisal Maseet.JPG", Khalid Mahmood, CC BY-SA 3.0 (corner)
 * - "Faisal Mosque Front Sunset.jpg", Rao Umair Khan, CC BY-SA 4.0 (east, from the courtyard)
 * - "Faisal mashid, Islamabad.jpg", Moazam Azeem, CC BY-SA 4.0 (courtyard)
 * - "National Faisal Mosque Islamabad.jpg", Marsmux, CC BY-SA 4.0 (south-east, stairs)
 * - "Faisal Mosque View.jpg", Gaffar777, CC BY-SA 4.0 (porticoes)
 * - "Top Aerial view of Faisal Mosque.jpg", Mhtoori, CC BY-SA 4.0 (plan)
 * - "Aerial View of Faisal Mosque.jpg", Mhtoori, CC BY-SA 4.0 (from the east)
 * - "Aerial view of Faisal Mosque complex.jpg", M Umer Tahir, CC BY-SA 4.0
 * - "Faisal Mosque - Bird's Eye View.jpg", Ahmed Iftikhar Sarmad, CC BY-SA 4.0
 * - "Faisal Mosque snuggled in the hills of Margalla.jpg", Shoaib Zafar, CC BY-SA 4.0
 * - "Faisal Mosque plaza at night.jpg", Ali Mujtaba, CC BY-SA 4.0 (night)
 * No look-only sources were used.
 *
 * Doubts: the minaret's section is drawn as a chamfered square (the real one
 * is a square with deep grooved faces); the porticoes' columns and lattice
 * roofs are simplified to flat slabs on square posts; the east wing's lower
 * storeys (below the platform, facing the car park) are plain platform wall.
 *
 * Colours (review round 1): the shells warm cream marble with thin grey
 * seams, the valley glazing a thin dark grey strip, the minarets buff-grey
 * concrete.
 *
 * Night: the shells and minarets are floodlit white; the gables glow as
 * windows (the hall is lit inside, and the gables read as lit screens in
 * night photos).
 *
 * Fix pass (flicker, floating, open edges): the minarets' gallery openings and
 * shaft slots stand 0.06 m off the concrete (they were 3 cm); the gallery's
 * top ring flares out to the spire's foot, closing the open ring between
 * them that left the spire loose in the detail model; each shell's edge along
 * the glazed valley is closed down to its underside (it was an open slit
 * into the slab).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { flat, prism, type XY } from './sf-de-young'

type Mat = { part: Part; material: MaterialSpec }

const P = 8.5 // the platform's top (OSM 8; 0.5 m more clears the map's z12 terrain, which bulges over the hall)
const HC: XY = [-86.2, -3.7] // the hall's centre (the minarets' centre)
const S = 39 // the hall's half width
const GT = 24, AP = 35 // the gable line's top and the shells' peak, above P
const MIN = 46.3 // minaret centres: hall centre +- MIN along both axes
const MTIP = 82 // minaret tip above P
const THICK = 1.2

const OUTLINE: XY[] = [[-137.0,51.6],[-126.4,52.1],[-63.4,53.2],[-33.1,53.7],[-33.4,58.7],[-37.9,58.9],[-37.9,62.0],[-40.1,62.1],[-40.0,71.5],[-34.1,71.4],[-33.8,77.6],[68.1,78.7],[68.2,73.1],[80.2,73.3],[80.0,79.0],[115.8,79.0],[115.4,73.5],[121.2,73.4],[122.2,67.3],[126.3,67.2],[127.9,10.3],[122.0,10.5],[122.1,3.9],[143.5,3.8],[143.4,-8.1],[122.1,-7.3],[121.9,-12.6],[127.5,-12.6],[128.7,-70.5],[122.4,-70.4],[123.2,-75.7],[116.7,-76.1],[117.2,-81.2],[82.2,-82.0],[77.2,-82.7],[76.4,-77.2],[59.6,-77.2],[58.0,-62.9],[69.1,-62.7],[68.9,-52.9],[9.2,-52.9],[9.3,-62.9],[19.6,-63.2],[19.2,-77.6],[1.0,-78.0],[0.8,-83.5],[-39.7,-83.8],[-39.9,-78.4],[-43.5,-78.2],[-43.2,-65.7],[-36.1,-65.7],[-36.1,-60.3],[-29.8,-59.7],[-29.5,-54.6],[-32.6,-55.9],[-32.0,-57.8],[-137.5,-58.0],[-140.9,-54.6],[-141.3,49.2]]

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const scl = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const nrm = (a: V3, b: V3, c: V3): V3 => {
  const u: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v: V3 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n: V3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1
  return [n[0] / l, n[1] / l, n[2] / l]
}
/** A triangle facing up-ish (or `out`), whatever order it is given in. */
function face(p: Part, a: V3, b: V3, c: V3, out: V3) {
  const n = nrm(a, b, c)
  if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) p.tri(a, c, b)
  else p.tri(a, b, c)
}
function quadOut(p: Part, a: V3, b: V3, c: V3, d: V3, out: V3) { face(p, a, b, c, out); face(p, a, c, d, out) }

/** A box between plan corners and heights, as a prism. */
function boxXY(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, top: Part | null = p, bevel = 0) {
  prism(p, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, top, bevel)
}

/** A chamfered square ring of half width w at height z, about c. */
const chamSq = (c: XY, w: number, z: number, k = 0.3): V3[] => {
  const e = w * k
  return [[w, -w + e], [w, w - e], [w - e, w], [-w + e, w], [-w, w - e], [-w, -w + e], [-w + e, -w], [w - e, -w]].map(([x, y]) => [c[0] + x, c[1] + y, z] as V3)
}

/** A stack of chamfered squares [half width, z], lofted, capped at the top. */
function stack(p: Part, c: XY, prof: [number, number][]) {
  const rings = prof.map(([w, z]) => chamSq(c, Math.max(w, 0.001), z))
  p.loft(rings)
  const [wl, zl] = prof[prof.length - 1]
  if (wl > 0.01) p.cap(chamSq(c, wl, zl), true)
}

function build(detail: boolean): Mat[] {
  const white = new Part(), stone = new Part(), win = new Part(), glass = new Part(), porticoRoof = new Part(), metal = new Part()

  // ---- The platform: the complex outline, 8 m, its top the courtyard and the hall's terrace.
  prism(stone, OUTLINE, 0, P, stone, 0.3)

  // ---- The hall's shells, in the hall's own frame (u, v) about HC; z above the platform.
  const H = (u: number, v: number, z: number): V3 => [HC[0] + u, HC[1] + v, P + z]
  const A = H(0, 0, AP)
  const sides: { n: XY; t: XY }[] = [
    { n: [1, 0], t: [0, 1] }, // east (courtyard)
    { n: [0, 1], t: [-1, 0] }, // north
    { n: [-1, 0], t: [0, -1] }, // west (qibla)
    { n: [0, -1], t: [1, 0] }, // south
  ]
  const GLASSW = 2.2 // the valley strip's width at the corner, measured along each side
  for (let s = 0; s < 4; s++) {
    const { n, t } = sides[s]
    const out: V3 = [n[0], n[1], 0]
    const T = H(n[0] * S, n[1] * S, GT) // the side's mid-point at the gable line's top
    for (const sign of [-1, 1]) {
      const C = H(n[0] * S + t[0] * S * sign, n[1] * S + t[1] * S * sign, 0) // the hall's corner
      const Cg = lerp3(C, T, GLASSW / Math.hypot(S, GT)) // where the white shell's edge starts, up from the corner
      const up = nrm(Cg, T, A)
      const o: V3 = up[2] < 0 ? scl(up, -1) : up
      // top surface, underside, and the fascia along the gable line
      face(white, Cg, T, A, o)
      const dn: V3 = [0, 0, -THICK]
      face(white, add(Cg, dn), add(T, dn), add(A, dn), scl(o, -1))
      quadOut(white, Cg, T, add(T, dn), add(Cg, dn), out)
      // its edge along the valley, closed down to the underside (open, it showed a slit into the slab)
      const mid = scl(add(Cg, A), 0.5), cen = scl(add(add(Cg, T), A), 1 / 3)
      quadOut(white, Cg, A, add(A, dn), add(Cg, dn), [mid[0] - cen[0], mid[1] - cen[1], 0])
      // the marble's seams: thin grey lines across the shell, parallel to its edge (detail)
      if (detail) {
        for (const f of [0.2, 0.4, 0.6, 0.8]) {
          const e0 = lerp3(Cg, A, f), e1 = lerp3(T, A, f), lift = scl(o, 0.05)
          const a0 = add(e0, lift), a1 = add(e1, lift)
          const dir = nrm(a0, a1, add(a0, o))
          const w = scl(dir, 0.09)
          face(porticoRoof, add(a0, w), add(a1, w), add(a1, scl(w, -1)), o)
          face(porticoRoof, add(a0, w), add(a1, scl(w, -1)), add(a0, scl(w, -1)), o)
        }
      }
      // the glazed valley strip, sunk a little, from the corner up the diagonal to the peak
      const sink: V3 = [0, 0, -0.35]
      face(glass, add(C, sink), add(Cg, sink), add(A, sink), o)
      face(glass, add(C, add(sink, dn)), add(Cg, add(sink, dn)), add(A, add(sink, dn)), scl(o, -1))
    }

    // The gable: a vertical triangle 2.5 m in under the shells' edge, its top following their underside.
    const d = S - 2.5
    const zTop = (w: number) => {
      // underside of the shell over the plane u = d, at w along the side
      const zc = GT + ((AP - GT) * (S - d)) / S - THICK // at w = 0
      const ze = (AP * (S - d)) / S - THICK // at w = d (the diagonal), on the valley
      return zc + ((ze - zc) * Math.abs(w)) / d
    }
    const G = (w: number, z: number, k = 0): V3 => H(n[0] * (d + k) + t[0] * w, n[1] * (d + k) + t[1] * w, z)
    const wEnd = S - 0.5
    const ztop0 = zTop(0)
    // the backing (window: the gables are glazed behind their ribs or lattice)
    const east = s === 0
    const back = east ? stone : win
    face(back, G(-wEnd, 0), G(wEnd, 0), G(0, ztop0), out)
    face(back, G(-wEnd, 0, -0.2), G(wEnd, 0, -0.2), G(0, ztop0, -0.2), scl(out, -1))
    if (east) {
      // the courtyard gable: a pale lattice screen with a few bold bars, and the entrance porch under it
      const bars = detail ? 9 : 5
      for (let k = 1; k < bars; k++) {
        const w = -wEnd + (2 * wEnd * k) / bars, h = Math.max(0, zTop(w) - 0.2) * (1 - 0.02)
        if (h < 2) continue
        const a = G(w - 0.35, 7, 0.05), b = G(w + 0.35, 7, 0.05), c = G(w + 0.35, h, 0.05), e = G(w - 0.35, h, 0.05)
        quadOut(white, a, b, c, e, out)
      }
      for (const zz of detail ? [7, 14, 21] : [7, 16]) {
        const ww = wEnd * (1 - zz / ztop0)
        quadOut(white, G(-ww, zz - 0.4, 0.06), G(ww, zz - 0.4, 0.06), G(ww, zz + 0.4, 0.06), G(-ww, zz + 0.4, 0.06), out)
      }
      // the porch: a flat slab on piers across the gable's foot
      const px0 = HC[0] + d, px1 = HC[0] + S + 5
      boxXY(white, px0, HC[1] - 22, px1, HC[1] + 22, P + 6, P + 7.2, white, 0.3)
      const piers = detail ? 9 : 5
      for (let k = 0; k < piers; k++) {
        const yy = HC[1] - 20 + (40 * k) / (piers - 1)
        boxXY(white, px1 - 1.6, yy - 0.5, px1 - 0.6, yy + 0.5, P, P + 6, null)
      }
      // glazed doors behind the porch
      quadOut(win, G(-18, 0, 0.08), G(18, 0, 0.08), G(18, 5.5, 0.08), G(-18, 5.5, 0.08), out)
    } else {
      // the ribs: pale fins standing proud of the glazing, their tops cut to the shells' underside
      const pitch = detail ? 3.1 : 3.6, rw = detail ? 1.25 : 1.4, rd = 2.2
      for (let w = -wEnd + pitch / 2; w < wEnd; w += pitch) {
        const w0 = w - rw / 2, w1 = w + rw / 2
        const z0 = zTop(w0) - 0.05, z1 = zTop(w1) - 0.05
        if (Math.min(z0, z1) < 1) continue
        const a0 = G(w0, 0, 0), a1 = G(w1, 0, 0), b0 = G(w0, 0, rd), b1 = G(w1, 0, rd)
        const c0 = G(w0, z0, rd), c1 = G(w1, z1, rd), d0 = G(w0, z0, 0), d1 = G(w1, z1, 0)
        quadOut(white, b0, b1, c1, c0, out) // front
        quadOut(white, a0, b0, c0, d0, [-t[0], -t[1], 0])
        quadOut(white, b1, a1, d1, c1, [t[0], t[1], 0])
      }
    }
  }
  // the peak: four fins round the apex and the crescent on its spike
  const fin = (u: number, v: number) => {
    const b = H(u, v, AP - 1.5)
    const r = 0.9
    const ring: V3[] = [[r, 0], [0, r], [-r, 0], [0, -r]].map(([x, y]) => [b[0] + x, b[1] + y, b[2]] as V3)
    const tip: V3 = [b[0], b[1], P + AP + 6]
    for (let i = 0; i < 4; i++) white.tri(ring[i], ring[(i + 1) % 4], tip)
  }
  for (const [u, v] of [[2.8, 2.8], [-2.8, 2.8], [-2.8, -2.8], [2.8, -2.8]]) fin(u, v)
  stack(white, HC, [[1.6, P + AP - 1], [1.6, P + AP + 1.2], [0.5, P + AP + 2.2]])
  stack(metal, HC, [[0.3, P + AP + 2.2], [0.22, P + AP + 6.5], [0.5, P + AP + 7], [0.5, P + AP + 7.6], [0.12, P + AP + 8.4]])
  // the crescent: a thick arc in the east-west plane (facing the courtyard and the qibla), horns up
  {
    const cz = P + AP + 10.6, R0 = 2.2, seg = detail ? 14 : 9, a0 = -0.25 * Math.PI, a1 = 1.25 * Math.PI
    const sections: V3[][] = []
    for (let i = 0; i <= seg; i++) {
      const a = a0 + ((a1 - a0) * i) / seg
      const wdt = 0.2 + 0.55 * Math.sin((Math.PI * i) / seg)
      const cx = HC[0], cy = HC[1]
      const Rin = R0 - wdt / 2, Rout = R0 + wdt / 2
      // the arc runs in the y-z plane through the hall's centre: the crescent faces east and west
      const P0 = (R: number, x: number): V3 => [cx + x, cy + R * Math.cos(a), cz - R * Math.sin(a)]
      sections.push([P0(Rin, -0.25), P0(Rout, -0.25), P0(Rout, 0.25), P0(Rin, 0.25)])
    }
    metal.sweep(sections)
  }

  // ---- The minarets, on the hall's diagonals: buff-grey concrete, slightly tapered, a pencil tip.
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    const c: XY = [HC[0] + sx * MIN, HC[1] + sy * MIN]
    const z = (h: number) => P + h
    const K = 1.2 // a little fuller than the first pass, as the photos show
    const wAt = (h: number) => K * (3.0 + ((2.35 - 3.0) * (h - 8)) / (57 - 8))
    // the flared foot and the shaft to the gallery
    stack(stone, c, [[K * 4.0, 0], [K * 4.0, z(5)], [wAt(8), z(8)]])
    stack(stone, c, [[wAt(8), z(8)], [wAt(57), z(57)]])
    // the gallery: a bold corbelled ring, the band with its openings, a cap ring, then the upper shaft
    const g = wAt(57)
    if (detail) stack(stone, c, [[g, z(57)], [g + 0.9, z(57.9)], [g + 0.9, z(58.9)], [g + 0.1, z(59.2)], [g + 0.1, z(62.6)], [g + 0.6, z(62.9)], [g + 0.6, z(63.6)], [g - 0.05, z(63.9)], [g - 0.05, z(64.8)], [g + 0.15, z(65)]])
    else stack(stone, c, [[g, z(57)], [g + 0.7, z(57.9)], [g + 0.7, z(58.7)], [g + 0.1, z(59.0)], [g + 0.1, z(64.9)], [g + 0.15, z(65)]])
    // the gallery's openings, one on each face
    for (let f = 0; f < 4; f++) {
      const ang = (f * Math.PI) / 2, nx = Math.cos(ang), ny = Math.sin(ang), tx = -ny, ty = nx
      const q = (h: number, sd: number): V3 => [c[0] + nx * (g + 0.16) + tx * sd, c[1] + ny * (g + 0.16) + ty * sd, z(h)]
      quadOut(win, q(59.6, -0.9), q(59.6, 0.9), q(62.3, 0.9), q(62.3, -0.9), [nx, ny, 0])
    }
    // the spire, to its pencil point
    stack(stone, c, [[g + 0.15, z(65)], [g + 0.15, z(65.6)], [K * 1.5, z(72)], [K * 0.65, z(78)], [0.001, z(MTIP)]])
    if (detail) {
      // the shaft's dark slot on each face, between the foot and the gallery
      for (let f = 0; f < 4; f++) {
        const ang = (f * Math.PI) / 2, nx = Math.cos(ang), ny = Math.sin(ang), tx = -ny, ty = nx
        const q = (h: number, sd: number): V3 => [c[0] + nx * (wAt(h) + 0.06) + tx * sd, c[1] + ny * (wAt(h) + 0.06) + ty * sd, z(h)]
        quadOut(win, q(12, -0.4), q(12, 0.4), q(54, 0.4), q(54, -0.4), [nx, ny, 0])
      }
      // two bold bands on the shaft
      for (const h of [26, 41]) stack(stone, c, [[wAt(h), z(h)], [wAt(h) + 0.45, z(h + 0.4)], [wAt(h) + 0.45, z(h + 1.2)], [wAt(h + 1.6), z(h + 1.6)]])
    }
  }

  // ---- The porticoes: flat roofs on posts, round the courtyard's north, east and south edges.
  const PR = P + 7, PT = 1.1
  const portico = (x0: number, y0: number, x1: number, y1: number, along: 'x' | 'y') => {
    boxXY(stone, x0, y0, x1, y1, PR - PT, PR - 0.25, null)
    boxXY(porticoRoof, x0, y0, x1, y1, PR - 0.25, PR, porticoRoof)
    // the fascia's underside
    flat(stone, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], PR - PT, false)
    const pitch = detail ? 6 : 12, rowsN = detail ? 2 : 1
    const len = along === 'x' ? x1 - x0 : y1 - y0, wid = along === 'x' ? y1 - y0 : x1 - x0
    const n = Math.max(1, Math.round(len / pitch))
    for (let i = 0; i <= n; i++) for (let r = 0; r < rowsN; r++) {
      const a = (along === 'x' ? x0 : y0) + 1.5 + ((len - 3) * i) / n
      const b = (along === 'x' ? y0 : x0) + (rowsN === 1 ? wid / 2 : 2.5 + ((wid - 5) * r) / (rowsN - 1))
      const [px, py] = along === 'x' ? [a, b] : [b, a]
      boxXY(stone, px - 0.45, py - 0.45, px + 0.45, py + 0.45, P, PR - PT, null)
    }
  }
  portico(-33, 63, 104, 77, 'x')
  portico(104, -80, 122, 77, 'y')
  portico(-38, -82, 5, -66, 'x')
  portico(73, -80, 104, -66, 'x')

  const lit = (p: V3, n: V3) => (n[2] > 0.8 ? 0.4 : p[2] > P + 20 ? 0.85 : 1)
  return [
    { part: white, material: { ...finish('faisal-marble', 0xf0e6d2), floodlight: lit } },
    { part: stone, material: { ...finish('faisal-concrete', 0xd9d1c1), floodlight: (p: V3) => (p[2] > P + 2 ? 0.9 : 0.5) } },
    { part: win, material: PALETTE.window },
    { part: glass, material: { ...PALETTE.glass, color: 0x646a72 } },
    { part: porticoRoof, material: finish('faisal-portico-roof', 0xaaa397) },
    { part: metal, material: { ...finish('faisal-finial', 0xc9a85c, 0.5), floodlight: () => 0.9 } },
  ].filter((p) => p.part.triangles > 0)
}

async function write(file: string, parts: Mat[], limit: number, bytes: number) {
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  if (triangles > limit) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Faisal Mosque', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 346, elevation: 0, height: P + MTIP,
  })
  if (glb.length > bytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write('islamabad-faisal-mosque.glb', build(false), 5000, 250_000)
  await write('islamabad-faisal-mosque.detail.glb', build(true), 40_000, 1536 * 1024)
}
