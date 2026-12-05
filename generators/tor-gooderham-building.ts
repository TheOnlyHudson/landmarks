/**
 * Gooderham Building ("the Flatiron"), Toronto (49 Wellington St E; David
 * Roberts Jr., 1892) — procedural geometry, CC0-1.0.
 * bun generators/tor-gooderham-building.ts
 *
 * Uses the masonry kit in tor-old-city-hall.ts.
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * area centroid of OSM way/300884214 (43.6483791, -79.3743335), bearing 0.
 * The wedge points east to the Front / Wellington / Church corner; Front St
 * runs along its south-east side, Wellington St along the north side, and
 * the flat back wall faces west over Berczy Park.
 *
 * Identity, in order: the red-brick wedge with the round turret at its
 * point, the turret rising a storey above the main cornice under a tall
 * verdigris copper cone; the green copper main cornice; the slate mansard
 * with copper-capped gabled dormers along both long sides; the round-headed
 * fourth-storey windows over paired rectangular ones; the blank back wall
 * with its trompe-l'oeil mural (a flat pale panel here) and stepped
 * parapet.
 *
 * Evidence
 *  - plan: OSM way/300884214 (outline, height 22, 5 levels), its parts
 *    way/945112667 (body, 18 m) and way/945112666 / way/304467234 (the
 *    turret, 18 m and an 18-22 m "dome"). The turret's ring in OSM is 4.2 m
 *    across; drawn 4.8 m so it fills the wedge's point, as every photo shows.
 *  - heights: main cornice 18 m (OSM part height, and four storeys under it
 *    in the photos); mansard top 21.8 (OSM outline 22); turret drum to 22.4
 *    (OSM 22); the cone 22.4-28.6 and finial to 29.8, estimated from DXR's
 *    east view and Vågen's view down Front St (the cone about as tall as
 *    the drum storey and cornice together). Storey heights estimated from
 *    the same photos.
 *  - facade: ground storey with a sandstone base and band, two storeys of
 *    paired rectangular windows, the fourth storey round-headed, a frieze
 *    and copper cornice (DXR east view; Kasten, from the north-east); the
 *    dormers' count and their copper caps, the flat roof behind the
 *    mansard and the back wall's stepped parapet (Canmenwalker's view from
 *    above); the mural (Canmenwalker; Mark).
 *  - colours: brick #a54f3a..#c06a50 in sun, sandstone a little browner,
 *    slate dark grey, copper verdigris; pulled to the palette's lightness.
 *
 * Terrain (Mapterhorn) is within 1 m over the footprint; elevation 0.
 *
 * Night: windows glow; the turret's drum and cone are lit from the cornice
 * ring of lamps (Rocamora's night view), the walls a little by the street.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Gooderham Building, Toronto, East view 20170417 1.jpg, DXR, CC BY-SA 4.0
 *  - Gooderham Building August 2017 01.jpg and 02.jpg, Arild Vågen,
 *    CC BY-SA 4.0 (east, down Front St; the turret from below)
 *  - Gooderham Building 2011.jpg, Sebastian Kasten, CC BY-SA 2.5
 *    (north-east, Wellington St side)
 *  - Gooderham Building backside 2023.jpg, Canmenwalker, CC BY 4.0
 *    (from above, north-west: roof, dormers, back wall)
 *  - Gooderham Building Mural - Toronto (40148977182).jpg, Mark, CC BY 2.0
 *  - GooderhamNight.jpg, Kim Kaye Rocamora, CC BY-SA 4.0 (night)
 * No commercial imagery, no 3D tiles, no 3D city model; no lidar in Canada.
 *
 * Doubts: the Front St (south-east) side is seen only obliquely; its
 * windows mirror the Wellington side's rhythm. The fire escapes are left
 * out (too thin). The mural is a flat panel of its average colour.
 *
 * Flicker fix: the turret's windows were chords of its true circle, lying
 * on and across the 16-sided drum's faces; each now sits on one face (the
 * faces centred at -pi/8, pi/8 and 3pi/8, facing east a little north),
 * 0.06 m off, 0.16 m in from the face's ends. The Front St windows' line ran 0.04 m off the wall at its
 * east end, and the back wall's two low windows lay on a chord across its
 * bend; both now sit on their own wall's line. The exported archWin and
 * densify are unchanged. The back parapet's rings were clockwise, so
 * their walls faced in and their sandstone tops failed to triangulate (open
 * from above); they are turned counter-clockwise. The finials are drawn by
 * a local barOut(), outward-wound with closed ends (the kit's bar() winds
 * its sides inward). The roof dormers are a local roofDormerOut(): the
 * kit's shape, every face wound outward, with the roof's underside, its
 * front and back gable ends and a back gable wall added (the copper roofs
 * showed their backs from below and stood open behind, above the flat
 * top) and the window heads facing out; their roofs now run 0.25 m past
 * the back wall as they do past the front. The turret's panes stand 0.16 m
 * in from their face's ends, so no corner pokes past the next face.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, bar as kitBar, walls, cap, inset, onWall, circleR, course, cylinder, cone, writeModel, type Row } from './tor-old-city-hall'

const lit = (p: V3, n: V3) => {
  const t = Math.hypot(p[0] - TX, p[1] - TY) < 3.2 && p[2] > 17 ? 0.9 : 0.35
  return n[2] > 0.7 ? 0.1 : t
}
const BRICK = { ...finish('gooderham-brick', 0xb8624b), floodlight: lit }
const SANDSTONE = { ...finish('gooderham-sandstone', 0xa86a55), floodlight: lit }
const SLATE = finish('gooderham-slate', 0x7c8188)
const COPPER = { ...finish('gooderham-copper', 0x6fab95), floodlight: lit }
const WIN = PALETTE.window
const MURAL = finish('gooderham-mural', 0xbdbbb3)

// turret: centre and radius
const TX = 19.6, TY = 9.1, TR = 2.2
// the wedge, counter-clockwise from the south-west corner; cut at the turret's centre line
const SW: XY = [-9.6, -13.0], NW: XY = [-18.0, -0.2]
const BODY: XY[] = [SW, [5.4, -2.6], [20.4, 7.06], [19.0, 11.05], [2.4, 6.1], NW, [-13.6, -7.0]]

const CORNICE = 17.4, EAVE = 18.2, TOP = 21.8
const ROWS: Row[] = [
  { z0: 1.5, z1: 4.6 }, // ground storey
  { z0: 6.6, z1: 9.2 }, // second
  { z0: 10.2, z1: 12.8 }, // third
  { z0: 13.6, z1: 16.2, round: true }, // fourth, round-headed
]

function build() {
  const brick = new Part(), sand = new Part(), slate = new Part(), copper = new Part(), win = new Part(), mural = new Part()

  // ---- the wedge: brick to the eave, sandstone base and bands, copper cornice ----
  walls(brick, BODY, 0, EAVE)
  course(sand, densify(BODY, 1.5), 0, 1.2, 0.08) // vertices every 1.5 m along the foot, so the map reads the base at y 0
  course(sand, BODY, 5.0, 0.7, 0.18)
  course(sand, BODY, 16.4, 0.8, 0.14)
  course(copper, BODY, CORNICE, 0.8, 0.4)

  // ---- mansard: slate slopes from the eave in 0.9 m to the flat top ----
  const top = inset(BODY, 0.9)
  walls(slate, BODY, EAVE, TOP, top)
  cap(slate, top, TOP)

  // ---- windows on the two long sides: paired lights in each bay ----
  const north: [XY, XY] = [[18.4, 10.87], [2.4, 6.1]] // Wellington, eastern stretch
  const north2: [XY, XY] = [[2.4, 6.1], NW]
  const south: [XY, XY] = [SW, [5.4, -2.6]]
  const south2: [XY, XY] = [[5.4, -2.6], [18.9, -2.6 + (13.5 * 9.66) / 15]] // on the wall's own line (was 0.04 m off it at the east end)
  for (const [a, b] of [north, north2, south, south2]) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    // each bay: one broad panel per storey (the real paired lights read as one
    // opening between brick piers), round-headed in the fourth storey
    const pitch = 3.5, n = Math.max(1, Math.floor((L - 1.6) / pitch)), st = (L - n * pitch) / 2
    for (let k = 0; k < n; k++) {
      const c = st + (k + 0.5) * pitch
      for (const r of ROWS) {
        if (r.round) archWin(win, a, b, c - 1.0, c + 1.0, r.z0, r.z1 - 1.0, 8)
        else archWin(win, a, b, c - 0.95, c + 0.95, r.z0, r.z1, 0)
      }
    }
  }

  // ---- dormers along both mansards: brick gables with copper caps ----
  const dormers = (a: XY, b: XY, n: number, s0: number, s1: number) => {
    const { u, n: nn, P } = onWall(a, b)
    for (let k = 0; k < n; k++) {
      const s = s0 + ((k + 0.5) * (s1 - s0)) / n
      const p = P(s, 0, -0.5)
      roofDormerOut(brick, copper, win, p[0], p[1], nn[0], nn[1], 2.6, EAVE - 0.2, 3.2, 1.6, true)
      // copper finial on the gable's peak
      const q = P(s, 0, -0.35)
      barOut(copper, [q[0], q[1], EAVE - 0.2 + 3.2 + 1.5], [q[0], q[1], EAVE + 5.8], 0.35)
    }
    void u
  }
  dormers([18.4, 10.87], NW, 7, 3.0, 36.0)
  dormers(SW, [18.9, 6.13], 6, 3.0, 31.0)

  // ---- back wall: plain brick to a stepped parapet, the mural panel ----
  {
    const a = NW, b = SW // the west face, outside to the right (west)
    const { L, P } = onWall(a, b)
    const t = 0.7 // parapet thickness, set into the wall
    // the parapet: a band above the mansard and a raised, stepped middle
    const steps: [number, number, number][] = [[0, L, 22.4], [L * 0.22, L * 0.78, 23.2], [L * 0.36, L * 0.64, 24.0]]
    for (const [s0, s1, z1] of steps) {
      const A = P(s0, 0, 0), B = P(s1, 0, 0), C = P(s1, 0, -t), D = P(s0, 0, -t)
      const r: XY[] = ccwR([[A[0], A[1]], [D[0], D[1]], [C[0], C[1]], [B[0], B[1]]]) // was clockwise: its walls faced in
      walls(brick, r, EAVE - 0.5, z1)
      cap(sand, r, z1)
    }
    // mural: a big panel with its sheet edges, from the third storey to under the parapet
    // (on the wall's two real segments, which meet at a slight angle)
    const MID: XY = [-13.6, -7.0]
    for (const [p0, p1, f0, f1] of [[a, MID, 0.2, 1], [MID, b, 0, 0.8]] as [XY, XY, number, number][]) {
      const w = onWall(p0, p1)
      mural.quad(w.P(w.L * f0, 6.2, 0.06), w.P(w.L * f1, 6.2, 0.06), w.P(w.L * f1, 20.6, 0.06), w.P(w.L * f0, 20.6, 0.06))
    }
    // a few real windows low on the wall, under the mural
    // (each on its own segment of the wall, which bends slightly at MID)
    const L1 = onWall(a, MID).L
    archWin(win, a, MID, L * 0.3 - 0.55, L * 0.3 + 0.55, 1.6, 4.4, 0)
    archWin(win, MID, b, L * 0.7 - L1 - 0.55, L * 0.7 - L1 + 0.55, 1.6, 4.4, 0)
  }

  // ---- the turret: brick to the cornice, a drum storey, the copper cone ----
  cylinder(brick, TX, TY, TR, 0, 22.4, 16)
  course(sand, circleR(TX, TY, TR, 16), 0, 1.2, 0.08)
  course(sand, circleR(TX, TY, TR, 16), 5.0, 0.7, 0.18)
  course(sand, circleR(TX, TY, TR, 16), 16.4, 0.8, 0.14)
  course(copper, circleR(TX, TY, TR, 16), CORNICE, 0.8, 0.45)
  course(copper, circleR(TX, TY, TR, 16), 21.8, 0.7, 0.5)
  cone(copper, TX, TY, TR + 0.3, 22.5, 28.0, 16)
  barOut(copper, [TX, TY, 27.6], [TX, TY, 29.4], 0.35)
  // the turret's windows: three round the point in each storey, the drum's
  // round-headed; each on one flat face of the 16-sided drum (faces centred
  // at multiples of pi/8), 0.06 m off it, facing east, a little north
  const turretWin = (z0: number, z1: number, round: boolean) => {
    for (const k of [-1, 1, 3]) {
      const t0 = ((k - 0.5) * Math.PI) / 8, t1 = ((k + 0.5) * Math.PI) / 8
      const a: XY = [TX + TR * Math.cos(t0), TY + TR * Math.sin(t0)], b: XY = [TX + TR * Math.cos(t1), TY + TR * Math.sin(t1)]
      const w = Math.hypot(b[0] - a[0], b[1] - a[1])
      archWin(win, a, b, 0.16, w - 0.16, z0, round ? z1 - (w - 0.32) / 2 : z1, round ? 6 : 0, 0.06) // 0.16 in from the face ends, so no corner pokes past the next face
    }
  }
  for (const r of ROWS) turretWin(r.z0, r.z1, false)
  turretWin(18.8, 21.4, true)

  return [
    { part: brick, material: BRICK },
    { part: sand, material: SANDSTONE },
    { part: slate, material: SLATE },
    { part: copper, material: COPPER },
    { part: win, material: WIN },
    { part: mural, material: MURAL },
  ]
}

/**
 * A window on wall a→b (outside to the right): s0..s1 along it, sill z0, a
 * round head springing at zs (a real semicircle), or square-headed at zs
 * when `seg` is 0. The same as tor-old-city-hall's `arch`, with the head's
 * fan wound to face out (that one's heads face into the wall and are culled).
 */
