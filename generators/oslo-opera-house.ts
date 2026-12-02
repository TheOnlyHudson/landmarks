/**
 * Oslo Opera House (Operahuset), Bjørvika — procedural, CC0-1.0, no
 * textures.
 * bun generators/oslo-opera-house.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/oslo-opera-house.glb, the low model: the white marble roof
 *   landscape as real sloped planes meeting at folds: the long south-west
 *   slope rising from the water to the plateau over the foyer, the plaza
 *   before the west glass, the north-west slope and its wedge to the water,
 *   the slope falling east to the entrance, the stage roof; the foyer's
 *   tall leaning blue-green glass under the slab edges, with slanted
 *   mullions; the bright aluminium stage tower with its relief panels, the
 *   small stage box and rooftop blocks; the east production wing in
 *   aluminium with its window bands.
 * - models/oslo-opera-house.detail.glb, drawn from zoom 16: the same, with
 *   the stage tower's woven relief as finer raised panels with depth and
 *   denser glass mullions and window bands.
 *
 * Frame: built turned to the building's long axis. The long south and
 * north edges run at 112.4° true (OSM way/810259696), so the placement
 * bearing is 22.4: +x runs east-south-east along the building (towards the
 * production wing), -x to the west tip in the fjord, -y is the fjord side
 * (south-south-west), +y the street side. Origin = area centroid of the OSM
 * outline way/810259696 (lng 10.7526853, lat 59.9074989). y = 0 is the
 * water level, the lowest ground under the footprint (Mapterhorn z15 reads
 * the west half as 0 and the quay at about 2.5 m). Elevation 0.
 *
 * Evidence
 * - OSM way/810259696 (building=civic, the outline) and its parts, in this
 *   frame: the apron way/935939345 (no height: the marble carpet that runs
 *   into the water); the foyer slope way/810259693 (skillion 20 m falling to
 *   260° true: the band that climbs from the south-west past the foyer to
 *   the north side of the roof); the north-west slope way/910589017
 *   (skillion 11 m falling to 274°); the foyer glass way/397360403 (23 m);
 *   the stage area way/397360404 (20 m); the main stage tower
 *   way/397360407 (35 m) and small stage way/397511591 (25 m); the
 *   production areas way/397360405 and way/910545060 (15 m),
 *   way/910163883 and way/910884295 (18 m), the yard way/910589016 (3 m)
 *   and its screen way/910589015 (18–23 m). © OpenStreetMap contributors.
 * - Published (Wikipedia, en and no "Operahuset i Oslo"): 207 m long,
 *   110 m wide; 54 m from the stage's floor 16 m below sea level to the
 *   ceiling over the stage (so about 38 m above the water); the foyer
 *   windows 15 m tall; the stage tower clad in white aluminium in a relief
 *   pattern by Løvaas & Wagle evoking old weaving; roof of white Carrara
 *   marble and granite. Snøhetta, opened 2008.
 * - Photos (Wikimedia Commons), each looked at beside renders:
 *   "Oslo Opera House 2023 2.jpg" (kallerna, CC BY-SA 4.0: from the west
 *     across the water: the foyer's west glass, the slopes either side,
 *     the tower over the plateau),
 *   "Oslo Opera House, December 2024.jpg" (Nurtenge, CC BY-SA 4.0),
 *   "Oslo opera house - 52473171930.jpg" (Francisco Anzola, CC BY 2.0:
 *     from the west, the slanted columns in the glass),
 *   "Oslo Opera House (Den Norske Opera & Ballett), Norway.jpg" (Christian
 *     David, CC BY-SA 4.0: from the south-west across the water),
 *   "Oslo Opera Huset, Opera House Oslo.jpg" (Bino Bose, CC BY-SA 4.0:
 *     from the west: both blades, the glass under them, the east wing),
 *   "Air opera barcode.jpg" and "Air operaen.jpg" (GAD, CC BY-SA 4.0:
 *     aerials: the roof planes, the plateau, the dark roofs over the stage
 *     and production wing),
 *   "Bjorvika Aerial.jpg" (Wilhelm Joys Andersen, CC BY-SA 2.0: aerial
 *     from the south-east),
 *   "Oslo opera house (19612578563).jpg" (Tobiasvde, CC BY-SA 2.0: at
 *     dusk, the lit foyer).
 *
 * Measured / published / estimated: plan from OSM; the roof's planes
 * are drawn from the photos and aerials over OSM's parts (OSM maps only a
 * few skillion planes): the long south-west slope from the water (0.2 m) at
 * the west tip and fjord edge, folded once, up to the plateau (23 m, OSM),
 * its south side one straight edge rising from the water to the top of the
 * foyer; the plaza in front of the west glass (0.2–3 m); the north-west
 * slope climbing to 21.5 m at the north edge, folded twice, with the low
 * wedge to the water; the slope falling east from the plateau to the main
 * entrance (to 3 m); the stage roof at 20 m. The foyer glass 15 m tall
 * (published), leaning out (its foot 1.8 m in) with slanted mullions; the
 * stage tower to 37 m (published 38 m to the stage ceiling, OSM 35 m); the
 * east wing's window bands and the rooftop blocks estimated.
 *
 * Colours: marble white (photos white with a faint warm grey, 0xeeece6);
 * the stage tower's aluminium the brightest white, 0xf7f8f8; the foyer
 * glass light blue-green (#6f9aa5–#9bb8c2 in photos) as `window-2`
 * 0x9cc6c4 (the foyer glows at night); office windows slate; the
 * production roofs grey, 0xaeb4b8.
 *
 * Doubts: the roof's planes are fitted to photos rather than surveyed, and
 * the real roof has more small folds, ramps and steps than drawn; the
 * north street side is seen only in aerials; the fjord water and the quay
 * are not modelled.
 *
 * Night: the foyer glass glows (window); the marble carries a little
 * _FLOODLIGHT on its vertical edges.
 *
 * Fix pass (2026-12, flicker): the glass under the blades' north-west edge
 * was a separate sliver solid whose glass stood 0-3 cm in front of the
 * blades' own marble walls; it is now drawn on those two solids' edges.
 * Each glass quad is split along its other diagonal, so where a leaning
 * glass runs down to its foot no triangle lies flat in the soffit; and a
 * leaning glass stops where it is 1.5 m tall (the slope reaching the water
 * at the west tip), with marble under the fascia from there, instead of
 * running on almost flat in the roof's plane. The mullions are fins with
 * their face 0.2 m proud of the glass (they were flat strips 7 cm off it,
 * crossing it where the glass twists). The ends of the recesses under the
 * leaning glass's overhang are closed.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { qf, tf, writeModel, type XY } from './prague-st-vitus-cathedral'
import { earcut } from './dc-national-cathedral'

type M = { mar: Part; alu: Part; win: Part; glass: Part; roof: Part; D: boolean }
/** Edge kinds: marble wall, glass under a marble fascia (`lean`: the glass foot set 1.8 m in), aluminium with window bands, plain aluminium. */
type Edge = 'marble' | 'glass' | 'lean' | 'alu' | 'plain'
type P3 = [number, number, number]

