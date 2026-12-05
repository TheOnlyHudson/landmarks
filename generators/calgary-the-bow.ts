/**
 * The Bow, Calgary: procedural, CC0-1.0.
 * bun generators/calgary-the-bow.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/calgary-the-bow.glb: the low model;
 * - models/calgary-the-bow.detail.glb, drawn from zoom 16: rounder arcs,
 *   square diagrid members, the curtain wall's vertical mullion lines at
 *   the diagrid nodes and the tips' vertical fins.
 *
 * Map frame: x east, y north, z up, metres, built turned to bearing 27.5:
 * the crescent's axis of symmetry (from the centre of the concave arc to
 * the centre of the convex one) points to local +y, the convex face to
 * local north (true NNE), the concave, south-facing atrium face to local
 * south. Origin: the centroid of the OSM outline way/127741499; y = 0 the
 * lowest map ground under it (Mapterhorn z15: flat to 1 m).
 *
 * 2012, Foster + Partners with Zeidler; a crescent tower with an external
 * steel diagrid, triangles six storeys high, and three sky gardens in the
 * concave atrium. 58 storeys.
 *
 * Measured (OSM outline, circles fitted by least squares, residuals under
 * 2 m): convex face a circle r 48.1 m, centre 18.5 m behind the origin;
 * concave face a circle r 39.3 m, centre 52.9 m behind it; the two arms
 * end in rounded tips r 7.6 m tangent to the convex arc; the concave
 * diagrid face ends 30 m either side of the axis, with a notch to the tip.
 * The outline is symmetric about the axis to about a metre.
 *
 * Published (Wikipedia "The Bow (skyscraper)"): roof 236 m (also given
 * as 237 m); 58 storeys; three sky gardens about every 18 floors; Foster +
 * Partners describe the diagrid triangles as six storeys tall.
 *
 * Estimated from photos:
 * - ten diagrid modules of 23.6 m (the 2024 east view: ten node rings
 *   above the street, equal spacing);
 * - nine triangle bases round the convex face (19.6 m wide each, which
 *   gives the photo's base:height of about 0.8), four across the concave
 *   face (17 m), with a node on the axis on alternate rings (2022 view
 *   from 6 Ave and Centre St);
 * - members drawn 1.8 m wide (1.5 m in the detail model), bolder than the
 *   real ones so the frame reads at phone size; pale grey-white, standing
 *   0.65 m proud of the glass;
 * - the tips: plain glass with close vertical fins, no diagrid, full height.
 * - colours: glass a deep blue-grey (window), diagrid a pale cool white.
 *
 * Night: the office floors are lit (window); the diagrid is unlit.
 *
 * Photos (Wikimedia Commons, EVIDENCE):
 * - The Bow, Calgary, east view 20240819 1.jpg, DXR, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:The_Bow,_Calgary,_east_view_20240819_1.jpg
 * - Calgary AB Downtown Skyscraper The-Bow 6-Avenue-S Centre-Street-S 2022-09-26.jpg,
 *   Milan Suvajac, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Calgary_AB_Downtown_Skyscraper_The-Bow_6-Avenue-S_Centre-Street-S_2022-09-26.jpg
 * - South view of Brookfield Place, Telus Sky and The Bow, from Calgary Tower 20240819 1.jpg,
 *   DXR, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:South_view_of_Brookfield_Place,_Telus_Sky_and_The_Bow,_from_Calgary_Tower_20240819_1.jpg
 * - The Bow in Calgary.jpg, Florian Fuchs, CC BY 3.0
 *   https://commons.wikimedia.org/wiki/File:The_Bow_in_Calgary.jpg
 * OSM: way/127741499 (height 236, 58 levels). No lidar in Canada.
 *
 * Doubts: the module count and triangle widths are counted from photos,
 * not drawings; the bottom module may be taller than the rest; the ground
 * floor (lobby glazing) is drawn as plain glazing; the two entrance
 * canopies on the atrium face (way/1518771027, way/1518771028) are drawn
 * from their OSM shapes at an estimated 7 m.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, type XY } from './chi-aon-center'

const ID = 'calgary-the-bow'
const BEARING = 27.5
const H = 236
const MODULES = 10

// Plan (see header).
const CO: XY = [0, -18.5], RO = 48.1
const CI: XY = [0, -52.9], RI = 39.3
const TIP_R = 7.6
const TIP_E: XY = [40.3, -21.5], TIP_W: XY = [-40.3, -21.5]
const A_OUT0 = Math.atan2(TIP_E[1] - CO[1], TIP_E[0] - CO[0]) // about -4.3 deg
const A_OUT1 = Math.PI - A_OUT0
const X_IN = 30
// The concave face's ends on the inner circle, west and east.
const A_IN_W = Math.PI - Math.acos(X_IN / RI)
const A_IN_E = Math.acos(X_IN / RI)


/**
 * A facade member from A to B lying on a wall whose outward normal is
 * `out`: w wide, standing h proud of its centre line's back plane. The
 * back (against the glass) is left open. With `bevel`, the two outer
 * edges are chamfered, so the member catches a highlight.
 */
