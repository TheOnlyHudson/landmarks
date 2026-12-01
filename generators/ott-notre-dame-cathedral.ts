/**
 * Notre-Dame Cathedral Basilica / Basilique-cathédrale Notre-Dame d'Ottawa,
 * 385 Sussex Drive, Ottawa (begun 1841; the twin steeples 1858) — original
 * procedural geometry, CC0-1.0.
 * bun generators/ott-notre-dame-cathedral.ts
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground at
 * the anchor. Bearing 329: the nave (OSM way/68588635) runs at 59°, so +x
 * runs east-north-east from the west front (facing Sussex Drive and the
 * National Gallery, compass 239°) to the apse. Anchor -75.6963659,
 * 45.4297959: the area centroid of way/68588635.
 *
 * Identity (from the photos below):
 *  1. The twin steeples: square grey stone towers to the cornice, then
 *     silver tin stages: a clock stage with a round dial on each face and
 *     corner pinnacles, an octagonal belfry of tall pointed openings under
 *     gablets, a narrower lantern, and a slender needle spire with a gilt
 *     cross (Avramescu Marius 01, Daryl Mitchell, R Wolsak).
 *  2. The west front between them: a stone gable to the towers' height with
 *     the gilded Madonna on its peak, a great pointed window with tracery,
 *     a round-headed main door under an entablature; a round-headed door and
 *     two lancets in each tower (Avramescu Marius 01).
 *  3. The long grey stone nave with lean-to aisles, buttresses with tin
 *     pinnacles, tall pointed aisle windows, a clerestory of small round
 *     windows, blue-grey tin roofs, side porches and an apse with an
 *     ambulatory (Tullia, Skimel, ΙΣΧΣΝΙΚΑ-888, Robert Linsdell).
 *
 * Plan: OSM way/68588635 and its parts (towers 372219736/738, nave
 * 1043826950/372219732, aisles 1043826948/949, apse and ambulatory
 * 1043826932-943, porches 372219735/737, front steps 1043826952-955),
 * squared and mirrored about the nave's axis.
 *
 * Heights. No lidar in Canada; OSM's are tagged "rough guesses using
 * photos". Photo-scaled from Avramescu Marius 01 (a square-on view of the
 * front with vertical lines parallel, so heights in the façade plane scale
 * linearly) with the front's width, 22.5 m between the towers' outer faces
 * (OSM), as the ruler, and measured up from the door sills at 5.4 m (the
 * street in front is ~4.2 m above the lowest ground at the apse, from
 * tools/terrain.ts, plus ~1.2 m of steps): tower cornice 30, clock stage 34.6,
 * belfry 39.2, lantern 44.8, spire 51.5, cross 53.6 (OSM 54.5 to the top);
 * front gable 31, nave eaves 26 and ridge 30, aisle eaves 15.5 rising to 19.5
 * at the nave wall (OSM 19); great window 13.7-23.6; main door 4.9 m high
 * and 2.9 m wide. Estimated: side porches (eaves 12, ridge 16; OSM 15), the
 * ambulatory (as the aisles), 7 aisle bays (counted on Tullia's photo).
 *
 * Colour, from daylight photos pulled to the palette: grey limestone
 * #c4bdb6; the steeples and stone surrounds a pale silver tin #dcdedf; the
 * roofs blue-grey tin #8d9fb3 (Robert Linsdell's view from above shows them
 * strongly blue-grey); the gilt Madonna and crosses #c9a24a; bronze doors.
 * Night (Louie Luo): the front and towers floodlit warm, the belfry and
 * lantern openings lit from within (window), the Madonna lit.
 *
 * Ground: Mapterhorn falls about 4 m from the front on Sussex Drive to the
 * apse; elevation 0, so the front stands on its steps and the uphill (west)
 * walls sink into the ground. The south side's last bays are hidden by a
 * one-storey annex (OSM way/1043826930, not part of this model), so they
 * have no buttresses or windows.
 *
 * One level of detail only: the finer build (tracery, dials, pinnacles,
 * string courses) fits the low budget.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Notre-Dame Cathedral Basilica - Ottawa 01.jpg, Avramescu Marius, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Notre-Dame_Cathedral_Basilica_-_Ottawa_01.jpg
 *  - Notre Dame Cathedral Basilica in Ottawa.jpg, Daryl Mitchell, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:Notre_Dame_Cathedral_Basilica_in_Ottawa.jpg
 *  - Notre Dame Cathedral, Ottawa.JPG, Tullia, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Notre_Dame_Cathedral,_Ottawa.JPG
 *  - Notre Dame Cathedral, Sussex Dr, Ottawa (491715) (9447472019).jpg,
 *    Robert Linsdell, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Notre_Dame_Cathedral,_Sussex_Dr,_Ottawa_(491715)_(9447472019).jpg
 *  - Notre-Dame Ottawa, rear view.jpg, ΙΣΧΣΝΙΚΑ-888, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Notre-Dame_Ottawa,_rear_view.jpg
 *  - Notre-Dame Ottawa side view.JPG, Skimel, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Notre-Dame_Ottawa_side_view.JPG
 *  - Notre-Dame Catherdral Basilica Ottawa by Louie Luo.jpg, Louie Luo, CC BY-SA 4.0 (night)
 *    https://commons.wikimedia.org/wiki/File:Notre-Dame_Catherdral_Basilica_Ottawa_by_Louie_Luo.jpg
 *  - Notre-Dame Ottawa Canada.jpg, R Wolsak, CC BY-SA 2.0 (the steeples)
 *    https://commons.wikimedia.org/wiki/File:Notre-Dame_Ottawa_Canada.jpg
 * OSM way/68588635 and parts (ODbL). Facts: Wikipedia "Notre-Dame Cathedral
 * Basilica (Ottawa)", Canadian Register of Historic Places 12135. No
 * look-only sources. No commercial imagery.
 *
 * Doubts: all heights are photo-scaled (no published figures found); the
 * north side and the apse are seen only obliquely; the clerestory and apse
 * windows are simplified to round lights; the steeples' crockets, statues
 * and the lucarnes of the needles are left out or drawn as bands.
 *
 * Flicker pass: window and door surrounds are frames round their lights,
 * all 0.06 m off the wall (they were filled panels 3 cm off the stone with
 * the glass 3 cm over them); the tracery (mullions, transoms, the Y forks)
 * is solid bars standing 0.15 m clear of the glass; the clock dials are a
 * pale face inside a ring of glass, side by side, not a face over a disc of
 * glass; the towers' string courses run 0.2 m into the front and the aisle
 * so their ends no longer lie in the walls' planes. (The kit's lancet and
 * round-head outlines are copied here, since ott-west-block keeps them
 * private.)
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cbox, rect, qf, tf, ngon, ngonPrism, spire, segFace, fp, N3, fpanel, fbar, type Face, type XY } from './ott-west-block'
import { gable } from './dc-white-house'

const BEARING = 329
const LNG = -75.6963659, LAT = 45.4297959

// Heights (see header): the floor / door sills, the street in front.
const FLOOR = 5.4
const STREET = 4.2
const AISLE_EAVE = 15.5, AISLE_TOP = 19.5
const NAVE_EAVE = 26, RIDGE = 30
const TOWER = 30
const CLOCK = 34.6, BELFRY = 39.2, LANTERN = 44.8, SPIRE = 51.5, CROSS = 53.6

// Plan (OSM way/68588635 and parts, squared and mirrored about y = 0).
const XF = -22.85 // the west front of the towers
const XT = -16.9 // the towers' east face
const XA = 18.9 // the aisles' east end
const XC = 28.8 // the apse's centre
const YN = 5.65 // nave half-width
const YA = 11.27 // aisle outer wall
const YT0 = 5.22 // tower inner face

type K = { D: boolean; stone: Part; tin: Part; roof: Part; win: Part; trim: Part; gold: Part; door: Part }

/** A face of an axis-aligned rectangle (outward normal). */
function rf(x0: number, x1: number, y0: number, y1: number, side: 'n' | 's' | 'e' | 'w'): Face {
  if (side === 's') return segFace([x0, y0], [x1, y0])
  if (side === 'n') return segFace([x1, y1], [x0, y1])
  if (side === 'e') return segFace([x1, y0], [x1, y1])
  return segFace([x0, y1], [x0, y0])
}

