/**
 * Schönbrunn Palace (Schloss Schönbrunn), Vienna — the main palace building
 * with its courtyard wings. Procedural, CC0-1.0, no textures.
 * bun generators/vienna-schonbrunn-palace.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/vienna-schonbrunn-palace.glb, the low model (≤ 5,000 triangles):
 *   the 180 m Baroque range in Schönbrunn yellow with its pale colossal
 *   pilasters, cornice and balustrade, a window panel per real window in
 *   four storeys, the taller central block with its attic storey, rounded
 *   garden corners and low copper roof, the hipped brown roofs, the end
 *   wings round the cour d'honneur, the glass-roofed light courts, and both
 *   external staircases: the columned terrace with its L-shaped flights on
 *   the garden side and the double curved staircase on the courtyard side.
 * - models/vienna-schonbrunn-palace.detail.glb (≤ 40,000 triangles), drawn
 *   from zoom 16: the same, with window surrounds and pediments, pierced
 *   balustrades with statues and vases on their pedestals, round terrace
 *   columns, stepped stair flights, chimneys and dormers, the courtyard
 *   clock and the sculpture groups on the central attic.
 *
 * Frame: built turned to the palace's axis. The long garden front runs at
 * 109.8° true (OSM way/8756754 edges), so the placement bearing is 19.8:
 * +x runs along the front towards the east wing, +y towards the cour
 * d'honneur (north-north-east), -y towards the garden and the Gloriette.
 * Origin = area centroid of the OSM outline (lng 16.3122906, lat
 * 48.1849438). The palace is symmetric about x = 0.7 in this frame (the
 * outline's ends at -89.2 and 90.4, the central block at -17.7..19.4); the
 * model is built symmetric about that line.
 *
 * Evidence
 * - OSM way/8756754 (building=castle, "Schloss Schönbrunn") and its parts:
 *   way/807610174 (main range, 25 m with a 5 m hipped roof), way/807610172
 *   and way/807610173 (end pavilions, 25 m hipped), way/807610175 (central
 *   block, 25 m), way/807610176 (copper roof on it, 25–29 m), the light
 *   courts way/95454922, way/95454928, way/95454935, way/807610167,
 *   way/807610168 (13 m, glass roofs), the wing ends way/807610170,
 *   way/807610171 (13 m) and the staircases way/807745171..807745184
 *   (2.5–5 m). © OpenStreetMap contributors, ODbL.
 * - Published: main building 1740s remodelling by Nikolaus Pacassi;
 *   1,441 rooms; garden front about 180 m (Wikipedia "Schönbrunn Palace").
 * - Mapterhorn terrain (z15): the site is nearly flat, the ground rising
 *   about 1 m from the courtyard side (lowest, y = 0) to the garden side.
 * - Photos (Wikimedia Commons), all looked at side by side with renders:
 *   "Schloss Schönbrunn Wien 2014.jpg" (Thomas Wolf, www.foto-tw.de,
 *     CC BY-SA 3.0 de: the whole garden front from the Gloriette, frontal;
 *     used rectified for bays, storey lines, roof and colours),
 *   "Partie centrale façade château Schönbrunn côté Jardins lumière soir
 *     hiver.jpg" (Jebulon, CC0: the garden side of the central block,
 *     terrace, columns, flights, attic, statues),
 *   "Wien, Schloss Schönbrunn, Gartenseite (1).jpg" (Dguendel, CC BY 3.0:
 *     garden side oblique from the south-west: rounded corners, terrace),
 *   "Schönbrunn von der Gartenseite.JPG" (Klarethe, CC BY-SA 3.0 at: the
 *     garden front whole),
 *   "Façade nord château Schönbrunn Vienna.jpg" (Jebulon, CC0: the
 *     courtyard front, central risalit with clock, the curved double
 *     staircase, the arched piano nobile of the central range),
 *   "L03 032 Schloss Schönbrunn, Ehrenhof.jpg" (Falk2, CC BY-SA 4.0: the
 *     cour d'honneur with both wings and the dark-looking north slopes).
 *
 * Numbers. Measured from the rectified Gloriette photo (10.2 px/m from the
 * 180 m front) and the frontal central-block photo (17.8 px/m from its 37 m
 * width): ground-floor windows 0.5–3.6 m, string course 4.9–5.5, piano
 * nobile windows 6.0–9.6 (arched to 10.4 in the central block), small
 * mezzanine windows 11.2–12.6, top-storey windows 13.8–16.0, cornice
 * 17.4–18.4, balustrade to 19.8, roof ridges about 24–25 (OSM 25), the
 * central attic windows 19.8–23.5 with its cornice to 25.6 and balustrade
 * to 26.9, the statue groups to about 29 (OSM roof 29). Bays 3.6–4.1 m
 * (19 windows over 72 m on each garden wing). Garden terrace 5.6 m high on
 * paired columns, flights down to a landing at 2.6 m (OSM parts). The
 * courtyard terrace 5.3 m. Roof pitch about 31° (estimated from photos).
 * Plan from OSM, symmetrised; the west end's light courts are drawn as the
 * east end's (estimated: the west courts are laid out slightly differently
 * in OSM and are only seen from above).
 *
 * Colours, sampled from the daylight photos and pulled to the palette:
 * Schönbrunn yellow walls (photos #e0b45d–#f0d5ac) 0xeccb7f; the pilasters,
 * cornices, balustrades, columns and stairs are off-white (trim); the roofs
 * a muted red-brown (sampled #826967–#896d6c in the frontal photo, darker
 * brown in low sun) pulled to 0x9e837b; the shutters and windows dark green
 * (#0b2924 in shade), pulled to 0x5d7768; the central low roof green copper.
 * The assignment mentions green copper and grey roofs: in every photo the
 * long roofs are red-brown tile, and only the central low roof is copper.
 *
 * Doubts: the inner faces of the light courts and the roofs' exact hip lines
 * are seen only from far off; dormers and chimneys are placed by rhythm, not
 * one by one; the end wings' courtyard faces are photographed at an angle.
 * The garden side stands on ground about 1 m higher than the courtyard, so
 * its lowest metre sinks into the terrain.
 *
 * Night: the palace is floodlit: walls and trim carry _FLOODLIGHT, the
 * windows glow.
 *
 * Fix pass (2026-12): the light courts' upper walls faced into the palace
 * (inside out), so from above the courts showed straight through to the
 * hollow inside; they now face the court. In detail the ground floor's
 * rustication lines were strips 0.03 m proud running across the windows
 * and the garden doors (they flickered with both); they are small ledges
 * 0.15 m proud, broken round each opening. The detail chimneys start just
 * into the roof under their lowest corner (they began 2.5 m down and
 * touched nothing), and the courtyard clock's plinth stands on the attic
 * instead of hanging 0.2 m above it.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { at, box, fanPlane, lathe, obox, prism, qf, quadHip, tf, writeModel, type P2, type PF, type XY } from './prague-st-vitus-cathedral'

const XC = 0.7 // the palace's axis of symmetry in this frame
const W = (u: number, y: number): XY => [XC + u, y]

// Storeys (z, metres above the courtyard-side ground)
const STRING0 = 4.9, STRING1 = 5.5
const CORN0 = 17.4, CORN1 = 18.4
const BAL1 = 19.8
const EAVE = 18.6 // roofs start behind the balustrade
const PITCH = 0.75 // roof rise per metre of run (about 37°), capped flat at RIDGE_H
const RIDGE_H = 4.6
const ATTIC = 25.6, ATTIC_BAL = 26.9
// the map's ground where the flights land (Mapterhorn: garden side about 1.7 m up, courtyard 0.95, as the map places the model)
const GARDEN_GROUND = 1.7, COURT_GROUND = 0.95

const D2R = Math.PI / 180
/** The central block's garden doors, along its garden face from the axis. */
const GARDEN_DOORS = [-11.2, -7.2, -3.4, 0, 3.4, 7.2, 11.2]

