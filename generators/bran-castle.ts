/**
 * Bran Castle (Castelul Bran, Törzburg), Bran, Romania — procedural,
 * CC0-1.0, no textures.
 * bun generators/bran-castle.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/bran-castle.glb, the low model: the ring of wings round the
 *   small courtyard, its walls rough warm stone below an irregular line that
 *   steps with the rock and white render above (with patches where the stone
 *   shows through); each wing under its own steep red tile roof, broken by a
 *   half-timbered wall gable and gabled dormers; the big west round tower
 *   with sloping stone buttresses at its foot, its tiled skirt roof with
 *   dormers, upper drum and tall cone; the slim south turret and three
 *   corbelled corner turrets with small cones; the tall north keep with its
 *   parapet carried out on machicolation corbels, merlons and the open timber
 *   belfry stage under a red pyramid; the grey-stone east gate tower;
 *   chimneys at different heights; dark-timber covered galleries on the
 *   upper south and east sides and round the courtyard; small, deep,
 *   irregular windows with sills.
 * - models/bran-castle.detail.glb, from zoom 16: the same with window
 *   reveals, a second courtyard gallery storey, more dormers, posts and
 *   corbels, merlons all round, finials and crosses.
 *
 * Frame: true north (bearing 0), +x east, +y north, z up, metres. Origin =
 * the area centroid of the OSM outline relation/3300200 (lng 25.367088,
 * lat 45.515080).
 *
 * Ground. The castle stands on a rock crag above the Bran pass. The map's
 * terrain here exists only at Mapterhorn z12 (z13–15 tiles are missing), a
 * smooth slope rising ~15 m from the north-west to the south-east under the
 * footprint, with no rock. As the batch notes ask, the rock is not
 * modelled: every wall runs down to y = 0 (the lowest map ground under the
 * outline, its north-west corner) and the terrain hides what is below.
 * Heights are set from OSM, which tags them from the valley road (~21 m
 * below y = 0 on the map's terrain): the keep's belfry 73, the keep 66, the
 * west tower 60, the south turret 55, the castle 50; each is taken 21 m
 * lower here and checked against the photos. Elevation 0.
 *
 * Evidence
 * - OSM relation/3300200 (Castelul Bran; outer way/179351361, courtyard
 *   way/244093205; height 50 m, hipped) and its parts: the west round tower
 *   way/394381215 (60 m, roof 10, pyramidal), the south turret
 *   way/394381218 (55 m, roof 5), the keep way/394381222 (66 m, roof 16),
 *   the keep's belfry way/394381225 (73 m, roof 3), the east gate block
 *   way/394381228 (hipped, roof 5).
 * - Published (en.wikipedia "Bran Castle"): built 1377–88 on the rock
 *   above the pass; rebuilt for Queen Marie in the 1920s; white render, red
 *   tile roofs, timber galleries round the courtyard.
 * - Commons photos (EVIDENCE):
 *   "Bran Castle TB1.jpg" (Todor Bozhinov, CC BY-SA 4.0: the classic view
 *     from the south; proportions scaled from the 12 m west tower: its
 *     skirt eave 13.8 m below the cross, the cone 9.5 m, the keep 10 m
 *     across with its crown level with the west tower's cone),
 *   "Bran Castle cloudy.jpg" (Ryanjoejohnmccleary, CC BY-SA 4.0),
 *   "Bran Castle (Toerzburg or Castelul Bran)-01ASD.jpg", "-04ASD.jpg",
 *     "-05ASD.jpg" (Asurnipal, CC BY-SA 4.0: the keep's crenellated crown
 *     and the gable wing from the north-west; the east side above the park
 *     with the entrance stairs),
 *   "Bran Castle (28535731471).jpg" (Gary Todd, CC0: from the west, far),
 *   "Exterior of Bran Castle-3.jpg" (Yair-haklai, CC BY-SA 4.0: the keep
 *     on its rock from the north),
 *   "Bran Roumanie.jpg" (Myrabella, CC BY-SA 3.0: from the valley),
 *   "Castelul Bran, sat Bran; comuna Bran.jpg" (Prymasal, CC BY-SA 4.0:
 *     the courtyard, timber galleries and chimneys),
 *   "Bran castle courtyard round tower.jpg" (Myrabella, CC BY-SA 3.0: the
 *     south turret's cone from the courtyard).
 *
 * Estimated from the photos: wing eaves 22–25 and ridges 28–31 above
 * y = 0; the west tower's lower drum 6.1 m in radius to 24.5, its skirt
 * roof to 27, the upper drum 4.4 m to 28, the cone to 37.5; the south
 * turret 2.4 m to 27, cone to 33; the keep to 37 with a 2.5 m crenellated
 * crown, a hipped roof inside to 42, the belfry to 44.5 and its pyramid to
 * 48; the gate tower to 28, hipped roof to 34. Colours from the daylight
 * photos, pulled to the palette: render 0xece5d8, rough stone 0xb9a68b,
 * tiles 0xb8644a, timber 0x6e5442.
 *
 * Doubts: the map's terrain is too coarse to show the rock, so the stone
 * footing shows tall where the rock would be; the stone line is drawn
 * irregular, not surveyed; the roofs are simplified to one hipped
 * roof per wing; window positions are representative, not surveyed; the
 * small white entrance building and chapel at the east foot are outside
 * the outline and left out.
 *
 * Night: floodlit (render and stone carry _FLOODLIGHT); windows glow.
 *
 * Flicker fixes (faces of different materials stacked within a few cm):
 * - the base ring left out the outline edges that the gate tower, the keep,
 *   the south turret and the west round tower already wall (COVERED): their
 *   stone and the ring's render lay in one plane, with doubled windows;
 * - the courtyard corners 0.03–0.14 m off the keep's south-west wall are
 *   moved onto it and that stretch of courtyard wall is left to the keep;
 * - the courtyard walls and galleries now face into the courtyard (prism
 *   and edges face out of a ring whichever way it winds, so reversing it
 *   did nothing and the galleries stood inside the wings, on the keep wall);
 * - the gallery front is a timber frame round its lights, in their plane,
 *   not lights 0.03 m over a filled panel; its top beam no longer pokes
 *   behind the wall; the outer windows stop below a gallery's floor beam;
 * - stone patches are slabs 0.15 m proud, kept clear of the windows, not
 *   flat panels 0.03 m off the render;
 * - the west tower's cone gets a soffit back to its drum, so it no longer
 *   floats.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { at, fanPlane, hipRoof, lathe, obox, prism, qf, quadHip, tf, writeModel, type PF, type P2, type XY } from './prague-st-vitus-cathedral'
import { face, knob } from './cologne-cathedral'

const OX = -8.74, OY = 8.85 // outline centroid, in the OSM-offset frame below

const OUTER: XY[] = [[7.2, -8.6], [16.2, 3.0], [12.1, 6.2], [12.9, 7.0], [-2.0, 20.0], [-1.7, 20.5], [-7.7, 25.4], [-8.0, 24.9], [-12.5, 28.9], [-16.4, 26.3], [-24.9, 20.8], [-25.9, 21.0], [-27.7, 21.2], [-29.6, 20.7], [-31.1, 19.7], [-32.3, 18.2], [-32.9, 16.4], [-32.9, 14.5], [-32.3, 12.9], [-32.0, 12.0], [-31.3, 10.8], [-23.5, 3.0], [-12.9, -0.8], [-13.2, -0.9], [-13.7, -1.4], [-14.0, -1.9], [-14.2, -2.5], [-14.3, -3.1], [-14.2, -3.6], [-13.4, -4.8], [-12.4, -5.4], [-3.1, -10.6], [-0.2, -7.2], [1.7, -4.9], [2.5, -5.4], [2.7, -5.6]]
const COURT: XY[] = [[-16.0, 16.9], [-9.1, 11.5], [-7.2, 9.9], [-3.4, 7.2], [-7.3, 2.3], [-19.4, 7.1], [-17.4, 10.4], [-21.5, 14.2], [-21.5, 15.5]]

const WT: XY = [-27.1, 15.3] // west round tower
const ST: XY = [-11.9, -3.0] // south turret
const KEEP: XY[] = [[-9.2, 11.4], [-2.0, 20.0], [-7.7, 25.4], [-15.3, 16.3]]
const GATE: XY[] = [[7.2, -8.6], [16.2, 3.0], [12.1, 6.2], [2.7, -5.6]]

/** Wings: plan quad, eave, ridge. */
const WINGS: { q: XY[]; e: number; r: number }[] = [
  { q: [[-31.0, 11.0], [-23.5, 3.0], [-12.9, -0.8], [-19.4, 7.1]], e: 23, r: 28 }, // south-west
  { q: [[-12.6, -4.5], [-3.1, -10.6], [2.5, -5.4], [-7.3, 2.3]], e: 24, r: 30 }, // south
  { q: [[-7.2, 9.9], [1.0, -2.0], [12.6, 6.8], [-2.0, 20.0]], e: 25, r: 31.5 }, // east
  { q: [[-24.9, 20.8], [-21.5, 15.5], [-8.6, 24.2], [-12.5, 28.9]], e: 24, r: 29 }, // north-west
]