// Outlines as (along, z) rings, as the kit draws its lights (ott-west-block's
// own helpers are private), so a surround can be drawn as a frame round its
// light rather than a filled panel under it.
function lancetPts(s0: number, s1: number, z0: number, z1: number, seg: number): XY[] {
  const w = s1 - s0, h = (w * Math.sqrt(3)) / 2, spring = Math.max(z0, z1 - h)
  const pts: XY[] = [[s0, z0], [s1, z0], [s1, spring]]
  for (let k = 1; k <= seg; k++) { const t = (Math.PI / 3) * (k / seg); pts.push([s0 + w * Math.cos(t), spring + w * Math.sin(t)]) }
  for (let k = seg - 1; k >= 1; k--) { const t = (Math.PI / 3) * (k / seg); pts.push([s1 - w * Math.cos(t), spring + w * Math.sin(t)]) }
  pts.push([s0, spring])
  return pts
}
function roundPts(s0: number, s1: number, z0: number, z1: number, seg: number): XY[] {
  const r = (s1 - s0) / 2, spring = Math.max(z0, z1 - r), m = (s0 + s1) / 2
  const pts: XY[] = [[s0, z0], [s1, z0]]
  for (let k = 0; k <= seg; k++) { const t = (Math.PI * k) / seg; pts.push([m + r * Math.cos(t), spring + r * Math.sin(t)]) }
  return pts
}
/** A flat outline on a face (a fan from its first point). */
function ffan(p: Part, f: Face, pts: XY[], d: number) {
  for (let i = 1; i < pts.length - 1; i++) tf(p, fp(f, ...pts[0], d), fp(f, ...pts[i], d), fp(f, ...pts[i + 1], d), N3(f))
}
/** The band between an outer and an inner outline of the same shape: a surround beside its light, never under it. */
function fframe(p: Part, f: Face, outer: XY[], inner: XY[], d: number) {
  for (let i = 0; i < outer.length; i++) {
    const j = (i + 1) % outer.length
    if (Math.abs(outer[i][1] - outer[j][1]) < 1e-6 && Math.abs(inner[i][1] - outer[i][1]) < 1e-6 && Math.abs(inner[j][1] - outer[j][1]) < 1e-6) continue // a sill on the ground line: no band
    qf(p, fp(f, ...outer[i], d), fp(f, ...outer[j], d), fp(f, ...inner[j], d), fp(f, ...inner[i], d), N3(f))
  }
}
/** A solid stroke of tracery from (s, z) a to b: its front d1 out, its sides back to d0. */
function fstroke(p: Part, f: Face, a: XY, b: XY, hw: number, d0: number, d1: number) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ps = (-(b[1] - a[1]) / L) * hw, pz = ((b[0] - a[0]) / L) * hw
  const P = (q: XY, k: number, d: number) => fp(f, q[0] + k * ps, q[1] + k * pz, d)
  qf(p, P(a, 1, d1), P(a, -1, d1), P(b, -1, d1), P(b, 1, d1), N3(f))
  for (const k of [1, -1]) {
    const nn: V3 = [f.u[0] * ps * k, f.u[1] * ps * k, pz * k]
    qf(p, P(a, k, d0), P(a, k, d1), P(b, k, d1), P(b, k, d0), nn)
  }
}