export function archWin(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, zs: number, seg = 8, out = 0.06) {
  const { P } = onWall(a, b)
  p.quad(P(s0, z0, out), P(s1, z0, out), P(s1, zs, out), P(s0, zs, out))
  if (seg <= 0) return
  const r = (s1 - s0) / 2, c = (s0 + s1) / 2
  for (let k = 0; k < seg; k++) {
    const t0 = (Math.PI * k) / seg, t1 = (Math.PI * (k + 1)) / seg
    p.tri(P(c, zs, out), P(c + r * Math.cos(t0), zs + r * Math.sin(t0), out), P(c + r * Math.cos(t1), zs + r * Math.sin(t1), out))
  }
}

/** A ring turned counter-clockwise, so walls() faces it outward. */
const ccwR = (r: XY[]): XY[] => (r.reduce((a, p, i) => { const q = r[(i + 1) % r.length]; return a + p[0] * q[1] - q[0] * p[1] }, 0) > 0 ? r : [...r].reverse())

/**
 * A square bar from A to B, w across, with its faces turned outward and
 * both ends closed: the kit's bar() (tor-old-city-hall, used by other
 * models, so left as it is) winds its sides inward, so the finials drew
 * inside out and see-through.
 */
function barOut(p: Part, A: V3, B: V3, w: number) {
  const tmp = new Part()
  kitBar(tmp, A, B, w)
  // (Part stores glTF-frame positions (x, z, -y): turn them back, and wind
  // each triangle to face away from the bar's middle)
  const v = (k: number): V3 => [tmp.pos[k * 3], -tmp.pos[k * 3 + 2], tmp.pos[k * 3 + 1]]
  const m: V3 = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2]
  for (let i = 0; i < tmp.triangles * 3; i += 3) {
    const a = v(i), b = v(i + 1), c = v(i + 2)
    const n = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
    const o = [(a[0] + b[0] + c[0]) / 3 - m[0], (a[1] + b[1] + c[1]) / 3 - m[1], (a[2] + b[2] + c[2]) / 3 - m[2]]
    if (n[0] * o[0] + n[1] * o[1] + n[2] * o[2] > 0) p.tri(a, b, c); else p.tri(a, c, b)
  }
}

