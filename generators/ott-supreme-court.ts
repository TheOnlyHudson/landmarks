/**
 * Supreme Court of Canada Building, 301 Wellington Street, Ottawa (1938–41
 * by Ernest Cormier) — original procedural geometry, CC0-1.0.
 * bun generators/ott-supreme-court.ts
 *
 * Writes two levels of detail in the same frame (as tokyo-skytree.ts):
 *  - models/ott-supreme-court.glb, the low model;
 *  - models/ott-supreme-court.detail.glb, drawn from zoom 16: the window
 *    surrounds and mullions, the upper lucarnes on every slope, both
 *    finials per pavilion, the lamp standards and flagstaffs.
 * Built with the Hill kit in ott-west-block.ts (merge that one first).
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground at
 * the anchor. Bearing 329.2: the Wellington front of OSM relation/2894646
 * runs at 59.2°, so +x runs along it and the entrance faces model south
 * (compass 149°). Anchor -75.7054514, 45.4219123: the area centroid of
 * relation/2894646. The building is symmetric about x = -2.3 in this frame.
 *
 * Identity (from the photos below):
 *  1. The steep château roof of the central block: a tall grey-green copper
 *     hip with a row of gabled dormers, a row of small lucarnes over it and
 *     two finials on the ridge, over a flat Art Deco granite body.
 *  2. The two front pavilions with their own steep hipped roofs, one big
 *     dormer each and a chimney on the outer side.
 *  3. The Art Deco centre front: seven tall windows between plain granite
 *     piers over the doors, the wide front steps and terrace.
 *  4. Behind: the wings and rear range round two light courts, with four
 *     slim pyramid-roofed turrets at the courts' corners, seen from the
 *     river. (Michel Rathwell)
 *
 * Plan: OSM relation/2894646 and its building:parts in the turned frame:
 * central block x -20.9..16.4, y -24.1..-3.7; front pavilions
 * x -34.2..-18.7 and 14.5..29.6, y -28.4..0; side wings x -33.5..-19.6 and
 * 14.1..28, y -7.5..41; rear range y 29.6..44; central spine (court room
 * hall) x -10.1..4.7, y -6.2..35.7; turrets 4 m square at the courts'
 * corners; links x 10.4..18.6 and -24.1..-15.2, y -9.6..5.9.
 *
 * Heights. No lidar in Canada. OSM's heights (central block 42, pavilions
 * 32, wings 31) run about 25 % over the photos, as on the Hill blocks.
 * Scaled from the square-on front photo (Dig deeper's "summer" view,
 * listed below) with the 37.3 m central block (OSM) as the ruler: central
 * eaves 19, ridge 32.5; pavilion eaves 17.5, apex 27; wings and rear range
 * eaves 19.5, ridge 24.5; rear range eaves 20.5, ridge 28 (the square-on rear photo, Jon Kolbert, shows a taller rear wall than the front, but the front photos show nothing of it over the central roof, so it is kept under the central ridge); spine eaves 18, ridge 23.5; turrets 26 to 31.5 (hidden behind the central roof from the front, as in the photos);
 * terrace 1.7 (OSM 1–2.5; the steps in front are left to the map, whose ground is higher there).
 *
 * Ground: Mapterhorn (tools/terrain.ts grid) is within 2 m under the
 * building; elevation 0.
 *
 * Colours from the daylight photos: pale grey granite; the weathered copper sampled #7e7e83 under overcast (summer view), dark slate grey-green, drawn 0x5f6a68; the tall windows read as dark bronze glass, drawn as a darker window variant 0x48525a.
 * Night: the granite is floodlit from below (Dennis Jarvis night views),
 * the dormers' lanterns and the tall windows glow.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Supreme court of Canada in summer.jpg, Dig deeper, CC BY 4.0 (south,
 *    square on) https://commons.wikimedia.org/wiki/File:Supreme_court_of_Canada_in_summer.jpg
 *  - Ottawa - ON - Oberster Gerichtshof von Kanada.jpg, Wladyslaw, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Ottawa_-_ON_-_Oberster_Gerichtshof_von_Kanada.jpg
 *  - Supreme Court of Canada rear view October 2018.jpg, Jon Kolbert, CC BY-SA
 *    4.0 (north) https://commons.wikimedia.org/wiki/File:Supreme_Court_of_Canada_rear_view_October_2018.jpg
 *  - Supreme Court Of Canada Ottawa (27033686858).jpg, Michel Rathwell, CC BY
 *    2.0 (from the river) https://commons.wikimedia.org/wiki/File:Supreme_Court_Of_Canada_Ottawa_(27033686858).jpg
 *  - Supreme Court of Canada Facade.jpg, Dwong33, CC0
 *    https://commons.wikimedia.org/wiki/File:Supreme_Court_of_Canada_Facade.jpg
 *  - DSC02755 - Supreme Court of Canada (43079299850).jpg, Dennis G. Jarvis,
 *    CC BY-SA 2.0 (night) https://commons.wikimedia.org/wiki/File:DSC02755_-_Supreme_Court_of_Canada_(43079299850).jpg
 * Facts: Wikipedia "Supreme Court of Canada Building". No look-only sources.
 *
 * Doubts: absolute heights are photo-scaled; the light courts and the inner
 * roofs are seen only from the river, far off; the 2023– renovation
 * hoarding is not drawn.
 */
