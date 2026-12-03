/**
 * Pyramid of the Sun, Teotihuacan — procedural, CC0-1.0.
 *
 *   bun generators/teotihuacan-pyramid-of-the-sun.ts
 *
 * Writes models/teotihuacan-pyramid-of-the-sun.glb (low) and
 * models/teotihuacan-pyramid-of-the-sun.detail.glb.
 *
 * Scope: the pyramid's four sloped bodies and top platform, the narrow
 * terraces with their dark vertical risers, the west stairway with its
 * landings, and the stepped platform in front of the west face (OSM parts
 * 3373256, 3373260, 3373274). Not the Avenue of the Dead, the plaza, or the
 * other pyramids.
 *
 * Frame: origin at the centroid of the tier outlines (OSM relations
 * 3373275–3373278, -98.8435408 E 19.6924073 N), turned to bearing 15.5 (the
 * Teotihuacan grid; OSM roof:direction 15.5/105.5/195.5/285.5). Model -x
 * is the west face with the stair.
 *
 * Evidence
 *  - OSM (OSM API, 2026-11): relation/3373254 (outline 225 × 222 m with the
 *    west projection), tier parts 3373276 (0–16.25 m, 168.8 m at its top),
 *    3373275 (to 32.5, 112.6 m), 3373277 (to 48.75, 63.3 m), 3373278 (to
 *    61 m, 37.3 m), way/251373327 (pyramidal top to 65 m); the west front
 *    platform 3373256/3373274/3373260 (4, 8, 12 m).
 *  - Published (Wikipedia "Pyramid of the Sun"; INAH): base about 225 m,
 *    height 65 m (71 m with the lost temple), west-facing stair, five bodies
 *    after the 1905–10 Batres reconstruction.
 *  - Photos (Wikimedia Commons):
 *    1 "Teotihuacan Pyramid of the Sun (15867895603).jpg", Gary Todd, CC0 —
 *      the west front square on: stair, landings, terraces' dark risers;
 *    2 "Teotihuacan Sun Front.jpg", Malkowo, CC BY 4.0 — west front with
 *      the front platform;
 *    3 "Teotihuacan Pyramid of the sun from the front.jpg",
 *      HighVibrationStation, CC BY-SA 4.0 — the lower stairs and platform;
 *    4 "Pyramid of the Sun, Teotihuacan, from path to parking lot.jpg",
 *      Daniel Case, CC BY-SA 3.0 — side profile from the south-east;
 *    5 "Teotihuacan Pyramid of the sun 5.jpg", Polimerek, CC BY-SA 3.0 —
 *      the north-west corner from the Avenue: tier profile;
 *    6 "Teotihuacan Pyramid of the Sun (9783151562).jpg", Gary Todd, CC0 —
 *      the north side across the wall.
 *  - Colours from 1, 2, 5: grey-brown volcanic stone #8f877b–#a39a8c, the
 *    risers and stairs darker; pulled light.
 * Measured (OSM): tier heights and widths, bearing, front platform.
 * Estimated (photos 1, 4, 5): terrace ledges 8, 6, 5 and 3 m deep with
 *   1.6–3.2 m near-vertical dark risers; stair widths (14 m on the lower
 *   bodies, 8 m above); top platform 28 m.
 * Simplified: the rough stone is drawn as horizontal courses (1.6 m low,
 *   1.1 m detail) in two stone tones with a small lip, jittered in the detail
 *   model; the stair landings are raised platforms on each terrace; the
 *   front platform is three plain stepped blocks.
 * Terrain: the site is a level plaza in the photos; see Fixes.
 * Look-only: none.
 * Doubts: the east and south faces are less photographed; drawn like the
 *   north. The lower stair's split flights are simplified to one flight.
 *
 * Fixes (2026-12 sweep):
 *  - The map's ground: Mapterhorn is z12 only here (about 18 m a pixel, a
 *    global DEM) and it holds a blurred copy of the pyramid itself, a 55 m
 *    mound that spills past the footprint (`terrain.ts grid -98.8435408
 *    19.6924073 140 10 --bearing 15.5 --zoom 12`): the ground just outside
 *    reads 7-10 m on the west front but 1-2 m on the east. The real plaza
 *    is level (photos 1-3). The map puts y = 0 on the low east side, so the
 *    west foot, the front platform and the first flight sank up to 8.5 m
 *    (8431 of 17243 m² of visible tops under the ground). Elevation stays
 *    0. As at havana-capitolio, the pyramid stands LIFT = 8.8 m up on a
 *    plain stone plinth that carries the base's, the front platform's and
 *    the first flight's outlines down to y = 0; on the map it is in the
 *    ground on the west and shows as a plain base up to about 7 m on the
 *    east. Heights in this file are above the plaza (the plinth's top). If
 *    the map gets a finer DEM here, LIFT should go back to 0.
 *  - The landings' terrace-stone tops were 0.02 m slabs on the platform
 *    blocks and flickered; each is now one top, a platform-stone border
 *    round a terrace-stone field. The flights up the front platform ended
 *    with their last riser on the next level's lip face (the detail's
 *    flicker); they now run up to that face.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { annulus, box, crect, extrude, fan, prism, quadN, saveLods, triN, type Mat, type XY } from './chichen-itza-el-castillo'

// tiers: [z top, half width at the foot of the talud]; OSM 3373276/75/77/78
const Z = [0, 16.25, 32.5, 48.75, 61, 65]
const B = [112.5, 84.4, 56.3, 31.6, 18.6, 14.0] // B[k] = foot of tier k; B[5] = top platform (photo 4: 28 m)
const LEDGES = [8, 6, 5, 3] // terrace depth above each body (photo 4)
const RISERS = [1.6, 2.2, 3.2, 2.6] // the dark near-vertical riser under each terrace (photos 1, 4)
/** How far the pyramid stands above y = 0 on its plinth (see Fixes: the map's ground). */
const LIFT = 8.8

