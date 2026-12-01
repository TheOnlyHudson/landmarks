/**
 * Saint Joseph's Oratory of Mount Royal, Oratoire Saint-Joseph du
 * Mont-Royal (Dalbé Viau and Alphonse Venne; Dom Paul Bellot and Lucien
 * Parent; crypt 1914–1917, basilica 1924–1967, dome 1937–1941) — original
 * procedural geometry, CC0-1.0. bun generators/montreal-saint-josephs-oratory.ts
 *
 * Writes two levels of detail in one frame:
 *  - models/montreal-saint-josephs-oratory.glb, the low model;
 *  - models/montreal-saint-josephs-oratory.detail.glb (detailZoom 16): the
 *    drum's 32 paired columns and its balustrade posts, the lantern's
 *    sixteen columns, the portico's capitals with their volutes, the
 *    balustrades round every flat roof and along the forecourt, mullions
 *    and transoms in the crypt's arches, hood moulds, finer curves.
 *
 * Relief (rework after review): the crypt's five round-arched openings are
 * cut 1.3 m into its front with jambs and soffits; the Corinthian portico
 * stands 3.3 m out from the front block on its own floor, four columns
 * with flared capitals and abaci before a shadowed porch wall with three
 * doors; pilaster strips and arched surrounds stand out along the nave and
 * transept sides and on the towers; the drum carries 16 pilasters (low)
 * or 32 paired columns (detail) round its windows; the lantern is an open
 * colonnade.
 *
 * Map frame: bearing 124.6, the long axis (min-area rectangle of OSM
 * relation/6275154): the front, down the slope toward chemin Queen-Mary,
 * is the model's -y face (compass 304.6), the mountain is +y. Anchor
 * -73.616811, 45.492025: area centroid of the outline. The basilica is
 * drawn symmetric about x = CX = -1.
 *
 * Identity: the huge green copper dome (39 m across, double shell with
 * eight ribs) on its tall drum, with the open lantern, its brown copper cap
 * and cross; the classical front of the basilica with its Corinthian
 * portico, great thermal window and pediment, flanked by two square towers
 * under brown copper pyramids; the lower crypt church in front with its
 * arched windows and rounded ends, whose roof is the forecourt; all in pale
 * grey granite, on the slope of Mount Royal.
 *
 * Plan: relation/6275154 and its parts way/132499526 (the crypt church
 * front, 61 m with rounded ends) and way/132499529 (the dome's octagonal
 * base, 40 m), in this frame: crypt y -86.8..-62.6; the passage and stair
 * up through the forecourt y -63..-35.7; portico y -35.7..-31.3; front
 * block and towers y -31.3..-19.7; nave x ±21 to y 7; transepts x ±35.5,
 * y 7..44; the chevet y 44..74.
 *
 * Heights. The site climbs 40 m from the lawn in front of the crypt to the
 * back of the basilica (Mapterhorn, table below; tools/terrain.ts grid
 * shows the forecourt as a flat shelf at 34.8 m over its zero, the crypt's
 * roof). y = 0 is the crypt's foot, the lowest ground under the outline
 * (115.1 + 25.5 m). Published (Wikipedia): dome 97 m outside from the nave
 * floor, 39 m across outside; portico columns 18 m; crypt church 13.1 m
 * high. Scaled from Paolo Costa Baldi's frontal photo (CC BY-SA 3.0) with
 * a perspective correction for each depth (crypt front 61 m = 808 px): the
 * crypt 0..11, the forecourt (Mapterhorn) 9.3, the nave floor F = 14.5;
 * portico columns F..F+16 (the photo gives 14–18 m; 16 taken) with
 * capitals, entablature F+19, balustraded attic to F+21; front block cornice F+33, pediment F+37.5; towers F+29, their
 * pyramids F+38; nave and transept cornices F+24, parapet F+26; drum F+24
 * to F+51 with its balustrade; dome springing F+51, crown F+78; lantern to
 * F+85, cap F+90, cross F+97. Window counts from the photos; side and rear
 * windows estimated.
 *
 * Colours: warm buff granite (#c9bca3, trim #dcd0b9; the first pass in
 * pale grey was rejected), the dome's light green copper with pale ribs,
 * the towers' and lantern's brown copper, dark grey flat roofs, which
 * also serve as the porch's shadowed wall.
 * Night: the basilica front and the dome are floodlit (Acarpentier's night
 * photo); windows and doors glow.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Oratoire Saint-Joseph du Mont-Royal - Montreal.jpg, Paolo Costa Baldi,
 *    CC BY-SA 3.0 (front, far)
 *    https://commons.wikimedia.org/wiki/File:Oratoire_Saint-Joseph_du_Mont-Royal_-_Montreal.jpg
 *  - Oratoire Saint-Joseph du Mont-Royal) (8391140129).jpg, shankar s.,
 *    CC BY 2.0 (north-west three-quarter)
 *  - Oratoire Saint-Joseph du Mont-Royal @ Mount Royal @ Montreal
 *    (30330913…, 30380820…, 30380890…), Guilhem Vellut, CC BY 2.0
 *    (portico, side, front)
 *  - Oratoire Saint-Joseph du Mont-Royal - panoramio.jpg, Daniel Hu, CC BY
 *    3.0 (front with the stairs)
 *  - Oratoire Saint-Joseph-du-Mont-Royal, juillet 2017, Nicolas Leboeuf,
 *    CC BY-SA 3.0 (side)
 *  - Oratoire-Saint-Joseph-du-Mont-Royal.jpg, abdallahh, CC BY 2.0 (crypt)
 *  - Oratoire Saint-Joseph du Mont-Royal 3.jpg, Acarpentier, CC BY 3.0
 *    (night)
 * Facts: Wikipedia (Saint Joseph's Oratory). OSM © OpenStreetMap
 * contributors. Terrain: Mapterhorn. No look-only sources.
 *
 * Flicker fix (2026-12): the plinth course across the front block ended
 *   at y -19.7, so its back face lay in the front block's back wall; it now
 *   ends 0.5 m short of it, inside the nave.
 *
 * Doubts: the rear (the chevet and the buildings dug into the hill) has no
 * photo and is a plain block kept just above the hillside; the Votive
 * Chapel and the monastery are separate OSM buildings and are left to the
 * map; the stairs and terraces outside the outline are the map's ground;
 * heights between the photo's depths carry a few metres of uncertainty.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archSolid, archWall, block, cbox, flood, ground, grow, lathe, ngon, ngonPrism, panel, qf, rect, roundArch, spire, tf, writeLod, type Rect, type Side } from './montreal-notre-dame-basilica'
import { arcWall, column } from './dc-white-house'

const ID = 'montreal-saint-josephs-oratory'

/** Mapterhorn, tools/terrain.ts grid -73.616811 45.492025 100 10 --bearing 124.6 (rows z = -100..100, south +; metres over 115.08). */
const TERRAIN = [
  [64.3, 64.8, 64.0, 65.0, 63.8, 63.9, 63.8, 63.6, 62.7, 62.7, 61.0, 59.4, 59.1, 58.3, 56.5, 53.3, 52.2, 50.5, 48.9, 48.1, 44.8],
  [64.9, 63.7, 62.7, 63.8, 64.1, 64.2, 64.1, 63.6, 62.5, 62.2, 60.8, 59.6, 59.0, 57.9, 54.4, 53.1, 51.8, 50.9, 48.8, 47.4, 44.7],
  [64.4, 64.8, 63.8, 65.0, 64.4, 64.5, 64.4, 63.7, 62.8, 62.1, 61.2, 59.9, 56.7, 53.7, 52.9, 52.8, 52.1, 51.1, 49.4, 47.7, 46.3],
  [64.2, 64.6, 65.2, 65.6, 64.8, 64.7, 64.6, 63.9, 59.9, 58.5, 53.4, 52.5, 50.6, 51.4, 51.9, 52.5, 52.0, 50.8, 49.4, 48.1, 46.8],
  [63.2, 63.7, 64.1, 65.4, 64.6, 64.5, 64.0, 57.1, 49.7, 49.9, 50.2, 49.8, 49.2, 49.3, 51.6, 52.0, 50.7, 48.0, 47.1, 47.2, 46.4],
  [62.5, 62.7, 62.4, 62.8, 62.5, 62.0, 60.4, 48.6, 48.9, 49.3, 49.3, 48.1, 47.4, 47.8, 46.6, 45.8, 44.2, 43.9, 43.7, 43.7, 43.7],
  [61.7, 61.6, 61.3, 59.8, 59.7, 59.9, 57.8, 47.5, 47.7, 48.2, 48.2, 46.3, 45.6, 44.8, 43.4, 43.4, 43.3, 43.4, 43.3, 43.3, 43.3],
  [60.9, 60.6, 60.9, 58.8, 58.2, 59.2, 56.3, 46.7, 46.1, 45.5, 44.1, 43.6, 43.3, 43.3, 43.4, 43.3, 43.3, 43.3, 43.3, 43.2, 43.2],
  [59.4, 59.8, 60.1, 59.4, 59.3, 59.2, 54.5, 46.1, 44.9, 43.7, 42.2, 41.2, 41.3, 42.9, 43.4, 43.3, 43.3, 43.3, 43.3, 43.2, 43.2],
  [56.1, 57.5, 58.6, 57.8, 57.4, 56.4, 50.9, 45.6, 43.7, 42.5, 41.4, 40.3, 39.8, 41.1, 43.3, 43.3, 43.4, 43.4, 43.4, 43.4, 43.3],
  [55.4, 56.2, 56.7, 56.6, 55.9, 52.9, 49.6, 44.5, 43.5, 42.4, 41.2, 40.0, 38.9, 38.5, 38.8, 39.5, 40.2, 40.5, 40.9, 41.4, 42.0],
  [53.7, 54.6, 55.4, 54.2, 52.2, 50.5, 48.1, 40.9, 41.7, 41.1, 40.4, 39.6, 38.9, 37.6, 37.5, 37.0, 36.4, 35.7, 35.0, 34.2, 33.2],
  [47.9, 48.7, 49.6, 49.8, 49.6, 48.0, 46.2, 37.6, 40.9, 44.5, 43.6, 42.3, 38.4, 35.9, 33.2, 34.0, 34.6, 34.4, 34.2, 33.8, 33.2],
  [45.3, 45.1, 43.1, 43.2, 44.4, 44.9, 41.9, 34.8, 35.1, 44.0, 47.5, 37.8, 35.1, 34.4, 26.5, 31.8, 33.2, 32.6, 32.2, 31.8, 31.2],
  [42.8, 43.0, 41.9, 41.2, 39.4, 40.1, 39.7, 34.8, 34.6, 40.5, 45.7, 34.8, 34.5, 34.0, 21.6, 27.5, 29.4, 28.6, 27.6, 26.9, 26.5],
  [31.7, 37.3, 41.0, 40.0, 38.9, 37.5, 36.3, 35.0, 34.8, 41.0, 41.8, 37.3, 34.8, 34.8, 34.1, 24.7, 24.5, 24.0, 24.6, 25.8, 26.3],
  [21.7, 23.8, 31.3, 30.2, 30.6, 27.0, 31.4, 33.9, 35.5, 38.6, 38.7, 36.9, 34.4, 29.1, 27.1, 24.0, 23.9, 22.3, 25.4, 25.8, 25.9],
  [13.4, 14.5, 18.4, 19.9, 19.9, 22.0, 26.9, 34.3, 34.8, 34.8, 34.8, 34.8, 34.7, 30.6, 26.6, 23.5, 22.9, 21.8, 22.7, 23.1, 23.2],
  [5.1, 5.6, 6.5, 13.5, 14.5, 19.8, 22.6, 28.9, 34.1, 34.8, 34.8, 34.7, 32.9, 23.5, 21.3, 21.7, 21.5, 21.3, 21.2, 21.2, 20.9],
  [2.5, 1.4, 0.6, 3.4, 8.4, 12.5, 16.7, 22.4, 22.9, 22.3, 22.5, 22.7, 23.7, 20.8, 19.7, 19.6, 19.4, 19.6, 21.1, 20.1, 20.1],
  [0.4, 0.0, 0.4, 1.3, 3.2, 6.6, 16.7, 19.1, 19.1, 19.1, 19.2, 19.2, 19.3, 19.1, 18.4, 17.8, 17.3, 17.3, 18.5, 17.3, 19.1],
]
const G = ground(TERRAIN, 100, 10, 25.5)

