/**
 * Calgary Tower (Husky Tower), Calgary: procedural, CC0-1.0.
 * bun generators/calgary-tower.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/calgary-tower.glb: the low model;
 * - models/calgary-tower.detail.glb, drawn from zoom 16: the same forms with
 *   rounder sections, the dish's radial ribs, the drum's ribbed cladding,
 *   the dome's portholes, the deck railing and more rim lamps.
 *
 * Map frame: x east, y north, z up, metres; bearing 0 (round tower). The
 * origin is the centre of the OSM outline way/25719793 (the round base
 * the shaft rises from, 37 m across), y = 0 the lowest map ground under it
 * (Mapterhorn z15: the site is flat to 0.8 m).
 *
 * 1968, W.G. Milne / A. Dale and Associates; a slip-formed concrete shaft
 * under a "bucket" pod clad in red steel panels; the gas cauldron on the
 * roof was added for the 1988 Winter Olympics.
 *
 * Published (Wikipedia "Calgary Tower"; calgarytower.com/architecture):
 * - 190.8 m to the antenna tip; roof 171 m; top floor 157.6 m;
 * - revolving restaurant (Sky 360) and the observation deck above it; the
 *   glass-floor extension on the north side of the deck (2005);
 * - the cauldron, lit for the 1988 Olympics and on special days.
 *
 * Estimated from photos (scaled from the published 190.8 m tip and 157.6 m
 * top floor; the two give one consistent scale on the straightened 2012
 * photo, which also puts the cauldron's top at the published 171 m roof):
 * - shaft 8.3 m across under the pod (145 m), 12.6 m at 53 m (the 2007
 *   east view), so a straight taper to 15.1 m at the ground;
 * - pod: ribbed pale grey dish from the shaft (144.6 m) to the drum's foot
 *   (r 9.95, 150 m); red drum flaring to r 10.7 at 154.8 m; dark window
 *   band (restaurant) 154.8-156.9 m; red band to r 11.4 at 158.9 m; upper
 *   window band (deck) to 160.1 m; bronze rim to r 13.1, 159.2-161 m;
 *   white dome to 164.1 m; brown drum r 4.3-4.6 to 167.1 m; mast r 0.7 to
 *   168.8 m; silver cauldron dish r 1.9 to 170.2 m; antenna to 190.8 m.
 * - Scale: the radii above are from a first calibration that put the
 *   157.6 m top floor at the bottom of the restaurant band; read as the
 *   deck floor (the bottom of the upper window band, where the published
 *   figure belongs), the same photo gives radii 4% larger. All radii above
 *   the base are drawn x1.04: shaft 15.7 m across at the foot and 8.6 m
 *   under the pod, rim 27.3 m across. Checked on the 2007 east photo: there
 *   the shaft is 0.48 of the rim's width at about 53 m, as drawn.
 * - colours, material by material from the daylight photos: brick-red
 *   panels, dark window bands (darker than the palette window, so the
 *   pod reads banded red, dark, red, dark), pale warm concrete, the dish
 *   under the pod in the concrete's pale grey (it reads grey in every
 *   photo), white dome, bronze-brown rim and
 *   roof drum.
 * - base: OSM gives three parts of three levels inside the outline, the
 *   middle one with a cone roof; drawn as a 12 m drum on the outline with a
 *   shallow cone up to the shaft and glazed street and upper bands. No
 *   licensed photo shows the base clearly (it is hemmed in by the Tower
 *   Centre podium), so its walls are kept plain.
 *
 * Night: the pod's window bands glow (window), the dish and the top of the
 * shaft are washed by the pod's LEDs (_FLOODLIGHT), and the rim carries its ring of lamps
 * (lamp beads, as in the 2016 dusk photo). The cauldron flame is lit only
 * on special days and is not modelled.
 *
 * Photos (Wikimedia Commons, EVIDENCE):
 * - Calgary Tower (8033515499) straightened 2012.jpg, Tony Hisgett, CC BY 2.0
 *   https://commons.wikimedia.org/wiki/File:Calgary_Tower_(8033515499)_straightened_2012.jpg
 * - Calgary Tower with flame 1-cropped.jpg, User:Thivierr / Qyd, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Calgary_Tower_with_flame_1-cropped.jpg
 * - Calgary Tower Alberta (CA) September 2019 (50090620618).jpg, Ron Cogswell, CC BY 2.0
 *   https://commons.wikimedia.org/wiki/File:Calgary_Tower_Alberta_(CA)_September_2019_(50090620618).jpg
 * - Calgary Tower (31942837987).jpg, eileenmak, CC BY 2.0 (dusk, rim lamps)
 *   https://commons.wikimedia.org/wiki/File:Calgary_Tower_(31942837987).jpg
 * - Olympic Plaza and the Calgary tower.jpg, Alberta Authentic, CC0
 *   https://commons.wikimedia.org/wiki/File:Olympic_Plaza_and_the_Calgary_tower.jpg
 * OSM: way/25719793 (outline, height 191), parts way/1502697873,
 * way/1502697874 (cone), way/1502697875; the Tower Centre podium
 * way/259692476 around it is a separate building and is not replaced.
 * No lidar in Canada.
 *
 * Joins (fix pass): the base's parapet lip now runs in to the shaft's own
 * surface, the dome closes in to the roof drum's foot (the drum stands on
 * it), and the detail model's antenna collars are rings on the antenna,
 * not discs centred on its axis, so nothing floats.
 *
 * Doubts: shaft diameters and pod radii are photo-scaled (±5%); the base
 * drum's look is invented from OSM levels; the glass-floor box's size is
 * estimated from one view from below.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { panel, walls, type XY } from './chi-aon-center'

const ID = 'calgary-tower'

// The OSM outline (way/25719793), metres from the anchor, counter-clockwise.
const OUTLINE: XY[] = ([
  [4.0, 18.4], [1.5, 19.1], [-1.5, 19.5], [-4.6, 19.4], [-7.4, 18.9], [-10.3, 17.9], [-13.4, 16.0], [-16.0, 13.5], [-17.9, 11.2],
  [-19.6, 8.2], [-20.5, 4.6], [-20.9, 1.4], [-20.7, -1.2], [-20.0, -4.4], [-18.9, -6.7], [-21.6, -7.9], [-19.2, -11.7], [-16.3, -14.8],
  [-12.1, -17.4], [-9.5, -17.4], [-5.6, -18.5], [-3.1, -18.9], [-0.5, -18.8], [1.9, -18.4], [4.9, -17.5], [7.4, -16.1], [10.2, -14.4],
  [11.9, -13.0], [13.7, -10.9], [15.5, -8.0], [16.8, -4.9], [15.4, -3.2], [16.1, 1.2], [15.8, 4.3], [14.6, 8.0], [13.1, 11.0],
  [10.9, 13.9], [8.9, 15.7], [6.7, 17.1],
] as XY[]).map(([x, y]) => [x + 2.4, y - 0.3] as XY)

type Prof = [number, number][] // (radius, z)

/**
 * A surface of revolution: smooth around, sharp at every profile point, so
 * each band between two profile points is lit as one cone.
 */