/** A wall plane with outward normal n through o; u runs to the viewer's right. */
const face = (o: XY, n: XY, z = 0): PF => ({ o: [o[0], o[1], z], u: [-n[1], n[0], 0], n: [n[0], n[1], 0] })

/** A round-headed opening: jambs z0..zs then a semicircle; points in (a, z). */
function roundHead(a0: number, a1: number, z0: number, z1: number, seg: number): P2[] {
  const r = (a1 - a0) / 2, zs = z1 - r, ac = (a0 + a1) / 2
  const pts: P2[] = [[a0, z0], [a1, z0], [a1, zs]]
  for (let i = 1; i < seg; i++) {
    const t = (Math.PI * i) / seg
    pts.push([ac + r * Math.cos(t), zs + r * Math.sin(t)])
  }
  pts.push([a0, zs])
  return pts
}

/** A box standing proud of a wall plane: from a0..a1 along it, z0..z1, d deep; front, sides, top. */
function proud(p: Part, F: PF, a0: number, a1: number, z0: number, z1: number, d: number, top = true, bottom = false) {
  const A = at(F, a0, z0, 0), B = at(F, a1, z0, 0), C = at(F, a1, z1, 0), Dd = at(F, a0, z1, 0)
  const A1 = at(F, a0, z0, d), B1 = at(F, a1, z0, d), C1 = at(F, a1, z1, d), D1 = at(F, a0, z1, d)
  qf(p, A1, B1, C1, D1, F.n)
  qf(p, A, A1, D1, Dd, [-F.u[0], -F.u[1], 0])
  qf(p, B, B1, C1, C, F.u)
  if (top) qf(p, Dd, D1, C1, C, [0, 0, 1])
  if (bottom) qf(p, A, A1, B1, B, [0, 0, -1])
}

/** A ring of walls between offsets o0 (inner) and o1 (outer) from a closed CCW ring, mitred. */
function offsetRing(ring: XY[], o: number): XY[] {
  const n = ring.length
  return ring.map((p, i) => {
    const a = ring[(i - 1 + n) % n], b = ring[(i + 1) % n]
    const d0 = norm2([p[0] - a[0], p[1] - a[1]]), d1 = norm2([b[0] - p[0], b[1] - p[1]])
    const n0: XY = [d0[1], -d0[0]], n1: XY = [d1[1], -d1[0]] // outward for CCW
    const m = norm2([n0[0] + n1[0], n0[1] + n1[1]])
    const k = o / Math.max(0.35, m[0] * n0[0] + m[1] * n0[1])
    return [p[0] + m[0] * k, p[1] + m[1] * k] as XY
  })
}
const norm2 = (v: XY): XY => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l] }

/** A moulding round (part of) a ring: outer face, top and bottom, between offsets 0 and o. */
function band(p: Part, ring: XY[], z0: number, z1: number, o: number, keep: (i: number) => boolean, inner = false, bottom = true, top = true) {
  const outer = offsetRing(ring, o), n = ring.length
  for (let i = 0; i < n; i++) {
    if (!keep(i)) continue
    const j = (i + 1) % n
    const a = outer[i], b = outer[j], a0 = ring[i], b0 = ring[j]
    const nn: V3 = [b[1] - a[1], -(b[0] - a[0]), 0]
    qf(p, [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], nn)
    if (top) qf(p, [a0[0], a0[1], z1], [b0[0], b0[1], z1], [b[0], b[1], z1], [a[0], a[1], z1], [0, 0, 1])
    if (bottom) qf(p, [a0[0], a0[1], z0], [b0[0], b0[1], z0], [b[0], b[1], z0], [a[0], a[1], z0], [0, 0, -1])
    if (inner) qf(p, [a0[0], a0[1], z0], [b0[0], b0[1], z0], [b0[0], b0[1], z1], [a0[0], a0[1], z1], [-nn[0], -nn[1], 0])
  }
}

// ---------------------------------------------------------------------------
// Plan (u = x - XC; east half, mirrored)

/** The garden corner of the central block: quarter circle, centre (13.9, -20.6), radius 4. */
const CB_R = 4, CB_X = 17.9, CB_Y = -24.6, CB_YS = -20.6
const arc = (s: number, seg: number): XY[] =>
  Array.from({ length: seg + 1 }, (_, i) => {
    const t = -90 + (90 * i) / seg
    return [s * ((CB_X - CB_R) + CB_R * Math.cos(t * D2R)), CB_YS + CB_R * Math.sin(t * D2R)] as XY
  })

/** The outer outline, CCW, in u-space. */
function outlineU(seg: number): XY[] {
  const east: XY[] = [
    ...arc(1, seg),
    [35, -20.6], [35, -19.6], [48, -19.6], [48, -24.4], [85.3, -24.4], [85.3, -19], [89.8, -19], [89.8, 34.1],
    [51, 34.1], [51, 11.6], [35, 11.6], [35, -1.6], [11, -1.6], [11, -0.6],
  ]
  const west = east.map(([u, y]) => [-u, y] as XY).reverse()
  return [...east, ...west]
}

