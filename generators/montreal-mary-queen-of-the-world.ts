/**
 * Mary, Queen of the World Cathedral, Cathédrale Marie-Reine-du-Monde
 * (Victor Bourgeau and Joseph Michaud after St. Peter's in Rome,
 * 1875–1894) — original procedural geometry, CC0-1.0.
 * bun generators/montreal-mary-queen-of-the-world.ts
 *
 * Writes two levels of detail in one frame:
 *  - models/montreal-mary-queen-of-the-world.glb, the low model;
 *  - models/montreal-mary-queen-of-the-world.detail.glb (detailZoom 16):
 *    ribbed domes, the drum's paired columns, rounder statues, lucarnes,
 *    more facade windows.
 *
 * Map frame: bearing 123.7, the nave's axis (min-area rectangle of OSM
 * way/21335240): the front on boulevard René-Lévesque is the model's -y
 * face (compass 303.7), the apse is +y. Anchor -73.568406, 45.499274: area
 * centroid of the outline. Drawn symmetric about x = CX = 0.6.
 *
 * Identity: the green copper dome on its drum with lantern and cross over
 * the crossing (a one-third scale of St. Peter's), the two small domes at
 * the front corners of the crossing, the wide grey limestone front with its
 * giant Corinthian order, central pediment, attic and the 13 copper statues
 * of patron saints along the top, and behind it the blue-green copper
 * roofs of nave, aisles and transepts with the round transept ends under
 * conical roofs, all in rougher grey stone.
 *
 * Plan and heights: OSM building parts (mapped with estimated heights, per
 * the cathedral's note tag), all in this frame: front block way/1144585460
 * (27 m) with its pediment way/1144585459 (21–25 m); nave 1144585454/55
 * (eaves 25, ridge 31); aisles 1144585453/56 (lean-to 15–21); outer
 * chapels 1144585451/52 (15) and 1373564212; transept arms 1144585441–44
 * (25–31) with the half-round ends 1144585424–27, 1144585435/36; crossing
 * blocks 1144585449/50 (25); the drum ring 113858562 (33); dome
 * 1144585446 (to 63, its dome 47–63); lantern 1144585445 (62–77); small
 * domes 1144585447/48 (33–38); choir 1144585433/34 (25), apse 1144585439/
 * 40 and 1144585421–23 (25–31); sacristy 1144585428 (10). Published: dome
 * 76.8 m (Wikipedia), dome diameter 23 m. Heights are taken over the front
 * street gF (Mapterhorn: the ground falls about 6 m to the rear; y = 0 is
 * the rear). Front scaled from Wilfredor's square-on photo (54 m = 875 px,
 * 0.062 m/px): stair top gF+3.7, main cornice gF+19..21.5, attic to gF+27,
 * statues to gF+30.5, pediment apex gF+25; the column and window rhythm
 * from the same photo. Small-dome lanterns to gF+41 (estimated from
 * Atilin's aerial photo).
 *
 * Colours: dressed grey limestone on the front, darker rough grey stone on
 * the sides and drum base (Atilin's aerial), strong blue-green verdigris on
 * every roof, dome and statue.
 * Night: the front and the domes are floodlit; windows lit.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Cathédrale Marie-Reine-du-Monde.jpg, Wilfredor, CC BY-SA 4.0 (front)
 *    https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Marie-Reine-du-Monde.jpg
 *  - Marie-Reine-du-Monde de Montréal.JPG, Atilin, CC BY-SA 3.0 (aerial
 *    from the east, roofs and domes)
 *  - Cathédrale Marie-Reine-du-Monde 2017 02/06.jpg, Arild Vågen, CC BY-SA
 *    4.0 (sides from René-Lévesque)
 *  - Mary, Queen of the World, and 1000 de la Gauchetière.jpg, Daniel Case,
 *    CC BY-SA 3.0 (dome)
 *  - Basilique cathédrale Marie Reine du Monde de Montréal - panoramio.jpg,
 *    Bohao Zhao, CC BY 3.0
 * Facts: Wikipedia. OSM © OpenStreetMap contributors. No look-only sources.
 *
 * Fix pass: the trim rings under the three domes are closed on top, so
 * each dome's shell stands on its ring (an open 0.25 m ring showed
 * through and the domes floated); the main drum starts on the crossing
 * and choir roofs (it began 5 m inside them) and its copper ledge is its
 * ring's top; drum windows sit on the drums' flat faces and the lanterns'
 * windows on their octagons' faces, not across corners; the detail
 * model's dome ribs are solid, 0.18 m off the copper.
 *
 * Doubts: OSM's part heights are marked estimated; the small side chapels
 * along the aisles are merged into the aisle blocks; the outline is about
 * 0.6 m off-centre and drawn symmetric; the west chapel 1373564212 is kept
 * on one side only, as OSM maps it.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cbox, flood, ground, grow, lathe, ngon, ngonPrism, panel, qf, rect, roundArch, spire, tf, writeLod, type Rect } from './montreal-notre-dame-basilica'
import { arcWall, column } from './dc-white-house'

const ID = 'montreal-mary-queen-of-the-world'

/** Mapterhorn, tools/terrain.ts grid -73.568406 45.499274 70 10 --bearing 123.7 (rows z = -70..70, south +). */
const TERRAIN = [
  [0.0, 0.1, 0.1, 0.7, 1.9, 0.7, 0.4, 0.3, 0.4, 1.4, 2.2, 2.3, 1.7, 1.7, 2.6],
  [1.0, 0.9, 0.8, 1.4, 2.4, 1.7, 1.1, 0.7, 0.9, 2.3, 2.7, 2.5, 2.3, 2.3, 3.7],
  [1.6, 1.6, 1.5, 2.2, 3.2, 3.3, 2.9, 2.6, 2.5, 3.4, 3.5, 3.1, 2.7, 2.8, 4.0],
  [2.3, 2.3, 2.1, 2.7, 3.5, 4.0, 4.3, 4.3, 4.4, 4.8, 4.9, 4.1, 3.2, 3.2, 4.2],
  [2.9, 3.0, 2.6, 3.4, 4.4, 5.5, 5.6, 5.7, 5.9, 6.0, 5.7, 4.9, 3.5, 3.5, 4.4],
  [2.9, 3.0, 2.9, 3.8, 5.5, 5.6, 5.7, 5.8, 5.9, 6.0, 5.9, 5.1, 3.8, 3.9, 4.5],
  [3.1, 3.3, 3.2, 4.2, 5.9, 5.8, 5.8, 5.8, 5.9, 5.9, 5.9, 5.3, 4.0, 4.1, 4.7],
  [3.2, 3.7, 3.7, 4.3, 6.0, 6.0, 5.9, 5.9, 5.9, 5.8, 5.9, 5.3, 4.2, 4.3, 4.8],
  [3.7, 4.2, 4.3, 5.1, 6.1, 6.1, 6.1, 6.0, 5.9, 5.8, 5.7, 5.3, 4.4, 4.4, 5.0],
  [4.1, 4.6, 4.7, 5.3, 6.2, 6.3, 6.3, 6.2, 6.0, 5.7, 5.7, 5.3, 4.5, 4.6, 5.2],
  [4.4, 4.9, 5.0, 5.6, 6.4, 6.4, 6.4, 6.2, 6.1, 5.9, 5.7, 5.3, 4.5, 4.7, 5.3],
  [4.9, 5.1, 5.1, 5.8, 6.3, 6.6, 6.8, 6.7, 6.5, 5.9, 5.8, 5.4, 4.6, 4.7, 5.4],
  [5.3, 5.3, 5.2, 5.9, 6.3, 6.7, 7.2, 7.3, 7.0, 6.5, 6.1, 5.5, 4.6, 4.8, 5.3],
  [5.5, 5.5, 5.3, 5.6, 5.8, 6.5, 7.2, 7.3, 7.2, 6.6, 5.5, 5.2, 4.7, 4.8, 5.2],
  [5.6, 5.5, 5.3, 5.6, 5.9, 5.8, 6.4, 6.4, 6.4, 6.1, 5.4, 5.2, 4.7, 4.8, 5.0],
]
const G = ground(TERRAIN, 70, 10, 0.3)
const gF = Math.round(G(0.6, -66) * 10) / 10

