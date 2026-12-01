/**
 * Jacques Cartier Bridge / Pont Jacques-Cartier (1930; Philip Louis
 * Pratley, built by Dominion Bridge), Montréal – Île Sainte-Hélène –
 * Longueuil — procedural, CC0-1.0, no textures.
 * bun generators/montreal-jacques-cartier-bridge.ts
 *
 * One model for the whole structure inside the OSM `man_made=bridge`
 * outline way/1208000499 (2.84 km along the roadway from Avenue De Lorimier
 * to Rue Saint-Charles in Longueuil): the green steel cantilever over the
 * main channel — two anchor arms, two cantilever arms and the suspended
 * span between them, the deck carried on the bottom chords and the top
 * chords sweeping up to the four peaks with their ornamental finials —
 * and the deck-truss viaducts on stone and concrete piers that carry the
 * roadway over Montréal and on across Île Sainte-Hélène, La Ronde and the
 * Le Moyne channel to Longueuil; the walkways on both sides; the Pavillon
 * under the deck at the Parc Jean-Drapeau interchange with its four corner
 * towers. The roadway
 * (five lanes) is the map's: nothing here draws a road surface.
 *
 * Frame: x east, y north, z up, metres; origin at the centroid of the
 * outline (45.5221063, -73.5376099), bearing 0; z = 0 is the main
 * channel's water (Mapterhorn reads it at 5.8 m). The bridge follows the
 * OSM roadway's centre line, curve and all; s is the distance along it
 * from the Montréal end.
 *
 * Two levels of detail from one description:
 * - low (≤ 6,500 triangles): the main span's trusses with every panel's
 *   chords, posts and diagonals as bold members (about 2 m, drawn heavier
 *   than the real ones so they read at phone size), the top struts, the
 *   finials; the viaducts' deck trusses as solid fascias; every pier; the
 *   walkways; lamps;
 * - detail (≤ 40,000): the same with the viaduct trusses opened into
 *   chords, posts and diagonals, the main trusses' sub-struts, top lateral
 *   X-bracing and portal frames, the floor's cross girders, railings and
 *   lamp standards.
 *
 * Sources:
 * - OSM (© OpenStreetMap contributors, ODbL): the outline way/1208000499;
 *   the roadway ways 420427004, 1208000512, 426646175, 426646173,
 *   426646174, 1208000505, 1208000504, 1208000503, 1208000502 (centre
 *   line); the cycleway 426366140 / 852435428 and the east walk on the
 *   two sides.
 * - Published (Wikipedia "Jacques Cartier Bridge"; Jacques Cartier and
 *   Champlain Bridges Inc.): 2,765 m long (3,425.6 m with approaches); main
 *   span 334 m; 104 m high; clearance 47.2 m at mid-span; 23.1 m wide;
 *   40 spans; four 3 m ornamental finials at the four high points; a
 *   Warren truss span over the east channel raised to 36.6 m clearance in
 *   1957–58; "Living Connections" LED lighting of the structure since
 *   2017, 2,807 luminaires, a colour for each day.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   "Pont Jacques-Cartier, Montréal, south view from Plage de l'Horloge
 *   20170410" (DXR, CC BY-SA 4.0; the whole main span and the viaduct
 *   over La Ronde side-on: span layout, pier positions, profile);
 *   "Montreal - Pont Jacques-Cartier - Panorama - panoramio" (giggel, CC BY
 *   3.0; the cantilever from the Old Port: peaks, anchor and cantilever
 *   arms, suspended span, truss pattern, the deck truss beyond);
 *   "Pont Jacques Cartier, Montreal" (Ajmir Kandola, CC BY-SA 4.0; the
 *   main pier in the water and the truss from below, colour);
 *   "Pont Jacques Cartier @ Old Port (30414279925)" (Guilhem Vellut, CC BY
 *   2.0) and "Pont Jacques-Cartier (7663898058)" (Matias Garabedian, CC
 *   BY-SA 2.0): the profile from upstream;
 *   "Montréal, Pont Jacques-Cartier & Avenue De Lorimier" (Chicoutimi, CC
 *   BY-SA 3.0) and "Pont Jacques-Cartier 02", "03" (Jeangagnon, CC BY-SA
 *   3.0): the Montréal viaduct's deck trusses and stone piers;
 *   "Pont Jacques-Cartier 12"–"19" (Jeangagnon, CC BY-SA 3.0): on the
 *   deck, the walkways inside the main trusses, the members;
 *   "Montréal Pont Jacques-Cartier en 2017" (Pierre André, CC BY-SA 4.0;
 *   the viaduct over the Le Moyne channel);
 *   "La Ronde, le pont Jacques-Cartier, l'île Notre-Dame et l'île
 *   Sainte-Hélène, 1967" (Jean-Marie Brochu, CC BY-SA 4.0; the southern
 *   viaduct from above);
 *   night: "Jacques Cartier Bridge at Night" (Smillerjr3, CC BY-SA 4.0;
 *   the trusses lit green, the piers lit warm), "Pont Jacques-Cartier
 *   illuminé-2024-04-19" (Veillg1, CC0; lit blue).
 * - Measured on the panoramas (scaled by the 334 m main span): the anchor
 *   arms about 128 m; the cantilever arms about 103 m and the suspended
 *   span about 128 m; the trusses about 54 m over the deck at the peaks
 *   (104 m over the water, published), about 17 m over the suspended span
 *   and about 8 m at the anchor ends; panels about 16–17 m; the deck
 *   trusses about 7.5 m deep.
 * - Estimated: the roadway profile (no `ele` on the OSM ways): 19.5 m over
 *   the water at the Montréal end (on the ground at De Lorimier), rising
 *   to 50 m at the main piers and 52 m at mid-span (47.2 m clearance plus
 *   the floor), 47.5 m at the island anchor pier, about 40 m over the
 *   island at the Parc Jean-Drapeau interchange, a rise to 40 m over the
 *   narrow channel at s ≈ 2,320 m taken for the raised east-channel span,
 *   and down to 19.5 m at Rue Saint-Charles; the main piers at s = 880 and
 *   1,214 m (P1 on the Montréal bank, P2 in the channel, as the photos
 *   show), the anchor piers at 752 and 1,342 m; the viaduct piers evenly
 *   spaced (62.7 m on the Montréal side, about 68 m to Longueuil) to make
 *   up the published 40 spans; the trusses 22 m apart (published width).
 * - Colour: the steel is a light sage green in daylight photos (sampled
 *   #8db3a1 to #6f9a8a), drawn #86ae9c; the piers weathered grey-beige
 *   concrete and stone, drawn #b9b0a2.
 * - Ground: Mapterhorn z15 along the centre line and 12 m either side of
 *   it every 20 m, less the main channel's water (GROUND_* below); piers
 *   stand on it vertex by vertex, and the viaduct trusses get shallower
 *   where the deck comes down to the ground at both ends.
 *
 * Night: the main span's trusses carry the coloured LED lighting, drawn as
 * a `neon` material in the steel's own green (the default colour of the
 * Living Connections calendar); the piers are floodlit (_FLOODLIGHT); lamp
 * standards along both walkways (`lamp`).
 *
 * Joints: the main and anchor piers' caps meet the bottom chords; the
 * viaduct trusses have a panel point over every pier, so their bottom
 * chords bear on the caps; no truss is drawn where the deck lies on the
 * ground at the ends (its bottom chord stood above the road there); the
 * main floor's soffit stops at the chords' inner faces (it was stacked on
 * their undersides); the low model's viaduct soffit spans between the
 * fascias, which rise to the floor's top; the low lamp heads sit on posts.
 * The Pavillon stands on the island's ground (13 m over the channel), clear
 * of the deck: its corner towers stand by the interchange ramps, which
 * aren't drawn.
 *
 * Doubts: the roadway heights are estimated, and the map draws its
 * roadway from OSM, which carries no `ele` on these ways, so the map's
 * deck may sit off the model's trusses until the ways are tagged (see
 * docs/bridge-heights.md); the southern viaduct's span lengths and the
 * position and form of the raised east-channel span are estimated from
 * distant photos; the ramps of the island interchange (separate bridge
 * ways inside the outline) are not drawn with their own piers; the
 * Pavillon's height (4 levels, 13 m) and its towers' (8 m over the deck)
 * are estimated; the web
 * pattern is simplified to posts and single diagonals.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { finish, PALETTE } from './palette'
import { face, bead, piecewise } from './bridge-kit'
import { member } from './brisbane-story-bridge'
import { triangulate } from './chi-aon-center'

export const ID = 'montreal-jacques-cartier-bridge'
type XY = [number, number]

// Roadway centre line (OSM way/420427004 and on to way/1208000502), in this frame.
const LINE: XY[] = [[-1314.7,395.4],[-1280.6,373.6],[-1274.2,369.8],[-1267.7,366.2],[-1261,362.8],[-1254.2,359.8],[-1247.3,357],[-1239.8,354.2],[-1117.8,308.7],[-1076.2,293.1],[-1067.4,289.8],[-1061,287.3],[-1054.6,284.6],[-1049.3,282.3],[-1043.3,279],[-1036.8,274.9],[-1031.1,271.2],[-976.5,234.8],[-890.4,177.7],[-751.1,85.1],[-744.8,81.1],[-738.3,77.4],[-731.8,73.9],[-725.1,70.6],[-718.2,67.6],[-711.3,64.9],[-704.3,62.4],[-697.2,60.2],[-692,58.8],[-687.3,57.6],[-568.4,27.2],[-285.9,-46.5],[-34.6,-107.8],[67.2,-133.6],[96.7,-141.1],[109.7,-144.3],[120.9,-147],[130.1,-148.9],[138.7,-150.5],[145.7,-151.7],[151.8,-152.6],[158.1,-153.5],[165.4,-154.3],[174.1,-155.2],[183.6,-155.9],[193.9,-156.5],[203.7,-156.9],[212.7,-157],[225.6,-156.6],[233.5,-156.1],[241,-155.5],[247,-155],[255.8,-154.1],[266.7,-152.8],[283.6,-150.8],[336.7,-144.4],[759.5,-93.7],[934.7,-72.5],[960.4,-69.5],[1013.2,-63.2],[1107.9,-51.9],[1197.7,-41.1],[1301,-29],[1356.7,-22.1],[1397.7,-17.5]]
// Mapterhorn z15 every 20 m along the centre line, metres over the main channel's water (5.8 m), on the line and 12 m either side of it.
const GROUND_C = [19.3,19.7,18.7,17.7,16.2,15,13.3,12.8,12.6,12.4,12.3,12.2,11.9,11.9,11.8,11.6,11.5,12.1,12.2,12.6,12.5,13.1,13.6,13.5,13.3,13.5,13.6,13.3,12.9,12.9,13.2,13.5,14,14.3,14.2,12.8,12.9,11.9,11.9,11.8,9.4,9,8.4,7.7,3.3,0,0,0,0,0,0,0,0,0,0,0,0,0,-0.1,0,0,0,0,0,0,0.3,4.9,7,7.1,7.3,7.5,7.8,7.7,7.8,7.7,7.8,11,13.3,18.3,20.9,19.9,19.4,18.1,15.7,11.9,8.9,8.5,8.5,8.3,7.4,7.7,7.6,7.5,7.4,7.1,7,0,0,0,0,0,-0.1,0,0,0,0.6,9.2,9.5,9.7,9.8,9.5,9.2,8.9,8.6,8,6.2,4.6,-0.2,-0.2,-0.1,5.3,5.5,5.8,5.8,6.9,6.9,6.4,6.2,6.6,6.8,7,7.1,7.1,7,6.9,6.8,6.5,6.8,6.8,6.6,6.6,16.9]
const GROUND_L = [19.3,19.5,18.7,17.3,15.8,14.9,13,12.8,12.6,12.4,12.3,12.1,11.9,11.9,11.8,11.7,11.6,12.1,12.7,12.5,12.8,13.4,13.7,13.7,13.4,14,14.2,13.9,13.2,13.2,13.3,13.7,14.3,14.4,14.1,12.9,12.8,12.1,11.9,11.8,9.4,8.9,8.3,7.6,6.1,0,0,0,0,0,0,0,0,0,0,-0.1,0.1,0,-0.1,0,0,-0.1,0,0,0,0.5,5.5,7.1,7.2,7.3,7.6,7.8,8,7.8,7.6,7.8,10.7,12.6,17.7,18.9,17,16.3,14.4,11.8,9.2,8.4,8.4,8.3,8.2,7.6,7.6,7.5,7.4,7.2,7.1,7,0,0,0,0,-0.1,-0.1,-0.1,0,-0.1,0,9.1,9.5,9.9,9.8,9.6,9.3,9,8.8,8,6.2,5.2,-0.2,-0.2,-0.2,5.5,5.5,5.7,5.8,7,6.9,6.1,6.1,6.7,6.7,6.9,7.1,7.2,6.9,6.5,6.7,6.4,6.6,6.6,6.6,6.6,14.6]
const GROUND_R = [19.3,19.4,18.7,18.1,16.6,15.1,13.5,12.8,12.5,12.3,12.3,12.4,11.9,12,11.8,11.6,11.3,11.8,11.9,12.6,12.3,12.7,13.6,13.4,13.1,12.9,13,12.7,12.7,12.6,13.1,13.1,13.8,14.2,14.2,12.7,12.8,11.8,11.8,11.7,9.5,9,8.4,7.8,5.8,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-0.1,0,0,0,0,0,0.1,7.1,7,7.2,7.4,7.6,7.6,7.6,7.8,7.8,7.8,10.6,13.9,18.4,22.2,22.7,22.5,21.6,18.7,14.9,9.8,8.8,8.6,8.4,7.3,7.7,7.7,7.5,7.4,7.1,6.9,0,0,0,0,0,-0.1,0,0,0,0.2,9.2,9.5,9.7,9.6,9.4,9.1,8.8,8.5,7.9,6.2,5.5,-0.2,-0.2,-0.1,5.5,5.3,5.6,5.7,6.9,6.8,6.1,6.1,6.6,6.8,7,7.2,7.1,7.1,7.1,7.1,6.9,6.9,6.8,6.6,6.9,13.2]

// ---- The line, the ground and the roadway ---------------------------------------------

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]

const CUM: number[] = [0]
for (let i = 1; i < LINE.length; i++) CUM.push(CUM[i - 1] + Math.hypot(LINE[i][0] - LINE[i - 1][0], LINE[i][1] - LINE[i - 1][1]))
const TOTAL = CUM[CUM.length - 1]

function rawAt(s: number): XY {
  s = Math.max(0, Math.min(TOTAL, s))
  let i = 1
  while (i < LINE.length - 1 && CUM[i] < s) i++
  const t = (s - CUM[i - 1]) / (CUM[i] - CUM[i - 1] || 1)
  return [LINE[i - 1][0] + (LINE[i][0] - LINE[i - 1][0]) * t, LINE[i - 1][1] + (LINE[i][1] - LINE[i - 1][1]) * t]
}
/** The centre line at s, eased over ±12 m so the members don't kink at the OSM nodes. */
function at(s: number): { p: XY; d: XY; n: XY } {
  const k = [-12, -6, 0, 6, 12].map((o) => rawAt(s + o))
  const p: XY = [k.reduce((a, q) => a + q[0], 0) / 5, k.reduce((a, q) => a + q[1], 0) / 5]
  const a = rawAt(s - 10), b = rawAt(s + 10), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
  const d: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  return { p, d, n: [-d[1], d[0]] }
}
/** A point s along, `off` to the left of the centre line, at height z. */
function W(s: number, off: number, z: number): V3 {
  const { p, n } = at(s)
  return [p[0] + n[0] * off, p[1] + n[1] * off, z]
}