/**
 * The kit's roofDormer (tor-old-city-hall), rebuilt here with every face
 * wound to face out and the dormer closed: the same front wall and gable,
 * cheeks, gabled copper roof and round-headed window, plus the roof's
 * underside (it overhangs the front and cheeks, and from below showed
 * through), its back gable (the roof runs back above the flat top, and
 * stood open there), and the window's head wound to face out. Front wall
 * at (x, y) facing (dx, dy), w wide, sill z0, h tall to its eave, `back`
 * metres into the roof.
 */
function roofDormerOut(wall: Part, roof: Part, win: Part, x: number, y: number, dx: number, dy: number, w: number, z0: number, h: number, back: number, round = false) {
  const ux = -dy, uy = dx
  const F = (s: number, d: number, z: number): V3 => [x + ux * s + dx * d, y + uy * s + dy * d, z]
  const zp = z0 + h + w * 0.6, e = 0.25
  const mid = F(0, -back / 2, z0 + h / 2)
  /** A triangle wound to face away from `ref` (or toward it). */
  const tri = (p: Part, a: V3, b: V3, c: V3, ref: V3, toward = false) => {
    const n = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
    const m = [(a[0] + b[0] + c[0]) / 3 - ref[0], (a[1] + b[1] + c[1]) / 3 - ref[1], (a[2] + b[2] + c[2]) / 3 - ref[2]]
    if ((n[0] * m[0] + n[1] * m[1] + n[2] * m[2] > 0) !== toward) p.tri(a, b, c); else p.tri(a, c, b)
  }
  const quad = (p: Part, a: V3, b: V3, c: V3, d: V3, ref: V3, toward = false) => { tri(p, a, b, c, ref, toward); tri(p, a, c, d, ref, toward) }
  // front wall and gable, back gable, cheeks
  for (const d of [0, -back]) {
    quad(wall, F(-w / 2, d, z0), F(w / 2, d, z0), F(w / 2, d, z0 + h), F(-w / 2, d, z0 + h), mid)
    tri(wall, F(-w / 2, d, z0 + h), F(w / 2, d, z0 + h), F(0, d, zp), F(0, d === 0 ? -1 : -back + 1, z0 + h))
  }
  for (const sd of [-1, 1]) quad(wall, F((sd * w) / 2, 0, z0), F((sd * w) / 2, -back, z0), F((sd * w) / 2, -back, z0 + h), F((sd * w) / 2, 0, z0 + h), mid)
  // the gabled roof: each slope faces up and out, its underside down and in
  const under = F(0, -back / 2, z0)
  for (const sd of [-1, 1]) {
    const A = F(sd * (w / 2 + e), e, z0 + h - 0.1), B = F(sd * (w / 2 + e), -back - e, z0 + h - 0.1), C = F(0, -back - e, zp), D = F(0, e, zp)
    quad(roof, A, B, C, D, under)
    quad(roof, A, B, C, D, under, true)
  }
  // the roof's gable ends, front and back, closing the space under its overhang
  for (const d of [e, -back - e]) tri(roof, F(-w / 2 - e, d, z0 + h - 0.1), F(w / 2 + e, d, z0 + h - 0.1), F(0, d, zp), F(0, d === e ? -1 : -back + 1, z0 + h))
  // the window, facing out of the front
  const ww = w * 0.5, zt = z0 + h - 0.3 - (round ? ww / 2 : 0), front = F(0, 1, z0 + h / 2)
  const out: V3 = [front[0] + dx * 10, front[1] + dy * 10, front[2]]
  quad(win, F(-ww / 2, 0.06, z0 + 0.5), F(ww / 2, 0.06, z0 + 0.5), F(ww / 2, 0.06, zt), F(-ww / 2, 0.06, zt), out, true)
  if (round) for (let k = 0; k < 6; k++) {
    const t0 = Math.PI - (Math.PI * k) / 6, t1 = Math.PI - (Math.PI * (k + 1)) / 6
    tri(win, F(0, 0.06, zt), F((ww / 2) * Math.cos(t0), 0.06, zt + (ww / 2) * Math.sin(t0)), F((ww / 2) * Math.cos(t1), 0.06, zt + (ww / 2) * Math.sin(t1)), out, true)
  }
}

/** Extra corners along each edge, at most `step` apart (straight edges stay straight). */
export function densify(r: XY[], step: number): XY[] {
  const out: XY[] = []
  r.forEach((a, i) => {
    const b = r[(i + 1) % r.length], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step))
    for (let k = 0; k < n; k++) out.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n])
  })
  return out
}

if (import.meta.main) {
  await writeModel('tor-gooderham-building.glb', 'Gooderham Building', [43.6483791, -79.3743335], 0, build(), 5000, 250_000)
}
