/**
 * The Atomic Bomb Dome (原爆ドーム, Genbaku Dome; the Hiroshima Peace
 * Memorial, the former Hiroshima Prefectural Industrial Promotion Hall,
 * Jan Letzel, 1915), Hiroshima — procedural, CC0-1.0.
 * bun generators/hiroshima-atomic-bomb-dome.ts
 *
 * Writes models/hiroshima-atomic-bomb-dome.glb (low) and
 * models/hiroshima-atomic-bomb-dome.detail.glb (detail: every window
 * opening and pier, twice the dome's ribs, the drum's cornice mouldings).
 *
 * Map frame: x east, y north, z up, metres, not turned (bearing 0): the
 * ruin's walls are traced straight from OSM's wall-by-wall mapping, which
 * runs at several angles. Origin: 132.4536, 34.3955 (the assignment's
 * point), so OSM coordinates go in as they are.
 *
 * Identity, in order: the bare steel skeleton of the elliptical dome, ribs
 * and rings with nothing between them, on its drum of tall window openings;
 * the oval stair tower under it, open storey over storey; the broken walls
 * all round at different heights — the four-storey square block in front
 * of the dome to the west, the three-storey north wing with its rounded
 * corner, the one-storey walls round the south and east with the rounded
 * apse at the south-west; every window an empty hole, the ruin open to the
 * sky; grey stone and render with the red brick showing where it fell.
 *
 * Evidence:
 *  - OSM: relation/1506282 (the outline, building=ruins, height 19.5,
 *    5 levels) and the wall-by-wall parts: relation/19626967 the oval
 *    tower (outer 10.9 × 9.1 m, height 19.5), way/1431530183 the dome
 *    (height 25, dome 5.5 m), way/1431530192 the square block (17 m),
 *    way/1431530184 / 1431530185 / 1431530187 walls to 13.5 m,
 *    way/1431530186 / 1431530188 the north wing's walls (8.5 m),
 *    way/1431530189 the one-storey walls (4 m), way/1431530190 /
 *    1431530191 inner walls (no height; drawn 4 m).
 *  - published: en.wikipedia — the dome 25 m; UNESCO (775): a ruin kept
 *    as it stood after 6 August 1945.
 *  - photo scaling (DXR's west views, the square block's 9.9 m face as the
 *    scale): block 18 m, drum top 21 m, dome 25.3 m; north wing façade
 *    three storeys, its frame to ~14.5 m; storeys at 0 / 4.8 / 8.6 / 12.2 /
 *    15.6 m (estimates).
 *  - colours (daylight photos, pulled to the palette): grey stone and
 *    render #bfb8b2 (OSM building:colour #b4ada9), exposed brick #b07a66,
 *    the dome's rusted steel #a37a72 (OSM roof:colour #b3747a).
 *  - terrain: `terrain.ts check` ok, ok (flat riverside park).
 *  - night: the ruin is floodlit from below (night photos); `_FLOODLIGHT`
 *    on the walls and drum, strongest low down.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Atomic Bomb Dome, Hiroshima, West view 20190417 2.jpg, DXR, CC BY-SA 4.0 (west-north-west, over the river)
 *  - Atomic Bomb Dome, Hiroshima, South view 20190417 1.jpg, DXR, CC BY-SA 4.0 (west-south-west)
 *  - Atomic Bomb Dome and Motoyaso River, Hiroshima, Northwest view 2019041(7).jpg, DXR, CC BY-SA 4.0 (south, far)
 *  - Hiroshima Peace Memorial (Genbaku Dome), 20240817 0823 4200, 1050 4229, 1050 4231, 1036 4219 .jpg, Jakub Hałun, CC BY 4.0 (south-east, east, north-east)
 *  - Genbaku Dome04-r.JPG, Oilstreet, CC BY 2.5 (east)
 *  - 20181111 Atomic Bomb Dome-5.jpg, Balon Greyjoy, CC0 (south-east)
 * No commercial imagery. No look-only references.
 *
 * Left out: the fallen rubble inside, the fence and the memorial plaques,
 * the steel props that hold the walls up.
 * Doubts: the ruin's broken tops are drawn as stepped piers at heights
 * read from the photos, not stone by stone; which walls show brick and
 * which render is simplified to whole walls; the inner walls without OSM
 * heights are guesses.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { bar, rbox, quadOut, save, type Mat } from './tokyo-meiji-jingu'

type Sz = { detail: boolean }

/** A deterministic 0..1 jitter for broken tops. */
const jit = (k: number) => { const s = Math.sin(k * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s) }

