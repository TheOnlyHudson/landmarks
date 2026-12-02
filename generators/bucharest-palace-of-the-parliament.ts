/**
 * Palace of the Parliament (Palatul Parlamentului, Casa Poporului),
 * Bucharest — procedural, CC0-1.0, no textures.
 * bun generators/bucharest-palace-of-the-parliament.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/bucharest-palace-of-the-parliament.glb, the low model: the
 *   colossal stepped mass in pale stone: the 29 m lower tier over the whole
 *   footprint with its four diagonal corner wings, the 58 m middle tier (a
 *   C round the two courtyards) and the 86 m central block along the east
 *   front with its end pavilions and attic; the east front's arcaded loggia
 *   and central portico with the balcony; window bays grouped two and three
 *   storeys high with stone piers and spandrels between them, arched on the
 *   arcaded storeys; cornices and balustraded parapets at every tier.
 * - models/bucharest-palace-of-the-parliament.detail.glb, from zoom 16: the
 *   same with the portico's columns, pilasters between the bays, the
 *   balustrades' posts and more arched heads.
 *
 * Frame: turned to the building's grid, bearing 3.3 (the east front runs
 * 3.3° east of north in OSM): +x east-ish (the main front), +y north-ish,
 * z up, metres. Origin = the area centroid of the OSM outline
 * (relation/2230391, outer way/14325732), printed by the generator.
 *
 * Ground. The palace stands on the levelled Dealul Spirii hill, on gardens
 * and terraces raised above the streets. The map's terrain here exists only
 * at Mapterhorn z12, which shows the palace itself as a ~10 m bump and its
 * courtyards as dips (a surface model). y = 0 is the lowest map ground under
 * the outline (a courtyard dip); the palace's own platform, where the facade
 * starts, is taken at PL = 10 (the streets and gardens round it on the
 * map's terrain); every wall runs down to y = 0. Elevation 0.
 *
 * Evidence
 * - OSM relation/2230391 (Palatul Parlamentului; height 29; building:colour
 *   #B0A47C; outer way/14325732, courtyards way/167231786 and
 *   way/178309073); building:part way/283976783 (58 m, the middle tier) and
 *   way/232360843 (86 m, the central block).
 * - Published (en.wikipedia "Palace of the Parliament"): 270 × 240 m,
 *   84 m high, 12 storeys above ground, the heaviest building; built
 *   1984–97 (Anca Petrescu); the balcony over the portico facing
 *   Bulevardul Unirii.
 * - Photos (EVIDENCE): Openverse/Flickr "Palace of Parliament" (Aleksander
 *   Dragnes, CC BY 2.0: the east front square on: tier heights scaled from
 *   86 m: lower tier cornice ~30, middle 58, central block 86; the loggia,
 *   the portico, the curved corner wings), "Palace of the Parliament,
 *   Casa Poporului" (George M. Groutas, CC BY 2.0), "Romania-1170 - Palace
 *   of the Parliament" and "Romania-1181" (archer10 (Dennis), CC BY-SA 2.0:
 *   the east front with the garden terraces), "Bucharest - Parliament
 *   Palace" (stefanjurca, CC BY 2.0: from the north-east, the ramp up to the
 *   platform), "Parliament Building Bucharest" (Leshaines123, CC BY 2.0),
 *   "Palace of the Parliament Bucharest, Romania" (Clay Gilliland, CC BY-SA
 *   2.0: the north-west corner); Commons "Palace of the Parliament in
 *   Bucharest (51878975552).jpg" (William John Gauthier, CC BY-SA 2.0: the
 *   view east from the balcony), "Palatul Parlamentului 1.jpg" (Mihai Petre,
 *   CC BY-SA 3.0: from the east, elevated), "Palace of the Parliament.jpg"
 *   (Nicolae Sfetcu, CC BY-SA 4.0: from the south-west park),
 *   "Bucharest-palace-of-parliament-may-2016-001.jpg" (anisoboy, CC BY-SA
 *   2.0: the south side, elevated), "Bucarest, Palazzo del Parlamento di
 *   notte 02.JPG" (sailko, CC BY-SA 3.0: floodlit at night).
 *
 * Estimated from the photos: storey heights ~4.8 m (12 storeys to 58 +
 * attics); the loggia's arches 2 storeys high; the portico 40 m wide and
 * 14 m high; window bays every ~7.5 m. Colours: the pale cream-white stone
 * 0xf0eadf (the OSM tag #B0A47C is darker than any daylight photo), trim
 * 0xf7f1e6, flat roofs the palette roof, windows the palette window.
 *
 * Doubts: the roofs (flat, with skylights over the halls) are not
 * photographed from above in an open source; the west side is seen only
 * from far off; the map's coarse terrain will bury part of the east
 * front's lowest storey.
 *
 * Night: floodlit all round (_FLOODLIGHT on stone and trim); windows glow.
 *
 * Fixes (hollow and loose pieces, found by casting rays out from inside
 * each tier and with the floating and stacked-face checks):
 * - The courtyard walls faced into the building (prism() turns every ring's
 *   walls away from its own inside), so from a court you saw through them,
 *   and their windows and cornices were drawn inside the building. They now
 *   face the courts, carry their windows there and run down to y = 0 like
 *   every wall (they stopped at PL - 2, leaving the lower tier open
 *   underneath); the courts' floor is the map's ground.
 * - The central block stands out past the middle tier (its south-east end
 *   and the projection north of the portico, ~5 m) but its walls stopped at
 *   T2, leaving it open over a 29 m void; those walls now run down to the
 *   lower tier's roof, with the middle tier's windows.
 * - The skylight ran 0.5 m out past the block's recessed middle, and the
 *   south end pavilion 0.1 m past its face; both now sit on the block.
 * - The low cornice bands had no underside.
 * - The loggia's columns stood free of the wall, on nothing: an entablature
 *   now joins them to it, and they and the portico's columns run to y = 0.
 * - Roof caps of 1 cm slabs became plain caps; the detail cornice starts at
 *   the wall face (its top lay on the roof deck); balustrades are left out
 *   where a higher block stands on the edge (they were 7 cm behind its
 *   walls); the courts' cornices don't overrun into the deck.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { at, fanPlane, insidePoly, lathe, obox, prism, qf, railing, writeModel, type PF, type P2, type XY } from './prague-st-vitus-cathedral'

const B = 3.3 * Math.PI / 180
const LON0 = 26.0875, LAT0 = 44.4275
const KX = 111320 * Math.cos(LAT0 * Math.PI / 180), KY = 110574
/** OSM offsets (east, north, from LON0/LAT0) into the turned frame. */
const rot = ([e, n]: number[]): XY => [e * Math.cos(B) - n * Math.sin(B), e * Math.sin(B) + n * Math.cos(B)]