function member(p: Part, A: V3, B: V3, w: number, h: number, out: V3, bevel = 0, caps = false) {
  const d = norm(subv(B, A))
  let u = norm(crs(d, out))
  const v = norm(crs(u, d)) // outward, perpendicular to the member
  const at = (c: V3, su: number, sv: number): V3 => [c[0] + u[0] * su + v[0] * sv, c[1] + u[1] * su + v[1] * sv, c[2] + u[2] * su + v[2] * sv]
  const hw = w / 2, b = Math.min(bevel, hw * 0.6, h * 0.6)
  // Section from the left back corner round the outside to the right back corner.
  const sec: [number, number][] = b > 0
    ? [[-hw, -h / 2], [-hw, h / 2 - b], [-hw + b, h / 2], [hw - b, h / 2], [hw, h / 2 - b], [hw, -h / 2]]
    : [[-hw, -h / 2], [-hw, h / 2], [hw, h / 2], [hw, -h / 2]]
  for (let i = 0; i < sec.length - 1; i++) {
    const [a0, a1] = sec[i], [b0, b1] = sec[i + 1]
    p.quad(at(A, a0, a1), at(A, b0, b1), at(B, b0, b1), at(B, a0, a1))
  }
  if (caps) {
    for (const [C, sgn] of [[A, -1], [B, 1]] as [V3, number][]) {
      const pts = sec.map(([x, y]) => at(C, x, y))
      for (let i = 1; i < pts.length - 1; i++) sgn > 0 ? p.tri(pts[0], pts[i + 1], pts[i]) : p.tri(pts[0], pts[i], pts[i + 1])
    }
  }
}
const subv = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const norm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

type Lod = { arcSeg: number; tipSeg: number; detail: boolean; w: number }
const LOW: Lod = { arcSeg: 36, tipSeg: 8, detail: false, w: 1.8 }
const DETAIL: Lod = { arcSeg: 216, tipSeg: 24, detail: true, w: 1.5 }

const P = (c: XY, r: number, a: number): XY => [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]

function plan(L: Lod) {
  // Counter-clockwise: convex arc east to west, west tip, inner arc west to east, east tip.
  const outer: XY[] = [], tipW: XY[] = [], inner: XY[] = [], tipE: XY[] = []
  for (let i = 0; i <= L.arcSeg; i++) outer.push(P(CO, RO, A_OUT0 + (A_OUT1 - A_OUT0) * i / L.arcSeg))
  const tw0 = A_OUT1, tw1 = (300 * Math.PI) / 180
  for (let i = 1; i <= L.tipSeg; i++) tipW.push(P(TIP_W, TIP_R, tw0 + (tw1 - tw0) * i / L.tipSeg))
  const n = Math.round(L.arcSeg * 0.6)
  for (let i = 0; i <= n; i++) inner.push(P(CI, RI, A_IN_W + (A_IN_E - A_IN_W) * i / n))
  const te0 = (240 * Math.PI) / 180, te1 = A_OUT0 + 2 * Math.PI
  for (let i = 0; i < L.tipSeg; i++) tipE.push(P(TIP_E, TIP_R, te0 + (te1 - te0) * i / L.tipSeg))
  return { ring: [...outer, ...tipW, ...inner, ...tipE], outer, tipW, inner, tipE }
}

