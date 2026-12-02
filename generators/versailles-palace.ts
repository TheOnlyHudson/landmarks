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
 *
 * Fixes, 2026-12 (both models, both levels; the kit `K` is unchanged):
 * - Cracks. Each range now knows which sides other ranges stand against: a
 *   wall is drawn only where it is open (from a lower neighbour's top up),
 *   flat tops, walls, cornices and bands all break at the same points, so
 *   ranges meet with no T-junctions; cornices, bands and balustrades run on
 *   round convex corners (each closing the other's end) and are capped
 *   elsewhere. Closed: the 0.5 m ring between the town ranges' walls and
 *   their roofs, the open top of every avant-corps, the 0.2 m gap under the
 *   old château's mansards (they now start on the wall top), open band and
 *   balustrade ends at corners, the clock pavilion's open back and the clock
 *   slab (a one-sided sheet before), the open backs of the service
 *   dormers (dormers now sit on their slopes, or are closed boxes near the
 *   hips), and the 0.8 m slot between the chapel
 *   and the north wing (the chapel's west wall now stands on the wing's
 *   court wall, x 11.4; its bays keep their places). The chapel's cornice
 *   and balustrade are mitred rings; the Pavillon Dufour starts at x 34.5,
 *   where the service range ends, not 0.1 m inside it.
 * - Columns on glass. The garden front's avant-corps now run from pier to
 *   pier of the window grid, with one column on a ledge in front of each
 *   pier (they were pairs, half over the glass, standing on nothing) and a
 *   statue over each column; the chapel's statues stand on pedestals over the
 *   buttresses; vases stand on the balustrade posts, which now sit over the
 *   piers; the low model's trophies over the avant-corps stand on the deep
 *   cornice.
 * - Floating: the chapel dormers (which also faced the ridge) now stand on
 *   the slope facing out; chimneys start on the roof; the gilt vases of the
 *   old château stand on the crest; the gilt ridge ends where the west hip
 *   starts.
 * - Flicker: no different faces within 3.5 cm. The rustication is drawn on
 *   the piers only (detail; the low model drops it); the brick fronts have
 *   brick walls with stone piers 0.18 m proud and flat stone frames round
 *   the windows in the glass's plane (the low model: stone and brick strips
 *   in the wall's plane); the oval and chapel dormers have flat gilt rings
 *   round the glass; the zinc roofs stand on the inner edge of a stone ring,
 *   with no stone under them. Window panels 0.06 m off their walls remain.
 * - Hidden faces dropped: walls, cornices and windows inside a neighbour,
 *   windows behind the clock pavilion.
 * - The low main model keeps under 250 KB: trophies every third pier (were
 *   every second), first-floor arches of three segments, dormers only where
 *   they clear the hips.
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
type Side = { kind: Kind; court?: boolean; s0?: number; s1?: number; pitch?: number; avant?: [number, number][]; low?: boolean; pavilion?: [number, number]; skip?: [number, number][] }
type Range = { x0: number; x1: number; y0: number; y1: number; type: 'G' | 'T' | 'O' | 'S' | 'N' | 'P'; sides: (Side | null)[] }

/** A flat convex polygon, fanned from its centroid when it has more than four corners; faces away from c0. */
function polyOut(p: Part, V: V3[], c0: V3) {
  if (V.length === 3) return tOut(p, V[0], V[1], V[2], c0)
  if (V.length === 4) return qOut(p, V[0], V[1], V[2], V[3], c0)
  const m: V3 = [0, 1, 2].map((a) => V.reduce((s, v) => s + v[a], 0) / V.length) as V3
  for (let i = 0; i < V.length; i++) tOut(p, m, V[i], V[(i + 1) % V.length], c0)
}
/** A flat ring between two outlines with the same number of corners (s, z), on wall w at offset o, facing out. */
function wring(p: Part, w: Wall, outer: XY[], inner: XY[], o: number) {
  const c = w.P(0, 0, o - 1)
  for (let i = 0; i < outer.length; i++) {
    const j = (i + 1) % outer.length
    qOut(p, w.P(outer[i][0], outer[i][1], o), w.P(outer[j][0], outer[j][1], o), w.P(inner[j][0], inner[j][1], o), w.P(inner[i][0], inner[i][1], o), c)
  }
}
/**
 * A dormer on a roof that rises `k` metres per metre inward from height zr at the wall line:
 * the front stands at o = oF from the roof surface up to zTop, the top runs back until it
 * meets the roof, and the cheeks are triangles along the roof line, so it sits on the slope
 * with no gap and nothing open behind.
 */
function roofDormer(p: Part, w: Wall, s: number, hw: number, oF: number, zTop: number, zr: number, k: number) {
  const zB = zr - oF * k, oB = -(zTop - zr) / k, c = w.P(s, (zB + zTop) / 2, (oF + oB) / 2)
  qOut(p, w.P(s - hw, zB, oF), w.P(s + hw, zB, oF), w.P(s + hw, zTop, oF), w.P(s - hw, zTop, oF), c)
  qOut(p, w.P(s - hw, zTop, oF), w.P(s + hw, zTop, oF), w.P(s + hw, zTop, oB), w.P(s - hw, zTop, oB), c)
  for (const e of [s - hw, s + hw]) tOut(p, w.P(e, zB, oF), w.P(e, zTop, oF), w.P(e, zTop, oB), c)
  return { zB, oB }
}
/** roofDormer where the slope runs clear of the hips; nearer a corner, a closed box (with its back) instead, or none. */
function dormerAt(p: Part, w: Wall, s: number, hw: number, oF: number, zTop: number, zr: number, k: number, box = true) {
  const oB = -(zTop - zr) / k, room = Math.min(s - hw, w.L - s - hw)
  if (room >= -oB + 0.05) return roofDormer(p, w, s, hw, oF, zTop, zr, k)
  if (room < 0.5 || !box) return null
  const zB = zr - oF * k
  wbox(p, w, s - hw, s + hw, zB, zTop, oB, oF, 'ftek')
  return { zB, oB }
}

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
    { x0: 34.5, x1: 54.2, y0: -46.3, y1: -25.1, type: 'N', sides: [G('gabriel'), G('gabriel'), G('gabriel'), null] },
    // north wing (its court front is hidden behind the chapel from 66.5 to 88.4)
    { x0: -8.3, x1: 11.4, y0: 55.3, y1: 210, type: 'G', sides: [null, G('town', { court: true, skip: [[11.2, 33.1]] }), G('garden', { pitch: 4.2 }), G('garden', { pitch: 4.3, avant: [[0, 22.6], [63.4, 81.5]] })] },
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
    // the Opéra royal at the north end of the north wing, under its tall slate roof
    { x0: 11.4, x1: 57.3, y0: 182.3, y1: 209.4, type: 'P', sides: [null, G('town', { low: true }), G('town'), null] },
  ]

  const mine = ranges.filter((_, i) => (which === 'wings') === (i >= 12))
  const top = (t: Range['type']) => (t === 'G' || t === 'N' || t === 'T' || t === 'P' ? COR : t === 'O' ? 12.8 : 13.5)
  const zTop = (r: Range) => T + top(r.type)
  /** Inside another range's solid (below its wall top)? */
  const inSolid = (q: V3, except?: Range) => mine.some((r) => r !== except && q[0] > r.x0 + 1e-3 && q[0] < r.x1 - 1e-3 && q[1] > r.y0 + 1e-3 && q[1] < r.y1 - 1e-3 && q[2] < zTop(r))
  const AV = 0.9 // avant-corps projection

  // ---- per side: what other ranges cover it (and how high), and where it breaks
  type Plan = ReturnType<typeof plan>
  function plan(r: Range, k: number) {
    const ring: XY[] = [[r.x0, r.y0], [r.x1, r.y0], [r.x1, r.y1], [r.x0, r.y1]]
    const w = wall(ring[k], ring[(k + 1) % 4]), L = w.L, zt = zTop(r), sd = r.sides[k]
    const toS = (x: number, y: number) => (k === 0 ? x - r.x0 : k === 1 ? y - r.y0 : k === 2 ? r.x1 - x : r.y1 - y)
    const E = 0.02, cov: [number, number, number][] = [], bp: number[] = [0, L]
    for (const q of mine) {
      if (q === r) continue
      let hit = false, lo = 0, hi = 0
      if (k === 0 && q.y0 < r.y0 - E && q.y1 >= r.y0 - E) { hit = true; lo = Math.max(r.x0, q.x0); hi = Math.min(r.x1, q.x1) }
      if (k === 2 && q.y1 > r.y1 + E && q.y0 <= r.y1 + E) { hit = true; lo = Math.max(r.x0, q.x0); hi = Math.min(r.x1, q.x1) }
      if (k === 1 && q.x1 > r.x1 + E && q.x0 <= r.x1 + E) { hit = true; lo = Math.max(r.y0, q.y0); hi = Math.min(r.y1, q.y1) }
      if (k === 3 && q.x0 < r.x0 - E && q.x1 >= r.x0 - E) { hit = true; lo = Math.max(r.y0, q.y0); hi = Math.min(r.y1, q.y1) }
      if (hit && hi - lo > E) {
        const a = k <= 1 ? lo : 0, b = k <= 1 ? hi : 0
        const sa = k === 0 ? a - r.x0 : k === 1 ? a - r.y0 : k === 2 ? r.x1 - hi : r.y1 - hi
        const sb = k === 0 ? b - r.x0 : k === 1 ? b - r.y0 : k === 2 ? r.x1 - lo : r.y1 - lo
        cov.push([sa, sb, zTop(q)]); bp.push(sa, sb)
      }
      // corners of other ranges lying on this edge
      for (const [cx, cy] of [[q.x0, q.y0], [q.x1, q.y0], [q.x1, q.y1], [q.x0, q.y1]]) {
        const on = k === 0 || k === 2 ? Math.abs(cy - (k === 0 ? r.y0 : r.y1)) < E && cx > r.x0 + E && cx < r.x1 - E : Math.abs(cx - (k === 1 ? r.x1 : r.x0)) < E && cy > r.y0 + E && cy < r.y1 - E
        if (on) bp.push(toS(cx, cy))
      }
    }
    const hAt = (s: number) => cov.reduce((h, [a, b, z]) => (s > a - 1e-3 && s < b + 1e-3 ? Math.max(h, z) : h), 0)
    const exposed = (s: number) => hAt(s) < zt - 0.01 && !(sd?.skip ?? []).some(([a, b]) => s > a && s < b)
    // the garden front's bays and avant-corps, snapped so each avant-corps runs from pier to pier
    const s0 = sd?.s0 ?? 0, s1 = sd?.s1 ?? L
    if (sd) bp.push(s0, s1)
    const pitch = sd ? sd.pitch ?? (sd.kind === 'garden' ? 4.0 : sd.kind === 'brick' ? 3.6 : sd.kind === 'gabriel' ? 4.0 : 3.9) : 4
    const n = Math.max(1, Math.round((s1 - s0) / pitch)), p = (s1 - s0) / n
    const av: { A0: number; A1: number; a: number; b: number }[] = []
    if (sd?.kind === 'garden') for (const [a, b] of sd.avant ?? []) {
      const a2 = s0 + Math.round((a - s0) / p) * p
      let b2 = s0 + Math.round((b - s0) / p) * p
      if (b2 - a2 < p - 1e-6) b2 = a2 + p
      const A0 = Math.max(s0, a2 - 0.55), A1 = Math.min(s1, b2 + 0.55)
      av.push({ A0, A1, a: a2, b: b2 }); bp.push(A0, A1)
    }
    const bps = [...new Set(bp.filter((s) => s >= -1e-6 && s <= L + 1e-6).map((s) => Math.round(s * 1000) / 1000))].sort((a, b) => a - b)
    const segs = bps.slice(0, -1).map((a, i) => ({ a, b: bps[i + 1], h: hAt((a + bps[i + 1]) / 2) }))
    const inAv = (s: number) => av.some((v) => s > v.A0 - 1e-3 && s < v.A1 + 1e-3)
    return { r, k, w, L, zt, sd, cov, hAt, exposed, segs, bps, s0, s1, n, p, av, inAv }
  }

  /** Maximal runs of a side, within [lo, hi], where `ok(s)` holds at every segment's middle. */
  function runs(P: Plan, ok: (s: number) => boolean, lo = 0, hi = P.L) {
    const cuts = [...new Set([lo, hi, ...P.bps.filter((s) => s > lo && s < hi)])].sort((a, b) => a - b)
    const out: [number, number][] = []
    for (let i = 0; i < cuts.length - 1; i++) {
      if (!ok((cuts[i] + cuts[i + 1]) / 2)) continue
      if (out.length && Math.abs(out[out.length - 1][1] - cuts[i]) < 1e-6) out[out.length - 1][1] = cuts[i + 1]
      else out.push([cuts[i], cuts[i + 1]])
    }
    return out
  }

  /**
   * A band (string course, cornice, balustrade rail …) along a run of a side, s0..s1, z0..z1, o0..o1.
   * `ext(end, atCorner)` says how far an end runs on with no cap: at a corner of the range, by the
   * depth of the same band on the next side (each then closes the other's open end); 0 where the
   * band continues or meets a body that closes it; [e] runs on by e and caps the end. When it gives
   * null the end is capped, unless another range's solid closes it.
   */
  function band(p: Part, P: Plan, a: number, b: number, z0: number, z1: number, o0: number, o1: number, faces: string, ext: (end: 0 | 1, atCorner: boolean) => number | [number] | null) {
    let A = a, B = b, caps = ''
    for (const end of [0, 1] as const) {
      const s = end ? b : a, atCorner = end ? Math.abs(b - P.L) < 1e-3 : Math.abs(a) < 1e-3
      const e = ext(end, atCorner)
      if (Array.isArray(e)) { if (end) B += e[0]; else A -= e[0]; caps += end ? '1' : '0'; continue } // run on and cap
      if (e !== null) { if (end) B += e; else A -= e; continue }
      const beyond = P.w.P(end ? s + 0.01 : s - 0.01, (z0 + z1) / 2, (o0 + o1) / 2)
      if (!inSolid(beyond, P.r)) caps += end ? '1' : '0'
    }
    wbox(p, P.w, A, B, z0, z1, o0, o1, faces)
    const c = P.w.P((A + B) / 2, (z0 + z1) / 2, (o0 + o1) / 2)
    for (const end of [0, 1]) if (caps.includes(String(end))) {
      const s = end ? B : A
      qOut(p, P.w.P(s, z0, o0), P.w.P(s, z0, o1), P.w.P(s, z1, o1), P.w.P(s, z1, o0), c)
    }
  }
  /** The side that meets side k of the same range at its start (end 0) or end (end 1), and where along it. */
  const nextSide = (plans: Plan[], P: Plan, end: 0 | 1) => (end ? { Q: plans[(P.k + 1) % 4], s: 0.001 } : { Q: plans[(P.k + 3) % 4], s: plans[(P.k + 3) % 4].L - 0.001 })

  for (const r of mine) {
    const zt = zTop(r)
    const plans = [0, 1, 2, 3].map((k) => plan(r, k))
    const ringPts = (z: number): V3[] => plans.flatMap((P) => P.bps.slice(0, -1).map((s) => P.w.P(s, z, 0)))
    const cx = (r.x0 + r.x1) / 2, cy = (r.y0 + r.y1) / 2

    // walls: only where no other range stands against them; a side shared with a lower range starts at that range's top
    for (const P of plans) {
      const sd = P.sd
      P.segs.forEach((g, i) => {
        if (g.h >= zt - 0.01) return
        const mat = sd?.kind === 'brick' && g.a >= P.s0 - 1e-3 && g.b <= P.s1 + 1e-3 ? brick : stone
        // vertices where a neighbouring piece's foot (or a lower range continuing this wall) meets this one's edges
        const extra = (s: number, nb: number | undefined) => {
          const zs = new Set<number>()
          if (nb !== undefined && nb > g.h + 0.01 && nb < zt - 0.01) zs.add(nb)
          for (const q of mine) if (q !== r) {
            const zq = zTop(q)
            if (zq <= g.h + 0.01 || zq >= zt - 0.01) continue
            const pt = P.w.P(s, 0, 0), pin = P.w.P(s, 0, -0.01)
            const touches = (x: number, y: number) => x >= q.x0 - 0.02 && x <= q.x1 + 0.02 && y >= q.y0 - 0.02 && y <= q.y1 + 0.02
            // q's wall in this plane continues past this end
            if (touches(pt[0], pt[1]) && touches(pin[0], pin[1]) && !(pt[0] > q.x0 + 0.02 && pt[0] < q.x1 - 0.02 && pt[1] > q.y0 + 0.02 && pt[1] < q.y1 - 0.02)) zs.add(zq)
          }
          return [...zs].sort((a, b) => a - b)
        }
        if (mat === brick && !detail) {
          // the low model's brick fronts: stone piers, brick, and a stone strip behind each column of windows
          // (standing in for their frames), all in the wall's own plane
          const cuts = [g.a, g.b]
          for (let j = 0; j <= P.n; j++) for (const e of [-0.35, 0.35, P.p / 2 - 1.0, P.p / 2 + 1.0]) { const c = P.s0 + j * P.p + e; if (c > g.a + 1e-3 && c < g.b - 1e-3) cuts.push(c) }
          cuts.sort((x, y) => x - y)
          for (let j = 0; j < cuts.length - 1; j++) {
            const m = (cuts[j] + cuts[j + 1]) / 2, d = Math.abs(((m - P.s0 + P.p / 2) % P.p) - P.p / 2), pier = d < 0.35 || d > P.p / 2 - 1.0
            polyOut(pier ? stone : brick, [P.w.P(cuts[j], g.h, 0), P.w.P(cuts[j + 1], g.h, 0), P.w.P(cuts[j + 1], zt, 0), P.w.P(cuts[j], zt, 0)], P.w.P(m, zt / 2, -1))
          }
          return
        }
        const R = extra(g.b, P.segs[i + 1]?.h), Lf = extra(g.a, P.segs[i - 1]?.h)
        const pts: XY[] = [[g.a, g.h], [g.b, g.h], ...R.map((z) => [g.b, z] as XY), [g.b, zt], [g.a, zt], ...Lf.reverse().map((z) => [g.a, z] as XY)]
        polyOut(mat, pts.map(([s, z]) => P.w.P(s, z, 0)), P.w.P((g.a + g.b) / 2, (g.h + zt) / 2, -1))
      })
    }
    // a flat top on the garden, Gabriel and town ranges, broken wherever a neighbour's corner meets its edge;
    // on the garden and Gabriel ranges only the ring round the zinc roof, which closes the rest
    if (r.type === 'T') polyOut(stone, ringPts(zt), [cx, cy, zt - 1])
    if (r.type === 'G' || r.type === 'N') for (const P of plans) {
      const out = P.bps.map((s) => P.w.P(s, zt, 0))
      polyOut(stone, [...out, P.w.P(P.L - 2, zt, -2), P.w.P(2, zt, -2)], [cx, cy, zt - 1])
    }

    // roofs
    if (r.type === 'G' || r.type === 'N') hipRoof(zinc, r.x0 + 2.0, r.x1 - 2.0, r.y0 + 2.0, r.y1 - 2.0, zt, 0.8) // on the ring's inner edge, no stone under it
    if (r.type === 'T') hipRoof(zinc, r.x0 + 0.5, r.x1 - 0.5, r.y0 + 0.5, r.y1 - 0.5, zt, 1.8)
    if (r.type === 'S') hipRoof(slate, r.x0, r.x1, r.y0, r.y1, zt, 8.0)
    if (r.type === 'P') hipRoof(slate, r.x0, r.x1, r.y0, r.y1, zt, 11.5)
    if (r.type === 'O') {
      mansard(slate, r.x0, r.x1, r.y0, r.y1, zt, 6.3, 2.3, 1.2)
      // the gilded crest along the break of the mansard, its foot sunk into the steep slope
      const i1 = 2.3, zc = zt + 6.3
      const cx0 = r.x0 + i1, cx1 = r.x1 - i1, cy0 = r.y0 + i1, cy1 = r.y1 - i1
      for (const w of [wall([cx0, cy0], [cx1, cy0]), wall([cx1, cy0], [cx1, cy1]), wall([cx1, cy1], [cx0, cy1]), wall([cx0, cy1], [cx0, cy0])])
        wbox(gilt, w, -0.1, w.L + 0.1, zc - 0.35, zc + (detail ? 0.9 : 0.8), -0.15, 0.1, 'ftk')
    }

    // cornices (and the attic balustrade on the garden and Gabriel ranges), only along open wall tops
    const corD = (P: Plan, s: number) => (r.type === 'O' || r.type === 'S' ? 0.35 : P.inAv(s) ? AV + 0.5 : 0.5)
    const corH = r.type === 'O' || r.type === 'S' ? 0.35 : 0.45
    for (const P of plans) {
      for (const [a, b] of runs(P, (s) => P.exposed(s))) {
        // split at the avant-corps so the deep cornice over them has its own ends
        const cuts = [...new Set([a, b, ...P.av.flatMap((v) => [v.A0, v.A1]).filter((s) => s > a + 1e-6 && s < b - 1e-6)])].sort((x, y) => x - y)
        for (let i = 0; i < cuts.length - 1; i++) {
          const sa = cuts[i], sb = cuts[i + 1], d = corD(P, (sa + sb) / 2)
          const inner = (end: 0 | 1) => (end === 0 ? sa !== a : sb !== b) // a cut inside the run
          const ext = (end: 0 | 1, atC: boolean) => {
            if (!atC) return null
            const { Q, s } = nextSide(plans, P, end)
            return Q.exposed(s) ? corD(Q, s) : null
          }
          if (d > 0.5 + 1e-6) {
            // over an avant-corps: the shallow part continues the cornice, the deep part is capped at its ends
            band(stone, P, sa, sb, zt - corH, zt, 0, 0.5, 'tb', (end, atC) => (inner(end) ? 0 : ext(end, atC)))
            band(stone, P, sa, sb, zt - corH, zt, 0.5, d, 'ftb', (end, atC) => (inner(end) ? null : ext(end, atC)))
          } else band(stone, P, sa, sb, zt - corH, zt, 0, d, 'ftb', (end, atC) => (inner(end) ? 0 : ext(end, atC)))
        }
        if (r.type === 'G' || r.type === 'N') balustrade(P, a, b, plans)
      }
      if (P.sd && !(P.sd.court && !detail)) facade(P, plans)
    }
  }

  function balustrade(P: Plan, a: number, b: number, plans: Plan[]) {
    const { w } = P, zt = P.zt
    const ext = (end: 0 | 1, atC: boolean) => { if (!atC) return null; const { Q, s } = nextSide(plans, P, end); return Q.exposed(s) ? 0.05 : null }
    if (!detail) { band(stone, P, a, b, zt, T + BAL, -0.95, 0.05, 'ftk', ext); return } // deep enough to carry the trophies
    band(stone, P, a, b, zt, zt + 0.25, -0.4, 0.05, 'ftk', ext)
    band(stone, P, a, b, T + BAL - 0.2, T + BAL, -0.4, 0.05, 'ftbk', ext)
    // posts: over the piers on the garden front (so the vases stand on them), evenly elsewhere
    let posts: number[]
    if (P.sd?.kind === 'garden') posts = Array.from({ length: P.n + 1 }, (_, i) => P.s0 + i * P.p).filter((s) => s > a - 0.3 && s < b + 0.3)
    else { const n = Math.max(1, Math.round((b - a) / 4.1)); posts = Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n) }
    for (const s of posts) wbox(stone, w, Math.max(a, s - 0.35), Math.min(b, s + 0.35), zt + 0.25, T + BAL - 0.2, -0.4, 0.05, 'fke')
    // balusters as a row of thin posts, 0.55 m apart, kept clear of the posts
    for (let s = a + 0.5; s < b - 0.3; s += 0.55) {
      if (posts.some((q) => Math.abs(s - q) < 0.5)) continue
      wbox(stone, w, s - 0.09, s + 0.09, zt + 0.25, T + BAL - 0.2, -0.25, -0.07, 'fke')
    }
  }

  function facade(P: Plan, plans: Plan[]) {
    const { w, s0, s1, n, p } = P, sd = P.sd!
    const kind = sd.kind, det = detail
    const zb = T
    const bay = (i: number) => s0 + (i + 0.5) * p
    if (kind === 'garden') {
      const inAv = P.inAv
      const atAvEdge = (s: number) => P.av.some((v) => Math.abs(s - v.A0) < 1e-6 || Math.abs(s - v.A1) < 1e-6)
      // a band along the open wall outside the avant-corps; at a corner it runs on round to the next garden side's
      const gBand = (z0: number, z1: number, d: number, faces = 'ftb') => {
        for (const [a, b] of runs(P, (s) => P.exposed(s) && !inAv(s), s0, s1))
          band(stone, P, a, b, z0, z1, 0, d, faces, (end, atC) => {
            if (!atC) return atAvEdge(end ? b : a) ? 0 : null
            const { Q, s } = nextSide(plans, P, end)
            return Q.sd?.kind === 'garden' && Q.exposed(s) && !Q.inAv(s) ? d : null
          })
      }
      // string course and the entablature
      gBand(zb + STR - 0.35, zb + STR, 0.3)
      gBand(zb + ENT - 0.55, zb + ENT, 0.45)
      // the rusticated ground floor (detail): raised courses on the piers between the arches, not under the glass
      const wg = Math.min(2.4, p * 0.6), wf = Math.min(2.5, p * 0.62)
      const piers: [number, number][] = []
      for (let i = 0; i <= n; i++) {
        const a = i === 0 ? s0 : bay(i - 1) + wg / 2, b = i === n ? s1 : bay(i) - wg / 2
        const cuts = [...new Set([a, b, ...P.av.flatMap((v) => [v.A0, v.A1]).filter((s) => s > a + 1e-6 && s < b - 1e-6)])].sort((x, y) => x - y)
        for (let j = 0; j < cuts.length - 1; j++) if (P.exposed((cuts[j] + cuts[j + 1]) / 2)) piers.push([cuts[j], cuts[j + 1]])
      }
      if (det) for (const [a, b] of piers) {
        const base = inAv((a + b) / 2) ? AV : 0
        for (const z of det ? [0.9, 1.8, 2.7, 3.6, 4.5] : [1.8, 3.6]) {
          const z0 = zb + z - (det ? 0.32 : 0.4)
          band(stone, P, a, b, z0, zb + z, base, base + 0.035, 'ft', (end, atC) => {
            const s = end ? b : a
            if (atAvEdge(s) && base === 0) return 0 // against the avant-corps' end
            if (!atC) return null
            const { Q, s: qs } = nextSide(plans, P, end)
            return Q.sd?.kind === 'garden' && Q.exposed(qs) && !Q.inAv(qs) && base === 0 ? 0.035 : null
          })
        }
      }
      // avant-corps: a projecting stone body; free-standing columns on a ledge in front of each pier, under a
      // projecting entablature, and a statue or trophy over each column on the balustrade
      for (const v of P.av) {
        if (!P.exposed((v.A0 + v.A1) / 2)) continue
        wbox(stone, w, v.A0, v.A1, 0, zb + COR - 0.45, 0, AV, 'fe')
        wbox(stone, w, v.A0, v.A1, zb + STR - 0.35, zb + STR, AV, AV + 1.15, 'ftbe')
        wbox(stone, w, v.A0, v.A1, zb + ENT - 1.1, zb + ENT, AV, AV + 1.2, 'ftbe')
        for (let sp = v.a; sp < v.b + 1e-6; sp += p) {
          const sc = Math.min(s1 - 0.5, Math.max(s0 + 0.5, sp))
          const c = w.P(sc, 0, AV + 0.65)
          if (det) lathe(stone, c[0], c[1], [[0.48, zb + STR], [0.4, zb + STR + 0.4], [0.37, zb + ENT - 1.5], [0.52, zb + ENT - 1.1], [0, zb + ENT - 1.1]], 10)
          else lathe(stone, c[0], c[1], [[0.42, zb + STR], [0.42, zb + ENT - 1.1]], 5)
          const t = w.P(Math.min(s1 - 0.6, Math.max(s0 + 0.6, sp)), 0, -0.05)
          if (det) { vase(stone, t[0], t[1], zb + BAL + 0.15, 1.5, 8); box(stone, t[0] - 0.6, t[0] + 0.6, t[1] - 0.6, t[1] + 0.6, zb + BAL - 1.0, zb + BAL + 0.15, 'tsnew') }
          else { const t2 = w.P(Math.min(s1 - 0.8, Math.max(s0 + 0.8, sp)), 0, 0.62); trophyLow(stone, t2[0], t2[1], zb + COR, 1.7) } // low: on the deep cornice, against the balustrade
        }
      }
      for (let i = 0; i < n; i++) {
        const s = bay(i)
        if (!P.exposed(s)) continue
        const o = inAv(s) ? AV + 0.06 : 0.06
        wpoly(win, w, arched(s, wg, zb + 0.2, zb + 5.3, seg), o)
        wpoly(win, w, arched(s, wf, zb + 6.9, zb + 13.3, det ? seg : which === 'main' ? 3 : 4), o)
        wpoly(win, w, rectS(s, 1.6, zb + 15.1, zb + 17.5), o)
        if (det) {
          // keystones, the first floor's sill band
          wbox(stone, w, s - 0.3, s + 0.3, zb + 4.6, zb + 5.6, o - 0.06, o + 0.14, 'ftbe')
          wbox(stone, w, s - 1.45, s + 1.45, zb + 6.7, zb + 6.9, o - 0.06, o + 0.2, 'ftbe')
        }
      }
      // vases and trophies along the rest of the balustrade, over the piers
      const every = which === 'main' ? 3 : 4
      for (let i = 0; i <= n; i += det ? 2 : every) {
        const s = s0 + i * p
        if (inAv(s) || !P.exposed(Math.min(s1 - 0.01, Math.max(s0 + 0.01, s)))) continue
        const c = w.P(Math.min(s1 - 0.55, Math.max(s0 + 0.55, s)), 0, det ? -0.175 : -0.45)
        if (det) vase(stone, c[0], c[1], zb + BAL, 1.1, 6)
        else trophyLow(stone, c[0], c[1], zb + BAL, 1.1)
      }
    } else if (kind === 'town' || kind === 'gabriel' || kind === 'service') {
      const rows: [number, number][] = kind === 'service' ? [[0.6, 4.6], [6.4, 11.4]] : [[0.8, 4.8], [7.2, 12.4], [15.0, 17.2]]
      if (sd.low) rows.unshift([-4.0, -1.2])
      const gab = kind === 'gabriel' && w.L > 30 && Math.abs(w.n[0]) > 0.9
      const ga = w.L / 2 - 7, gb = w.L / 2 + 7
      if (kind !== 'service')
        for (const [a, b] of runs(P, (s) => P.exposed(s), s0, s1))
          band(stone, P, a, b, zb + ENT - 0.5, zb + ENT, 0, 0.3, 'ftb', (end, atC) => {
            if (!atC) return null
            const { Q, s } = nextSide(plans, P, end)
            return Q.sd && Q.sd.kind !== 'service' && Q.sd.kind !== 'garden' && Q.sd.kind !== 'brick' && Q.exposed(s) && !(Q.sd.court && !detail) ? 0.3 : null
          })
      for (let i = 0; i < n; i++) {
        const s = bay(i)
        if (!P.exposed(s) || (gab && s > ga && s < gb)) continue
        for (const [a, b] of rows) wpoly(win, w, rectS(s, 1.6, zb + a, zb + b), 0.06)
      }
      if (kind === 'service') {
        // dormers on the slate roof (on the slope, clear of the hips) and brick chimneys
        const r = P.r, half = Math.min(r.x1 - r.x0, r.y1 - r.y0) / 2, kk = 8.0 / half, zr = zb + 13.5
        const roofAt = (x: number, y: number) => zr + kk * Math.max(0, Math.min(x - r.x0, r.x1 - x, y - r.y0, r.y1 - y))
        for (let i = 0; i < n; i += det ? 1 : 2) {
          const s = bay(i)
          if (det && dormerAt(slate, w, s, 0.8, -0.6, zb + 16.4, zr, kk)) wpoly(win, w, rectS(s, 1.0, zb + 14.3, zb + 15.8), -0.54)
          if (i % 4 === 1 && w.L > 20) {
            const c = w.P(s, 0, -4.0)
            const foot = Math.min(...[[-0.6, -0.6], [0.6, -0.6], [0.6, 0.6], [-0.6, 0.6]].map(([dx, dy]) => roofAt(c[0] + dx, c[1] + dy))) - 0.05
            box(brick, c[0] - 0.6, c[0] + 0.6, c[1] - 0.6, c[1] + 0.6, foot, zb + 23.5, 'tsnew')
          }
        }
      }
      if (gab) {
        // the Gabriel wing's east front: a pedimented centre, its columns on a ledge carrying an entablature
        const a = ga, b = gb
        wbox(stone, w, a, b, 0, zb + COR, 0, 0.7, 'fe')
        const A = w.P(a, zb + COR, 0.7), B = w.P(b, zb + COR, 0.7), C = w.P(w.L / 2, zb + COR + 4.2, 0.7)
        const A2 = w.P(a, zb + COR, -2), B2 = w.P(b, zb + COR, -2), C2 = w.P(w.L / 2, zb + COR + 4.2, -2)
        tOut(stone, A, B, C, w.P(w.L / 2, zb + COR + 1, -1)); tOut(stone, A2, B2, C2, w.P(w.L / 2, zb + COR + 1, 0))
        qOut(zinc, A, C, C2, A2, w.P(w.L / 2, zb + COR, -0.6)); qOut(zinc, B, C, C2, B2, w.P(w.L / 2, zb + COR, -0.6))
        if (det) {
          wbox(stone, w, a, b, zb + STR - 0.35, zb + STR, 0.7, 1.95, 'ftbe')
          wbox(stone, w, a, b, zb + ENT - 0.5, zb + ENT, 0.7, 1.95, 'ftbe')
          for (let i = 0; i < 6; i++) { const c = w.P(a + 1 + (i * (b - a - 2)) / 5, 0, 1.35); lathe(stone, c[0], c[1], [[0.55, zb + STR], [0.45, zb + STR + 0.4], [0.42, zb + ENT - 0.9], [0.6, zb + ENT - 0.5], [0, zb + ENT - 0.5]], 10) }
        }
      }
    } else if (kind === 'brick') {
      // brick walls framed in stone: stone piers between the bays, standing 0.18 m proud, a stone plinth and
      // top band (in the low model the piers are strips in the wall's plane), and flat stone frames round
      // the windows (no panels stacked under the glass)
      const zt = zb + 12.8, pav = sd.pavilion
      // behind the clock pavilion: what lies wholly within its width is left out
      const behind = (a: number, b: number) => pav !== undefined && a >= pav[0] - 1e-3 && b <= pav[1] + 1e-3
      const bExt = (end: 0 | 1, atC: boolean) => { if (!atC) return null; const { Q, s } = nextSide(plans, P, end); return Q.sd?.kind === 'brick' && Q.exposed(s) ? 0.18 : null }
      if (det) for (const [a, b] of runs(P, (s) => P.exposed(s) && !behind(s, s), s0, s1)) {
        band(stone, P, a, b, 0, zb + 0.2, 0, 0.18, 'ft', bExt)
        band(stone, P, a, b, zt - 0.7, zt - 0.35, 0, 0.18, 'fb', bExt)
      }
      if (det) for (let i = 0; i <= n; i++) {
        const s = s0 + i * p
        if (!P.exposed(Math.min(s1 - 0.01, Math.max(s0 + 0.01, s))) || behind(s - 0.35, s + 0.35)) continue
        wbox(stone, w, Math.max(s0, s - 0.35), Math.min(s1, s + 0.35), zb + 0.2, zt - 0.7, 0, 0.18, 'fe')
      }
      const i1 = 2.3, km = 6.3 / i1
      for (let i = 0; i < n; i++) {
        const s = bay(i)
        if (!P.exposed(s)) continue
        if (!behind(s - 1.1, s + 1.1)) for (const [z0, z1] of [[0.4, 4.8], [6.2, 11.4]]) {
          // a flat stone frame round the glass, in the glass's own plane (not a panel under it)
          if (det) wring(stone, w, rectS(s, 2.2, zb + Math.max(0.2, z0 - 0.25), zb + z1 + 0.25), rectS(s, 1.6, zb + z0, zb + z1), 0.06) // on the plinth
          wpoly(win, w, rectS(s, 1.6, zb + z0, zb + z1), 0.06)
        }
        if (det && !behind(s - 0.8, s + 0.8)) wbox(gilt, w, s - 0.8, s + 0.8, zb + 6.2, zb + 7.2, 0.06, 0.3, 'ftbe')
        // gilt-framed oval dormers (oeils-de-boeuf) on the mansard, every other bay in the low model
        const oF = -1.2 / km
        if ((i % 2 === 0 || det) && dormerAt(slate, w, s, 1.2, oF, zt + 4.0, zt, km, det)) {
          if (det) {
            wring(gilt, w, ngonS(s, zt + 2.6, 1.15, 1.35, 12, Math.PI / 2), ngonS(s, zt + 2.6, 0.6, 0.78, 12, Math.PI / 2), oF + 0.06)
            wpoly(win, w, ngonS(s, zt + 2.6, 0.6, 0.78, 12, Math.PI / 2), oF + 0.06)
          } else wpoly(gilt, w, ngonS(s, zt + 2.6, 1.15, 1.35, 6, Math.PI / 2), oF + 0.06) // the low model draws the gilt oval alone
        }
        // gilt vases on the crest at the break of the mansard
        const sv = s0 + i * p
        if (det && sv > i1 + 0.3 && sv < w.L - i1 - 0.3) { const c = w.P(sv, 0, -i1 - 0.025); vase(gilt, c[0], c[1], zt + 6.3 + 0.9, 0.5, 6) }
      }
      // the balustrade in front of the mansard (its back is inside the roof)
      for (const [a, b] of runs(P, (s) => P.exposed(s), s0, s1))
        band(stone, P, a, b, zt, zt + 1.0, -0.4, 0.05, 'ft', (end, atC) => {
          if (!atC) return null
          const { Q, s } = nextSide(plans, P, end)
          // round a corner onto a plain wall it stands capped on that wall's cornice, clear of the wall's plane
          return Q.exposed(s) ? (Q.sd?.kind === 'brick' ? 0.05 : [0.05]) : null
        })
      if (pav) {
        // the clock pavilion: three arched windows over the gilded balcony on red marble columns, the clock group above
        const [a, b] = pav
        wbox(stone, w, a, b, 0, zb + 17.4, 0, 0.8, 'ftbe')
        wbox(stone, w, a, b, zt, zb + 17.4, 0, 0.8, 'k') // its back, above the mansard's foot
        for (let j = 0; j < 3; j++) {
          const s = a + 2.1 + (j * (b - a - 4.2)) / 2
          wpoly(win, w, arched(s, 2.0, zb + 6.6, zb + 11.6, seg), 0.86)
          wpoly(win, w, rectS(s, 1.6, zb + 13.4, zb + 16.0), 0.86)
          wpoly(win, w, rectS(s, 1.7, zb + 0.4, zb + 4.6), 0.86)
        }
        wbox(gilt, w, a + 0.4, b - 0.4, zb + 5.3, zb + 6.5, 1.0, 2.3, 'ftbe')
        wbox(stone, w, a + 0.4, b - 0.4, zb + 4.8, zb + 5.3, 0.8, 2.3, 'ftbe')
        const nc = det ? 8 : 4
        for (let j = 0; j < nc; j++) {
          const s = a + 1.0 + (j * (b - a - 2.0)) / (nc - 1), c = w.P(s, 0, 1.9)
          if (det) lathe(brick, c[0], c[1], [[0.3, zb], [0.26, zb + 4.8], [0, zb + 4.8]], 8)
          else wbox(brick, w, s - 0.25, s + 0.25, zb, zb + 4.8, 1.65, 2.15, 'fe')
        }
        // the clock group: a stone mass, a stone slab with the gilt clock face, gilt crowns
        wbox(stone, w, a + 1.2, b - 1.2, zb + 17.4, zb + 19.2, 0.1, 0.7, 'ftbek')
        const m = (a + b) / 2, tz: XY[] = [[m - 3.6, zb + 19.2], [m + 3.6, zb + 19.2], [m + 1.5, zb + 22.2], [m - 1.5, zb + 22.2]]
        const cS = w.P(m, zb + 20.5, 0.4)
        polyOut(stone, tz.map(([s, z]) => w.P(s, z, 0.5)), cS); polyOut(stone, tz.map(([s, z]) => w.P(s, z, 0.3)), cS)
        for (let i = 0; i < 4; i++) { const [s, z] = tz[i], [s2, z2] = tz[(i + 1) % 4]; if (i === 0) continue; qOut(stone, w.P(s, z, 0.3), w.P(s2, z2, 0.3), w.P(s2, z2, 0.5), w.P(s, z, 0.5), cS) }
        wpoly(gilt, w, ngonS(m, zb + 20.2, 1.2, 1.2, det ? 16 : 8), 0.56)
      }
    }
  }

  // ---------------------------------------------------------------- the Royal Chapel
  if (which === 'main') {
    // OSM's chapel starts at x 12.2; its west wall is carried to the north wing's court wall (x 11.4), which it abuts
    const x0 = 11.4, x1 = 44.7, y0 = 66.5, y1 = 88.4, yc = (y0 + y1) / 2, R = (y1 - y0) / 2
    const zw = T + 27, zr = T + 41
    const nA = detail ? 10 : 6 // apse segments over the half circle
    const apse: XY[] = Array.from({ length: nA + 1 }, (_, i) => { const t = -Math.PI / 2 + (i / nA) * Math.PI; return [x1 + R * Math.cos(t), yc + R * Math.sin(t)] as XY })
    const ring: XY[] = [[x0, y0], ...apse, [x0, y1]]
    prism(stone, ring, 0, zw, false)
    // roof: two slopes along x, a half cone over the apse, hipped over a stone pediment at the west end
    const c: V3 = [28, yc, zw]
    const xr = 12.2 + 7
    qOut(slate, [x0, y0, zw], [x1, y0, zw], [x1, yc, zr], [xr, yc, zr], c)
    qOut(slate, [x0, y1, zw], [x1, y1, zw], [x1, yc, zr], [xr, yc, zr], c)
    tOut(slate, [x0, y0, zw], [x0, y1, zw], [xr, yc, zr], c)
    for (let i = 0; i < nA; i++) tOut(slate, [apse[i][0], apse[i][1], zw], [apse[i + 1][0], apse[i + 1][1], zw], [x1, yc, zr], c)
    {
      const w = wall([x0, y1], [x0, y0]), m = w.L / 2, kk = (zr - zw) / (xr - x0)
      wbox(stone, w, m - 6, m + 6, zw - 2, zw + 0.2, 0, 0.6, 'ftbe')
      // the pediment and its slate cover, run back until they meet the hipped roof
      const oB = -(5.2 / kk) - 0.2
      tOut(stone, w.P(m - 6, zw + 0.2, 0.6), w.P(m + 6, zw + 0.2, 0.6), w.P(m, zw + 5.2, 0.6), w.P(m, zw, -3))
      qOut(slate, w.P(m - 6, zw + 0.2, 0.6), w.P(m, zw + 5.2, 0.6), w.P(m, zw + 5.2, oB), w.P(m - 6, zw + 0.2, oB), w.P(m, zw, -2))
      qOut(slate, w.P(m + 6, zw + 0.2, 0.6), w.P(m, zw + 5.2, 0.6), w.P(m, zw + 5.2, oB), w.P(m + 6, zw + 0.2, oB), w.P(m, zw, -2))
      wpoly(gilt, w, ngonS(m, zw + 1.9, 1.0, 1.0, detail ? 12 : 6), 0.66)
    }
    // the gilded ridge and a gilt finial cross over the apse
    box(gilt, xr - 0.4, x1, yc - 0.3, yc + 0.3, zr - 0.2, zr + (detail ? 1.2 : 1.0), detail ? 'tsnew' : 'tsne')
    lathe(gilt, x1, yc, [[0.5, zr], [0.35, zr + 1.5], [0.1, zr + 3.2], [0, zr + 3.4]], detail ? 8 : 4)
    // a cornice mitred round the whole top (the west end stands above the wing's roof), a balustrade round all but the west end
    {
      const n = ring.length
      const nrm = (i: number): XY => { const a = ring[i], b = ring[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / L, -(b[0] - a[0]) / L] }
      const off = (i: number, o: number): XY => {
        const nb = nrm(i), na = nrm((i + n - 1) % n)
        const sx = na[0] + nb[0], sy = na[1] + nb[1], d = 1 + na[0] * nb[0] + na[1] * nb[1]
        return [ring[i][0] + (sx * o) / d, ring[i][1] + (sy * o) / d]
      }
      const P3 = (q: XY, z: number): V3 => [q[0], q[1], z]
      const c0: V3 = [28, yc, zw - 0.3]
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, a0 = ring[i], b0 = ring[j], a1 = off(i, 0.5), b1 = off(j, 0.5)
        qOut(stone, P3(a1, zw - 0.6), P3(b1, zw - 0.6), P3(b1, zw), P3(a1, zw), c0)
        qOut(stone, P3(a0, zw), P3(b0, zw), P3(b1, zw), P3(a1, zw), [28, yc, zw - 5])
        qOut(stone, P3(a0, zw - 0.6), P3(b0, zw - 0.6), P3(b1, zw - 0.6), P3(a1, zw - 0.6), [28, yc, zw + 5])
      }
      // balustrade from (x0, y0) round the apse to (x0, y1): an open band with square ends
      const pt = (i: number, o: number): XY => (i === 0 ? [ring[0][0], ring[0][1] - o] : i === n - 1 ? [ring[n - 1][0], ring[n - 1][1] + o] : off(i, o))
      const zb0 = zw, zb1 = zw + 1.1
      for (let i = 0; i < n - 1; i++) {
        const A = pt(i, 0.1), B = pt(i + 1, 0.1), Ai = pt(i, -0.35), Bi = pt(i + 1, -0.35)
        const mi: V3 = [(Ai[0] + Bi[0]) / 2, (Ai[1] + Bi[1]) / 2, zb0 + 0.5], mo: V3 = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, zb0 + 0.5]
        qOut(stone, P3(A, zb0), P3(B, zb0), P3(B, zb1), P3(A, zb1), mi)
        qOut(stone, P3(Ai, zb0), P3(Bi, zb0), P3(Bi, zb1), P3(Ai, zb1), mo)
        qOut(stone, P3(Ai, zb1), P3(Bi, zb1), P3(B, zb1), P3(A, zb1), [(mi[0] + mo[0]) / 2, (mi[1] + mo[1]) / 2, zb0])
      }
      for (const i of [0, n - 1]) { const A = pt(i, 0.1), Ai = pt(i, -0.35); qOut(stone, P3(A, zb0), P3(Ai, zb0), P3(Ai, zb1), P3(A, zb1), [ring[i][0] + 1, ring[i][1] + (i ? -1 : 1), zw]) }
    }
    // buttresses with statues on pedestals at the balustrade, two tiers of arched windows
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length]
      if (a[0] === x0 && b[0] === x0) continue // the west end abuts the north wing
      const w = wall(a, b)
      // the long walls keep their bays where they were on OSM's 12.2 m start
      const cut = i === 0 || i === ring.length - 2 ? 12.2 - x0 : 0, st = i === 0 ? cut : 0
      const nn = Math.max(1, Math.round((w.L - cut) / 5.4)), pp = (w.L - cut) / nn
      for (let k = 0; k < nn; k++) {
        const s = st + (k + 0.5) * pp
        const wu = Math.min(3.4, pp - 1.6), wl = Math.min(2.6, pp - 1.9)
        wpoly(win, w, arched(s, wl, T + 1.5, T + 9.5, seg), 0.06)
        wpoly(win, w, arched(s, wu, T + 12.0, T + 24.5, seg), 0.06)
      }
      for (let k = 0; k <= nn; k++) {
        if ((k === 0 || k === nn) && w.L > 15) continue
        const s = st + k * pp
        wbox(stone, w, s - 0.6, s + 0.6, 0, zw - 0.6, 0, 1.2, 'fte')
        if (!detail && k % 2 !== 0) continue
        wbox(stone, w, s - 0.55, s + 0.55, zw - 0.6, zw + 1.25, -0.35, 0.75, 'fte')
        const cc = w.P(s, 0, 0.2)
        if (detail) vase(stone, cc[0], cc[1], zw + 1.25, 1.0, 8)
        else trophyLow(stone, cc[0], cc[1], zw + 1.25, 1.0)
      }
    }
    // dormers in gilt frames on the chapel roof (detail), standing on the slope; the sacristy on the north
    if (detail) {
      const kk = (zr - zw) / R
      for (const south of [true, false]) for (let k = 0; k < 4; k++) {
        const xx = 12.2 + 6 + k * 8, zz = zw + 4.5
        const w = south ? wall([xx - 1, y0], [xx + 1, y0]) : wall([xx + 1, y1], [xx - 1, y1])
        const oF = -(zz - 1.5 - zw) / kk
        roofDormer(slate, w, 1, 0.9, oF, zz + 1.6, zw, kk)
        wring(gilt, w, arched(1, 1.8, zz - 1.4, zz + 1.6, 6), arched(1, 1.1, zz - 1.0, zz + 1.1, 6), oF + 0.06)
        wpoly(win, w, arched(1, 1.1, zz - 1.0, zz + 1.1, 6), oF + 0.06)
      }
    }
    box(stone, 25.6, 32.3, 88.4, 94.9, 0, T + 9, 'tnew')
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
