/**
 * Badshahi Mosque, Lahore: procedural, CC0-1.0.
 * bun generators/lahore-badshahi-mosque.ts
 *
 * Aurangzeb's mosque (1673): red sandstone with white marble, the prayer
 * hall on the courtyard's west side with its pishtaq (the tall arched iwan
 * frame), five arches each side, three white marble onion domes on drums
 * with their lotus caps and gilt finials, four octagonal towers with
 * chhatris on the hall's corners; the four great octagonal minarets with
 * their three balconies and chhatris on the courtyard's corners; the
 * courtyard walls with their arcade of cells on the inside and the
 * crenellated parapet; the gateway on the east with its iwan, corner turrets
 * and the flight of steps up to it; the courtyard's floor (a hole in the OSM
 * outline) is drawn as the top of the plinth (see "Ground on the map"). Writes
 * models/lahore-badshahi-mosque.glb (low) and
 * models/lahore-badshahi-mosque.detail.glb (merlons, the upper blind
 * panels, the full arcade, the steps one by one, rounder domes).
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 348.8 so the
 * courtyard's sides run along the axes (the qibla, the hall's back, is model
 * west). Origin: the outline's area centroid (relation/12271286),
 * lng 74.3099502 lat 31.5880904, on the lowest ground under the footprint.
 *
 * OSM (ODbL): relation/12271286 ("Badshahi Mosque", building, the whole
 * ring of walls, hall, gate and minaret bases with the courtyard as a hole).
 * Its outline gives the plan: the compound 170 m square between the
 * minarets' centres; the wall band 5.5 m deep; the hall 84 m long and 24.5 m
 * deep, projecting 20.7 m into the courtyard; the gate 22.5 m wide, from
 * x 97.8 to 117.5. OSM has no parts or heights.
 *
 * Heights. Published: minarets 53.75 m (176 ft; Wikipedia gives 60 m) with
 * an outer circumference of 20 m; prayer hall 83.8 x 25.6 m. Measured from
 * "Badshahi Mosque, Lahore I.jpg" (the hall square on, taken from inside the
 * gate on the axis): the hall's front towers 84 m apart give 7.44 px/m at
 * the facade and put the camera 119 m from it; from there, above the
 * courtyard: the hall's parapet 15.2 m, the pishtaq 23.2 m and 19 m wide,
 * its arch 11.6 m wide springing at 14.7 m to an apex at 17.4 m; the side
 * arches 4.2 m wide at a 5.9 m pitch, apex 6.7 m; the hall's towers 29 m to
 * the finial, 5.4 m across; the central dome about 20 m across (18.6 m measured
 * at its estimated depth; 20 m from its width against the pishtaq in the
 * south-east photo), its bulb's top 36 m and finial 43 m; the side domes 15.8-17 m across, 25 m off the
 * axis, finials 36 m; the minarets' balconies at 19.8, 33.5 and 46.7 m and
 * the chhatri's dome at 53.3 m.
 *
 * Estimated: the courtyard 4.5 m above the street outside (22 steps up to
 * the gate; the map's z12 terrain shows about 3 m); the courtyard walls 8.5 m
 * above the courtyard; the gate's parapet 19.5 m and its turrets' finials 31 m (scaled
 * by eye against the minaret behind it in "...Pakistan 03.jpg"); the
 * steps' run 12 m. The hall's back (west) wall and the walls' outer faces are
 * drawn plain but for a row of blind arches; their real panelling is finer.
 *
 * Photos (Wikimedia Commons; evidence):
 * - "Badshahi Mosque, Lahore I.jpg", Fassifarooq, CC BY-SA 4.0 (hall square on, from the gate)
 * - "Badshahi Mosque front picture.jpg", Romero Maia, CC BY-SA 4.0 (hall from the south-east)
 * - "Badshahi Mosque in Lahore ,Pakistan 07.jpg", Harvinder Chandigarh, CC BY 4.0 (hall's south-east corner)
 * - "Badshahi Mosque in Lahore ,Pakistan 03.jpg", Harvinder Chandigarh, CC BY 4.0 (gate and steps from the east)
 * - "Badshahi Mosque in Lahore ,Pakistan 05.jpg", Harvinder Chandigarh, CC BY 4.0 (courtyard)
 * - "Badshahi mosque of Lahore, Pakistan.jpg", Zapata1000, CC BY-SA 4.0 (courtyard)
 * - "Badshahi Mosque LRMEXPORT 147088764068678 20200706 163521843.jpg", Shahzaib Damn Cruze, CC BY-SA 4.0 (from above, north-east)
 * - "Badshahi Mosque 16.jpg", Shahbaz Aslam, CC BY-SA 3.0 (silhouette)
 * - "Badshahi Mosque -Lahore 02.jpg", Harvinder Chandigarh, CC BY-SA 4.0 (night)
 * No look-only sources were used.
 *
 * Ground on the map (2026-12): the site is level (the courtyard 4.5 m over
 * the street, as the steps show), but Mapterhorn has only z12 here (about
 * 38 m a pixel), which smears the hall's mass into a mound over the
 * courtyard in front of it, 9-12 m over the lowest ground at its crest. The
 * map fills the ground under a model's footprint but not under an open
 * court, so with the courtyard left open the mound stood up to 5.6 m over
 * the pishtaq's iwan floor and buried the hall's lower front, its arches and
 * doors. Now the courtyard has a floor at the plinth's top, so the map fills
 * under it too (from the ground just outside the walls: 4.3 m at most under
 * the hall's front after the fill), and the whole mosque stands LIFT = 1.5 m
 * up, every part at its real height above the plinth's top, on a plain
 * sandstone plinth: the compound's outline, the gate and the steps, the
 * minarets' feet, the hall's back towers and the gate's outer turrets run
 * down to y = 0 in panels of 8 m or less, so the map reads their foot at
 * y = 0 all round and keeps the model flat (and the fill on). 1.5 m leaves
 * every door, arch and recess floor at least 1.37 m over the drawn ground
 * (checked on `terrain.ts check --scene-out`'s scene); without it the
 * iwan's floor sat 0.13 m under it. The plinth shows as a taller base where
 * the street is low. `elevation` stays 0. If the map gets a finer DEM here,
 * LIFT should go back to 0 (and the plinth with it).
 *
 * Night: the sandstone and domes are floodlit (night photos show the whole
 * mosque washed warm); the arches' openings glow as windows.
 *
 * Fix pass (flicker, floating, hollow, terrain): the onion domes' bulbs were
 * open on top and the lotus collars open too, with the collars and finials
 * standing loose; each collar now starts inside the bulb's skin and is
 * closed, the finial standing in its lid. The chhatris' floors are closed in
 * the low model (they showed down the open tower shafts). The pishtaq's
 * turrets are turned so their corners lie on its faces. The minarets' marble
 * bands stand 0.18 m proud (they were 2 cm off the shaft). Every face on the
 * courtyard (the arcade, the hall's front and ends, the pishtaq, the gate's
 * west face, the hall's and pishtaq's towers) runs down to the plinth's foot
 * (they hung from 4.5 m over an open court, the walls' hollow insides showing
 * under them; the courtyard's floor now closes it); the recesses' floors are drawn,
 * the pishtaq's iwan's too (see "Ground on the map" for the lift). The
 * steps are drawn as treads and risers (the stack of boxes drew a flat
 * block). To keep the low model within 250,000 bytes with the plinth: its
 * parapets lost their hidden end walls, the minarets' balconies have one
 * top instead of a ring and a flat in the same plane, and the domes' lotus
 * collars have 8 sides.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { bandTris, ccw, flat, lathe, ngon, prism, type XY } from './sf-de-young'

type Mat = { part: Part; material: MaterialSpec }

const C0 = 4.5 // the courtyard above the lowest ground
const Y0 = -1 // the axis
const CXc = 19.25, HALF = 85 // the compound's centre (x) and half width, minaret centre to centre
const WB = 5.5 // the wall band
const WALL = C0 + 8.5
const XB = CXc - HALF, XF = -41.3 // the hall's back and front
const HL = 42 // the hall's half length
const HP = C0 + 15.2, HPW = HP - 1.0 // the hall's parapet top and wall top
const GX0 = 97.8, GX1 = 117.5, GHW = 11.2 // the gate
/** How far the whole mosque stands above y = 0 on its plinth (see "Ground on the map"). */
const LIFT = 1.5
/** The plinth walls in panels of about this length, so the map reads their foot at y = 0 all round. */
const PLINTH_STEP = 8

