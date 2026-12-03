/**
 * Notre-Dame de Québec Basilica-Cathedral (rebuilt after 1759 to plans of
 * 1743; belfry by Jean Baillairgé; west front 1843 by Thomas Baillairgé;
 * restored after the 1922 fire by Maxime Roisin and Raoul Chênevert) —
 * original procedural geometry, CC0-1.0. bun generators/quebec-notre-dame.ts
 *
 * Map frame: bearing 91.2, the nave's axis: +y runs east, the west front on
 * the Place de l'Hôtel-de-Ville is the model's -y face, +x is south.
 * Anchor -71.206023, 46.81378: centroid of OSM way/103862161.
 *
 * Identity: the asymmetrical front: a squat, flat-topped square north tower
 * and the south tower whose square base carries the belfry, a bell dome and
 * a two-stage open lantern with its cross; between them the classical
 * frontispiece with pilasters, the great round-headed window, a pediment and
 * a stepped attic with a cross; the tall nave with clerestory and round
 * apse, lower aisles, the presbytery annexes east.
 *
 * Plan: way/103862161 and its parts in the turned frame: north tower
 * way/396802387 (8.4 m square), the belfry way/396940757 / way/396940758,
 * nave way/396802386 (12.4 m, round east end), the annexes way/396802487 and
 * way/396940760; the front drawn symmetric about x = -2.3.
 *
 * Heights over the lowest ground, scaled from John R. Porter's square-on
 * photo of the front with the 8.6 m tower as the ruler (perspective
 * corrected against Wilfredor's and Judicieux's views): front cornice 19.3,
 * pediment 22.8, attic 27.2 and its cross 30.7; north tower 30 with a low
 * copper cap to 32.4 and finial; aisles eave 10.5, nave eave 17, ridge 24
 * (estimated). South tower (made tall and slender in review, against the
 * aerial from the Price Building, where the stone belfry clears the nave
 * ridge and the copper tiers stack well above it): square base 20.5 with a
 * copper skirt, stone belfry stage 5.8 m square to 36.5, bell dome to 40.7,
 * drum, open lantern 42.3–46.7 under its cap, small lantern 49.9–51.7, cross
 * 52.8–57.8. No published heights found.
 * Estimated: window counts, annex heights (OSM 4 levels).
 *
 * Copper: the long roofs green (the high aerial); the belfry tiers a darker
 * weathered copper, as the recent street photos (Judicieux 2016, Wilfredor)
 * show its newer dark bronze copper.
 *
 * Ground: Mapterhorn rises about 4 m from the front to the east end;
 * elevation 0. tools/terrain.ts check: ok, ok.
 *
 * Night: the front and towers floodlit, windows and doors glow.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Basilique-cathédrale de Notre-Dame-de-Québec, Québec - façade, vue
 *    d'ensemble, John R. Porter, CC BY-SA 4.0 (west, square on)
 *  - Basilique-cathédrale Notre-Dame de Québec, sept. 2016.jpg, Judicieux,
 *    CC BY-SA 4.0 (north-west) https://commons.wikimedia.org/wiki/File:Basilique-cath%C3%A9drale_Notre-Dame_de_Qu%C3%A9bec,_sept._2016.jpg
 *  - Notre-Dame de Quebec Basilica-Cathedral at sunset.jpg, Wilfredor, CC0
 *    (south side, belfry) https://commons.wikimedia.org/wiki/File:Notre-Dame_de_Quebec_Basilica-Cathedral_at_sunset.jpg
 *  - Basilique-cathédrale ... vue d'ensemble depuis le haut de l'édifice
 *    Price, Groupe de recherche en art du Québec, CC BY-SA 4.0 (from the SW,
 *    high)
 *  - Vieux-Québec - Vue aérienne 2024 (2).jpg, Gabriel Picard, CC BY-SA 4.0
 * Facts: Wikipedia. OSM © OpenStreetMap contributors. No look-only sources.
 *
 * Doubts: the plan of the towers is drawn symmetric although OSM puts the
 * belfry 1.5 m further south; the east annexes are plain blocks; nave height
 * estimated from the aerial; the side chapels are left out.
 *
 * Flicker pass: the frontispiece and the two towers have no stone top caps
 * under their cornices' tops (they lay in the same plane); the front's
 * cornice block stops 0.2 m inside the towers' cornices and runs 0.2 m into
 * the nave, so its ends no longer lie on the walls they meet.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cbox, gable, grow, hip, rect, tf, type Rect } from './dc-white-house'
import { ngon, ngonPrism, spire } from './dc-national-cathedral'
import { band, edgeFace, farch, fblock, fp, fpanel, gridGround, rectFace, rectRing, walls, writeModel, type Face, type XY } from './quebec-chateau-frontenac'

const ID = 'quebec-notre-dame'

/** Mapterhorn, tools/terrain.ts grid at the anchor, half 50, step 10, bearing 91.2 (rows z = -50..50, south +). */
const TERRAIN = [
  [0.0, 0.7, 0.6, 1.9, 2.3, 3.0, 3.2, 3.8, 4.3, 5.0, 5.6],
  [1.1, 1.9, 2.2, 2.3, 2.7, 3.3, 3.9, 4.8, 4.8, 5.4, 5.9],
  [1.7, 2.1, 2.5, 2.7, 3.2, 4.1, 4.2, 5.2, 5.1, 5.9, 6.3],
  [1.3, 2.0, 2.5, 2.7, 3.8, 4.7, 5.2, 5.4, 5.5, 6.0, 6.7],
  [0.9, 1.5, 2.4, 3.1, 4.2, 4.9, 5.7, 5.7, 5.6, 6.3, 6.8],
  [1.0, 1.2, 2.4, 3.5, 4.4, 5.0, 5.6, 5.6, 5.8, 6.3, 6.8],
  [1.1, 1.9, 2.8, 3.4, 3.9, 4.6, 5.3, 5.5, 5.8, 6.3, 6.8],
  [1.6, 2.1, 3.0, 3.8, 4.2, 5.0, 5.7, 5.5, 5.9, 6.5, 6.9],
  [1.9, 2.4, 2.7, 3.5, 4.2, 4.8, 5.4, 5.4, 6.0, 6.6, 7.0],
  [1.5, 2.6, 2.8, 3.3, 4.6, 4.9, 5.1, 5.3, 6.0, 6.5, 6.9],
  [0.6, 1.6, 2.6, 3.2, 3.8, 4.4, 4.9, 5.3, 6.1, 6.4, 6.8],
]
const G = gridGround(TERRAIN, 50, 10, 2.6)

