/**
 * Calgary Central Library: procedural, CC0-1.0.
 * bun generators/calgary-central-library.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/calgary-central-library.glb: the low model;
 * - models/calgary-central-library.detail.glb, drawn from zoom 16: every
 *   panel of the tumbling-block cladding drawn as its own white rhombus,
 *   so the seams show the hexagons, plus the timber soffit's slats and the
 *   skylight's frame.
 *
 * Map frame: x east, y north, z up, metres; bearing 0, built in true
 * orientation. Origin: the centroid of the OSM outline way/496824026;
 * y = 0 the lowest map ground under it (Mapterhorn z15: flat to 1 m but
 * for the raised plaza at the south-west entrance, up to 3.8 m).
 *
 * 2018, Snøhetta with Dialog: an oval, lens-shaped volume of four storeys
 * raised one floor over a public plaza and the CTrain Red Line, which runs
 * through it in a 135 m encapsulated tunnel; a central four-storey atrium
 * under a skylight; entrances under wood-clad arches inspired by Chinook
 * cloud arches; a facade of white panels and clear and fritted glass in a
 * pattern of hexagons, each split into three rhombi (Wikipedia "Calgary
 * Central Library").
 *
 * Measured (OSM): the plan, a lens 57 m wide and 140 m long, pointed to
 * the north, cut square on the south with a sharp south-east corner.
 * Published: OSM height 20.4 m; four storeys.
 *
 * Estimated from photos:
 * - roof at 23 m (OSM's 20.4 m read as from the raised plaza); the white wall's lower edge at 6 m, lifted at the
 *   south-west corner into the entrance arch (to 14.5 m at the corner, the
 *   arch running about 40 m along the west face and 20 m along the south)
 *   and at the north tip over the CTrain portal (to 10 m);
 * - the ground storey recessed 3 m behind the wall line, glazed to 4.6 m;
 *   the soffit sloping down to it and the arches lined with warm timber;
 * - the cladding: pointy-topped hexagons 4.5 m across (rhombus side
 *   2.6 m), about 4.5 rows over the wall; glass in clusters (clear and
 *   fritted), densest round the entrance arch and the south-east corner,
 *   scattered elsewhere, as in the 2018-2023 photos. The cluster layout is
 *   a stylised copy (a fixed pseudo-random field), not a panel-by-panel
 *   survey.
 * - colours: white panels, slate clear glass, pale grey frit, cedar soffit.
 *
 * Night: the glazing glows (window, window-2); the soffit is lit
 * (_FLOODLIGHT); the skylight stays dark (glass).
 *
 * Photos (Wikimedia Commons, EVIDENCE):
 * - Central Library - Calgary Public Library.jpg, Calgary Public Library, CC0
 *   https://commons.wikimedia.org/wiki/File:Central_Library_-_Calgary_Public_Library.jpg
 * - Calgary Central Library, Canada; October 2019.jpg, Bernard Spragg, CC0
 *   https://commons.wikimedia.org/wiki/File:Calgary_Central_Library,_Canada;_October_2019.jpg
 * - Central Library, Calgary Alberta.jpg, Swampeater9, CC BY 4.0
 *   https://commons.wikimedia.org/wiki/File:Central_Library,_Calgary_Alberta.jpg
 * - 20181109 Calgary Central Library with Ctrain.jpg, Kelapstick, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:20181109_Calgary_Central_Library_with_Ctrain.jpg
 * OSM: way/496824026. No lidar in Canada.
 *
 * Flicker fix (2026-12): the wall behind the cladding lay 0.04 m behind
 *   the detail model's white panels and, round the north tip and the
 *   south-east corner, within a few cm of the glass rhombi (whose flat
 *   panels cut the curve); it now stands 0.12 m inside the ring, so every
 *   panel is 0.16 m or more clear of it (and within 0.2 m, so none floats).
 *
 * Doubts: the roof height is between OSM's 20.4 m and photo scaling; the
 * east side and the roof (skylight size and place) have no licensed photo,
 * the skylight is placed over the plan's centre; the glass pattern is
 * stylised.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, inset, type XY } from './chi-aon-center'

const ID = 'calgary-central-library'
const H = 23, Z_SOFFIT = 6, RECESS = 3, Z_GLAZE = 4.6

// OSM outline (centroid frame), counter-clockwise; corners kept sharp at
// the south-west (index 7), south-east (9) and the east face's foot (10).
const OSM: XY[] = [
  [-27.8, 7.9], [-26.0, -11.9], [-23.6, -20.5], [-22.1, -26.1], [-16.3, -41.5], [-6.3, -56.1], [-4.3, -59.1],
  [9.2, -59.9], [28.5, -60.9], [29.6, -27.3], [29.0, -21.7], [28.2, -14.2], [25.3, -1.6], [18.4, 20.8], [12.2, 43.6], [3.6, 63.6],
  [-4.1, 75.9], [-6.8, 78.9], [-15.7, 64.5], [-18.7, 57.7], [-21.8, 48.4], [-26.6, 27.8],
]
const SHARP = new Set([6, 8])

/** Chaikin smoothing of a closed ring, keeping the listed corners. */
function smooth(r: XY[], sharp: Set<number>, it: number): XY[] {
  let pts = r.map((p, i) => ({ p, s: sharp.has(i) }))
  for (let k = 0; k < it; k++) {
    const out: { p: XY; s: boolean }[] = []
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length]
      if (a.s) out.push(a)
      const q: XY = [a.p[0] * 0.75 + b.p[0] * 0.25, a.p[1] * 0.75 + b.p[1] * 0.25]
      const r2: XY = [a.p[0] * 0.25 + b.p[0] * 0.75, a.p[1] * 0.25 + b.p[1] * 0.75]
      if (!a.s) out.push({ p: q, s: false })
      if (!b.s) out.push({ p: r2, s: false })
    }
    pts = out
  }
  return pts.map(x => x.p)
}

