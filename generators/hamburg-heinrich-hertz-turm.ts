/**
 * Heinrich-Hertz-Turm ("Telemichel"), Hamburg: procedural, CC0-1.0.
 * bun generators/hamburg-heinrich-hertz-turm.ts
 *
 * Writes the low model and the detail model (from zoom 16). The detail model
 * is the same tower with its antennas and dishes, the see-through lattice
 * mast in its wire cage, the platform and pod railings, the ladder rungs on
 * the upper shaft, the gallery on the saucer, its 16 vents and the window
 * posts.
 *
 * The 1965-68 television tower by Fritz Trautwein, Rafael Behn and Fritz
 * Leonhardt: a tapering concrete shaft painted white, a three-floor
 * restaurant pod, the larger operations saucer above it, six antenna
 * platforms and a red-and-white antenna mast.
 *
 * Map frame: x east, y north, z up, metres; bearing 0 (the tower is round).
 * Origin: the shaft's axis, the centre of the OSM shaft parts (relation
 * 7570298), 9.975812 53.563132; y = 0 is the ground at the foot.
 *
 * Published (German Wikipedia, "Heinrich-Hertz-Turm",
 * https://de.wikipedia.org/wiki/Heinrich-Hertz-Turm):
 * - 276.5 m to the tip, concrete to 204 m, the antenna mast on top;
 * - the shaft tapers from 16.5 m across at the foot to 6 m at its end;
 * - the restaurant pod, floors at 123.8 and 127.05 m, 32.16 m across;
 * - the operations saucer at 150.1 m, 38.8 m across, with one narrow
 *   ribbon window;
 * - six platforms: 16.5 m across (lowest), then 22, 20.5, 19, 17.5 and
 *   16 m for the roof platform;
 * - the lattice mast has six legs, painted in red and white bands;
 * - red obstruction lights at about 50, 100, 153, 207 and 250 m and on the
 *   tip.
 *
 * Measured off "Heinrich-Hertz-Turm - Hamburg 01.jpg" (H. Zell, a distant
 * telephoto, near level), at 16.52 px/m, which fits the published pod and
 * platform diameters and the 276.5 m height at once: every tier's height,
 * the shaft's concave taper, the pods' slab and window radii, and the
 * antenna's sections and colour bands.
 *
 * Estimated: the thickness of the platforms and their cone undersides; the
 * radii of the lattice sections (the see-through cage around the lattice is
 * drawn as a solid hexagonal column, a little narrower than the cage) and of
 * the slim top mast (drawn 2 m across against about 1.7 m); the number of
 * obstruction lights on each ring (8, or 4 under the tip mast). The light
 * beads are drawn larger than life (about 1.2 m) so they read at night;
 * they also show as small red dots by day, which no day photo does.
 *
 * Doubts:
 * - OSM and many popular sources give 279.2 m. The article cites the owner
 *   (Deutsche Funkturm) for 276.5 m, and the photo fits that, so it is used.
 * - The map's terrain falls about 12 m from west to east across the 39 m
 *   plan, which no photo shows (perhaps the Messe halls or the railway
 *   cutting in the elevation data). The map sets y = 0 on the lowest point
 *   under the whole plan, the saucer's overhang included (24.8 m, against
 *   about 31.7 m at the axis), so the shaft's foot sits some 7 m under the
 *   drawn ground at the axis. The model is kept true to its published
 *   heights; `elevation` stays 0.
 * - No photo shows a door at the foot: the entrance building and footbridge
 *   were pulled down in 2004, and the new entrance building applied for in
 *   2025 does not exist yet. Nothing is invented.
 * Detail model, what rests on what:
 * - Rod antennas and the small dishes on the lowest platform: heights and
 *   east-west positions measured off the H. Zell photo (August 2026, from the
 *   south); the same pattern shows in the 2023 and August 2026 photos from the
 *   south-east. Which of them stand on the near and far side of the shaft is
 *   estimated (alternated).
 * - The five large drum dishes: from "Heinrich-hertz-tower-part.jpg"
 *   (February 2020). Its camera position is not recorded and no 2023-26 photo
 *   (all from the south and east) shows them, so they are placed on the north
 *   side. Their bearings are estimated, and they may since have been removed.
 *   Photos from 2010-15 show many more dishes, which are not modelled.
 * - Mast: six legs, bracing, panel antennas and side arms read off the 2015
 *   and 2026 photos; member sizes are thicker than life and the bay count is
 *   simplified. The cage is drawn with 18 wires.
 * - Roof platform boxes, ladder column count and railing posts: simplified.
 * Left out: the crane's jib, cameras and small fittings, the vents under the
 * restaurant pod, the name plaque. The low model has none of the detail.
 *
 * Colours (daylight photos): white paint on the shaft and pods, a greyer
 * upper shaft and platform decks, dark pod windows,
 * signal orange-red on the mast.
 * Night (the night photos): the restaurant closed in 2001, so the pod
 * windows stay dark (`glass`); red obstruction lights (`neon`); a soft wash
 * on the white shaft and the pod undersides, which read clearly in the
 * photos (the 1960s floodlights are described in the past tense, so the wash
 * is kept gentle).
 *
 * Photos (evidence, Wikimedia Commons):
 * - "Heinrich-Hertz-Turm - Hamburg 01.jpg", H. Zell, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Heinrich-Hertz-Turm_-_Hamburg_01.jpg
 * - "Fernsehturm Hamburg.jpg", Thomas Wolf (Der Wolf im Wald), CC BY 3.0
 *   https://commons.wikimedia.org/wiki/File:Fernsehturm_Hamburg.jpg
 * - "Heinrich Hertz Tower 2015.jpg", Choinowski, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Heinrich_Hertz_Tower_2015.jpg
 * - "Heinrich-hertz-tower-part.jpg", Morri, CC BY-SA 4.0 (platforms from below)
 *   https://commons.wikimedia.org/wiki/File:Heinrich-hertz-tower-part.jpg
 * - "Heinrich-Hertz-Turm Hamburg oberer Turmkorb.jpg", Jean11, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Heinrich-Hertz-Turm_Hamburg_oberer_Turmkorb.jpg
 * - "Hamburg 20260815 St. Petri Aussicht 05.jpg", NutzerAusBerlin, CC0
 *   https://commons.wikimedia.org/wiki/File:Hamburg_20260815_St._Petri_Aussicht_05.jpg
 * - "Heinrich Hertz Turm, Messeplatz 2.jpg", Pauli-Pirat, CC BY-SA 4.0 (the foot)
 *   https://commons.wikimedia.org/wiki/File:Heinrich_Hertz_Turm,_Messeplatz_2.jpg
 * - "Heinrich-Hertz-Turm, Hamburg (1X7A7985).jpg", Matti Blume, CC BY-SA 4.0 (2023)
 *   https://commons.wikimedia.org/wiki/File:Heinrich-Hertz-Turm,_Hamburg_(1X7A7985).jpg
 * - "Hamburg 20260815 Radisson Blu Hotel und Heinrich-Hertz-Turm 01.jpg",
 *   NutzerAusBerlin, CC0 (the mast)
 *   https://commons.wikimedia.org/wiki/File:Hamburg_20260815_Radisson_Blu_Hotel_und_Heinrich-Hertz-Turm_01.jpg
 * - "Heinrich-Hertz-Turm-01.jpg", Robb, CC BY-SA 3.0 (from below)
 *   https://commons.wikimedia.org/wiki/File:Heinrich-Hertz-Turm-01.jpg
 * - "Hamburg-Mitte - Heinrich Hertz Tower - 20170911213607.jpg", Anita Janda,
 *   CC BY-SA 4.0 (night)
 *   https://commons.wikimedia.org/wiki/File:Hamburg-Mitte_-_Heinrich_Hertz_Tower_-_20170911213607.jpg
 * - "Hamburg-Mitte - Heinrich Hertz Tower - 20180816212732.jpg", Anita Janda,
 *   CC BY-SA 4.0 (dusk)
 *   https://commons.wikimedia.org/wiki/File:Hamburg-Mitte_-_Heinrich_Hertz_Tower_-_20180816212732.jpg
 * Look-only: none.
 */