/** Rectangular masses under hipped roofs: [u0, u1, y0, y1] (east half). */
const ROOFS: [number, number, number, number][] = [
  [-35, 35, -20.6, -1.6], // central range (split by the attic block)
  [35, 51, -19.6, 11.6], // link to the courtyard
  [48, 85.3, -24.4, -6.5], // garden end risalit
  [51, 61.2, -6.5, 34.1], // courtyard wing
  [61.2, 89.8, 17, 34.1], // courtyard wing end
  [79.1, 89.8, -19, 34.1], // end pavilion
]
const COURT: [number, number, number, number] = [61.2, 79.1, -6.5, 17]

// ---------------------------------------------------------------------------

type Mats = { wall: Part; trim: Part; roof: Part; win: Part; glass: Part; copper: Part }

function build(detail: boolean) {
  const D = detail
  const m: Mats = { wall: new Part(), trim: new Part(), roof: new Part(), win: new Part(), glass: new Part(), copper: new Part() }
  const { wall, trim, roof, win, glass, copper } = m
  const parts = [wall, trim, roof, win, glass, copper]
  let last = 0
  const mark = (label: string) => {
    const t = parts.reduce((s, q) => s + q.triangles, 0)
    if (process.env.DEBUG) console.log(label.padEnd(16), t - last)
    last = t
  }

  const OUT = outlineU(D ? 6 : 3).map(([u, y]) => W(u, y))

  // -------------------------------------------------------------------------
  // Masses
  prism(wall, OUT, 0, EAVE, false)
  // light courts: walls facing in, glass roof at 13 m
  for (const s of [-1, 1]) {
    const [u0, u1, y0, y1] = COURT
    const xa = XC + s * u0, xb = XC + s * u1
    const x0 = Math.min(xa, xb), x1 = Math.max(xa, xb)
    const ring: XY[] = [[x0, y0], [x0, y1], [x1, y1], [x1, y0]] // clockwise: walls face inward
    for (let i = 0; i < 4; i++) {
      const a = ring[i], b = ring[(i + 1) % 4]
      const n: V3 = [b[1] - a[1], -(b[0] - a[0]), 0] // into the court (they faced the palace's inside and were culled)
      qf(wall, [a[0], a[1], 13], [b[0], b[1], 13], [b[0], b[1], EAVE], [a[0], a[1], EAVE], n)
    }
    qf(glass, [x0, y0, 13], [x1, y0, 13], [x1, y1, 13], [x0, y1, 13], [0, 0, 1])
    if (D) {
      // glazing bars and a low ridge
      for (let k = 1; k < 6; k++) {
        const y = y0 + ((y1 - y0) * k) / 6
        box(trim, x0 + 0.3, x1 - 0.3, y - 0.12, y + 0.12, 13, 13.25)
      }
    }
  }
  mark('masses')

  // Roofs: hipped at one pitch over each range, so their junctions read as valleys.
  for (const s of [-1, 1]) {
    for (const [u0, u1, y0, y1] of ROOFS) {
      if (u0 < 0 && s < 0) continue // the central range spans both halves
      const xa = XC + s * u0, xb = XC + s * u1
      const x0 = Math.min(xa, xb), x1 = Math.max(xa, xb)
      flatHip(roof, x0, x1, y0, y1, EAVE, PITCH, RIDGE_H)
    }
  }
  mark('roofs')

  // Central block: attic storey and low copper roof.
  const cbRing = (seg: number): XY[] => [
    ...arc(1, seg).map(([u, y]) => W(u, y)),
    W(CB_X, -12.6), W(11, -12.6), W(11, -0.6), W(-11, -0.6), W(-11, -12.6), W(-CB_X, -12.6),
    ...arc(-1, seg).reverse().map(([u, y]) => W(u, y)),
  ]
  const CBR = cbRing(D ? 6 : 3)
  prism(wall, CBR, EAVE, ATTIC, true)
  flatHip(copper, XC - 8.6, XC + 8.6, -21.8, -4.9, ATTIC, 0.4, 1.1)
  mark('central block')

  // -------------------------------------------------------------------------
  // Mouldings round the outline: plinth, string course, cornice, balustrade.
  const isCentral = (i: number, ring: XY[]) => {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    const ua = a[0] - XC, ub = b[0] - XC
    // garden face and corners of the central block, and its courtyard risalit
    return (Math.abs(ua) <= CB_X + 0.01 && Math.abs(ub) <= CB_X + 0.01 && a[1] < -20 && b[1] < -20) ||
      (Math.abs(ua) <= 11.01 && Math.abs(ub) <= 11.01 && a[1] > -2 && b[1] > -2)
  }
  if (D) band(trim, OUT, 0, 0.7, 0.18, () => true, false, false)
  band(trim, OUT, STRING0, STRING1, 0.25, () => true, false, D, D)
  band(trim, OUT, CORN0, CORN1, 0.55, () => true, false, D)
  // balustrade on the cornice, except where the attic rises
  {
    const inner = offsetRing(OUT, 0.05), outer = offsetRing(OUT, 0.4)
    const n = OUT.length
    for (let i = 0; i < n; i++) {
      if (isCentral(i, OUT)) continue
      const j = (i + 1) % n
      const L = Math.hypot(OUT[j][0] - OUT[i][0], OUT[j][1] - OUT[i][1])
      if (L < 0.05) continue
      if (true) {
        // solid: outer face, top, inner face
        const a = outer[i], b = outer[j], a0 = inner[i], b0 = inner[j]
        const nn: V3 = [b[1] - a[1], -(b[0] - a[0]), 0]
        qf(trim, [a[0], a[1], CORN1], [b[0], b[1], CORN1], [b[0], b[1], BAL1], [a[0], a[1], BAL1], nn)
        qf(trim, [a0[0], a0[1], BAL1], [b0[0], b0[1], BAL1], [b[0], b[1], BAL1], [a[0], a[1], BAL1], [0, 0, 1])
        qf(trim, [a0[0], a0[1], CORN1], [b0[0], b0[1], CORN1], [b0[0], b0[1], BAL1], [a0[0], a0[1], BAL1], [-nn[0], -nn[1], 0])
        if (D) {
          // the balustrade's dado: a sunk panel line along its face
          const d = norm2([b[0] - a[0], b[1] - a[1]])
          void d
        }
      }
    }
  }
  mark('mouldings')

  // -------------------------------------------------------------------------
  // Facades: bays of pilasters and windows along each outer wall.
  const n = OUT.length
  for (let i = 0; i < n; i++) {
    const a = OUT[i], b = OUT[(i + 1) % n]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 2.5) continue
    const nrm = norm2([b[1] - a[1], -(b[0] - a[0])])
    const F = face([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], nrm)
    const central = isCentral(i, OUT)
    const garden = nrm[1] < -0.9
    // the courtyard face of the central range has arched piano-nobile windows too
    const arched = central || (nrm[1] > 0.9 && Math.abs((a[0] + b[0]) / 2 - XC) < 36 && a[1] < 0)
    facade(m, F, L, { central, garden, arched, detail: D })
  }
  mark('facades')

  // Central block: attic walls, its windows, cornice and balustrade.
  {
    const NN = CBR.length
    for (let i = 0; i < NN; i++) {
      const a = CBR[i], b = CBR[(i + 1) % NN]
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 3) continue
      const nrm = norm2([b[1] - a[1], -(b[0] - a[0])])
      const F = face([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], nrm)
      const nb = Math.max(1, Math.round(L / 3.9)), w = L / nb
      for (let k = 0; k < nb; k++) {
        const c = -L / 2 + w * (k + 0.5)
        fanPlane(win, F, roundHead(c - 0.75, c + 0.75, 19.9, 23.4, D ? 8 : 4), 0.04)
        if (D) frame(trim, F, roundHead(c - 0.75, c + 0.75, 19.9, 23.4, 8), 0.16, 0.14)
      }
      for (let k = 0; k <= nb; k++) {
        const c = -L / 2 + w * k
        const c2 = Math.max(-L / 2 + 0.45, Math.min(L / 2 - 0.45, c))
        proud(trim, F, c2 - 0.45, c2 + 0.45, EAVE, 24.6, 0.22, false)
      }
    }
    band(trim, CBR, 24.6, ATTIC, 0.5, () => true)
    const inner = offsetRing(CBR, 0.05), outer = offsetRing(CBR, 0.4)
    for (let i = 0; i < NN; i++) {
      const j = (i + 1) % NN
      if (!D) {
        const a = outer[i], b = outer[j], a0 = inner[i], b0 = inner[j]
        const nn: V3 = [b[1] - a[1], -(b[0] - a[0]), 0]
        qf(trim, [a[0], a[1], ATTIC], [b[0], b[1], ATTIC], [b[0], b[1], ATTIC_BAL], [a[0], a[1], ATTIC_BAL], nn)
        qf(trim, [a0[0], a0[1], ATTIC_BAL], [b0[0], b0[1], ATTIC_BAL], [b[0], b[1], ATTIC_BAL], [a[0], a[1], ATTIC_BAL], [0, 0, 1])
        qf(trim, [a0[0], a0[1], ATTIC], [b0[0], b0[1], ATTIC], [b0[0], b0[1], ATTIC_BAL], [a0[0], a0[1], ATTIC_BAL], [-nn[0], -nn[1], 0])
      } else balustrade(trim, outer[i], outer[j], inner[i], inner[j], ATTIC, ATTIC_BAL)
    }
    // statues on the attic balustrade (garden and courtyard), the sculpture groups at the centre
    const gardenStatues = [-15, -10.5, -6.5, 6.5, 10.5, 15]
    for (const u of gardenStatues) statue(m, W(u, -24.4), ATTIC_BAL, D, 2.2)
    for (const u of [-9, -4.5, 4.5, 9]) statue(m, W(u, -0.8), ATTIC_BAL, D, 1.9)
    // garden centre: the eagle group on a raised plinth; courtyard: the clock with the eagle
    box(trim, XC - 2.6, XC + 2.6, -24.8, -23.4, ATTIC_BAL - 0.2, ATTIC_BAL + 0.7)
    lathe(trim, XC, -24.1, [[0.9, ATTIC_BAL + 0.7], [1.1, ATTIC_BAL + 1.4], [0.6, ATTIC_BAL + 2.4], [0, ATTIC_BAL + 2.8]], D ? 10 : 6)
    box(trim, XC - 2.2, XC + 2.2, -1.2, 0.0, ATTIC, ATTIC_BAL + 1.6) // from the attic's top (it hung at ATTIC_BAL - 0.2)
    {
      const F = face(W(0, 0.0), [0, 1])
      const ring: P2[] = Array.from({ length: D ? 16 : 8 }, (_, k) => [0.9 * Math.cos((2 * Math.PI * k) / (D ? 16 : 8)), ATTIC_BAL + 0.75 + 0.9 * Math.sin((2 * Math.PI * k) / (D ? 16 : 8))] as P2)
      fanPlane(win, F, ring, 0.04)
      lathe(copper, XC, -0.6, [[0.5, ATTIC_BAL + 1.6], [0.7, ATTIC_BAL + 2.0], [0, ATTIC_BAL + 2.6]], 6)
    }
  }
  mark('attic')

  // -------------------------------------------------------------------------
  // Garden side: the terrace on paired columns with L-shaped flights.
  {
    const TZ = 5.6, Y0 = -30.4, Y1 = CB_Y
    box(trim, XC - 14.9, XC + 14.9, Y0, Y1, TZ - 0.6, TZ, true, true)
    // balustrade along the front and the sides
    rail(m, [W(-14.9, Y0 + 0.2), W(14.9, Y0 + 0.2)], TZ, 1.1, D)
    // paired columns along the front, single ones at the back
    const pairs = [-13.2, -9.2, -5.2, 5.2, 9.2, 13.2]
    for (const u of [...pairs, -1.4, 1.4]) for (const du of u === -1.4 || u === 1.4 ? [0] : [-0.55, 0.55]) {
      column(m, W(u + du, Y0 + 0.6), 0, TZ - 0.6, 0.32, D)
    }
    for (const s of [-1, 1]) {
      // upper landing beside the central block, then the first flight outward
      const xa = (u: number) => XC + s * u
      box(trim, Math.min(xa(14.9), xa(15.4)), Math.max(xa(14.9), xa(15.4)), -28.5, Y1, 0, TZ, true)
      flight(m, [xa(15.4), -26.5], [xa(20.5), -26.5], 4.0, TZ, 2.6, D)
      // landing and the second flight down towards the garden
      box(trim, Math.min(xa(20.5), xa(24.6)), Math.max(xa(20.5), xa(24.6)), -28.5, Y1, 0, 2.6, true)
      flight(m, [xa(22.55), -28.5], [xa(22.55), -32.5], 4.1, 2.6, GARDEN_GROUND, D)
      rail(m, [[xa(15.4), -28.4], [xa(20.5), -28.4]], TZ, 1.0, D, 2.6)
      rail(m, [[xa(24.5), -24.7], [xa(24.5), -28.4]], 2.6, 1.0, D)
    }
    // doors behind the columns (ground floor of the central block)
    const F = face(W(0, CB_Y), [0, -1])
    for (const c of GARDEN_DOORS) fanPlane(win, F, roundHead(c - 0.9, c + 0.9, 0.3, 4.4, D ? 8 : 4), 0.05)
  }
  mark('garden stairs')

  // Courtyard side: the terrace before the central risalit and the curved double staircase.
  {
    const TZ = 5.3, Y0 = -0.6, Y1 = 3.4
    box(trim, XC - 11, XC + 11, Y0, Y1, TZ - 0.6, TZ, true, true)
    rail(m, [W(-11, Y1 - 0.2), W(11, Y1 - 0.2)], TZ, 1.1, D)
    for (const u of [-10.4, -7, -3.6, 3.6, 7, 10.4]) for (const dy of [0]) column(m, W(u, Y1 - 0.5 + dy), 0, TZ - 0.6, 0.3, D)
    for (const s of [-1, 1]) {
      const xa = (u: number) => XC + s * u
      box(trim, Math.min(xa(11), xa(15)), Math.max(xa(11), xa(15)), -1.6, 2.6, 0, TZ, true)
      // the curved flight: out, round and down towards the courtyard
      const path: [number, number, number][] = []
      const N = D ? 10 : 5
      for (let k = 0; k <= N; k++) {
        const t = k / N
        const ang = (-60 + 150 * t) * D2R // swing from outward to back towards the courtyard
        const cx = 14.8, cy = 4.6, R = 4.0
        path.push([xa(cx + R * Math.cos(ang)), cy + R * Math.sin(ang), TZ + (COURT_GROUND - TZ) * t])
      }
      curvedFlight(m, path, 2.4, D)
    }
    // the carriage passage under the terrace: glazed doors
    const F = face(W(0, -0.6), [0, 1])
    for (const c of [-5.3, 0, 5.3]) fanPlane(win, F, roundHead(c - 1.0, c + 1.0, 0.3, 4.4, D ? 8 : 4), 0.05)
  }
  mark('court stairs')

  // -------------------------------------------------------------------------
  // Roof furniture (detail): chimneys and dormers by rhythm, statues and vases on the balustrade.
  {
    const posts = balustradePosts(OUT, isCentral)
    let k = 0
    for (const [p, nrm] of posts) {
      k++
      if (D) {
        if (k % 2 === 0) statue(m, [p[0] - nrm[0] * 0.2, p[1] - nrm[1] * 0.2], BAL1, true, 2.0)
        else vase(m, [p[0] - nrm[0] * 0.2, p[1] - nrm[1] * 0.2], BAL1)
      } else if (k % 4 === 2) {
        obox(trim, [p[0] - nrm[0] * 0.2, p[1] - nrm[1] * 0.2], [1, 0], 0.3, 0.3, BAL1, BAL1 + 1.4, true)
      }
    }
    if (D) {
      for (const s of [-1, 1]) {
        for (const [u0, u1, y0, y1] of ROOFS) {
          if (u0 < 0 && s < 0) continue
          const xa = XC + s * u0, xb = XC + s * u1
          const x0 = Math.min(xa, xb), x1 = Math.max(xa, xb)
          const long = Math.max(x1 - x0, y1 - y0), alongX = x1 - x0 >= y1 - y0
          const cnt = Math.floor(long / 16)
          for (let c = 0; c < cnt; c++) {
            const t = (c + 0.5) / cnt
            const cx = alongX ? x0 + (x1 - x0) * t : (x0 + x1) / 2
            const cy = alongX ? (y0 + y1) / 2 : y0 + (y1 - y0) * t
            if (Math.abs(cx - XC) < 18.5 && cy < 0) continue
            const ridge = EAVE + Math.min(RIDGE_H, PITCH * (Math.min(x1 - x0, y1 - y0) / 2))
            // seated just into the roof under its lowest corner (it started 2.5 m down, touching nothing)
            const roofAt = (x: number, y: number) => EAVE + Math.min(RIDGE_H, PITCH * Math.min(x - x0, x1 - x, y - y0, y1 - y))
            const zb = Math.min(...[[-0.5, -0.35], [0.5, -0.35], [0.5, 0.35], [-0.5, 0.35]].map(([dx, dy]) => roofAt(cx + dx, cy + dy))) - 0.1
            box(trim, cx - 0.5, cx + 0.5, cy - 0.35, cy + 0.35, zb, ridge + 1.1)
            box(trim, cx - 0.62, cx + 0.62, cy - 0.47, cy + 0.47, ridge + 1.1, ridge + 1.3)
          }
          // dormers down both long slopes
          const nd = Math.floor(long / 11)
          for (let c = 0; c < nd; c++) {
            const t = (c + 0.5) / nd
            for (const side of [1]) {
              if (!alongX) continue // dormers only on the slopes facing the courtyard
              const run = Math.min(x1 - x0, y1 - y0) / 2
              const inset = Math.min(2.4, run * 0.45)
              if (alongX) {
                const x = x0 + (x1 - x0) * t
                if (Math.abs(x - XC) < 18.5) continue
                const y = side < 0 ? y0 + inset : y1 - inset
                dormer(m, [x, y], [0, side], EAVE + PITCH * inset)
              } else {
                const y = y0 + (y1 - y0) * t
                const x = side < 0 ? x0 + inset : x1 - inset
                dormer(m, [x, y], [side, 0], EAVE + PITCH * inset)
              }
            }
          }
        }
      }
    }
  }
  mark('roof furniture')

  const lit = (k: number) => (_p: V3, nn: V3) => (nn[2] > 0.7 ? 0.25 * k : k)
  return [
    { part: wall, material: { ...finish('schonbrunn-yellow', 0xefd28c), floodlight: lit(0.9) } },
    { part: trim, material: { ...PALETTE.trim, floodlight: lit(0.9) } },
    { part: roof, material: finish('schonbrunn-roof', 0x9e837b) },
    { part: win, material: finish('window', 0x5d7768, 0.35) },
    { part: glass, material: PALETTE.glass },
    { part: copper, material: PALETTE.copper },
  ]
}