/**
 * A straight wall from a to b with window holes: `storeys` give each
 * opening band [sill, head]; `n` openings per storey spread evenly (or at
 * `at`, fractions along the wall), `ow` wide; the piers rise to `tops[i]`
 * (jagged), the spandrels between them stop under the lower of their two
 * piers.
 */
function wall(p: Part, a: [number, number], b: [number, number], o: { th?: number; n: number; ow: number; storeys: [number, number][]; tops: number[] | number; at?: number[] }) {
  const th = o.th ?? 0.7
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const rot = Math.atan2(b[1] - a[1], b[0] - a[0])
  const P = (f: number): [number, number] => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
  const centres = o.at ?? Array.from({ length: o.n }, (_, i) => (i + 0.5) / o.n)
  const ow = Math.min(o.ow, (L / o.n) * 0.7)
  // pier edges along the wall (in metres from a)
  const edges: [number, number][] = []
  let s = 0
  for (const c of centres) { edges.push([s, c * L - ow / 2]); s = c * L + ow / 2 }
  edges.push([s, L])
  const tops = Array.isArray(o.tops) ? o.tops : edges.map(() => o.tops as number)
  edges.forEach(([u0, u1], i) => {
    if (u1 - u0 < 0.05) return
    const c = P((u0 + u1) / 2 / L)
    rbox(p, c[0], c[1], (u1 - u0) / 2, th / 2, 0, tops[i] ?? tops[tops.length - 1], rot, 'b')
  })
  // spandrels over each opening
  centres.forEach((cf, i) => {
    const c = P(cf), top = Math.min(tops[i] ?? 0, tops[i + 1] ?? tops[i] ?? 0)
    let z = 0
    const bands: [number, number][] = []
    for (const [sill, head] of o.storeys) { if (sill > z) bands.push([z, sill]); z = head }
    if (top > z + 0.3) bands.push([z, top])
    for (const [z0, z1] of bands) {
      const zz1 = Math.min(z1, top)
      if (zz1 - z0 > 0.05) rbox(p, c[0], c[1], ow / 2, th / 2 * 0.92, z0, zz1, rot, z0 === 0 ? 'b' : '')
    }
  })
}

/** A wall along a polyline: each segment its own `wall`, openings spaced about `bay`. */
function wallPath(p: Part, pts: [number, number][], o: { th?: number; bay: number; ow: number; storeys: [number, number][]; top: (k: number) => number }) {
  let k = 0
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const n = Math.max(0, Math.round(L / o.bay))
    if (n === 0) { const c: [number, number] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; rbox(p, c[0], c[1], L / 2 + 0.05, (o.th ?? 0.7) / 2, 0, o.top(k++), Math.atan2(b[1] - a[1], b[0] - a[0]), 'b'); continue }
    const tops = Array.from({ length: n + 1 }, () => o.top(k++))
    wall(p, a, b, { th: o.th, n, ow: o.ow, storeys: o.storeys, tops })
  }
}

// The oval tower and the dome
const OC = { x: -6.85, y: -3.35, a: 5.45, b: 4.55 }