/** Vertical walls along an open polyline (left side is inside), z0..z1. */
function wallRun(p: Part, pts: XY[], z0: number, z1: number) {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1]
    p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  }
}

function build(L: Lod) {
  const glass = new Part(), frame = new Part(), roof = new Part(), tipGlass = new Part(), base = new Part()
  const { ring, outer, tipW, inner, tipE } = plan(L)

  // --- Envelope. The ground storey is a separate, lighter lobby glazing.
  const LOBBY = 7.5
  wallRun(glass, [...outer], LOBBY, H)
  wallRun(glass, [...inner], LOBBY, H)
  wallRun(base, [...outer], 0, LOBBY)
  wallRun(base, [...inner], 0, LOBBY)
  // Tips (with the short joins to the inner arc) in their own glass.
  const tw = [outer[outer.length - 1], ...tipW, inner[0]]
  const te = [inner[inner.length - 1], ...tipE, outer[0]]
  wallRun(tipGlass, tw, 0, H + 1.2)
  wallRun(tipGlass, te, 0, H + 1.2)
  // Roof: a parapet ring 1.2 m up, roof deck sunk inside it.
  cap(roof, ring, H)
  // Tip caps sit a little higher (the rounded ends read as towers).
  const tipCap = (pts: XY[], c: XY) => {
    const r = [...pts]
    cap(roof, r, H + 1.2)
    // Inner faces of the raised tips, down to the main roof.
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length]
      if (i === r.length - 1) tipGlass.quad([a[0], a[1], H], [b[0], b[1], H], [b[0], b[1], H + 1.2], [a[0], a[1], H + 1.2])
    }
    void c
  }
  tipCap(tw, TIP_W)
  tipCap(te, TIP_E)

  // --- The diagrid. Rings at each module, nodes every half triangle.
  const MOD = H / MODULES
  const W = L.w, D = 0.36 // member width, offset of the member's centre off the glass
  type Face = { at: (s: number) => { p: XY; n: XY }; halfSteps: number; centreParity: number }
  const convex: Face = {
    at: (s) => { const a = A_OUT0 + (A_OUT1 - A_OUT0) * s; return { p: P(CO, RO, a), n: [Math.cos(a), Math.sin(a)] } },
    halfSteps: 18, centreParity: 1,
  }
  const concave: Face = {
    at: (s) => { const a = A_IN_W + (A_IN_E - A_IN_W) * s; return { p: P(CI, RI, a), n: [-Math.cos(a), -Math.sin(a)] } },
    halfSteps: 8, centreParity: 0,
  }
  for (const f of [convex, concave]) {
    const N = f.halfSteps
    const node = (j: number, k: number, extra = 0): V3 => {
      const { p, n } = f.at(j / N)
      // Chords cut inside the arc by up to the sagitta; push them out by it.
      return [p[0] + n[0] * (D + extra), p[1] + n[1] * (D + extra), k * MOD]
    }
    const outN = (j: number): V3 => { const { n } = f.at(j / N); return [n[0], n[1], 0] }
    const sag = (len: number, r: number) => (len * len) / (8 * r)
    const r = f === convex ? RO : RI
    const segLen = (f === convex ? (A_OUT1 - A_OUT0) * RO : (A_IN_E - A_IN_W) * RI) / N
    const s1 = f === convex ? sag(segLen, r) : 0
    const zTop = (k: number) => Math.min(H - W / 2, Math.max(W / 2, k * MOD))
    for (let k = 0; k <= MODULES; k++) {
      // Ring members, chord by chord.
      for (let j = 0; j < N; j++) {
        const A = node(j, 0, s1), B = node(j + 1, 0, s1)
        A[2] = B[2] = zTop(k)
        member(frame, A, B, W, 0.6, outN(j + 0.5), L.detail ? 0.2 : 0)
      }
    }
    for (let k = 0; k < MODULES; k++) {
      for (let j = 0; j <= N; j++) {
        if ((j + k + f.centreParity + N / 2) % 2 !== 0) continue
        for (const dj of [-1, 1]) {
          const j2 = j + dj
          if (j2 < 0 || j2 > N) continue
          const A = node(j, k, s1), B = node(j2, k + 1, s1)
          A[2] = zTop(k); B[2] = zTop(k + 1)
          member(frame, A, B, W, 0.6, outN((j + j2) / 2), L.detail ? 0.2 : 0)
        }
      }
    }
    // Edge verticals where the diagrid meets the tips.
    for (const j of [0, N]) {
      const A = node(j, 0), B = node(j, 0)
      A[2] = 0; B[2] = H
      member(frame, A, B, W * 1.2, 0.6, outN(j), L.detail ? 0.2 : 0, true)
    }
    if (L.detail) {
      // Vertical mullion lines at the node columns and halfway between,
      // flush on the glass.
      for (let jj = 1; jj < 2 * N; jj++) {
        const { p, n } = f.at(jj / (2 * N))
        const A: V3 = [p[0] + n[0] * 0.08, p[1] + n[1] * 0.08, LOBBY], B: V3 = [A[0], A[1], H]
        member(frame, A, B, 0.3, 0.12, [n[0], n[1], 0])
      }
    }
  }
  // Tips: vertical fins on the rounded ends.
  if (L.detail) {
    for (const [c, a0, a1] of [[TIP_W, A_OUT1, (300 * Math.PI) / 180], [TIP_E, (240 * Math.PI) / 180, A_OUT0 + 2 * Math.PI]] as [XY, number, number][]) {
      const n = 16
      for (let i = 1; i < n; i++) {
        const a = a0 + (a1 - a0) * i / n, u: V3 = [Math.cos(a), Math.sin(a), 0]
        const A: V3 = [c[0] + u[0] * (TIP_R + 0.15), c[1] + u[1] * (TIP_R + 0.15), 0], B: V3 = [A[0], A[1], H + 1.2]
        member(frame, A, B, 0.25, 0.3, u)
      }
    }
  }

  // Entrance canopies on the concave face (OSM way/1518771027 and
  // way/1518771028, building=roof): slabs at 7-7.6 m against the lobby.
  const canopies: XY[][] = [
    [[-16.2, -17.0], [-10.3, -20.4], [-6.7, -22.5], [-4.7, -19.4], [-0.8, -13.5], [-4.2, -13.9], [-8.4, -14.3], [-11.8, -15.4]],
    [[0.2, -13.5], [3.8, -18.9], [6.2, -22.3], [7.4, -21.6], [15.4, -16.7], [11.7, -15.4], [7.8, -14.0], [3.7, -13.8]],
  ]
  for (const c of canopies) {
    cap(frame, c, 7.6)
    cap(frame, c, 7.0, false)
    for (let i = 0; i < c.length; i++) {
      const a = c[i], b = c[(i + 1) % c.length]
      frame.quad([a[0], a[1], 7.0], [b[0], b[1], 7.0], [b[0], b[1], 7.6], [a[0], a[1], 7.6])
    }
  }

  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: glass, material: PALETTE.window },
    { part: tipGlass, material: { name: 'window-2', color: 0x6f8496, roughness: 0.35 } },
    { part: frame, material: finish('bow-diagrid', 0xe8ebee, 0.6) },
    { part: base, material: { ...PALETTE.entrance, color: 0xd9dfe2 } },
    { part: roof, material: PALETTE.roof },
  ]
  return parts
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const used = parts.filter(x => x.part.triangles > 0)
  const triangles = used.reduce((t, { part }) => t + part.triangles, 0)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('The Bow', used, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: BEARING, elevation: 0, height: H + 1.2,
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(LOW), 5000, 250_000)
  await write(`${ID}.detail.glb`, build(DETAIL), 40_000, 1536 * 1024)
}
