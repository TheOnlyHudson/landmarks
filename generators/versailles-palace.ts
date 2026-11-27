/**
 * Palace of Versailles (the main château), Versailles: procedural, CC0-1.0,
 * no textures.
 *   bun generators/versailles-palace.ts
 * writes models/versailles-palace.glb (low) and
 * models/versailles-palace.detail.glb (detail, drawn from z16).
 *
 * Also exports the small kit (`K`) used by chambord-chateau.ts and
 * mont-saint-michel-abbey.ts; its own build runs only under import.meta.main.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 22 (the
 * palace's wings run along the model's y axis, the garden front faces the
 * model's west, the town and the Cour royale its east). Origin: the centroid
 * of the OSM outline relation/1149002 at 2.121381, 48.804473.
 *
 * One model carries the whole palace: the garden front of the central block
 * (Le Vau's envelope with the Hall of Mirrors) and the north and south wings
 * with their rusticated ground floor, arched first-floor windows and columned
 * avant-corps, flat attic with balustrade, trophies and vases; the low zinc
 * roofs behind the balustrade; the old brick-and-stone château round the
 * Cour de marbre with its slate mansards, gilded crests, gilt-framed oval
 * dormers, the clock pavilion and its gilded balcony on red marble columns;
 * the service wings on the Cour royale with their tall slate roofs and
 * chimneys; the Gabriel wing (with its pediment) and the Pavillon Dufour;
 * the Royal Chapel with its two tiers of arched windows, buttresses with
 * statues, and its tall slate roof with the gilded ridge, rounded over the
 * apse; and the Opéra royal's tall roof at the north end.
 *
 * The palace is two models in one frame: build(…, 'main') here (central
 * block, courts, old château, Gabriel wing, Pavillon Dufour, chapel) and
 * build(…, 'wings') for versailles-palace-wings.ts (the north wing with the
 * Opéra, the south wing). One low model can't carry about 600 m of facade
 * with a panel per window: it came to 6,100 triangles but 338 KB, over the
 * 250 KB cap. The columns, dormers and open balustrades are detail-only.
 * Gardens, fountains, the Grille royale, the Ailes des Ministres, the Grand
 * Commun and the Orangerie are out of scope.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11 with the API map call: outline
 *   relation/1149002 (building=palace, roof:shape many, no heights), with
 *   the parts relation/9087586 (Pavillon Dufour), relation/9087588 (Aile
 *   Gabriel) and the chapel relation/9087585 (Chapelle Royale). Every range
 *   below is a rectangle traced from these, within about a metre.
 * - Terrain: Mapterhorn z15. The garden terrace and the courts stand at
 *   about 141.4 m; the lowest ground under the main model is 135.8 m (the
 *   town side of the Vieille Aile) and under the wings 132.5 m (their north
 *   and south ends on the town side). So the facades start at T = 5.6 in
 *   the main model and T = 8.9 in the wings, and the walls run down to
 *   y = 0 into the slope.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   p1 APK, "Palace of Versailles - garden façade.jpg", CC BY-SA 4.0 (the
 *     whole garden front, nearly frontal: storey heights scaled from the
 *     100 m central block at 6.8 px/m);
 *     https://commons.wikimedia.org/wiki/File:Palace_of_Versailles_-_garden_fa%C3%A7ade.jpg
 *   p2 sybarite48, "Garden facade of the Palace of Versailles 1.jpg", CC BY
 *     2.0 (attic, balustrade, trophies and the clock pavilion's roof behind);
 *     https://commons.wikimedia.org/wiki/File:Garden_facade_of_the_Palace_of_Versailles_1.jpg
 *   p3 Cristian Bortes, "Garden facade of the Palace of Versailles, April
 *     2011.jpg", CC BY 2.0;
 *     https://commons.wikimedia.org/wiki/File:Garden_facade_of_the_Palace_of_Versailles,_April_2011.jpg
 *   p4 Jean-Christophe Benoist, "Versailles-Chateau-Jardins.jpg", CC BY 3.0
 *     (central block from the south-west, the chapel roof behind);
 *     https://commons.wikimedia.org/wiki/File:Versailles-Chateau-Jardins.jpg
 *   p5 APK, "Cour de Marbre panoramic.jpg", CC BY-SA 4.0;
 *     https://commons.wikimedia.org/wiki/File:Cour_de_Marbre_panoramic.jpg
 *   p6 Mariejo71, "Cour de marbre de Versailles.jpg", CC BY-SA 3.0;
 *     https://commons.wikimedia.org/wiki/File:Cour_de_marbre_de_Versailles.jpg
 *   p7 Julian Lupyan, "Main Façade, Palace of Versailles, Cour Royale.jpg",
 *     public domain (clock pavilion, balcony, oval dormers, crest);
 *     https://commons.wikimedia.org/wiki/File:Main_Fa%C3%A7ade,_Palace_of_Versailles,_Cour_Royale.jpg
 *   p8 Julian Lupyan, "Palace of Versailles, North Detail.jpg", public domain;
 *     https://commons.wikimedia.org/wiki/File:Palace_of_Versailles,_North_Detail.jpg
 *   p10 Bertrand Magnier, "Château de Versailles, aile nord 0147.JPG", CC
 *     BY-SA 3.0 (north wing garden front, the chapel roof and west gable);
 *     https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Versailles,_aile_nord_0147.JPG
 *   a1-a4 ToucanWings, "Vue aérienne du domaine de Versailles par
 *     ToucanWings - Creative Commons By Sa 3.0 - 073 cropped / 083 / 105 /
 *     151.jpg", CC BY-SA 3.0 (plan, roofs, courts, chapel, Opéra roof).
 *     https://commons.wikimedia.org/wiki/File:Vue_a%C3%A9rienne_du_domaine_de_Versailles_par_ToucanWings_-_Creative_Commons_By_Sa_3.0_-_083.jpg
 *
 * Numbers (heights above the terrace level T)
 * - Estimated from p1 at 6.8 px/m: string course 6.0, first-floor
 *   entablature 14.1, attic cornice 18.8, balustrade 19.8, trophies to 22.
 *   Bays: 25 on the central block's garden front (4.0 m), about 4.3 m on
 *   the wings; avant-corps where OSM's outline steps out.
 * - Estimated from p7/p8: old château cornice 12.8, mansard to 20.5,
 *   crest 21.3; clock pavilion to 17.5, clock group to 22.
 * - Estimated from p4/p10/a2: chapel walls 27, ridge 41 (no published
 *   figure used); Opéra roof to 30; service roofs to 21.5.
 * - Colours sampled from p1, p7, p8, a1 and pulled to palette lightness.
 * Doubts: the wings' town-side ranges and the inner courts are simplified
 *   (no photo of most of them); dormer and chimney counts are evened out.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { triangulate, lathe } from './chi-aon-center'

export type XY = [number, number]

// ====================================================================== kit

/** Emit quad a,b,c,d (convex, in order) facing away from `c0`. */
function qOut(p: Part, a: V3, b: V3, c: V3, d: V3, c0: V3) {
  const n = cr(sub3(b, a), sub3(d, a)), m: V3 = [(a[0] + c[0]) / 2 - c0[0], (a[1] + c[1]) / 2 - c0[1], (a[2] + c[2]) / 2 - c0[2]]
  if (n[0] * m[0] + n[1] * m[1] + n[2] * m[2] >= 0) p.quad(a, b, c, d)
  else p.quad(a, d, c, b)
}
function tOut(p: Part, a: V3, b: V3, c: V3, c0: V3) {
  const n = cr(sub3(b, a), sub3(c, a)), m: V3 = [(a[0] + b[0] + c[0]) / 3 - c0[0], (a[1] + b[1] + c[1]) / 3 - c0[1], (a[2] + b[2] + c[2]) / 3 - c0[2]]
  if (n[0] * m[0] + n[1] * m[1] + n[2] * m[2] >= 0) p.tri(a, b, c)
  else p.tri(a, c, b)
}
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cr = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]