const OUTER_W: number[][] = [[-99.3, -62.6], [-100.5, -85.2], [-115.7, -100.4], [-128.3, -99.8], [-129.6, -127.3], [-101.5, -128.7], [-101.0, -119.4], [-84.9, -104.5], [-29.4, -107.5], [-29.7, -114.9], [4.1, -116.4], [4.5, -110.0], [53.8, -112.6], [69.4, -128.4], [68.2, -142.8], [97.5, -144.9], [99.3, -117.0], [88.8, -116.2], [72.8, -97.7], [78.4, -4.9], [83.3, 85.4], [101.9, 102.8], [113.3, 102.3], [115.1, 129.8], [87.9, 131.3], [86.8, 116.8], [64.1, 98.2], [1.3, 101.7], [-66.9, 106.3], [-85.1, 127.6], [-84.0, 140.7], [-108.0, 142.7], [-112.4, 143.0], [-115.0, 114.2], [-102.6, 113.4], [-84.4, 91.2], [-87.4, 39.1], [-116.9, 40.6], [-118.5, 7.1], [-120.0, -22.5], [-96.8, -24.0]]
const COURT1_W: number[][] = [[-30.9, 56.6], [-32.5, 32.2], [-25.2, 31.4], [-23.4, 30.5], [-22.0, 28.7], [-21.0, 25.0], [7.6, 23.2], [9.3, 27.5], [10.8, 28.4], [12.8, 29.1], [18.3, 29.3], [21.2, 61.1], [18.3, 61.4], [17.0, 55.8], [15.3, 50.3], [12.8, 45.5], [8.3, 41.0], [2.7, 38.3], [-5.1, 37.4], [-12.1, 38.6], [-18.0, 42.2], [-23.1, 47.4], [-26.1, 52.9], [-27.4, 57.4], [-27.6, 63.0], [-30.5, 63.1]]
const COURT2_W: number[][] = [[-49.1, -69.3], [-47.1, -37.6], [-38.7, -37.9], [-38.0, -27.1], [-31.3, -27.3], [-27.8, -25.8], [-24.6, -23.0], [4.3, -24.4], [6.3, -26.7], [8.1, -28.6], [10.6, -29.7], [15.5, -30.1], [14.9, -40.2], [22.6, -40.6], [20.8, -74.3], [12.8, -73.8], [13.3, -66.5], [3.9, -65.9], [4.5, -53.0], [2.7, -49.6], [-1.6, -48.3], [-24.0, -47.1], [-28.5, -48.7], [-30.5, -51.9], [-31.3, -64.1], [-39.3, -63.7], [-39.6, -69.7]]
const MID_W: number[][] = [[-73.8, -78.2], [25.5, -84.4], [35.2, 69.6], [-22.1, 73.2], [-22.5, 67.8], [-32.1, 68.4], [-34.7, 27.0], [-67.8, 29.0], [-63.8, 92.2], [-38.5, 90.6], [-38.1, 96.5], [55.0, 90.6], [54.6, 84.3], [80.1, 82.7], [78.6, 59.0], [57.0, 60.4], [47.8, -84.5], [68.7, -85.8], [67.2, -109.8], [-75.2, -100.9]]
const TOWER_W: number[][] = [[27.5, -62.3], [54.2, -64.0], [55.3, -45.5], [49.7, -45.1], [53.9, 21.5], [59.9, 21.1], [61.3, 42.3], [34.1, 44.0]]