/** Ground over the water at s, `off` to the left (interpolated across ±12 m, held beyond). */
function ground(s: number, off: number): number {
  const f = Math.max(0, Math.min(GROUND_C.length - 1.001, s / 20)), i = Math.floor(f), t = f - i
  const g = (arr: number[]) => arr[i] * (1 - t) + arr[i + 1] * t
  const c = g(GROUND_C), u = Math.max(-1, Math.min(1, off / 12))
  return Math.max(0, u >= 0 ? c + (g(GROUND_L) - c) * u : c + (g(GROUND_R) - c) * -u)
}

// Roadway profile (estimated; see header), eased over ±40 m.
const ROAD_PTS: [number, number][] = [[0, 19.5], [250, 28], [500, 38], [752, 46.5], [880, 50], [1047, 52], [1214, 50], [1342, 47.5],
  [1640, 40], [2000, 37], [2320, 40], [2600, 30], [2836, 19.5]]
const roadRaw = piecewise(ROAD_PTS)
const road = (s: number) => [-40, -20, 0, 20, 40].reduce((a, o) => a + roadRaw(Math.max(0, Math.min(TOTAL, s + o))), 0) / 5 + (s < 40 ? (roadRaw(0) - (roadRaw(0) * 3 + roadRaw(20) + roadRaw(40)) / 5) * (1 - s / 40) : 0)