/** Axis box; `faces` picks which: b(ottom) t(op) s n e w. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, faces = 'tsnew') {
  const c: V3 = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2]
  const P = (x: number, y: number, z: number): V3 => [x, y, z]
  if (faces.includes('t')) qOut(p, P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1), c)
  if (faces.includes('b')) qOut(p, P(x0, y0, z0), P(x1, y0, z0), P(x1, y1, z0), P(x0, y1, z0), c)
  if (faces.includes('s')) qOut(p, P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1), c)
  if (faces.includes('n')) qOut(p, P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1), c)
  if (faces.includes('e')) qOut(p, P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1), c)
  if (faces.includes('w')) qOut(p, P(x0, y0, z0), P(x0, y1, z0), P(x0, y1, z1), P(x0, y0, z1), c)
}

/** A frame on the wall a→b of a counter-clockwise ring: s along, z up, o outward. */
function wall(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
  const P = (s: number, z: number, o = 0): V3 => [a[0] + u[0] * s + n[0] * o, a[1] + u[1] * s + n[1] * o, z]
  return { L, u, n, P, a, b }
}
type Wall = ReturnType<typeof wall>

/** A flat convex polygon (s, z) counter-clockwise, on the wall at offset o, facing out. */
function wpoly(p: Part, w: Wall, pts: XY[], o: number) {
  const V = pts.map(([s, z]) => w.P(s, z, o))
  for (let i = 1; i < V.length - 1; i++) p.tri(V[0], V[i], V[i + 1])
}
/** A box on a wall: s0..s1, z0..z1, o0..o1 (out); faces f(ront) t(op) b(ottom) e(nds) k(back). */
function wbox(p: Part, w: Wall, s0: number, s1: number, z0: number, z1: number, o0: number, o1: number, faces = 'ftbe') {
  const c = w.P((s0 + s1) / 2, (z0 + z1) / 2, (o0 + o1) / 2)
  const Q = (a: number[], b: number[], cc: number[], d: number[]) => qOut(p, w.P(a[0], a[1], a[2]), w.P(b[0], b[1], b[2]), w.P(cc[0], cc[1], cc[2]), w.P(d[0], d[1], d[2]), c)
  if (faces.includes('f')) Q([s0, z0, o1], [s1, z0, o1], [s1, z1, o1], [s0, z1, o1])
  if (faces.includes('k')) Q([s0, z0, o0], [s1, z0, o0], [s1, z1, o0], [s0, z1, o0])
  if (faces.includes('t')) Q([s0, z1, o0], [s1, z1, o0], [s1, z1, o1], [s0, z1, o1])
  if (faces.includes('b')) Q([s0, z0, o0], [s1, z0, o0], [s1, z0, o1], [s0, z0, o1])
  if (faces.includes('e')) {
    Q([s0, z0, o0], [s0, z0, o1], [s0, z1, o1], [s0, z1, o0])
    Q([s1, z0, o0], [s1, z0, o1], [s1, z1, o1], [s1, z1, o0])
  }
}
/** Round-headed opening outline (s, z), counter-clockwise; seg segments on the semicircle. */
function arched(s: number, w: number, z0: number, z1: number, seg: number): XY[] {
  const r = w / 2, zs = z1 - r
  const pts: XY[] = [[s - r, z0], [s + r, z0]]
  for (let i = 0; i <= seg; i++) { const t = (i / seg) * Math.PI; pts.push([s + r * Math.cos(t), zs + r * Math.sin(t)]) }
  return pts.filter((q, i) => i < 2 || i > 2 || Math.abs(q[1] - z0) > 1e-6)
}
function rectS(s: number, w: number, z0: number, z1: number): XY[] {
  return [[s - w / 2, z0], [s + w / 2, z0], [s + w / 2, z1], [s - w / 2, z1]]
}
/** A regular n-gon in (s, z). */
function ngonS(s: number, z: number, rs: number, rz: number, n: number, a0 = 0): XY[] {
  return Array.from({ length: n }, (_, i) => [s + rs * Math.cos(a0 + (i / n) * 2 * Math.PI), z + rz * Math.sin(a0 + (i / n) * 2 * Math.PI)] as XY)
}
/** Walls of a counter-clockwise ring z0..z1, plus top cap. */
function prism(p: Part, r: XY[], z0: number, z1: number, top = true) {
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  }
  if (top) for (const [i, j, k] of triangulate(r)) p.tri([r[i][0], r[i][1], z1], [r[j][0], r[j][1], z1], [r[k][0], r[k][1], z1])
}
/** Hipped roof over an axis rectangle: eaves at z, ridge h above; ends hipped (or gabled with `gable`). */
function hipRoof(p: Part, x0: number, x1: number, y0: number, y1: number, z: number, h: number, opt: { gable?: Part; inset?: number } = {}) {
  const w = x1 - x0, d = y1 - y0, c: V3 = [(x0 + x1) / 2, (y0 + y1) / 2, z]
  const alongX = w >= d, half = (alongX ? d : w) / 2, ins = opt.gable ? 0 : Math.min(opt.inset ?? half, (alongX ? w : d) / 2)
  const A: V3 = [x0, y0, z], B: V3 = [x1, y0, z], C: V3 = [x1, y1, z], D: V3 = [x0, y1, z]
  let R0: V3, R1: V3
  if (alongX) { R0 = [x0 + ins, (y0 + y1) / 2, z + h]; R1 = [x1 - ins, (y0 + y1) / 2, z + h] }
  else { R0 = [(x0 + x1) / 2, y0 + ins, z + h]; R1 = [(x0 + x1) / 2, y1 - ins, z + h] }
  if (alongX) {
    qOut(p, A, B, R1, R0, c); qOut(p, D, C, R1, R0, c)
    if (opt.gable) { tOut(opt.gable, A, D, R0, c); tOut(opt.gable, B, C, R1, c) } else { tOut(p, A, D, R0, c); tOut(p, B, C, R1, c) }
  } else {
    qOut(p, A, D, R1, R0, c); qOut(p, B, C, R1, R0, c)
    if (opt.gable) { tOut(opt.gable, A, B, R0, c); tOut(opt.gable, D, C, R1, c) } else { tOut(p, A, B, R0, c); tOut(p, D, C, R1, c) }
  }
}
/** Mansard: steep lower slope (rise h1, inset i1), then a low hip (rise h2). */
function mansard(p: Part, x0: number, x1: number, y0: number, y1: number, z: number, h1: number, i1: number, h2: number) {
  const c: V3 = [(x0 + x1) / 2, (y0 + y1) / 2, z]
  const lo: V3[] = [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  const hi: V3[] = [[x0 + i1, y0 + i1, z + h1], [x1 - i1, y0 + i1, z + h1], [x1 - i1, y1 - i1, z + h1], [x0 + i1, y1 - i1, z + h1]]
  for (let k = 0; k < 4; k++) qOut(p, lo[k], lo[(k + 1) % 4], hi[(k + 1) % 4], hi[k], c)
  hipRoof(p, x0 + i1, x1 - i1, y0 + i1, y1 - i1, z + h1, h2)
}
/** A vase / trophy / statue: a small lathe. */
function vase(p: Part, x: number, y: number, z: number, s: number, seg = 6) {
  lathe(p, x, y, [[0, z], [0.42 * s, z], [0.42 * s, z + 0.35 * s], [0.22 * s, z + 0.55 * s], [0.4 * s, z + 1.2 * s], [0.18 * s, z + 1.75 * s], [0, z + 2.1 * s]], seg)
}
function trophyLow(p: Part, x: number, y: number, z: number, s: number) {
  // a tapered block with a pointed top: 12 triangles
  const r0 = 0.45 * s, r1 = 0.28 * s, zt = z + 1.3 * s
  const lo: V3[] = [[x - r0, y - r0, z], [x + r0, y - r0, z], [x + r0, y + r0, z], [x - r0, y + r0, z]]
  const hi: V3[] = [[x - r1, y - r1, zt], [x + r1, y - r1, zt], [x + r1, y + r1, zt], [x - r1, y + r1, zt]]
  const c: V3 = [x, y, z + 0.5 * s]
  for (let k = 0; k < 4; k++) qOut(p, lo[k], lo[(k + 1) % 4], hi[(k + 1) % 4], hi[k], c)
  for (let k = 0; k < 4; k++) tOut(p, hi[k], hi[(k + 1) % 4], [x, y, zt + 0.9 * s], c)
}
function writeModel(path: string, name: string, parts: { part: Part; material: Swatch & { floodlight?: (p: V3, n: V3) => number } }[], maxTri: number, maxBytes: number) {
  const used = parts.filter((x) => x.part.triangles > 0)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  console.log(used.map((x) => `${x.material.name}:${x.part.triangles}`).join(" "))
  if (used.length > 6) throw new Error(`${path}: ${used.length} materials`)
  const glb = writeGlb(name, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor' })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${path}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${path}`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

export const K = { qOut, tOut, box, wall, wpoly, wbox, arched, rectS, ngonS, prism, hipRoof, mansard, vase, trophyLow, writeModel }

// =================================================================== palace

/** Terrace / court level (141.4 m on Mapterhorn) above each model's own lowest ground: 135.8 m under the main model, 132.5 m under the wings. */
let T = 5.6
const STR = 6.0, ENT = 14.1, COR = 18.8, BAL = 19.8 // garden elevation, above T

const MAT = {
  stone: { ...finish('versailles-stone', 0xdfc89f), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.25 : 0.85) },
  win: PALETTE.window,
  slate: finish('slate', 0x6f7b8d),
  zinc: PALETTE.roof,
  brick: finish('versailles-brick', 0xbb7a62),
  gilt: finish('gilt', 0xd8b153, 0.6),
}

type Kind = 'garden' | 'town' | 'brick' | 'service' | 'gabriel'
type Side = { kind: Kind; court?: boolean; s0?: number; s1?: number; pitch?: number; avant?: [number, number][]; low?: boolean; pavilion?: [number, number] }
type Range = { x0: number; x1: number; y0: number; y1: number; type: 'G' | 'T' | 'O' | 'S' | 'N'; sides: (Side | null)[] }

export function build(detail: boolean, which: 'main' | 'wings') {
  T = which === 'main' ? 5.6 : 8.9
  const stone = new Part(), win = new Part(), slate = new Part(), zinc = new Part(), brick = new Part(), gilt = new Part()
  const seg = detail ? 8 : 3

  // ---- the ranges, traced from OSM (see header). Sides: [south, east, north, west].
  const G = (kind: Kind, o: Partial<Side> = {}): Side => ({ kind, ...o })
  const ranges: Range[] = [
    // central block: Le Vau's envelope (garden front) round the old château
    { x0: -92.7, x1: -79, y0: -45.4, y1: 54.9, type: 'G', sides: [G('garden'), null, G('garden'), G('garden', { pitch: 4.012, avant: [[12.0, 24.1], [36.1, 64.2], [76.2, 88.3]] })] },
    { x0: -79, x1: -12.6, y0: 30, y1: 55.3, type: 'G', sides: [null, null, G('garden', { avant: [[24, 42]] }), null] },
    { x0: -79, x1: -12.9, y0: -45.4, y1: -23, type: 'G', sides: [G('garden', { avant: [[24, 42]] }), null, null, null] },
    // the old château round the Cour de marbre (brick and stone, mansards)
    { x0: -79, x1: -67.3, y0: -8.1, y1: 15, type: 'O', sides: [null, G('brick', { pavilion: [5.9, 17.2] }), null, null] },
    { x0: -79, x1: -38.2, y0: 15, y1: 30, type: 'O', sides: [G('brick', { s0: 11.7 }), null, null, null] },
    { x0: -38.2, x1: -12.6, y0: 23.3, y1: 30, type: 'O', sides: [G('brick'), G('brick'), null, null] },
    { x0: -79, x1: -38.2, y0: -23, y1: -8.1, type: 'O', sides: [null, null, G('brick', { s1: 29.1 }), null] },
    { x0: -38.2, x1: -12.9, y0: -23, y1: -15.6, type: 'O', sides: [null, G('brick'), G('brick'), null] },
    // the service wings on the Cour royale, the Gabriel wing and the Pavillon Dufour
    { x0: -12.6, x1: 15.9, y0: 33.1, y1: 55.3, type: 'S', sides: [G('service'), null, null, null] },
    { x0: 15.9, x1: 53.9, y0: 33.5, y1: 56.3, type: 'N', sides: [G('gabriel'), G('gabriel'), G('gabriel'), null] },
    { x0: -12.9, x1: 34.5, y0: -40.3, y1: -27.0, type: 'S', sides: [G('service', { low: true }), null, G('service'), null] },
    { x0: 34.4, x1: 54.2, y0: -46.3, y1: -25.1, type: 'N', sides: [G('gabriel'), G('gabriel'), G('gabriel'), null] },
    // north wing
    { x0: -8.3, x1: 11.4, y0: 55.3, y1: 210, type: 'G', sides: [null, G('town', { court: true }), G('garden', { pitch: 4.2 }), G('garden', { pitch: 4.3, avant: [[0, 22.6], [63.4, 81.5]] })] },
    { x0: 11.4, x1: 35.4, y0: 125, y1: 149.5, type: 'T', sides: [G('town'), null, G('town', { court: true }), null] },
    { x0: 35.4, x1: 50.5, y0: 88.4, y1: 182.3, type: 'T', sides: [G('town', { low: true }), G('town', { low: true }), null, G('town', { court: true })] },
    { x0: 11.4, x1: 35.4, y0: 178, y1: 182.3, type: 'T', sides: [G('town'), null, null, null] },
    { x0: 11.4, x1: 49.9, y0: 209.4, y1: 214, type: 'T', sides: [null, null, G('town'), null] },
    // south wing
    { x0: -8.0, x1: 6.0, y0: -58.6, y1: -45.4, type: 'G', sides: [null, G('town', { s0: 5 }), null, G('garden', { pitch: 4.3 })] },
    { x0: -8.0, x1: 15.9, y0: -205.8, y1: -58.6, type: 'G', sides: [G('garden', { pitch: 4.3 }), G('town', { court: true }), null, G('garden', { pitch: 4.3, avant: [[3.1, 20.6], [65.8, 80.5], [123.2, 147.2]] })] },
    { x0: 35.2, x1: 50.0, y0: -204.8, y1: -58.6, type: 'T', sides: [G('town', { low: true }), G('town', { low: true }), G('town'), G('town', { court: true })] },
    { x0: 15.9, x1: 35.2, y0: -82, y1: -58.6, type: 'T', sides: [G('town', { court: true }), null, G('town', { low: true }), null] },
    { x0: 15.9, x1: 35.2, y0: -156.3, y1: -104.3, type: 'T', sides: [G('town', { court: true }), null, G('town', { court: true }), null] },
    { x0: 15.9, x1: 35.2, y0: -204.8, y1: -186.8, type: 'T', sides: [G('town', { low: true }), null, G('town', { court: true }), null] },
  ]

  const mine = ranges.filter((_, i) => (which === 'wings') === (i >= 12))
  const top = (t: Range['type']) => (t === 'G' || t === 'N' || t === 'T' ? COR : t === 'O' ? 12.8 : 13.5)

  for (const r of mine) {
    const zt = T + top(r.type)
    box(stone, r.x0, r.x1, r.y0, r.y1, 0, zt, r.type === 'G' || r.type === 'N' ? 'tsnew' : 'snew')
    const ring: XY[] = [[r.x0, r.y0], [r.x1, r.y0], [r.x1, r.y1], [r.x0, r.y1]]
    // roofs
    if (r.type === 'G' || r.type === 'N') hipRoof(zinc, r.x0 + 2.0, r.x1 - 2.0, r.y0 + 2.0, r.y1 - 2.0, zt, 0.8)
    if (r.type === 'T') hipRoof(zinc, r.x0 + 0.5, r.x1 - 0.5, r.y0 + 0.5, r.y1 - 0.5, zt, 1.8)
    if (r.type === 'S') hipRoof(slate, r.x0, r.x1, r.y0, r.y1, zt, 8.0)
    if (r.type === 'O') {
      mansard(slate, r.x0, r.x1, r.y0, r.y1, zt + 0.2, 6.3, 2.3, 1.2)
      // the gilded crest along the break of the mansard
      const i1 = 2.3, zc = zt + 0.2 + 6.3
      const cx0 = r.x0 + i1, cx1 = r.x1 - i1, cy0 = r.y0 + i1, cy1 = r.y1 - i1
      for (const w of [wall([cx0, cy0], [cx1, cy0]), wall([cx1, cy0], [cx1, cy1]), wall([cx1, cy1], [cx0, cy1]), wall([cx0, cy1], [cx0, cy0])])
        wbox(gilt, w, 0, w.L, zc - 0.25, zc + (detail ? 0.9 : 0.8), -0.15, 0.1, detail ? 'ftbk' : 'ft')
    }
    for (let k = 0; k < 4; k++) {
      const w = wall(ring[k], ring[(k + 1) % 4])
      // parapet / balustrade and cornices on garden-type ranges (all four sides, so the roofline reads)
      if (r.type === 'G' || r.type === 'N' || r.type === 'T') {
        wbox(stone, w, -0.5, w.L + 0.5, zt - 0.45, zt, 0, 0.5, 'ftb')
        if (r.type !== 'T') balustrade(w, zt, detail)
      } else wbox(stone, w, -0.3, w.L + 0.3, zt - 0.35, zt, 0, 0.35, 'ftb')
      const sd = r.sides[k]
      if (sd && !(sd.court && !detail)) facade(w, sd, r, detail)
    }
  }

  function balustrade(w: Wall, zt: number, det: boolean) {
    if (!det) { wbox(stone, w, 0, w.L, zt, T + BAL, -0.35, 0.05, 'ftk'); return }
    wbox(stone, w, 0, w.L, zt, zt + 0.25, -0.4, 0.05, 'ftk')
    wbox(stone, w, 0, w.L, T + BAL - 0.2, T + BAL, -0.4, 0.05, 'ftbk')
    const n = Math.max(1, Math.round(w.L / 4.1))
    for (let i = 0; i <= n; i++) { const s = (i / n) * w.L; wbox(stone, w, Math.max(0, s - 0.35), Math.min(w.L, s + 0.35), zt + 0.25, T + BAL - 0.2, -0.4, 0.05, 'fke') }
    // balusters as a row of thin posts, 0.5 m apart
    for (let s = 0.5; s < w.L - 0.3; s += 0.55) {
      if (Math.abs(((s + 2.05) % 4.1) - 2.05) < 0.5) continue
      wbox(stone, w, s - 0.09, s + 0.09, zt + 0.25, T + BAL - 0.2, -0.25, -0.07, 'fke')
    }
  }

  function facade(w: Wall, sd: Side, r: Range, det: boolean) {
    const s0 = sd.s0 ?? 0, s1 = sd.s1 ?? w.L
    const L = s1 - s0
    const kind = sd.kind
    const pitch = sd.pitch ?? (kind === 'garden' ? 4.0 : kind === 'brick' ? 3.6 : kind === 'gabriel' ? 4.0 : 3.9)
    const n = Math.max(1, Math.round(L / pitch)), p = L / n
    const zb = T
    const inAvant = (s: number) => (sd.avant ?? []).some(([a, b]) => s > a + 0.3 && s < b - 0.3)
    if (kind === 'garden') {
      // string courses and the entablature
      wbox(stone, w, s0, s1, zb + STR - 0.35, zb + STR, 0, 0.3, 'ftb')
      wbox(stone, w, s0, s1, zb + ENT - 0.55, zb + ENT, 0, 0.45, 'ftb')
      // the rusticated ground floor: deep horizontal joints, drawn as shallow raised courses
      for (const z of det ? [0.9, 1.8, 2.7, 3.6, 4.5] : [1.8, 3.6]) wbox(stone, w, s0, s1, zb + z - (det ? 0.32 : 0.4), zb + z, 0, 0.035, 'ft')
      // avant-corps: a projecting stone body, pairs of free-standing columns in front of each pier,
      // a projecting entablature over them and a statue or trophy over each pair on the balustrade
      const AV = 0.9
      for (const [a, b] of sd.avant ?? []) {
        wbox(stone, w, a, b, 0, zb + COR - 0.45, 0, AV, 'fe')
        wbox(stone, w, a - 0.2, b + 0.2, zb + ENT - 1.1, zb + ENT, AV, AV + 1.6, 'ftbe')
        const piers = Math.max(2, Math.round((b - a) / p) + 1)
        for (let i = 0; i < piers; i++) {
          const sp = Math.min(b - 0.9, Math.max(a + 0.9, a + ((b - a) * i) / (piers - 1)))
          for (const ds of [-0.5, 0.5]) {
            const sc = Math.min(b - 0.45, Math.max(a + 0.45, sp + ds))
            const c = w.P(sc, 0, AV + 0.85)
            if (det) lathe(stone, c[0], c[1], [[0.48, zb + STR], [0.4, zb + STR + 0.4], [0.37, zb + ENT - 1.5], [0.52, zb + ENT - 1.1], [0, zb + ENT - 1.1]], 10)
            else lathe(stone, c[0], c[1], [[0.42, zb + STR], [0.42, zb + ENT - 1.1]], 5)
          }
          const t = w.P(sp, 0, -0.05)
          if (det) { vase(stone, t[0], t[1], zb + BAL, 1.5, 8); box(stone, t[0] - 0.6, t[0] + 0.6, t[1] - 0.6, t[1] + 0.6, zb + BAL - 1.0, zb + BAL + 0.15, 'tsnew') }
          else trophyLow(stone, t[0], t[1], zb + BAL, 1.7)
        }
      }
      for (let i = 0; i < n; i++) {
        const s = s0 + (i + 0.5) * p, o = inAvant(s) ? AV + 0.06 : 0.06
        const wg = Math.min(2.4, p * 0.6), wf = Math.min(2.5, p * 0.62)
        wpoly(win, w, arched(s, wg, zb + 0.2, zb + 5.3, seg), o)
        wpoly(win, w, arched(s, wf, zb + 6.9, zb + 13.3, det ? seg : 4), o)
        wpoly(win, w, rectS(s, 1.6, zb + 15.1, zb + 17.5), o)
        if (det) {
          // keystones, the first floor's sill band
          wbox(stone, w, s - 0.3, s + 0.3, zb + 4.6, zb + 5.6, o - 0.06, o + 0.14, 'fte')
          wbox(stone, w, s - 1.45, s + 1.45, zb + 6.7, zb + 6.9, o - 0.06, o + 0.2, 'ftb')
        }
      }
      // vases and trophies along the rest of the balustrade
      const every = which === 'main' ? 2 : 4
      for (let i = 0; i <= n; i += det ? 2 : every) {
        const c = w.P(s0 + i * p, 0, -0.05)
        if (inAvant(s0 + i * p)) continue
        if (det) vase(stone, c[0], c[1], zb + BAL, 1.1, 6)
        else trophyLow(stone, c[0], c[1], zb + BAL, 1.1)
      }
    } else if (kind === 'town' || kind === 'gabriel' || kind === 'service') {
      const rows: [number, number][] = kind === 'service' ? [[0.6, 4.6], [6.4, 11.4]] : [[0.8, 4.8], [7.2, 12.4], [15.0, 17.2]]
      if (sd.low) rows.unshift([-4.0, -1.2])
      if (kind !== 'service') wbox(stone, w, s0, s1, zb + ENT - 0.5, zb + ENT, 0, 0.3, 'ftb')
      for (let i = 0; i < n; i++) {
        const s = s0 + (i + 0.5) * p
        for (const [a, b] of rows) wpoly(win, w, rectS(s, 1.6, zb + a, zb + b), 0.06)
      }
      if (kind === 'service') {
        // dormers on the slate roof and brick chimneys
        for (let i = 0; i < n; i += det ? 1 : 2) {
          const s = s0 + (i + 0.5) * p
          if (det) {
            wbox(slate, w, s - 0.8, s + 0.8, zb + 13.5, zb + 16.4, -2.0, -0.6, 'fte')
            wpoly(win, w, rectS(s, 1.0, zb + 13.9, zb + 15.8), -0.55)
          }
          if (i % 4 === 1 && w.L > 20) {
            const c = w.P(s, 0, -4.0)
            box(brick, c[0] - 0.6, c[0] + 0.6, c[1] - 0.6, c[1] + 0.6, zb + 13.5, zb + 23.5, det ? 'tsnew' : 'tsnew')
          }
        }
      }
      if (kind === 'gabriel' && w.L > 30 && Math.abs(w.n[0]) > 0.9) {
        // the Gabriel wing's east front: a pedimented centre on columns
        const a = w.L / 2 - 7, b = w.L / 2 + 7
        wbox(stone, w, a, b, 0, zb + COR, 0, 0.7, 'fe')
        const A = w.P(a - 0.3, zb + COR, 0.75), B = w.P(b + 0.3, zb + COR, 0.75), C = w.P(w.L / 2, zb + COR + 4.2, 0.75)
        const A2 = w.P(a - 0.3, zb + COR, -2), B2 = w.P(b + 0.3, zb + COR, -2), C2 = w.P(w.L / 2, zb + COR + 4.2, -2)
        stone.tri(A, B, C)
        qOut(zinc, A, C, C2, A2, w.P(w.L / 2, zb + COR, -6)); qOut(zinc, B, C, C2, B2, w.P(w.L / 2, zb + COR, -6))
        if (det) for (let i = 0; i < 6; i++) { const c = w.P(a + 1 + (i * (b - a - 2)) / 5, 0, 1.35); lathe(stone, c[0], c[1], [[0.55, zb + STR], [0.45, zb + STR + 0.4], [0.42, zb + ENT - 0.9], [0.6, zb + ENT - 0.5], [0, zb + ENT - 0.5]], 10) }
      }
    } else if (kind === 'brick') {
      // brick walls framed in stone: brick panels between stone piers, stone surrounds
      const zt = zb + 12.8
      for (let i = 0; i < n; i++) {
        const a = s0 + i * p + 0.35, b = s0 + (i + 1) * p - 0.35
        wpoly(brick, w, [[a, zb + 0.2], [b, zb + 0.2], [b, zt - 0.7], [a, zt - 0.7]], 0.03)
        const s = (a + b) / 2
        for (const [z0, z1] of [[0.4, 4.8], [6.2, 11.4]]) {
          wpoly(stone, w, rectS(s, 2.2, zb + z0 - 0.25, zb + z1 + 0.25), 0.05)
          wpoly(win, w, rectS(s, 1.6, zb + z0, zb + z1), 0.08)
        }
        if (det) wbox(gilt, w, s - 0.85, s + 0.85, zb + 6.2, zb + 7.2, 0.08, 0.3, 'ft')
        // gilt-framed oval dormers (oeils-de-boeuf) on the mansard, every other bay
        if (i % 2 === 0 || det) {
          wbox(slate, w, s - 0.9, s + 0.9, zt + 1.2, zt + 4.0, -2.1, -0.75, det ? 'fte' : 'f')
          wpoly(gilt, w, ngonS(s, zt + 2.6, 1.15, 1.35, det ? 14 : 6, Math.PI / 2), -0.7)
          wpoly(win, w, ngonS(s, zt + 2.6, 0.6, 0.78, det ? 12 : 6, Math.PI / 2), -0.66)
        }
        if (det) vase(gilt, ...(w.P(s0 + i * p, 0, -2.6).slice(0, 2) as [number, number]), zt + 6.7, 0.5, 6)
      }
      // the balustrade in front of the mansard
      wbox(stone, w, s0, s1, zt, zt + 1.0, -0.4, 0.05, det ? 'ftk' : 'ft')
      if (sd.pavilion) {
        // the clock pavilion: three arched windows over the gilded balcony on red marble columns, the clock group above
        const [a, b] = sd.pavilion
        wbox(stone, w, a, b, 0, zb + 17.4, 0, 0.8, 'ftbe')
        for (let j = 0; j < 3; j++) {
          const s = a + 2.1 + (j * (b - a - 4.2)) / 2
          wpoly(win, w, arched(s, 2.0, zb + 6.6, zb + 11.6, seg), 0.86)
          wpoly(win, w, rectS(s, 1.6, zb + 13.4, zb + 16.0), 0.86)
          wpoly(win, w, rectS(s, 1.7, zb + 0.4, zb + 4.6), 1.4)
        }
        wbox(gilt, w, a + 0.4, b - 0.4, zb + 5.3, zb + 6.5, 1.0, 2.3, 'ftbe')
        wbox(stone, w, a + 0.4, b - 0.4, zb + 4.8, zb + 5.3, 0.8, 2.3, 'ftbe')
        const nc = det ? 8 : 4
        for (let j = 0; j < nc; j++) {
          const s = a + 1.0 + (j * (b - a - 2.0)) / (nc - 1), c = w.P(s, 0, 1.9)
          if (det) lathe(brick, c[0], c[1], [[0.3, zb], [0.26, zb + 4.8], [0, zb + 4.8]], 8)
          else wbox(brick, w, s - 0.25, s + 0.25, zb, zb + 4.8, 1.65, 2.15, 'fe')
        }
        // the clock group: a stone mass with the gilt clock face and gilt crowns
        wbox(stone, w, a + 1.2, b - 1.2, zb + 17.4, zb + 19.2, 0.1, 0.7, 'ftbe')
        const m = (a + b) / 2
        wpoly(stone, w, [[m - 3.6, zb + 19.2], [m + 3.6, zb + 19.2], [m + 1.5, zb + 22.2], [m - 1.5, zb + 22.2]], 0.5)
        wpoly(gilt, w, ngonS(m, zb + 20.2, 1.2, 1.2, det ? 16 : 8), 0.55)
      }
    }
  }

  // ---------------------------------------------------------------- the Royal Chapel
  if (which === 'main') {
    const x0 = 12.2, x1 = 44.7, y0 = 66.5, y1 = 88.4, yc = (y0 + y1) / 2, R = (y1 - y0) / 2
    const zw = T + 27, zr = T + 41
    const nA = detail ? 10 : 6 // apse segments over the half circle
    const apse: XY[] = Array.from({ length: nA + 1 }, (_, i) => { const t = -Math.PI / 2 + (i / nA) * Math.PI; return [x1 + R * Math.cos(t), yc + R * Math.sin(t)] as XY })
    const ring: XY[] = [[x0, y0], ...apse, [x0, y1]]
    prism(stone, ring, 0, zw, false)
    // roof: two slopes along x, a half cone over the apse, a stone gable at the west end
    const c: V3 = [28, yc, zw]
    const xr = x0 + 7 // the roof is hipped at the west end too, over a stone pediment
    qOut(slate, [x0, y0, zw], [x1, y0, zw], [x1, yc, zr], [xr, yc, zr], c)
    qOut(slate, [x0, y1, zw], [x1, y1, zw], [x1, yc, zr], [xr, yc, zr], c)
    tOut(slate, [x0, y0, zw], [x0, y1, zw], [xr, yc, zr], c)
    for (let i = 0; i < nA; i++) tOut(slate, [apse[i][0], apse[i][1], zw], [apse[i + 1][0], apse[i + 1][1], zw], [x1, yc, zr], c)
    {
      const w = wall([x0, y1], [x0, y0]), m = w.L / 2
      wbox(stone, w, m - 6, m + 6, zw - 2, zw + 0.2, 0, 0.6, 'ftbe')
      tOut(stone, w.P(m - 6.5, zw + 0.2, 0.6), w.P(m + 6.5, zw + 0.2, 0.6), w.P(m, zw + 5.2, 0.6), w.P(m, zw, -3))
      qOut(slate, w.P(m - 6.5, zw + 0.2, 0.6), w.P(m, zw + 5.2, 0.6), w.P(m, zw + 5.2, -4), w.P(m - 6.5, zw + 0.2, -4), w.P(m, zw, -2))
      qOut(slate, w.P(m + 6.5, zw + 0.2, 0.6), w.P(m, zw + 5.2, 0.6), w.P(m, zw + 5.2, -4), w.P(m + 6.5, zw + 0.2, -4), w.P(m, zw, -2))
      wpoly(gilt, w, ngonS(m, zw + 1.9, 1.0, 1.0, detail ? 12 : 6), 0.65)
    }
    // the gilded ridge and a gilt finial cross over the apse
    box(gilt, x0, x1, yc - 0.3, yc + 0.3, zr - 0.2, zr + (detail ? 1.2 : 1.0), detail ? 'tsnew' : 'tsne')
    lathe(gilt, x1, yc, [[0.5, zr], [0.35, zr + 1.5], [0.1, zr + 3.2], [0, zr + 3.4]], detail ? 8 : 4)
    // cornice, balustrade with statues, buttresses and two tiers of arched windows
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length]
      if (a[0] === x0 && b[0] === x0) continue // the west end abuts the north wing
      const w = wall(a, b)
      wbox(stone, w, -0.3, w.L + 0.3, zw - 0.6, zw, 0, 0.5, 'ftb')
      wbox(stone, w, 0, w.L, zw, zw + 1.1, -0.35, 0.1, 'ftk')
      const n = Math.max(1, Math.round(w.L / 5.4)), p = w.L / n
      for (let k = 0; k < n; k++) {
        const s = (k + 0.5) * p
        const wu = Math.min(3.4, p - 1.6), wl = Math.min(2.6, p - 1.9)
        wpoly(win, w, arched(s, wl, T + 1.5, T + 9.5, seg), 0.06)
        wpoly(win, w, arched(s, wu, T + 12.0, T + 24.5, seg), 0.06)
      }
      for (let k = 0; k <= n; k++) {
        if ((k === 0 || k === n) && w.L > 15) continue
        const s = k * p
        wbox(stone, w, s - 0.6, s + 0.6, 0, zw - 0.6, 0, 1.2, detail ? 'ftbe' : 'fe')
        const cc = w.P(s, 0, 0.3)
        if (detail) vase(stone, cc[0], cc[1], zw + 1.1, 1.0, 8)
        else if (k % 2 === 0) trophyLow(stone, cc[0], cc[1], zw + 1.1, 1.0)
      }
    }
    // dormers in gilt frames on the chapel roof (detail), the sacristy on the north
    if (detail) for (const yy of [y0 + 3.0, y1 - 3.0]) for (let k = 0; k < 4; k++) {
      const xx = x0 + 6 + k * 8, zz = zw + 4.5
      const w = yy < yc ? wall([xx + 1, yy - 0.01], [xx - 1, yy - 0.01]) : wall([xx - 1, yy + 0.01], [xx + 1, yy + 0.01])
      wbox(slate, w, -0.9, 0.9, zz - 1.5, zz + 1.6, -2.5, 0, 'fte')
      wpoly(gilt, w, arched(0, 1.8, zz - 1.4, zz + 1.6, 6), 0.03)
      wpoly(win, w, arched(0, 1.1, zz - 1.0, zz + 1.1, 6), 0.06)
    }
    box(stone, 25.6, 32.3, 88.4, 94.9, 0, T + 9, 'tsnew')
  }

  // ---------------------------------------------------------------- the Opéra royal
  if (which === 'wings') {
    const x0 = 11.4, x1 = 57.3, y0 = 182.3, y1 = 209.4, zt = T + COR
    box(stone, x0, x1, y0, y1, 0, zt, 'snew')
    hipRoof(slate, x0, x1, y0, y1, zt, 11.5)
    for (const [k, sd] of [[2, { kind: 'town' as Kind }], [1, { kind: 'town' as Kind, low: true }]] as [number, Side][]) {
      const ring: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
      const w = wall(ring[k], ring[(k + 1) % 4])
      wbox(stone, w, -0.5, w.L + 0.5, zt - 0.45, zt, 0, 0.5, 'ftb')
      facade(w, sd, ranges[0], detail)
    }
  }

  return [
    { part: stone, material: MAT.stone },
    { part: win, material: MAT.win },
    { part: slate, material: MAT.slate },
    { part: zinc, material: MAT.zinc },
    { part: brick, material: MAT.brick },
    { part: gilt, material: MAT.gilt },
  ]
}

if (import.meta.main) {
  writeModel('versailles-palace.glb', 'Palace of Versailles', build(false, 'main'), 6500, 250_000)
  writeModel('versailles-palace.detail.glb', 'Palace of Versailles (detail)', build(true, 'main'), 40_000, 1_500_000)
}