const area2 = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
function centroid(r: XY[]): XY {
  let A = 0, cx = 0, cy = 0
  r.forEach((a, i) => { const b = r[(i + 1) % r.length], c = a[0] * b[1] - b[0] * a[1]; A += c; cx += (a[0] + b[0]) * c; cy += (a[1] + b[1]) * c })
  return [cx / (3 * A), cy / (3 * A)]
}
const OUT0 = OUTER_W.map(rot)
const C0 = centroid(OUT0)
const shift = (r: number[][]) => r.map(rot).map(([x, y]) => [x - C0[0], y - C0[1]] as XY)
const OUTER = shift(OUTER_W), COURT1 = shift(COURT1_W), COURT2 = shift(COURT2_W), MID = shift(MID_W), TOWER = shift(TOWER_W)

const PL = 10 // the palace platform above y = 0
const T1 = PL + 29, T2 = PL + 58, T3 = PL + 86

function build(D: boolean) {
  const stone = new Part(), trim = new Part(), roof = new Part(), win = new Part()

  /** Outward planes along a ring's edges. */
  const edges = (ring: XY[], fn: (F: PF, L: number, i: number) => void, minL = 4, inward = false) => {
    const s = (area2(ring) > 0 ? 1 : -1) * (inward ? -1 : 1)
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < minL) return
      const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
      fn({ o: [a[0], a[1], 0], u: [u[0], u[1], 0], n: [s * u[1], -s * u[0], 0] }, L, i)
    })
  }
  const rect = (F: PF, a0: number, a1: number, z0: number, z1: number, d = 0.05) => fanPlane(win, F, [[a0, z0], [a1, z0], [a1, z1], [a0, z1]], d)
  const arch = (F: PF, ac: number, w: number, z0: number, z1: number, seg: number, d = 0.05) => {
    const r = w / 2, zs = z1 - r
    const pts: P2[] = [[ac - r, z0]]
    for (let i = 0; i <= seg; i++) { const t = Math.PI - (Math.PI * i) / seg; pts.push([ac + r * Math.cos(t), zs + r * Math.sin(t)]) }
    pts.push([ac + r, z0])
    fanPlane(win, F, pts, d)
  }
  /** Cornice band along an edge and a parapet (balustrade) above it. */
  const cornice = (F: PF, L: number, z: number, d = 0.8, h = 1.2, ext = 0.2, above: XY[][] = []) => {
    const A = at(F, -d * ext, 0, d / 2 - 0.1), Bp = at(F, L + d * ext, 0, d / 2 - 0.1)
    if (!D) {
      // low: one band, the cornice and its solid parapet together
      obox(trim, [(A[0] + Bp[0]) / 2, (A[1] + Bp[1]) / 2], [F.u[0], F.u[1]], L / 2 + d * ext, d / 2, z - 1.0, z + h, true, true)
      return
    }
    // the band starts at the wall face, so its top doesn't lie on the roof deck
    const Af = at(F, -d * ext, 0, d / 2), Bf = at(F, L + d * ext, 0, d / 2)
    obox(trim, [(Af[0] + Bf[0]) / 2, (Af[1] + Bf[1]) / 2], [F.u[0], F.u[1]], L / 2 + d * ext, d / 2, z - 1.0, z, true, true)
    // the balustrade, left out where a higher block stands on this edge (it
    // was drawn inside the block's walls, 7 cm behind them)
    const free = (a: number) => { const q = at(F, a, 0, -0.3); return !above.some((r) => insidePoly([q[0], q[1]], r)) }
    const N = Math.max(1, Math.ceil(L / 0.25))
    let a0: number | null = null
    for (let k = 0; k <= N; k++) {
      const a = (L * k) / N, f = free(a)
      if (f && a0 === null) a0 = a
      if ((!f || k === N) && a0 !== null) {
        const a1 = f ? a : (L * (k - 1)) / N
        if (a1 - a0 > 0.5) { const P0 = at(F, a0, 0, -0.3), P1 = at(F, a1, 0, -0.3); railing(trim, [[P0[0], P0[1]], [P1[0], P1[1]]], z, h, 0.45, D, 2.6) }
        a0 = null
      }
    }
  }
  /**
   * Window bays along an edge: panels grouped over storeys, stone piers
   * between them. rows: [z0, z1, arched?].
   */
  const bays = (F: PF, L: number, step: number, w: number, rows: [number, number, boolean][]) => {
    const n = Math.max(1, Math.round(L / step))
    const s = L / n
    if (s < w + 1.2) return
    for (let k = 0; k < n; k++) {
      const ac = s * (k + 0.5)
      for (const [z0, z1, ar] of rows) {
        if (ar) arch(F, ac, w, z0, z1, D ? 6 : 3)
        else rect(F, ac - w / 2, ac + w / 2, z0, z1)
      }
      if (D) {
        // pilasters between the bays
        const q = at(F, s * k, 0, 0.2)
        if (k > 0) obox(trim, [q[0], q[1]], [F.u[0], F.u[1]], 0.35, 0.25, rows[0][0] - 0.5, rows[rows.length - 1][1] + 0.5, true)
      }
    }
  }

  // ---------------------------------------------------------------------
  // Lower tier: the whole footprint to T1, courtyards open
  prism(stone, OUTER, 0, T1, false)
  // courtyard walls face into the courts (prism() would face them into the
  // building, culled from the court) and run down to y = 0 like every other
  // wall; the courts' floor is the map's ground
  for (const C of [COURT1, COURT2]) {
    const s = area2(C) > 0 ? -1 : 1
    C.forEach((a, i) => {
      const b = C[(i + 1) % C.length]
      const n: V3 = [s * (b[1] - a[1]), -s * (b[0] - a[0]), 0]
      qf(stone, [a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], T1], [a[0], a[1], T1], n)
    })
  }
  // roof deck of the lower tier, with the courtyards left open
  deckWithHoles(roof, OUTER, [COURT1, COURT2], T1)
  edges(OUTER, (F, L) => {
    cornice(F, L, T1)
    if (F.n[0] > 0.9) {
      // the east front: the great two-storey loggia of arches along the boulevard
      bays(F, L, D ? 7.0 : 8.5, D ? 5.0 : 5.6, [[PL + 0.6, PL + 13.0, true], [PL + 15.0, PL + 20.6, false], [PL + 22.2, PL + 26.8, false]])
      if (D) {
        const n = Math.round(L / 7.0), st = L / n
        for (let k = 0; k <= n; k++) { const q = at(F, st * k, 0, 1.6); lathe(trim, q[0], q[1], [[0.55, 0], [0.55, PL + 13.6], [0, PL + 13.6]], 8) }
        // the loggia's entablature over the columns (they stood free of the wall)
        const m = at(F, L / 2, 0, 1.2)
        obox(trim, [m[0], m[1]], [F.u[0], F.u[1]], L / 2, 1.2, PL + 13.6, PL + 14.8, true, true)
      }
    } else bays(F, L, D ? 7.5 : 11.0, D ? 3.8 : 5.0, [[PL + 1.2, PL + 9.0, true], [PL + 11.0, PL + 18.0, false], [PL + 20.0, PL + 26.6, false]])
  })
  for (const C of [COURT1, COURT2]) edges([...C].reverse(), (F, L) => {
    bays(F, L, D ? 7.0 : 11.0, D ? 3.4 : 4.6, D ? [[PL + 2, PL + 9.0, false], [PL + 11.0, PL + 18.4, false], [PL + 20.4, PL + 26.6, false]] : [[PL + 11.0, PL + 18.0, false], [PL + 20.0, PL + 26.6, false]])
    cornice(F, L, T1, 0.6, 1.0, D ? 0 : 0.2) // detail: no overrun past the corners onto the deck
  }, 6, true)

  // ---------------------------------------------------------------------
  // Middle tier: the C round the courtyards, to T2
  prism(stone, MID, T1, T2, false)
  prism(roof, MID, T2, T2, true) // a cap: a 1 cm slab's sides stacked on the pavilions' walls
  const PAVS = [[[57.0, 60.4], [78.6, 59.0], [80.1, 82.7], [54.6, 84.3]], [[46.3, -108.5], [67.2, -109.8], [68.7, -85.8], [47.8, -84.5]]].map(shift)
  edges(MID, (F, L) => {
    cornice(F, L, T2, 0.8, 1.2, 0.2, [TOWER, ...PAVS])
    bays(F, L, D ? 7.5 : 11.0, D ? 3.6 : 4.8, [[T1 + 1.5, T1 + 8.4, true], [T1 + 10.2, T1 + 17.6, false], [T1 + 19.6, T1 + 26.4, false]])
  })

  // the middle tier's raised corner pavilions on the east front
  for (const ring of PAVS) {
    prism(stone, ring, T2, T2 + 3.4, true)
    edges(ring, (F, L) => cornice(F, L, T2 + 3.4, 0.8, 1.0))
  }

  // ---------------------------------------------------------------------
  // The central block along the east front, to T3, with its end pavilions
  prism(stone, TOWER, T2, T3, false)
  // where the block stands out past the middle tier (its south-east end and
  // the projection north of the portico) its walls run down to the lower
  // tier's roof; they stopped at T2 over a void
  const inMid = (a: XY, b: XY) => insidePoly(a, MID) && insidePoly(b, MID)
  prism(stone, TOWER, T1, T2, false, false, inMid)
  edges(TOWER, (F, L, i) => {
    if (inMid(TOWER[i], TOWER[(i + 1) % TOWER.length])) return
    bays(F, L, D ? 7.5 : 11.0, D ? 3.6 : 4.8, [[T1 + 1.5, T1 + 8.4, true], [T1 + 10.2, T1 + 17.6, false], [T1 + 19.6, T1 + 26.4, false]])
  })
  prism(roof, TOWER, T3, T3, true)
  const lerp = (a: XY, b: XY, f: number): XY => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
  const W0 = TOWER[0], E0 = TOWER[1], E1 = TOWER[6], W1 = TOWER[7] // SW, SE, NE, NW corners of the block
  const ENDS = [[0, 0.17], [0.83, 1]].map(([f0, f1]): XY[] => [lerp(W0, W1, f0), lerp(E0, E1, f0), lerp(E0, E1, f1), lerp(W0, W1, f1)])
  // the south pavilion runs to the block's step (vertex 2): its east side ran
  // along E0-E1, 0.1 m out past the block's face over nothing, and stopped
  // 0.4 m short of the step, with the parapet squeezed in between
  {
    const v: XY = [E1[0] - E0[0], E1[1] - E0[1]], w: XY = [TOWER[2][0] - E0[0], TOWER[2][1] - E0[1]]
    const fS = (v[0] * w[0] + v[1] * w[1]) / (v[0] * v[0] + v[1] * v[1])
    ENDS[0][2] = TOWER[2]
    ENDS[0][3] = lerp(W0, W1, fS)
  }
  edges(TOWER, (F, L) => {
    cornice(F, L, T3, 0.9, 1.3, 0.2, ENDS)
    bays(F, L, D ? 6.8 : 9.0, D ? 3.4 : 4.4, [[T2 + 1.5, T2 + 9.2, false], [T2 + 11.0, T2 + 18.6, false], [T2 + 20.6, T2 + 26.0, true]])
  })
  // the top storey's attic over the block's middle and the pavilions' raised tops
  {
    // end pavilions: the block's north and south ends rise 2.2 m higher
    for (const ring of ENDS) {
      prism(stone, ring, T3, T3 + 2.2, true)
      edges(ring, (F, L) => cornice(F, L, T3 + 2.2, 0.8, 1.2))
    }
    // a skylight roof over the middle (the halls' glazing), set back; its east
    // side at 0.74 across (0.8 ran 0.5 m out past the block's recessed middle)
    const mid: XY[] = [lerp(lerp(W0, W1, 0.25), lerp(E0, E1, 0.25), 0.2), lerp(lerp(W0, W1, 0.25), lerp(E0, E1, 0.25), 0.74), lerp(lerp(W0, W1, 0.75), lerp(E0, E1, 0.75), 0.74), lerp(lerp(W0, W1, 0.75), lerp(E0, E1, 0.75), 0.2)]
    prism(trim, mid, T3, T3 + 1.6, true)
  }

  // ---------------------------------------------------------------------
  // The east front: the portico with the balcony over the main entrance
  {
    // the front's line near the middle: OSM vertex (78.4, -4.9), turned
    const e = OUTER[OUTER_W.findIndex((p) => p[0] === 78.4)]
    const prev = OUTER[OUTER_W.findIndex((p) => p[0] === 72.8)]
    const L = Math.hypot(e[0] - prev[0], e[1] - prev[1])
    const u: XY = [(e[0] - prev[0]) / L, (e[1] - prev[1]) / L]
    const n: XY = [u[1], -u[0]] // out (east)
    const c: XY = [e[0] - u[0] * 2.0, e[1] - u[1] * 2.0] // just south of the bend, the front's middle
    const hw = 20, dp = 7
    const P = (a: number, d: number): XY => [c[0] + u[0] * a + n[0] * d, c[1] + u[1] * a + n[1] * d]
    // entablature and balcony slab on columns
    const top = PL + 15.5
    const ring: XY[] = [P(-hw, 0), P(hw, 0), P(hw, dp), P(-hw, dp)]
    prism(trim, ring, top - 1.6, top, true, true)
    railing(trim, [P(-hw + 0.3, dp - 0.3), P(hw - 0.3, dp - 0.3)], top, 1.1, 0.45, D, 0.9)
    const ncol = D ? 14 : 8
    for (let k = 0; k < ncol; k++) {
      const a = -hw + 1.2 + ((2 * hw - 2.4) * k) / (ncol - 1)
      const q = P(a, dp - 1.0)
      if (D) lathe(trim, q[0], q[1], [[0.75, 0], [0.75, PL + 0.8], [0.6, PL + 0.8], [0.55, top - 1.6], [0.8, top - 1.6]], 10)
      else obox(trim, q, u, 0.6, 0.6, 0, top - 1.6, false)
    }
    // the doors behind the portico
    const F: PF = { o: [c[0], c[1], 0], u: [u[0], u[1], 0], n: [n[0], n[1], 0] }
    for (let k = -2; k <= 2; k++) arch(F, k * 7.0, 3.6, PL + 0.5, PL + 11.5, D ? 6 : 3, 0.1)
  }

  return [stone, trim, roof, win]
}

