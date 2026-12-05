/**
 * Shrine of the Báb, Haifa: procedural, CC0-1.0.
 * bun generators/haifa-shrine-of-the-bab.ts
 *
 * The Báb's mausoleum on Mount Carmel (base building 1909; superstructure by
 * William Sutherland Maxwell, 1948-1953): the honey-coloured stone base
 * building inside an arcade of rose granite columns carrying white pointed
 * arches, the parapet over it with its panels framed in green mosaic and the
 * pinnacles on its corners; the white octagon with a pinnacle on each of
 * its eight corners and a balustrade; the tall drum with its eighteen
 * lancet windows (the clerestory) and its wide cornice; the gilded dome with
 * its ribs, crown and finial. Stands on its terrace, drawn as a stone
 * podium; the terraced gardens and stairs are not modelled. Writes
 * models/haifa-shrine-of-the-bab.glb (low) and
 * models/haifa-shrine-of-the-bab.detail.glb (the drum's buttresses and
 * their pinnacles, the dome's ribs, the parapet's posts, rounder columns).
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 28.7 so the
 * building's sides run along the axes; model north (world north-north-east)
 * faces the bay and the terraces' axis down the hill. Origin: the outline's
 * centroid (way/91970948), lng 34.987142 lat 32.8145946, on the lowest
 * ground under it.
 *
 * OSM (ODbL): way/91970948 ("Shrine of the Báb", building=shrine, roof:shape
 * dome, roof:colour #ffa600). Its outline, the arcade's outer edge, is
 * 32.0 x 29.0 m. No parts or heights.
 *
 * Published: the drum rises 11 m (Wikipedia, "Shrine of the Báb"), with 18
 * windows; the dome covered in about 12,000 gilded tiles; the
 * superstructure about 40 m high. Estimated from "Shrine of the Bab
 * (highres).jpg" (the front, square on, from the foot of its steps) with the
 * arcade's bay at 4.57 m (seven bays on the 32 m front): columns 6.1 m, the
 * arches' apex 9.0 m, the cornice 10.8 m, the parapet 12.6 m above the
 * terrace; the octagon 19 m across its corners, to 17.0 m; the drum 13.8 m
 * across (0.69 of the octagon's width in that photo), to 28.0 m; its
 * cornice 16.4 m across; the dome 13.2 m across at its foot, its crown at
 * 36.3 m and the finial at 39.4 m (the 40 m published, less the photos'
 * margin for the terrace's top step). The terrace stands 5.8 m over the
 * lowest ground under the footprint (the map's z13 terrain falls about 6.7 m
 * from the uphill south-west corner to the north-east one; the terrace is
 * level).
 *
 * Photos (Wikimedia Commons; evidence):
 * - "Shrine of the Bab (highres).jpg", JalalV, public domain (front, square on)
 * - "Shrine of the Báb, Haifa 2012.jpg", Lamor100, CC BY-SA 3.0 (corner)
 * - "Shrine of the Báb, Haifa.jpg", Danny Lyulyev, CC BY-SA 3.0 (side, the drum and dome)
 * - "Shrine of The Bab.jpg", Ray in Manila, CC BY 2.0 (side, through cypresses)
 * - "Shrine of the Báb and Bahá'í Gardens 23.JPG", Eviatar Bach, CC BY-SA 3.0 (the arcade from below)
 * - "Haifa Schrein des Báb Kuppel 2.JPG", Zairon, CC BY-SA 4.0 (the drum, cornice and dome)
 * - "Bahai Garden in Haifa Israel.jpg", Dani Lavi 0007, CC BY-SA 4.0 (night, from below)
 * Look-only (not used for shape): "ShrineRestored 04.jpg", Bahá'í World Centre photo.
 *
 * Doubts: which faces carry doors on the base building, and how many bays
 * the short sides have (drawn seven, like the front); the octagon's and the
 * drum's ornament (niches, carved panels, the drum's buttress pinnacles) is
 * simplified; the dome's triangular ornaments are left out.
 *
 * Night: the whole building is floodlit, the dome brightest (night photos
 * from the terraces); the drum's windows glow.
 *
 * Fix pass (flicker): the drum is turned so a flat face sits under each of
 * its eighteen windows, the panes 0.06 m off that face (they were on the
 * true circle, 2 cm off the facets in the detail model); the drum's
 * buttresses run into its face; the dome's ribs run 0.15 m into the tiles
 * and stand 0.16 m proud (their inner face lay 1 cm under the tiles); the
 * octagon's green panels clear its windows' heads.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { bandTris, flat, lathe, ngon, prism, type XY } from './sf-de-young'

type Mat = { part: Part; material: MaterialSpec }

const F = 5.8 // the terrace's top
const HX = 16, HY = 14.5 // the arcade's outer half sizes
const AD = 3.4 // the arcade's depth
const COL = 6.1, APEX = 9.0, CORN = 10.8, PAR = 12.6
const OCT_R = 9.5, OCT_TOP = 17.0
const DR = 6.9, DRUM_TOP = 28.0
const DOME_R = 6.6, CROWN = 36.3, FINIAL = 39.4

function arch(c: number, w: number, b: number, s: number, t: number, n: number): XY[] {
  const h = w / 2, rise = t - s
  const R = (h * h + rise * rise) / (2 * h), cx = h - R, a1 = Math.atan2(rise, -cx)
  const out: XY[] = [[c - h, b], [c + h, b]]
  for (let i = 0; i < n; i++) { const a = (a1 * i) / n; out.push([c + cx + R * Math.cos(a), s + R * Math.sin(a)]) }
  out.push([c, t])
  for (let i = n - 1; i >= 0; i--) { const a = (a1 * i) / n; out.push([c - cx - R * Math.cos(a), s + R * Math.sin(a)]) }
  return out
}
const rect = (u0: number, u1: number, v0: number, v1: number): XY[] => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]
function faceOf(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  const n: V3 = [t[1], -t[0], 0]
  const P = (u: number, v: number, d = 0): V3 => [a[0] + t[0] * u - n[0] * d, a[1] + t[1] * u - n[1] * d, v]
  return { L, t, n, P }
}
type Face = ReturnType<typeof faceOf>
function fill(p: Part, f: Face, rings: XY[][], d = 0, flip = false) {
  const nn: V3 = flip ? [-f.n[0], -f.n[1], 0] : f.n
  for (const [A, B, C] of bandTris(rings)) p.tri(f.P(A[0], A[1], d), f.P(B[0], B[1], d), f.P(C[0], C[1], d), undefined, undefined, undefined, [nn, nn, nn])
}

/**
 * One side of the arcade on face f: the arched screen between column centres, `th` thick (front, back and the arches'
 * soffits), the columns under it.
 */