/** Where lights and their surrounds lie off the wall (house style), and how far tracery stands clear of the light. */
const LIGHT = 0.06, CLEAR = 0.15

/** A pointed window with its stone surround and (in detail) tracery: two or three lights, Y fork. */
function gothicWindow(K: K, f: Face, s: number, w: number, z0: number, z1: number, lights = 2) {
  const seg = K.D ? 3 : 1
  fframe(K.trim, f, lancetPts(s - w / 2 - 0.3, s + w / 2 + 0.3, z0 - 0.25, z1 + 0.35, seg), lancetPts(s - w / 2, s + w / 2, z0, z1, seg), LIGHT)
  ffan(K.win, f, lancetPts(s - w / 2, s + w / 2, z0, z1, seg), LIGHT)
  if ((K.D || w > 4) && lights > 1) {
    // tracery as solid bars standing CLEAR in front of the light
    const spring = z1 - (w * Math.sqrt(3)) / 2, d = LIGHT + CLEAR
    for (let i = 1; i < lights; i++) {
      const m = s - w / 2 + (w * i) / lights
      fbar(K.trim, f, m - 0.08, m + 0.08, z0, spring + 0.3, d)
    }
    // transom and the fork of the Y under the arch
    fbar(K.trim, f, s - w / 2, s + w / 2, (z0 + spring) / 2 - 0.08, (z0 + spring) / 2 + 0.08, d)
    for (const a of [[s - w / 4, spring + 0.3], [s + w / 4, spring + 0.3]] as XY[]) fstroke(K.trim, f, a, [s, z1 - 0.5], 0.08, LIGHT, d)
  }
}

