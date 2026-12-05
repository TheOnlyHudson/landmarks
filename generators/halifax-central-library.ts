/**
 * Halifax Central Library, Spring Garden Road, Halifax (Schmidt Hammer
 * Lassen with Fowler Bauld & Mitchell, 2014) — original procedural geometry,
 * CC0-1.0.
 * bun generators/halifax-central-library.ts
 *
 * Writes models/halifax-central-library.glb (low) and .detail.glb (zoom 16:
 * mullion fins at 1.5 m, transoms, finer floor lines).
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground at
 * the anchor. Bearing 340: the outline (OSM way/122433025) runs at 160/70,
 * so model +y faces Spring Garden Road (north). The top box (OSM
 * way/971166353) runs along the west side and juts 5 m past the outline
 * over Spring Garden Road at the Queen Street corner, as in every photo. Anchor
 * -63.5752884, 44.6428536: the outline's area centroid.
 *
 * Identity (photos below):
 *  1. Four stacked glass boxes, each turned or shifted on the one below:
 *     the glazed ground storey, a two-storey box, the third box clad in a
 *     wine-red fritted glass band, and the long two-storey top box
 *     cantilevered out over the corner (Citobun, daryl_mitchell, Balou46).
 *  2. The sloped glass skylight on the third box's roof, the planted roof
 *     terraces, and the dark soffits under the overhangs.
 *
 * Plan and heights: OSM's parts, as mapped (ways 1104740883 0-4.45,
 * 971166352 4.45-14.7, 971166350 14.7-20, 971166351 the skylight 19.7-23.7,
 * 971166353 20-28.5), all raised 1.5 m: the site falls about 2.5 m from
 * Spring Garden Road (north) to the south, and OSM's heights read from the
 * street, so y = 0 is the south edge's ground (tools/terrain.ts grid).
 * Checked against Citobun's front photo: the five storeys and the top box's
 * underside at about 21 m above the street agree.
 *
 * Colour, from daylight photos pulled to the palette: the glass a light
 * sky-blue `window-2` #9fb9cc, the red box `window-3` #8e5468 (sampled
 * #853938-#b03e3f in OSM, a muted wine in photos), pale mullions #c9ced3,
 * dark gravel roofs and soffits #7f7e7a, green roofs #8f9a6c; the skylight
 * `glass`. Night: every glass wall glows (the library is lit through to the
 * top), the skylight stays dark.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Halifax central library Oct2014 front.jpg, Oct2014 side.jpg, Oct2014
 *    plaza.jpg, June 2015.jpg, Halifax Central Library intersection.JPG,
 *    Citobun, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Halifax_central_library_Oct2014_front.jpg
 *  - Halifax Central Library Exterior 1 (27096128697).jpg and 2, daryl_mitchell, CC BY-SA 2.0
 *  - CA-halifax-library-aussen.jpg, Balou46, CC BY-SA 4.0
 *  - Halifax Central Library snow.jpg, Quintin Soloviev, CC BY 4.0
 *  - Halifax Library (31534849201).jpg, Sharon VanderKaay, CC BY 2.0
 * OSM way/122433025 and parts (ODbL). Facts: Wikipedia "Halifax Central
 * Library". No look-only sources. No commercial imagery.
 *
 * Fix pass: the skylight stands on the red box's roof (its walls began
 * 0.3 m under it, at OSM's min_height, and floated); floor lines,
 * mullions and transoms are solid bars 0.16 m (fins 0.22 m) clear of the
 * glass instead of flat strips 6 cm off it, which flickered.
 *
 * Doubts: the frit pattern (a mixed field of clear and red panes) is drawn
 * as a uniform red band; the boxes' inner floor plates are not modelled
 * (the glass is opaque window); OSM's heights are used as mapped. The detail
 * model is below the requested 8k triangles (3.3k): the form is five boxes,
 * and more glazing bars would only shimmer.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, windowVariant } from './palette'
import { triangulate } from './chi-aon-center'

type XY = [number, number]
type Row = [number, number, number, string, number, number, XY[]]
const LNG = -63.5752884, LAT = 44.6428536, BEARING = 340
const LIFT = 1.5 // every OSM height raised by the site's fall to the south (see header)

const PARTS: Row[] = [
  [1104740883, 4.45, 0, 'flat', 0, 0, [[22.13, 30.41], [18.31, 30.34], [16.44, 30.33], [-9.78, 30.06], [-19.27, 30.01], [-20.25, 2.97], [-20.59, -6.46], [-21.61, -34.5], [16.08, -34.77], [21.97, -34.81]]],
  [971166352, 14.7, 4.45, 'flat', 0, 0, [[-9.94, 33.25], [-21.97, 33.11], [-21.85, 29.82], [-20.59, -6.46], [-19.62, -31.51], [-7.35, -31.65], [19.19, -31.93], [16.44, 30.33], [16.25, 33.48]]],
  [971166350, 20, 14.7, 'flat', 0, 0, [[18.31, 30.34], [16.44, 30.33], [8.29, 30.25], [-9.78, 30.06], [-19.27, 30.01], [-20.25, 2.97], [-20.59, -6.46], [-21.61, -34.5], [16.08, -34.77]]],
  [971166351, 23.71, 19.7, 'skillion', 3.43, 69, [[-6.45, 14.61], [-5.28, -20.71], [1.93, -20.49], [0.76, 14.82]]],
  [971166353, 28.54, 20, 'flat', 0, 0, [[-10.22, 38.78], [-22.15, 38.12], [-21.97, 33.11], [-21.85, 29.82], [-20.59, -6.46], [-19.62, -31.51], [-7.35, -31.65], [-9.78, 30.06]]],
]


type K = { D: boolean; glass: Part; red: Part; frame: Part; roof: Part; green: Part; sky: Part; frit: Part }

/** Glass walls of a box from z0 to z1, with pale floor lines and mullions. */
function box(K: K, r: XY[], z0: number, z1: number, wall: Part, storey: number) {
  const n = r.length
  for (let i = 0; i < n; i++) {
    const a = r[i], b = r[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 0.05) continue
    wall.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
    const nr: XY = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L], o = 0.06
    const P = (s: number, z: number, d = o): V3 => [a[0] + ((b[0] - a[0]) * s) / L + nr[0] * d, a[1] + ((b[1] - a[1]) * s) / L + nr[1] * d, z]
    // Every frame member is a solid bar standing clear of the glass (a
    // flat strip a few centimetres off it flickers): its face, and its
    // sides back to the glass.
    const bar = (s0: number, s1: number, b0: number, b1: number, d: number, vertical: boolean) => {
      K.frame.quad(P(s0, b0, d), P(s1, b0, d), P(s1, b1, d), P(s0, b1, d))
      if (vertical) {
        K.frame.quad(P(s1, b0, d), P(s1, b0, 0), P(s1, b1, 0), P(s1, b1, d))
        K.frame.quad(P(s0, b0, 0), P(s0, b0, d), P(s0, b1, d), P(s0, b1, 0))
      } else {
        K.frame.quad(P(s0, b1, d), P(s1, b1, d), P(s1, b1, 0), P(s0, b1, 0))
        K.frame.quad(P(s0, b0, 0), P(s1, b0, 0), P(s1, b0, d), P(s0, b0, d))
      }
    }
    // floor lines (one per storey) and the top and bottom edges, bold
    // (no bottom line on the ground storey: on the uphill side it would be
    // a buried ledge)
    const lines: number[] = z0 > 0 ? [z0 + 0.15, z1 - 0.25] : [z1 - 0.25]
    for (let z = z0 + storey; z < z1 - 1; z += storey) lines.push(z)
    for (const z of lines) bar(0, L, z, z + (K.D ? 0.3 : 0.4), 0.16, false)
    // mullions: shallow aluminium fins in the detail model
    const step = K.D ? 1.5 : 3.0
    const m = Math.max(1, Math.round(L / step))
    for (let k = 1; k < m; k++) {
      const s = (L * k) / m, w = K.D ? 0.06 : 0.12
      bar(s - w, s + w, z0, z1, K.D ? 0.22 : 0.16, true)
    }
    // detail: a transom at mid-storey
    if (K.D) for (let z = z0 + storey / 2; z < z1 - 0.5; z += storey) bar(0, L, z, z + 0.1, 0.16, false)
  }
}
function capAt(p: Part, r: XY[], z: number, up: boolean) {
  for (const [i, j, k] of triangulate(r)) {
    const A: V3 = [r[i][0], r[i][1], z], B: V3 = [r[j][0], r[j][1], z], C: V3 = [r[k][0], r[k][1], z]
    if (up) p.tri(A, B, C); else p.tri(A, C, B)
  }
}