const cen = (q: XY[]): XY => [q.reduce((s, p) => s + p[0], 0) / q.length, q.reduce((s, p) => s + p[1], 0) / q.length]
const circle = (ac: number, zc: number, r: number, n: number): P2[] => Array.from({ length: n }, (_, i) => [ac + r * Math.cos((2 * Math.PI * i) / n), zc + r * Math.sin((2 * Math.PI * i) / n)] as P2)
const area2 = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
/** Distance from q to the boundary of ring r. */
const edgeDist = (q: XY, r: XY[]) => Math.min(...r.map((a, i) => {
  const b = r[(i + 1) % r.length], d: XY = [b[0] - a[0], b[1] - a[1]], L2 = d[0] * d[0] + d[1] * d[1]
  const t = Math.max(0, Math.min(1, ((q[0] - a[0]) * d[0] + (q[1] - a[1]) * d[1]) / L2))
  return Math.hypot(q[0] - a[0] - d[0] * t, q[1] - a[1] - d[1] * t)
}))
/**
 * OUTER edges whose wall the gate tower, the keep, the south turret or the
 * west round tower
 * already draws (on, or within 0.6 m of, the same plane): the base ring
 * leaves these out, so two walls never lie one on the other.
 */
const COVERED = new Set(OUTER.map((a, i) => {
  const b = OUTER[(i + 1) % OUTER.length], m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const dw = (q: XY) => Math.hypot(q[0] - WT[0], q[1] - WT[1])
  const on = (q: XY) => edgeDist(q, GATE) < 0.65 || edgeDist(q, KEEP) < 0.65 || Math.hypot(q[0] - ST[0], q[1] - ST[1]) < 2.6 || (dw(q) > 5.5 && dw(q) < 6.3)
  return on(a) && on(b) && on(m) ? i : -1
}).filter((i) => i >= 0))
/**
 * The courtyard ring with the two corners that lie 0.03–0.14 m off the
 * keep's south-west wall moved onto it, so that stretch of courtyard wall is
 * the keep's own wall (drawn once) and not a second face beside it.
 */