// ---- 2D helpers in a face's (u along, v up) plane

/** A pointed (two-centred) arch outline, counter-clockwise: w wide centred on c, base b, springing s, apex t. */
function arch(c: number, w: number, b: number, s: number, t: number, n: number): XY[] {
  const h = w / 2, rise = t - s
  const R = (h * h + rise * rise) / (2 * h), cx = h - R, a1 = Math.atan2(rise, -cx)
  const out: XY[] = [[c - h, b], [c + h, b]]
  for (let i = 0; i < n; i++) { const a = (a1 * i) / n; out.push([c + cx + R * Math.cos(a), s + R * Math.sin(a)]) }
  out.push([c, t])
  for (let i = n - 1; i >= 0; i--) { const a = (a1 * i) / n; out.push([c - cx - R * Math.cos(a), s + R * Math.sin(a)]) }
  return out
}
const rect = (u0: number, u1: number, v0: number, v1: number): XY[] => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]

/** A vertical face from a to b (outward to the right of a→b): maps (u, v, depth in) to the map frame. */
function faceOf(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  const n: V3 = [t[1], -t[0], 0]
  const P = (u: number, v: number, d = 0): V3 => [a[0] + t[0] * u - n[0] * d, a[1] + t[1] * u - n[1] * d, v]
  return { L, t, n, P }
}
type Face = ReturnType<typeof faceOf>
function fill(p: Part, f: Face, rings: XY[][], d = 0) {
  for (const [A, B, C] of bandTris(rings)) p.tri(f.P(A[0], A[1], d), f.P(B[0], B[1], d), f.P(C[0], C[1], d), undefined, undefined, undefined, [f.n, f.n, f.n])
}
/** A recess behind `ring`: reveals `depth` deep on `walls`, its back on `back`. */
function recess(walls: Part, back: Part, f: Face, ring: XY[], depth: number, floor = true) {
  for (let i = 0; i < ring.length; i++) {
    const A = ring[i], B = ring[(i + 1) % ring.length], du = B[0] - A[0], dv = B[1] - A[1], l = Math.hypot(du, dv) || 1
    const iu = -dv / l, iv = du / l
    const n: V3 = [f.t[0] * iu, f.t[1] * iu, iv]
    // a floor on the courtyard is drawn too: the map's z12 ground in the courtyard lies 0.5-3.5 m under it
    if (!floor && iv > 0.99 && A[1] <= C0 + 0.01) continue
    walls.tri(f.P(A[0], A[1]), f.P(B[0], B[1]), f.P(B[0], B[1], depth), undefined, undefined, undefined, [n, n, n])
    walls.tri(f.P(A[0], A[1]), f.P(B[0], B[1], depth), f.P(A[0], A[1], depth), undefined, undefined, undefined, [n, n, n])
  }
  fill(back, f, [ring], depth)
}
/** A wall face with its openings: the wall on `wall` with holes, each hole recessed. */
function wallWith(wall: Part, reveal: Part, back: Part, f: Face, v0: number, v1: number, holes: { ring: XY[]; depth: number }[], flush = false) {
  if (flush) {
    // the low model: a plain wall with each opening as a flush dark panel on it
    fill(wall, f, [rect(0, f.L, v0, v1)])
    for (const h of holes) fill(back, f, [h.ring], -0.05)
    return
  }
  for (const h of holes) recess(reveal, back, f, h.ring, h.depth)
  fill(wall, f, [rect(0, f.L, v0, v1), ...holes.map((h) => h.ring)])
}