type Lod = { it: number; detail: boolean }
const LOW: Lod = { it: 3, detail: false }
const DETAIL: Lod = { it: 4, detail: true }

/** Arc-length parametrisation of a closed ring. */
function path(r: XY[]) {
  const cum = [0]
  for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; cum.push(cum[i] + Math.hypot(b[0] - a[0], b[1] - a[1])) }
  const L = cum[r.length]
  const seg = (s: number) => { s = ((s % L) + L) % L; let i = 0; while (i < r.length - 1 && cum[i + 1] < s) i++; return { i, t: (s - cum[i]) / (cum[i + 1] - cum[i]) } }
  const at = (s: number, out = 0): XY => {
    const { i, t } = seg(s), a = r[i], b = r[(i + 1) % r.length]
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1
    return [a[0] + dx * t + (dy / l) * out, a[1] + dy * t - (dx / l) * out]
  }
  return { L, cum, at, seg }
}

function build(Lv: Lod) {
  const wall = new Part(), win = new Part(), frit = new Part(), timber = new Part(), roof = new Part(), sky = new Part()
  const ring = smooth(OSM, SHARP, Lv.it)
  // In the detail model the wall behind the panels is grey, so the panel
  // seams draw the hexagons; in the low model it is the panel white.
  const back = Lv.detail ? roof : wall
  const P = path(ring)
  const sw = ring.findIndex(p => p[0] === OSM[6][0] && p[1] === OSM[6][1])
  const se = ring.findIndex(p => p[0] === OSM[8][0] && p[1] === OSM[8][1])
  const sSW = P.cum[sw], sSE = P.cum[se]
  // North tip: the ring point furthest north.
  let nIdx = 0; ring.forEach((p, i) => { if (p[1] > ring[nIdx][1]) nIdx = i })
  const sN = P.cum[nIdx]
  const dist = (s: number, s0: number) => { const d = Math.abs(s - s0) % P.L; return Math.min(d, P.L - d) }
  // Lower edge of the white wall along the perimeter: the soffit, lifted
  // into the entrance arch at the south-west corner and over the CTrain
  // portal at the north tip (smooth cosine bumps, wider along the west face).
  const zb = (s: number) => {
    const dW = s < sSW ? (sSW - s) / 40 : (s - sSW) / 20 // west face before the corner, south face after
    const bumpSW = dist(s, sSW) < 45 ? Math.max(0, Math.cos(Math.min(1, Math.abs(dW)) * Math.PI / 2)) ** 1.4 : 0
    const dn = dist(s, sN) / 16
    const bumpN = dn < 1 ? Math.cos(dn * Math.PI / 2) ** 1.5 : 0
    return Z_SOFFIT + 8.5 * bumpSW + 4 * bumpN
  }

  // --- Walls: white from the soffit line to the roof, sampled finely so the
  // arches read as curves; the recessed glazed ground storey behind.
  const inner = inset(ring, RECESS)
  // The wall behind the cladding stands 0.12 m inside the ring, so
  // the panels (0.04–0.06 m out from it) are 0.16 m or more clear of it.
  const backRing = inset(ring, 0.12)
  const n = ring.length
  const sub = Lv.detail ? 3 : 2
  for (let i = 0; i < n; i++) {
    const s0 = P.cum[i], s1 = P.cum[i + 1]
    for (let k = 0; k < sub; k++) {
      const a = s0 + ((s1 - s0) * k) / sub, b = s0 + ((s1 - s0) * (k + 1)) / sub
      const A = P.at(a), B = P.at(b), za = zb(a), zbb = zb(b)
      const t0 = k / sub, t1 = (k + 1) / sub
      const Bi = backRing[i], Bj = backRing[(i + 1) % n]
      const WA: XY = [Bi[0] + (Bj[0] - Bi[0]) * t0, Bi[1] + (Bj[1] - Bi[1]) * t0], WB: XY = [Bi[0] + (Bj[0] - Bi[0]) * t1, Bi[1] + (Bj[1] - Bi[1]) * t1]
      back.quad([WA[0], WA[1], za], [WB[0], WB[1], zbb], [WB[0], WB[1], H], [WA[0], WA[1], H])
      // soffit: from the wall's lower edge back to the recessed glazing
      const Ii = inner[i], Ij = inner[(i + 1) % n]
      const IA: XY = [Ii[0] + (Ij[0] - Ii[0]) * t0, Ii[1] + (Ij[1] - Ii[1]) * t0], IB: XY = [Ii[0] + (Ij[0] - Ii[0]) * t1, Ii[1] + (Ij[1] - Ii[1]) * t1]
      const ia = Z_GLAZE + (za - Z_SOFFIT) * 0.8, ib = Z_GLAZE + (zbb - Z_SOFFIT) * 0.8
      timber.quad([IA[0], IA[1], ia], [IB[0], IB[1], ib], [B[0], B[1], zbb], [A[0], A[1], za])
      // recessed glazing and its head
      win.quad([IA[0], IA[1], 0], [IB[0], IB[1], 0], [IB[0], IB[1], ib], [IA[0], IA[1], ia])
    }
  }
  // Roof: a parapet lip and the flat roof, with the skylight over the atrium.
  const lip = inset(ring, 0.5)
  for (let i = 0; i < n; i++) {
    const a = ring[i], b = ring[(i + 1) % n], c = lip[(i + 1) % n], d = lip[i]
    wall.quad([a[0], a[1], H], [b[0], b[1], H], [c[0], c[1], H], [d[0], d[1], H])
    wall.quad([c[0], c[1], H], [d[0], d[1], H], [d[0], d[1], H - 0.6], [c[0], c[1], H - 0.6].map(v => v) as V3)
  }
  // inner face of the parapet (facing in) and the roof
  cap(roof, lip, H - 0.6)
  // Skylight: a raised elliptical lantern over the atrium.
  const SX = 0.5, SY = 4, RX = 7.5, RY = 17, ns = Lv.detail ? 32 : 16
  const ell = (k: number, sc = 1, z = 0): V3 => { const t = (k / ns) * 2 * Math.PI; return [SX + RX * sc * Math.cos(t), SY + RY * sc * Math.sin(t), z] }
  for (let k = 0; k < ns; k++) {
    wall.quad(ell(k, 1, H - 0.6), ell(k + 1, 1, H - 0.6), ell(k + 1, 1, H + 0.6), ell(k, 1, H + 0.6))
    sky.quad(ell(k, 1, H + 0.6), ell(k + 1, 1, H + 0.6), ell(k + 1, 0.55, H + 2.2), ell(k, 0.55, H + 2.2))
    sky.tri(ell(k, 0.55, H + 2.2), ell(k + 1, 0.55, H + 2.2), [SX, SY, H + 2.6])
  }
  if (Lv.detail) {
    // Skylight ribs.
    for (let k = 0; k < ns; k += 2) {
      const A = ell(k, 1, H + 0.65), B = ell(k, 0.55, H + 2.25)
      const t = (k / ns) * 2 * Math.PI, side: V3 = [-Math.sin(t) * 0.12, Math.cos(t) * 0.12, 0]
      wall.quad([A[0] - side[0], A[1] - side[1], A[2]], [A[0] + side[0], A[1] + side[1], A[2]], [B[0] + side[0], B[1] + side[1], B[2]], [B[0] - side[0], B[1] - side[1], B[2]])
    }
    // Timber slats on the arch soffits (the lifted parts).
    for (let i = 0; i < n; i++) for (let k = 0; k < sub; k++) {
      const s = P.cum[i] + ((P.cum[i + 1] - P.cum[i]) * (k + 0.5)) / sub
      const z = zb(s)
      if (z < Z_SOFFIT + 0.8) continue
      const A = P.at(s, 0.02), Bq = P.at(s + 0.15, 0.02)
      timber.quad([A[0], A[1], z - 0.25], [Bq[0], Bq[1], z - 0.25], [Bq[0], Bq[1], z], [A[0], A[1], z])
    }
  }

  // --- The tumbling-block cladding. Pointy-topped hexagons in (s, z) on
  // the unrolled wall, each split into three rhombi; a fixed pseudo-random
  // cluster field decides which rhombi are clear glass, which fritted.
  const a = 2.6, W = Math.sqrt(3) * a
  const hash = (x: number, y: number) => { const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return h - Math.floor(h) }
  // Cluster centres (perimeter distance, height): round the arch, the
  // south-east corner, mid-west and the north-east, as in the photos.
  const clusters: [number, number, number][] = [
    [sSW - 8, 12, 14], [sSW + 8, 13, 10], [sSW - 22, 14, 10], [sSE - 4, 14, 9], [sSE + 6, 12, 8], [sSW - 38, 15, 10], [sSW - 62, 12, 9],
    [sN - 20, 14, 9], [sN + 25, 13, 10], [sSE + 45, 15, 10], [sSE + 80, 12, 9],
  ]
  const density = (s: number, z: number) => {
    let d = 0.16
    for (const [cs, cz, r] of clusters) { const ds = dist(s, ((cs % P.L) + P.L) % P.L) / r, dz = (z - cz) / (r * 0.6); d += 0.95 * Math.exp(-(ds * ds + dz * dz)) }
    return Math.min(0.9, d)
  }
  const corners = [sSW, sSE]
  const crossesCorner = (s0: number, s1: number) => corners.some(c => (s0 < c - 0.3 && s1 > c + 0.3))
  const cols = Math.floor(P.L / W)
  const Wf = P.L / cols // stretch so the pattern closes round the building
  const verts = (cs: number, cz: number) => [90, 150, 210, 270, 330, 30].map(d => [cs + (Wf / W) * a * Math.cos((d * Math.PI) / 180), cz + a * Math.sin((d * Math.PI) / 180)] as XY)
  for (let j = 0; ; j++) {
    // rows hung from the roof line down, so the top row closes at the roof
    const cz = H - a - 0.05 - j * 1.5 * a
    if (cz + a < Z_SOFFIT) break
    for (let i = 0; i < cols; i++) {
      const cs = i * Wf + (j % 2 ? Wf / 2 : 0) + 1.0
      const V = verts(cs, cz), C: XY = [cs, cz]
      const rh: XY[][] = [[C, V[5], V[0], V[1]], [C, V[1], V[2], V[3]], [C, V[3], V[4], V[5]]]
      rh.forEach((q, ri) => {
        const ss = q.map(p => p[0]), zs = q.map(p => p[1])
        const s0 = Math.min(...ss), s1 = Math.max(...ss)
        if (crossesCorner(s0, s1)) return
        if (Math.max(...zs) > H - 0.01) return
        if (q.some(([s, z]) => z < zb(s) + 0.4)) return
        const r = hash(i * 3 + ri, j), d = density((s0 + s1) / 2, (Math.min(...zs) + Math.max(...zs)) / 2)
        let part: Part | null = null
        if (r < d * 0.6) part = win
        else if (r < d) part = frit
        else if (Lv.detail) part = wall
        if (!part) return
        // shrink toward the rhombus centre so seams show between panels
        const m: XY = [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2]
        const k = Lv.detail ? 0.94 : 1
        const pts: V3[] = q.map(([s, z]) => {
          const S = m[0] + (s - m[0]) * k, Z = m[1] + (z - m[1]) * k
          const p = P.at(S, part === wall ? 0.04 : 0.06)
          return [p[0], p[1], Z]
        })
        part.quad(pts[0], pts[1], pts[2], pts[3])
      })
    }
  }

  const soffitLit = (_p: V3, n: V3) => (n[2] < -0.2 ? 0.9 : 0.4)
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    // In the detail model the wall behind the panels shows only as seams.
    { part: wall, material: finish('library-panel', 0xf1f1ee) },
    { part: win, material: { ...PALETTE.window, color: 0x667b8c } },
    { part: frit, material: { name: 'window-2', color: 0xa9b6bf, roughness: 0.35 } },
    { part: timber, material: { ...finish('library-cedar', 0x9c6a43), floodlight: soffitLit } },
    { part: roof, material: { ...PALETTE.roof, color: Lv.detail ? 0xd3d7d9 : PALETTE.roof.color } },
    { part: sky, material: PALETTE.glass },
  ]
  return parts
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const used = parts.filter(x => x.part.triangles > 0)
  const triangles = used.reduce((t, { part }) => t + part.triangles, 0)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Calgary Central Library', used, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: H + 2.6,
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(LOW), 5000, 250_000)
  await write(`${ID}.detail.glb`, build(DETAIL), 40_000, 1536 * 1024)
}