/** Deterministic jitter for the rough stone. */
function rnd(a: number, b: number) {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453
  return s - Math.floor(s) - 0.5
}

function build(detail: boolean): Mat[] {
  const stone = new Part() // the sloped bodies (alternate courses)
  const stone2 = new Part() // the other courses, a shade darker
  const ledge = new Part() // terraces and the top platform
  const riser = new Part() // the dark near-vertical risers under each terrace
  const stair = new Part() // west stairway and front platform stairs
  const plat = new Part() // the front platform walls

  // ---- the bodies
  for (let k = 0; k < 5; k++) {
    const z0 = Z[k], z1 = Z[k + 1]
    const top = k < 4 ? B[k + 1] + LEDGES[k] : B[5]
    const zt = k < 4 ? z1 - RISERS[k] : z1
    const r0 = crect(0, 0, B[k], B[k], z0), r1 = crect(0, 0, top, top, zt)
    // the talud as horizontal courses: each course a sloped band set a
    // little out over the one above (a 0.15 m lip), alternating two stone
    // tones, so the face reads as coursed rough stone at phone size
    {
      const ch = detail ? 1.1 : 1.6
      const nc = Math.max(2, Math.round((zt - z0) / ch))
      const lip = 0.15
      for (let c = 0; c < nc; c++) {
        const ta = c / nc, tb = (c + 1) / nc
        const za = z0 + (zt - z0) * ta, zb = z0 + (zt - z0) * tb
        const wa = B[k] + (top - B[k]) * ta, wb = B[k] + (top - B[k]) * tb
        const part = c % 2 ? stone2 : stone
        const lo = crect(0, 0, wa, wa, za), hi = crect(0, 0, wb + (c < nc - 1 ? lip : 0), wb + (c < nc - 1 ? lip : 0), zb)
        if (!detail) part.loft([lo, hi])
        else {
          // rough stone: each course's face split along its length, the
          // inner points pushed in and out a little
          for (let f = 0; f < 4; f++) {
            const a0 = lo[f], a1 = lo[(f + 1) % 4], b0 = hi[f], b1 = hi[(f + 1) % 4]
            const nu = Math.max(4, Math.round((2 * wa) / 10))
            const P = (i: number, t: number): V3 => {
              const s = i / nu
              const p: V3 = [a0[0] + (a1[0] - a0[0]) * s, a0[1] + (a1[1] - a0[1]) * s, za]
              const q: V3 = [b0[0] + (b1[0] - b0[0]) * s, b0[1] + (b1[1] - b0[1]) * s, zb]
              const r: V3 = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t]
              if (t > 0 && t < 1 && i > 0 && i < nu) {
                const d = 0.3 * rnd(f * 1000 + k * 100 + c * 7 + i, c)
                const ox = Math.abs(r[0]) > Math.abs(r[1]) ? Math.sign(r[0]) : 0, oy = ox ? 0 : Math.sign(r[1])
                r[0] += ox * d; r[1] += oy * d
              }
              return r
            }
            for (let i = 0; i < nu; i++) {
              part.quad(P(i, 0), P(i + 1, 0), P(i + 1, 0.5), P(i, 0.5))
              part.quad(P(i, 0.5), P(i + 1, 0.5), P(i + 1, 1), P(i, 1))
            }
          }
        }
        if (c < nc - 1) {
          // the lip's top, back to the next course's foot
          const inner = crect(0, 0, wb, wb, zb)
          for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; ledge.quad(hi[i], hi[j], inner[j], inner[i]) }
        }
      }
    }
    if (k < 4) {
      const r2 = crect(0, 0, top, top, z1), r3 = crect(0, 0, B[k + 1], B[k + 1], z1)
      // riser leans in a little
      const r1b = crect(0, 0, top, top, zt), r2b = crect(0, 0, top - 0.25, top - 0.25, z1)
      riser.loft([r1b, r2b])
      void r2
      annulus(ledge, r2b, r3)
    } else fan(ledge, r1, true)
  }

  // ---- the front platform before the west face: three stepped blocks
  // (OSM 3373256 4 m, 3373274 8 m, 3373260 12 m), walls in dark stone
  const FP: [number, number, number, number][] = [[-118.5, 24, 0, 4], [-114, 18.5, 4, 8], [-110, 13, 8, 12]]
  for (const [x0, hy, z0, z1] of FP) {
    const x1 = -80 // runs back into the lower body
    // walls
    const r0 = crect((x0 + x1) / 2, 0, (x1 - x0) / 2, hy, z0), r1 = crect((x0 + x1) / 2, 0, (x1 - x0) / 2, hy, z1 - 0.5)
    const r2 = crect((x0 + x1) / 2, 0, (x1 - x0) / 2 + 0.3, hy + 0.3, z1 - 0.5), r3 = crect((x0 + x1) / 2, 0, (x1 - x0) / 2 + 0.3, hy + 0.3, z1)
    plat.loft([r0, r1])
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; plat.quad(r1[i], r1[j], r2[j], r2[i]) }
    plat.loft([r2, r3])
    fan(ledge, r3, true)
  }

  // ---- stairs: flights up the west side, each landing on a terrace
  const flight = (aFoot: number, zFoot: number, aTop: number, zTop: number, hw: number, n: number) => {
    // a: x position (negative, west), cheeks 0.9 m wide either side
    const P = (a: number, s: number, z: number): V3 => [a, s, z]
    const out: V3 = [-1, 0, 0]
    if (n > 0) {
      for (let s = 0; s < n; s++) {
        const a0 = aFoot + ((aTop - aFoot) * s) / n, a1 = aFoot + ((aTop - aFoot) * (s + 1)) / n
        const z0 = zFoot + ((zTop - zFoot) * s) / n, z1 = zFoot + ((zTop - zFoot) * (s + 1)) / n
        quadN(stair, P(a0, -hw, z0), P(a0, hw, z0), P(a0, hw, z1), P(a0, -hw, z1), out)
        quadN(ledge, P(a0, -hw, z1), P(a0, hw, z1), P(a1, hw, z1), P(a1, -hw, z1), [0, 0, 1])
      }
    } else quadN(stair, P(aFoot, -hw, zFoot), P(aFoot, hw, zFoot), P(aTop, hw, zTop), P(aTop, -hw, zTop), [-(zTop - zFoot), 0, aTop - aFoot])
    // cheeks: sloped tops 0.4 m over the stair line, sides down to the talud
    for (const sg of [-1, 1]) {
      const i0 = sg * hw, i1 = sg * (hw + 0.9)
      const zLow = Math.max(0, zFoot - 3)
      quadN(riser, P(aFoot, i0, zFoot + 0.4), P(aFoot, i1, zFoot + 0.4), P(aTop, i1, zTop + 0.4), P(aTop, i0, zTop + 0.4), [-(zTop - zFoot), 0, aTop - aFoot])
      quadN(riser, P(aFoot, i1, zLow), P(aFoot, i1, zFoot + 0.4), P(aTop, i1, zTop + 0.4), P(aTop, i1, Math.max(0, zTop - 3)), [0, sg, 0])
      quadN(riser, P(aFoot, i0, zLow), P(aFoot, i1, zLow), P(aFoot, i1, zFoot + 0.4), P(aFoot, i0, zFoot + 0.4), out)
      triN(riser, P(aFoot, i0, zFoot), P(aTop, i0, zTop + 0.4), P(aFoot, i0, zFoot + 0.4), [0, -sg, 0])
      triN(riser, P(aFoot, i0, zFoot), P(aTop, i0, zTop), P(aTop, i0, zTop + 0.4), [0, -sg, 0])
    }
  }
  const st = (h: number) => (detail ? Math.round(h / 0.3) : Math.max(4, Math.round(h / 1.2)))
  // front platform's broad stair from the plaza to its first level, then up the levels
  flight(-125, 0, -118.5, 4, 11, st(4))
  // each up to the face of the next level's lip (0.3 m out), so its last
  // riser doesn't lie on the lip's face
  flight(-118.2, 4, -114.3, 8, 8, st(4))
  flight(-113.7, 8, -110.3, 12, 6, st(4))
  // the lower body: from the platform top to the first terrace
  flight(-B[1] - LEDGES[0] - 3.2, 12, -B[1] - LEDGES[0] + 0.3, Z[1], 7, st(4.25))
  // bodies two to four, each from the terrace below to the next terrace
  for (let k = 1; k < 4; k++) {
    const hw = k === 1 ? 7 : 4
    flight(-B[k] - 0.4, Z[k], -(B[k + 1] + LEDGES[k]) + 0.3, Z[k + 1], hw, st(Z[k + 1] - Z[k]))
  }
  flight(-B[4] - 0.4, Z[4], -B[5] + 0.3, Z[5], 4, st(4))
  // landings: a raised platform on each terrace where one flight ends and
  // the next begins (photos 1, 3)
  for (let k = 1; k < 5; k++) {
    const xa = -(B[k] + (k < 5 ? LEDGES[k - 1] : 0)) + 0.2, xb = -B[k] + 0.2
    const hw = (k === 1 ? 7 : 4.5) + 2.2
    // walls, then the top: a platform-stone border round a terrace-stone
    // field in one plane (they had been stacked 0.02 m apart)
    prism(plat, [crect((xa + xb) / 2, 0, (xb - xa) / 2, hw, Z[k]), crect((xa + xb) / 2, 0, (xb - xa) / 2, hw, Z[k] + 0.7)], false)
    const o = crect((xa + xb) / 2, 0, (xb - xa) / 2, hw, Z[k] + 0.7), i = crect((xa + 0.2 + xb) / 2, 0, (xb - xa - 0.2) / 2, hw - 0.2, Z[k] + 0.7)
    annulus(plat, o, i)
    fan(ledge, i, true)
  }
  // a small cap on the top platform's centre (the restored temple base)
  box(ledge, -4, 4, -4, 4, Z[5], Z[5] + 0.4)

  // ---- the plinth for the map's ground (see Fixes): everything above is
  // lifted by LIFT, and plain walls carry the base's, the front platform's
  // and the first flight's outlines down to y = 0. No tops: what stands on
  // them covers them.
  for (const p of [stone, stone2, ledge, riser, stair, plat]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT
  const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  extrude(plat, rect(-B[0], B[0], -B[0], B[0]), 0, LIFT, false, false)
  extrude(plat, rect(FP[0][0], -100, -FP[0][1], FP[0][1]), 0, LIFT, false, false)
  extrude(plat, rect(-125, -117, -11.9, 11.9), 0, LIFT, false, false)

  return [
    { part: stone, material: finish('sun-pyramid-stone', 0xa9a397) },
    { part: ledge, material: finish('sun-pyramid-terrace', 0xbcb6a9) },
    { part: riser, material: finish('sun-pyramid-riser', 0x6f695f) },
    { part: stair, material: finish('sun-pyramid-stair', 0x756e63) },
    { part: plat, material: finish('sun-pyramid-platform', 0x8f887d) },
    { part: stone2, material: finish('sun-pyramid-stone-2', 0x9d978b) },
  ]
}

if (import.meta.main) {
  const extras = { bearing: 15.5, osm: 'relation/3373254' }
  await saveLods('teotihuacan-pyramid-of-the-sun', 'Pyramid of the Sun', build(false), build(true), extras, 5000)
}