type M = { stone: Part; rubble: Part; trim: Part; copper: Part; win: Part; door: Part }

const CX = 0.6
const H = (k: number) => gF + k
/** A rectangle given relative to the centre line. */
const R = (x0: number, x1: number, y0: number, y1: number) => rect(CX + x0, CX + x1, y0, y1)

/** A gable roof along y (ridge at the centre line of r) with closed ends in `ends`. */
function gableY(roof: Part, ends: Part | null, r: Rect, z0: number, z1: number, o = 0.3) {
  const xm = (r.x0 + r.x1) / 2
  qf(roof, [r.x0 - o, r.y0, z0], [r.x0 - o, r.y1, z0], [xm, r.y1, z1], [xm, r.y0, z1], [-(z1 - z0), 0, xm - r.x0])
  qf(roof, [r.x1 + o, r.y0, z0], [r.x1 + o, r.y1, z0], [xm, r.y1, z1], [xm, r.y0, z1], [z1 - z0, 0, r.x1 - xm])
  if (ends) {
    tf(ends, [r.x0, r.y0, z0], [r.x1, r.y0, z0], [xm, r.y0, z1], [0, -1, 0])
    tf(ends, [r.x0, r.y1, z0], [r.x1, r.y1, z0], [xm, r.y1, z1], [0, 1, 0])
  }
}
function gableX(roof: Part, ends: Part | null, r: Rect, z0: number, z1: number, o = 0.3) {
  const ym = (r.y0 + r.y1) / 2
  qf(roof, [r.x0, r.y0 - o, z0], [r.x1, r.y0 - o, z0], [r.x1, ym, z1], [r.x0, ym, z1], [0, -(z1 - z0), ym - r.y0])
  qf(roof, [r.x0, r.y1 + o, z0], [r.x1, r.y1 + o, z0], [r.x1, ym, z1], [r.x0, ym, z1], [0, z1 - z0, r.y1 - ym])
  if (ends) {
    tf(ends, [r.x0, r.y0, z0], [r.x0, r.y1, z0], [r.x0, ym, z1], [-1, 0, 0])
    tf(ends, [r.x1, r.y0, z0], [r.x1, r.y1, z0], [r.x1, ym, z1], [1, 0, 0])
  }
}