/** A round-headed doorway: leaves, a fanlight and a stone surround framing them. */
function doorway(K: K, f: Face, s: number, w: number, h: number) {
  const seg = K.D ? 8 : 4
  fframe(K.trim, f, roundPts(s - w / 2 - 0.45, s + w / 2 + 0.45, FLOOR, FLOOR + h + 0.5, seg), roundPts(s - w / 2, s + w / 2, FLOOR, FLOOR + h, seg), LIGHT)
  fpanel(K.door, f, s - w / 2, s + w / 2, FLOOR, FLOOR + h - w / 2, LIGHT)
  ffan(K.win, f, roundPts(s - w / 2, s + w / 2, FLOOR + h - w / 2, FLOOR + h, seg), LIGHT)
}

/** A buttress against a face: a stepped stone pier, capped by a tin pinnacle. */
function buttress(K: K, f: Face, s: number, z1: number, w = 0.9, d = 1.0, pin = 2.6) {
  const a = fp(f, s - w / 2, 0), b = fp(f, s + w / 2, 0, d)
  const x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), y0 = Math.min(a[1], b[1]), y1 = Math.max(a[1], b[1])
  cbox(K.stone, rect(x0, x1, y0, y1), 0, z1, { b: 0.2 })
  const c = fp(f, s, 0, d / 2)
  if (pin > 0) {
    ngonPrism(K.tin, c[0], c[1], 0.32, 4, z1, z1 + pin * 0.35, { top: false })
    spire(K.tin, ngon(c[0], c[1], 0.32, 4, z1 + pin * 0.35), [c[0], c[1], z1 + pin])
  }
}

