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
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, walls, cap, inset, onWall, circleR, course, cylinder, cone, roofDormer, bar, writeModel, type Row } from './tor-old-city-hall'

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
  const south2: [XY, XY] = [[5.4, -2.6], [18.9, 6.13]]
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
      roofDormer(brick, copper, win, p[0], p[1], nn[0], nn[1], 2.6, EAVE - 0.2, 3.2, 1.6, true)
      // copper finial on the gable's peak
      const q = P(s, 0, -0.35)
      bar(copper, [q[0], q[1], EAVE - 0.2 + 3.2 + 1.5], [q[0], q[1], EAVE + 5.8], 0.35)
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
      const r: XY[] = [[A[0], A[1]], [D[0], D[1]], [C[0], C[1]], [B[0], B[1]]]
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
    for (const s of [L * 0.3, L * 0.7]) archWin(win, a, b, s - 0.55, s + 0.55, 1.6, 4.4, 0)
  }

  // ---- the turret: brick to the cornice, a drum storey, the copper cone ----
  cylinder(brick, TX, TY, TR, 0, 22.4, 16)
  course(sand, circleR(TX, TY, TR, 16), 0, 1.2, 0.08)
  course(sand, circleR(TX, TY, TR, 16), 5.0, 0.7, 0.18)
  course(sand, circleR(TX, TY, TR, 16), 16.4, 0.8, 0.14)
  course(copper, circleR(TX, TY, TR, 16), CORNICE, 0.8, 0.45)
  course(copper, circleR(TX, TY, TR, 16), 21.8, 0.7, 0.5)
  cone(copper, TX, TY, TR + 0.3, 22.5, 28.0, 16)
  bar(copper, [TX, TY, 27.6], [TX, TY, 29.4], 0.35)
  // the turret's windows: three round the point in each storey, the drum's round-headed
  const turretWin = (z0: number, z1: number, round: boolean) => {
    for (const t of [-0.75, 0, 0.75]) {
      const ang = 0.3 + t * 1.05 // facing east, a little north (the corner's bisector)
      const a: XY = [TX + TR * Math.cos(ang - 0.27), TY + TR * Math.sin(ang - 0.27)]
      const b: XY = [TX + TR * Math.cos(ang + 0.27), TY + TR * Math.sin(ang + 0.27)]
      const w = Math.hypot(b[0] - a[0], b[1] - a[1])
      archWin(win, a, b, 0.04, w - 0.04, z0, round ? z1 - (w - 0.08) / 2 : z1, round ? 6 : 0, 0.08)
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