/** A dome: drum ring and a ribbed (detail) or plain shell, lantern and cross. */
function dome(m: M, cx: number, cy: number, o: { r: number; z0: number; spring: number; crown: number; lantern: number; tip: number; seg: number; ribs: boolean; drumWin: number; cols: boolean }) {
  const { r, z0, spring, crown, seg } = o
  ngonPrism(m.stone, cx, cy, r, seg, z0, spring - 1.0, { top: false })
  ngonPrism(m.trim, cx, cy, r + 0.45, seg, spring - 1.0, spring, { top: true, bottom: true }) // closed: the shell stands on it
  // windows round the drum, between paired columns
  const nw = o.drumWin
  for (let k = 0; k < nw; k++) {
    // centred on the nearest flat face of the drum's polygon (faces at 2 pi j / seg)
    const a = Math.round(((k + 0.5) * seg) / nw) * ((2 * Math.PI) / seg)
    const nx = Math.cos(a), ny = Math.sin(a), w = Math.min(1.3, (r * Math.PI) / nw * 0.45)
    const rr = r * Math.cos(Math.PI / seg) + 0.05
    const P = (u: number, z: number): V3 => [cx + nx * rr - ny * u, cy + ny * rr + nx * u, z]
    const za = z0 + (spring - 1 - z0) * 0.22, zb = z0 + (spring - 1 - z0) * 0.82
    qf(m.win, P(-w / 2, za), P(w / 2, za), P(w / 2, zb - w / 2), P(-w / 2, zb - w / 2), [nx, ny, 0])
    for (let j = 0; j < 4; j++) {
      const t0 = (Math.PI * j) / 4, t1 = (Math.PI * (j + 1)) / 4
      tf(m.win, P(0, zb - w / 2), P((w / 2) * Math.cos(t0), zb - w / 2 + (w / 2) * Math.sin(t0)), P((w / 2) * Math.cos(t1), zb - w / 2 + (w / 2) * Math.sin(t1)), [nx, ny, 0])
    }
    if (o.cols) {
      const b = ((k + 1) / nw) * 2 * Math.PI
      for (const d of [-0.55, 0.55]) {
        const t = b + d / r
        column(m.trim, cx + (r + 0.5) * Math.cos(t), cy + (r + 0.5) * Math.sin(t), 0.32, z0 + 0.3, spring - 1.1, 6)
      }
    }
  }
  const h = crown - spring
  const prof: [number, number][] = []
  const n = o.ribs ? 9 : 6
  for (let k = 0; k <= n; k++) {
    const t = (k / n) * (Math.PI / 2)
    prof.push([Math.max(0, (r + 0.2) * Math.cos(t)), spring + h * Math.sin(t)])
  }
  prof[n][0] = o.lantern > 0 ? r * 0.2 : 0
  lathe(m.copper, cx, cy, prof, seg, Math.PI / seg)
  if (o.ribs) {
    // raised copper ribs: thin boxes following the profile
    const nr = Math.max(8, seg / 2)
    for (let k = 0; k < nr; k++) {
      const a = (k / nr) * 2 * Math.PI, ca = Math.cos(a), sa = Math.sin(a)
      for (let i = 0; i < n; i++) {
        const [r0, z0p] = prof[i], [r1, z1p] = prof[i + 1]
        if (r1 < 0.3) continue
        // solid ribs standing 0.18 m off the shell: face and two sides
        const w = 0.16, e = 0.18
        // (out along the shell's normal, so they stand clear near the crown too)
        const sl = Math.hypot(r1 - r0, z1p - z0p) || 1, er = (e * (z1p - z0p)) / sl, ez = (-e * (r1 - r0)) / sl
        const A: V3 = [cx + (r0 + er) * ca, cy + (r0 + er) * sa, z0p + ez], B: V3 = [cx + (r1 + er) * ca, cy + (r1 + er) * sa, z1p + ez]
        const A0: V3 = [cx + r0 * ca, cy + r0 * sa, z0p], B0: V3 = [cx + r1 * ca, cy + r1 * sa, z1p]
        const o = (P: V3, k: number): V3 => [P[0] - sa * w * k, P[1] + ca * w * k, P[2]]
        qf(m.trim, o(A, 1), o(A, -1), o(B, -1), o(B, 1), [ca, sa, 0.4])
        qf(m.trim, o(A0, 1), o(A, 1), o(B, 1), o(B0, 1), [-sa, ca, 0])
        qf(m.trim, o(A0, -1), o(A, -1), o(B, -1), o(B0, -1), [sa, -ca, 0])
      }
    }
  }
  if (o.lantern > 0) {
    const lr = r * 0.2
    ngonPrism(m.stone, cx, cy, lr, 8, crown - 0.3, o.lantern, { top: false })
    ngonPrism(m.trim, cx, cy, lr + 0.25, 8, o.lantern - 0.2, o.lantern + 0.3, { top: false, bottom: true })
    for (let k = 0; k < 8; k++) {
      // on the octagon's flat faces (they were on its corners)
      const a = (k / 8) * 2 * Math.PI, ap = lr * Math.cos(Math.PI / 8) + 0.05
      const P = (u: number, z: number): V3 => [cx + ap * Math.cos(a) - Math.sin(a) * u, cy + ap * Math.sin(a) + Math.cos(a) * u, z]
      const w = lr * 0.3
      qf(m.win, P(-w, crown + 0.6), P(w, crown + 0.6), P(w, o.lantern - 0.6), P(-w, o.lantern - 0.6), [Math.cos(a), Math.sin(a), 0])
    }
    lathe(m.copper, cx, cy, [[lr + 0.3, o.lantern + 0.3], [lr * 0.8, o.lantern + 0.9], [lr * 0.35, o.lantern + 1.6], [0.25, o.lantern + 2.0], [0, o.lantern + 2.1]], 8, Math.PI / 8)
    // the finial and cross
    ngonPrism(m.copper, cx, cy, 0.22, 6, o.lantern + 1.9, o.tip - 1.5, { top: false })
    spire(m.copper, ngon(cx, cy, 0.22, 6, o.tip - 1.5), [cx, cy, o.tip - 1.2])
    cbox(m.copper, rect(cx - 0.14, cx + 0.14, cy - 0.14, cy + 0.14), o.tip - 3.0, o.tip, { top: true })
    cbox(m.copper, rect(cx - 0.9, cx + 0.9, cy - 0.14, cy + 0.14), o.tip - 1.4, o.tip - 1.0, { top: true, bottom: true })
  }
}