/** A tower's metal upper stages and spire, centred (cx, cy). */
function steeple(K: K, cx: number, cy: number) {
  const D = K.D
  // Clock stage: square tin box with chamfered corners, a cornice, a dial on each face.
  const hw = 2.55
  cbox(K.tin, rect(cx - hw, cx + hw, cy - hw, cy + hw), TOWER, CLOCK - 0.5, { c: 0.35, top: false })
  cbox(K.tin, rect(cx - hw - 0.25, cx + hw + 0.25, cy - hw - 0.25, cy + hw + 0.25), CLOCK - 0.5, CLOCK, { c: 0.4, bottom: true })
  for (const side of ['n', 's', 'e', 'w'] as const) {
    const f = rf(cx - hw, cx + hw, cy - hw, cy + hw, side)
    const c = fp(f, hw, 32.2, 0.06)
    const seg = D ? 16 : 10
    for (let k = 0; k < seg; k++) {
      const t0 = (2 * Math.PI * k) / seg, t1 = (2 * Math.PI * (k + 1)) / seg
      const P = (r: number, t: number): V3 => [c[0] + f.u[0] * r * Math.cos(t), c[1] + f.u[1] * r * Math.cos(t), c[2] + r * Math.sin(t)]
      // the dial: a pale face in a ring of glass, side by side in one plane
      // (the face lay 3 cm over a full disc of glass)
      if (D) {
        qf(K.win, P(0.9, t0), P(1.35, t0), P(1.35, t1), P(0.9, t1), N3(f))
        tf(K.trim, c, P(0.9, t0), P(0.9, t1), N3(f))
      } else tf(K.win, c, P(1.35, t0), P(1.35, t1), N3(f))
    }
  }
  // corner pinnacles on the clock stage, running up beside the belfry
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    const px = cx + sx * (hw - 0.15), py = cy + sy * (hw - 0.15)
    ngonPrism(K.tin, px, py, D ? 0.32 : 0.38, D ? 8 : 4, CLOCK, BELFRY - 0.6, { top: false })
    spire(K.tin, ngon(px, py, D ? 0.32 : 0.38, D ? 8 : 4, BELFRY - 0.6), [px, py, BELFRY + 1.6])
  }
  // Belfry: an octagon with tall pointed openings under gablets, a pierced rail on top.
  const rb = 2.15, n = 8
  ngonPrism(K.tin, cx, cy, rb, n, CLOCK, BELFRY, { top: false, r1: rb })
  ngonPrism(K.tin, cx, cy, rb + 0.3, n, BELFRY - 0.1, BELFRY + 0.5, { top: true, bottom: true })
  const ring0 = ngon(cx, cy, rb, n, 0, 0)
  for (let k = 0; k < n; k++) {
    const a = ring0[k], b = ring0[(k + 1) % n]
    const f = segFace([a[0], a[1]], [b[0], b[1]])
    const L = f.len
    ffan(K.win, f, lancetPts(L * 0.22, L * 0.78, CLOCK + 0.7, BELFRY - 0.7, D ? 2 : 1), 0.05)
    // gablet over the opening, bold so it reads
    const g0 = fp(f, -0.05, BELFRY + 0.5, 0.3), g1 = fp(f, L + 0.05, BELFRY + 0.5, 0.3), g2 = fp(f, L / 2, BELFRY + 2.0, 0.3)
    tf(K.tin, g0, g1, g2, N3(f))
    if (D) tf(K.tin, g1, g0, [g2[0] - f.n[0] * 0.4, g2[1] - f.n[1] * 0.4, g2[2]], [-f.n[0], -f.n[1], 0])
  }
  // Lantern: a narrower octagon with lancets, then the spire.
  const rl = 1.55
  ngonPrism(K.tin, cx, cy, rl, n, BELFRY + 0.5, LANTERN, { top: false })
  ngonPrism(K.tin, cx, cy, rl + 0.25, n, LANTERN - 0.4, LANTERN, { top: true, bottom: true })
  const ring1 = ngon(cx, cy, rl, n, 0, 0)
  for (let k = 0; k < n; k++) {
    const a = ring1[k], b = ring1[(k + 1) % n]
    const f = segFace([a[0], a[1]], [b[0], b[1]])
    ffan(K.win, f, lancetPts(f.len * 0.2, f.len * 0.8, BELFRY + 1.8, LANTERN - 1.6, D ? 2 : 1), 0.05)
    const g0 = fp(f, 0, LANTERN, 0.25), g1 = fp(f, f.len, LANTERN, 0.25), g2 = fp(f, f.len / 2, LANTERN + 1.5, 0.25)
    tf(K.tin, g0, g1, g2, N3(f))
  }
  // lantern-stage pinnacles at alternate corners
  if (D) for (let k = 0; k < n; k += 2) {
    const a = ngon(cx, cy, rb + 0.1, n, 0, 0)[k]
    ngonPrism(K.tin, a[0], a[1], 0.18, 6, BELFRY + 0.5, BELFRY + 3.2, { top: false })
    spire(K.tin, ngon(a[0], a[1], 0.18, 6, BELFRY + 3.2), [a[0], a[1], BELFRY + 5])
  }
  // Spire: a slender octagonal needle, with bands of tiny lucarnes (detail).
  spire(K.tin, ngon(cx, cy, rl - 0.15, n, LANTERN, 0), [cx, cy, SPIRE])
  if (D) for (const z of [46.6, 48.6]) {
    const r = (rl - 0.15) * (1 - (z - LANTERN) / (SPIRE - LANTERN))
    ngonPrism(K.tin, cx, cy, r + 0.14, n, z, z + 0.25, { top: true, bottom: true })
  }
  // The gilt cross.
  const cw = D ? 0.13 : 0.18
  cbox(K.gold, rect(cx - cw, cx + cw, cy - cw, cy + cw), SPIRE - 0.4, CROSS, { bottom: false })
  cbox(K.gold, rect(cx - cw, cx + cw, cy - 0.65, cy + 0.65), CROSS - 1.05, CROSS - 0.7, { bottom: true })
}