import { Part, writeGlb, cross, len, sub, type V3 } from './mesh'
import { finish } from './palette'
import { lathe } from './berlin-fernsehturm'
import { save } from './atl-flatiron-building'

const ID = 'hamburg-heinrich-hertz-turm'
const NAME = 'Heinrich-Hertz-Turm'
const HEIGHT = 276.5
const TAU = Math.PI * 2

type RZ = [number, number]

/** A surface of revolution with one part per band: [part, from, ...to points]. */
function turned(start: RZ, bands: [Part, ...RZ[]][], k: number, smooth = 40) {
  const profile: RZ[] = [start]
  const owner: Part[] = []
  for (const [part, ...points] of bands) {
    for (const p of points) {
      profile.push(p)
      owner.push(part)
    }
  }
  lathe(profile, (b) => owner[b], k, smooth)
}

// ── Measured profiles ──
/** The shaft below the restaurant pod: a concave taper. */
const SHAFT: RZ[] = [
  [8.25, 0], [7.75, 6], [7.35, 14], [6.9, 27], [6.4, 39],
  [5.75, 55], [5.18, 75], [4.7, 93], [4.35, 112], [4.28, 118.4],
]
/** [deck height, radius] of the six platforms, lowest first. */
const PLATFORMS: [number, number][] = [
  [166.3, 8.25], [173.8, 11.0], [181.3, 10.25], [188.9, 9.5], [196.2, 8.75], [203.6, 8.0],
]
const upperR = (z: number) => {
  const pts: RZ[] = [[3.8, 158.2], [3.7, 168], [3.55, 175], [3.3, 183], [3.1, 190], [3.0, 198], [3.0, 204]]
  for (let i = 1; i < pts.length; i++) {
    const [r1, z1] = pts[i], [r0, z0] = pts[i - 1]
    if (z <= z1) return r0 + ((r1 - r0) * (z - z0)) / (z1 - z0)
  }
  return 3.0
}
/** Shaft radius at height z below the restaurant pod. */
const lowerR = (z: number) => interpolate(SHAFT, z)
function interpolate(pts: RZ[], z: number) {
  for (let i = 1; i < pts.length; i++) {
    const [r1, z1] = pts[i], [r0, z0] = pts[i - 1]
    if (z <= z1) return r0 + ((r1 - r0) * (z - z0)) / (z1 - z0)
  }
  return pts[pts.length - 1][0]
}
/** Underside of the deepest part of a platform's cone, below its deck. */
const PLATFORM_DEPTH = 2.4
/** The saucer's underside cone, from the collar to the rim. */
const CONE = { r0: 4.85, z0: 143.3, r1: 18.9, z1: 150.1 }