type M = { stone: Part; trim: Part; roof: Part; win: Part; lit: Part; annex: Part } // annex: the belfry's dark copper

// Plan (OSM way/103862161 and its parts, turned to bearing 91.2: +y runs
// east along the nave, -y is the west front on the Place de l'Hôtel-de-Ville,
// +x is south). Drawn symmetric about the facade's axis x = XC.
const XC = -2.3
const YF = -41.1, YT = -30.0 // the front and the back of the two towers
const NAVE = rect(XC - 6.2, XC + 6.2, YT, 14.5)
const AISLE_N = rect(-17.2, XC - 6.2, YT, 16), AISLE_S = rect(XC + 6.2, 15.7, YT, 16)
const TN = rect(-16.0, -7.4, YF, YT), TS = rect(2.8, 11.4, YF, YT)
const FRONT = rect(-7.4, 2.8, YF, YT)
// Heights over the lowest ground, scaled from the square-on west photo
// (John R. Porter) with the 8.6 m tower as the ruler; see the header.
const AISLE_EAVE = 10.5, NAVE_EAVE = 17.0, NAVE_RIDGE = 24.0
const ENT = 19.3, PED = 22.8, TOWER_N = 30.0, TOWER_S = 20.5

function build(): M {
  const m: M = { stone: new Part(), trim: new Part(), roof: new Part(), win: new Part(), lit: new Part(), annex: new Part() }
  const gF = G(XC, YF - 3)

  // ---- The aisles, the nave with its clerestory, the round apse.
  for (const r of [AISLE_N, AISLE_S]) {
    walls(m.stone, rectRing(r), 0, AISLE_EAVE)
    band(m.trim, rectRing(r), 0.3, AISLE_EAVE - 0.7, AISLE_EAVE, true)
    const out = r === AISLE_N ? 'w' : 'e'
    const f = rectFace(r, out)
    for (let k = 0; k < 7; k++) {
      const c = 3.0 + (k + 0.5) * (f.len - 6) / 7
      farch(m.win, f, c - 1.0, c + 1.0, G(r.x0, -8) + 2.5, AISLE_EAVE - 1.6, 0.06, 6)
    }
  }
  // lean-to roofs of the aisles up to the clerestory
  const lean = (r: Rect, inner: 'n' | 's') => {
    const xo = inner === 'n' ? r.x0 : r.x1, xi = inner === 'n' ? r.x1 : r.x0
    const a: V3 = [xo, r.y0, AISLE_EAVE], b: V3 = [xo, r.y1, AISLE_EAVE], c: V3 = [xi, r.y1, AISLE_EAVE + 3.2], d: V3 = [xi, r.y0, AISLE_EAVE + 3.2]
    const n: V3 = [inner === 'n' ? -1 : 1, 0, 2.5]
    tf(m.roof, a, b, c, n); tf(m.roof, a, c, d, n)
    tf(m.stone, [xo, r.y1, AISLE_EAVE], [xi, r.y1, AISLE_EAVE], [xi, r.y1, AISLE_EAVE + 3.2], [0, 1, 0])
  }
  lean(AISLE_N, 'n'); lean(AISLE_S, 's')
  walls(m.stone, rectRing(NAVE), 0, NAVE_EAVE)
  band(m.trim, rectRing(NAVE), 0.35, NAVE_EAVE - 0.8, NAVE_EAVE, true)
  gable(m.roof, m.stone, grow(NAVE, 0.35, 0), NAVE_EAVE, NAVE_RIDGE, true, [false, false])
  for (const side of ['w', 'e'] as const) {
    const f = rectFace(NAVE, side)
    for (let k = 0; k < 7; k++) {
      const c = 1.5 + (k + 0.5) * (f.len - 3) / 7
      farch(m.win, f, c - 0.9, c + 0.9, AISLE_EAVE + 3.6, NAVE_EAVE - 1.2, 0.06, 6)
    }
  }
  // the apse: a half-round east end under a half cone
  {
    const cy = 14.5, r = 6.2, n = 8
    const pts: XY[] = []
    for (let k = 0; k <= n; k++) { const t = Math.PI * (k / n); pts.push([XC + r * Math.cos(t), cy + r * Math.sin(t)]) }
    for (let k = 0; k < n; k++) {
      const a = pts[k], b = pts[k + 1]
      const f = edgeFace(a, b)
      fpanel(m.stone, f, 0, f.len, 0, NAVE_EAVE, 0)
      fpanel(m.trim, f, 0, f.len, NAVE_EAVE - 0.8, NAVE_EAVE, 0.3)
      if (k > 0 && k < n - 1) farch(m.win, f, f.len / 2 - 0.8, f.len / 2 + 0.8, AISLE_EAVE + 3.6, NAVE_EAVE - 1.2, 0.06, 5)
      const ap: V3 = [a[0] + (a[0] - XC) * 0.06, a[1] + (a[1] - cy) * 0.06, NAVE_EAVE], bp: V3 = [b[0] + (b[0] - XC) * 0.06, b[1] + (b[1] - cy) * 0.06, NAVE_EAVE]
      tf(m.roof, bp, ap, [XC, cy, NAVE_RIDGE], [(a[0] + b[0]) / 2 - XC, (a[1] + b[1]) / 2 - cy, 3])
    }
  }

  // ---- The west front: the frontispiece with its pediment and attic.
  {
    cbox(m.stone, FRONT, 0, ENT, { top: false })
    // (its ends stop 0.2 m short, inside the towers' cornices, and its back
    // runs 0.2 m on into the nave, off the walls)
    cbox(m.trim, rect(FRONT.x0 + 0.2, FRONT.x1 - 0.2, YF - 0.5, YT + 0.2), ENT - 1.0, ENT, { top: true, bottom: true })
    const f = rectFace(FRONT, 's')
    // pilasters, the main door and the great round-headed window
    for (const s of [0, f.len - 1.0]) fblock(m.trim, f, s, s + 1.0, 0, ENT - 1.0, 0.4, false)
    // the baroque portal: a projecting stone frame with paired pilasters, an
    // entablature and a segmental hood over the round-headed door
    fblock(m.trim, f, f.len / 2 - 3.0, f.len / 2 + 3.0, 0, gF + 6.4, 0.6, true)
    for (const s of [f.len / 2 - 3.0, f.len / 2 + 2.3]) fblock(m.trim, f, s, s + 0.7, 0, gF + 6.4, 1.0, true)
    fblock(m.trim, f, f.len / 2 - 3.3, f.len / 2 + 3.3, gF + 6.4, gF + 7.2, 1.1, true, true)
    {
      const pts: XY[] = []
      for (let k = 0; k <= 6; k++) { const t = Math.PI * (0.15 + 0.7 * k / 6); pts.push([f.len / 2 + 3.6 * Math.cos(t) / Math.cos(Math.PI * 0.15) * 0.92, gF + 7.2 + 1.4 * (Math.sin(t) - Math.sin(Math.PI * 0.15)) / (1 - Math.sin(Math.PI * 0.15))]) }
      const fan: XY[] = [[f.len / 2 + 3.05, gF + 7.2], ...pts, [f.len / 2 - 3.05, gF + 7.2]]
      for (let i = 1; i < fan.length - 1; i++) tf(m.trim, fp(f, ...fan[0], 1.1), fp(f, ...fan[i], 1.1), fp(f, ...fan[i + 1], 1.1), [f.n[0], f.n[1], 0])
    }
    farch(m.lit, f, f.len / 2 - 1.4, f.len / 2 + 1.4, gF, gF + 5.0, 0.66, 6)
    farch(m.win, f, f.len / 2 - 1.5, f.len / 2 + 1.5, gF + 7.2, ENT - 2.4, 0.08, 8)
    fpanel(m.trim, f, 0, f.len, gF + 5.6, gF + 6.2, 0.2)
    // pediment
    tf(m.trim, [FRONT.x0 - 0.3, YF - 0.5, ENT], [FRONT.x1 + 0.3, YF - 0.5, ENT], [XC, YF - 0.5, PED], [0, -1, 0])
    const slope = (s: number): V3[] => [[FRONT.x0 - 0.3, YF - 0.5, ENT], [XC, YF - 0.5, PED], [XC, YF + 2, PED], [FRONT.x0 - 0.3, YF + 2, ENT]].map(([x, y, z]) => [s < 0 ? x : 2 * XC - x, y, z] as V3)
    for (const s of [-1, 1]) { const q = slope(s); tf(m.trim, q[0], q[1], q[2], [s * 1, 0, 3]); tf(m.trim, q[0], q[2], q[3], [s * 1, 0, 3]) }
    // the stepped attic gable over the nave end, with its cross
    cbox(m.stone, rect(XC - 4.6, XC + 4.6, YF + 2, YT + 1), ENT, PED + 1.2, { top: true })
    cbox(m.stone, rect(XC - 2.2, XC + 2.2, YF + 2.5, YT + 0.5), PED + 1.2, PED + 4.4, { top: true })
    cbox(m.trim, rect(XC - 2.5, XC + 2.5, YF + 2.2, YT + 0.8), PED + 4.4, PED + 4.9, { top: true, bottom: true })
    cbox(m.trim, rect(XC - 0.12, XC + 0.12, YF + 4.4, YF + 4.7), PED + 4.9, PED + 8.0, { top: true })
    cbox(m.trim, rect(XC - 0.9, XC + 0.9, YF + 4.4, YF + 4.7), PED + 6.9, PED + 7.15, { top: true, bottom: true })
  }

  // ---- The towers: the north one squat and flat-topped, the south one
  // with the belfry, its bell dome and the two-stage open lantern.
  for (const T of [TN, TS]) {
    const top = T === TN ? TOWER_N : TOWER_S
    cbox(m.stone, T, 0, top, { top: false })
    cbox(m.trim, grow(T, 0.35), ENT - 1.0, ENT, { top: true, bottom: true })
    cbox(m.trim, grow(T, 0.4), top - 1.0, top, { top: true, bottom: true })
    for (const side of ['s', 'w', 'e'] as const) {
      const f = rectFace(T, side)
      if ((side === 'w' && T === TS) || (side === 'e' && T === TN)) continue
      fblock(m.trim, f, 0, 0.8, 0, top - 1, 0.25, false)
      fblock(m.trim, f, f.len - 0.8, f.len, 0, top - 1, 0.25, false)
      farch(m.win, f, f.len / 2 - 1.2, f.len / 2 + 1.2, gF + 5.2, gF + 11.0, 0.06, 6)
      if (side === 's') farch(m.lit, f, f.len / 2 - 1.1, f.len / 2 + 1.1, gF, gF + 3.6, 0.08, 6)
      if (T === TN) {
        farch(m.win, f, f.len / 2 - 0.8, f.len / 2 + 0.8, 24.0, 28.4, 0.06, 6)
        // the oculus
        const o = ngon(0, 0, 0.7, 8, 0)
        for (let k = 0; k < 8; k++) tf(m.win, fp(f, f.len / 2, 21.4, 0.06), fp(f, f.len / 2 + o[k][0], 21.4 + o[k][1], 0.06), fp(f, f.len / 2 + o[(k + 1) % 8][0], 21.4 + o[(k + 1) % 8][1], 0.06), [f.n[0], f.n[1], 0])
      }
    }
  }
  // the north tower stops short: a low copper cap and a small finial
  hip(m.roof, grow(TN, 0.1), TOWER_N, TOWER_N + 2.4, 3.2, m.roof)
  ngonPrism(m.trim, (TN.x0 + TN.x1) / 2, (TN.y0 + TN.y1) / 2, 0.3, 6, TOWER_N + 2.4, TOWER_N + 4.4, { top: true })
  {
    // south belfry, tall and slender: a copper skirt round the square base,
    // a stone belfry stage that clears the nave ridge, then the bell dome,
    // a tall open lantern, a small lantern and the cross, each tier clear of
    // the next. Belfry copper in the darker weathered tone of the recent
    // photos (the long roofs green).
    const cx = (TS.x0 + TS.x1) / 2, cy = (TS.y0 + TS.y1) / 2
    hip(m.roof, grow(TS, 0.4), TOWER_S, TOWER_S + 2.6, 2.4, false)
    const B = rect(cx - 2.9, cx + 2.9, cy - 2.9, cy + 2.9)
    const BT = 36.5
    cbox(m.stone, B, TOWER_S, BT, { top: false, c: 0.7 })
    cbox(m.trim, grow(B, 0.35), BT - 0.5, BT + 0.5, { top: true, bottom: true, c: 0.9 })
    cbox(m.trim, grow(B, 0.2), 28.0, 28.6, { top: false, bottom: true, c: 0.8 })
    for (const side of ['s', 'e', 'n', 'w'] as const) {
      const f = rectFace(B, side)
      for (const s of [f.len / 2 - 1.15, f.len / 2 + 1.15]) farch(m.win, f, s - 0.5, s + 0.5, 29.2, BT - 1.2, 0.06, 5)
      farch(m.win, f, f.len / 2 - 0.6, f.len / 2 + 0.6, 24.0, 27.2, 0.06, 5)
    }
    const prof: Array<[number, number]> = [[3.6, BT + 0.5], [3.4, BT + 1.3], [3.0, BT + 2.5], [2.3, BT + 3.6], [1.7, BT + 4.2]]
    m.annex.loft(prof.map(([r, z]) => ngon(cx, cy, r, 8, z)))
    const stage = (r: number, z0: number, z1: number, cap: number, post: number) => {
      for (let k = 0; k < 8; k++) {
        const t = (2 * Math.PI * (k + 0.5)) / 8
        ngonPrism(m.annex, cx + r * Math.cos(t), cy + r * Math.sin(t), post, 4, z0, z1, { top: false })
      }
      ngonPrism(m.annex, cx, cy, r * 0.55, 8, z0, z1, { top: false })
      ngonPrism(m.annex, cx, cy, r + 0.2, 8, z0 - 0.6, z0, { top: true })
      ngonPrism(m.annex, cx, cy, r + 0.25, 8, z1, z1 + 0.5, { bottom: true, top: false })
      m.annex.loft([ngon(cx, cy, r + 0.25, 8, z1 + 0.5), ngon(cx, cy, r * 0.7, 8, z1 + cap * 0.6), ngon(cx, cy, r * 0.3, 8, z1 + cap)])
    }
    const z1 = BT + 4.2
    ngonPrism(m.annex, cx, cy, 1.7, 8, z1, z1 + 1.0, { top: false })
    stage(1.6, z1 + 1.6, z1 + 6.0, 1.8, 0.28)
    const z2 = z1 + 7.8
    ngonPrism(m.annex, cx, cy, 0.7, 8, z2, z2 + 0.8, { top: false })
    stage(0.85, z2 + 1.4, z2 + 3.2, 1.1, 0.16)
    const z3 = z2 + 4.3
    ngonPrism(m.annex, cx, cy, 0.13, 4, z3, z3 + 5.0, { top: true })
    cbox(m.annex, rect(cx - 0.9, cx + 0.9, cy - 0.07, cy + 0.07), z3 + 3.2, z3 + 3.5, { top: true, bottom: true })
  }

  // ---- The annexes east and north-east (presbytery, sacristy: OSM parts).
  const annex = (r: Rect, eave: number, top: number) => {
    walls(m.stone, rectRing(r), 0, eave)
    hip(m.roof, grow(r, 0.3), eave, top, Math.min(r.x1 - r.x0, r.y1 - r.y0) / 2 - 1, m.roof)
    for (const side of ['s', 'e', 'n', 'w'] as const) {
      const f = rectFace(r, side)
      const nb = Math.floor((f.len - 2) / 3.6)
      for (let b = 0; b < nb; b++) { const c = 1 + (f.len - 2) * (b + 0.5) / nb; fpanel(m.win, f, c - 0.7, c + 0.7, G(r.x0, r.y0) + 1.8, eave - 1.2, 0.05) }
    }
  }
  annex(rect(6.9, 20.3, 24.8, 49.6), 13.5, 18.5)
  annex(rect(-18.3, -5.2, 16, 30.6), 11, 15)
  annex(rect(4.0, 21.5, 16, 24.8), 11, 14)
  annex(rect(-25.4, -17.2, -14.5, -8.2), 8, 11)
  return m
}

const light = (p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : p[1] < -28 ? 1 : 0.6)

if (import.meta.main) {
  const m = build()
  await writeModel(`${ID}.glb`, 'Notre-Dame de Québec Basilica-Cathedral', [
    { part: m.stone, material: { ...finish('notre-dame-stone', 0xbfbab0), floodlight: light } },
    { part: m.trim, material: { ...finish('notre-dame-trim', 0xd6d1c6), floodlight: light } },
    { part: m.roof, material: finish('notre-dame-copper', 0x74a08a) },
    { part: m.annex, material: finish('notre-dame-belfry', 0x5f6a5f) },
    { part: m.win, material: PALETTE.window },
    { part: m.lit, material: PALETTE.entrance },
  ], { height: 57.8, anchor: [46.81378, -71.206023], bearing: 91.2 }, 6500, 250 * 1024)
}