const area2 = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)

/**
 * A solid from the water up to a top surface through its ring's corner
 * heights: corners at different heights give real sloped planes, and a
 * ring whose corners aren't coplanar folds along its triangulation.
 * kinds[i] is the edge from pts[i] to pts[i + 1].
 */
function solid(m: M, pts: P3[], top: Part, kinds: Edge[] | Edge, foot = 0) {
  const K = (i: number): Edge => (Array.isArray(kinds) ? kinds[i] : kinds)
  const ccw = area2(pts.map((p) => [p[0], p[1]] as XY)) > 0
  const ring = ccw ? pts : [...pts].reverse()
  const kind = (i: number) => (ccw ? K(i) : K((pts.length * 2 - i - 2) % pts.length))
  for (const [i, j, k] of earcut(ring.map((p) => [p[0], p[1]] as XY))) tf(top, ring[i], ring[j], ring[k], [0, 0, 1])
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 0.05) continue
    const n: V3 = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L, 0]
    const kd = kind(i)
    const za = a[2], zb = b[2]
    if (kd === 'glass' || kd === 'lean') {
      const f = 1.1
      const fa = Math.max(foot, za - f), fb = Math.max(foot, zb - f)
      const inset = kd === 'lean' ? 1.8 : 0
      let A0: V3 = [a[0] - n[0] * inset, a[1] - n[1] * inset, foot], B0: V3 = [b[0] - n[0] * inset, b[1] - n[1] * inset, foot]
      let A1: V3 = [a[0], a[1], fa], B1: V3 = [b[0], b[1], fb]
      qf(m.mar, A1, B1, [b[0], b[1], zb], [a[0], a[1], za], n)
      // Where a leaning glass runs down to its foot (a slope reaching the water) its last metres would lie almost
      // flat in the roof's and the soffit's planes and flicker: the glass stops where it is 1.5 m tall and the
      // outer face below the fascia is marble from there on.
      const MIN = 1.5, ha = fa - foot, hb = fb - foot
      if (inset && (ha < MIN || hb < MIN)) {
        const L3 = (p: V3, q: V3, t: number): V3 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t]
        const lowB = hb < ha, tc = ha === hb ? 0 : lowB ? (ha - MIN) / (ha - hb) : (MIN - ha) / (hb - ha)
        const Ac = L3(A0, B0, Math.max(0, Math.min(1, tc))), Uc = L3(A1, B1, Math.max(0, Math.min(1, tc)))
        const Oc: V3 = [Uc[0], Uc[1], foot]
        // the marble below the fascia on the short side, and the glass's end
        if (lowB) {
          qf(m.mar, Oc, [b[0], b[1], foot], B1, Uc, n)
          if (Math.max(ha, hb) >= MIN) tf(m.mar, Ac, Oc, Uc, [B0[0] - A0[0], B0[1] - A0[1], 0])
          B0 = Ac; B1 = Uc
        } else {
          qf(m.mar, [a[0], a[1], foot], Oc, Uc, A1, n)
          if (Math.max(ha, hb) >= MIN) tf(m.mar, Ac, Oc, Uc, [A0[0] - B0[0], A0[1] - B0[1], 0])
          A0 = Ac; A1 = Uc
        }
      }
      if (Math.max(ha, hb) >= MIN || !inset) {
        tf(m.glass, A0, B0, A1, n)
        tf(m.glass, B0, B1, A1, n)
        // close the ends of the recess under the overhang, where the glass meets the outer line
        const e: V3 = [b[0] - a[0], b[1] - a[1], 0]
        if (inset && A0[0] === a[0] - n[0] * inset && A0[1] === a[1] - n[1] * inset) tf(m.mar, A0, [a[0], a[1], foot], A1, e)
        if (inset && B0[0] === b[0] - n[0] * inset && B0[1] === b[1] - n[1] * inset) tf(m.mar, B0, B1, [b[0], b[1], foot], [-e[0], -e[1], 0])
      }
      if (inset) {
        // the soffit under the overhang, and the foot below the glass
        const I0: V3 = [a[0] - n[0] * inset, a[1] - n[1] * inset, foot], I1: V3 = [b[0] - n[0] * inset, b[1] - n[1] * inset, foot]
        qf(m.mar, I0, [a[0], a[1], foot], [b[0], b[1], foot], I1, [0, 0, -1])
        qf(m.mar, [I0[0], I0[1], 0], [I1[0], I1[1], 0], I1, I0, n)
      } else if (foot > 0) qf(m.mar, [a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], foot], [a[0], a[1], foot], n)
      if (Math.max(ha, hb) >= MIN || !inset) slantedMullions(m, A0, B0, A1, B1, n)
    } else {
      const p = kd === 'alu' || kd === 'plain' ? m.alu : m.mar
      qf(p, [a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], zb], [a[0], a[1], za], n)
      if (kd === 'alu') windowBands(m, [a[0], a[1]], [b[0], b[1]], Math.min(za, zb), n)
    }
  }
}