// ── Solid helpers for the detail model ──
/** Unit vector toward a compass bearing in degrees (x east, y north). */
const toward = (deg: number): V3 => [Math.sin((deg * Math.PI) / 180), Math.cos((deg * Math.PI) / 180), 0]
const add = (a: V3, b: V3, s = 1): V3 => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s]
const at = (deg: number, r: number, z: number): V3 => add([0, 0, z], toward(deg), r)

/** Two unit vectors square to `d`, turning right-handedly about it. */
function basis(d: V3): [V3, V3] {
  const l = len(d) || 1, n: V3 = [d[0] / l, d[1] / l, d[2] / l]
  const c = cross(Math.abs(n[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1], n)
  const cl = len(c), u: V3 = [c[0] / cl, c[1] / cl, c[2] / cl]
  return [u, cross(n, u)]
}
const circle = (c: V3, u: V3, v: V3, r: number, n: number): V3[] =>
  Array.from({ length: n }, (_, i) => add(add(c, u, r * Math.cos((i / n) * TAU)), v, r * Math.sin((i / n) * TAU)))

/** A thin three-sided member from `a` to `b`, `w` from its axis to its edges. */
function strut(p: Part, a: V3, b: V3, w: number) {
  const [u, v] = basis(sub(b, a))
  p.loft([circle(a, u, v, w, 3), circle(b, u, v, w, 3)])
}
/** A square-section hoop of radius `r` about the tower's axis. */
function hoop(p: Part, r: number, z: number, w: number, n: number) {
  lathe([[r + w, z - w], [r + w, z + w], [r - w, z + w], [r - w, z - w], [r + w, z - w]], () => p, n, 1)
}
/** Posts and a top rail round a deck. */
function railing(p: Part, r: number, z: number, h: number, posts: number, sides = 40) {
  hoop(p, r, z + h, 0.07, sides)
  for (let i = 0; i < posts; i++) {
    const deg = (i / posts) * 360
    strut(p, at(deg, r, z - 0.05), at(deg, r, z + h), 0.065)
  }
}
/** A box standing at bearing `deg`: `w` across, `t` deep, from z0 to z1. */
function box(p: Part, deg: number, r: number, w: number, t: number, z0: number, z1: number) {
  const out = toward(deg), side = toward(deg + 90)
  const ring = (z: number): V3[] => {
    const c = at(deg, r, z)
    const q = ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).map(([i, j]) => add(add(c, side, (i * w) / 2), out, (j * t) / 2))
    // loft and cap want the corners counter-clockwise seen from above.
    const turn = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[0][0])
    return turn > 0 ? q : q.reverse()
  }
  const lo = ring(z0), hi = ring(z1)
  p.loft([lo, hi])
  p.cap(hi, true)
  p.cap(lo, false)
}
/** A drum dish centred at `c`, facing along `d`: face, rim and back. */
function drum(face: Part, back: Part, c: V3, d: V3, r: number, depth: number, n = 14) {
  const [u, v] = basis(d)
  const rear = circle(add(c, d, -depth / 2), u, v, r * 0.85, n)
  const front = circle(add(c, d, depth / 2), u, v, r, n)
  back.loft([rear, front])
  for (let i = 1; i < n - 1; i++) {
    face.tri(front[0], front[i], front[i + 1])
    back.tri(rear[0], rear[i + 1], rear[i])
  }
}