/** Merlons along a face's top: small boxes, `w` wide at pitch `p`. */
function merlons(p: Part, f: Face, v: number, w: number, pitch: number, h: number, th = 0.5, u0 = 0, u1 = f.L) {
  const n = Math.floor((u1 - u0) / pitch)
  const off = (u1 - u0 - n * pitch) / 2
  for (let k = 0; k < n; k++) {
    const c = u0 + off + pitch * (k + 0.5)
    const ring: XY[] = [[c - w / 2, 0], [c + w / 2, 0], [c + w / 2, th], [c - w / 2, th]].map(([u, d]) => { const q = f.P(u, 0, d); return [q[0], q[1]] as XY })
    prism(p, ring, v, v + h, p)
  }
}

/** The low model's parapet along a face: its outer and inner faces and its top (its ends stand in corner towers). */
function lowParapet(p: Part, f: Face, z0: number, z1: number, th = 0.5) {
  fill(p, f, [rect(0, f.L, z0, z1)])
  const a = f.P(f.L, 0, th), b = f.P(0, 0, th)
  fill(p, faceOf([a[0], a[1]], [b[0], b[1]]), [rect(0, f.L, z0, z1)])
  flat(p, [f.P(0, 0, 0), f.P(f.L, 0, 0), a, b].map((q) => [q[0], q[1]] as XY), z1)
}