function build(D: boolean): K {
  // stone surrounds and tracery share the tin's pale colour (six materials)
  const tin = new Part()
  const K: K = { D, stone: new Part(), tin, roof: new Part(), win: new Part(), trim: tin, gold: new Part(), door: new Part() }

  // --- Front steps across the west front (OSM ways 1043826952-955).
  for (const [x0, z] of [[-29.2, STREET + 0.4], [-27.5, STREET + 0.8], [-25.6, FLOOR]] as [number, number][])
    cbox(K.stone, rect(x0, XF, -11.3, 11.3), 0, z, { top: true })

  // --- Nave: walls to the eaves, a steep tin roof, the west gable in stone.
  cbox(K.stone, rect(XF + 0.4, XC, -YN, YN), 0, NAVE_EAVE, { top: false })
  gable(K.roof, K.stone, rect(XF + 0.4, XC, -YN - 0.35, YN + 0.35), NAVE_EAVE, RIDGE, false, [false, false])
  // west gable: a stone parapet gable standing a little proud
  const gf = rf(XF + 0.1, XC, -YN, YN, 'w')
  tf(K.stone, fp(gf, -0.5, NAVE_EAVE + 0.4, 0), fp(gf, gf.len + 0.5, NAVE_EAVE + 0.4, 0), fp(gf, gf.len / 2, RIDGE + 1.0, 0), N3(gf))
  // its back, seen over the roof
  tf(K.stone, [XF + 0.45, -YN - 0.5, NAVE_EAVE + 0.4], [XF + 0.45, YN + 0.5, NAVE_EAVE + 0.4], [XF + 0.45, 0, RIDGE + 1.0], [1, 0, 0])
  cbox(K.stone, rect(XF + 0.1, XF + 0.45, -YN - 0.5, YN + 0.5), NAVE_EAVE - 0.6, NAVE_EAVE + 0.4, { top: false })
  cbox(K.stone, rect(XF + 0.1, XF + 0.4, -YN, YN), 0, NAVE_EAVE - 0.6, { top: false })
  // coping along the gable's rakes
  for (const sgn of [-1, 1]) {
    const a: V3 = [XF + 0.1, sgn * (YN + 0.5), NAVE_EAVE + 0.4], b: V3 = [XF + 0.1, 0, RIDGE + 1.0]
    qf(K.trim, [a[0] - 0.05, a[1], a[2]], [b[0] - 0.05, b[1], b[2]], [b[0] - 0.05, b[1], b[2] + 0.45], [a[0] - 0.05, a[1], a[2] + 0.45], [-1, 0, 0])
  }

  // --- The apse: half a decagon on the nave, its roof a half cone of facets.
  const seg = 5, apse: XY[] = []
  for (let k = 0; k <= seg; k++) { const t = -Math.PI / 2 + (Math.PI * k) / seg; apse.push([XC + YN * Math.cos(t), YN * Math.sin(t)]) }
  for (let k = 0; k < seg; k++) {
    const a = apse[k], b = apse[k + 1]
    K.stone.quad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], NAVE_EAVE], [a[0], a[1], NAVE_EAVE])
    K.roof.tri([a[0] + (a[0] - XC) * 0.06, a[1] * 1.06, NAVE_EAVE], [b[0] + (b[0] - XC) * 0.06, b[1] * 1.06, NAVE_EAVE], [XC, 0, RIDGE])
  }
  // Ambulatory round the apse: a lower ring with a lean-to roof.
  const amb: XY[] = []
  const RA = 7.25
  for (let k = 0; k <= seg; k++) { const t = -Math.PI / 2 + (Math.PI * k) / seg; amb.push([XC + 1.2 + RA * Math.cos(t), RA * Math.sin(t)]) }
  for (let k = 0; k < seg; k++) {
    const a = amb[k], b = amb[k + 1], ai = apse[k], bi = apse[k + 1]
    K.stone.quad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], AISLE_EAVE], [a[0], a[1], AISLE_EAVE])
    K.roof.quad([a[0], a[1], AISLE_EAVE], [b[0], b[1], AISLE_EAVE], [bi[0], bi[1], AISLE_TOP], [ai[0], ai[1], AISLE_TOP])
    const f = segFace(a, b)
    gothicWindow(K, f, f.len / 2, 1.5, FLOOR + 2.5, FLOOR + 8.2, 2)
  }

  // --- Aisles and the ambulatory's straight runs: walls to 15.5, lean-to roofs.
  for (const sgn of [-1, 1]) {
    const y0 = sgn > 0 ? YN : -YA, y1 = sgn > 0 ? YA : -YN
    cbox(K.stone, rect(XT, XA, y0, y1), 0, AISLE_EAVE, { top: false })
    const yo = sgn * (YA + 0.3), yi = sgn * YN
    // lean-to roof from the outer eave up to the nave wall
    const A: V3 = [XT, yo, AISLE_EAVE], B: V3 = [XA + 0.3, yo, AISLE_EAVE], C: V3 = [XA + 0.3, yi, AISLE_TOP], Dd: V3 = [XT, yi, AISLE_TOP]
    if (sgn > 0) K.roof.quad(B, A, Dd, C); else K.roof.quad(A, B, C, Dd)
    // east end of the aisle: stone wall under its slope
    tf(K.stone, [XA, yo, AISLE_EAVE], [XA, yi, AISLE_EAVE], [XA, yi, AISLE_TOP], [1, 0, 0])
    // the narrow run of the ambulatory to the apse
    const ya0 = sgn > 0 ? YN : -(RA), ya1 = sgn > 0 ? RA : -YN
    cbox(K.stone, rect(XA, XC + 1.2, ya0, ya1), 0, AISLE_EAVE, { top: false })
    const P: V3 = [XA, sgn * RA, AISLE_EAVE], Q: V3 = [XC + 1.2, sgn * RA, AISLE_EAVE], R: V3 = [XC + 1.2, sgn * YN, AISLE_TOP], S: V3 = [XA, sgn * YN, AISLE_TOP]
    if (sgn > 0) K.roof.quad(Q, P, S, R); else K.roof.quad(P, Q, R, S)

    // Side elevation: 7 bays of tall pointed windows between buttresses with
    // tin pinnacles; a clerestory oculus per bay over the aisle roof.
    const f = rf(XT, XA, -YA, YA, sgn > 0 ? 'n' : 's')
    const nb = 7, bay = f.len / nb
    // On the south side the last bays are behind the one-storey annex (OSM
    // way/1043826930), so they get neither buttresses nor windows.
    const hidden = (x: number) => sgn < 0 && x > 11.5
    // a position along the nave (x) as a distance along each face
    const onF = (x: number) => (sgn > 0 ? XA - x : x - XT)
    const fc = rf(XT, XC, -YN, YN, sgn > 0 ? 'n' : 's')
    const onC = (x: number) => (sgn > 0 ? XC - x : x - XT)
    for (let b = 0; b <= nb; b++) {
      const x = XT + b * bay
      if (!hidden(x)) buttress(K, f, onF(x), AISLE_EAVE + 0.6, 0.9, 0.9, D ? 3.0 : 2.4)
    }
    for (let b = 0; b < nb; b++) {
      const x = XT + (b + 0.5) * bay
      // the bay behind the side porch carries the porch instead
      if (!hidden(x + bay / 2) && !(x > -13.3 && x < -4.95)) gothicWindow(K, f, onF(x), 1.7, FLOOR + 2.6, FLOOR + 9.0, 2)
      const c = fp(fc, onC(x), 22.7, 0.05), r = 0.85, segc = D ? 10 : 6
      for (let k = 0; k < segc; k++) {
        const t0 = (2 * Math.PI * k) / segc, t1 = (2 * Math.PI * (k + 1)) / segc
        tf(K.win, c, [c[0] + fc.u[0] * r * Math.cos(t0), c[1] + fc.u[1] * r * Math.cos(t0), c[2] + r * Math.sin(t0)], [c[0] + fc.u[0] * r * Math.cos(t1), c[1] + fc.u[1] * r * Math.cos(t1), c[2] + r * Math.sin(t1)], N3(fc))
      }
    }
    // Side porch (OSM 372219735 / 372219737): a gabled stone block with a
    // pointed window over a round-headed door.
    const pr = sgn > 0 ? rect(-13.3, -4.95, YA, 16.0) : rect(-13.3, -4.95, -16.0, -YA)
    cbox(K.stone, pr, 0, 12, { top: false })
    gable(K.roof, K.stone, { x0: pr.x0 - 0.3, x1: pr.x1 + 0.3, y0: pr.y0, y1: pr.y1 }, 12, 16, true, sgn > 0 ? [false, true] : [true, false])
    const pf = rf(pr.x0, pr.x1, pr.y0, pr.y1, sgn > 0 ? 'n' : 's')
    doorway(K, pf, pf.len / 2, 1.8, 4.0)
    gothicWindow(K, pf, pf.len / 2, 2.2, FLOOR + 5.0, 14.6, 2)
  }
  // East wall of the aisles above the ambulatory is hidden; the chevet's own windows are above.

  // --- Towers: square stone shafts to 30 m with quoined corner buttresses.
  for (const sgn of [-1, 1]) {
    const y0 = sgn > 0 ? YT0 : -YA, y1 = sgn > 0 ? YA : -YT0
    cbox(K.stone, rect(XF, XT, y0, y1), 0, TOWER - 0.6, { top: false })
    cbox(K.trim, rect(XF - 0.3, XT + 0.3, y0 - 0.3, y1 + 0.3), TOWER - 0.6, TOWER, { top: true, bottom: true })
    // shallow clasping buttresses at the outer corners, up to the cornice
    const yo = sgn * YA
    cbox(K.stone, rect(XF - 0.45, XF + 0.9, sgn > 0 ? yo - 0.9 : yo - 0.45, sgn > 0 ? yo + 0.45 : yo + 0.9), 0, TOWER - 1.2, { top: true, b: 0.15 })
    const cx = (XF + XT) / 2, cy = (y0 + y1) / 2
    // West face: round-headed door, tall lower lancet, upper lancet (photo).
    const wf = rf(XF, XT, y0, y1, 'w')
    const s = wf.len / 2
    doorway(K, wf, s, 1.9, 3.7)
    gothicWindow(K, wf, s, 1.8, FLOOR + 8.1, FLOOR + 15.9, 2)
    gothicWindow(K, wf, s, 1.6, FLOOR + 18.4, FLOOR + 23.0, 2)
    // Outer side faces: the same two lancets.
    const of = rf(XF, XT, y0, y1, sgn > 0 ? 'n' : 's')
    gothicWindow(K, of, of.len / 2, 1.6, FLOOR + 8.1, FLOOR + 15.9, 2)
    gothicWindow(K, of, of.len / 2, 1.5, FLOOR + 18.4, FLOOR + 23.0, 2)
    // string course at the impost level
    if (D) for (const z of [FLOOR + 7.4, FLOOR + 17.6]) {
      // 0.12 m proud on the west and outer faces; its ends run 0.2 m on
      // into the front and the aisle, so no end lies in a wall's plane
      cbox(K.trim, rect(XF - 0.12, XT + 0.2, sgn > 0 ? y0 - 0.2 : y0 - 0.12, sgn > 0 ? y1 + 0.12 : y1 + 0.2), z, z + 0.3, { top: true, bottom: true })
    }
    steeple(K, cx, cy)
  }

  // --- The west front between the towers: main door, great window, Madonna.
  const ff = rf(XF + 0.1, XT, -YT0, YT0, 'w')
  doorway(K, ff, ff.len / 2, 2.9, 4.9)
  // entablature over the door
  fpanel(K.trim, ff, ff.len / 2 - 2.6, ff.len / 2 + 2.6, FLOOR + 5.6, FLOOR + 6.3, 0.12)
  gothicWindow(K, ff, ff.len / 2, 5.4, FLOOR + 8.3, FLOOR + 18.2, 3)
  // hood over the great window: a pointed stone label up to a finial
  // The gilded Madonna on her pedestal at the gable's peak (photo: ~3 m figure).
  const mx = XF - 0.2
  cbox(K.stone, rect(mx - 0.6, mx + 0.6, -0.6, 0.6), RIDGE, RIDGE + 1.2, { b: 0.15 })
  ngonPrism(K.gold, mx, 0, 0.75, D ? 10 : 6, RIDGE + 1.2, RIDGE + 3.4, { top: false, r1: 0.5 })
  ngonPrism(K.gold, mx, 0, 0.5, D ? 10 : 6, RIDGE + 3.4, RIDGE + 3.9, { top: false, r1: 0.36 })
  spire(K.gold, ngon(mx, 0, 0.36, D ? 10 : 6, RIDGE + 3.9), [mx, 0, RIDGE + 4.5])
  return K
}