// ---- Layout ----------------------------------------------------------------------------

const A1 = 752, P1 = 880, C1 = 983, C2 = 1111, P2 = 1214, A2 = 1342
const TRUSS = 11.0          // main truss planes, ± from the centre line
const DECK_T = 8.0          // viaduct truss planes
const WALK0 = 7.6, WALK1 = 10.0
const PEAK = 54, SUSP = 17, END = 8

/** Main truss depth over the roadway. */
function depth(s: number): number {
  const m = s <= (P1 + P2) / 2 ? s : P1 + P2 - s   // mirror about mid-span
  if (m <= P1) return END + ((PEAK - END) * (m - A1)) / (P1 - A1)
  if (m <= C1) { const u = (m - P1) / (C1 - P1); return SUSP + (PEAK - SUSP) * Math.pow(1 - u, 1.7) }
  return SUSP
}
const mainStations = (): number[] => {
  const out: number[] = []
  const run = (a: number, b: number, n: number) => { for (let i = 0; i < n; i++) out.push(a + ((b - a) * i) / n) }
  run(A1, P1, 8); run(P1, C1, 6); run(C1, C2, 8); run(C2, P2, 6); run(P2, A2, 8); out.push(A2)
  return out
}
const PIERS_W = Array.from({ length: 11 }, (_, k) => A1 - 62.7 * (k + 1))
const PIERS_E = Array.from({ length: 21 }, (_, k) => A2 + ((TOTAL - 30 - A2) * (k + 1)) / 22)