/** An onion dome on its drum at c: drum radius rd from z0 to z1, bulb widest rb, its top at zt, finial to zf. */
function onion(m: Part, gold: Part, c: XY, rd: number, z0: number, z1: number, rb: number, zt: number, zf: number, seg: number) {
  lathe(m, seg > 16 ? [[rd, z0], [rd, z1 - 0.4], [rd + 0.3, z1 - 0.2], [rd + 0.3, z1], [rd * 0.92, z1]] : [[rd, z0], [rd, z1], [rd * 0.92, z1]], seg, c, 0, false)
  const h = zt - z1
  const prof: [number, number][] = [
    [rd * 0.92, z1], [rb * 0.97, z1 + h * 0.12], [rb, z1 + h * 0.28], [rb * 0.97, z1 + h * 0.42], [rb * 0.86, z1 + h * 0.58],
    [rb * 0.66, z1 + h * 0.74], [rb * 0.42, z1 + h * 0.87], [rb * 0.2, z1 + h * 0.95], [rb * 0.08, zt],
  ]
  lathe(m, prof, seg, c)
  // the lotus cap: a flared collar of petals, then the finial's stacked bulbs. The collar starts 0.1 m inside the
  // bulb's skin and is closed on top (sealing the bulb's open top inside it), the finial's foot standing in that lid
  // (the bulb and the collar were open on top and the collar and finial stood loose)
  const rIn = rb * 0.08 + (rb * 0.12 * 0.3) / (0.05 * h) - 0.1
  lathe(m, [[rIn, zt - 0.3], [rb * 0.3, zt - 0.1], [rb * 0.14, zt + 0.5], [rb * 0.06, zt + 0.8], [0, zt + 0.8]], seg > 16 ? seg : 8, c, 0, false) // 8 sides in the low model (size budget)
  const fh = zf - zt - 0.8, b = zt + 0.8
  lathe(gold, seg > 16 ? [[0.25, b - 0.1], [0.55, b + fh * 0.15], [0.2, b + fh * 0.3], [0.45, b + fh * 0.45], [0.15, b + fh * 0.6], [0.3, b + fh * 0.72], [0.08, b + fh * 0.82], [0, zf]] : [[0.25, b - 0.1], [0.6, b + fh * 0.2], [0.15, b + fh * 0.45], [0.4, b + fh * 0.6], [0, zf]], seg > 16 ? 8 : 6, c)
}

/** A chhatri (domed kiosk) at c on a platform at z: columns radius r, dome to zt, finial zf. */
function chhatri(stone: Part, marble: Part, gold: Part, c: XY, z: number, r: number, zt: number, zf: number, detail: boolean, floor = true) {
  const h = zt - z, colTop = z + h * 0.45
  prism(stone, ngon(c[0], c[1], r * 1.1, 8, Math.PI / 8), z, z + h * 0.06, detail || floor ? stone : null) // its floor (it was open in the low model and showed down the tower; a minaret's balcony floor closes it there)
  const cols = ngon(c[0], c[1], r * 0.86, 8, Math.PI / 8).filter((_, i) => detail || i % 2 === 0)
  for (const q of cols) prism(stone, ngon(q[0], q[1], r * (detail ? 0.11 : 0.15), detail ? 6 : 4, Math.PI / 4), z + h * 0.06, colTop, null)
  // the eave (chhajja) and the dome's neck
  lathe(stone, [[r * 1.22, colTop - h * 0.04], [r * 1.22, colTop], [r * 0.95, colTop + h * 0.05]], 8, c, Math.PI / 8, false)
  flat(stone, ngon(c[0], c[1], r * 1.22, 8, Math.PI / 8), colTop - h * 0.04, false)
  const d0 = colTop + h * 0.05, dh = zt - d0
  const prof: [number, number][] = detail
    ? [[r * 0.95, d0], [r * 1.05, d0 + dh * 0.3], [r * 0.85, d0 + dh * 0.62], [r * 0.45, d0 + dh * 0.88], [0, zt]]
    : [[r * 0.95, d0], [r * 1.02, d0 + dh * 0.4], [r * 0.6, d0 + dh * 0.8], [0, zt]] // apex at r 0: no sliver triangles
  lathe(marble, prof, detail ? 12 : 8, c)
  lathe(gold, [[r * 0.1, zt - 0.1], [r * 0.14, zt + (zf - zt) * 0.4], [0, zf]], 4, c)
}