// ---------------------------------------------------------------------------
// Pieces

/** A hipped roof over a rectangle at one pitch, cut flat at height h above the eave. */
function flatHip(p: Part, x0: number, x1: number, y0: number, y1: number, ze: number, pitch: number, h: number) {
  const run = Math.min(h / pitch, (x1 - x0) / 2 - 0.01, (y1 - y0) / 2 - 0.01)
  const zt = ze + run * pitch
  const o: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const i: XY[] = [[x0 + run, y0 + run], [x1 - run, y0 + run], [x1 - run, y1 - run], [x0 + run, y1 - run]]
  const hints: V3[] = [[0, -1, 1], [1, 0, 1], [0, 1, 1], [-1, 0, 1]]
  for (let k = 0; k < 4; k++) {
    const l = (k + 1) % 4
    qf(p, [o[k][0], o[k][1], ze], [o[l][0], o[l][1], ze], [i[l][0], i[l][1], zt], [i[k][0], i[k][1], zt], hints[k])
  }
  qf(p, [i[0][0], i[0][1], zt], [i[1][0], i[1][1], zt], [i[2][0], i[2][1], zt], [i[3][0], i[3][1], zt], [0, 0, 1])
}

type FacadeOpts = { central: boolean; garden: boolean; arched: boolean; detail: boolean }