function revolve(p: Part, prof: Prof, seg: number, a0 = 0, cx = 0, cy = 0) {
  for (let i = 0; i < prof.length - 1; i++) {
    const [r0, z0] = prof[i], [r1, z1] = prof[i + 1]
    const l = Math.hypot(r1 - r0, z1 - z0) || 1
    const nr = (z1 - z0) / l, nz = -(r1 - r0) / l
    for (let k = 0; k < seg; k++) {
      const a = a0 + (k / seg) * 2 * Math.PI, b = a0 + ((k + 1) / seg) * 2 * Math.PI
      const P = (r: number, z: number, t: number): V3 => [cx + r * Math.cos(t), cy + r * Math.sin(t), z]
      const N = (t: number): V3 => [nr * Math.cos(t), nr * Math.sin(t), nz]
      const A = P(r0, z0, a), B = P(r0, z0, b), C = P(r1, z1, b), D = P(r1, z1, a)
      if (r0 > 1e-6) p.tri(A, B, C, undefined, undefined, undefined, [N(a), N(b), N(b)])
      if (r1 > 1e-6) p.tri(A, C, D, undefined, undefined, undefined, [N(a), N(b), N(a)])
    }
  }
}

/** A box from a centre, local axes u (radial) and v (tangential), flat shaded. */
function obox(p: Part, c: V3, u: [number, number], hu: number, hv: number, z0: number, z1: number) {
  const v: [number, number] = [-u[1], u[0]]
  const Q = (su: number, sv: number, z: number): V3 => [c[0] + u[0] * su + v[0] * sv, c[1] + u[1] * su + v[1] * sv, z]
  const ring = [Q(-hu, -hv, 0), Q(hu, -hv, 0), Q(hu, hv, 0), Q(-hu, hv, 0)]
  for (let i = 0; i < 4; i++) {
    const a = ring[i], b = ring[(i + 1) % 4]
    p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  }
  p.quad([ring[0][0], ring[0][1], z1], [ring[1][0], ring[1][1], z1], [ring[2][0], ring[2][1], z1], [ring[3][0], ring[3][1], z1])
  p.quad([ring[3][0], ring[3][1], z0], [ring[2][0], ring[2][1], z0], [ring[1][0], ring[1][1], z0], [ring[0][0], ring[0][1], z0])
}