/** A statue: plinth, robed body, head (copper), drawn a little bold to read from the street. */
function statue(m: M, x: number, y: number, z: number, detail: boolean) {
  cbox(m.trim, rect(x - 0.75, x + 0.75, y - 0.75, y + 0.75), z, z + 0.5, { top: true })
  const n = detail ? 10 : 6
  if (detail) lathe(m.copper, x, y, [[0.72, z + 0.5], [0.66, z + 1.8], [0.58, z + 3.0], [0.42, z + 3.3], [0.28, z + 3.35], [0.33, z + 3.6], [0.28, z + 3.9], [0, z + 4.0]], n)
  else {
    ngonPrism(m.copper, x, y, 0.72, n, z + 0.5, z + 3.25, { top: true, r1: 0.55 })
    ngonPrism(m.copper, x, y, 0.33, n, z + 3.25, z + 3.95, { top: true })
  }
}

function build(detail: boolean): M {
  const m: M = { stone: new Part(), rubble: new Part(), trim: new Part(), copper: new Part(), win: new Part(), door: new Part() }
  const seg = detail ? 24 : 16

  // ---- The front block: giant order, entablature, attic, statues.
  const YF = -54.6, YB = -44.4
  {
    const F = R(-27, 27, YF, YB)
    cbox(m.stone, F, 0, H(19), { top: false, c: 1.6 })
    cbox(m.trim, grow(F, 0.5), H(19), H(21.5), { top: false, bottom: true, c: 2.0 })
    cbox(m.stone, R(-26.4, 26.4, YF + 0.4, YB - 0.6), H(21.5), H(27), { top: m.copper, c: 1.2 })
    cbox(m.trim, R(-26.7, 26.7, YF + 0.1, YB - 0.3), H(26.4), H(27.0), { top: false, bottom: true, c: 1.3 })
    // the stair and podium across the front
    for (let k = 0; k < 4; k++) cbox(m.stone, R(-26.5 + k * 0.3, 26.5 - k * 0.3, YF - 5.2 + k * 1.3, YF), 0, H(0.9 * (k + 1)), { top: true })
    // the centre projection and its pediment
    const C = R(-7.7, 7.7, -56.8, YF)
    cbox(m.stone, C, 0, H(19), { top: false })
    cbox(m.trim, grow(C, 0.5, 0.3), H(19), H(21.5), { top: true, bottom: true })
    tf(m.trim, [CX - 8.2, -57.1, H(21.5)], [CX + 8.2, -57.1, H(21.5)], [CX, -57.1, H(25)], [0, -1, 0])
    qf(m.copper, [CX - 8.4, -57.3, H(21.5)], [CX, -57.3, H(25.1)], [CX, YF, H(25.1)], [CX - 8.4, YF, H(21.5)], [-1, 0, 2.4])
    qf(m.copper, [CX + 8.4, -57.3, H(21.5)], [CX, -57.3, H(25.1)], [CX, YF, H(25.1)], [CX + 8.4, YF, H(21.5)], [1, 0, 2.4])
    // giant columns (engaged) and pilasters
    const cols = [25, 18.4, 12.8, 8.2, 6.3, 2.8]
    for (const s of [-1, 1]) for (const c of cols) {
      const y = Math.abs(c) < 7.8 ? -56.8 - 0.55 : YF - 0.55
      column(m.trim, CX + s * c, y, 0.62, H(3.7), H(18.9), detail ? 10 : 6)
    }
    // doors and windows per bay
    const face = (x: number) => (Math.abs(x) < 7.7 ? -56.8 : YF)
    for (const s of [-1, 1]) {
      roundArch(m.door, 's', face(s * 4.55), CX + s * 4.55 - 1.0, CX + s * 4.55 + 1.0, H(3.7), H(9.6), 0.06, 6)
      roundArch(m.door, 's', YF, CX + s * 21.7 - 1.6, CX + s * 21.7 + 1.6, H(3.7), H(12.0), 0.06, 6)
      for (const c of [15.6, 10.5]) {
        roundArch(m.win, 's', YF, CX + s * c - 1.0, CX + s * c + 1.0, H(8.0), H(12.6), 0.05, 4)
        if (detail) {
          panel(m.win, 's', YF, CX + s * c - 0.9, CX + s * c + 0.9, H(4.6), H(6.8), 0.05)
          tf(m.trim, [CX + s * c - 1.5, YF - 0.12, H(13.0)], [CX + s * c + 1.5, YF - 0.12, H(13.0)], [CX + s * c, YF - 0.12, H(14.0)], [0, -1, 0])
        }
      }
      for (const c of [4.55, 10.5, 15.6, 21.7]) panel(m.win, 's', Math.abs(c) < 7.7 ? -56.8 : YF + 0.4, CX + s * c - 0.8, CX + s * c + 0.8, H(22.6), H(25.2), 0.05)
    }
    roundArch(m.door, 's', -56.8, CX - 1.2, CX + 1.2, H(3.7), H(10.4), 0.06, 6)
    if (detail) panel(m.win, 's', -56.8, CX - 2.6, CX + 2.6, H(15.3), H(17.6), 0.05)
    // the 13 statues on the attic
    const sx = [0, 3.1, 6.3, 8.2, 12.4, 18.2, 24.4]
    for (const x of sx) for (const s of x === 0 ? [1] : [-1, 1]) statue(m, CX + s * x, YF + 1.2, H(27), detail)
    // the attic's ends: plain returns are enough; the sides of the block
    for (const s of [-1, 1]) roundArch(m.win, s < 0 ? 'w' : 'e', CX + s * 27, (YF + YB) / 2 - 1, (YF + YB) / 2 + 1, H(8), H(13), 0.05, 4)
  }

  // ---- Nave, aisles, outer chapels.
  const N0 = YB, N1 = 0
  cbox(m.rubble, R(-8.6, 8.6, N0, N1), 0, H(25), { top: false })
  gableY(m.copper, null, R(-8.6, 8.6, N0, N1), H(25), H(31), 0.4)
  for (const s of [-1, 1]) {
    const x0 = s * 8.6, x1 = s * 17.3
    cbox(m.rubble, R(Math.min(x0, x1), Math.max(x0, x1), N0, -3), 0, H(15), { top: false })
    qf(m.copper, [CX + x1 + s * 0.3, N0, H(15)], [CX + x1 + s * 0.3, -3, H(15)], [CX + x0, -3, H(21)], [CX + x0, N0, H(21)], [s, 0, 1.4])
    tf(m.rubble, [CX + x1, -3, H(15)], [CX + x0, -3, H(15)], [CX + x0, -3, H(21)], [0, 1, 0])
    const xc = s * 23.8
    cbox(m.rubble, R(Math.min(x1, xc), Math.max(x1, xc), N0, -12), 0, H(15), { top: m.copper })
    // clerestory and aisle windows
    for (let k = 0; k < 5; k++) {
      const y = N0 + 5 + k * 8.2
      roundArch(m.win, s < 0 ? 'w' : 'e', CX + s * 8.6, y - 1.0, y + 1.0, H(21.6), H(24.2), 0.05, 4)
      if (y < -13) roundArch(m.win, s < 0 ? 'w' : 'e', CX + xc, y - 1.0, y + 1.0, H(6), H(12), 0.05, 4)
    }
  }
  // the chapel on the west side (OSM 1373564212)
  cbox(m.rubble, rect(-28.9, CX - 23.2, -43.7, -29.6), 0, H(11), { top: m.copper })

  // ---- Crossing, transepts with their round ends, small domes.
  cbox(m.rubble, R(-24.5, 24.5, -12.1, 4.7), 0, H(25), { top: m.copper })
  for (const s of [-1, 1]) {
    const T = R(Math.min(s * 12, s * 26.5), Math.max(s * 12, s * 26.5), 2.9, 20.2)
    cbox(m.rubble, T, 0, H(25), { top: false })
    gableX(m.copper, m.rubble, T, H(25), H(31), 0.3)
    // the half-round end and its conical roof
    const ex = CX + s * 26.5, ey = 11.6, er = 8.2
    arcWall(m.rubble, ex, ey, er, s > 0 ? -90 : 90, s > 0 ? 90 : 270, 8, 0, H(25))
    const half: [number, number][] = []
    for (let k = 0; k <= 8; k++) { const t = ((s > 0 ? -90 : 90) + (180 * k) / 8) * (Math.PI / 180); half.push([ex + (er + 0.35) * Math.cos(t), ey + (er + 0.35) * Math.sin(t)]) }
    for (let k = 0; k < 8; k++) tf(m.copper, [half[k][0], half[k][1], H(25)], [half[k + 1][0], half[k + 1][1], H(25)], [ex, ey, H(31)], [(half[k][0] + half[k + 1][0]) / 2 - ex, (half[k][1] + half[k + 1][1]) / 2 - ey, 2])
    for (let k = 1; k < 8; k += 2) {
      const t = ((s > 0 ? -90 : 90) + (180 * (k + 0.5)) / 8) * (Math.PI / 180)
      const nx = Math.cos(t), ny = Math.sin(t)
      const ap = er * Math.cos(Math.PI / 16) + 0.05 // 5 cm off the facet
      const P = (u: number, z: number): V3 => [ex + ap * nx - ny * u, ey + ap * ny + nx * u, z]
      qf(m.win, P(-0.8, H(9)), P(0.8, H(9)), P(0.8, H(15)), P(-0.8, H(15)), [nx, ny, 0])
    }
    // the small domes at the front corners of the crossing
    dome(m, CX + s * 17.6, -6.2, { r: 4.4, z0: H(25), spring: H(33.5), crown: H(37.8), lantern: H(40), tip: H(42.5), seg: detail ? 16 : 10, ribs: detail, drumWin: detail ? 8 : 4, cols: false })
  }

  // ---- Choir, apse, sacristy.
  cbox(m.rubble, R(-24.5, 24.5, 4.7, 19.5), 0, H(25), { top: m.copper })
  cbox(m.rubble, R(-24.5, 24.5, 19.5, 36.3), 0, H(25), { top: m.copper })
  {
    const A = R(-8.6, 8.6, 24.5, 38)
    cbox(m.rubble, A, 0, H(25), { top: false })
    gableY(m.copper, null, R(-8.6, 8.6, 24.5, 38), H(25), H(31), 0.3)
    const tipY = 45.7
    cbox(m.rubble, R(-4.2, 4.2, 38, tipY - 1.5), 0, H(25), { top: false })
    tf(m.copper, [CX - 8.9, 38, H(25)], [CX + 8.9, 38, H(25)], [CX, tipY, H(25)], [0, 0, 1])
    tf(m.copper, [CX - 8.9, 38, H(25)], [CX, tipY, H(25)], [CX, 38, H(31)], [-1, 1, 2])
    tf(m.copper, [CX + 8.9, 38, H(25)], [CX, tipY, H(25)], [CX, 38, H(31)], [1, 1, 2])
    qf(m.rubble, [CX - 8.6, 38, 0], [CX - 4.2, tipY - 1.5, 0], [CX - 4.2, tipY - 1.5, H(25)], [CX - 8.6, 38, H(25)], [-1, 1, 0])
    qf(m.rubble, [CX + 8.6, 38, 0], [CX + 4.2, tipY - 1.5, 0], [CX + 4.2, tipY - 1.5, H(25)], [CX + 8.6, 38, H(25)], [1, 1, 0])
  }
  cbox(m.rubble, R(-15.5, 15.5, 36.3, 62.2), 0, H(10), { top: m.copper, b: 0.3 })
  for (let k = 0; k < 6; k++) panel(m.win, 'n', 62.2, CX - 13 + k * 5.2 - 0.8, CX - 13 + k * 5.2 + 0.8, 2, 7.5, 0.05)

  // ---- The main dome over the crossing.
  // the drum stands on the crossing and choir roofs; its ledge is the
  // trim ring's copper top
  ngonPrism(m.rubble, CX, 11.9, 14.4, seg, H(25), H(33), { top: false })
  ngonPrism(m.trim, CX, 11.9, 14.7, seg, H(32.4), H(33.1), { top: m.copper, bottom: true })
  dome(m, CX, 11.9, { r: 12.0, z0: H(33), spring: H(47.5), crown: H(62.5), lantern: H(69.5), tip: H(76.8), seg, ribs: detail, drumWin: detail ? 16 : 8, cols: detail })
  return m
}

const LIT = flood(1)
const SOFT = (p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : p[1] < -44 ? 1 : 0.35)
const materials = (m: M): Array<{ part: Part; material: MaterialSpec }> => [
  { part: m.stone, material: { ...finish('mary-queen-limestone', 0xbfbbb1), floodlight: LIT } },
  { part: m.rubble, material: { ...finish('mary-queen-rubble', 0xa29f98), floodlight: SOFT } },
  { part: m.trim, material: { ...finish('mary-queen-trim', 0xd5d1c7), floodlight: LIT } },
  { part: m.copper, material: { ...finish('mary-queen-copper', 0x6ea68f), floodlight: (p: V3) => (p[2] > gF + 33 ? 0.8 : 0) } },
  { part: m.win, material: PALETTE.window },
  { part: m.door, material: { ...PALETTE.entrance, color: 0x6f5a46 } },
]

if (import.meta.main) {
  const extras = { height: H(76.8), anchor: [45.499274, -73.568406], bearing: 123.7 }
  await writeLod(`${ID}.glb`, 'Mary, Queen of the World Cathedral', materials(build(false)), extras)
  await writeLod(`${ID}.detail.glb`, 'Mary, Queen of the World Cathedral', materials(build(true)), extras, true)
}