// ---- Kit ------------------------------------------------------------------------------

type Kit = { lit: Part; steel: Part; pier: Part; walk: Part; lamp: Part; turret: Part }

function bar(p: Part, a: V3, b: V3, w: number, t: number, across: V3) { member(p, a, b, w, t, across) }

/** The main cantilever: two trusses, top struts, finials, floor. */
function mainSpan(k: Kit, detail: boolean) {
  const st = mainStations()
  const zb = (s: number) => road(s) - 1.4, zt = (s: number) => road(s) + depth(s)
  for (const side of [1, -1]) {
    const off = side * TRUSS
    for (let i = 0; i < st.length; i++) {
      const s = st[i], { n } = at(s), nn: V3 = [n[0], n[1], 0]
      const bot = W(s, off, zb(s)), top = W(s, off, zt(s))
      bar(k.lit, bot, top, detail ? 1.0 : 1.8, detail ? 1.0 : 1.8, nn)                     // post
      if (i + 1 < st.length) {
        const s2 = st[i + 1], bot2 = W(s2, off, zb(s2)), top2 = W(s2, off, zt(s2))
        bar(k.lit, top, top2, detail ? 1.4 : 2.0, detail ? 1.6 : 2.2, nn)                  // top chord
        bar(k.lit, bot, bot2, detail ? 1.4 : 2.0, detail ? 1.8 : 2.2, nn)                  // bottom chord
        // Diagonals: in the arms they run down toward the main pier (their
        // feet nearest it), in the suspended span they alternate.
        const mid = (s + s2) / 2
        const toward = mid < P1 ? 1 : mid < C1 ? -1 : mid < C2 ? (i % 2 ? 1 : -1) : mid < P2 ? 1 : -1
        const [a, b] = toward > 0 ? [top, bot2] : [bot, top2]
        bar(k.lit, a, b, detail ? 0.9 : 1.7, detail ? 0.9 : 1.7, nn)
        if (detail && depth(mid) > 24) {
          // Sub-struts halfway up the deep panels (the K-trussing near the peaks).
          const m1 = W(s, off, (zb(s) + zt(s)) / 2), m2 = W(s2, off, (zb(s2) + zt(s2)) / 2)
          bar(k.lit, m1, m2, 0.6, 0.6, nn)
        }
      }
    }
    // Finials over the two peaks: bold four-sided spires, 7 m.
    for (const s of [P1, P2]) {
      const c = W(s, off, zt(s) + 0.8), { d, n } = at(s), h = detail ? 7 : 9, r = detail ? 1.4 : 2.0
      const base: V3[] = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([u, v]) => [c[0] + (d[0] * u + n[0] * v) * r, c[1] + (d[1] * u + n[1] * v) * r, c[2]])
      const apex: V3 = [c[0], c[1], c[2] + h]
      for (let i = 0; i < 4; i++) { const a = base[i], b = base[(i + 1) % 4]; const o = mul(add(a, b), 0.5); face(k.lit, a, b, apex, apex, [o[0] - c[0], o[1] - c[1], 0.3]) }
      if (detail) for (const z of [2.4, 4.6]) bar(k.lit, add(c, [0, 0, z - 1]), add(c, [0, 0, z]), 1.0, 1.0, [n[0], n[1], 0])
    }
  }
  // Top lateral struts (and X-bracing in detail) where the trusses stand
  // clear of the traffic; portal frames at the piers.
  for (let i = 0; i < st.length; i++) {
    const s = st[i], { d } = at(s), dd: V3 = [d[0], d[1], 0]
    if (depth(s) < 9) continue
    bar(k.lit, W(s, -TRUSS, road(s) + depth(s)), W(s, TRUSS, road(s) + depth(s)), detail ? 0.8 : 1.4, detail ? 1.0 : 1.4, dd)
    if (detail && i + 1 < st.length && depth(st[i + 1]) >= 9) {
      const s2 = st[i + 1]
      bar(k.lit, W(s, -TRUSS, road(s) + depth(s)), W(s2, TRUSS, road(s2) + depth(s2)), 0.4, 0.4, dd)
      bar(k.lit, W(s, TRUSS, road(s) + depth(s)), W(s2, -TRUSS, road(s2) + depth(s2)), 0.4, 0.4, dd)
    }
  }
  if (detail) for (const s of [A1, P1, P2, A2]) {
    const { d } = at(s), dd: V3 = [d[0], d[1], 0], z = road(s) + Math.min(depth(s), 8.5)
    bar(k.lit, W(s, -TRUSS, z), W(s, TRUSS, z), 0.9, 1.4, dd)
    bar(k.lit, W(s, -TRUSS, z - 2.5), W(s, -TRUSS + 2.5, z), 0.6, 0.6, dd)
    bar(k.lit, W(s, TRUSS, z - 2.5), W(s, TRUSS - 2.5, z), 0.6, 0.6, dd)
  }
  // Floor: the deck's fascia and soffit between the trusses, just under the
  // map's roadway, and the cross girders under it in detail.
  // (its edges at the bottom chords' inner faces, so the soffit doesn't stack on the chords' undersides)
  floor(k, A1, A2, TRUSS - (detail ? 0.7 : 1.0), detail)
}