/** A small bead (octahedron-ish, n-gon bicone) at c. */
function bead(p: Part, c: V3, r: number, n = 4) {
  const top: V3 = [c[0], c[1], c[2] + r], bot: V3 = [c[0], c[1], c[2] - r]
  for (let k = 0; k < n; k++) {
    const a = (k / n) * 2 * Math.PI, b = ((k + 1) / n) * 2 * Math.PI
    const A: V3 = [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), c[2]], B: V3 = [c[0] + r * Math.cos(b), c[1] + r * Math.sin(b), c[2]]
    p.tri(A, B, top)
    p.tri(B, A, bot)
  }
}

type Lod = { seg: number; shaftSeg: number; detail: boolean }
const LOW: Lod = { seg: 24, shaftSeg: 20, detail: false }
const DETAIL: Lod = { seg: 64, shaftSeg: 48, detail: true }

// Heights (see header).
const SHAFT_TOP = 145.2
const POD_SCALE = 1.04
const shaftR = (z: number) => 7.55 + (4.15 - 7.55) * (z / SHAFT_TOP)

function build(L: Lod) {
  const concrete = new Part(), red = new Part(), white = new Part(), bronze = new Part(), win = new Part(), lamp = new Part()
  const S = L.seg

  // --- Base drum on the OSM outline: three storeys, cone roof to the shaft.
  const BASE = 12.2
  walls(concrete, OUTLINE, 0, BASE)
  // Glazing as one panel per outline facet, with the wall showing between
  // them as piers: a street storey and a two-storey upper band.
  for (let i = 0; i < OUTLINE.length; i++) {
    const a = OUTLINE[i], b = OUTLINE[(i + 1) % OUTLINE.length]
    const L0 = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L0 < 2.2) continue
    // Street storey: continuous shop-front glazing; upper band: panels on
    // alternate facets, so the concrete reads between them as piers.
    panel(win, a, b, 0, L0, 0.6, 4.0, 0.05)
    if (i % 2 === 0) panel(win, a, b, 0.3, L0 - 0.3, 6.0, 10.2, 0.05)
  }
  // Flat roof ring from the outline in to a circle, then the cone.
  const RC = 15.5
  const inner: XY[] = OUTLINE.map(([x, y]) => { const a = Math.atan2(y, x); return [RC * Math.cos(a), RC * Math.sin(a)] as XY })
  for (let i = 0; i < OUTLINE.length; i++) {
    const j = (i + 1) % OUTLINE.length
    white.quad([OUTLINE[i][0], OUTLINE[i][1], BASE], [OUTLINE[j][0], OUTLINE[j][1], BASE], [inner[j][0], inner[j][1], BASE], [inner[i][0], inner[i][1], BASE])
  }
  // Parapet lip
  revolve(white, [[RC, BASE], [RC, BASE + 0.5], [RC - 0.5, BASE + 0.5], [shaftR(15.5), 15.5]], S) // meets the shaft

  // --- Shaft: straight taper.
  const shaftProf: Prof = []
  for (let z = 12; z <= SHAFT_TOP + 1e-6; z += (SHAFT_TOP - 12) / (L.detail ? 12 : 4)) {
    shaftProf.push([shaftR(z), z])
    if (z === 12) shaftProf.push([shaftR(15.5), 15.5]) // a ring where the base's lip meets it
  }
  revolve(concrete, shaftProf, L.shaftSeg)
  if (L.detail) {
    // Slip-form lift joints: faint rings every ~12 m, as shallow bands.
    for (let z = 24; z < SHAFT_TOP - 6; z += 12) revolve(concrete, [[shaftR(z) + 0.0, z], [shaftR(z) + 0.08, z + 0.1], [shaftR(z + 0.5) + 0.08, z + 0.5], [shaftR(z + 0.6), z + 0.6]], L.shaftSeg)
    // Small service openings, as on the 2019 photo.
    for (const [z, a] of [[78, 0.3], [78, 2.4], [96, 4.1], [112, 1.2], [112, 3.6]] as [number, number][]) {
      const r = shaftR(z) + 0.05, w = 0.7
      const u: [number, number] = [Math.cos(a), Math.sin(a)]
      obox(win, [u[0] * r, u[1] * r, 0], u, 0.06, w, z, z + 1.4)
    }
  }

  // --- Pod underside: a collar round the shaft, then the ribbed pale grey dish.
  const dish: Prof = [[4.15, 144.4], [5.0, 144.4], [5.2, 144.7], [6.6, 145.0], [7.8, 145.6], [8.8, 146.5], [9.5, 147.8], [9.85, 149.0], [9.95, 150.0]]
  revolve(concrete, dish, S)
  if (L.detail) {
    // Radial ribs under the dish.
    const N = 48
    for (let k = 0; k < N; k++) {
      const a = (k / N) * 2 * Math.PI, u: [number, number] = [Math.cos(a), Math.sin(a)], v: [number, number] = [-u[1], u[0]]
      const w = 0.09, d = 0.28
      for (let i = 2; i < dish.length - 1; i++) {
        const [r0, z0] = dish[i], [r1, z1] = dish[i + 1]
        const P = (r: number, z: number, s: number, o: number): V3 => [u[0] * r + v[0] * s, u[1] * r + v[1] * s, z - o]
        // a thin fin hanging under the dish surface
        concrete.quad(P(r0, z0, -w, 0), P(r1, z1, -w, 0), P(r1, z1, -w, d), P(r0, z0, -w, d))
        concrete.quad(P(r1, z1, w, 0), P(r0, z0, w, 0), P(r0, z0, w, d), P(r1, z1, w, d))
        concrete.quad(P(r0, z0, -w, d), P(r1, z1, -w, d), P(r1, z1, w, d), P(r0, z0, w, d))
      }
    }
  } else {
    // Bold rib ring at the dish's lip, as the photos read from afar.
    revolve(concrete, [[9.95, 150.0], [10.1, 149.7], [10.1, 150.0]], S)
  }

  // --- The red drum and its two window bands.
  revolve(red, [[9.95, 150.0], [10.7, 154.8]], S)
  revolve(win, [[10.7, 154.8], [10.95, 156.9]], S)
  revolve(red, [[10.95, 156.9], [11.35, 158.6]], S)
  revolve(win, [[11.35, 158.6], [11.6, 160.3]], S)
  if (L.detail) {
    // Ribbed cladding: shallow vertical ribs on both red bands.
    const N = 96
    for (let k = 0; k < N; k++) {
      const a = (k / N) * 2 * Math.PI
      for (const [r0, z0, r1, z1] of [[9.95, 150.1, 10.7, 154.7], [10.95, 157.0, 11.35, 158.5]]) {
        const u0: [number, number] = [Math.cos(a), Math.sin(a)], v: [number, number] = [-u0[1], u0[0]]
        const w = 0.1, d = 0.12
        const P = (r: number, z: number, s: number, o: number): V3 => [u0[0] * (r + o) + v[0] * s, u0[1] * (r + o) + v[1] * s, z]
        red.quad(P(r0, z0, -w, 0), P(r0, z0, -w, d), P(r1, z1, -w, d), P(r1, z1, -w, 0))
        red.quad(P(r0, z0, w, d), P(r0, z0, w, 0), P(r1, z1, w, 0), P(r1, z1, w, d))
        red.quad(P(r0, z0, -w, d), P(r0, z0, w, d), P(r1, z1, w, d), P(r1, z1, -w, d))
      }
      // Window mullions in the two bands, every eighth rib.
      if (k % 8 === 0) {
        for (const [r0, z0, r1, z1] of [[10.7, 154.8, 10.95, 156.9], [11.35, 158.6, 11.6, 160.3]]) {
          const u0: [number, number] = [Math.cos(a), Math.sin(a)], v: [number, number] = [-u0[1], u0[0]]
          const w = 0.09, d = 0.1
          const P = (r: number, z: number, s: number, o: number): V3 => [u0[0] * (r + o) + v[0] * s, u0[1] * (r + o) + v[1] * s, z]
          red.quad(P(r0, z0, -w, d), P(r0, z0, w, d), P(r1, z1, w, d), P(r1, z1, -w, d))
          red.quad(P(r0, z0, -w, 0), P(r0, z0, -w, d), P(r1, z1, -w, d), P(r1, z1, -w, 0))
          red.quad(P(r0, z0, w, d), P(r0, z0, w, 0), P(r1, z1, w, 0), P(r1, z1, w, d))
        }
      }
    }
  }
  // Glass-floor extension on the north side of the deck.
  obox(win, [0, 11.9, 0], [0, 1], 1.2, 2.6, 157.4, 160.3)
  obox(bronze, [0, 11.9, 0], [0, 1], 1.25, 2.65, 157.1, 157.4)

  // --- Bronze rim (deck soffit and fascia).
  revolve(bronze, [[11.6, 160.3], [12.6, 160.3], [13.1, 160.55], [13.15, 160.95], [13.0, 161.2], [12.4, 161.2]], S)
  // Outdoor deck ring, then the white dome.
  revolve(white, [[12.4, 161.2], [12.1, 161.3], [11.6, 161.8], [10.4, 162.7], [8.6, 163.7], [6.6, 164.35], [4.6, 164.6], [4.3, 164.6]], S)
  // Railing round the deck edge.
  if (L.detail) {
    revolve(bronze, [[12.75, 161.2], [12.75, 162.3], [12.68, 162.3], [12.68, 161.2]], S)
    const N = 72
    for (let k = 0; k < N; k++) {
      const a = (k / N) * 2 * Math.PI, u: [number, number] = [Math.cos(a), Math.sin(a)]
      obox(bronze, [u[0] * 12.72, u[1] * 12.72, 0], u, 0.05, 0.05, 161.2, 162.3)
    }
    // Portholes on the dome (dark skylights).
    const M = 16
    for (let k = 0; k < M; k++) {
      const a = ((k + 0.5) / M) * 2 * Math.PI, u: [number, number] = [Math.cos(a), Math.sin(a)], v: [number, number] = [-u[1], u[0]]
      // On the dome band between r 8.6 (163.5) and r 6.6 (164.0).
      const rC = 7.6, zC = 164.02 + 0.05, tilt = 0.65 / 2.0
      const n = 10, R = 0.75
      const pts: V3[] = []
      for (let i = 0; i < n; i++) {
        const t = (i / n) * 2 * Math.PI
        const dr = R * Math.cos(t) * 0.9, ds = R * Math.sin(t)
        pts.push([u[0] * (rC + dr) + v[0] * ds, u[1] * (rC + dr) + v[1] * ds, zC - dr * tilt])
      }
      for (let i = 1; i < n - 1; i++) win.tri(pts[0], pts[i + 1], pts[i])
    }
  } else {
    revolve(bronze, [[12.72, 161.2], [12.72, 162.1], [12.6, 162.1]], S)
  }

  // --- Roof drum (brown), mast, cauldron, antenna.
  const sR = Math.max(16, S / 2)
  revolve(bronze, [[4.3, 164.6], [4.6, 166.9], [4.5, 167.1], [0.75, 167.1]], sR)
  revolve(white, [[0.75, 167.1], [0.7, 168.8], [1.9, 169.2], [1.95, 169.6], [1.3, 170.2], [0.45, 170.3]], sR)
  if (L.detail) {
    // Small windows in the roof drum
    for (let k = 0; k < 8; k++) {
      const a = ((k + 0.25) / 8) * 2 * Math.PI, u: [number, number] = [Math.cos(a), Math.sin(a)]
      obox(win, [u[0] * 4.5, u[1] * 4.5, 0], u, 0.06, 0.55, 165.5, 166.3)
    }
  }
  const aSeg = L.detail ? 10 : 6
  const ant: Prof = [[0.45, 170.3], [0.32, 176], [0.22, 184], [0.14, 190.2], [0.0, 190.8]]
  revolve(white, ant, aSeg)
  if (L.detail) {
    // Collars round the antenna, their inner edge on its surface.
    const rA = (z: number) => { for (let i = 0; i < ant.length - 1; i++) if (z <= ant[i + 1][1]) return ant[i][0] + (ant[i + 1][0] - ant[i][0]) * (z - ant[i][1]) / (ant[i + 1][1] - ant[i][1]); return 0 }
    for (const z of [174, 179, 185]) revolve(white, [[rA(z) - 0.02, z], [0.55, z + 0.15], [0.55, z + 0.35], [rA(z + 0.5) - 0.02, z + 0.5]], aSeg)
  }

  // --- Rim lamps: a ring of beads round the fascia (dusk photos).
  const NL = L.detail ? 72 : 24
  for (let k = 0; k < NL; k++) {
    const a = ((k + 0.5) / NL) * 2 * Math.PI
    bead(lamp, [13.3 * Math.cos(a), 13.3 * Math.sin(a), 160.75], L.detail ? 0.22 : 0.3, L.detail ? 6 : 4)
  }

  // Floodlight: the pod's LEDs wash the dish and the top of the shaft; the
  // lower shaft stays dark (dusk and night photos).
  const shaftLit = (p: V3, n: V3) => (p[2] > 144 && p[2] < 150.2 && n[2] < 0 ? 0.8 : n[2] > 0.7 ? 0 : p[2] < 100 ? 0.05 : Math.min(0.75, 0.05 + 0.7 * (p[2] - 100) / 45))
  const dishLit = (_p: V3, _n: V3) => 0.15
  // Everything above the base drum is drawn 4% wider than the radii in
  // the header (see "Scale" there): scale x and y above 12.5 m. Part holds
  // glTF coordinates (x, up, -y).
  for (const part of [concrete, red, white, bronze, win, lamp]) {
    for (let i = 0; i < part.pos.length; i += 3) if (part.pos[i + 1] > 12.5) { part.pos[i] *= POD_SCALE; part.pos[i + 2] *= POD_SCALE }
  }
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: concrete, material: { ...finish('calgary-tower-concrete', 0xcfc8ba), floodlight: shaftLit } },
    { part: red, material: finish('calgary-tower-red', 0xb3363a) },
    { part: white, material: { ...PALETTE.trim, color: 0xf1ede6, floodlight: dishLit } },
    { part: bronze, material: finish('calgary-tower-bronze', 0x7d5d4a) },
    { part: win, material: { ...PALETTE.window, color: 0x4d5a66 } },
    { part: lamp, material: { name: 'lamp', color: 0x8a8580, roughness: 0.6 } },
  ]
  return parts
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const used = parts.filter(x => x.part.triangles > 0)
  const triangles = used.reduce((t, { part }) => t + part.triangles, 0)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Calgary Tower', used, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 190.8,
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