/** Mullions on the foyer glass, as thin pale bars: upright in pairs, every third one slanted as the photos show. */
function slantedMullions(m: M, A0: V3, B0: V3, A1: V3, B1: V3, n: V3) {
  const L = Math.hypot(B0[0] - A0[0], B0[1] - A0[1])
  const step = m.D ? 4.5 : 7.2
  const cnt = Math.floor(L / step)
  const at = (t: number, s: number): V3 => {
    const b: V3 = [A0[0] + (B0[0] - A0[0]) * t, A0[1] + (B0[1] - A0[1]) * t, A0[2] + (B0[2] - A0[2]) * t]
    const u: V3 = [A1[0] + (B1[0] - A1[0]) * t, A1[1] + (B1[1] - A1[1]) * t, A1[2] + (B1[2] - A1[2]) * t]
    return [b[0] + (u[0] - b[0]) * s, b[1] + (u[1] - b[1]) * s, b[2] + (u[2] - b[2]) * s]
  }
  const off = (p: V3, k: number): V3 => [p[0] + n[0] * k, p[1] + n[1] * k, p[2]]
  const d: V3 = [(B0[0] - A0[0]) / (L || 1), (B0[1] - A0[1]) / (L || 1), 0]
  const w = m.D ? 0.14 : 0.18
  for (let k = 1; k < cnt; k++) {
    const t0 = k / cnt
    const slant = k % 3 === 0 ? (k % 2 ? 1 : -1) * Math.min(0.9, 6 / (L || 1)) : 0
    const p = at(t0, 0), q = at(Math.max(0.02, Math.min(0.98, t0 + slant)), 1)
    if (q[2] - p[2] < 1.5) continue
    // a fin: its face 0.2 m proud of the glass, its sides running back into the glass
    const pl: V3 = [p[0] - d[0] * w, p[1] - d[1] * w, p[2]], pr: V3 = [p[0] + d[0] * w, p[1] + d[1] * w, p[2]]
    const ql: V3 = [q[0] - d[0] * w, q[1] - d[1] * w, q[2]], qr: V3 = [q[0] + d[0] * w, q[1] + d[1] * w, q[2]]
    qf(m.mar, off(pl, 0.2), off(pr, 0.2), off(qr, 0.2), off(ql, 0.2), n)
    qf(m.mar, off(pl, -0.1), off(pl, 0.2), off(ql, 0.2), off(ql, -0.1), [-d[0], -d[1], 0])
    qf(m.mar, off(pr, 0.2), off(pr, -0.1), off(qr, -0.1), off(qr, 0.2), [d[0], d[1], 0])
  }
}

