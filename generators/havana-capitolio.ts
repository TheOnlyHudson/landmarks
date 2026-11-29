/**
 * El Capitolio (Capitolio Nacional de Cuba), Havana — procedural, CC0-1.0.
 *
 *   bun generators/havana-capitolio.ts
 *
 * Writes models/havana-capitolio.glb (low) and models/havana-capitolio.detail.glb.
 *
 * Scope: the long neoclassical body (two wings with giant colonnades and
 * rounded ends), the central block with its portico of 12 columns (two rows
 * of six) and the CAPITOLIO attic, the monumental stair with the two bronze
 * statues on its cheeks, and the 92 m dome: drum, peristyle, attic with
 * arched windows, gilded ribbed dome and colonnaded lantern. Not the
 * gardens, the street or the Paseo del Prado.
 *
 * Frame: origin at the centroid of OSM relation/12639209 (-82.3597057 E
 * 23.1352441 N), turned to bearing 79: model +x runs along the body
 * (compass 169, towards the south wing), +y is the east front on the Prado.
 *
 * Evidence
 *  - OSM (OSM API, 2026-11): relation/12639209 (outline 206.4 × 78 m, rounded
 *    wing ends, height 30); dome parts way/936188234 (35.3 m, 60 m),
 *    252058567 (33.5 m, 65 m), 936188235 (27.2 m, 70 m), 279915567 (25.2 m,
 *    dome to 75 m), 1203477398 (16.3 m, 80 m), 1203477399 (10 m, 85 m),
 *    279915568 (7.2 m, 90 m), 936188236 (92 m).
 *  - Published (Wikipedia "El Capitolio"): 1926–29, 207 m long, dome
 *    91.73 m; central portico of 12 columns; restored 2013–2019 with the
 *    dome regilded.
 *  - Photos (Wikimedia Commons):
 *    1 "El Capitolio de La Habana (Jan 2014).jpg", Gorupdebesanez, CC BY-SA
 *      3.0 — the east front square on: heights of body, attic, dome stages;
 *    2 "El Capitolio de La Habana (Dome, Jan 2014).jpg", Gorupdebesanez,
 *      CC BY-SA 3.0 — the dome close up: drum, peristyle, attic, ribs, lantern;
 *    3 "El Capitolio, La Habana, 2024.jpg", Dudva, CC0, and "Havana
 *      Capitolio in 2019.jpg", Tacorontey, CC BY-SA 4.0 — the portico, the
 *      stair and statues, the gilded dome after restoration;
 *    4 "Capitolio Nacional de Cuba (La Habana).jpg", Antonio Hernández Mena,
 *      CC0 — the rounded north end;
 *    5 "El Capitolio Havana Cuba.jpg", Nigel Pacquette, CC BY-SA 3.0, and
 *      "Capitolio full.jpg", Yomangani, public domain — from above, the wing
 *      colonnades and roofs;
 *    6 "09423 - Havanna Capitol E facade.jpg", Virtual-Pano, CC BY 4.0 —
 *      the east facade at night (floodlighting).
 * Measured (OSM): plan, dome heights and diameters.
 * Published: 92 m dome.
 * Estimated (photos 1, 3): body 30 m (rusticated base 4.5 m, giant order to
 *   23 m, attic to 30 m), portico floor 7 m, portico columns 16 m, attic
 *   block to 39 m, stair 18 m deep in front of the portico.
 * Simplified: the wings' inner courts are filled; capitals and reliefs are
 *   left out; the statues are simple bronze figures.
 * Look-only: none.
 * Doubts: the stair runs past the OSM outline (OSM leaves it out); the
 *   west front is drawn with windows only.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archPanel, box, crect, extrude, fan, latheFlat, latheSmooth, quadN, saveLods, triN, wallPanel, type Mat, type XY } from './chichen-itza-el-castillo'

const Y0 = -31.5, Y1 = 28.2 // wings' west and east faces
const XC = 16 // central block half width
const XW = 79 // wing ends (rounded beyond)
const APSE: [number, number, number] = [82.5, -2, 20.5] // |x| of centre, y, radius
const ZB = 4.5, ZE = 23, ZT = 30 // base, entablature, top of attic
const DOME: XY = [0, 16.9]

function build(detail: boolean): Mat[] {
  const stone = new Part()
  const trim = new Part() // columns, cornices, balustrades: the paler stone
  const win = new Part()
  const roof = new Part()
  const gold = new Part() // the gilded dome panels and the lantern's cupola
  const bronze = new Part()

  const ring = (x0: number, x1: number, y0: number, y1: number, z: number, d = 0) => crect((x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2 + d, (y1 - y0) / 2 + d, z)
  /** A block: rusticated base step, wall, a projecting cornice, attic, flat roof. */
  const block = (x0: number, x1: number, y0: number, y1: number, ztop = ZT) => {
    stone.loft([ring(x0, x1, y0, y1, 0, 0.3), ring(x0, x1, y0, y1, ZB, 0.3)])
    const a = ring(x0, x1, y0, y1, ZB, 0.3), b = ring(x0, x1, y0, y1, ZB)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; stone.quad(a[i], a[j], b[j], b[i]) }
    stone.loft([ring(x0, x1, y0, y1, ZB), ring(x0, x1, y0, y1, ZE)])
    trim.loft([ring(x0, x1, y0, y1, ZE), ring(x0, x1, y0, y1, ZE, 0.7), ring(x0, x1, y0, y1, ZE + 1.4, 0.7), ring(x0, x1, y0, y1, ZE + 1.4)])
    stone.loft([ring(x0, x1, y0, y1, ZE + 1.4), ring(x0, x1, y0, y1, ztop - 0.6)])
    trim.loft([ring(x0, x1, y0, y1, ztop - 0.6), ring(x0, x1, y0, y1, ztop - 0.6, 0.3), ring(x0, x1, y0, y1, ztop, 0.3)])
    fan(roof, ring(x0, x1, y0, y1, ztop, 0.3), true)
  }

  // ---- the wings, with giant colonnades on the east front and windows
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? -XW : XC, x1 = s < 0 ? -XC : XW
    block(x0, x1, Y0, Y1 - 3.4)
    // the colonnade: columns in front of the recessed wall, carrying the entablature
    const n = detail ? 13 : 9
    const xa = Math.min(Math.abs(x0), Math.abs(x1)) + 2.5, xb = XW - 2.5
    for (let k = 0; k < n; k++) {
      const x = s * (xa + ((xb - xa) * k) / (n - 1))
      latheSmooth(trim, x, Y1 - 0.8, [[0.85, ZB], [0.8, ZE - 1.5], [0.95, ZE - 0.6]], detail ? 10 : 6)
      box(trim, x - 1.05, x + 1.05, Y1 - 1.85, Y1 + 0.25, ZE - 0.6, ZE)
      // window panels in the loggia behind, two storeys
      wallPanel(win, x + s * ((xb - xa) / (n - 1)) * 0.5 * (k < n - 1 ? 1 : 0), Y1 - 3.4, [0, 1], 2.8, ZB + 1.2, ZB + 6.5, 0.04)
      wallPanel(win, x + s * ((xb - xa) / (n - 1)) * 0.5 * (k < n - 1 ? 1 : 0), Y1 - 3.4, [0, 1], 2.8, ZB + 8.6, ZE - 2.0, 0.04)
    }
    // the entablature carried forward over the colonnade
    trim.loft([ring(x0, x1, Y1 - 3.4, Y1 + 0.3, ZE), ring(x0, x1, Y1 - 3.4, Y1 + 0.3, ZE + 1.4)])
    fan(trim, ring(x0, x1, Y1 - 3.4, Y1 + 0.3, ZE + 1.4), true)
    fan(trim, ring(x0, x1, Y1 - 3.4, Y1 + 0.3, ZE), false)
    // the loggia floor
    box(stone, x0, x1, Y1 - 3.6, Y1 + 0.3, 0, ZB)
    // west front: arched ground-floor windows and two upper rows
    const m = detail ? 14 : 8
    for (let k = 0; k < m; k++) {
      const x = s * (XC + 3 + ((XW - XC - 6) * (k + 0.5)) / m)
      archPanel(win, x, Y0, [0, -1], 1.6, 1.0, 2.9, 0.32, detail ? 8 : 4)
      wallPanel(win, x, Y0, [0, -1], 1.8, ZB + 2.0, ZB + 6.6, 0.04)
      wallPanel(win, x, Y0, [0, -1], 1.8, ZB + 9.0, ZE - 2.0, 0.04)
      // ground floor arches on the east front too
      archPanel(win, x, Y1 + 0.3, [0, 1], 1.6, 1.0, 2.9, 0.32, detail ? 8 : 4)
    }
    // the rounded end: a half drum
    const [ax, ay, ar] = APSE
    const seg = detail ? 16 : 10
    const half: XY[] = []
    for (let k = 0; k <= seg; k++) {
      const t = -Math.PI / 2 + (k / seg) * Math.PI
      half.push([s * (ax + ar * Math.cos(t)), ay + ar * Math.sin(t) * 1])
    }
    const poly: XY[] = s > 0 ? [[XW - 0.5, ay - ar], ...half, [XW - 0.5, ay + ar]] : [[-XW + 0.5, ay + ar], ...half.map(([x, y]) => [x, y] as XY).reverse().map(([x, y]) => [x, y] as XY), [-XW + 0.5, ay - ar]]
    const ccw = (p: XY[]) => { let a = 0; for (let i = 0; i < p.length; i++) { const j = (i + 1) % p.length; a += p[i][0] * p[j][1] - p[j][0] * p[i][1] } return a > 0 ? p : [...p].reverse() }
    const P = ccw(poly)
    extrude(stone, P, 0, ZE, false, false)
    const grow = (d: number): XY[] => P.map(([x, y]) => { const dx = x - s * ax, dy = y - ay, l = Math.hypot(dx, dy) || 1; return [x + (dx / l) * d * (Math.abs(x) > XW ? 1 : 0), y + (dy / l) * d * (Math.abs(x) > XW ? 1 : 0)] as XY })
    extrude(trim, grow(0.6), ZE, ZE + 1.4, false, false)
    extrude(stone, P, ZE + 1.4, ZT, true, false)
    // windows round the end: three tiers
    for (let k = 1; k < seg; k++) {
      const t = -Math.PI / 2 + ((k + 0.5) / seg) * Math.PI
      if (k === seg - 1) continue
      const nx = Math.cos(t) * s, ny = Math.sin(t)
      const px = s * ax + nx * ar, py = ay + ny * ar
      archPanel(win, px, py, [nx, ny], 1.5, 1.0, 2.8, 0.06, detail ? 8 : 4)
      wallPanel(win, px, py, [nx, ny], 1.7, ZB + 2.0, ZB + 6.6, 0.06)
      wallPanel(win, px, py, [nx, ny], 1.7, ZB + 9.0, ZE - 2.0, 0.06)
    }
  }

  // ---- the central block, the portico and the attic
  block(-XC, XC, -38.7, 31.0)
  const PY0 = 31.0, PY1 = 39.3, ZP = 7 // portico depth and floor
  box(stone, -18.5, 18.5, PY0 - 0.5, PY1, 0, ZP)
  // solid end piers either side of the columns
  for (const sx of [-1, 1]) box(stone, sx < 0 ? -18.5 : 15.2, sx < 0 ? -15.2 : 18.5, PY0 - 6, PY1, ZP, ZP + 15.2)
  // portico: two rows of six columns
  for (const y of [PY1 - 1.2, PY1 - 5.0]) for (let k = 0; k < 6; k++) {
    const x = -12.0 + k * 4.8
    latheSmooth(trim, x, y, [[1.0, ZP], [0.92, ZP + 14.2], [1.1, ZP + 15.2]], detail ? 12 : 8)
  }
  // doors in the back wall of the portico
  for (const x of [-5, 0, 5]) wallPanel(win, x, PY0, [0, 1], 2.4, ZP, ZP + 5.5, 0.04)
  // entablature and the attic with its cornice
  trim.loft([ring(-18.9, 18.9, PY0 - 6, PY1 + 0.4, ZP + 15.2), ring(-18.9, 18.9, PY0 - 6, PY1 + 0.4, ZP + 18.6)])
  fan(trim, ring(-18.9, 18.9, PY0 - 6, PY1 + 0.4, ZP + 15.2), false)
  stone.loft([ring(-18.5, 18.5, PY0 - 6, PY1, ZP + 18.6), ring(-18.5, 18.5, PY0 - 6, PY1, 33.5)])
  trim.loft([ring(-18.5, 18.5, PY0 - 6, PY1, 33.5), ring(-18.5, 18.5, PY0 - 6, PY1, 33.5, 0.9), ring(-18.5, 18.5, PY0 - 6, PY1, 34.6, 0.9), ring(-18.5, 18.5, PY0 - 6, PY1, 34.6)])
  // the tall attic block that carries the dome
  stone.loft([ring(-18.5, 18.5, -3, PY1, 34.6), ring(-18.5, 18.5, -3, PY1, 38.4)])
  trim.loft([ring(-18.5, 18.5, -3, PY1, 38.4), ring(-18.5, 18.5, -3, PY1, 38.4, 0.4), ring(-18.5, 18.5, -3, PY1, 39.2, 0.4)])
  fan(roof, ring(-18.5, 18.5, -3, PY1, 39.2, 0.4), true)
  // and the lower block behind, up to the body's attic
  stone.loft([ring(-15, 15, PY0 - 6, PY0, ZP), ring(-15, 15, PY0 - 6, PY0, ZP + 15.2)])

  // ---- the monumental stair, its cheeks and the two statues
  {
    const yA = PY1, yB = PY1 + 18, hw = 14
    const n = detail ? 40 : 12
    for (let s = 0; s < n; s++) {
      const y0 = yB - ((yB - yA) * s) / n, y1 = yB - ((yB - yA) * (s + 1)) / n
      const z0 = (ZP * s) / n, z1 = (ZP * (s + 1)) / n
      quadN(stone, [-hw, y0, z0], [hw, y0, z0], [hw, y0, z1], [-hw, y0, z1], [0, 1, 0])
      quadN(trim, [-hw, y0, z1], [hw, y0, z1], [hw, y1, z1], [-hw, y1, z1], [0, 0, 1])
    }
    for (const sx of [-1, 1]) {
      const i0 = sx * hw, i1 = sx * (hw + 3.2)
      const x0 = Math.min(i0, i1), x1 = Math.max(i0, i1)
      // the cheek: a sloped wall with a pedestal at the top for the statue
      const pts: XY[] = [[yB + 1, 0], [yB + 1, 1.4], [yA + 6, ZP + 1.2], [yA + 6, ZP + 3.6], [yA, ZP + 3.6], [yA, 0]]
      for (const x of [x0, x1]) for (let i = 1; i < pts.length - 1; i++) {
        const A: V3 = [x, pts[0][0], pts[0][1]], B: V3 = [x, pts[i][0], pts[i][1]], C: V3 = [x, pts[i + 1][0], pts[i + 1][1]]
        triN(stone, A, B, C, [x === x0 ? -1 : 1, 0, 0])
      }
      const cyz: XY = [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length]
      for (let i = 0; i < pts.length - 1; i++) {
        const [ya, za] = pts[i], [yb, zb] = pts[i + 1]
        let ny = zb - za, nz = -(yb - ya)
        const my = (ya + yb) / 2 - cyz[0], mz = (za + zb) / 2 - cyz[1]
        if (ny * my + nz * mz < 0) { ny = -ny; nz = -nz }
        quadN(stone, [x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], [0, ny, nz])
      }
      // statue on the pedestal
      const cx = (x0 + x1) / 2, cy = yA + 3
      latheFlat(bronze, cx, cy, [[1.3, ZP + 3.6], [1.1, ZP + 6.4], [0.9, ZP + 9.0], [0.45, ZP + 9.6], [0.4, ZP + 10.3], [0, ZP + 10.6]], detail ? 10 : 6)
    }
  }

  // ---- the dome
  {
    const [cx, cy] = DOME
    const seg = detail ? 48 : 24
    latheFlat(stone, cx, cy, [[17.0, 39.2], [17.0, 41.0], [16.0, 41.0]], seg, 0, false)
    // the drum inside the peristyle with windows
    latheFlat(stone, cx, cy, [[14.4, 41.0], [14.4, 57.0]], seg, 0, false)
    const nc = detail ? 28 : 16
    for (let k = 0; k < nc; k++) {
      const a = (k / nc) * Math.PI * 2
      const x = cx + Math.cos(a) * 16.4, y = cy + Math.sin(a) * 16.4
      latheSmooth(trim, x, y, [[0.75, 41.0], [0.68, 55.6], [0.85, 56.6]], detail ? 8 : 5)
      const wa = a + Math.PI / nc
      wallPanel(win, cx + Math.cos(wa) * 14.4, cy + Math.sin(wa) * 14.4, [Math.cos(wa), Math.sin(wa)], 1.6, 45, 53, 0.05)
    }
    // entablature ring, balustrade, the attic drum with arched windows
    latheFlat(trim, cx, cy, [[17.4, 56.6], [17.7, 57.6], [17.7, 59.4], [16.0, 59.4], [16.0, 60.6], [15.5, 60.6]], seg, 0, false)
    latheFlat(stone, cx, cy, [[15.5, 60.6], [15.5, 66.0]], seg, 0, false)
    latheFlat(trim, cx, cy, [[15.5, 66.0], [16.0, 66.6], [16.0, 67.2], [14.6, 67.2]], seg, 0, false)
    const na = detail ? 16 : 8
    for (let k = 0; k < na; k++) {
      const a = (k / na) * Math.PI * 2
      archPanel(win, cx + Math.cos(a) * 15.5, cy + Math.sin(a) * 15.5, [Math.cos(a), Math.sin(a)], 1.5, 61.6, 64.0, 0.05, detail ? 6 : 4)
    }
    // the dome: gilded panels between white ribs
    const prof: XY[] = []
    const n = detail ? 12 : 7
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * (Math.PI / 2)
      prof.push([Math.max(3.4, 14.6 * Math.cos(t)), 67.2 + 12.6 * Math.sin(t)])
    }
    latheSmooth(gold, cx, cy, prof, seg)
    const ribs = 16
    for (let k = 0; k < ribs; k++) {
      const a = (k / ribs) * Math.PI * 2
      const c = Math.cos(a), s = Math.sin(a)
      for (let i = 0; i < n; i++) {
        const [r0, z0] = prof[i], [r1, z1] = prof[i + 1]
        const w0 = 0.45, w1 = 0.45, o = 0.25
        const P = (r: number, z: number, w: number, out: number): V3 => [cx + c * (r + out) - s * w, cy + s * (r + out) + c * w, z]
        quadN(trim, P(r0, z0, -w0, o), P(r0, z0, w0, o), P(r1, z1, w1, o), P(r1, z1, -w1, o), [c * (z1 - z0), s * (z1 - z0), r0 - r1])
        for (const sg of [-1, 1]) quadN(trim, P(r0, z0, sg * w0, 0), P(r0, z0, sg * w0, o), P(r1, z1, sg * w1, o), P(r1, z1, sg * w1, 0), [-s * sg, c * sg, 0])
      }
    }
    // lantern: a ring of columns, a little gilded cupola, the spire
    latheFlat(trim, cx, cy, [[4.4, 79.4], [4.4, 80.4], [3.6, 80.4]], detail ? 16 : 10, 0, false)
    if (detail) {
      latheFlat(stone, cx, cy, [[2.4, 80.4], [2.4, 85.4]], 12, 0, false)
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2
        latheSmooth(trim, cx + Math.cos(a) * 3.3, cy + Math.sin(a) * 3.3, [[0.28, 80.4], [0.25, 85.4]], 6)
      }
    } else latheFlat(trim, cx, cy, [[3.3, 80.4], [3.3, 85.4]], 10, 0, false)
    latheFlat(trim, cx, cy, [[3.8, 85.4], [3.8, 86.2]], detail ? 16 : 10, 0, false)
    latheSmooth(gold, cx, cy, [[3.6, 86.2], [3.0, 87.6], [1.6, 88.8], [0.4, 89.2]], detail ? 16 : 10)
    latheFlat(bronze, cx, cy, [[0.35, 89.0], [0.05, 92.0]], 6)
  }

  return [
    { part: stone, material: { ...finish('capitolio-stone', 0xe6e1d6), floodlight: (_p: V3, n: V3) => (n[2] > 0.8 ? 0.2 : 0.8) } },
    { part: trim, material: { ...finish('capitolio-trim', 0xf2eee6), floodlight: (_p: V3, n: V3) => (n[2] > 0.8 ? 0.2 : 0.85) } },
    { part: win, material: PALETTE.window },
    { part: roof, material: finish('capitolio-roof', 0xbdb8ad) },
    { part: gold, material: { ...finish('capitolio-gilt', 0xd6b765, 0.5), floodlight: () => 0.6 } },
    { part: bronze, material: finish('capitolio-bronze', 0x5b5650) },
  ]
}

if (import.meta.main) {
  const extras = { bearing: 79, osm: 'relation/12639209' }
  await saveLods('havana-capitolio', 'El Capitolio', build(false), build(true), extras, 6500)
}