type M = { stone: Part; trim: Part; dome: Part; brown: Part; roof: Part; win: Part }

const CX = -1.0
const F = 14.5 // the nave floor
const X = (x: number) => CX + x
const R = (x0: number, x1: number, y0: number, y1: number) => rect(CX + x0, CX + x1, y0, y1)

/** A pyramid roof over a rectangle. */
function pyramid(p: Part, r: Rect, z0: number, z1: number) {
  const c: V3 = [(r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2, z1]
  const q: V3[] = [[r.x0, r.y0, z0], [r.x1, r.y0, z0], [r.x1, r.y1, z0], [r.x0, r.y1, z0]]
  for (let i = 0; i < 4; i++) tf(p, q[i], q[(i + 1) % 4], c, [((q[i][0] + q[(i + 1) % 4][0]) / 2 - c[0]), ((q[i][1] + q[(i + 1) % 4][1]) / 2 - c[1]), 1])
}

function build(detail: boolean): M {
  const m: M = { stone: new Part(), trim: new Part(), dome: new Part(), brown: new Part(), roof: new Part(), win: new Part() }
  const seg = detail ? 64 : 32 // a multiple of 32, so each drum window sits on a flat face
  const as = detail ? 14 : 6 // segments per arch head

  // ---- The crypt church: the flat front with five deep round-arched
  // openings (the door in the middle), the rounded ends, the balustrade
  // along the forecourt above.
  {
    const ZT = 12, DC = 1.3, YCF = -86.6
    // the core stands 0.15 behind the openings' glass, never on it
    cbox(m.stone, R(-16.9, 16.9, YCF + DC + 0.15, -63), 0, ZT, { top: m.roof })
    qf(m.roof, [X(-16.9), YCF + 0.5, ZT], [X(16.9), YCF + 0.5, ZT], [X(16.9), YCF + DC + 0.15, ZT], [X(-16.9), YCF + DC + 0.15, ZT], [0, 0, 1])
    const holes = [-10.0, -5.0, 5.0, 10.0].map((x) => ({ c: X(x), w: 3.6, zb: 1.6, zt: 9.6, head: 'round' as const }))
    holes.push({ c: X(0), w: 3.6, zb: 0, zt: 9.6, head: 'round' })
    archWall(m.stone, m.stone, m.win, 's', YCF, X(-16.9), X(16.9), 0, ZT, holes, DC, as, detail ? m.trim : null, 0.4)
    // the door and the mullions stand clear of the glass behind them
    block(m.brown, 's', YCF + DC, X(0) - 1.4, X(0) + 1.4, 0, 4.6, 0.3)
    if (detail) for (const x of [-10.0, -5.0, 5.0, 10.0]) {
      block(m.trim, 's', YCF + DC, X(x) - 0.09, X(x) + 0.09, 1.6, 9.6, 0.25)
      block(m.trim, 's', YCF + DC, X(x) - 1.8, X(x) + 1.8, 5.2, 5.4, 0.25)
    }
    cbox(m.trim, R(-17.2, 17.2, YCF - 0.35, -63.3), ZT - 0.8, ZT - 0.1, { top: false, bottom: true }) // ends inside the core, not in its back face
    cbox(m.stone, R(-17.0, 17.0, YCF - 0.1, YCF + 0.5), ZT - 0.1, ZT + 1.1, { top: m.trim })
    if (detail) for (const x of [-12.4, -7.5, -2.5, 2.5, 7.5, 12.4]) block(m.trim, 's', YCF, X(x) - 0.3, X(x) + 0.3, 9.6, 10.6, 0.3)
    // the balustrade along the forecourt edge: posts under a rail
    {
      const n = detail ? 56 : 24
      for (let k = 0; k <= n; k++) {
        const x = -16.6 + (33.2 * k) / n
        ngonPrism(m.trim, X(x), YCF + 0.2, detail ? 0.16 : 0.22, 4, ZT + 1.1, ZT + 2.0, { top: false })
      }
      cbox(m.trim, R(-16.9, 16.9, YCF - 0.05, YCF + 0.45), ZT + 2.0, ZT + 2.4, { top: true, bottom: true })
    }
    for (const s of [-1, 1]) {
      const ex = X(s * 21.2), ey = -72
      arcWall(m.stone, ex, ey, 9.2, s > 0 ? -90 : 90, s > 0 ? 90 : 270, detail ? 16 : 10, 0, ZT)
      cbox(m.stone, R(Math.min(s * 16.9, s * 21.2), Math.max(s * 16.9, s * 21.2), -81.2, -62.8), 0, ZT, { top: m.roof })
      const pts: [number, number][] = []
      const n = detail ? 16 : 10
      for (let k = 0; k <= n; k++) { const t = ((s > 0 ? -90 : 90) + (180 * k) / n) * (Math.PI / 180); pts.push([ex + 9.2 * Math.cos(t), ey + 9.2 * Math.sin(t)]) }
      for (let k = 0; k < n; k++) tf(m.roof, [ex, ey, ZT], [pts[k][0], pts[k][1], ZT], [pts[k + 1][0], pts[k + 1][1], ZT], [0, 0, 1])
      // arched windows round the curved ends
      for (const want of [-50, -10, 30]) {
        // centred on one of the curved wall's flat faces, so the pane lies on it
        const fc = (j: number) => -90 + (180 * (j + 0.5)) / n
        let deg = fc(0); for (let j = 0; j < n; j++) if (Math.abs(fc(j) - want) < Math.abs(deg - want)) deg = fc(j)
        const t = ((s > 0 ? deg : 180 - deg) * Math.PI) / 180, nx = Math.cos(t), ny = Math.sin(t)
        const rr = 9.2 * Math.cos(Math.PI / n) + 0.05
        const P = (u: number, z: number): V3 => [ex + nx * rr - ny * u, ey + ny * rr + nx * u, z]
        qf(m.win, P(-1.2, 1.5), P(1.2, 1.5), P(1.2, 7.0), P(-1.2, 7.0), [nx, ny, 0])
        for (let j = 0; j < 4; j++) {
          const a0 = (Math.PI * j) / 4, a1 = (Math.PI * (j + 1)) / 4
          tf(m.win, P(0, 7.0), P(1.2 * Math.cos(a0), 7.0 + 1.2 * Math.sin(a0)), P(1.2 * Math.cos(a1), 7.0 + 1.2 * Math.sin(a1)), [nx, ny, 0])
        }
      }
      // the corner blocks with their doors
      const B = R(Math.min(s * 12.4, s * 16.9), Math.max(s * 12.4, s * 16.9), -87.6, YCF)
      cbox(m.stone, B, 0, ZT - 1.5, { top: m.trim })
      roundArch(m.brown, 's', B.y0, X(s * 14.65) - 0.8, X(s * 14.65) + 0.8, 0, 3.6, 0.05, as)
    }
  }

  // ---- The passage and stair up through the forecourt to the portico.
  cbox(m.stone, R(-10, 10, -63, -35.7), 0, G(X(0), -50) - 0.2, { top: m.roof })
  // the steps run up to the portico's platform (y -39.4), not into it
  for (let k = 0; k < 6; k++) {
    const y0 = -44 + k * (4.6 / 6)
    cbox(m.stone, R(-11.8, 11.8, y0, -39.4), 0, G(X(0), -50) - 0.2 + (k + 1) * ((F - 0.15 - G(X(0), -50) + 0.2) / 6), { top: true })
  }

  // ---- The basilica: portico, front block, towers, nave, transepts, chevet.
  {
    // the projecting Corinthian portico: four free-standing columns and
    // two at the ends, entablature, balustraded attic; the porch wall
    // behind lies in shadow with its three doors
    const YP = -39.0, YFB = -31.3
    cbox(m.stone, R(-13, 13, -35.7, YFB), 0, F, { top: m.roof })
    cbox(m.stone, R(-10.2, 10.2, YP - 0.4, -35.7), 0, F, { top: m.trim })
    const corinthian = (x: number, y: number) => {
      const r = 0.95, n = detail ? 12 : 8
      column(m.trim, x, y, r, F, F + 14.6, n)
      // the capital: a flared bell under a square abacus
      ngonPrism(m.trim, x, y, r * 0.95, n, F + 14.6, F + 15.6, { top: false, r1: r * 1.35 })
      cbox(m.trim, rect(x - r * 1.45, x + r * 1.45, y - r * 1.45, y + r * 1.45), F + 15.6, F + 16, { top: false, bottom: true })
      if (detail) for (let k = 0; k < 4; k++) {
        const a = (k / 4) * 2 * Math.PI + Math.PI / 4
        ngonPrism(m.trim, x + r * 1.15 * Math.cos(a), y + r * 1.15 * Math.sin(a), 0.22, 4, F + 15.0, F + 15.7, { top: true })
      }
    }
    for (const x of [-8.4, -4.2, 0, 4.2, 8.4]) { if (x !== 0) corinthian(X(x), YP + 1.2) }
    for (const x of [-8.4, 8.4]) block(m.trim, 's', YFB, X(x) - 0.9, X(x) + 0.9, F, F + 16, 0.35)
    // the porch wall in shadow: a solid slab 0.3 out, its doors and windows on its face
    block(m.roof, 's', YFB, X(-7.4), X(7.4), F, F + 15.5, 0.3, false, true)
    for (const x of [-4.2, 0, 4.2]) {
      roundArch(m.brown, 's', YFB - 0.3, X(x) - 1.1, X(x) + 1.1, F, F + 5.4, 0.05, as)
      roundArch(m.win, 's', YFB - 0.3, X(x) - 0.9, X(x) + 0.9, F + 7.4, F + 11.8, 0.05, as)
    }
    cbox(m.trim, R(-9.8, 9.8, YP, YFB), F + 16, F + 19, { top: m.roof, bottom: true })
    cbox(m.trim, R(-10.1, 10.1, YP - 0.3, YFB), F + 18.4, F + 19.1, { top: false, bottom: true })
    cbox(m.stone, R(-9.6, 9.6, YP + 0.2, YFB), F + 19.1, F + 21.2, { top: m.roof })
    if (detail) for (let k = 0; k < 12; k++) {
      const x = -8.8 + (k * 17.6) / 11
      ngonPrism(m.trim, X(x), YP + 0.2, 0.25, 6, F + 19.4, F + 20.8, { top: false })
    }

    // the front block with its thermal window and pediment
    const FB = R(-13, 13, YFB, -19.7)
    cbox(m.stone, FB, 0, F + 33, { top: false })
    cbox(m.trim, grow(FB, 0.5, 0.5), F + 32.2, F + 33.2, { top: false, bottom: true })
    tf(m.trim, [X(-13.5), YFB - 0.5, F + 33.2], [X(13.5), YFB - 0.5, F + 33.2], [X(0), YFB - 0.5, F + 37.8], [0, -1, 0])
    tf(m.stone, [X(-13.5), -19.2, F + 33.2], [X(13.5), -19.2, F + 33.2], [X(0), -19.2, F + 37.8], [0, 1, 0])
    qf(m.roof, [X(-13.7), YFB - 0.7, F + 33.2], [X(0), YFB - 0.7, F + 37.9], [X(0), -19.2, F + 37.9], [X(-13.7), -19.2, F + 33.2], [-1, 0, 2.8])
    qf(m.roof, [X(13.7), YFB - 0.7, F + 33.2], [X(0), YFB - 0.7, F + 37.9], [X(0), -19.2, F + 37.9], [X(13.7), -19.2, F + 33.2], [1, 0, 2.8])
    // the great semicircular window under its arch, with three mullions
    {
      const r = 6.0, zc = F + 22.5, n = detail ? 12 : 8
      const P = (a: number, z: number): V3 => [X(a), YFB - 0.06, z]
      for (let k = 0; k < n; k++) {
        const t0 = (Math.PI * k) / n, t1 = (Math.PI * (k + 1)) / n
        tf(m.win, P(0, zc), P(r * Math.cos(t0), zc + r * Math.sin(t0)), P(r * Math.cos(t1), zc + r * Math.sin(t1)), [0, -1, 0])
        // the arch's moulding
        const ro = r + 1.0
        qf(m.trim, [X(r * Math.cos(t0)), YFB - 0.1, zc + r * Math.sin(t0)], [X(ro * Math.cos(t0)), YFB - 0.1, zc + ro * Math.sin(t0)], [X(ro * Math.cos(t1)), YFB - 0.1, zc + ro * Math.sin(t1)], [X(r * Math.cos(t1)), YFB - 0.1, zc + r * Math.sin(t1)], [0, -1, 0])
      }
      for (const a of [-2.2, 0, 2.2]) block(m.trim, 's', YFB, X(a) - 0.2, X(a) + 0.2, zc, zc + Math.sqrt(r * r - a * a) - 0.1, 0.35)
      cbox(m.trim, R(-7.5, 7.5, YFB - 0.8, YFB), zc - 1.2, zc, { top: true, bottom: true })
    }
    // the two towers with their brown copper pyramids
    for (const s of [-1, 1]) {
      const T = R(Math.min(s * 13, s * 21), Math.max(s * 13, s * 21), YFB, -21)
      cbox(m.stone, T, 0, F + 29, { top: false })
      cbox(m.trim, grow(T, 0.45), F + 28.3, F + 29.2, { top: false, bottom: true })
      pyramid(m.brown, grow(T, 0.5), F + 29.2, F + 38.5)
      for (const x of [T.x0 + 0.6, T.x1 - 0.6]) block(m.trim, 's', T.y0, x - 0.6, x + 0.6, F, F + 28.3, 0.35)
      const xo = s < 0 ? T.x0 : T.x1
      for (const y of [T.y0 + 0.6, T.y1 - 0.6]) block(m.trim, s < 0 ? 'w' : 'e', xo, y - 0.6, y + 0.6, F, F + 28.3, 0.35)
      cbox(m.trim, grow(T, 0.3), F + 22.0, F + 22.6, { top: true, bottom: true })
      for (const [side, at] of [['s', T.y0], [s < 0 ? 'w' : 'e', s < 0 ? T.x0 : T.x1]] as [Side, number][]) {
        const c = side === 's' ? (T.x0 + T.x1) / 2 : (T.y0 + T.y1) / 2
        panel(m.win, side, at, c - 0.6, c + 0.6, F + 24.5, F + 26.5, 0.05)
        panel(m.win, side, at, c - 0.6, c + 0.6, F + 17.5, F + 19.5, 0.05)
        panel(m.win, side, at, c - 0.6, c + 0.6, F + 9, F + 11, 0.05)
      }
    }
    // nave and transepts: walls to the cornice, a parapet, flat roofs
    const NAVE = R(-21, 21, -21, 7.5)
    const TRAN = R(-35.5, 35.5, 7.5, 44)
    for (const B of [NAVE, TRAN]) {
      cbox(m.stone, B, 0, F + 24, { top: false })
      cbox(m.trim, grow(B, 0.45), F + 23.3, F + 24.2, { top: false, bottom: true })
      cbox(m.stone, grow(B, 0.1), F + 24.2, F + 26, { top: m.roof })
      // the plinth course at the nave floor: below it is the podium the
      // basilica stands on, seen where the hill falls away to the west
      cbox(m.trim, grow(B, 0.35), F - 0.8, F, { top: false, bottom: true })
    }
    // (it ends at y -20.2, inside the nave, so its back face is not in the front block's back wall)
    cbox(m.trim, R(-21.35, 21.35, YFB - 0.35, -20.2), F - 0.8, F, { top: false, bottom: true })
    // the lower wings at the front corners (in front of the transepts)
    for (const s of [-1, 1]) {
      const W = R(Math.min(s * 21, s * 29), Math.max(s * 21, s * 29), -1, 7.5)
      cbox(m.stone, W, 0, F + 19, { top: m.roof })
      cbox(m.trim, grow(W, 0.4), F + 18.3, F + 19.2, { top: false, bottom: true })
    }
    // tall windows along the sides
    for (const s of [-1, 1]) {
      const side: Side = s < 0 ? 'w' : 'e'
      // each window on a solid stone surround 0.2 out, its sill kept above the
      // map's ground on the uphill side (the building is dug into the hill there)
      const arched = (at: number, y: number, hw: number, zb: number, zt: number, seg: number) => {
        const sill = Math.max(zb, G(at + s * 1.5, y) + 1.0)
        if (zt - sill < 5) return
        archSolid(m.trim, side, at, y - hw - 0.45, y + hw + 0.45, sill - 0.6, zt + 0.5, 0.2, as)
        roundArch(m.win, side, at + s * 0.2, y - hw, y + hw, sill, zt, 0.05, seg)
      }
      for (const y of [-14, -6.5]) arched(X(s * 21), y, 1.4, F + 10, F + 20, 5)
      for (const y of [15, 25.75, 36.5]) arched(X(s * 35.5), y, 2.0, F + 9, F + 21, 6)
      if (G(X(s * 21) + s * 1.5, -18.9) + 0.5 < F + 3) panel(m.win, side, X(s * 21), -19.5, -18.3, F + 3, F + 6, 0.05)
      // pilaster strips between the bays and arched surrounds, in relief
      for (const y of [-17.6, -10.25, -2.9, 4.2]) block(m.trim, side, X(s * 21), y - 0.55, y + 0.55, F, F + 23.3, 0.45)
      for (const y of [9.4, 20.4, 31.1, 42.0]) block(m.trim, side, X(s * 35.5), y - 0.7, y + 0.7, F, F + 23.3, 0.5)
      // the transepts' front faces beside the nave (the inner one is inside the low wing)
      roundArch(m.win, 's', 7.5, X(s * 31.5) - 1.3, X(s * 31.5) + 1.3, Math.max(F + 9, G(X(s * 31.5), 6) + 1.0), F + 20, 0.05, as)
    }
    if (detail) {
      // balustrades round the flat roofs: rail on posts
      const runs: [Side, number, number, number][] = []
      for (const s of [-1, 1]) {
        runs.push([s < 0 ? 'w' : 'e', X(s * 21.1), -21, -1], [s < 0 ? 'w' : 'e', X(s * 35.6), 7.5, 44], ['s', 7.4, X(s < 0 ? -35.5 : 21), X(s < 0 ? -21 : 35.5)], ['n', 44.1, X(s < 0 ? -35.5 : 26), X(s < 0 ? -24 : 35.5)])
      }
      for (const [side, at, a0, a1] of runs) {
        const ns = side === 's' || side === 'n'
        const n = Math.round((a1 - a0) / 1.0)
        for (let k = 0; k <= n; k++) {
          const a = a0 + ((a1 - a0) * k) / n
          ngonPrism(m.trim, ns ? a : at, ns ? at : a, 0.17, 4, F + 26, F + 26.9, { top: false })
        }
        const r = ns ? rect(Math.min(a0, a1), Math.max(a0, a1), at - 0.25, at + 0.25) : rect(at - 0.25, at + 0.25, Math.min(a0, a1), Math.max(a0, a1))
        cbox(m.trim, r, F + 26.9, F + 27.3, { top: true, bottom: true })
      }
    }
    // the chevet, kept just above the hillside behind
    const CH = R(-24, 26, 44, 73.5)
    const top = Math.max(F + 24, ...[[-24, 73.5], [26, 73.5], [0, 73.5], [-24, 44], [26, 44]].map(([x, y]) => G(X(x), y) + 3.5))
    cbox(m.stone, CH, 0, top, { top: m.roof })
    cbox(m.trim, grow(CH, 0.4), top - 0.8, top, { top: false, bottom: true })
  }

  // ---- The dome: drum with balustrade, ribbed green shell, lantern.
  {
    const cx = 0, cy = 28.3, r = 19.5
    const z0 = F + 24, zs = F + 51
    ngonPrism(m.stone, cx, cy, r + 1.0, seg, z0, F + 30, { top: m.roof })
    ngonPrism(m.stone, cx, cy, r, seg, F + 30, zs - 2.2, { top: false })
    ngonPrism(m.trim, cx, cy, r + 0.6, seg, zs - 2.6, zs - 2.0, { top: false, bottom: true })
    ngonPrism(m.trim, cx, cy, r + 0.5, seg, zs - 2.0, zs, { top: m.roof })
    // pilasters round the drum, standing proud (paired columns in detail)
    for (let k = 0; k < 16; k++) {
      const b = (k / 16) * 2 * Math.PI
      if (detail) {
        for (const d of [-0.75, 0.75]) {
          const t = b + d / r
          column(m.trim, cx + (r + 0.75) * Math.cos(t), cy + (r + 0.75) * Math.sin(t), 0.45, F + 30.6, zs - 2.6, 8)
        }
      } else {
        const ca = Math.cos(b), sa = Math.sin(b), w = 0.9, o = r * Math.cos(Math.PI / seg) - 0.1, e = r + 0.8
        const Q = (rad: number, u: number, z: number): V3 => [cx + ca * rad - sa * u, cy + sa * rad + ca * u, z]
        const z0 = F + 30.2, z1 = zs - 2.6
        qf(m.trim, Q(e, -w, z0), Q(e, w, z0), Q(e, w, z1), Q(e, -w, z1), [ca, sa, 0])
        qf(m.trim, Q(o, -w, z0), Q(e, -w, z0), Q(e, -w, z1), Q(o, -w, z1), [sa, -ca, 0])
        qf(m.trim, Q(o, w, z0), Q(e, w, z0), Q(e, w, z1), Q(o, w, z1), [-sa, ca, 0])
      }
    }
    // drum windows: one per face pair, tall round-headed
    const nw = 16
    for (let k = 0; k < nw; k++) {
      const a = ((k + 0.5) / nw) * 2 * Math.PI
      const nx = Math.cos(a), ny = Math.sin(a), w = 1.1
      const rr = r * Math.cos(Math.PI / seg) + 0.05
      const P = (u: number, z: number): V3 => [cx + nx * rr - ny * u, cy + ny * rr + nx * u, z]
      const za = F + 34, zb = F + 45
      qf(m.win, P(-w, za), P(w, za), P(w, zb - w), P(-w, zb - w), [nx, ny, 0])
      for (let j = 0; j < 4; j++) {
        const t0 = (Math.PI * j) / 4, t1 = (Math.PI * (j + 1)) / 4
        tf(m.win, P(0, zb - w), P(w * Math.cos(t0), zb - w + w * Math.sin(t0)), P(w * Math.cos(t1), zb - w + w * Math.sin(t1)), [nx, ny, 0])
      }
      if (detail) {
        const b = ((k + 1) / nw) * 2 * Math.PI
        const Q = (u: number, z: number): V3 => [cx + Math.cos(b) * (rr + 0.25) - Math.sin(b) * u, cy + Math.sin(b) * (rr + 0.25) + Math.cos(b) * u, z]
        qf(m.trim, Q(-0.5, F + 30), Q(0.5, F + 30), Q(0.5, zs - 2.6), Q(-0.5, zs - 2.6), [Math.cos(b), Math.sin(b), 0])
        // balustrade posts
        for (let j = 0; j < 6; j++) {
          const t = a + ((j - 2.5) * Math.PI) / nw / 3.2
          ngonPrism(m.trim, cx + (r + 0.3) * Math.cos(t), cy + (r + 0.3) * Math.sin(t), 0.25, 4, zs, zs + 1.4, { top: true })
        }
      }
    }
    if (!detail) ngonPrism(m.trim, cx, cy, r + 0.3, seg, zs, zs + 1.2, { top: false })
    else ngonPrism(m.trim, cx, cy, r + 0.3, seg, zs + 1.4, zs + 1.7, { top: false, bottom: true })
    // the shell: tall, slightly pointed
    const H = 27
    const prof: [number, number][] = [[19.4, 0], [19.3, 4], [18.6, 9], [16.9, 14], [13.8, 19], [9.6, 23.4], [5.4, 26.1], [3.4, 27]].map(([q, z]) => [q, zs + z] as [number, number])
    lathe(m.dome, cx, cy, prof, seg, Math.PI / seg)
    // the eight ribs, pale and bold so they read at a distance (the photos show
    // them as light lines on the green)
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * 2 * Math.PI + Math.PI / 16, ca = Math.cos(a), sa = Math.sin(a)
      for (let i = 0; i < prof.length - 1; i++) {
        const [r0, z0p] = prof[i], [r1, z1p] = prof[i + 1]
        // stand each rib 0.3 off the shell along its normal (near the crown the
        // shell is nearly flat, and a sideways offset left the rib lying on it)
        const w = detail ? 0.45 : 0.6, dr = r1 - r0, dz = z1p - z0p, L = Math.hypot(dr, dz) || 1, er = (dz / L) * 0.3, ez = (-dr / L) * 0.3
        const A: V3 = [cx + (r0 + er) * ca, cy + (r0 + er) * sa, z0p + ez], B: V3 = [cx + (r1 + er) * ca, cy + (r1 + er) * sa, z1p + ez]
        const o: V3 = [cx + (r0 - 0.3) * ca, cy + (r0 - 0.3) * sa, z0p], ob: V3 = [cx + (r1 - 0.3) * ca, cy + (r1 - 0.3) * sa, z1p]
        qf(m.trim, [A[0] - sa * w, A[1] + ca * w, A[2]], [A[0] + sa * w, A[1] - ca * w, A[2]], [B[0] + sa * w, B[1] - ca * w, B[2]], [B[0] - sa * w, B[1] + ca * w, B[2]], [ca, sa, 0.5])
        qf(m.trim, [A[0] - sa * w, A[1] + ca * w, A[2]], [o[0] - sa * w, o[1] + ca * w, o[2]], [ob[0] - sa * w, ob[1] + ca * w, ob[2]], [B[0] - sa * w, B[1] + ca * w, B[2]], [-sa, ca, 0])
        qf(m.trim, [A[0] + sa * w, A[1] - ca * w, A[2]], [o[0] + sa * w, o[1] - ca * w, o[2]], [ob[0] + sa * w, ob[1] - ca * w, ob[2]], [B[0] + sa * w, B[1] - ca * w, B[2]], [sa, -ca, 0])
      }
    }
    // the lantern, its brown copper cap and the cross
    const zc = zs + H, lr = 3.3
    ngonPrism(m.dome, cx, cy, lr + 0.4, 8, zc - 0.4, zc + 0.6, { top: false })
    ngonPrism(m.stone, cx, cy, lr, 8, zc + 0.6, F + 85, { top: false })
    // the lantern's open colonnade
    for (let k = 0; k < (detail ? 16 : 8); k++) {
      const a = ((k + (detail ? 0 : 0.5)) / (detail ? 16 : 8)) * 2 * Math.PI // low: at the corners, clear of the windows
      ngonPrism(m.trim, cx + (lr + 0.35) * Math.cos(a), cy + (lr + 0.35) * Math.sin(a), detail ? 0.28 : 0.35, detail ? 8 : 4, zc + 0.6, F + 85, { top: false })
    }
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * 2 * Math.PI // on the octagon's flat faces
      const nx = Math.cos(a), ny = Math.sin(a), rr = lr * Math.cos(Math.PI / 8) + 0.04
      const P = (u: number, z: number): V3 => [cx + nx * rr - ny * u, cy + ny * rr + nx * u, z]
      qf(m.win, P(-0.55, zc + 1.6), P(0.55, zc + 1.6), P(0.55, F + 84), P(-0.55, F + 84), [nx, ny, 0])
    }
    ngonPrism(m.trim, cx, cy, lr + 0.35, 8, F + 85, F + 85.6, { top: false, bottom: true })
    spire(m.brown, ngon(cx, cy, lr + 0.35, 8, F + 85.6), [cx, cy, F + 90.5])
    ngonPrism(m.brown, cx, cy, 0.35, 6, F + 90, F + 92, { top: true })
    cbox(m.trim, rect(cx - 0.3, cx + 0.3, cy - 0.3, cy + 0.3), F + 92, F + 97, { top: true })
    cbox(m.trim, rect(cx - 1.6, cx + 1.6, cy - 0.3, cy + 0.3), F + 94.6, F + 95.4, { top: true, bottom: true })
  }
  return m
}

const LIT = (p: V3, n: V3) => (n[2] > 0.6 ? 0.12 : p[1] < -19 || p[2] > F + 24 ? 1 : 0.4)
const materials = (m: M): Array<{ part: Part; material: MaterialSpec }> => [
  { part: m.stone, material: { ...finish('oratory-granite', 0xc9bca3), floodlight: LIT } },
  { part: m.trim, material: { ...finish('oratory-trim', 0xdcd0b9), floodlight: LIT } },
  { part: m.dome, material: { ...finish('oratory-dome-copper', 0x7fa98f), floodlight: flood(0.9) } },
  { part: m.brown, material: finish('oratory-brown-copper', 0x8c5f4d) },
  { part: m.roof, material: finish('oratory-roof-shadow', 0x7c7d79) },
  { part: m.win, material: PALETTE.window },
]

if (import.meta.main) {
  const extras = { height: F + 97, anchor: [45.492025, -73.616811], bearing: 124.6 }
  await writeLod(`${ID}.glb`, "Saint Joseph's Oratory", materials(build(false)), extras)
  await writeLod(`${ID}.detail.glb`, "Saint Joseph's Oratory", materials(build(true)), extras, true)
}