/** Deck fascia (outer faces) and soffit from s0 to s1, `half` either side, under the road. */
function floor(k: Kit, s0: number, s1: number, half: number, detail: boolean, sides = true) {
  const step = detail ? 12 : 30, n = Math.max(1, Math.ceil((s1 - s0) / step))
  for (let i = 0; i < n; i++) {
    const a = s0 + ((s1 - s0) * i) / n, b = s0 + ((s1 - s0) * (i + 1)) / n
    const za0 = road(a) - 0.4, zb0 = road(b) - 0.4, za1 = road(a) - 2.4, zb1 = road(b) - 2.4
    const { n: na } = at((a + b) / 2)
    face(k.steel, W(a, -half, za1), W(b, -half, zb1), W(b, half, zb1), W(a, half, za1), [0, 0, -1])
    if (sides) for (const sg of [1, -1]) face(k.steel, W(a, sg * half, za1), W(b, sg * half, zb1), W(b, sg * half, zb0), W(a, sg * half, za0), [na[0] * sg, na[1] * sg, 0])
    if (detail) { const { d } = at(a); bar(k.steel, W(a, -half, za1 + 0.6), W(a, half, za1 + 0.6), 0.5, 1.2, [d[0], d[1], 0]) }
  }
}

/** The viaducts' deck trusses from s0 to s1: solid fascias (low) or open trusses (detail). */
function viaduct(k: Kit, s0: number, s1: number, detail: boolean) {
  const DEPTH = 7.5
  const zt = (s: number) => road(s) - 1.0
  const zb = (s: number) => Math.max(Math.min(zt(s) - DEPTH, zt(s) - 1.2), Math.max(ground(s, DECK_T), ground(s, -DECK_T)) + 0.4)
  // Panel points span by span between the piers, so a bottom chord's panel
  // point stands on every pier's cap (the trusses bear on them).
  const step = detail ? 10.5 : 24
  const sup = [s0, ...[...PIERS_W, ...PIERS_E].filter((p) => p > s0 + 1 && p < s1 - 1).sort((a, b) => a - b), s1]
  const st: number[] = [s0]
  for (let j = 0; j + 1 < sup.length; j++) {
    const m = Math.max(1, Math.round((sup[j + 1] - sup[j]) / step))
    for (let i = 1; i <= m; i++) st.push(sup[j] + ((sup[j + 1] - sup[j]) * i) / m)
  }
  const n = st.length - 1
  for (const side of [1, -1]) {
    const off = side * DECK_T
    for (let i = 0; i < n; i++) {
      const a = st[i], b = st[i + 1], { n: nm } = at((a + b) / 2), nn: V3 = [nm[0], nm[1], 0]
      // Where the deck comes down onto the ground there is no room for a truss under it.
      const cramped = (q: number) => zb(q) > zt(q) - 1.2 + 1e-6
      if (cramped(a) && cramped(b)) continue
      if (!detail) {
        // Solid fascia: outer face (up to the floor's top, 0.4 m under the road) and bottom.
        face(k.steel, W(a, off, zb(a)), W(b, off, zb(b)), W(b, off, zt(b) + 0.6), W(a, off, zt(a) + 0.6), mul(nn, side))
        face(k.steel, W(a, off, zb(a)), W(b, off, zb(b)), W(b, off - side * 1.2, zb(b)), W(a, off - side * 1.2, zb(a)), [0, 0, -1])
        continue
      }
      bar(k.steel, W(a, off, zt(a) - 0.4), W(b, off, zt(b) - 0.4), 0.8, 0.9, nn)
      bar(k.steel, W(a, off, zb(a) + 0.45), W(b, off, zb(b) + 0.45), 0.8, 0.9, nn)
      if (zt(a) - zb(a) > 2.2) bar(k.steel, W(a, off, zb(a) + 0.45), W(a, off, zt(a) - 0.4), 0.5, 0.5, nn)
      if (zt(a) - zb(a) > 2.2 && zt(b) - zb(b) > 2.2) {
        const [p, q] = i % 2 ? [W(a, off, zb(a) + 0.45), W(b, off, zt(b) - 0.4)] : [W(a, off, zt(a) - 0.4), W(b, off, zb(b) + 0.45)]
        bar(k.steel, p, q, 0.5, 0.5, nn)
      }
    }
  }
  // Bottom lateral bracing and the deck's fascia and soffit over the trusses.
  if (detail) for (let i = 0; i < n; i += 2) {
    const a = st[i], b = st[Math.min(n, i + 2)], { d } = at(a), dd: V3 = [d[0], d[1], 0]
    bar(k.steel, W(a, -DECK_T, zb(a) + 0.45), W(b, DECK_T, zb(b) + 0.45), 0.35, 0.35, dd)
    bar(k.steel, W(a, DECK_T, zb(a) + 0.45), W(b, -DECK_T, zb(b) + 0.45), 0.35, 0.35, dd)
  }
  // The low model's soffit spans between the fascias, its edges on them (the fascias are its sides).
  if (detail) floor(k, s0, s1, WALK1 - 0.2, detail)
  else floor(k, s0, s1, DECK_T, detail, false)
}