const K0frit = () => new Part()
function build(D: boolean): Array<{ part: Part; material: MaterialSpec }> {
  const K: K = { D, glass: new Part(), red: new Part(), frame: new Part(), roof: new Part(), green: new Part(), sky: new Part(), frit: K0frit() }
  const get = (id: number) => PARTS.find((p) => p[0] === id)!
  const [, h0, , , , , ground] = get(1104740883)
  const [, h1, m1, , , , second] = get(971166352)
  const [, h2, m2, , , , red] = get(971166350)
  const [, h3, m3, , rh3, , sky] = get(971166351)
  const [, h4, m4, , , , top] = get(971166353)
  // The ground storey from y = 0 (it sinks into the rise to Spring Garden Road).
  box(K, ground, 0, h0 + LIFT, K.glass, 9)
  capAt(K.green, ground, h0 + LIFT, true)
  // The second box, 4.45-14.7 (two storeys), its roof planted where exposed.
  box(K, second, m1 + LIFT, h1 + LIFT, K.glass, 5.1)
  capAt(K.green, second, h1 + LIFT, true)
  capAt(K.roof, second, m1 + LIFT, false)
  // The third box: the fritted, wine-red tinted glass band (photos).
  box(K, red, m2 + LIFT, h2 + LIFT, K.red, 9)
  capAt(K.roof, red, h2 + LIFT, true)
  capAt(K.roof, red, m2 + LIFT, false)
  // The top box, cantilevered over Spring Garden Road, two storeys of clear glass.
  box(K, top, m4 + LIFT, h4 + LIFT, K.glass, 4.3)
  capAt(K.roof, top, h4 + LIFT, true)
  capAt(K.roof, top, m4 + LIFT, false)
  // The sloped glass skylight on the third box's roof (OSM skillion, 3.4 m).
  {
    const z0 = h2 + LIFT, z1 = h3 + LIFT // standing on the red box's roof
    const xs = sky.map((q) => q[0]), lo = Math.min(...xs), hi = Math.max(...xs)
    const zt = (q: XY) => z1 - (rh3 * (q[0] - lo)) / (hi - lo)
    for (let i = 0; i < sky.length; i++) {
      const a = sky[i], b = sky[(i + 1) % sky.length]
      K.frame.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], zt(b)], [a[0], a[1], zt(a)])
    }
    for (const [i, j, k] of triangulate(sky)) K.sky.tri([sky[i][0], sky[i][1], zt(sky[i])], [sky[j][0], sky[j][1], zt(sky[j])], [sky[k][0], sky[k][1], zt(sky[k])])
  }
  return [
    { part: K.glass, material: windowVariant(2, 0x9fb9cc) },
    { part: K.red, material: windowVariant(3, 0x8e5468) },
    { part: K.frame, material: finish('mullion', 0xc9ced3, 0.5) },
    { part: K.roof, material: finish('roof-gravel', 0x7f7e7a) },
    { part: K.green, material: finish('green-roof', 0x8f9a6c) },
    { part: K.sky, material: { name: 'glass', color: 0xa4c4d9, roughness: 0.24 } },
  ]
}

async function write(D: boolean) {
  const parts = build(D).filter((p) => p.part.triangles > 0)
  const tris = parts.reduce((t, p) => t + p.part.triangles, 0)
  if (tris > (D ? 40000 : 4500)) throw new Error(`triangles ${tris}`)
  const glb = writeGlb('Halifax Central Library', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: BEARING, elevation: 0, height: 30.0, anchor: [LNG, LAT] })
  const f = `halifax-central-library${D ? '.detail' : ''}.glb`
  await Bun.write(new URL(`../models/${f}`, import.meta.url).pathname, glb)
  console.log(`models/${f}: ${tris} triangles, ${glb.length} bytes`)
}
await write(false)
await write(true)