function build(S: Sz) {
  const stone = new Part(), brick = new Part(), steel = new Part()
  const d = S.detail

  // ---- The oval tower: open storeys, the drum, the cornice ------------------
  // Piers round the oval, the spandrels between them at each floor.
  const N = d ? 20 : 10
  const levels: [number, number][] = [[0.9, 3.9], [5.6, 7.9], [9.4, 11.6], [12.9, 14.9], [16.1, 19.1]]
  const ring = (t: number, r = 1): [number, number] => [OC.x + OC.a * r * Math.cos(t), OC.y + OC.b * r * Math.sin(t)]
  for (let i = 0; i < N; i++) {
    const t0 = (i / N) * Math.PI * 2, t1 = ((i + 1) / N) * Math.PI * 2, tm = (t0 + t1) / 2
    const pa = ring(t0, 0.93), pb = ring(t1, 0.93)
    const seg = Math.hypot(pb[0] - pa[0], pb[1] - pa[1])
    const rot = Math.atan2(pb[1] - pa[1], pb[0] - pa[0])
    // pier at t0
    const pc = ring(t0, 0.93)
    const mat = (_z: number) => stone
    rbox(stone, pc[0], pc[1], 0.42, 0.45, 0, 19.6, Math.atan2(Math.cos(t0) * OC.b, -Math.sin(t0) * OC.a), 'b')
    // spandrels between this pier and the next
    const mc = ring(tm, 0.93)
    let z = 0
    for (const [sill, head] of levels) {
      if (sill > z) rbox(mat(z + 0.1), mc[0], mc[1], seg / 2, 0.4, z, sill, rot, z === 0 ? 'b' : '')
      z = head
    }
    rbox(stone, mc[0], mc[1], seg / 2, 0.4, z, 19.6, rot, '')
  }
  // the cornice ring at the drum's top, and a band under the drum
  const band = (z0: number, z1: number, r0: number, r1: number, p = stone) => {
    const K = d ? 32 : 16
    const ringPts = (r: number, z: number): V3[] => Array.from({ length: K }, (_, i) => { const q = ring((i / K) * Math.PI * 2, r); return [q[0], q[1], z] })
    p.loft([ringPts(r0, z0), ringPts(r1, z1)])
    // top annulus
    const o = ringPts(r1, z1), inn = ringPts(r1 - 0.14, z1)
    for (let i = 0; i < K; i++) { const j = (i + 1) % K; quadOut(p, inn[i], o[i], o[j], inn[j], [0, 0, 1]) }
    // inner face
    const ia = ringPts(r1 - 0.14, z0), ib = ringPts(r1 - 0.14, z1)
    for (let i = 0; i < K; i++) { const j = (i + 1) % K; quadOut(p, ia[j], ia[i], ib[i], ib[j], [-(Math.cos((i / K) * 6.283)), -(Math.sin((i / K) * 6.283)), 0]) }
  }
  band(19.6, 20.3, 1.03, 1.07)
  band(15.6, 16.1, 1.02, 1.04)

  // ---- The dome: bare steel ribs ---------------------------------------------
  const zb = 20.3, H = 4.7
  const M = d ? 24 : 12
  const segs = d ? 9 : 4
  const dome = (phi: number, al: number): V3 => {
    const c = Math.cos(al)
    return [OC.x + OC.a * 0.97 * c * Math.cos(phi), OC.y + OC.b * 0.97 * c * Math.sin(phi), zb + H * Math.sin(al)]
  }
  const top = 1.35 // the top ring's angle (rad): the ribs stop at the crown ring
  for (let i = 0; i < M; i++) {
    const phi = (i / M) * Math.PI * 2
    bar(steel, Array.from({ length: segs + 1 }, (_, k) => dome(phi, (k / segs) * top)), d ? 0.16 : 0.3, d ? 0.16 : 0.26, 0, true, true)
  }
  for (const al of d ? [0.02, 0.45, 0.85, 1.12, top] : [0.02, 0.6, top]) {
    const K = d ? 36 : 12
    const pts = Array.from({ length: K + 1 }, (_, k) => dome((k / K) * Math.PI * 2, al))
    bar(steel, pts, al < 0.1 ? 0.45 : d ? 0.16 : 0.3, al < 0.1 ? 0.3 : d ? 0.16 : 0.24, 0, false, true)
  }

  // ---- The square block in front of the dome (west), four storeys ------------
  const st4: [number, number][] = [[1.0, 3.8], [5.8, 8.2], [9.6, 11.9], [13.2, 15.3]]
  const blkTop = (k: number) => [17.6, 16.4, 17.2, 15.2, 16.8, 13.8, 17.0, 16.0][k % 8]
  wall(stone, [-18.1, -1.6], [-16.5, -9.5], { n: 2, ow: 1.4, storeys: st4, tops: [17.6, 16.4, 17.4], at: [0.36, 0.64], th: 0.9 })
  wall(stone, [-16.5, -9.5], [-11.0, -8.3], { n: 2, ow: 1.3, storeys: st4, tops: [17.2, 15.8, 14.6], th: 0.9 })
  wall(stone, [-18.1, -1.6], [-11.6, -0.4], { n: 2, ow: 1.3, storeys: st4, tops: [17.0, 16.0, 13.6], th: 0.9 })
  void blkTop

  // ---- The north wing: three-storey façade, rounded corner ------------------
  const st3: [number, number][] = [[1.0, 3.9], [5.4, 7.9], [9.2, 11.6]]
  const wingTop = (k: number) => {
    // frame piers reach the third storey's top; the spandrels between have fallen to the second
    const j = jit(k)
    return j < 0.45 ? 14.2 + j * 1.2 : 8.6 + j * 1.5
  }
  wallPath(stone, [[-15.3, 0.4], [-15.6, 7.8]], { bay: d ? 2.4 : 3.2, ow: 1.3, storeys: st3, top: wingTop })
  wallPath(stone, [[-15.6, 7.8], [-17.3, 8.2], [-18.7, 9.6], [-19.6, 11.8], [-19.7, 14.0], [-19.2, 15.9], [-17.8, 17.7], [-16.4, 18.2]], { bay: d ? 2.2 : 3.0, ow: 1.0, storeys: st3, top: (k) => 12.4 + jit(k + 40) * 1.6 })
  wallPath(stone, [[-16.4, 18.2], [-9.1, 18.9]], { bay: d ? 2.4 : 3.6, ow: 1.2, storeys: st3, top: (k) => 7.6 + jit(k + 70) * 2.0 })
  // the wing's inner brick walls, broken high
  wallPath(brick, [[-15.6, 8.1], [-12.0, 8.4], [-7.4, 8.9], [-6.6, 1.3]], { bay: d ? 2.4 : 3.4, ow: 1.1, storeys: st3, top: (k) => 10.5 + jit(k + 90) * 3.5, th: 0.6 })
  wallPath(brick, [[-15.3, 2.9], [-14.4, -0.6]], { bay: 9, ow: 1, storeys: st3, top: () => 13.0, th: 0.6 })

  // ---- The one-storey walls round the south and east, the apse ---------------
  const st1: [number, number][] = [[0.9, 3.0]]
  const low = (k: number) => 4.0 + (jit(k + 200) < 0.2 ? -0.8 : 0)
  wallPath(stone, [[-9.1, 19.0], [8.7, 20.8], [9.5, 11.1], [12.1, -4.8], [16.1, -20.2], [-7.7, -27.0]], { bay: d ? 3.0 : 4.4, ow: 1.6, storeys: st1, top: low })
  wallPath(stone, [[-7.7, -27.0], [-9.4, -27.0], [-10.5, -26.5], [-11.5, -25.6], [-12.3, -24.4], [-12.9, -23.0], [-13.0, -21.6], [-12.9, -20.0], [-12.3, -18.8], [-11.0, -17.6]], { bay: d ? 2.2 : 4.2, ow: 1.2, storeys: st1, top: low, th: 0.6 })
  wallPath(stone, [[-11.0, -17.6], [-11.9, -15.7], [-12.5, -13.6], [-12.7, -11.3], [-12.5, -8.7]], { bay: d ? 2.2 : 4.2, ow: 1.2, storeys: st1, top: low, th: 0.6 })
  // inner walls
  wallPath(stone, [[-3.2, 19.0], [-2.1, 9.8], [-0.6, 9.9], [-0.2, 5.8]], { bay: d ? 3.0 : 99, ow: 1.3, storeys: st1, top: low, th: 0.5 })
  wallPath(stone, [[0.1, 5.9], [-0.1, 8.6], [4.1, 9.1], [4.0, 10.6], [9.4, 11.2]], { bay: d ? 3.0 : 99, ow: 1.3, storeys: st1, top: low, th: 0.5 })
  // the three-storey block south-east of the tower (way/1431530191, 3 levels; way/1431530190, 2 levels), its brick bare
  wallPath(brick, [[-4.6, -7.6], [-2.8, -15.2]], { bay: d ? 2.5 : 3.6, ow: 1.2, storeys: st3, top: (k) => 11.5 + jit(k + 300) * 2.0, th: 0.6 })
  wallPath(brick, [[-2.8, -15.2], [4.2, -13.3]], { bay: d ? 2.4 : 3.6, ow: 1.2, storeys: st3, top: (k) => 7.5 + jit(k + 330) * 2.5, th: 0.6 })

  const lit = (p: V3, n: V3) => (n[2] > 0.6 ? 0.2 : Math.max(0.35, 1 - p[2] / 30))
  return [
    { part: stone, material: { ...finish('weathered-stone', 0xbfb8b2), floodlight: lit } },
    { part: brick, material: { ...finish('exposed-brick', 0xb07a66), floodlight: lit } },
    { part: steel, material: { ...finish('rusted-steel', 0xa37a72), floodlight: (p: V3) => 0.5 } },
  ] as Mat[]
}

if (import.meta.main) {
  const extras = { bearing: 0, elevation: 0, height: 25.0, osm: 'relation/1506282' }
  await save('Atomic Bomb Dome', build({ detail: false }), 'hiroshima-atomic-bomb-dome.glb', 5000, 250_000, extras)
  await save('Atomic Bomb Dome', build({ detail: true }), 'hiroshima-atomic-bomb-dome.detail.glb', 40_000, 1536 * 1024, extras)
}