/** A pier: a tapered block from the ground (vertex by vertex) to `top`, with a cap. */
function pier(k: Kit, s: number, top: number, along: number, across: number, chamfer: number, detail: boolean) {
  const { p, d, n } = at(s)
  const ring = (al: number, ac: number): XY[] => {
    const c = Math.min(chamfer, al / 2.5)
    const pts: XY[] = !detail ? [[-al / 2, -ac / 2], [al / 2, -ac / 2], [al / 2, ac / 2], [-al / 2, ac / 2]] : [[-al / 2 + c, -ac / 2], [al / 2 - c, -ac / 2], [al / 2, -ac / 2 + c], [al / 2, ac / 2 - c], [al / 2 - c, ac / 2], [-al / 2 + c, ac / 2], [-al / 2, ac / 2 - c], [-al / 2, -ac / 2 + c]]
    // u along the bridge, v across (left +): counter-clockwise in (d, n).
    return pts.map(([u, v]) => [p[0] + d[0] * u + n[0] * v, p[1] + d[1] * u + n[1] * v] as XY)
  }
  const foot = ring(along * 1.12, across * 1.06), head = ring(along, across), capR = ring(along + 1.2, across + 1.2)
  const gAt = (q: XY) => {
    // Offset across the line, for the ground lookup.
    const v = (q[0] - p[0]) * n[0] + (q[1] - p[1]) * n[1]
    return ground(s, v)
  }
  const capZ = top - 1.2, m = foot.length
  for (let i = 0; i < m; i++) {
    const j = (i + 1) % m
    const a0: V3 = [foot[i][0], foot[i][1], gAt(foot[i])], b0: V3 = [foot[j][0], foot[j][1], gAt(foot[j])]
    const a1: V3 = [head[i][0], head[i][1], capZ], b1: V3 = [head[j][0], head[j][1], capZ]
    k.pier.quad(a0, b0, b1, a1)
    const c0: V3 = [capR[i][0], capR[i][1], capZ], c1: V3 = [capR[j][0], capR[j][1], capZ]
    const c2: V3 = [capR[j][0], capR[j][1], top], c3: V3 = [capR[i][0], capR[i][1], top]
    k.pier.quad(c0, c1, c2, c3)
    k.pier.quad(a1, b1, c1, c0)
  }
  for (let i = 1; i < m - 1; i++) k.pier.tri([capR[0][0], capR[0][1], top], [capR[i][0], capR[i][1], top], [capR[i + 1][0], capR[i + 1][1], top])
}