function arcadeSide(white: Part, granite: Part, f: Face, bays: number, th: number, detail: boolean) {
  const pitch = f.L / bays, cw = 0.42, AN = detail ? 6 : 3
  const holes: XY[][] = []
  for (let k = 0; k < bays; k++) {
    const c = pitch * (k + 0.5), w = pitch - 2 * cw - (k === 0 || k === bays - 1 ? 0.35 : 0)
    const cc = k === 0 ? c + 0.17 : k === bays - 1 ? c - 0.17 : c
    holes.push(arch(cc, w, F + COL, F + COL + 0.6, F + APEX, AN))
  }
  // the screen: from the terrace to the cornice, open below the arches' springing (the columns carry it)
  // the arches' feet touch the screen's bottom edge, so the openings are cut as one ring per bay between the springing
  // line and the arch: fill the bands above the springing with holes lifted a hair
  const lifted = holes.map((h) => h.map(([u, v]) => [u, Math.max(v, F + COL + 0.02)] as XY))
  fill(white, f, [rect(0, f.L, F + COL + 0.01, F + CORN), ...lifted])
  fill(white, f, [rect(0, f.L, F + COL + 0.01, F + CORN), ...lifted], th, true)
  // a narrow fascia strip under the springing line across each column, so the screen's bottom reads closed at the columns
  for (const h of lifted) {
    for (let i = 0; i < h.length; i++) {
      const A = h[i], B = h[(i + 1) % h.length]
      if (Math.abs(A[1] - B[1]) < 1e-6 && A[1] <= F + COL + 0.03) continue
      const du = B[0] - A[0], dv = B[1] - A[1], l = Math.hypot(du, dv) || 1
      const iu = -dv / l, iv = du / l
      const n: V3 = [f.t[0] * iu, f.t[1] * iu, iv]
      white.tri(f.P(A[0], A[1]), f.P(B[0], B[1]), f.P(B[0], B[1], th), undefined, undefined, undefined, [n, n, n])
      white.tri(f.P(A[0], A[1]), f.P(B[0], B[1], th), f.P(A[0], A[1], th), undefined, undefined, undefined, [n, n, n])
    }
  }
  // the screen's underside between arches (over the columns)
  for (let k = 0; k <= bays; k++) {
    const u = pitch * k, u0 = Math.max(0, u - cw), u1 = Math.min(f.L, u + cw)
    const a = f.P(u0, F + COL + 0.01, 0), b = f.P(u1, F + COL + 0.01, 0), c = f.P(u1, F + COL + 0.01, th), d = f.P(u0, F + COL + 0.01, th)
    const dn: V3 = [0, 0, -1]
    white.tri(a, c, b, undefined, undefined, undefined, [dn, dn, dn]); white.tri(a, d, c, undefined, undefined, undefined, [dn, dn, dn])
  }
  // the columns: a base, the shaft, the capital (the corners get square piers)
  for (let k = 0; k <= bays; k++) {
    const q = f.P(pitch * k, 0, th / 2), c: XY = [q[0], q[1]]
    if (k === 0 || k === bays) continue // corners: piers, drawn once per corner
    lathe(white, [[0.42, F], [0.42, F + 0.5], [0.3, F + 0.6]], detail ? 10 : 6, c, 0, false)
    lathe(granite, [[0.3, F + 0.6], [0.26, F + COL - 0.6]], detail ? 10 : 6, c)
    lathe(white, [[0.26, F + COL - 0.6], [0.42, F + COL - 0.15], [0.42, F + COL + 0.02]], detail ? 10 : 6, c, 0, false)
  }
}