/** Window bands along an aluminium wall, below its top. */
function windowBands(m: M, a: XY, b: XY, top: number, n: V3) {
  const o: XY = [n[0] * 0.05, n[1] * 0.05]
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 6) return
  const d: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  const A: XY = [a[0] + d[0] * 1.5 + o[0], a[1] + d[1] * 1.5 + o[1]], B: XY = [b[0] - d[0] * 1.5 + o[0], b[1] - d[1] * 1.5 + o[1]]
  for (let z = 4.2; z + 2.2 < top - 1.2; z += m.D ? 3.6 : 7.2) {
    qf(m.win, [A[0], A[1], z], [B[0], B[1], z], [B[0], B[1], z + (m.D ? 1.6 : 2.2)], [A[0], A[1], z + (m.D ? 1.6 : 2.2)], n)
  }
}

/** The stage tower: a bright aluminium box with a woven relief of raised panels. */
function stageTower(m: M) {
  const ring: XY[] = [[3, 4], [1, -26], [25, -28], [27, 2]]
  const Z0 = 23, Z1 = 37
  solid(m, ring.map(([x, y]) => [x, y, Z1] as P3), m.alu, 'plain')
  const r = area2(ring) > 0 ? ring : [...ring].reverse()
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const d: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    const n: XY = [d[1], -d[0]]
    // the relief: courses of panels, each course offset, some panels prouder than others
    const rows = m.D ? 9 : 5
    const cols = m.D ? 10 : 5
    for (let rr = 0; rr < rows; rr++) {
      const z0 = Z0 + 0.6 + ((Z1 - Z0 - 1.2) * rr) / rows, z1 = Z0 + 0.6 + ((Z1 - Z0 - 1.2) * (rr + 1)) / rows - (m.D ? 0.18 : 0.35)
      for (let c = 0; c < cols; c++) {
        if ((c + rr) % 3 === 2) continue
        const shift = (rr % 2) * 0.5
        const s0 = 0.8 + ((L - 1.6) * (c + shift)) / cols
        const s1 = Math.min(0.8 + ((L - 1.6) * (c + shift + 1)) / cols - (m.D ? 0.25 : 0.5), L - 0.8)
        if (s1 - s0 < 0.8) continue
        const e = 0.1 + 0.12 * ((c * 7 + rr * 3) % 3)
        const P = (s: number, z: number, k: number): V3 => [a[0] + d[0] * s + n[0] * k, a[1] + d[1] * s + n[1] * k, z]
        qf(m.alu, P(s0, z0, e), P(s1, z0, e), P(s1, z1, e), P(s0, z1, e), [n[0], n[1], 0])
        if (m.D) {
          qf(m.alu, P(s0, z0, 0), P(s0, z0, e), P(s0, z1, e), P(s0, z1, 0), [-d[0], -d[1], 0])
          qf(m.alu, P(s1, z0, e), P(s1, z0, 0), P(s1, z1, 0), P(s1, z1, e), [d[0], d[1], 0])
          qf(m.alu, P(s0, z1, e), P(s1, z1, e), P(s1, z1, 0), P(s0, z1, 0), [0, 0, 1])
        }
      }
    }
  }
}