/** One straight outer wall: bays of windows in four storeys and colossal pilasters between them. */
function facade(m: Mats, F: PF, L: number, o: FacadeOpts) {
  const D = o.detail
  const nb = Math.max(1, Math.round(L / 3.9)), w = L / nb
  const seg = D ? 8 : 4
  for (let k = 0; k < nb; k++) {
    const c = -L / 2 + w * (k + 0.5)
    // ground floor
    const g = roundHeadOr(c, 0.75, 0.6, 3.7, o.central && o.garden ? false : false, seg)
    if (!(o.central && o.garden)) fanPlane(m.win, F, g, 0.04)
    // piano nobile: arched in the central block, tall rectangles elsewhere
    const pn = o.arched ? roundHead(c - 0.85, c + 0.85, 6.0, 10.4, seg) : rect(c - 0.8, c + 0.8, 6.0, 9.6)
    fanPlane(m.win, F, pn, 0.04)
    // mezzanine and top storey
    if (!o.central) fanPlane(m.win, F, rect(c - 0.7, c + 0.7, 11.2, 12.6), 0.04)
    fanPlane(m.win, F, rect(c - 0.75, c + 0.75, 13.8, 16.0), 0.04)
    if (D) {
      if (!(o.central && o.garden)) frame(m.trim, F, g, 0.14, 0.12)
      frame(m.trim, F, pn, 0.16, 0.14)
      if (!o.central) {
        // segmental pediment over the piano nobile windows
        pediment(m.trim, F, c, 1.05, 9.75, 10.35)
      }
      frame(m.trim, F, rect(c - 0.75, c + 0.75, 13.8, 16.0), 0.13, 0.12)
      // window sills
      proud(m.trim, F, c - 1.0, c + 1.0, 5.75, 5.95, 0.2, true, true)
    }
  }
  // pilasters at the bay lines, kept inside the face
  for (let k = 0; k <= nb; k++) {
    const c = Math.max(-L / 2 + 0.45, Math.min(L / 2 - 0.45, -L / 2 + w * k))
    proud(m.trim, F, c - 0.45, c + 0.45, STRING1, CORN0, 0.22, false)
    if (D) proud(m.trim, F, c - 0.6, c + 0.6, CORN0 - 0.6, CORN0, 0.34, false, true) // capital
  }
  // banded ground floor in detail: rustication lines as small ledges 0.15 m proud, broken round the openings (they
  // were strips 0.03 m proud running across the windows and doors, and flickered with both)
  if (D) {
    const gaps: [number, number][] = []
    if (!(o.central && o.garden)) for (let k = 0; k < nb; k++) { const c = -L / 2 + w * (k + 0.5); gaps.push([c - 0.95, c + 0.95]) }
    else if (Math.abs(F.o[0] - XC) < 0.5) for (const c of GARDEN_DOORS) gaps.push([c - 1.0, c + 1.0])
    const runs: [number, number][] = []
    let a = -L / 2 + 0.05
    for (const [g0, g1] of gaps.sort((p, q) => p[0] - q[0])) { if (g0 - a > 0.3) runs.push([a, g0]); a = Math.max(a, g1) }
    if (L / 2 - 0.05 - a > 0.3) runs.push([a, L / 2 - 0.05])
    for (const z of [1.6, 2.7, 3.8]) for (const [r0, r1] of runs) proud(m.trim, F, r0, r1, z, z + 0.08, 0.15, true, true)
  }
}