import { type MaterialSpec } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { newK, range, pyramidTower, chimney, bays, face, fp, fpanel, fbar, fgable, dormer, finial, write, floodWalls, cbox, rect, grow, qf, type K, type Rect, type Row, type Side } from './ott-west-block'

const XC = -2.3
const mr = (s: number, x0: number, x1: number, y0: number, y1: number) =>
  s > 0 ? rect(XC + x0, XC + x1, y0, y1) : rect(XC - x1, XC - x0, y0, y1)

/** A row of gabled dormers set d into a hip slope rising from `eave` with gradient g. */
function dormerRow(K: K, R: Rect, side: Side, n: number, eave: number, g: number, d: number, w: number, h: number, margin: number) {
  const f = face(R, side), L = f.len - 2 * margin
  for (let k = 0; k < n; k++) dormer(K, f, margin + (L * (k + 0.5)) / n, w, eave, g, d, h, K.roof)
}
/** Art Deco granite piers between n bays of a face. */
function piers(K: K, f: ReturnType<typeof face>, n: number, m: number, z0: number, z1: number, w = 0.6, d = 0.35) {
  const L = f.len - 2 * m
  for (let k = 0; k <= n; k++) {
    const c = m + (L * k) / n
    const A = fp(f, c - w / 2, 0, 0), B = fp(f, c + w / 2, 0, d)
    cbox(K.stone, rect(Math.min(A[0], B[0]), Math.max(A[0], B[0]), Math.min(A[1], B[1]), Math.max(A[1], B[1])), z0, z1, { top: true })
  }
}
const half = (R: Rect) => Math.min(R.x1 - R.x0, R.y1 - R.y0) / 2

