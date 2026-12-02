/**
 * Giotto's Campanile (Campanile di Giotto), Piazza del Duomo, Florence:
 * procedural, CC0-1.0, no textures.
 *   bun generators/florence-giottos-campanile.ts
 * Writes models/florence-giottos-campanile.glb (low) and
 * models/florence-giottos-campanile.detail.glb (window tracery and gables,
 * the corbel table, the niche statues, the terrace's little arcade, the
 * mast).
 *
 * Drawn apart from the cathedral (florence-cathedral) because OSM maps it
 * as its own building, way/251650632; the two share the bearing.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 1.35 (the
 * cathedral's axis; the tower's faces are square to it in OSM). Origin: the
 * centroid of the OSM outline (11.255697, 43.772849), which is the centre
 * of the square.
 *
 * Modelled: the square shaft (faces at +-6.45 m) with four polygonal
 * corner piers (OSM: they stand 0.75 m proud, 2.8 m across) running the
 * full height, banded at every stage; the stages as photographed: the
 * hexagon-relief base, the lozenge zone, the niche zone with statues, the
 * blind-lancet zone, two stages of paired two-light windows (bifore) under
 * gablets, the tall top stage with one three-light window (trifora) under a
 * gable; the projecting cornice on corbels with the terrace parapet, the
 * low roof inside and the mast. Polychrome: white Carrara with pink and
 * green panels and bands.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11: the outline way/251650632 (building=yes,
 *   man_made=tower, height 85), the roof part way/251650638 (80-84.75,
 *   pyramidal, roof colour #a0744e) and the mast way/251650630 (84.75-90).
 *   All three in `replaces`.
 * - Published (Wikipedia "Giotto's Campanile", fetched 2026-11): height
 *   84.7 m; square, 14.45 m sides; polygonal buttresses at the corners; a
 *   projecting terrace on top instead of the planned spire.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Ingo Mehling, "Florence - Campanile.jpg", CC BY-SA 4.0 (near
 *     frontal, from afar: every stage height at 10.4 px/m, windows,
 *     colours);
 *     https://commons.wikimedia.org/wiki/File:Florence_-_Campanile.jpg
 *   2 Gzen92, "Cathédrale Santa Maria del Fiore - tour (Florence).jpg", CC
 *     BY-SA 4.0 (the other face, same stages);
 *     https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Santa_Maria_del_Fiore_-_tour_(Florence).jpg
 *   3 Thermos, "CampanileGiotto-01.jpg", CC BY-SA 2.5 (from below: the
 *     cornice and corbels);
 *     https://commons.wikimedia.org/wiki/File:CampanileGiotto-01.jpg
 *   4 Petar Milošević, "Florence Duomo from Michelangelo hill.jpg", CC
 *     BY-SA 4.0 (from the south-east, with the cathedral: the top and mast).
 *     https://commons.wikimedia.org/wiki/File:Florence_Duomo_from_Michelangelo_hill.jpg
 * - Terrain: Mapterhorn z13 only; flat. Elevation 0.
 *
 * Numbers
 * - Published: 84.7 m to the terrace; side 14.45 m.
 * - Measured from OSM: faces +-6.45, piers to +-7.2.
 * - Measured on photo 1 (10.4 px/m): stage tops 4.8 (hexagons), 11.2
 *   (lozenges), 20.0 (niches), 26.4 (blind lancets), 30.8, 43.0 (first
 *   bifore), 56.7 (second), 78.4 (trifora), cornice to 83.6, parapet 84.7;
 *   bifore lights 2.4 x 6.7 m at +-2.0 m; the trifora 4.8 m wide, 60.5 to
 *   74 m.
 * - Estimated: cornice projection 1.0 m; corbels 0.5 m; mast 0.3 m to 90 m.
 *
 * Doubts: the photos show the west and south faces; north and east are
 *   drawn the same (they are, in published descriptions). Reliefs and
 *   statues are drawn as plain panels.
 *
 * Night: floodlit all over (as the cathedral), the terrace dimmer.
 *
 * Fix pass (2026-12): the stages were stacked panels (white reliefs 1-3 cm
 *   over coloured grounds over the wall, window surrounds and gablets
 *   layered) and flickered (~7,770 / 7,410 units at 3.5 cm). Now every
 *   coloured ground, band and window lies one layer (0.06 m) off the wall;
 *   the hexagons, lozenges, squares, statues, mullions and roundels are
 *   solid reliefs standing 0.15-0.2 m clear; the white surrounds and gablet
 *   fields (marble on marble) are dropped and the gablets drawn as their
 *   green rakes; sills and balconies are solid blocks (the top sill floated
 *   as a loose panel). The mast stands in the roof's apex (it floated 0.25 m
 *   over it) and the corner piers are capped where they stand out past the
 *   cornice's shaft. Flicker 0, floating 0.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { earcut, prism, save, smooth, type XY } from './dc-wwii-memorial'

const TAU = Math.PI * 2
const F = 6.45 // face half-width
const PC = 5.85, PR = 1.45 // corner pier centre (each axis) and radius
const TOP = 78.4, CORN = 83.6, PARA = 84.7

type Mat = { part: Part; material: any }

function build(detail: boolean): Mat[] {
  const marble = new Part(), pink = new Part(), green = new Part(), win = new Part(), roof = new Part()

  const tri = (p: Part, a: V3, b: V3, c: V3, dir: V3) => {
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
    if (n[0] * dir[0] + n[1] * dir[1] + n[2] * dir[2] < 0) p.tri(a, c, b)
    else p.tri(a, b, c)
  }
  const quad = (p: Part, a: V3, b: V3, c: V3, d: V3, dir: V3) => { tri(p, a, b, c, dir); tri(p, a, c, d, dir) }

  // The four faces: u across (left to right seen from outside), v up.
  const faces = [0, 1, 2, 3].map(k => {
    const ang = (k * Math.PI) / 2 // 0 east, 1 north, 2 west, 3 south
    const n: XY = [Math.cos(ang), Math.sin(ang)], t: XY = [-n[1], n[0]]
    return { n, t }
  })
  type Fc = { n: XY; t: XY }
  const at = (f: Fc, u: number, v: number, d = 0): V3 => [f.n[0] * (F + d) + f.t[0] * u, f.n[1] * (F + d) + f.t[1] * u, v]
  const flat = (p: Part, f: Fc, ring: XY[], d: number) => {
    for (const [i, j, k] of earcut(ring)) tri(p, at(f, ...ring[i], d), at(f, ...ring[j], d), at(f, ...ring[k], d), [f.n[0], f.n[1], 0])
  }
  const rect = (p: Part, f: Fc, u0: number, u1: number, v0: number, v1: number, d: number) => flat(p, f, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], d)
  const lancet = (u0: number, u1: number, v0: number, vs: number, n = detail ? 5 : 3): XY[] => {
    const s = u1 - u0, pts: XY[] = [[u0, v0], [u1, v0], [u1, vs]]
    for (let k = 1; k <= n; k++) { const a = (Math.PI / 3) * (k / n); pts.push([u0 + s * Math.cos(a), vs + s * Math.sin(a)]) }
    for (let k = n - 1; k >= 1; k--) { const a = (Math.PI / 3) * (k / n); pts.push([u1 - s * Math.cos(a), vs + s * Math.sin(a)]) }
    pts.push([u0, vs])
    return pts
  }
  const roundArch = (u0: number, u1: number, v0: number, vs: number, n = detail ? 6 : 3): XY[] => {
    const r = (u1 - u0) / 2, c = (u0 + u1) / 2, pts: XY[] = [[u0, v0], [u1, v0]]
    for (let k = 0; k <= n; k++) { const a = (Math.PI * k) / n; pts.push([c + r * Math.cos(a), vs + r * Math.sin(a)]) }
    return pts
  }
  const W = 4.45 // the face between the piers spans u in +-W
  /** The inlay layer: bands, panels and windows lie this far off the wall,
   * one layer only (no colour is drawn over another). */
  const L1 = 0.06
  /** A convex polygon standing out of the face from d0 to d1: front and sides. */
  const relief = (p: Part, f: Fc, ring: XY[], d0: number, d1: number) => {
    flat(p, f, ring, d1)
    const cu = ring.reduce((s, q) => s + q[0], 0) / ring.length, cv = ring.reduce((s, q) => s + q[1], 0) / ring.length
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length]
      const mu = (a[0] + b[0]) / 2 - cu, mv = (a[1] + b[1]) / 2 - cv
      quad(p, at(f, ...a, d0), at(f, ...b, d0), at(f, ...b, d1), at(f, ...a, d1), [f.t[0] * mu, f.t[1] * mu, mv])
    }
  }
  const box = (p: Part, f: Fc, u0: number, u1: number, v0: number, v1: number, d0: number, d1: number) =>
    relief(p, f, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], d0, d1)
  /** The two raking bars of a gablet (outer apex/base, inner apex/base). */
  const rakes = (p: Part, f: Fc, uc: number, ob: number, ov: number, oa: number, ib: number, iv: number, ia: number) => {
    for (const s of [-1, 1]) {
      const ring: XY[] = [[uc + s * ob, ov], [uc, oa], [uc, ia], [uc + s * ib, iv]]
      quad(p, at(f, ...ring[0], L1), at(f, ...ring[1], L1), at(f, ...ring[2], L1), at(f, ...ring[3], L1), [f.n[0], f.n[1], 0])
    }
  }

  // ---------------------------------------------------------- shaft
  // The face walls between the piers (the piers cover the corners).
  for (const f of faces) quad(marble, at(f, -W - 0.5, 0), at(f, W + 0.5, 0), at(f, W + 0.5, TOP), at(f, -W - 0.5, TOP), [f.n[0], f.n[1], 0])
  // Corner piers: octagonal, with a ring at every stage.
  const STAGES = [4.8, 11.2, 20.0, 26.4, 30.8, 43.0, 56.7]
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    const cx = sx * PC, cy = sy * PC
    const ring = (r: number, z: number): V3[] => Array.from({ length: 8 }, (_, i) => {
      const a = ((i + 0.5) / 8) * TAU, R = r / Math.cos(Math.PI / 8)
      return [cx + R * Math.cos(a), cy + R * Math.sin(a), z] as V3
    })
    const rows: V3[][] = [ring(PR, 0)]
    for (const z of STAGES) rows.push(ring(PR, z - 0.5), ring(PR + 0.15, z - 0.5), ring(PR + 0.15, z), ring(PR, z))
    rows.push(ring(PR, TOP))
    marble.loft(rows)
    marble.cap(ring(PR, TOP), true) // closed where it stands out past the cornice's shaft
    // Pink and green inlays down the pier's two outer faces (as panels).
    for (let s = 0; s < STAGES.length; s++) {
      const z0 = s === 0 ? 0.8 : STAGES[s - 1] + 0.8, z1 = STAGES[s] - 1.2
      if (z1 - z0 < 2) continue
      for (const f of faces) {
        // Faces of this pier that look along f.n.
        if (f.n[0] * sx + f.n[1] * sy <= 0) continue
        const uc = f.t[0] * cx + f.t[1] * cy
        const w: Fc = { n: f.n, t: f.t }
        const d = PC + PR - F + L1
        rect(s % 2 ? green : pink, w, uc - 0.38, uc + 0.38, z0, z1, d)
      }
    }
    // Upper stages: a long pink panel each.
    for (const [z0, z1] of [[57.5, 68.0], [69.0, TOP - 1.0]] as [number, number][]) for (const f of faces) {
      if (f.n[0] * sx + f.n[1] * sy <= 0) continue
      const uc = f.t[0] * cx + f.t[1] * cy
      rect(pink, f, uc - 0.38, uc + 0.38, z0, z1, PC + PR - F + L1)
    }
  }
  // String courses round the faces between the piers.
  for (const f of faces) for (const z of STAGES) {
    const z0 = z - 0.5
    rect(marble, f, -W - 0.4, W + 0.4, z0, z, 0.22)
    quad(marble, at(f, -W - 0.4, z, 0), at(f, -W - 0.4, z, 0.22), at(f, W + 0.4, z, 0.22), at(f, W + 0.4, z, 0), [0, 0, 1])
  }

  // ---------------------------------------------------------- stages
  // Every coloured ground lies one layer (L1) off the wall; the white
  // reliefs, statues, mullions and sills on it are solid pieces standing
  // 0.15 m or more clear, never panels stacked on panels.
  for (const f of faces) {
    const d = L1, RD = L1 + 0.15
    // 1. The hexagon reliefs on a green ground.
    rect(green, f, -W, W, 0.3, 4.3, d)
    for (let k = 0; k < 5; k++) {
      const uc = -W + (k + 0.5) * (2 * W / 5), r = 0.75
      relief(marble, f, Array.from({ length: 6 }, (_, i) => [uc + r * Math.cos((i / 6) * TAU), 2.3 + r * Math.sin((i / 6) * TAU)] as XY), d, RD)
    }
    // 2. The lozenges, white on pink panels.
    rect(pink, f, -W, W, 5.3, 10.7, d)
    for (let k = 0; k < 5; k++) {
      const uc = -W + (k + 0.5) * (2 * W / 5), h = 1.0
      relief(marble, f, [[uc, 8.0 - 1.9], [uc + h, 8.0], [uc, 8.0 + 1.9], [uc - h, 8.0]], d, RD)
    }
    // 3. Niches with statues (four).
    for (const uc of [-3.3, -1.3, 1.3, 3.3]) {
      flat(green, f, roundArch(uc - 0.7, uc + 0.7, 12.2, 17.2), d)
      box(marble, f, uc - 0.32, uc + 0.32, 12.4, 16.8, d, 0.4)
    }
    rect(pink, f, -W, W, 18.4, 19.2, d)
    // 4. Blind lancets, pink, and the centre light.
    for (const uc of [-3.3, -1.3, 1.3, 3.3]) flat(pink, f, lancet(uc - 0.65, uc + 0.65, 20.9, 24.5), d)
    if (detail) for (const uc of [-3.3, -1.3, 1.3, 3.3]) box(marble, f, uc - 0.22, uc + 0.22, 21.4, 24.0, d, RD + 0.05)
    // 5. A band of square panels.
    rect(green, f, -W, W, 27.2, 30.0, d)
    for (let k = 0; k < 6; k++) { const uc = -W + (k + 0.5) * (2 * W / 6); box(marble, f, uc - 0.45, uc + 0.45, 27.7, 29.5, d, RD) }
    // 6, 7. Two stages of paired two-light windows, each under a gablet
    // (the white surround and the gablet's field are the marble wall).
    for (const [v0, v1] of [[30.8, 43.0], [43.0, 56.7]] as [number, number][]) {
      const wv0 = v0 + 3.3, ws = wv0 + 5.1
      // Pink frames at the sides of the stage.
      rect(pink, f, -W, -W + 0.6, v0 + 0.5, v1 - 1.2, d)
      rect(pink, f, W - 0.6, W, v0 + 0.5, v1 - 1.2, d)
      for (const uc of [-2.0, 2.0]) {
        flat(win, f, lancet(uc - 1.2, uc + 1.2, wv0, ws), d)
        // The gablet's green rakes spring beside the window's head.
        rakes(green, f, uc, 1.85, ws - 0.2, ws + 4.4, 1.45, ws + 0.1, ws + 3.8)
        if (detail) {
          relief(marble, f, [[uc - 0.09, wv0], [uc + 0.09, wv0], [uc + 0.09, ws + 0.4], [uc - 0.09, ws + 0.4]], d, RD + 0.05)
          relief(marble, f, circle(uc, ws + 1.25, 0.35, 8), d, RD + 0.05)
          // The balcony under the window.
          box(marble, f, uc - 1.4, uc + 1.4, wv0 - 0.6, wv0, 0, 0.28)
        }
      }
    }
    // 8. The top stage: one tall three-light window under a gable.
    {
      const v0 = 60.5, vs = 71.0, hw = 2.4
      rect(pink, f, -W, -W + 0.6, 57.5, TOP - 1.0, d)
      rect(pink, f, W - 0.6, W, 57.5, TOP - 1.0, d)
      flat(win, f, lancet(-hw, hw, v0, vs), d)
      // The gable over the window: green rakes on the white wall.
      rakes(green, f, 0, hw + 1.0, vs + 2.6, TOP - 0.6, hw + 0.4, vs + 2.9, TOP - 1.3)
      box(marble, f, -hw - 0.2, hw + 0.2, v0 - 1.6, v0 - 0.8, 0, 0.33)
      // Mullions: three lights (detail), a single central bar (low), solid.
      if (detail) {
        for (const u of [-0.8, 0.8]) box(marble, f, u - 0.1, u + 0.1, v0, vs + 0.9, d, RD + 0.05)
        box(marble, f, -hw, hw, 65.6, 65.85, d, RD + 0.05)
        relief(marble, f, circle(0, vs + 2.2, 0.6, 10), d, RD + 0.05)
      } else box(marble, f, -0.1, 0.1, v0, vs + 0.9, d, RD + 0.05)
    }
  }

  // ---------------------------------------------------------- cornice and terrace
  {
    const O = 7.55 // cornice half-width (1 m beyond the faces)
    const sq = (h: number, z: number): V3[] => [[h, -h, z], [h, h, z], [-h, h, z], [-h, -h, z]]
    // The shaft above the windows under the corbels, shared by piers.
    marble.loft([sq(7.2, TOP), sq(7.2, TOP + 1.8)])
    // The cornice block, its underside, top band and the parapet.
    marble.loft([sq(7.2, TOP + 1.8), sq(O, TOP + 1.8)])
    marble.loft([sq(O, TOP + 1.8), sq(O, CORN)])
    marble.loft([sq(O, CORN), sq(O - 0.45, CORN)])
    marble.loft([sq(O - 0.45, CORN), sq(O - 0.45, PARA)])
    marble.loft([sq(O - 0.45, PARA), sq(O - 0.85, PARA)])
    // Inner face of the parapet (seen from above).
    marble.loft([sq(O - 0.85, CORN - 0.2), sq(O - 0.85, PARA)].map(r => [...r].reverse()))
    // The terrace floor and the low roof over the bell chamber.
    const T0 = sq(O - 0.85, CORN - 0.2)
    marble.cap(T0, true)
    const R0 = sq(6.2, CORN - 0.15)
    for (let i = 0; i < 4; i++) tri(roof, R0[i], R0[(i + 1) % 4], [0, 0, PARA - 0.25], [R0[i][0] + R0[(i + 1) % 4][0], R0[i][1] + R0[(i + 1) % 4][1], 2])
    // Pink and green bands on the cornice's face.
    for (const f of faces) {
      rect(pink, f, -O + 0.05, O - 0.05, CORN - 1.6, CORN - 0.9, O - F + L1)
      rect(green, f, -O + 0.05, O - 0.05, TOP + 2.2, TOP + 2.7, O - F + L1)
      if (detail) for (let k = 0; k < 11; k++) {
        const uc = -O + 0.6 + (k + 0.5) * ((2 * O - 1.2) / 11)
        flat(green, f, roundArch(uc - 0.35, uc + 0.35, CORN + 0.1, CORN + 0.55, 4), O - 0.45 - F + L1)
      }
      // Corbels: blocks under the cornice; dark recesses between them.
      const nC = detail ? 13 : 9
      rect(green, f, -7.15, 7.15, TOP + 0.2, TOP + 1.8, 0.75 + L1)
      for (let k = 0; k < nC; k++) {
        const uc = -7.2 + (k + 0.5) * (14.4 / nC), hw = detail ? 0.22 : 0.3
        const P = (u: number, v: number, dd: number): V3 => at(f, u, v, dd)
        const z0 = TOP + 0.2, z1 = TOP + 1.8, d0 = 0.75, d1 = O - F
        quad(marble, P(uc - hw, z0, d0), P(uc + hw, z0, d0), P(uc + hw, z1, d1), P(uc - hw, z1, d1), [f.n[0], f.n[1], -0.6])
        for (const s of [-1, 1]) tri(marble, P(uc + s * hw, z0, d0), P(uc + s * hw, z1, d1), P(uc + s * hw, z1, d0), [f.t[0] * s, f.t[1] * s, 0])
      }
    }
    // The mast, standing in the roof's apex.
    prism(green, [[-0.15, -0.15], [0.15, -0.15], [0.15, 0.15], [-0.15, 0.15]], PARA - 0.6, 90, 0.02)
  }

  function circle(uc: number, vc: number, r: number, n: number): XY[] {
    return Array.from({ length: n }, (_, i) => [uc + r * Math.cos((i / n) * TAU), vc + r * Math.sin((i / n) * TAU)] as XY)
  }
  void smooth

  const up = (n: V3) => (n[2] > 0.7 ? 0.4 : 1)
  const lit = (k: number) => (_p: V3, n: V3) => k * up(n)
  return [
    // Colours from photos 1, 2 pulled to the palette's lightness: the
    // same white, pink and green marbles as the cathedral.
    { part: marble, material: { ...finish('duomo-marble', 0xede8de), floodlight: lit(1) } },
    { part: pink, material: { ...finish('duomo-pink', 0xd5a699), floodlight: lit(0.85) } },
    { part: green, material: { ...finish('duomo-green', 0x6f8476), floodlight: lit(0.8) } },
    { part: win, material: PALETTE.window },
    { part: roof, material: finish('campanile-roof', 0xa9775d) },
  ].filter(m => m.part.triangles > 0)
}

const low = build(false)
console.log(Object.fromEntries(low.map(m => [m.material.name, m.part.triangles])))
await save('florence-giottos-campanile', "Giotto's Campanile", low, { bearing: 1.35, osm: 'way/251650632' }, 5000)
{
  const parts = build(true)
  const tris = parts.reduce((n, m) => n + m.part.triangles, 0)
  if (tris > 40000) throw new Error(`detail budget exceeded: ${tris}`)
  const glb = writeGlb("Giotto's Campanile (detail)", parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 1.35, osm: 'way/251650632' })
  if (glb.length > 1.5 * 1024 * 1024) throw new Error(`detail file budget exceeded: ${glb.length}`)
  const out = new URL('../models/florence-giottos-campanile.detail.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