function piers(k: Kit, detail: boolean) {
  // Main and anchor piers under the cantilever's bottom chords.
  // Their caps at the floor's soffit, so the trusses' bottom chords rest on them.
  for (const s of [P1, P2]) pier(k, s, road(s) - 2.4, 13, 28, 3.5, detail)
  for (const s of [A1, A2]) pier(k, s, road(s) - 2.4, 8, 26, 2, detail)
  // Viaduct piers under the deck trusses.
  for (const s of [...PIERS_W, ...PIERS_E]) {
    const top = road(s) - 1.0 - 7.5
    if (top - Math.max(ground(s, 9), ground(s, -9)) < 1.5) continue
    pier(k, s, top, 4.2, 19.5, 1, detail)
  }
}

/** Walkways on both sides: a 2.4 m walk at road level, and (detail) its railing. */
function walkways(k: Kit, detail: boolean) {
  const step = detail ? 10 : 30, n = Math.ceil(TOTAL / step)
  for (const side of [1, -1]) for (let i = 0; i < n; i++) {
    const a = (TOTAL * i) / n, b = (TOTAL * (i + 1)) / n
    const za = road(a) + 0.2, zb = road(b) + 0.2
    const { n: nm } = at((a + b) / 2), out: V3 = [nm[0] * side, nm[1] * side, 0]
    face(k.walk, W(a, side * WALK0, za), W(b, side * WALK0, zb), W(b, side * WALK1, zb), W(a, side * WALK1, za), [0, 0, 1])
    face(k.walk, W(a, side * WALK1, za - 0.5), W(b, side * WALK1, zb - 0.5), W(b, side * WALK1, zb), W(a, side * WALK1, za), out)
    if (detail) face(k.walk, W(a, side * WALK0, za - 0.3), W(b, side * WALK0, zb - 0.3), W(b, side * WALK0, zb), W(a, side * WALK0, za), mul(out, -1))
    if (detail) {
      const { d } = at(a), dd: V3 = [d[0], d[1], 0]
      bar(k.steel, W(a, side * (WALK1 - 0.1), za + 1.3), W(b, side * (WALK1 - 0.1), zb + 1.3), 0.12, 0.12, out)
      bar(k.steel, W(a, side * (WALK1 - 0.1), za), W(a, side * (WALK1 - 0.1), za + 1.3), 0.12, 0.12, dd)
    }
  }
  // Lamp standards on both sides.
  const gap = detail ? 45 : 90
  for (const side of [1, -1]) for (let s = gap / 2; s < TOTAL; s += gap) {
    const z = road(s) + 0.2, base = W(s, side * (WALK1 - 0.3), z)
    // The low model's standard is a three-sided post with its head's flat foot on top.
    if (detail) bar(k.steel, base, add(base, [0, 0, 8]), 0.25, 0.25, [1, 0, 0])
    else member(k.steel, base, add(base, [0, 0, 8.4 - 0.8 / 3]), 0.3, 0.3, [1, 0, 0], false, true)
    bead(k.lamp, add(base, [0, 0, 8.4]), detail ? 0.5 : 0.8, !detail)
  }
}