function build(D: boolean) {
  const K: K = newK(D)
  // five storeys of punched windows on the wings and rear; the low model groups the upper ones
  const RW = (top: number): Row[] => D
    ? [2.5, 6.3, 10.1, 13.9].map((z) => ({ z0: z, z1: z + 2.6, w: 1.8, kind: 's' as const, pair: true })).concat([{ z0: 17.0, z1: Math.min(19.2, top - 0.6), w: 1.6, kind: 's' as const, pair: true }])
    : [{ z0: 2.5, z1: 6, w: 1.8, kind: 's' }, { z0: 8, z1: 13, w: 1.9, kind: 's' }, { z0: 14.5, z1: Math.min(19.5, top - 0.6), w: 1.9, kind: 's' }]
  // --- Central block: flat Art Deco body under the steep château roof.
  const C = rect(-20.9, 16.4, -24.1, -3.7)
  range(K, C, { eave: 19, top: 32.5 })
  {
    const R = grow(C, 0.3), g = (32.5 - 19) / (half(R) - 0.05)
    // two rows on the front, as in the photos: gabled dormers and small lucarnes
    dormerRow(K, R, 's', 12, 19, g, 1.3, 1.9, 2.3, 6.5)
    dormerRow(K, R, 's', 10, 19, g, 5.4, 1.2, 1.3, 9.5)
    dormerRow(K, R, 'n', 10, 19, g, 1.3, 1.9, 2.3, 7.5)
    if (D) dormerRow(K, R, 'n', 8, 19, g, 5.4, 1.2, 1.3, 10.5)
    for (const x of [XC - 8, XC + 8]) finial(K, x, -13.9, 32.3, 36, D ? 0.16 : 0.24)
    // the Art Deco front: tall windows between granite piers, a cornice, the doors
    const f = face(C, 's'), m = 6.2, L = f.len - 2 * m
    for (let k = 0; k <= 7; k++) {
      const c = m + (L * k) / 7
      const A = fp(f, c - 0.45, 0, 0), B2 = fp(f, c + 0.45, 0, 0.55)
      cbox(K.stone, rect(Math.min(A[0], B2[0]), Math.max(A[0], B2[0]), Math.min(A[1], B2[1]), Math.max(A[1], B2[1])), 1.7, 17.6, { top: true })
    }
    cbox(K.trim, rect(C.x0 - 0.3, C.x1 + 0.3, C.y0 - 0.6, C.y0 + 0.1), 17.6, 18.6, { bottom: true })
    for (let k = 0; k < 7; k++) {
      const c = m + (L * (k + 0.5)) / 7
      fpanel(K.win, f, c - 1.45, c + 1.45, 4.6, 15.6)
      fpanel(K.trim, f, c - 1.45, c + 1.45, 3.9, 4.5, 0.04)
      if (D) {
        // solid transoms and mullions standing clear of the glass (flat ones 3 cm over it flickered)
        for (const z of [8.2, 11.9]) fbar(K.trim, f, c - 1.45, c + 1.45, z - 0.09, z + 0.09, 0.25)
        for (const e of [-0.48, 0.48]) fbar(K.trim, f, c + e - 0.08, c + e + 0.08, 4.6, 15.6, 0.25)
      }
      fpanel(K.lit, f, c - 1.0, c + 1.0, 1.7, 3.7, 0.06)
    }
    bays(K, face(C, 'n'), 8, [{ z0: 3, z1: 8.5, w: 2.4, kind: 's' }, { z0: 10, z1: 16.5, w: 2.4, kind: 's' }], 4)
    piers(K, face(C, 'n'), 8, 4, 0, 18.4)
  }
  for (const s of [1, -1]) {
    const E: Side = s > 0 ? 'e' : 'w'
    // front pavilions: steep hips with one big dormer a face, a finial
    const P = mr(s, 16.8, 31.9, -28.4, 0)
    range(K, P, { eave: 17.5, top: 27 })
    {
      const R = grow(P, 0.3), g = (27 - 17.5) / (half(R) - 0.05)
      const fs = face(R, 's')
      dormer(K, fs, fs.len / 2, 2.6, 17.5, g, 1.0, 3.0, K.roof)
      dormerRow(K, R, E, 3, 17.5, g, 1.0, 2.2, 2.6, 5)
      dormerRow(K, R, s > 0 ? 'w' : 'e', 2, 17.5, g, 1.0, 2.0, 2.4, 10)
      const cx = (P.x0 + P.x1) / 2
      finial(K, cx, P.y0 + half(R), 26.8, 30.5, D ? 0.15 : 0.22)
      if (D) finial(K, cx, P.y1 - half(R), 26.8, 30.5, 0.15)
    }
    const fps = face(P, 's')
    // the stacked windows in a pale frame on the pavilion fronts
    // (as a frame round the two windows, not a panel under them)
    { const c = fps.len / 2
      for (const [a0, a1, z0, z1] of [[c - 1.8, c - 1.2, 3.8, 16.2], [c + 1.2, c + 1.8, 3.8, 16.2], [c - 1.2, c + 1.2, 3.8, 4.5], [c - 1.2, c + 1.2, 9.5, 10.8], [c - 1.2, c + 1.2, 15.6, 16.2]]) fpanel(K.trim, fps, a0, a1, z0, z1, 0.05) }
    bays(K, fps, 1, [{ z0: 4.5, z1: 9.5, w: 2.4, kind: 's' }, { z0: 10.8, z1: 15.6, w: 2.4, kind: 's' }], 2)
    bays(K, face(P, E), 4, [{ z0: 4.5, z1: 9.5, w: 2.0, kind: 's' }, { z0: 10.8, z1: 15.6, w: 2.0, kind: 's' }], 2)
    cbox(K.trim, grow(P, 0.2), 0, 2.2, { top: false })
    chimney(K, XC + s * 29.5, -14.5, 23, 31, 1.8, 2.6)
    // side wings back to the rear range
    const W = mr(s, 16.4, 30.3, 0, 41)
    range(K, W, { eave: 19.5, top: 24.5, faces: { [E]: 9 }, rows: RW(19.5) })
    {
      const R = grow(W, 0.3), g = (24.5 - 19.5) / (half(R) - 0.05)
      dormerRow(K, R, E, 7, 19.5, g, 0.9, 1.6, 1.9, 2.5)
      if (D) dormerRow(K, R, s > 0 ? 'w' : 'e', 6, 19.5, g, 0.9, 1.6, 1.9, 4)
      chimney(K, (W.x0 + W.x1) / 2, 22, 22, 28, 1.4, 1.4)
      const fo = face(W, E)
      piers(K, fo, 9, 0.8, 0, 19.0)
      bays(K, face(W, s > 0 ? 'w' : 'e'), 6, RW(19.5).slice(D ? 2 : 1), 8)
    }
    piers(K, face(P, E), 4, 2, 0, 17.0)
    // the links and the courts' turrets
    cbox(K.stone, mr(s, 12.9, 20.9, -9.6, 5.9), 0, 19, { top: K.roof })
    for (const y of [4.0, 30.0]) pyramidTower(K, mr(s, 11.4, 15.4, y - 2, y + 2), { shaft: 26, tip: 32, finialTop: 34.5, rows: [{ z0: 21.5, z1: 25, w: 1.1, kind: 's' }] })
  }
  // rear range: three wall gables on the middle, two rows of dormers
  const B = rect(-35.8, 31.2, 29.6, 44)
  range(K, B, { eave: 20.5, top: 28, faces: { n: 11 }, rows: RW(20.5) })
  {
    const R = grow(B, 0.3), g = (28 - 20.5) / (half(R) - 0.05)
    dormerRow(K, R, 'n', 10, 20.5, g, 1.1, 1.8, 2.1, 4)
    if (D) dormerRow(K, R, 'n', 8, 20.5, g, 4.0, 1.1, 1.2, 9)
    for (const x of [XC - 7, XC, XC + 7]) {
      cbox(K.stone, rect(x - 2.2, x + 2.2, 43.4, 44.6), 20.5, 24.5, { top: false })
      const fg = face(rect(x - 2.2, x + 2.2, 43.4, 44.6), 'n')
      fgable(K.stone, fg, 0, fg.len, 24.5, 27.2)
      fpanel(K.win, fg, 1.4, 3.0, 21.0, 24.2, 0.05)
      qf(K.roof, [x - 2.4, 44.7, 24.4], [x, 44.7, 27.4], [x, 40.5, 27.4], [x - 2.4, 40.5, 24.4], [-1, 0, 1])
      qf(K.roof, [x + 2.4, 44.7, 24.4], [x, 44.7, 27.4], [x, 40.5, 27.4], [x + 2.4, 40.5, 24.4], [1, 0, 1])
    }
    for (const x of [XC - 12, XC + 12]) chimney(K, x, 37, 25, 32, 1.6, 1.6)
    piers(K, face(B, "n"), 11, 0.8, 0, 20.0)
    bays(K, face(B, 's'), 8, RW(20.5).slice(D ? 2 : 1), 8)
    dormerRow(K, R, 's', 6, 20.5, g, 1.1, 1.6, 1.9, 10)
  }
  // central spine (the court room hall)
  {
    const S = rect(-10.1, 4.7, -3.7, 29.6)
    range(K, S, { eave: 18, top: 23.5, faces: { e: 6, w: 6 }, rows: [{ z0: 9, z1: 16, w: 1.8, kind: 's' }] })
    const R = grow(S, 0.3), g = (23.5 - 18) / (half(R) - 0.05)
    dormerRow(K, R, 'e', 5, 18, g, 0.8, 1.3, 1.6, 4)
    dormerRow(K, R, 'w', 5, 18, g, 0.8, 1.3, 1.6, 4)
  }
  // terrace and the front steps
  cbox(K.trim, rect(-38.1, 33.5, -32.3, -24.1), 0, 1.7, { top: true })
  cbox(K.trim, rect(-15.0, 10.4, -35.5, -32.3), 0, 0.15, { top: true })
  if (D) {
    // the two lamp standards by the doors and the flagstaffs
    for (const x of [XC - 13, XC + 13]) { finial(K, x, -25.5, 1.7, 6.0, 0.18); finial(K, x, -30.5, 1.7, 14, 0.12) }
  }

  const flood = floodWalls()
  return [
    { part: K.stone, material: { ...finish('granite', 0xd8d5ce), floodlight: flood } as MaterialSpec },
    { part: K.trim, material: { ...finish('granite-trim', 0xe6e3dc), floodlight: flood } as MaterialSpec },
    { part: K.win, material: windowVariant(2, 0x48525a) },
    { part: K.roof, material: finish('copper-slate', 0x5f6a68) },
    { part: K.dark, material: finish('iron', 0x4d5157) },
    { part: K.lit, material: PALETTE.entrance },
  ]
}

if (import.meta.main) {
  const extras = { anchor: [45.4219123, -75.7054514], bearing: 329.2, height: 36 }
  await write('ott-supreme-court.glb', 'Supreme Court of Canada', build(false), extras, 5000, 250 * 1024)
  await write('ott-supreme-court.detail.glb', 'Supreme Court of Canada', build(true), extras, 40000, 1536 * 1024)
}