const rect = (a0: number, a1: number, z0: number, z1: number): P2[] => [[a0, z0], [a1, z0], [a1, z1], [a0, z1]]
function roundHeadOr(c: number, hw: number, z0: number, z1: number, round: boolean, seg: number) {
  return round ? roundHead(c - hw, c + hw, z0, z1, seg) : rect(c - hw, c + hw, z0, z1)
}

/** A moulded surround round an opening outline (convex polygon in (a, z)), hw wide, d proud. */
function frame(p: Part, F: PF, pts: P2[], hw: number, d: number, sides = false) {
  // outline without the sill edge: walk the polygon from the bottom-right corner round to bottom-left
  const N = pts.length
  for (let i = 1; i < N; i++) {
    const a = pts[i], b = pts[(i + 1) % N]
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz)
    if (l < 1e-6) continue
    const nx = dz / l, nz = -dx / l // outward in the wall plane, the outline being CCW
    const A = at(F, a[0], a[1], 0), B = at(F, b[0], b[1], 0)
    const A2 = at(F, a[0] + nx * hw, a[1] + nz * hw, 0), B2 = at(F, b[0] + nx * hw, b[1] + nz * hw, 0)
    const Ad = at(F, a[0], a[1], d), Bd = at(F, b[0], b[1], d), A2d = at(F, a[0] + nx * hw, a[1] + nz * hw, d), B2d = at(F, b[0] + nx * hw, b[1] + nz * hw, d)
    qf(p, Ad, Bd, B2d, A2d, F.n)
    if (!sides) continue
    qf(p, A, B, Bd, Ad, [-nx * F.u[0], -nx * F.u[1], -nz])
    qf(p, A2, B2, B2d, A2d, [nx * F.u[0], nx * F.u[1], nz])
  }
}

/** A shallow triangular pediment over a window (detail). */
function pediment(p: Part, F: PF, c: number, hw: number, z0: number, z1: number) {
  const pts: V3[] = [at(F, c - hw, z0, 0.22), at(F, c + hw, z0, 0.22), at(F, c, z1, 0.22)]
  const back: V3[] = [at(F, c - hw, z0, 0), at(F, c + hw, z0, 0), at(F, c, z1, 0)]
  tf(p, pts[0], pts[1], pts[2], F.n)
  qf(p, back[0], back[2], pts[2], pts[0], [-F.u[0], -F.u[1], 1])
  qf(p, back[2], back[1], pts[1], pts[2], [F.u[0], F.u[1], 1])
  qf(p, back[0], back[1], pts[1], pts[0], [0, 0, -1])
}

