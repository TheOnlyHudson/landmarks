/**
 * Château Frontenac (Fairmont Le Château Frontenac), Québec City —
 * procedural, CC0-1.0.
 *
 *   bun generators/quebec-chateau-frontenac.ts
 *
 * Writes models/quebec-chateau-frontenac.glb (low) and
 * models/quebec-chateau-frontenac.detail.glb.
 *
 * Scope: the whole hotel: the 1924 central tower with its steep hipped
 * copper roof and corner turrets, the brick wings round the two courts with
 * their steep green roofs, dormers and chimneys, the round and polygonal
 * towers with conical roofs, the grey stone base. Not Dufferin Terrace.
 *
 * Frame: origin at the centroid of OSM relation/32580 (-71.2054148 E
 * 46.8118413 N), turned to bearing 333.9 (the outline's long sides run
 * 63.9°/153.9°). Model +x runs along the long axis towards the round tower
 * over the terrace; +y towards Rue Sainte-Anne.
 *
 * Evidence
 *  - OSM (OSM API, 2026-11): relation/32580 (outline 159 × 83 m with two
 *    courts, 5 levels, roof colour #6C7965); parts way/396293672 (central
 *    tower, 14 levels + 4 roof levels, hipped), 397610024, 396948398,
 *    396948396, 396940763 (hexagonal tower), 397610021, 396293665 (round
 *    tower, pyramidal), 396294279, 1365627870 (6 levels, hipped/pyramidal);
 *    way/396293674, 396294280, 1365627869 (low buildings in the courts).
 *  - Published (Wikipedia "Château Frontenac"; Parks Canada): Bruce Price,
 *    1893, central tower by W. S. and Edward Maxwell 1924, about 80 m from
 *    the terrace; 18 storeys in the tower; 611 rooms.
 *  - Terrain (Mapterhorn z15): the site rises about 8 m from the terrace
 *    (east) to Rue Saint-Louis (south-west); each wing's base is set to the
 *    ground under it, so the walls run down to y = 0 on the uphill side.
 *  - Photos (Wikimedia Commons):
 *    1 "Château Frontenac01.jpg", Bernard Gagnon, CC BY-SA 3.0 — from Lévis
 *      (south-east): tower, wings, round tower, roofs;
 *    2 "Château Frontenac 02.jpg", Bernard Gagnon, CC BY-SA 4.0 — same side,
 *      the new brown copper on the tower roof;
 *    3 "Château Frontenac vu en avion.JPG", Emilemv, CC BY-SA 3.0 — aerial
 *      from the south: plan, courts, roof forms;
 *    4 "Chateau Frontenac 2012.JPG", Letartean, CC BY 3.0 — from the river;
 *    5 "Fairmont Le Château Frontenac - May 2019.jpg", Maksim Sokolov, CC
 *      BY-SA 4.0, and "Exterior of the Château Frontenac and Terrasse
 *      Dufferin.jpg", Wilfredor, CC BY-SA 4.0 — the terrace (east) side;
 *    6 "Château Frontenac seen from the lower town, Vieux-Québec.jpg",
 *      Wilfredor, CC BY-SA 4.0 — round tower and tower roof;
 *    7 "Fairmont Le Chateau Frontenac (48281184251).jpg", David Zhang, CC
 *      BY-SA 2.0 — brick, stone base, dormers close up.
 *  - Colours from 1, 5, 7: brick #a8604a–#b8735a, base stone #9f9b92, roofs
 *    green copper #6c7d6c (OSM #6C7965); pulled to palette lightness.
 * Measured (OSM): every footprint, levels. Terrain: base heights.
 * Published: tower height (80 m).
 * Estimated: storey height 3.7 m, roof pitches (about 60°, from photos 1, 6),
 *   dormer and chimney positions, turret sizes.
 * Simplified: the many gables and pavilions are drawn as hipped roofs with
 *   dormers; machicolations and stone trim are bands.
 * Look-only: none.
 * Doubts: the west (Saint-Louis) wing is drawn as one deep block (OSM has no
 *   inner court there); the court sides are less photographed.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { fan, latheFlat, ngon, prism, quadN, saveLods, triN, wallPanel, type Mat, type XY } from './chichen-itza-el-castillo'

type Wing = { c: XY; u: XY; a: number; b: number; gb: number; lv: number; roof?: number; flat?: boolean }
const FL = 3.7

const r = (x0: number, x1: number, y0: number, y1: number, gb: number, lv: number, extra: Partial<Wing> = {}): Wing => {
  const a = (x1 - x0) / 2, b = (y1 - y0) / 2
  return a >= b ? { c: [(x0 + x1) / 2, (y0 + y1) / 2], u: [1, 0], a, b, gb, lv, ...extra } : { c: [(x0 + x1) / 2, (y0 + y1) / 2], u: [0, 1], a: b, b: a, gb, lv, ...extra }
}
const norm = (v: XY): XY => { const l = Math.hypot(v[0], v[1]); return [v[0] / l, v[1] / l] }

// the wings (OSM parts, in the model frame); gb = ground under the wing above y = 0
const WINGS: Wing[] = [
  r(-38.2, 5.6, 22.0, 41.6, 2.5, 6), // north wing, way/397610024
  r(5.6, 26.3, 20.9, 43.4, 2.2, 6), // north pavilion, way/396948398
  r(26.3, 55.0, 27.0, 42.0, 1.0, 6), // north-east wing
  r(-79.5, -41.8, -38.0, 18.5, 8.5, 6), // west (Saint-Louis) wing
  r(-41.8, 38.0, -42.2, -20.5, 5.7, 6), // south (Mont-Carmel) wing
  { c: [55.6, -14.2], u: norm([13.2, 25.1]), a: 15.5, b: 7.8, gb: 0.5, lv: 6 }, // south-east wing, way/397610021
  { c: [61.2, 23.6], u: norm([-7.4, 28.3]), a: 14.5, b: 6.2, gb: 0.2, lv: 6 }, // Riverview wing over the terrace
  r(29.5, 50.6, 3.1, 6.3, 1.0, 2, { flat: true }), // link across the court, way/396294280
  r(-26.9, -14.3, -16.8, 18.2, 4.0, 2, { flat: true }), // low hall in the west court, way/396293674
]
const TOWER = r(6.1, 26.3, -20.7, 20.9, 3.4, 14)
// round and polygonal towers: [x, y, radius, sides, gb, levels]
const TURRETS: [number, number, number, number, number, number][] = [
  [71.0, 4.2, 7.3, 16, 0.0, 6], // way/396293665
  [56.4, 36.6, 6.0, 6, 0.0, 6], // way/396940763 (hexagonal)
  [40.1, -36.4, 3.9, 12, 3.0, 6.5], // way/1365627870
  [-74.6, -2.2, 4.6, 12, 7.0, 6.5], // the round bay on the west front
  [-78.0, -36.2, 2.6, 10, 8.7, 6.8], // the south-west corner turret
]

function build(detail: boolean): Mat[] {
  const brick = new Part()
  const stone = new Part() // base, eave bands, trims
  const roof = new Part() // copper roofs
  const win = new Part()
  const dark = new Part() // chimneys' caps, finials (charcoal-brown)

  const P = (w: Wing) => (a: number, b: number, z: number): V3 => [w.c[0] + w.u[0] * a - w.u[1] * b, w.c[1] + w.u[1] * a + w.u[0] * b, z]

  /** A brick block with a stone base and an eave band; windows grouped two storeys a panel. */
  const block = (w: Wing, bayW: number, groups: number) => {
    const F = P(w)
    const ring = (da: number, db: number, z: number): V3[] => [F(-w.a - da, -w.b - db, z), F(w.a + da, -w.b - db, z), F(w.a + da, w.b + db, z), F(-w.a - da, w.b + db, z)]
    const zb = w.gb + 2.6, ze = w.gb + 1.0 + w.lv * FL
    stone.loft([ring(0.25, 0.25, 0), ring(0.25, 0.25, zb)])
    fan(stone, ring(0.25, 0.25, 0), false)
    // ledge back to the brick face
    const s0 = ring(0.25, 0.25, zb), s1 = ring(0, 0, zb)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; stone.quad(s0[i], s0[j], s1[j], s1[i]) }
    brick.loft([ring(0, 0, zb), ring(0, 0, ze - 0.7)])
    stone.loft([ring(0, 0, ze - 0.7), ring(0.2, 0.2, ze - 0.7), ring(0.2, 0.2, ze)])
    // windows: on each face, a panel per bay spanning `groups` storeys
    const faces: [number, number, number, XY][] = [[0, -w.b, w.a, [0, -1]], [0, w.b, w.a, [0, 1]], [-w.a, 0, w.b, [-1, 0]], [w.a, 0, w.b, [1, 0]]]
    for (const [fa, fb, half, nl] of faces) {
      const n: XY = [w.u[0] * nl[0] - w.u[1] * nl[1], w.u[1] * nl[0] + w.u[0] * nl[1]]
      const along = nl[0] === 0 ? 'a' : 'b'
      const nb = Math.max(1, Math.floor((2 * half - 2) / bayW))
      const pitch = (2 * half - 2) / nb
      for (let k = 0; k < nb; k++) {
        const s = -half + 1 + (k + 0.5) * pitch
        const [pa, pb] = along === 'a' ? [s, fb] : [fa, s]
        const p = F(pa, pb, 0)
        for (let f = 0; f + groups <= w.lv - (w.flat ? 0 : 0); f += groups) {
          const z0 = zb + 0.9 + f * FL, z1 = Math.min(ze - 1.4, zb + (f + groups) * FL - 1.0)
          if (z1 - z0 > 0.8) wallPanel(win, p[0], p[1], n, pitch * 0.46, z0, z1, 0.05)
        }
      }
    }
    return ze
  }

  /** A hipped roof over a wing, pitched about 60°, with dormers on the long sides. */
  const hipRoof = (w: Wing, ze: number, h: number, dormerStep: number) => {
    const F = P(w)
    const o = 0.45
    const E = [F(-w.a - o, -w.b - o, ze), F(w.a + o, -w.b - o, ze), F(w.a + o, w.b + o, ze), F(-w.a - o, w.b + o, ze)]
    const rl = Math.max(0, w.a - w.b)
    const R0 = F(-rl, 0, ze + h), R1 = F(rl, 0, ze + h)
    const nS: V3 = [w.u[1], -w.u[0], 0.6], nN: V3 = [-w.u[1], w.u[0], 0.6], nW: V3 = [-w.u[0], -w.u[1], 0.6], nE: V3 = [w.u[0], w.u[1], 0.6]
    quadN(roof, E[0], E[1], R1, R0, nS)
    quadN(roof, E[2], E[3], R0, R1, nN)
    triN(roof, E[3], E[0], R0, nW)
    triN(roof, E[1], E[2], R1, nE)
    fan(roof, E, false)
    // dormers along both long sides
    if (dormerStep > 0 && w.a > 6) {
      const n = Math.max(1, Math.floor((2 * (w.a - 2.5)) / dormerStep))
      for (const sb of [-1, 1]) for (let k = 0; k < n; k++) {
        const s = -(w.a - 2.5) + ((k + 0.5) * 2 * (w.a - 2.5)) / n
        if (Math.abs(s) > rl + w.b * 0.55) continue
        const inset = w.b * 0.22, zd = ze + h * 0.22
        const hw = 1.25, hh = 3.0, gh = 1.6, depth = 2.6
        const Q = (da: number, db: number, z: number) => F(s + da, sb * (w.b - inset - db), z)
        const nOut: V3 = [-w.u[1] * sb, w.u[0] * sb, 0]
        // front wall and gable
        quadN(brick, Q(-hw, 0, zd), Q(hw, 0, zd), Q(hw, 0, zd + hh), Q(-hw, 0, zd + hh), nOut)
        triN(stone, Q(-hw - 0.15, 0, zd + hh), Q(hw + 0.15, 0, zd + hh), Q(0, 0, zd + hh + gh), nOut)
        // cheeks
        for (const sg of [-1, 1]) quadN(brick, Q(sg * hw, 0, zd), Q(sg * hw, depth, zd), Q(sg * hw, depth, zd + hh), Q(sg * hw, 0, zd + hh), [w.u[0] * sg, w.u[1] * sg, 0])
        // little roof
        for (const sg of [-1, 1]) quadN(roof, Q(sg * (hw + 0.15), 0, zd + hh), Q(0, 0, zd + hh + gh), Q(0, depth, zd + hh + gh), Q(sg * (hw + 0.15), depth, zd + hh), [w.u[0] * sg * 0.7, w.u[1] * sg * 0.7, 1])
        wallPanel(win, ...(Q(0, -0.02, 0).slice(0, 2) as XY), [-w.u[1] * sb, w.u[0] * sb], 1.1, zd + 0.4, zd + hh - 0.25, 0.03)
      }
    }
  }

  // ---- the wings
  for (const w of WINGS) {
    const ze = block(w, w.flat ? 5 : 4.4, 2)
    if (w.flat) {
      const F = P(w)
      fan(roof, [F(-w.a - 0.2, -w.b - 0.2, ze), F(w.a + 0.2, -w.b - 0.2, ze), F(w.a + 0.2, w.b + 0.2, ze), F(-w.a - 0.2, w.b + 0.2, ze)], true)
      continue
    }
    const h = Math.min(w.b * 1.25, 10.5)
    hipRoof(w, ze, h, detail ? 5.0 : 9)
    const F = P(w)
    // end pavilions: a raised steep pyramid over each end bay (photos 1, 5)
    if (w.a > 12) for (const se of [-1, 1]) {
      const hb = w.b * 0.8, ca = se * (w.a - hb)
      const ring = (d: number, z: number): V3[] => [F(ca - hb - d, -w.b - d, z), F(ca + hb + d, -w.b - d, z), F(ca + hb + d, w.b + d, z), F(ca - hb - d, w.b + d, z)]
      brick.loft([ring(0.05, ze - 0.5), ring(0.05, ze + 2.4)])
      stone.loft([ring(0.05, ze + 2.4), ring(0.3, ze + 2.4), ring(0.3, ze + 3.0)])
      const apex = F(ca, 0, ze + 3 + h * 1.35)
      fan(roof, ring(0.5, ze + 3.0), true, apex)
      latheFlat(dark, apex[0], apex[1], [[0.18, apex[2] - 0.3], [0.04, apex[2] + 2.5]], 4)
    }
    // chimneys: a pair on the ridge line
    const rl = Math.max(0, w.a - w.b)
    for (const s of detail ? [-0.85, -0.3, 0.3, 0.85] : [-0.7, 0.7]) {
      const c = F(s * rl, w.b * 0.35, 0)
      const z0 = ze + h * 0.5, z1 = ze + h + 3.2
      prism(brick, [ngon(c[0], c[1], 0.95, z0, 4, Math.PI / 4), ngon(c[0], c[1], 0.95, z1, 4, Math.PI / 4)], false)
      prism(dark, [ngon(c[0], c[1], 1.15, z1, 4, Math.PI / 4), ngon(c[0], c[1], 1.15, z1 + 0.4, 4, Math.PI / 4)], true)
    }
  }

  // ---- the central tower: brick shaft, stone bands, steep hipped roof,
  // corner turrets with spires, rows of dormers, finials on the ridge
  {
    const w = TOWER
    const ze = block(w, 4.2, 3)
    const F = P(w)
    // stone string courses every few floors
    for (const z of [w.gb + 2.6 + 4 * FL, w.gb + 2.6 + 9 * FL]) stone.loft([[F(-w.a - 0.15, -w.b - 0.15, z), F(w.a + 0.15, -w.b - 0.15, z), F(w.a + 0.15, w.b + 0.15, z), F(-w.a - 0.15, w.b + 0.15, z)], [F(-w.a - 0.15, -w.b - 0.15, z + 0.6), F(w.a + 0.15, -w.b - 0.15, z + 0.6), F(w.a + 0.15, w.b + 0.15, z + 0.6), F(-w.a - 0.15, w.b + 0.15, z + 0.6)]])
    const h = 78.5 - ze // roof to 78.5 m (published 80 m with the finials)
    hipRoof(w, ze, h, detail ? 4.6 : 7)
    // a second row of dormers higher up (detail)
    if (detail) hipRoof({ ...w, a: w.a * 0.62, b: w.b * 0.62 }, ze + h * 0.38, 0.01, 4.4)
    // corner turrets
    for (const [sa, sb] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const c = F(sa * (w.a - 0.4), sb * (w.b - 0.4), 0)
      const seg = detail ? 12 : 8
      latheFlat(brick, c[0], c[1], [[1.5, ze - 6], [1.9, ze - 4.5], [1.9, ze + 1.5]], seg, 0, false)
      latheFlat(stone, c[0], c[1], [[1.9, ze + 1.5], [2.1, ze + 1.5], [2.1, ze + 2.1]], seg, 0, false)
      latheFlat(roof, c[0], c[1], [[2.2, ze + 2.1], [0.0, ze + 13]], seg)
    }
    // ridge finials
    const rl = w.a - w.b
    for (const s of [-1, 1]) {
      const c = F(s * rl, 0, 0)
      latheFlat(dark, c[0], c[1], [[0.35, 78.4], [0.1, 82]], 6)
    }
  }

  // ---- the round and polygonal towers with conical roofs
  for (const [x, y, rad, n, gb, lv] of TURRETS) {
    const seg = detail ? Math.max(n, n === 6 ? 6 : 16) : n === 6 ? 6 : Math.min(n, 10)
    const zb = gb + 2.6, ze = gb + 1 + lv * FL
    latheFlat(stone, x, y, [[rad + 0.25, 0], [rad + 0.25, zb], [rad, zb]], seg, 0, false)
    latheFlat(brick, x, y, [[rad, zb], [rad, ze - 0.7]], seg, 0, false)
    latheFlat(stone, x, y, [[rad, ze - 0.7], [rad + 0.25, ze - 0.7], [rad + 0.25, ze]], seg, 0, false)
    latheFlat(roof, x, y, [[rad + 0.6, ze], [rad * 0.55, ze + rad * 1.3], [0, ze + rad * 2.6]], seg)
    latheFlat(dark, x, y, [[0.2, ze + rad * 2.6 - 0.2], [0.05, ze + rad * 2.6 + 2.2]], 4)
    // windows: grouped two storeys, a panel per bay round the drum
    const bays = Math.max(4, Math.round((2 * Math.PI * rad) / 4.6))
    for (let k = 0; k < bays; k++) {
      const a = ((k + 0.5) / bays) * Math.PI * 2
      const nrm: XY = [Math.cos(a), Math.sin(a)]
      for (let f = 0; f + 2 <= lv; f += 2) {
        const z0 = zb + 0.6 + f * FL, z1 = zb + (f + 2) * FL - 0.5
        if (z1 < ze - 1) wallPanel(win, x + nrm[0] * rad, y + nrm[1] * rad, nrm, Math.min(1.6, (2 * Math.PI * rad) / bays * 0.4), z0, z1, 0.12)
      }
    }
  }
  // the small square tower in the court, way/396294279: pyramidal roof
  {
    const w = r(50.6, 57.5, -0.3, 6.2, 1.0, 6)
    const ze = block(w, 3.2, 2)
    const F = P(w)
    const E = [F(-w.a - 0.4, -w.b - 0.4, ze), F(w.a + 0.4, -w.b - 0.4, ze), F(w.a + 0.4, w.b + 0.4, ze), F(-w.a - 0.4, w.b + 0.4, ze)]
    fan(roof, E, true, F(0, 0, ze + 9))
  }

  return [
    { part: brick, material: { ...finish('frontenac-brick', 0xb5735a), floodlight: (_p: V3, n: V3) => (n[2] > 0.5 ? 0.1 : 0.75) } },
    { part: stone, material: finish('frontenac-stone', 0xb3aea4) },
    { part: roof, material: finish('frontenac-copper', 0x7a9182) },
    { part: win, material: PALETTE.window },
    { part: dark, material: finish('frontenac-dark', 0x5a5650) },
  ]
}

if (import.meta.main) {
  const extras = { bearing: 333.9, osm: 'relation/32580' }
  await saveLods('quebec-chateau-frontenac', 'Château Frontenac', build(false), build(true), extras, 6500)
}