/**
 * The Pavillon under the bridge at the Parc Jean-Drapeau interchange (OSM
 * way/433285527, 4 levels): its block under the deck and the four stair
 * towers at its corners rising past the deck (photo: the pale towers at
 * the island end of the viaduct).
 */
const PAVILLON: XY[] = [[148.5, -126.5], [147.7, -136.1], [145.3, -178.1], [152.2, -178.7], [152.5, -173.6], [186.5, -175.7], [192.6, -177.3], [203.9, -177.4], [210.2, -177.4], [210.3, -182.2], [217.1, -182.7], [217.8, -170.9], [219.6, -141.5], [219.9, -140.4], [220.0, -137.4], [220.3, -137.4], [220.7, -131.1], [213.1, -130.7], [212.8, -135.4], [179.6, -133.4], [169.0, -132.8], [155.3, -131.7], [155.5, -127.0]]
const TOWERS: XY[] = [[149.6, -129.6], [148.8, -175.6], [213.7, -179.4], [216.8, -134.0]]

function turrets(k: Kit) {
  const g0 = Math.min(ground(1578, 23), ground(1578, -23), ground(1648, 23), ground(1648, -23))
  const top = g0 + 13
  for (let i = 0; i < PAVILLON.length; i++) {
    const a = PAVILLON[i], b = PAVILLON[(i + 1) % PAVILLON.length]
    k.turret.quad([a[0], a[1], g0], [b[0], b[1], g0], [b[0], b[1], top], [a[0], a[1], top])
  }
  for (const [ia, ib, ic] of triangulate(PAVILLON)) k.turret.tri([PAVILLON[ia][0], PAVILLON[ia][1], top], [PAVILLON[ib][0], PAVILLON[ib][1], top], [PAVILLON[ic][0], PAVILLON[ic][1], top])
  const tz = road(1613) + 8
  for (const [cx, cy] of TOWERS) {
    const r = 3.4, sq: XY[] = [[cx - r, cy - r], [cx + r, cy - r], [cx + r, cy + r], [cx - r, cy + r]]
    for (let i = 0; i < 4; i++) {
      const a = sq[i], b = sq[(i + 1) % 4]
      k.turret.quad([a[0], a[1], g0], [b[0], b[1], g0], [b[0], b[1], tz], [a[0], a[1], tz])
    }
    k.turret.quad([sq[0][0], sq[0][1], tz], [sq[1][0], sq[1][1], tz], [sq[2][0], sq[2][1], tz], [sq[3][0], sq[3][1], tz])
  }
}

function build(detail: boolean): Array<{ part: Part; material: MaterialSpec }> {
  const k: Kit = { lit: new Part(), steel: new Part(), pier: new Part(), walk: new Part(), lamp: new Part(), turret: new Part() }
  mainSpan(k, detail)
  viaduct(k, 0, A1, detail)
  viaduct(k, A2, TOTAL, detail)
  piers(k, detail)
  walkways(k, detail)
  turrets(k)
  // Piers floodlit from below, their tops less; turrets too.
  const flood = (p: V3, n: V3) => (n[2] > 0.7 ? 0.25 : 0.8)
  const pierParts = new Part()
  for (const key of ['pos', 'nrm', 'uv'] as const) pierParts[key].push(...k.pier[key], ...k.turret[key])
  return [
    { part: k.lit, material: finish('neon-jacques-cartier', 0x86ae9c) },
    { part: k.steel, material: finish('jacques-cartier-steel', 0x86ae9c) },
    { part: pierParts, material: { ...finish('jacques-cartier-piers', 0xb9b0a2), floodlight: flood } },
    { part: k.walk, material: { ...PALETTE.roof, color: 0xaeb3b5 } },
    { part: k.lamp, material: { name: 'lamp', color: 0x6c7a72 } },
  ]
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  console.log(file, parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Jacques Cartier Bridge', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor (water)',
    bearing: 0, elevation: 0, height: 104,
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(false), 6500, 250_000)
  await write(`${ID}.detail.glb`, build(true), 40_000, 1536 * 1024)
}