/** A pierced balustrade between two mitred rails (detail): plinth, balusters, handrail, posts. */
function balustrade(p: Part, a: XY, b: XY, a0: XY, b0: XY, z0: number, z1: number) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const nn: V3 = [b[1] - a[1], -(b[0] - a[0]), 0]
  const ring = (zA: number, zB: number) => {
    qf(p, [a[0], a[1], zA], [b[0], b[1], zA], [b[0], b[1], zB], [a[0], a[1], zB], nn)
    qf(p, [a0[0], a0[1], zB], [b0[0], b0[1], zB], [b[0], b[1], zB], [a[0], a[1], zB], [0, 0, 1])
    qf(p, [a0[0], a0[1], zA], [b0[0], b0[1], zA], [b0[0], b0[1], zB], [a0[0], a0[1], zB], [-nn[0], -nn[1], 0])
  }
  ring(z0, z0 + 0.25)
  ring(z1 - 0.22, z1)
  const nbal = Math.max(1, Math.round(L / 0.45))
  const d = norm2([b[0] - a[0], b[1] - a[1]])
  const mid: XY = [(a[0] + a0[0]) / 2, (a[1] + a0[1]) / 2]
  for (let k = 0; k < nbal; k++) {
    const t = (k + 0.5) / nbal
    if (k % 9 === 4) continue
    obox(p, [mid[0] + d[0] * L * t, mid[1] + d[1] * L * t], d, 0.09, 0.09, z0 + 0.25, z1 - 0.22, false)
  }
}

/** Where the pedestals of the balustrade stand: every second bay line on long faces. */
function balustradePosts(ring: XY[], skip: (i: number, r: XY[]) => boolean): [XY, XY][] {
  const out: [XY, XY][] = []
  const n = ring.length
  for (let i = 0; i < n; i++) {
    if (skip(i, ring)) continue
    const a = ring[i], b = ring[(i + 1) % n]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 7) continue
    const nb = Math.round(L / 3.9), w = L / nb
    const d = norm2([b[0] - a[0], b[1] - a[1]]), nrm: XY = [d[1], -d[0]]
    for (let k = 1; k < nb; k += 2) out.push([[a[0] + d[0] * w * k, a[1] + d[1] * w * k], nrm])
  }
  return out
}

/** A balustrade along a polyline: solid in the low model, pierced in detail. */
function rail(m: Mats, pts: XY[], z: number, h: number, D: boolean, zEnd?: number) {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const d = norm2([b[0] - a[0], b[1] - a[1]])
    const za = z, zb = zEnd ?? z
    if (!D || zEnd !== undefined) {
      // a sloped or straight solid parapet
      const v: XY = [-d[1] * 0.15, d[0] * 0.15]
      const P = (q: XY, s: number, zz: number): V3 => [q[0] + v[0] * s, q[1] + v[1] * s, zz]
      const nrm: V3 = [-d[1], d[0], 0]
      qf(m.trim, P(a, 1, za), P(b, 1, zb), P(b, 1, zb + h), P(a, 1, za + h), nrm)
      qf(m.trim, P(a, -1, za), P(b, -1, zb), P(b, -1, zb + h), P(a, -1, za + h), [-nrm[0], -nrm[1], 0])
      qf(m.trim, P(a, -1, za + h), P(b, -1, zb + h), P(b, 1, zb + h), P(a, 1, za + h), [0, 0, 1])
      continue
    }
    const v: XY = [-d[1], d[0]]
    obox(m.trim, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d, L / 2, 0.15, z + h - 0.2, z + h, true, true)
    obox(m.trim, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d, L / 2, 0.17, z, z + 0.2, true)
    const nbal = Math.round(L / 0.42)
    for (let k = 0; k < nbal; k++) {
      const t = (k + 0.5) / nbal
      obox(m.trim, [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], d, 0.08, 0.08, z + 0.2, z + h - 0.2, false)
    }
    void v
  }
}

/** A column: round in detail, octagonal in the low model, with base and capital blocks. */
function column(m: Mats, c: XY, z0: number, z1: number, r: number, D: boolean) {
  if (!D) { obox(m.trim, c, [1, 0], r, r, z0, z1, false); return }
  lathe(m.trim, c[0], c[1], [[r, D ? z0 + 0.35 : z0], [r * 0.9, z1 - 0.35]], D ? 12 : 6, Math.PI / 8)
  if (D) obox(m.trim, c, [1, 0], r * 1.3, r * 1.3, z0, z0 + 0.35, true)
  obox(m.trim, c, [1, 0], r * 1.35, r * 1.35, z1 - 0.35, z1, false, true)
}

/** A straight flight between two plan points (centre line), from z0 down to z1, w wide. */
function flight(m: Mats, A: XY, B: XY, w: number, z0: number, z1: number, D: boolean) {
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = norm2([B[0] - A[0], B[1] - A[1]]), v: XY = [-d[1], d[0]]
  const P = (t: number, s: number, z: number): V3 => [A[0] + d[0] * L * t + v[0] * s * w / 2, A[1] + d[1] * L * t + v[1] * s * w / 2, z]
  const steps = D ? Math.max(4, Math.round(Math.abs(z0 - z1) / 0.17)) : 1
  for (let k = 0; k < steps; k++) {
    const t0 = k / steps, t1 = (k + 1) / steps
    const zt = z0 + (z1 - z0) * (D ? t1 : t0), zn = z0 + (z1 - z0) * t1
    if (D) {
      // tread at zt from t0 to t1, riser at t0
      qf(m.trim, P(t0, -1, zt), P(t1, -1, zt), P(t1, 1, zt), P(t0, 1, zt), [0, 0, 1])
      const zp = z0 + (z1 - z0) * t0
      qf(m.trim, P(t0, -1, zt), P(t0, 1, zt), P(t0, 1, zp), P(t0, -1, zp), [d[0], d[1], 0])
    } else {
      qf(m.trim, P(0, -1, z0), P(1, -1, z1), P(1, 1, z1), P(0, 1, z0), [0, 0, 1])
      void zn
    }
  }
  // the solid stringers (side walls) down to the ground
  for (const s of [-1, 1]) {
    const nn: V3 = [v[0] * s, v[1] * s, 0]
    qf(m.trim, P(0, s, 0), P(1, s, 0), P(1, s, z1 + 0.9), P(0, s, z0 + 0.9), nn)
    qf(m.trim, P(0, s, z0 + 0.9), P(1, s, z1 + 0.9), P(1, s * 0.85, z1 + 0.9), P(0, s * 0.85, z0 + 0.9), [0, 0, 1])
  }
  qf(m.trim, P(1, -1, 0), P(1, 1, 0), P(1, 1, z1), P(1, -1, z1), [d[0], d[1], 0])
}