// ── Night: a soft wash on the shaft and the undersides ──
const wash = (p: V3, n: V3) => {
  if (p[2] > 204) return 0
  if (n[2] > 0.5) return 0.05
  if (p[2] > 158) return n[2] < -0.2 ? 0.4 : 0.25
  return n[2] < -0.2 ? 0.6 : 0.45
}

await build(true)
await build(false)

/** The low model (map budget) or, with low = false, the detail model. */
async function build(low: boolean) {
  const white = new Part() // painted concrete: shaft, pods, platforms, mast bands
  const grey = new Part()  // the upper shaft between the platforms, and their decks
  const glass = new Part() // pod windows
  const red = new Part()   // mast red
  const lamps = new Part() // obstruction lights
  const steel = new Part() // detail: antennas, railings, cage, ladders

  const SHAFT_K = low ? 24 : 40, POD_K = low ? 32 : 56, DISC_K = low ? 24 : 40

  // ── The shaft below the restaurant pod: a concave taper ──
  turned(SHAFT[0], [[white, ...SHAFT.slice(1)]], SHAFT_K)

  // ── Restaurant pod: a cone, three rounded slabs, two recessed window bands ──
  turned([4.28, 118.4], [
    [white, [5.1, 118.4], [5.1, 118.9], [13.7, 122.6]],
    [white, [14.15, 123.0], [14.1, 123.7], [13.45, 124.0]],
    [glass, [13.65, 126.3]],
    [white, [14.9, 126.35], [15.15, 126.95], [15.05, 127.7], [14.4, 128.1]],
    [glass, [14.6, 129.6]],
    [white, [15.8, 129.6], [16.08, 130.05], [15.7, 130.55], [9.0, 132.7], [4.6, 133.55], [3.98, 134.0]],
  ], POD_K, 35)

  // ── Neck between the pods ──
  turned([3.98, 134.0], [[white, [3.95, 142.7]]], SHAFT_K)

  // ── Operations saucer: a deep cone, a ribbon window between two white bands,
  // a shallow roof ──
  turned([3.95, 142.7], [
    [white, [CONE.r0, 142.7], [CONE.r0, CONE.z0], [CONE.r1, CONE.z1]],
    [white, [19.35, 150.4], [19.35, 151.65], [19.0, 151.9]],
    [glass, [19.0, 153.05]],
    [white, [19.38, 153.15], [19.4, 154.15], [18.9, 154.55], [12.0, 156.55], [7.6, 157.6], [3.8, 158.2]],
  ], POD_K, 35)

  // ── Upper shaft and the six platforms ──
  let from = 158.2
  for (const [z, R] of PLATFORMS) {
    const under = z - PLATFORM_DEPTH
    turned([upperR(from), from], [[grey, [upperR(under), under]]], SHAFT_K)
    turned([upperR(under), under], [
      [white, [R - 0.4, z - 1.1], [R, z - 0.9], [R, z - 0.12], [R - 0.2, z]],
      [grey, [upperR(z), z]],
    ], DISC_K, 30)
    from = z
  }

  /**
   * An open six-legged lattice with its core, inside a wire cage: legs, a ring
   * and crossed braces per bay, coloured by band.
   */
  function lattice(s: { from: number; to: number; bands: [Part, number][] }) {
    const R = 1.55, CAGE = 2.62
    let z0 = s.from
    for (const [p, top] of s.bands) {
      prism(p, z0, top, 0.42, 0.42, 6, false)
      const bays = Math.max(1, Math.round((top - z0) / 2.3))
      for (let b = 0; b < bays; b++) {
        const a = z0 + ((top - z0) * b) / bays, c = z0 + ((top - z0) * (b + 1)) / bays
        for (let i = 0; i < 6; i++) {
          const d = i * 60, e = d + 60
          strut(p, at(d, R, a), at(d, R, c), 0.2)
          strut(p, at(d, R, c), at(e, R, c), 0.11)
          strut(p, at(d, R, a), at(e, R, c), 0.11)
          strut(p, at(e, R, a), at(d, R, c), 0.11)
        }
      }
      z0 = top
    }
    for (let i = 0; i < 18; i++) strut(steel, at(i * 20, CAGE, s.from + 1.2), at(i * 20, CAGE, s.to), 0.045)
    const hoops = Math.round((s.to - s.from) / 3)
    for (let i = 1; i <= hoops; i++) hoop(steel, CAGE, s.from + ((s.to - s.from) * i) / hoops - 0.05, 0.045, 18)
  }

  // ── Antenna: two six-sided lattice sections, a mid platform, a slim mast ──
  /** A prism or frustum with flat sides, closed top and bottom. */
  function prism(p: Part, z0: number, z1: number, r0: number, r1 = r0, sides = 6, caps = true) {
    const ring = (r: number, z: number): V3[] =>
      Array.from({ length: sides }, (_, i) => [r * Math.cos((i / sides) * TAU), r * Math.sin((i / sides) * TAU), z])
    const a = ring(r0, z0), b = ring(r1, z1)
    p.loft([a, b])
    if (caps) {
      p.cap(b, true)
      p.cap(a, false)
    }
  }
  /** Consecutive bands of one column: [part, top]. */
  function banded(base: number, r: number, sides: number, bands: [Part, number][]) {
    let z0 = base
    for (const [p, z1] of bands) {
      prism(p, z0, z1, r, r, sides, false)
      z0 = z1
    }
  }
  // Base ring of the mast on the roof platform.
  prism(red, 205.1, 206.6, 3.15, 3.15, 12)
  /** The two lattice sections: [part, top] bands from the section's foot. */
  const SECTIONS: { from: number; to: number; bands: [Part, number][] }[] = [
    { from: 203.6, to: 222.1, bands: [[red, 210.6], [white, 217.6], [red, 222.1]] },
    { from: 224.2, to: 245.4, bands: [[white, 228.9], [red, 234.6], [white, 240.9], [red, 245.4]] },
  ]
  const section = (s: (typeof SECTIONS)[number]) => (low ? banded(s.from, 2.05, 6, s.bands) : lattice(s))
  section(SECTIONS[0])
  // Mid platform: red underside, white rim.
  prism(red, 222.1, 223.0, 3.6, 3.9, 12)
  prism(white, 223.0, 224.2, 3.9, 3.9, 12)
  section(SECTIONS[1])
  // The red ring that carries the top mast, and its short neck.
  prism(red, 245.4, 247.1, 2.7, 2.7, 12)
  prism(red, 247.1, 248.7, 1.2, 1.0, 6, false)
  // Top mast.
  banded(248.7, 1.0, low ? 8 : 16, [[white, 251.2], [red, 256.6], [white, 262.1], [red, 267.4], [white, 272.9], [red, 275.3]])
  if (low) prism(red, 275.3, HEIGHT, 1.0, 1.35, 8)
  else {
    // The open crown on the tip.
    prism(red, 275.3, 275.6, 1.05, 1.05, 16)
    for (let i = 0; i < 8; i++) strut(red, at(i * 45, 0.8, 275.5), at(i * 45, 1.35, HEIGHT - 0.1), 0.1)
    hoop(red, 1.3, HEIGHT - 0.2, 0.08, 16)
    strut(red, [0, 0, 275.5], [0, 0, HEIGHT], 0.14)
  }

  // ── Obstruction lights: small beads proud of the surface ──
  function bead(c: V3, s: number) {
    const [x, y, z] = c
    const e: V3[] = [[x + s, y, z], [x, y + s, z], [x - s, y, z], [x, y - s, z]]
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      lamps.tri(e[i], e[j], [x, y, z + s])
      lamps.tri(e[j], e[i], [x, y, z - s])
    }
  }
  function lightRing(z: number, r: number, n: number, s: number) {
    for (let i = 0; i < n; i++) {
      const a = ((i + 0.5) / n) * TAU
      bead([r * Math.cos(a), r * Math.sin(a), z], s)
    }
  }
  // Close up the beads can be nearer life size.
  const size = low ? 1 : 0.85
  lightRing(50, 5.95 + 0.2, 8, 0.6 * size)
  lightRing(100, 4.6 + 0.2, 8, 0.6 * size)
  lightRing(153.7, 19.4 + 0.2, 8, 0.65 * size)
  lightRing(203.9, 7.75, 8, 0.6 * size)
  lightRing(247.9, 2.8, 4, 0.6 * size)
  bead([0, 0, HEIGHT - 0.65 * size], 0.65 * size)


  // ── Everything only the detail model has ──
  if (!low) {
    // Window posts on the saucer's ribbon window and the restaurant's two bands.
    const posts = (n: number, r0: number, z0: number, r1: number, z1: number) => {
      for (let i = 0; i < n; i++) {
        const deg = (i / n) * 360, side = toward(deg + 90), out = toward(deg)
        const P = (r: number, z: number, s: number) => add(at(deg, r + 0.06, z), side, s)
        white.tri(P(r0, z0, -0.09), P(r0, z0, 0.09), P(r1, z1, 0.09), undefined, undefined, undefined, [out, out, out])
        white.tri(P(r0, z0, -0.09), P(r1, z1, 0.09), P(r1, z1, -0.09), undefined, undefined, undefined, [out, out, out])
      }
    }
    posts(80, 19.0, 151.9, 19.0, 153.05)
    posts(56, 13.45, 124.0, 13.65, 126.3)
    posts(56, 14.4, 128.1, 14.6, 129.6)

    // The 16 vents round the saucer's underside.
    const run = CONE.r1 - CONE.r0, rise = CONE.z1 - CONE.z0, slope = Math.hypot(run, rise)
    for (let i = 0; i < 16; i++) {
      const deg = 180 + i * 22.5, out = toward(deg), side = toward(deg + 90), r = 14.4
      const n: V3 = [(out[0] * rise) / slope, (out[1] * rise) / slope, -run / slope]
      const up: V3 = [(out[0] * run) / slope, (out[1] * run) / slope, rise / slope]
      const c = add(at(deg, r, CONE.z0 + ((r - CONE.r0) * rise) / run), n, 0.08)
      const rim = circle(c, side, up, 0.45, 10)
      for (let k = 1; k < 9; k++) steel.tri(rim[0], rim[k], rim[k + 1], undefined, undefined, undefined, [n, n, n])
    }

    // Saucer roof: the rim railing, an inner rail, and the gallery on its posts.
    railing(steel, 19.05, 154.45, 1.25, 72, 56)
    railing(steel, 10.0, 156.95, 0.6, 20)
    lathe([[3.8, 158.05], [6.6, 158.05], [6.6, 158.4], [3.8, 158.4]], () => grey, 32, 1)
    railing(steel, 6.5, 158.4, 1.15, 28, 32)
    for (let i = 0; i < 16; i++) strut(steel, at(i * 22.5, 6.35, 157.5), at(i * 22.5, 6.35, 158.1), 0.12)

    // Platform railings.
    PLATFORMS.slice(0, -1).forEach(([z, R]) => railing(steel, R - 0.35, z, 1.15, 28))
    // The openings under the widest platform, near its rim.
    const [wideZ, wideR] = PLATFORMS[1]
    for (let i = 0; i < 12; i++) {
      const deg = i * 30 + 15, r = wideR - 1.5, drop = (wideR - 0.4 - r) / (wideR - 0.4 - upperR(wideZ - PLATFORM_DEPTH))
      const z = wideZ - 1.1 - drop * (PLATFORM_DEPTH - 1.1)
      box(steel, deg, r, 0.55, 0.35, z - 0.1, z + 0.05)
    }

    // Ladder columns up the upper shaft: dense on the lower sections, four
    // on the top two.
    let foot = 158.5
    PLATFORMS.forEach(([z], section) => {
      const head = z - PLATFORM_DEPTH
      const columns = section < 4 ? 16 : 4
      for (let i = 0; i < columns; i++) {
        const deg = (i / columns) * 360 + 11
        strut(steel, at(deg, upperR(foot) + 0.07, foot), at(deg, upperR(head) + 0.07, head), 0.05)
        for (let h = foot + 0.5; h < head - 0.2; h += 0.95) box(steel, deg, upperR(h) + 0.17, 0.5, 0.34, h, h + 0.1)
      }
      foot = z
    })

    // Rod antennas: [platform, bearing, height, white lower half]. East-west
    // positions and heights measured; near or far side alternated.
    const RODS: [number, number, number, boolean?][] = [
      [4, 237, 4.9], [4, 315, 5.2], [4, 150, 5.8],
      [3, 239, 5.0], [3, 44, 2.0],
      [2, 244, 4.8, true], [2, 314, 5.2], [2, 205, 5.3], [2, 58, 5.0],
      [1, 245, 5.1], [1, 310, 4.6], [1, 210, 5.2], [1, 43, 5.2], [1, 115, 4.7],
    ]
    for (const [i, deg, h, pale] of RODS) {
      const [z, R] = PLATFORMS[i]
      const r = R - 0.75, base = at(deg, r, z), knee = at(deg, r, z + h * 0.4)
      strut(pale ? white : steel, base, knee, pale ? 0.26 : 0.16)
      strut(steel, knee, at(deg, r, z + h * 0.8), 0.16)
      strut(steel, at(deg, r, z + h * 0.8), at(deg, r, z + h), 0.11)
      for (let k = 0; k < 3; k++) strut(steel, add(base, toward(deg + k * 120), 0.55), at(deg, r, z + 1.1), 0.07)
      // Short cross-arms up the rod.
      for (let y = z + 1.8; y < z + h - 0.3; y += 0.8) strut(steel, add([0, 0, y], at(deg, r, 0), 1), add(at(deg, r, y), toward(deg + 90), 0.3), 0.04)
    }
    // The side boom on the westernmost rod of the second-widest platform.
    const [boomZ, boomR] = PLATFORMS[1]
    strut(steel, at(245, boomR - 0.75, boomZ + 2.6), at(262, boomR + 1.3, boomZ + 2.6), 0.07)

    // A dish on a tripod at bearing `deg`, facing outward or toward `aim`.
    const dish = (i: number, deg: number, r: number, lift: number, radius: number, face: Part, aim = deg) => {
      const z = PLATFORMS[i][0], c = at(deg, r, z + lift), out = toward(aim)
      drum(face, face === steel ? steel : grey, c, out, radius, radius * 0.75)
      const mast = add(at(deg, r, z), out, -radius * 0.55)
      strut(steel, mast, add(mast, [0, 0, 1], lift + radius * 0.4), 0.13)
      strut(steel, add(mast, [0, 0, 1], lift), add(c, out, -radius * 0.3), 0.1)
      for (let k = 0; k < 3; k++) strut(steel, add(mast, toward(aim + 60 + k * 120), 0.5), add(mast, [0, 0, 1], Math.min(0.9, lift)), 0.07)
    }
    // The small dishes on the lowest platform (2023-26 photos).
    dish(0, 237, 7.6, 1.55, 0.55, steel)
    dish(0, 218, 7.5, 1.5, 0.38, grey)
    dish(0, 113, 7.6, 1.45, 0.65, steel)
    dish(0, 181, 7.4, 0.8, 0.25, white)
    // A small dish on the third platform from the top.
    dish(2, 177, 9.4, 0.75, 0.42, grey)
    // The large drums of the 2020 close-up, on the north side (bearings estimated).
    dish(0, 2, 8.0, 2.0, 0.7, white, 5)
    dish(1, 46, 10.6, 2.0, 1.05, white, 18)
    dish(1, 46, 10.6, 3.9, 0.68, white, 18)
    dish(1, 285, 11.2, 1.8, 1.15, white, 325)
    box(grey, 285, 10.7, 1.5, 1.1, PLATFORMS[1][0] + 0.05, PLATFORMS[1][0] + 1.0)
    dish(1, 330, 4.6, 2.4, 0.35, white)
    // Panel antennas seen on the third platform.
    for (const deg of [330, 22, 96]) {
      const [z, R] = PLATFORMS[2]
      strut(steel, at(deg, R - 0.5, z), at(deg, R - 0.5, z + 2.6), 0.09)
      box(white, deg, R - 0.35, 0.4, 0.18, z + 1.4, z + 3.0)
    }

    // Roof platform: the white screen round its edge, cabinets and the crane base.
    const roofZ = PLATFORMS[5][0]
    lathe([[7.4, roofZ], [7.4, roofZ + 1.2], [7.25, roofZ + 1.2], [7.25, roofZ]], () => white, 40, 1)
    box(grey, 197, 6.0, 1.1, 0.8, roofZ + 0.9, roofZ + 1.9)
    box(white, 178, 5.2, 2.2, 1.4, roofZ, roofZ + 1.7)
    box(white, 178, 5.2, 1.0, 0.9, roofZ + 1.7, roofZ + 2.5)
    box(steel, 112, 5.2, 0.9, 0.9, roofZ + 1.1, roofZ + 2.1)
    railing(red, 3.5, 206.6, 1.0, 16, 24)

    // Mast: panel antennas in the lower section's white band, side arms in the
    // upper section's white bands, the rails on its two rings and the boom
    // beside the top mast.
    for (let i = 0; i < 8; i++)
      for (const [z, p] of [[211.1, i % 2 ? white : red], [214.3, i % 2 ? red : white]] as const) {
        const deg = i * 45 + 10
        box(p, deg, 2.2, 0.42, 0.22, z, z + 2.6)
        strut(steel, at(deg, 1.5, z + 1.3), at(deg, 2.15, z + 1.3), 0.06)
      }
    for (const [z0, z1] of [[225.2, 228.4], [235.4, 240.5]])
      for (let z = z0; z <= z1; z += 1.6)
        for (let i = 0; i < 6; i++) strut(white, at(i * 60 + 30, 1.35, z), at(i * 60 + 30, 2.95, z), 0.09)
    railing(steel, 3.8, 224.2, 1.0, 18, 24)
    railing(red, 2.6, 247.1, 0.7, 12, 24)
    strut(steel, at(270, 0.9, 251.0), at(270, 2.4, 251.0), 0.09)
    strut(steel, at(270, 2.4, 247.8), at(270, 2.4, 251.2), 0.09)
  }

  const used = [
    { part: white, material: { ...finish('hhturm-white', 0xf2efe8), floodlight: wash } },
    { part: grey, material: { ...finish('hhturm-upper-shaft', 0xbabfc1), floodlight: wash } },
    { part: glass, material: finish('glass', 0x53636f, 0.3) },
    { part: red, material: finish('hhturm-mast-red', 0xd8603f) },
    { part: lamps, material: finish('neon-obstruction-red', 0xe5382c) },
    { part: steel, material: finish('hhturm-steel', 0x565b61) },
  ].filter((p) => p.part.triangles > 0)
  const extras = { bearing: 0, elevation: 0, height: HEIGHT }
  if (low) return save(ID, NAME, used, extras, 5000)
  const triangles = used.reduce((n, p) => n + p.part.triangles, 0)
  const glb = writeGlb(NAME, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor', ...extras })
  if (triangles > 40000 || glb.length > 1_500_000) throw new Error(`detail over budget: ${triangles} triangles, ${glb.length} bytes`)
  const out = new URL(`../models/${ID}.detail.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(used.map((p) => `${p.material.name}: ${p.part.triangles}`).join(', '))
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