function build(D: boolean) {
  const m: M = { mar: new Part(), alu: new Part(), win: new Part(), glass: new Part(), roof: new Part(), D }
  const PL = 23 // the plateau over the foyer
  // 1. The long south-west slope: one wide plane from the water along the west tip and the fjord edge up to the
  //    plateau; its south side rises as one straight edge from the water to the top of the foyer, and the foyer's
  //    tall glass runs under its north edge.
  // folded once along a crease from the south-west corner to the foyer, as the aerials show
  solid(m, [[-111, -24, 0.2], [-107, -53, 0.2], [-42, -42, PL - 1.6], [-42, -33, PL]], m.mar, ['marble', 'marble', 'marble', 'lean'], 0.2)
  solid(m, [[-107, -53, 0.2], [-60, -57, 0.2], [-42, -50, PL], [-42, -42, PL - 1.6]], m.mar, 'marble', 0.2)
  // the marble edge of the slope where it runs into the water: a thin raised lip
  solid(m, [[-111.6, -24, 0.2], [-107.6, -53.5, 0.2], [-107, -53, 0.75], [-111, -24, 0.75]], m.mar, 'marble')
  // the plaza in front of the foyer's west glass, rising gently from the water to the glass
  solid(m, [[-118, 46, 0.2], [-111, -24, 0.2], [-42, -33, 3.0], [-44, -3, 3.0], [-52, 17, 3.0], [-76, 51, 0.3]], m.mar, 'marble')
  // the quay apron along the south front
  solid(m, [[-60, -57, 0.2], [42, -61, 3.0], [66, -51, 3.0], [44, -50, 3.0], [-42, -50, 3.0]], m.mar, 'marble')
  // 2. The north-west slope climbing past the foyer's north glass to the roof's north edge, glass under its blades
  // (the glass under the blades' north-west edge is drawn on these two solids' own edges: a separate sliver solid
  // for it put its glass 0-3 cm in front of their marble walls, where it flickered)
  solid(m, [[-52, 17, 3.0], [-44, -3, 7.0], [-14, 12, 14.5], [-25, 39, 13.0], [-45, 23, 5.2]], m.mar, ['glass', 'marble', 'marble', 'glass', 'marble'], 3)
  solid(m, [[-25, 39, 13.0], [-14, 12, 14.5], [16, 28, 20.5], [-6, 55, 21.5]], m.mar, ['marble', 'marble', 'marble', 'glass'], 3)
  // and the low wedge north of it, down to the water at the north-west
  solid(m, [[-76, 51, 0.3], [-52, 17, 3.0], [-45, 23, 5.2], [-6, 55, 11.0]], m.mar, 'marble')
  // 3. The plateau over the foyer: tall leaning glass on its west, north-west and south, the slab overhanging
  solid(m, [[-42, -50, PL], [-42, -33, PL], [-44, -3, PL], [16, 28, PL], [36, -4, PL - 0.6], [56, -36, PL - 0.6], [44, -50, PL]], m.mar,
    ['marble', 'lean', 'lean', 'marble', 'marble', 'marble', 'lean'], 3)
  // 4. The slope falling east from the plateau to the main entrance on the quay, glass under its south edge
  solid(m, [[44, -50, PL], [56, -36, PL - 0.6], [84, -33, 6], [90, -51, 3.2], [66, -51, 3.0]], m.mar, ['marble', 'marble', 'marble', 'marble', 'glass'], 3)
  // 5. The roof over the stages: a raised field stepping down east
  solid(m, [[-6, 55, 21.5], [16, 28, PL], [36, -4, PL - 0.6], [56, -36, PL - 0.6], [84, -33, 18], [74, -5, 20], [63, 25, 20], [52, 59, 20]], m.mar,
    ['marble', 'marble', 'marble', 'alu', 'alu', 'alu', 'alu', 'alu'])
  solid(m, [[27, 41, 25], [26, 19, 25], [46, 18, 25], [48, 40, 25]], m.alu, 'plain')
  // the low aluminium rooftop blocks behind the tower, and a fold rising from the stage roof to the plateau
  solid(m, [[-2, 40, 23.5], [20, 42, 23.5], [21, 52, 23.5], [-1, 50, 23.5]], m.alu, 'plain')
  solid(m, [[56, -30, 21.5], [70, -29, 21.5], [69, -16, 21.5], [57, -17, 21.5]], m.alu, 'plain')
  // the production wing and its yard
  solid(m, [[63, 25, 15], [52, 59, 15], [51, 61, 15], [105, 58, 15], [107, 23, 15]], m.roof, 'alu')
  solid(m, [[74, -5, 15], [63, 25, 15], [107, 23, 15], [106, 11, 15]], m.roof, 'alu')
  solid(m, [[84, -33, 18], [90, -51, 18], [116, -53, 18], [120, -53, 18], [114, 11, 18], [74, -5, 18]], m.roof, 'alu')
  stageTower(m)
  const floodlight = (_p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : 0.5)
  return [
    { part: m.mar, material: { ...finish('oslo-marble', 0xeeece6), floodlight } },
    { part: m.alu, material: finish('oslo-aluminium', 0xf7f8f8, 0.5) },
    { part: m.glass, material: windowVariant(2, 0x9cc6c4) },
    { part: m.win, material: PALETTE.window },
    { part: m.roof, material: finish('oslo-roof', 0xaeb4b8) },
  ]
}

if (import.meta.main) {
  const extras = { name: 'Oslo Opera House', bearing: 22.4 }
  await writeModel('oslo-opera-house.glb', 'Oslo Opera House', build(false), 5000, 250_000, extras)
  await writeModel('oslo-opera-house.detail.glb', 'Oslo Opera House (detail)', build(true), 40_000, 1_500_000, extras)
}