/** A curved flight along a path of (x, y, z) centre points, w wide, with low parapets. */
function curvedFlight(m: Mats, path: [number, number, number][], w: number, D: boolean) {
  const N = path.length
  const side = (i: number, s: number): V3 => {
    const a = path[Math.max(0, i - 1)], b = path[Math.min(N - 1, i + 1)]
    const d = norm2([b[0] - a[0], b[1] - a[1]]), v: XY = [-d[1], d[0]]
    return [path[i][0] + v[0] * s * w / 2, path[i][1] + v[1] * s * w / 2, path[i][2]]
  }
  for (let i = 0; i < N - 1; i++) {
    const a0 = side(i, -1), a1 = side(i, 1), b0 = side(i + 1, -1), b1 = side(i + 1, 1)
    if (D) {
      // a few steps per segment
      const k = 3
      for (let j = 0; j < k; j++) {
        const t0 = j / k, t1 = (j + 1) / k
        const L = (p: V3, q: V3, t: number): V3 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t1]
        const zt = a0[2] + (b0[2] - a0[2]) * t1, zp = a0[2] + (b0[2] - a0[2]) * t0
        const p0 = L(a0, b0, t0), p1 = L(a1, b1, t0), q0 = L(a0, b0, t1), q1 = L(a1, b1, t1)
        qf(m.trim, [p0[0], p0[1], zt], [q0[0], q0[1], zt], [q1[0], q1[1], zt], [p1[0], p1[1], zt], [0, 0, 1])
        qf(m.trim, [p0[0], p0[1], zt], [p1[0], p1[1], zt], [p1[0], p1[1], zp], [p0[0], p0[1], zp], [q0[0] - p0[0], q0[1] - p0[1], 0])
      }
    } else qf(m.trim, a0, b0, b1, a1, [0, 0, 1])
    for (const [p, q, s] of [[a0, b0, -1], [a1, b1, 1]] as [V3, V3, number][]) {
      const d = norm2([q[0] - p[0], q[1] - p[1]])
      const nn: V3 = [-d[1] * s, d[0] * s, 0]
      qf(m.trim, [p[0], p[1], 0], [q[0], q[1], 0], [q[0], q[1], q[2] + 0.9], [p[0], p[1], p[2] + 0.9], nn)
      qf(m.trim, [p[0], p[1], 0], [q[0], q[1], 0], [q[0], q[1], q[2] + 0.9], [p[0], p[1], p[2] + 0.9], [-nn[0], -nn[1], 0])
      qf(m.trim, [p[0], p[1], p[2] + 0.9], [q[0], q[1], q[2] + 0.9], [q[0] - nn[0] * 0.25, q[1] - nn[1] * 0.25, q[2] + 0.9], [p[0] - nn[0] * 0.25, p[1] - nn[1] * 0.25, p[2] + 0.9], [0, 0, 1])
    }
  }
}

/** A statue on a pedestal: a draped figure of stacked blocks, bold enough for the skyline. */
function statue(m: Mats, c: XY, z: number, D: boolean, h: number) {
  obox(m.trim, c, [1, 0], 0.35, 0.35, z, z + 0.5, true)
  if (!D) { lathe(m.trim, c[0], c[1], [[0.3, z + 0.5], [0.22, z + 0.5 + h * 0.75], [0.0, z + 0.5 + h]], 4, Math.PI / 4); return }
  lathe(m.trim, c[0], c[1], [[0.34, z + 0.5], [0.24, z + 0.5 + h * 0.6], [0.28, z + 0.5 + h * 0.7], [0.14, z + 0.5 + h * 0.8], [0.15, z + 0.5 + h * 0.92], [0, z + 0.5 + h]], 6)
  // an arm raised
  obox(m.trim, [c[0] + 0.25, c[1]], [1, 0], 0.07, 0.07, z + 0.5 + h * 0.6, z + 0.5 + h * 0.95, true)
}

/** A vase on a pedestal (detail). */
function vase(m: Mats, c: XY, z: number) {
  obox(m.trim, c, [1, 0], 0.32, 0.32, z, z + 0.45, true)
  lathe(m.trim, c[0], c[1], [[0.15, z + 0.45], [0.34, z + 0.85], [0.22, z + 1.25], [0.28, z + 1.35], [0, z + 1.6]], 6)
}

/** A dormer on a roof slope facing dir: a small gabled box with a window. */
function dormer(m: Mats, c: XY, dir: XY, z: number) {
  const v: XY = [-dir[1], dir[0]]
  const hw = 0.7, d = 1.2, h = 1.4
  const P = (s: number, t: number, zz: number): V3 => [c[0] + v[0] * s + dir[0] * t, c[1] + v[1] * s + dir[1] * t, zz]
  qf(m.wall, P(-hw, 0, z - 0.2), P(hw, 0, z - 0.2), P(hw, 0, z + h), P(-hw, 0, z + h), [dir[0], dir[1], 0])
  tf(m.wall, P(-hw, 0, z + h), P(hw, 0, z + h), P(0, 0, z + h + 0.7), [dir[0], dir[1], 0])
  for (const s of [-1, 1]) {
    qf(m.wall, P(s * hw, 0, z - 0.2), P(s * hw, -d, z - 0.2), P(s * hw, -d, z + h), P(s * hw, 0, z + h), [v[0] * s, v[1] * s, 0])
    qf(m.roof, P(s * (hw + 0.1), 0.1, z + h - 0.05), P(s * (hw + 0.1), -d, z + h - 0.05), P(0, -d, z + h + 0.75), P(0, 0.1, z + h + 0.75), [v[0] * s, v[1] * s, 1])
  }
  const F: PF = { o: P(0, 0.02, 0), u: [v[0], v[1], 0], n: [dir[0], dir[1], 0] }
  fanPlane(m.win, F, [[-0.4, z], [0.4, z], [0.4, z + 1.0], [-0.4, z + 1.0]], 0.02)
}

if (import.meta.main) {
  const extras = { name: 'Schönbrunn Palace', source: 'generators/vienna-schonbrunn-palace.ts' }
  const nl = !!process.env.NOLIMIT
  await writeModel('vienna-schonbrunn-palace.glb', 'Schönbrunn Palace', build(false), nl ? 1e9 : 5000, nl ? 1e9 : 250_000, extras)
  await writeModel('vienna-schonbrunn-palace.detail.glb', 'Schönbrunn Palace', build(true), nl ? 1e9 : 40_000, nl ? 1e9 : 1536 * 1024, extras)
}