function build(detail: boolean): Mat[] {
  const sand = new Part(), shade = new Part(), marble = new Part(), open = new Part(), gold = new Part()
  const SEG = detail ? 28 : 16, AN = detail ? 5 : 2

  // ---- The compound walls: a band round the courtyard, the hall in its west side, the gate in its east.
  const X0 = CXc - HALF, X1 = CXc + HALF, Ylo = Y0 - HALF, Yhi = Y0 + HALF
  const outer: XY[] = [[X0, Ylo], [X1, Ylo], [X1, Yhi], [X0, Yhi]]
  // outer faces, with a row of blind arches
  for (let s = 0; s < 4; s++) {
    const f = faceOf(outer[s], outer[(s + 1) % 4])
    const holes: { ring: XY[]; depth: number }[] = []
    const pitch = 6.4, n = Math.floor((f.L - 14) / pitch)
    for (let k = 0; k < n; k++) {
      const u = 7 + (f.L - 14 - n * pitch) / 2 + pitch * (k + 0.5)
      // leave the gate's opening and the hall's back alone where they meet this face
      if (s === 1 && Math.abs(u - (HALF + Y0 - Ylo - HALF)) < 0) continue
      if (s === 1) { const y = Ylo + u; if (Math.abs(y - Y0) < GHW + 1) continue }
      holes.push({ ring: arch(u, 3.4, C0 + 1.2, C0 + 5, C0 + 6.6, AN), depth: 0.6 })
    }
    if (!detail) holes.length = 0
    wallWith(sand, sand, shade, f, 0, WALL, holes)
  }
  // inner faces, with the arcade of cells, broken by the hall and the gate
  const IX0 = X0 + WB, IX1 = X1 - WB, IY0 = Ylo + WB, IY1 = Yhi - WB
  const arcade = (a: XY, b: XY) => {
    const f = faceOf(a, b)
    const pitch = detail ? 5.6 : 11.2, n = Math.max(0, Math.floor((f.L - 4) / pitch))
    const holes: { ring: XY[]; depth: number }[] = []
    for (let k = 0; k < n; k++) {
      const u = (f.L - n * pitch) / 2 + pitch * (k + 0.5)
      holes.push({ ring: arch(u, detail ? 3.6 : 5.0, C0, C0 + 4.4, C0 + 6.4, AN), depth: 1.6 })
    }
    wallWith(sand, sand, open, f, 0, WALL, holes, !detail) // down to y 0: a plinth over the courtyard's low z12 ground
    if (detail) merlons(sand, f, WALL, 0.9, 1.8, 0.9, 0.45)
  }
  // inner ring counter-clockwise from inside means the faces run clockwise as seen from above
  arcade([IX0, IY1], [XF, IY1]) // north wall west of... the hall's north end is at Y0 + HL < IY1, so the north wall runs full length
  arcade([XF, IY1], [IX1, IY1])
  arcade([IX1, IY1], [IX1, Y0 + GHW])
  arcade([IX1, Y0 - GHW], [IX1, IY0])
  arcade([IX1, IY0], [XF, IY0])
  arcade([XF, IY0], [IX0, IY0])
  arcade([IX0, IY0], [IX0, Y0 - HL])
  arcade([IX0, Y0 + HL], [IX0, IY1])
  // the walls' top (a walk) and the outer parapet
  const tops: XY[][] = [
    [[X0, Ylo], [X1, Ylo], [X1, IY0], [X0, IY0]], [[X0, IY1], [X1, IY1], [X1, Yhi], [X0, Yhi]],
    [[X0, IY0], [IX0, IY0], [IX0, IY1], [X0, IY1]], [[IX1, IY0], [X1, IY0], [X1, IY1], [IX1, IY1]],
  ]
  for (const t of tops) flat(sand, t, WALL)
  for (let s = 0; s < 4; s++) {
    const f = faceOf(outer[s], outer[(s + 1) % 4])
    if (detail) merlons(sand, f, WALL, 0.9, 1.8, 1.0, 0.5)
    else lowParapet(sand, f, WALL, WALL + 0.8)
  }

  // ---- The prayer hall: XB..XF, Y0 +- HL, standing on the courtyard.
  const hy0 = Y0 - HL, hy1 = Y0 + HL
  const front = faceOf([XF, hy0], [XF, hy1])
  // the front: five arches each side of the pishtaq, the pishtaq's iwan
  const PW = 19, holes: { ring: XY[]; depth: number }[] = []
  const mid = front.L / 2
  for (const side of [-1, 1]) for (let k = 0; k < 5; k++) {
    const u = mid + side * (PW / 2 + 0.6 + 2.95 + 5.9 * k)
    holes.push({ ring: arch(u, 4.2, C0 + 1, C0 + 5.0, C0 + 7.7, AN), depth: 2.2 })
    if (detail) holes.push({ ring: rect(u - 1.9, u + 1.9, C0 + 9.0, C0 + 13.0), depth: 0.25 })
  }
  // the front wall, less the pishtaq's width (the pishtaq stands 1.2 m proud)
  if (detail) {
    for (const h of holes) recess(sand, h.depth > 1 ? open : shade, front, h.ring, h.depth)
    fill(sand, front, [rect(0, mid - PW / 2, 0, HPW), ...holes.filter((h) => h.ring[0][0] < mid).map((h) => h.ring)])
    fill(sand, front, [rect(mid + PW / 2, front.L, 0, HPW), ...holes.filter((h) => h.ring[0][0] > mid).map((h) => h.ring)])
  } else {
    fill(sand, front, [rect(0, mid - PW / 2, 0, HPW)])
    fill(sand, front, [rect(mid + PW / 2, front.L, 0, HPW)])
    for (const h of holes) fill(open, front, [h.ring], -0.05)
  }
  // the pishtaq: a block 1.2 m proud, its iwan recessed 4.5 m, with a door arch at the back
  {
    const P0 = front.P(mid - PW / 2, 0, -1.2), P1 = front.P(mid + PW / 2, 0, -1.2), Q1 = front.P(mid + PW / 2, 0, 3), Q0 = front.P(mid - PW / 2, 0, 3)
    const pf = faceOf([P0[0], P0[1]], [P1[0], P1[1]])
    const iw = arch(PW / 2, 11.6, C0, C0 + 14.7, C0 + 17.4, AN + 1)
    recess(sand, shade, pf, iw, 4.5)
    fill(sand, pf, [rect(0, PW, 0, C0 + 22.2), iw])
    fill(open, pf, [arch(PW / 2, 4.6, C0, C0 + 6.0, C0 + 8.2, AN)], 4.45)
    if (detail) fill(marble, pf, [rect(1.2, PW - 1.2, C0 + 1, C0 + 20.6), rect(2.0, PW - 2.0, C0 + 1, C0 + 19.8)], -0.04)
    // its sides and top
    for (const [a, b] of [[P1, Q1], [Q0, P0]] as V3[][]) fill(sand, faceOf([a[0], a[1]], [b[0], b[1]]), [rect(0, 4.2, 0, C0 + 22.2)])
    flat(sand, [[P0[0], P0[1]], [P1[0], P1[1]], [Q1[0], Q1[1]], [Q0[0], Q0[1]]], C0 + 22.2)
    if (detail) merlons(sand, pf, C0 + 22.2, 0.9, 1.75, 1.0, 0.5)
    else prism(sand, [P0, P1, front.P(mid + PW / 2, 0, -0.7), front.P(mid - PW / 2, 0, -0.7)].map((q) => [q[0], q[1]] as XY), C0 + 22.2, C0 + 23.2, sand)
    // the slender turrets flanking it, with small domed tops
    for (const u of [0.0, PW]) {
      const q = pf.P(u, 0, 0)
      // turned so its corners lie on the pishtaq's front and side faces (it was turned off them and stood loose)
      lathe(sand, [[0.75, 0], [0.75, C0 + 24.6]], 8, [q[0], q[1]], 0, false)
      chhatri(sand, marble, gold, [q[0], q[1]], C0 + 24.6, 0.75, C0 + 27.0, C0 + 28.0, detail)
    }
  }
  // the hall's ends and back
  for (const [a, b] of [[[XB, hy0], [XF, hy0]], [[XF, hy1], [XB, hy1]]] as XY[][]) {
    const f = faceOf(a, b)
    const hs = [8.2, 16.4].map((u) => ({ ring: arch(u, 4.2, C0 + 1, C0 + 5.0, C0 + 7.7, AN), depth: 1.8 }))
    wallWith(sand, sand, open, f, 0, HPW, hs, !detail)
  }
  fill(sand, faceOf([XB, hy1], [XB, hy0]), [rect(0, 2 * HL, WALL, HPW)])
  flat(sand, [[XB, hy0], [XF, hy0], [XF, hy1], [XB, hy1]], HPW)
  // parapet round the hall's roof
  const hallRing: XY[] = [[XB, hy0], [XF, hy0], [XF, hy1], [XB, hy1]]
  for (let s = 0; s < 4; s++) {
    const f = faceOf(hallRing[s], hallRing[(s + 1) % 4])
    if (detail) merlons(sand, f, HPW, 0.9, 1.75, 1.0, 0.5)
    else lowParapet(sand, f, HPW, HPW + 1.0)
  }
  // the hall's corner towers: octagonal shafts, a balcony at the parapet, chhatris
  for (const q of hallRing) {
    lathe(sand, [[2.9, 0], [2.9, HPW], [3.3, HPW + 0.4], [3.3, HP + 0.2], [2.6, HP + 0.2], [2.6, C0 + 21.2]], 8, q, Math.PI / 8, false)
    chhatri(sand, marble, gold, q, C0 + 21.2, 2.4, C0 + 27.4, C0 + 29.0, detail)
  }
  // the domes
  const dx = (XB + XF) / 2
  onion(marble, gold, [dx, Y0], 8.9, HPW, C0 + 18.0, 10.0, C0 + 36.0, C0 + 43.0, SEG)
  for (const s of [-1, 1]) onion(marble, gold, [dx, Y0 + s * 25], 7.4, HPW, C0 + 16.6, 8.6, C0 + 30.0, C0 + 36.0, detail ? SEG : 14)

  // ---- The minarets, on the compound's corners: octagonal, three balconies, a chhatri.
  for (const q of outer) {
    lathe(sand, [[4.6, 0], [4.6, C0 + 0.6], [3.6, C0 + 1.4]], 8, q, Math.PI / 8, false)
    const stages: [number, number, number][] = [[3.6, 3.2, C0 + 19.8], [3.1, 2.8, C0 + 33.5], [2.75, 2.5, C0 + 46.7]]
    let z = C0 + 1.4
    for (const [r0, r1, zb] of stages) {
      lathe(sand, [[r0, z], [r1, zb - 1.0]], 8, q, Math.PI / 8, false)
      // the balcony: corbels, slab, a low railing
      // its top one flat (it was a ring and a flat in the same plane)
      lathe(sand, [[r1, zb - 1.0], [r1 + 1.0, zb], [r1 + 1.0, zb + 0.9]], 8, q, Math.PI / 8, false)
      flat(sand, ngon(q[0], q[1], r1 + 1.0, 8, Math.PI / 8), zb + 0.9)
      // a marble band standing 0.18 m proud, its edges running into the shaft and the corbels (it was 2 cm off the shaft)
      if (detail) lathe(marble, [[r1, zb - 1.75], [r1 + 0.18, zb - 1.6], [r1 + 0.18, zb - 1.1], [r1, zb - 0.95]], 8, q, Math.PI / 8, false)
      z = zb + 0.9
    }
    chhatri(sand, marble, gold, q, C0 + 47.6, 2.7, C0 + 53.3, C0 + 55.0, detail, false)
  }

  // ---- The gate: a block with an iwan both ways, octagonal corner turrets, the steps up to it.
  {
    const gy0 = Y0 - GHW, gy1 = Y0 + GHW, GP = C0 + 19.5
    const ring: XY[] = [[GX0, gy0], [GX1, gy0], [GX1, gy1], [GX0, gy1]]
    for (let s = 0; s < 4; s++) {
      const f = faceOf(ring[s], ring[(s + 1) % 4])
      const hs: { ring: XY[]; depth: number }[] = []
      if (s === 1 || s === 3) {
        hs.push({ ring: arch(f.L / 2, 9.0, C0, C0 + 12.5, C0 + 15.6, AN + 1), depth: 4.0 })
        for (const u of [2.9, f.L - 2.9]) hs.push({ ring: arch(u, 2.6, C0 + 1.2, C0 + 5.0, C0 + 6.3, AN), depth: 0.8 }, { ring: arch(u, 2.6, C0 + 8.5, C0 + 12.5, C0 + 13.8, AN), depth: 0.8 })
      } else if (detail) {
        for (const u of [5, 10, f.L - 10, f.L - 5]) hs.push({ ring: arch(u, 3.0, C0 + 8.5, C0 + 12.5, C0 + 14.0, AN), depth: 0.8 })
      }
      const iw = hs.filter((h) => h.depth > 2), small = hs.filter((h) => h.depth <= 2)
      if (detail) wallWith(sand, sand, shade, f, 0, GP, hs)
      else {
        wallWith(sand, sand, shade, f, 0, GP, iw)
        for (const h of small) fill(shade, f, [h.ring], -0.05)
      }
      if (s === 1 || s === 3) fill(open, f, [arch(f.L / 2, 3.6, C0, C0 + 4.6, C0 + 6.4, AN)], 3.95)
      if (detail) merlons(sand, f, GP, 0.9, 1.75, 1.0, 0.5)
      else lowParapet(sand, f, GP, GP + 1.0)
    }
    flat(sand, ring, GP)
    for (const q of ring) {
      lathe(sand, [[1.9, 0], [1.9, GP + 4.5]], 8, q, Math.PI / 8, false)
      chhatri(sand, marble, gold, q, GP + 4.5, 1.9, GP + 10.0, GP + 11.4, detail)
    }
    // the steps: one flight down to the street, 22 steps (11 in the low model)
    const n = detail ? 22 : 5, run = 12, w = 9.5
    // drawn as treads, risers and the two stepped sides (it was a stack of boxes, their hidden walls doubled)
    const sx = (k: number) => GX1 + (run * k) / n, sz = (k: number) => C0 * (1 - k / n)
    const prof: [number, number][] = [[GX1, 0], [GX1 + run, 0]]
    for (let k = n - 1; k >= 0; k--) {
      flat(sand, [[sx(k), Y0 - w], [sx(k + 1), Y0 - w], [sx(k + 1), Y0 + w], [sx(k), Y0 + w]], sz(k))
      fill(sand, faceOf([sx(k + 1), Y0 - w], [sx(k + 1), Y0 + w]), [rect(0, 2 * w, k === n - 1 ? 0 : sz(k + 1), sz(k))])
      prof.push([sx(k + 1), sz(k)], [sx(k), sz(k)])
    }
    fill(sand, faceOf([GX1 + run, Y0 + w], [GX1, Y0 + w]), [prof.map(([x, z]) => [GX1 + run - x, z] as XY)])
    fill(sand, faceOf([GX1, Y0 - w], [GX1 + run, Y0 - w]), [prof.map(([x, z]) => [x - GX1, z] as XY)])
  }

  // ---- The courtyard's floor at the plinth's top (see "Ground on the map"): the map fills the ground under it.
  {
    const hy0 = Y0 - HL, hy1 = Y0 + HL, PH = 9.5
    flat(sand, [
      [IX0, IY0], [IX1, IY0], [IX1, Y0 - GHW], [GX0, Y0 - GHW], [GX0, Y0 + GHW], [IX1, Y0 + GHW], [IX1, IY1], [IX0, IY1],
      [IX0, hy1], [XF, hy1], [XF, Y0 + PH], [XF + 1.2, Y0 + PH], [XF + 1.2, Y0 - PH], [XF, Y0 - PH], [XF, hy0], [IX0, hy0],
    ], C0)
  }

  // ---- The plinth: everything above stands LIFT up, and plain walls carry the compound's outline, the gate,
  // the steps, the minarets' feet, the hall's back towers and the gate's outer turrets down to y = 0, in short
  // panels. No top: the building and the courtyard's floor cover it.
  for (const p of [sand, shade, marble, open, gold]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT
  {
    const SW = 9.5
    const main: XY[] = [[X0, Ylo], [X1, Ylo], [X1, Y0 - GHW], [GX1, Y0 - GHW], [GX1, Y0 - SW], [GX1 + 12, Y0 - SW], [GX1 + 12, Y0 + SW], [GX1, Y0 + SW], [GX1, Y0 + GHW], [X1, Y0 + GHW], [X1, Yhi], [X0, Yhi]]
    // a point strictly inside the main outline (the towers' faces there are hidden)
    const inMain = ([x, y]: XY) => {
      let c = false
      for (let i = 0, j = main.length - 1; i < main.length; j = i++) {
        const [xi, yi] = main[i], [xj, yj] = main[j]
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c
      }
      return c
    }
    const wall = (ring: XY[], skipInside = false) => {
      const r = ccw(ring)
      for (let i = 0; i < r.length; i++) {
        const a = r[i], b = r[(i + 1) % r.length]
        if (skipInside && inMain([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2])) continue
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / PLINTH_STEP))
        const f = faceOf(a, b)
        for (let k = 0; k < n; k++) fill(sand, f, [rect((L * k) / n, (L * (k + 1)) / n, 0, LIFT)])
      }
    }
    wall(main)
    for (const q of outer) wall(ngon(q[0], q[1], 4.6, 8, Math.PI / 8), true)
    for (const y of [Y0 - HL, Y0 + HL]) wall(ngon(XB, y, 2.9, 8, Math.PI / 8), true)
    for (const y of [Y0 - GHW, Y0 + GHW]) wall(ngon(GX1, y, 1.9, 8, Math.PI / 8), true)
  }

  const lit = (p: V3, n: V3) => (n[2] > 0.85 ? 0.4 : 0.9)
  return [
    { part: sand, material: { ...finish('badshahi-sandstone', 0xc47c62), floodlight: lit } },
    { part: shade, material: { ...finish('badshahi-sandstone-shade', 0xa5634e), floodlight: () => 0.6 } },
    { part: marble, material: { ...finish('badshahi-marble', 0xe8dcc4), floodlight: lit } },
    { part: open, material: { name: 'window', color: 0x6a5048, roughness: 0.6 } },
    { part: gold, material: { ...finish('badshahi-finial', 0xc8a456, 0.5), floodlight: () => 0.8 } },
  ].filter((p) => p.part.triangles > 0)
}

async function write(file: string, parts: Mat[], limit: number, bytes: number) {
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  if (triangles > limit) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Badshahi Mosque', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 348.8, elevation: 0, height: C0 + 55 + LIFT,
  })
  if (glb.length > bytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write('lahore-badshahi-mosque.glb', build(false), 6500, 250_000)
  await write('lahore-badshahi-mosque.detail.glb', build(true), 40_000, 1536 * 1024)
}