function build(detail: boolean): Mat[] {
  const white = new Part(), buff = new Part(), granite = new Part(), gold = new Part(), win = new Part(), green = new Part()
  const SEG = detail ? 36 : 18

  // ---- The terrace: a stone podium under the footprint.
  prism(buff, [[-HX - 0.6, -HY - 0.6], [HX + 0.6, -HY - 0.6], [HX + 0.6, HY + 0.6], [-HX - 0.6, HY + 0.6]], 0, F, white, 0)

  // ---- The base building inside the arcade: honey stone, a door and round windows on each side.
  const BX = HX - AD, BY = HY - AD
  const base: XY[] = [[-BX, -BY], [BX, -BY], [BX, BY], [-BX, BY]]
  prism(buff, base, F, F + CORN, null)
  for (let s = 0; s < 4; s++) {
    const f = faceOf(base[s], base[(s + 1) % 4])
    fill(win, f, [arch(f.L / 2, 2.0, F, F + 3.0, F + 4.1, detail ? 5 : 3)], -0.05)
    for (const u of [f.L / 2 - 4.6, f.L / 2 + 4.6]) fill(win, f, [ngon(u, F + 5.8, 0.55, detail ? 12 : 8)], -0.05)
  }

  // ---- The arcade round it: seven bays a side, granite columns, white arches; the corner piers.
  const out: XY[] = [[-HX, -HY], [HX, -HY], [HX, HY], [-HX, HY]]
  for (let s = 0; s < 4; s++) arcadeSide(white, granite, faceOf(out[s], out[(s + 1) % 4]), 7, 0.7, detail)
  for (const [x, y] of out) {
    const sx = Math.sign(x), sy = Math.sign(y)
    prism(white, [[x - sx * 1.1, y - sy * 1.1], [x, y - sy * 1.1], [x, y], [x - sx * 1.1, y]], F, F + COL + 0.02, null)
  }
  // the roof over the arcade and the base building, the cornice band and the parapet with its mosaic panels
  flat(white, out, F + CORN)
  for (let s = 0; s < 4; s++) {
    const f = faceOf(out[s], out[(s + 1) % 4])
    // the parapet: a wall 0.5 m thick from the cornice up
    fill(white, f, [rect(0, f.L, F + CORN, F + PAR)], -0.25)
    fill(white, f, [rect(0, f.L, F + CORN, F + PAR)], 0.25, true)
    const a = f.P(0, 0, -0.25), b = f.P(f.L, 0, -0.25), c = f.P(f.L, 0, 0.25), d = f.P(0, 0, 0.25)
    flat(white, [[a[0], a[1]], [b[0], b[1]], [c[0], c[1]], [d[0], d[1]]], F + PAR)
    // the cornice's projecting band
    const pa = f.P(0, 0, -0.55), pb = f.P(f.L, 0, -0.55)
    fill(white, faceOf([pa[0], pa[1]], [pb[0], pb[1]]), [rect(0, f.L, F + CORN - 0.6, F + CORN - 0.1)])
    flat(white, [[pa[0], pa[1]], [pb[0], pb[1]], [b[0], b[1]], [a[0], a[1]]], F + CORN - 0.1)
    flat(white, [[pa[0], pa[1]], [pb[0], pb[1]], [b[0], b[1]], [a[0], a[1]]], F + CORN - 0.6, false)
    // panels framed in green, one per bay
    const n = 7, pitch = f.L / n
    for (let k = 0; k < n; k++) {
      const u = pitch * (k + 0.5), w = pitch * 0.78
      fill(green, f, [rect(u - w / 2, u + w / 2, F + CORN + 0.35, F + PAR - 0.35), rect(u - w / 2 + 0.25, u + w / 2 - 0.25, F + CORN + 0.6, F + PAR - 0.6)], -0.29)
      if (detail && k > 0) {
        const q = f.P(pitch * k, 0, 0)
        prism(white, ngon(q[0], q[1], 0.32, 4, Math.PI / 4), F + PAR, F + PAR + 0.5, white)
        lathe(white, [[0.22, F + PAR + 0.5], [0.001, F + PAR + 1.3]], 4, [q[0], q[1]], Math.PI / 4, false)
      }
    }
  }
  // the corner pinnacles
  for (const [x, y] of out) {
    const c: XY = [x - Math.sign(x) * 0.6, y - Math.sign(y) * 0.6]
    prism(white, ngon(c[0], c[1], 0.75, 4, Math.PI / 4), F + CORN, F + PAR + 0.7, white)
    lathe(white, [[0.55, F + PAR + 0.7], [0.5, F + PAR + 1.6], [0.001, F + PAR + 4.4]], detail ? 8 : 4, c, Math.PI / 4, false)
  }

  // ---- The octagon: white, a small arched window on each face, a pinnacle on each corner, the balustrade.
  const oct = ngon(0, 0, OCT_R, 8, Math.PI / 8)
  prism(white, oct, F + CORN, F + OCT_TOP, white, 0.3)
  for (let i = 0; i < 8; i++) {
    const f = faceOf(oct[i], oct[(i + 1) % 8])
    fill(win, f, [arch(f.L / 2, 1.5, F + CORN + 2.4, F + CORN + 4.0, F + CORN + 4.8, detail ? 4 : 2)], -0.05)
    if (detail) fill(green, f, [rect(0.6, f.L - 0.6, F + OCT_TOP - 1.35, F + OCT_TOP - 0.65), rect(0.85, f.L - 0.85, F + OCT_TOP - 1.15, F + OCT_TOP - 0.85)], -0.05)
    const q = oct[i]
    lathe(white, [[0.5, F + OCT_TOP - 1.2], [0.45, F + OCT_TOP + 1.2], [0.001, F + OCT_TOP + 4.4]], detail ? 8 : 4, q, Math.PI / 4, false)
  }
  // the balustrade: a low pierced rail round the octagon's top, drawn as a thin ring wall
  lathe(white, [[OCT_R * 0.88, F + OCT_TOP], [OCT_R * 0.88, F + OCT_TOP + 1.0], [OCT_R * 0.84, F + OCT_TOP + 1.0], [OCT_R * 0.84, F + OCT_TOP]], 8, [0, 0], Math.PI / 8, false)

  // ---- The drum, its eighteen windows and the cornice.
  // turned so a flat face sits under each window (the windows' centres are at 10 + 20k degrees)
  const NW = 18, DA = Math.PI / NW - Math.PI / SEG
  lathe(white, [[DR, F + OCT_TOP], [DR, F + DRUM_TOP]], SEG, [0, 0], DA, true)
  for (let k = 0; k < NW; k++) {
    const a = ((k + 0.5) / NW) * 2 * Math.PI, half = 0.36 * (Math.PI / NW)
    // the pane on the drum's flat face under it, 0.06 m out (it was on the true circle, a hair off the facets)
    const dd = DR * Math.cos(Math.PI / SEG) + 0.06
    const P = (aa: number, z: number): V3 => {
      const tt = dd * Math.tan(aa - a)
      return [dd * Math.cos(a) - tt * Math.sin(a), dd * Math.sin(a) + tt * Math.cos(a), z]
    }
    const nn: V3 = [Math.cos(a), Math.sin(a), 0]
    const z0 = F + OCT_TOP + 2.2, z1 = F + DRUM_TOP - 3.0, zt = F + DRUM_TOP - 2.0
    const pts = [P(a - half, z0), P(a + half, z0), P(a + half, z1), P(a, zt), P(a - half, z1)]
    for (let i = 1; i < pts.length - 1; i++) win.tri(pts[0], pts[i], pts[i + 1], undefined, undefined, undefined, [nn, nn, nn])
    if (detail) {
      // the buttress between windows, its pinnacle above the balustrade line
      const b = a + Math.PI / NW, c: XY = [(DR + 0.15) * Math.cos(b), (DR + 0.15) * Math.sin(b)] // run into the drum's face
      prism(white, ngon(c[0], c[1], 0.32, 4, b + Math.PI / 4), F + OCT_TOP, F + DRUM_TOP - 1.6, white)
      lathe(white, [[0.26, F + DRUM_TOP - 1.6], [0.001, F + DRUM_TOP - 0.2]], 4, c, b + Math.PI / 4, false)
    }
  }
  lathe(white, [[DR, F + DRUM_TOP], [8.2, F + DRUM_TOP + 0.6], [8.2, F + DRUM_TOP + 1.2], [DOME_R, F + DRUM_TOP + 1.2]], SEG, [0, 0], 0, false)
  flat(white, ngon(0, 0, 8.2, SEG), F + DRUM_TOP, false)

  // ---- The gilded dome, slightly raised, with its ribs; the crown and finial.
  const z1 = F + DRUM_TOP + 1.2, h = F + CROWN - z1
  const prof: [number, number][] = [[DOME_R, z1], [DOME_R * 0.99, z1 + h * 0.15], [DOME_R * 0.94, z1 + h * 0.35], [DOME_R * 0.83, z1 + h * 0.55], [DOME_R * 0.64, z1 + h * 0.75], [DOME_R * 0.36, z1 + h * 0.92], [0.9, z1 + h * 0.98], [0.001, F + CROWN]]
  lathe(gold, prof, SEG)
  if (detail) {
    // 18 white ribs standing a little proud, from the foot to the crown
    for (let k = 0; k < NW; k++) {
      const a = (k / NW) * 2 * Math.PI
      const sec: V3[][] = prof.slice(0, -1).map(([r, z]) => {
        // run 0.15 m into the dome and stand 0.16 m proud (the inner face was 1 cm under the tiles)
        const w = 0.07
        return [[r - 0.15, -w], [r + 0.16, -w], [r + 0.16, w], [r - 0.15, w]].map(([R, t]) => [R * Math.cos(a) - t * Math.sin(a), R * Math.sin(a) + t * Math.cos(a), z] as V3)
      })
      white.sweep(sec)
    }
  }
  lathe(white, [[0.9, F + CROWN - 0.3], [1.0, F + CROWN + 0.3], [0.6, F + CROWN + 0.9], [0.7, F + CROWN + 1.3], [0.25, F + CROWN + 1.6]], detail ? 12 : 8, [0, 0], 0, false)
  lathe(gold, [[0.25, F + CROWN + 1.6], [0.32, F + CROWN + 2.1], [0.1, F + CROWN + 2.4], [0.001, F + FINIAL]], 6)

  const lit = (p: V3, n: V3) => (n[2] > 0.85 ? 0.4 : 0.95)
  return [
    { part: white, material: { ...finish('bab-white-stone', 0xf3ecdf), floodlight: lit } },
    { part: buff, material: { ...finish('bab-honey-stone', 0xdcc39a), floodlight: (p: V3) => (p[2] > F ? 0.7 : 0.3) } },
    { part: granite, material: { ...finish('bab-rose-granite', 0xd4a69a), floodlight: () => 0.8 } },
    { part: gold, material: { ...finish('bab-gilded-tile', 0xd9b257, 0.45), floodlight: () => 1 } },
    { part: win, material: { name: 'window', color: 0x5d6673, roughness: 0.4 } },
    { part: green, material: finish('bab-green-mosaic', 0x8fb59e) },
  ].filter((p) => p.part.triangles > 0)
}

async function write(file: string, parts: Mat[], limit: number, bytes: number) {
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  if (triangles > limit) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Shrine of the Báb', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 28.7, elevation: 0, height: F + FINIAL,
  })
  if (glb.length > bytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write('haifa-shrine-of-the-bab.glb', build(false), 5000, 250_000)
  await write('haifa-shrine-of-the-bab.detail.glb', build(true), 40_000, 1536 * 1024)
}