function materials(K: K): Array<{ part: Part; material: MaterialSpec }> {
  // Floodlit at night (Louie Luo's night photo): the stone front and towers
  // warm and bright, the tin steeples lit from within, faces looking up dim.
  const flood = (p: V3, n: V3) => (n[2] > 0.6 ? 0.15 : p[0] < -16 ? 1 : 0.55)
  return [
    { part: K.stone, material: { ...finish('ottawa-grey-limestone', 0xc4bdb6), floodlight: flood } },
    { part: K.tin, material: { ...finish('tin', 0xdcdedf, 0.5), floodlight: (_p, n) => (n[2] > 0.6 ? 0.3 : 0.85) } },
    { part: K.win, material: PALETTE.window },
    { part: K.roof, material: { ...PALETTE.roof, color: 0x8d9fb3 } },
    { part: K.gold, material: { ...finish('gilt', 0xc9a24a, 0.45), floodlight: () => 1 } },
    { part: K.door, material: { ...PALETTE.entrance, color: 0x8f8a74 } },
  ]
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const used = parts.filter((p) => p.part.triangles > 0)
  const triangles = used.reduce((t, { part }) => t + part.triangles, 0)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb('Notre-Dame Cathedral Basilica', used, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: BEARING, elevation: 0, height: CROSS, anchor: [LNG, LAT],
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

// One model: the finer build (tracery, pinnacles, dials, string courses)
// fits the low budget, so no separate detail LOD is written.
await write('ott-notre-dame-cathedral.glb', materials(build(true)), 5000, 250_000)