/** A flat deck over a polygon with holes, by splitting along horizontal strips. */
function deckWithHoles(p: Part, outer: XY[], holes: XY[][], z: number) {
  // scanline trapezoids: between consecutive distinct vertex y's, the
  // crossings of all rings sort into inside spans
  const rings = [outer, ...holes]
  const ys = [...new Set(rings.flat().map((q) => q[1]))].sort((a, b) => a - b)
  const xsAt = (y: number) => {
    const xs: number[] = []
    for (const r of rings) for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length]
      if ((a[1] <= y && b[1] > y) || (b[1] <= y && a[1] > y)) xs.push(a[0] + ((y - a[1]) * (b[0] - a[0])) / (b[1] - a[1]))
    }
    return xs.sort((a, b) => a - b)
  }
  for (let i = 0; i < ys.length - 1; i++) {
    const y0 = ys[i], y1 = ys[i + 1]
    if (y1 - y0 < 1e-6) continue
    const ym = (y0 + y1) / 2
    // edges crossing the strip, paired by their order at mid-height
    const segs: { xm: number; x0: number; x1: number }[] = []
    for (const r of rings) for (let k = 0; k < r.length; k++) {
      const a = r[k], b = r[(k + 1) % r.length]
      if ((a[1] <= ym && b[1] > ym) || (b[1] <= ym && a[1] > ym)) {
        const X = (y: number) => a[0] + ((y - a[1]) * (b[0] - a[0])) / (b[1] - a[1])
        segs.push({ xm: X(ym), x0: X(y0), x1: X(y1) })
      }
    }
    segs.sort((s, t) => s.xm - t.xm)
    for (let k = 0; k + 1 < segs.length; k += 2) {
      const L = segs[k], R = segs[k + 1]
      const A: V3 = [L.x0, y0, z], Bq: V3 = [R.x0, y0, z], C: V3 = [R.x1, y1, z], Dq: V3 = [L.x1, y1, z]
      if (Bq[0] - A[0] > 1e-4) p.tri(A, Bq, C)
      if (C[0] - Dq[0] > 1e-4) p.tri(A, C, Dq)
    }
  }
  void xsAt
}

const lit = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : 0.85)
const STONE = { ...finish('parliament-stone', 0xf0eadf), floodlight: lit }
const TRIM = { ...finish('parliament-trim', 0xf7f1e6), floodlight: lit }

async function main() {
  const lng = LON0 + (C0[0] * Math.cos(B) + C0[1] * Math.sin(B)) / KX
  const lat = LAT0 + (-C0[0] * Math.sin(B) + C0[1] * Math.cos(B)) / KY
  console.log(`anchor lng ${lng.toFixed(6)} lat ${lat.toFixed(6)}`)
  for (const D of [false, true]) {
    const [stone, trim, roof, win] = build(D)
    await writeModel(D ? 'bucharest-palace-of-the-parliament.detail.glb' : 'bucharest-palace-of-the-parliament.glb', 'Palace of the Parliament', [
      { part: stone, material: STONE },
      { part: trim, material: TRIM },
      { part: roof, material: PALETTE.roof },
      { part: win, material: PALETTE.window },
    ], D ? 40000 : 6500, D ? 1_500_000 : 250_000, { generator: 'generators/bucharest-palace-of-the-parliament.ts' })
  }
}

if (import.meta.main) await main()