const COURT_K: XY[] = COURT.map((q) => {
  const a = KEEP[3], b = KEEP[0], d: XY = [b[0] - a[0], b[1] - a[1]], L2 = d[0] * d[0] + d[1] * d[1]
  const t = ((q[0] - a[0]) * d[0] + (q[1] - a[1]) * d[1]) / L2, p: XY = [a[0] + d[0] * t, a[1] + d[1] * t]
  return Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.2 ? p : q
})
/** Where q lies along the keep's south-west wall (0..1 on it), or NaN off its line. */
const keepT = (q: XY) => {
  const a = KEEP[3], b = KEEP[0], d: XY = [b[0] - a[0], b[1] - a[1]], L2 = d[0] * d[0] + d[1] * d[1]
  const t = ((q[0] - a[0]) * d[0] + (q[1] - a[1]) * d[1]) / L2
  return Math.hypot(q[0] - a[0] - d[0] * t, q[1] - a[1] - d[1] * t) < 1e-6 ? t : NaN
}

function build(D: boolean) {
  const wall = new Part(), stone = new Part(), tile = new Part(), timber = new Part(), win = new Part()
  const RN = D ? 20 : 12

  /** Outward faces of a ring's edges, for windows: calls fn(F, length) per edge. */
  const edges = (ring: XY[], fn: (F: PF, L: number, i: number) => void, minL = 3) => {
    const s = area2(ring) > 0 ? 1 : -1
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < minL) return
      const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
      const n: XY = [s * u[1], -s * u[0]]
      fn({ o: [a[0], a[1], 0], u: [u[0], u[1], 0], n: [n[0], n[1], 0] }, L, i)
    })
  }
  const win1 = (F: PF, a: number, z: number, w = 1.0, h = 1.5, d = 0.05) => fanPlane(win, F, [[a - w / 2, z], [a + w / 2, z], [a + w / 2, z + h], [a - w / 2, z + h]], d)

  /** A deterministic hash in [0, 1). */
  const hash = (i: number, k: number) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x) }
  /** The rough stone shows up to here on a wall, stepping irregularly with the rock. */
  const stoneTop = (seed: number, k: number) => 8.2 + 4.8 * hash(seed, 99) + Math.round((hash(seed, k) - 0.5) * 5) * 0.9
  /** Walls round a ring: rough stone to an irregular line, white render above. */
  const stepWall = (ring: XY[], top: number, seed0: number, seg = 3.2, skip?: Set<number>) => {
    const sgn = area2(ring) > 0 ? 1 : -1
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 1e-6 || skip?.has(i)) return
      const n = Math.max(1, Math.round(L / seg))
      const hint: V3 = [sgn * (b[1] - a[1]), -sgn * (b[0] - a[0]), 0]
      for (let k = 0; k < n; k++) {
        const P = (f: number): XY => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
        const p0 = P(k / n), p1 = P((k + 1) / n)
        const hs = Math.min(top - 1, stoneTop(seed0 + i, k))
        qf(stone, [p0[0], p0[1], 0], [p1[0], p1[1], 0], [p1[0], p1[1], hs], [p0[0], p0[1], hs], hint)
        qf(wall, [p0[0], p0[1], hs], [p1[0], p1[1], hs], [p1[0], p1[1], top], [p0[0], p0[1], top], hint)
      }
    })
  }
  /** The same round a drum, sector by sector. */
  const stepDrum = (c: XY, r: number, top: number, n: number, seed: number) => {
    for (let k = 0; k < n; k++) {
      const t0 = (2 * Math.PI * k) / n, t1 = (2 * Math.PI * (k + 1)) / n, tm = (t0 + t1) / 2
      const P = (t: number, z: number): V3 => [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t), z]
      const hs = Math.min(top - 1, stoneTop(seed, k))
      const h: V3 = [Math.cos(tm), Math.sin(tm), 0]
      qf(stone, P(t0, 0), P(t1, 0), P(t1, hs), P(t0, hs), h)
      qf(wall, P(t0, hs), P(t1, hs), P(t1, top), P(t0, top), h)
    }
  }
  /** Small, deep, irregular windows along a face between zlo and zhi. */
  const punched = (F: PF, L: number, seed: number, zlo: number, zhi: number, pitch = 3.0) => {
    const used: [number, number, number, number][] = [] // [a0, a1, z0, z1] of each window with its sill
    const n = Math.max(1, Math.floor(L / pitch))
    for (let k = 0; k < n; k++) {
      for (let z = zlo + 1.2, row = 0; z < zhi - 1.4; z += 3.1, row++) {
        const hh = hash(seed * 7 + row, k)
        if (hh < (D ? 0.45 : 0.58)) continue
        const w = 0.5 + 0.35 * hash(seed, k * 3 + row), h = 0.75 + 0.55 * hash(seed + 5, k + row)
        const a = Math.min(L - w, Math.max(w, (L * (k + 0.5)) / n + (hash(seed + 2, k + row * 5) - 0.5) * 1.2))
        const zz = z + (hash(seed + 9, k) - 0.5) * 0.6
        // the opening, set into a reveal: a projecting sill and, in detail, a frame
        fanPlane(win, F, [[a - w / 2, zz], [a + w / 2, zz], [a + w / 2, zz + h], [a - w / 2, zz + h]], 0.05)
        used.push([a - w / 2 - 0.15, a + w / 2 + 0.15, zz - 0.2, zz + h + 0.24])
        // the sill: a front and a top, 0.25 m proud
        const s0 = a - w / 2 - 0.15, s1 = a + w / 2 + 0.15
        qf(wall, at(F, s0, zz - 0.2, 0.25), at(F, s1, zz - 0.2, 0.25), at(F, s1, zz, 0.25), at(F, s0, zz, 0.25), F.n)
        qf(wall, at(F, s0, zz, 0), at(F, s1, zz, 0), at(F, s1, zz, 0.25), at(F, s0, zz, 0.25), [0, 0, 1])
        if (D) {
          const pts: P2[] = [[a - w / 2 - 0.08, zz], [a - w / 2 - 0.08, zz + h + 0.08], [a + w / 2 + 0.08, zz + h + 0.08], [a + w / 2 + 0.08, zz]]
          for (let m = 0; m < 3; m++) {
            const A0 = at(F, pts[m][0], pts[m][1], 0), B0 = at(F, pts[m + 1][0], pts[m + 1][1], 0)
            const mid: XY = [(A0[0] + B0[0]) / 2, (A0[1] + B0[1]) / 2]
            const len = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]) + Math.abs(B0[2] - A0[2])
            if (m === 1) obox(wall, [mid[0] + F.n[0] * 0.1, mid[1] + F.n[1] * 0.1], [F.u[0], F.u[1]], len / 2 + 0.08, 0.1, zz + h, zz + h + 0.16, true, true)
            else obox(wall, [mid[0] + F.n[0] * 0.1, mid[1] + F.n[1] * 0.1], [F.u[0], F.u[1]], 0.08, 0.1, zz, zz + h + 0.08, false, false)
          }
        }
      }
    }
    return used
  }
  /**
   * Patches of exposed rough stone in the render: a low slab 0.15 m proud
   * (a flat panel a few cm off the wall flickered), kept clear of windows.
   */
  const patch = (F: PF, a: number, z: number, w: number, h: number, used: [number, number, number, number][] = []) => {
    const hit = (a: number) => used.some(([a0, a1, z0, z1]) => a + w / 2 + 0.1 > a0 && a - w / 2 - 0.1 < a1 && z + h + 0.1 > z0 && z - 0.5 < z1)
    const tries = [0, 1.2, -1.2, 2.4, -2.4].map((s) => a + s).filter((x) => x > w / 2 && !hit(x))
    if (!tries.length) return
    a = tries[0]
    const pts: P2[] = [[a - w / 2, z], [a + w * 0.3, z - 0.4], [a + w / 2, z + h * 0.6], [a + w * 0.1, z + h], [a - w / 2, z + h * 0.7]]
    fanPlane(stone, F, pts, 0.15)
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % pts.length], da = q[0] - p[0], dz = q[1] - p[1]
      qf(stone, at(F, p[0], p[1], 0), at(F, q[0], q[1], 0), at(F, q[0], q[1], 0.15), at(F, p[0], p[1], 0.15), [F.u[0] * dz, F.u[1] * dz, -da])
    })
  }
  /**
   * A gabled dormer (or, flush, a wall gable) at eave point P with outward
   * normal n on a roof of eave e: front wall, gable, two roof planes running
   * back into the main roof, cheeks, a window.
   */
  const dormer = (P: XY, n: XY, e: number, w: number, hf: number, hg: number, depth: number, flush = false) => {
    const u: XY = [-n[1], n[0]]
    const off = flush ? 0 : -0.5
    const pt = (a: number, d: number, z: number): V3 => [P[0] + u[0] * a + n[0] * (d + off), P[1] + u[1] * a + n[1] * (d + off), z]
    const z0 = flush ? e - 0.6 : e - 0.2, z1 = e + hf, za = z1 + hg
    const N3: V3 = [n[0], n[1], 0]
    qf(wall, pt(-w / 2, 0, z0), pt(w / 2, 0, z0), pt(w / 2, 0, z1), pt(-w / 2, 0, z1), N3)
    tf(wall, pt(-w / 2, 0, z1), pt(w / 2, 0, z1), pt(0, 0, za), N3)
    for (const sd of [-1, 1]) {
      qf(tile, pt(sd * (w / 2 + 0.25), 0.3, z1 - 0.15), pt(sd * (w / 2 + 0.25), -depth, z1 - 0.15), pt(0, -depth, za + 0.1), pt(0, 0.3, za + 0.1), [u[0] * sd * hg, u[1] * sd * hg, w / 2])
      qf(wall, pt(sd * w / 2, 0, z0), pt(sd * w / 2, -depth, z0), pt(sd * w / 2, -depth, z1), pt(sd * w / 2, 0, z1), [u[0] * sd, u[1] * sd, 0])
    }
    const F: PF = { o: pt(0, 0, 0), u: [u[0], u[1], 0], n: N3 }
    F.o = [F.o[0], F.o[1], 0]
    if (!flush) fanPlane(win, F, [[-w * 0.28, z0 + 0.4], [w * 0.28, z0 + 0.4], [w * 0.28, z1 - 0.2], [-w * 0.28, z1 - 0.2]], 0.04)
    else {
      fanPlane(win, F, [[-0.45, e - 0.2], [0.45, e - 0.2], [0.45, e + 1.2], [-0.45, e + 1.2]], 0.04)
      // half-timbering on the wall gable
      for (const a of [-w / 4, w / 4]) { const q = pt(a, 0.06, 0); obox(timber, [q[0], q[1]], u, 0.12, 0.06, z1, z1 + hg * (1 - Math.abs(a) * 2 / w) - 0.1, true) }
      const q = pt(0, 0.06, 0); obox(timber, [q[0], q[1]], u, w / 2 - 0.1, 0.06, z1 - 0.12, z1 + 0.1, true)
    }
  }
  /** A covered timber gallery cantilevered from a face's top storey. */
  const gallery = (F: PF, L: number, z0: number, z1: number, out = 0.9) => {
    const mid = at(F, L / 2, 0, out / 2)
    obox(timber, [mid[0], mid[1]], [F.u[0], F.u[1]], L / 2 - 0.3, out / 2, z0 - 0.35, z0, true, true)
    // the gallery's dark timber front, with small lights between the posts
    // (the timber is a frame round the lights, in their plane, not a panel under them)
    const Fg: PF = { ...F, o: at(F, 0, 0, out - 0.15) }
    const lo = z0 + 1.3, hi = z1 - 0.8
    fanPlane(timber, Fg, [[0.4, z0], [L - 0.4, z0], [L - 0.4, lo], [0.4, lo]], 0)
    fanPlane(timber, Fg, [[0.4, hi], [L - 0.4, hi], [L - 0.4, z1 - 0.3], [0.4, z1 - 0.3]], 0)
    const nl = Math.max(1, Math.floor(L / 2.4))
    let prev = 0.4
    for (let k = 0; k < nl; k++) {
      const ac = (L * (k + 0.5)) / nl
      if (ac - 0.45 > prev) fanPlane(timber, Fg, [[prev, lo], [ac - 0.45, lo], [ac - 0.45, hi], [prev, hi]], 0)
      fanPlane(win, Fg, [[ac - 0.45, lo], [ac + 0.45, lo], [ac + 0.45, hi], [ac - 0.45, hi]], 0)
      prev = ac + 0.45
    }
    if (L - 0.4 > prev) fanPlane(timber, Fg, [[prev, lo], [L - 0.4, lo], [L - 0.4, hi], [prev, hi]], 0)
    obox(timber, [mid[0], mid[1]], [F.u[0], F.u[1]], L / 2 - 0.3, out / 2, z0 + 0.9, z0 + 1.1, true, true) // the rail
    const m = Math.max(2, Math.round(L / (D ? 1.3 : 3.0)))
    for (let k = 0; k <= m; k++) {
      const q = at(F, 0.35 + ((L - 0.7) * k) / m, 0, out - 0.1)
      obox(timber, [q[0], q[1]], [F.u[0], F.u[1]], 0.11, 0.11, z0, z1, false)
    }
    const mt = at(F, L / 2, 0, out / 2 + 0.05) // the top beam, from the wall face out (it used to poke 0.05 m behind it)
    obox(timber, [mt[0], mt[1]], [F.u[0], F.u[1]], L / 2 - 0.3, out / 2 + 0.05, z1 - 0.3, z1, true, true)
  }

  // the base ring: the whole outline with the courtyard open, to 22; rough
  // stone below an irregular line, white render above
  stepWall(OUTER, 22, 1, 3.2, COVERED)
  // courtyard walls face into the courtyard (prism and edges face out of a
  // ring whichever way it winds, so these are flipped by hand); floor left
  // to the map; the keep draws its own stretch
  edges(COURT_K, (F, L) => {
    let a: XY = [F.o[0], F.o[1]], b: XY = [F.o[0] + F.u[0] * L, F.o[1] + F.u[1] * L]
    const ta = keepT(a), tb = keepT(b)
    if (!isNaN(ta) && !isNaN(tb)) {
      // only the stretch beyond the keep's corner is drawn
      const clip = (t: number): XY => [KEEP[3][0] + (KEEP[0][0] - KEEP[3][0]) * t, KEEP[3][1] + (KEEP[0][1] - KEEP[3][1]) * t]
      const lo = Math.min(ta, tb), hi = Math.max(ta, tb)
      if (lo < 0) [a, b] = [ta < tb ? a : b, clip(0)]
      else if (hi > 1) [a, b] = [ta > tb ? a : b, clip(1)]
      else return
    }
    qf(wall, [a[0], a[1], 6], [b[0], b[1], 6], [b[0], b[1], 22], [a[0], a[1], 22], [-F.n[0], -F.n[1], 0])
  }, 0)
  // wings: walls to their eaves, hipped tile roofs, dormers on the long slopes
  WINGS.forEach((w, wi) => {
    prism(wall, w.q, 21.5, w.e, false)
    const c = cen(w.q)
    quadHip(tile, w.q.map((p) => { const d = [p[0] - c[0], p[1] - c[1]]; const l = Math.hypot(d[0], d[1]); return [p[0] + (d[0] / l) * 0.6, p[1] + (d[1] / l) * 0.6] as XY }), w.e - 0.3, w.r)
    // the two longer sides of the wing get dormers
    const sides = [0, 1, 2, 3].map((i) => ({ i, a: w.q[i], b: w.q[(i + 1) % 4] })).map((e) => ({ ...e, L: Math.hypot(e.b[0] - e.a[0], e.b[1] - e.a[1]) })).sort((x, y) => y.L - x.L).slice(0, 2)
    for (const sd of sides) {
      const u: XY = [(sd.b[0] - sd.a[0]) / sd.L, (sd.b[1] - sd.a[1]) / sd.L]
      let n: XY = [u[1], -u[0]]
      const m: XY = [(sd.a[0] + sd.b[0]) / 2, (sd.a[1] + sd.b[1]) / 2]
      if ((m[0] - c[0]) * n[0] + (m[1] - c[1]) * n[1] < 0) n = [-n[0], -n[1]]
      const fs = D ? [0.22, 0.5, 0.78] : [0.3, 0.7]
      fs.forEach((f, j) => {
        const P: XY = [sd.a[0] + (sd.b[0] - sd.a[0]) * f + n[0] * 0.2, sd.a[1] + (sd.b[1] - sd.a[1]) * f + n[1] * 0.2]
        // one wall gable per wing (outer side), the rest small dormers
        if (j === 0 && sd === sides[0] && wi !== 3) dormer(P, n, w.e, 4.6, 0.6, 3.6, 4.5, true)
        else dormer(P, n, w.e, 1.6, 1.6, 1.0, 2.6)
      })
    }
  })
  /** The covered timber gallery's floor on the upper south and east sides, or 0 for none. */
  const galleryZ = (F: PF, L: number) => {
    const mx = F.o[0] + F.u[0] * L / 2, my = F.o[1] + F.u[1] * L / 2
    if (F.n[1] < -0.45 && mx > -13 && mx < 8) return 20.6
    if (F.n[0] > 0.45 && my > -2 && my < 19 && mx < 13.5) return 22.0
    return 0
  }
  // windows on the outer walls: small, deep and irregular, mostly in the render
  // (below a gallery's floor beam, which the top row used to run into)
  edges(OUTER, (F, L, i) => {
    if (COVERED.has(i)) return
    // keep windows clear of the map's ground, which rises ~13 m to the south-east
    const mx = F.o[0] + F.u[0] * L / 2, my = F.o[1] + F.u[1] * L / 2
    const g = 0.17 * (mx + 33) + 0.12 * (29 - my)
    const gz = L >= 3 ? galleryZ(F, L) : 0
    const used = punched(F, L, i + 3, Math.max(9.5, g + 2.5), gz ? Math.min(22, gz - 0.6) : 22)
    if (hash(i, 17) > 0.45 && L > 4) patch(F, L * (0.3 + 0.4 * hash(i, 3)), 13 + 5 * hash(i, 4), 1.8 + 1.6 * hash(i, 5), 1.4 + 1.6 * hash(i, 6), used)
  })
  // the covered timber galleries on the upper south and east sides
  edges(OUTER, (F, L) => {
    const gz = galleryZ(F, L)
    if (gz) gallery(F, L, gz, gz === 20.6 ? 23.9 : 24.9, 0.9)
  }, 3)
  // the courtyard: timber galleries round the top two storeys, windows below
  edges(COURT_K, (F0, L, i) => {
    const F: PF = { o: at(F0, L, 0), u: [-F0.u[0], -F0.u[1], 0], n: [-F0.n[0], -F0.n[1], 0] } // facing into the courtyard
    gallery(F, L, 17.8, 21.4, 0.8)
    if (D && L > 3.5) gallery(F, L, 14.2, 17.4, 0.8)
    punched(F, L, 40 + (2 * COURT_K.length - 2 - i) % COURT_K.length, 8.6, 14.0, 2.6) // the seeds the reversed ring gave
  }, 2)

  // corbelled turrets (bartizans) with small cones on the outer corners
  for (const [c, z0, h] of [[[12.4, 7.4], 18.5, 6.2], [[-8.3, 25.6], 19.5, 5.4], [[-31.7, 11.2], 17.0, 5.0]] as [XY, number, number][]) {
    lathe(stone, c[0], c[1], [[0.3, z0 - 1.6], [1.35, z0]], D ? 12 : 8)
    lathe(wall, c[0], c[1], [[1.35, z0], [1.35, z0 + h]], D ? 12 : 8)
    lathe(tile, c[0], c[1], [[1.7, z0 + h - 0.2], [1.65, z0 + h + 0.1], [0, z0 + h + 4.6]], D ? 12 : 8)
    win1(face([c[0] + 1.36 * 0.7, c[1] - 1.36 * 0.7], [0.7, -0.7]), 0, z0 + h * 0.45, 0.45, 0.8, 0.03)
  }

  // the west round tower: lower drum, skirt roof, upper drum, cone, cross
  {
    const [cx, cy] = WT
    stepDrum(WT, 6.1, 24.5, RN + 4, 70)
    // sloping stone buttresses round the tower's foot on the rock side
    for (const deg of [105, 140, 175, 210, 245]) {
      const t = (deg * Math.PI) / 180, d: XY = [Math.cos(t), Math.sin(t)], v: XY = [-d[1], d[0]]
      const hb = 9 + 3 * hash(deg, 1), out = 2.4, hw = 0.9
      const B0 = (sd: number, o: number, z: number): V3 => [cx + d[0] * (6.0 + o) + v[0] * hw * sd, cy + d[1] * (6.0 + o) + v[1] * hw * sd, z]
      qf(stone, B0(-1, out, 0), B0(1, out, 0), B0(1, 0, hb), B0(-1, 0, hb), [d[0], d[1], out / hb])
      for (const sd of [-1, 1]) qf(stone, B0(sd, -0.2, 0), B0(sd, out, 0), B0(sd, 0, hb), B0(sd, -0.2, hb), [v[0] * sd, v[1] * sd, 0])
    }
    lathe(tile, cx, cy, [[6.6, 24.2], [3.9, 27.2]], RN + 4)
    lathe(wall, cx, cy, [[3.9, 26.8], [3.9, 28.6]], RN)
    lathe(tile, cx, cy, [[3.9, 28.3], [4.5, 28.3], [4.4, 28.7], [0, 39.0]], RN) // with a soffit back to the drum, so the cone sits on it
    lathe(timber, cx, cy, [[0.08, 38.8], [0.08, 40.7], [0, 40.8]], 4)
    if (D) for (const s of [-1, 1]) obox(timber, [cx, cy], [s > 0 ? 1 : 0, s > 0 ? 0 : 1], 0.5, 0.06, 39.9, 40.05, true, true)
    // small windows round the drums
    for (let k = 0; k < 12; k++) {
      const t = (2 * Math.PI * (k + 0.3 + 0.3 * hash(k, 2))) / 12, d: XY = [Math.cos(t), Math.sin(t)]
      const F = face([cx + d[0] * 6.12, cy + d[1] * 6.12], d)
      punched({ ...F, o: [F.o[0] - F.u[0] * 0.6, F.o[1] - F.u[1] * 0.6, 0] }, 1.2, 80 + k, 13 + 2 * hash(k, 9), 24, 1.2)
    }
    for (let k = 0; k < 4; k++) {
      const t = (2 * Math.PI * (k + 0.1)) / 4, d: XY = [Math.cos(t), Math.sin(t)]
      // dormer windows in the skirt roof
      const p: XY = [cx + d[0] * 5.4, cy + d[1] * 5.4]
      obox(wall, p, [-d[1], d[0]], 0.6, 0.6, 24.6, 26.2, false)
      hipRoof(tile, [[p[0] - d[0] * 0.6 - d[1] * 0.7, p[1] - d[1] * 0.6 + d[0] * 0.7], [p[0] + d[0] * 0.7 - d[1] * 0.7, p[1] + d[1] * 0.7 + d[0] * 0.7], [p[0] + d[0] * 0.7 + d[1] * 0.7, p[1] + d[1] * 0.7 - d[0] * 0.7], [p[0] - d[0] * 0.6 + d[1] * 0.7, p[1] - d[1] * 0.6 - d[0] * 0.7]], 26.1, [p], 27.0)
      win1(face([p[0] + d[0] * 0.62, p[1] + d[1] * 0.62], d), 0, 24.9, 0.6, 0.9, 0.03)
    }
  }
  // the south turret: slim drum and cone
  {
    const [cx, cy] = ST
    stepDrum(ST, 2.4, 27.0, RN, 90)
    lathe(tile, cx, cy, [[2.85, 26.8], [2.8, 27.2], [0, 33.2]], RN)
    lathe(timber, cx, cy, [[0.06, 33.0], [0.06, 34.2], [0, 34.3]], 4)
    for (let k = 0; k < 3; k++) {
      const t = (2 * Math.PI * (k + 0.6)) / 6 - Math.PI / 2, d: XY = [Math.cos(t), Math.sin(t)]
      win1(face([cx + d[0] * 2.4, cy + d[1] * 2.4], d), 0, 19 + k * 2.3, 0.6, 1.1, 0.06)
    }
  }
  // the keep: tall square tower, crenellated crown, hipped roof, timber belfry
  {
    stepWall(KEEP, 36.2, 50)
    const kc = cen(KEEP)
    // crown: a parapet carried out on machicolation corbels, merlons on top
    edges(KEEP, (F, L, i) => {
      const A = at(F, -0.5, 0, 0.25), B = at(F, L + 0.5, 0, 0.25)
      obox(wall, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], [F.u[0], F.u[1]], L / 2 + 0.5, 0.45, 36.2, 38.2, true, true)
      const nc = Math.round(L / (D ? 1.0 : 1.8))
      for (let k = 0; k <= nc; k++) {
        const q = at(F, (L * k) / nc, 0, 0.28)
        obox(stone, [q[0], q[1]], [F.u[0], F.u[1]], 0.2, 0.28, 35.2, 36.2, false, true)
      }
      const n = Math.max(2, Math.round(L / 1.7))
      for (let k = 0; k < n; k += 1) {
        if (!D && k % 2) continue
        const q = at(F, (L * (k + 0.5)) / n, 0, 0.5)
        obox(wall, [q[0], q[1]], [F.u[0], F.u[1]], (L / n) * (D ? 0.3 : 0.45), 0.2, 38.2, 39.4, true)
      }
      punched(F, L, 60 + i, 22, 35, 2.6)
    })
    const inset = KEEP.map((p) => [p[0] + (kc[0] - p[0]) * 0.1, p[1] + (kc[1] - p[1]) * 0.1] as XY)
    quadHip(tile, inset, 37.0, 42.0)
    // belfry: timber lantern with openings, red pyramid, finial
    const bc: XY = [kc[0] + 1.0, kc[1] + 1.2]
    const bu: XY = [0.766, 0.643] // along the keep's long side
    // the open timber stage: a floor, corner and middle posts, a rail
    obox(timber, bc, bu, 1.55, 1.55, 40.6, 41.4, true, false)
    for (const [s1, t1] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, -1], [1, 0], [0, 1], [-1, 0]]) {
      const q: XY = [bc[0] + bu[0] * 1.35 * s1 - bu[1] * 1.35 * t1, bc[1] + bu[1] * 1.35 * s1 + bu[0] * 1.35 * t1]
      obox(timber, q, bu, 0.13, 0.13, 41.4, 44.5, false)
    }
    for (const d of [bu, [-bu[0], -bu[1]], [-bu[1], bu[0]], [bu[1], -bu[0]]] as XY[]) {
      const q: XY = [bc[0] + d[0] * 1.38, bc[1] + d[1] * 1.38]
      obox(timber, q, [-d[1], d[0]], 1.45, 0.06, 42.3, 42.5, true, false)
    }
    obox(win, bc, bu, 0.9, 0.9, 41.4, 43.6, true) // the dark interior with the bell
    const r = 2.1
    hipRoof(tile, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => [bc[0] + bu[0] * r * s - bu[1] * r * t, bc[1] + bu[1] * r * s + bu[0] * r * t] as XY), 44.4, [bc], 48.0)
    lathe(timber, bc[0], bc[1], [[0.07, 47.8], [0.07, 49.2], [0, 49.3]], 4)
  }
  // the gate tower: grey rough stone, hipped roof
  {
    prism(stone, GATE, 0, 28.0, false)
    quadHip(tile, GATE.map((p) => { const c = cen(GATE); return [p[0] + (p[0] - c[0]) * 0.06, p[1] + (p[1] - c[1]) * 0.06] as XY }), 27.8, 34.0)
    edges(GATE, (F, L, i) => punched(F, L, 30 + i, 14, 27.5, 2.8))
  }
  // chimneys
  const chim: [XY, number][] = [[[-18.5, 4.0], 30.5], [[-4.0, -4.0], 32.0], [[2.5, 9.5], 33.5], [[-16.5, 23.5], 31.0], [[-26.0, 8.5], 29.5], [[6.0, 2.0], 34.5], [[-9.0, -6.5], 31.5], [[-1.0, 14.5], 34.0], [[-12.0, 26.0], 30.5]]
  for (const [c, z] of chim) {
    obox(wall, c, [1, 0], 0.45, 0.45, 24, z, true)
    obox(tile, c, [1, 0], 0.6, 0.6, z, z + 0.25, true, true)
  }
  const parts = [wall, stone, tile, timber, win]
  for (const p of parts) for (let i = 0; i < p.pos.length; i += 3) {
    p.pos[i] -= OX
    p.pos[i + 2] += OY
  }
  return parts
}

const lit = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : 0.8)
const RENDER = { ...finish('bran-render', 0xece5d8), floodlight: lit }
const STONE = { ...finish('bran-stone', 0xb9a68b), floodlight: lit }
const TILE = finish('bran-tiles', 0xb8644a, 0.9)
const TIMBER = finish('bran-timber', 0x6e5442)

async function main() {
  for (const D of [false, true]) {
    const [wall, stone, tile, timber, win] = build(D)
    await writeModel(D ? 'bran-castle.detail.glb' : 'bran-castle.glb', 'Bran Castle', [
      { part: wall, material: RENDER },
      { part: stone, material: STONE },
      { part: tile, material: TILE },
      { part: timber, material: TIMBER },
      { part: win, material: PALETTE.window },
    ], D ? 40000 : 6500, D ? 1_500_000 : 250_000, { generator: 'generators/bran-castle.ts' })
  }
}

if (import.meta.main) await main()
void qf; void tf; void knob
