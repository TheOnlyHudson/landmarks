/**
 * Ronald Reagan Washington National Airport, Terminal 2 — procedural,
 * CC0-1.0, no textures.
 * bun generators/dc-dca-terminal-2.ts
 *
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 342°, the
 * hall's long axis (OSM edges 161–163°). +y runs NNW along National Hall, +x
 * is airside (ENE, towards the runways and the Potomac). The anchor
 * (-77.0430176, 38.8542600) is the area centroid of the two "Terminal 2"
 * outlines, way/55970519 and way/55970523. y = 0 is the arrivals roadway at
 * the landside foot (lidar NAVD88 4.4 m, the lowest ground under the plan);
 * the apron is 0.6 m higher. elevation 0.
 *
 * What it is: Cesar Pelli's Terminal 2 (1997): National Hall, a 370 m hall
 * roofed by 54 square steel sail-vault domes in two rows of 27, each with an
 * oculus lantern, a full-height arched glass wall to the airfield, and on
 * the landside two tiers of gold-rimmed arches (the departures curb canopy
 * and the glass lunettes) under the domes; lower vaulted bays at both ends;
 * the 1997 FAA control tower rising from the landside edge north of the
 * middle; Piers B, C and D; the 2021 "Project Journey" works: Concourse E
 * and its connector to the north, and the two security-checkpoint buildings
 * west of the departures roadway; the low connector south to Terminal 1.
 * Also drawn: the elevated departures roadway deck along the landside
 * (x −72…−56, lidar 10.8 m), outside the OSM outlines, so the arrivals
 * frontage sits in its shadow as in every landside photo; jet-bridge stubs
 * off each pier head. Not modelled: Terminal 1 (way/55970540), the garages,
 * the Metro station (way/1208878101) and the ground-level roads (the map's).
 *
 * Replaces way/55970519, way/55970523 (the outlines), way/472272250
 * (National Hall part), way/1112289868 and way/1112289869 (tower parts).
 * tools/overlap.ts: ok (nothing else under the model).
 *
 * Evidence
 * - OSM (measured): the outlines above; hall part x −57.7…−6.5, y −315…131;
 *   tower part centre (−45.8, 53.0), 9.2 m across; pier, head, connector and
 *   checkpoint rectangles read off the outlines in this frame.
 * - USGS 3DEP lidar VA_NorthernVA_1_B22 (flight 2022, after Concourse E
 *   opened), 1 m grids, heights above y = 0 (measured): dome crowns 24.2,
 *   airside arch crowns 22.2, bay corners ~19.9 (the dsm reads the valleys
 *   high, so corners are drawn at 19.2), crowns every 13.7 m (published
 *   bay 44'3"–45 ft), 27 bays from y 130.6 to −239.8; landside lunette crowns
 *   18.2, curb canopy crowns 16.8 / valleys 15.5; departures roadway deck
 *   10.8; lower end vaults crown 18.4 / valley 16.6 (x −24…−7.7, 5 bays at
 *   each end); departures-level roof 11.2, south raised block 16.3; tower cab
 *   roof 61.6–62.7 (cab ~12 m across, centre (−44, 54.5)); Pier C and D roots
 *   15.2 / 14.6, bodies 9.7 with 11.8 centre strips, heads 9.7 with 13.0
 *   raised centres; Pier B root 15.5, head 9.7 / 13.6; Concourse E main hall
 *   15.1 with an 18.3 clerestory on its diagonal, connector 11.6 (14.2 at its
 *   root), E pier 11.6, E head 9.8 / 13.5; checkpoints' mono-pitch roofs
 *   18 → 13 (north) and 18.9 → 14.6 (south); T1 connector 9.0 → 7.3.
 * - Published: architect Cesar Pelli, opened 27 July 1997; 54 domes, each a
 *   45 ft square steel bay with a glass oculus (Pelli, "National Airport
 *   Terminal", via Greater Greater Washington; AISC Modern Steel 1999 gives
 *   44'3"); Concourse E, 14 gates, opened April 2021; the two checkpoint
 *   buildings opened 9 Nov 2021 (Wikipedia, "Ronald Reagan Washington
 *   National Airport").
 * - USGS NAIP orthophoto (public domain): plan, dome oculi on a 13.5 m grid,
 *   two rows of domes, the landside vault strip, pier roofs.
 * - Photos (all opened and compared):
 *   "Aerial view of Ronald Reagan Washington National Airport ...
 *   LCCN2011634628" (Carol M. Highsmith, public domain), landside from WSW;
 *   "ReganNationalDCA-PaxTerminalAndTower (29029032314).jpg" (formulanone,
 *   CC BY-SA 2.0), airside glass wall and tower; "Ronald Reagan Washington
 *   National Airport (7088924069).jpg" (redlegsfan21, CC BY 2.0), landside
 *   curb, tower; "Air Traffic Control (87386298).jpg" and "Ronald Reagan
 *   Washington National Airport - entrance and control tower.jpg" (dbking,
 *   CC BY 2.0), gold landside arches, tower drum; "DCA Control Tower &
 *   Terminal C DCA 07 2010 9837/9841/9842.JPG" (Mariordo, CC BY-SA 3.0),
 *   landside from the Metro; "DCA 12 2014 668/669/670.JPG" (Mariordo,
 *   CC BY-SA 4.0), airside; "NewConcourse-RonaldReaganWashingtonNational
 *   Airport.jpg" (Duane Lempke, public domain), Concourse E from the NE;
 *   "Washington National terminal B/C airside, 1990s" (airbus777, Flickr,
 *   CC BY 2.0); night: "22.WMATA.RRWNA.VA.08mar07" (Elvert Barnes, CC BY
 *   2.0) and "Ronald Reagan National Airport Metro station" (m01229, CC BY
 *   2.0). Interiors (Highsmith PD; Becker CC BY 3.0) for the dome form.
 * - Estimated from photos: the tower profile against the 61.6 m lidar roof
 *   (shaft to 36, flare to 41, banded drum to 55.4, gallery, cab glass
 *   56.4–60.6), five dark drum bands between pale ones, a projecting
 *   gallery ring, white cab mullions, cap and a 4 m mast; the shaft is
 *   12-ribbed (fluted) as in the photos; airside glass base 3.4 m and transom at ~10 m; the
 *   airside arch rims white, the landside ones gold; canopy and lunette
 *   springing heights (drawn ~1.5 m below the lidar valleys so the arches
 *   read); arrivals-level windows, one per bay; pier window bands 4.6–8.4 m.
 * - Colours from the daylight photos, with contrast pushed for phone size:
 *   precast walls warm beige, domes silver-grey metal with white steel rims
 *   on every bay line and a white lantern on each, landside arch steel
 *   golden yellow, airside rims and the tower white, glass grey-blue,
 *   pier roofs and the deck top a darker grey. The arrivals frontage under
 *   the deck is drawn as a dark shadowed band (roof grey) between piers.
 * - Night: glass walls, lunettes, pier window bands, the cab glass and the
 *   tower's five drum bands glow (window); the white material (tower,
 *   rims, lanterns) carries _FLOODLIGHT on the tower only, as in the night
 *   photos. The arrivals band does not glow (in reality it is lit).
 * - Doubts: the checkpoints are drawn solid to the ground, though the
 *   arrivals road may pass under them; the roadway decks between them and
 *   the hall are left to the map; the dome lanterns are flat discs; Concourse
 *   E's facade detail rests on one aerial photo; OSM's tower dome part
 *   (min_height 30, height 54) disagrees with the lidar (cab roof ~62 m) and
 *   was not followed. The cab glass is `window`, so it glows at night,
 *   where the real cab is kept dim; the six-material limit left no room
 *   for a separate dark glass.
 */
import { Part, cross, sub, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cbox, rect, qf, save, type Rect, type XY } from './dc-white-house'

// ---------------------------------------------------------------------------
// Parts, one per material.
const wall = new Part() // pale pinkish-beige precast: walls, piers, the tower
const metal = new Part() // the silver-grey standing-seam domes and vaults
const gold = new Part() // the painted golden-yellow steel arches
const win = new Part() // glass walls and window bands (lit at night)
const roof = new Part() // flat roofs of the piers and concourses
const white = new Part() // white steel and render: the rims, lanterns and the control tower

/** A quad facing `n`, written without UVs so coplanar neighbours share vertices. */
function qz(p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) {
  const f = cross(sub(b, a), sub(c, a))
  if (Math.hypot(f[0], f[1], f[2]) < 1e-9) return
  if (f[0] * n[0] + f[1] * n[1] + f[2] * n[2] < 0) [a, b, c, d] = [d, c, b, a]
  p.tri(a, b, c); p.tri(a, c, d)
}
const unit = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }

/**
 * A smooth surface over a (u, v) grid in [-1, 1]², with analytic normals.
 * `n` gives the outward normal; Part.tri winds each face to agree with it.
 */
function surface(p: Part, f: (u: number, v: number) => V3, n: (u: number, v: number) => V3, nu: number, nv: number) {
  const P: V3[][] = [], N: V3[][] = []
  for (let i = 0; i <= nu; i++) {
    P.push([]); N.push([])
    for (let j = 0; j <= nv; j++) {
      const u = -1 + (2 * i) / nu, v = -1 + (2 * j) / nv
      P[i].push(f(u, v)); N[i].push(unit(n(u, v)))
    }
  }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    p.tri(P[i][j], P[i + 1][j], P[i + 1][j + 1], undefined, undefined, undefined, [N[i][j], N[i + 1][j], N[i + 1][j + 1]])
    p.tri(P[i][j], P[i + 1][j + 1], P[i][j + 1], undefined, undefined, undefined, [N[i][j], N[i + 1][j + 1], N[i][j + 1]])
  }
}

/**
 * A sail vault over a rectangular bay: corners lowest at z0, each edge an
 * arch rising `a` at its middle, the crown at z0 + 2a + b. This is the shape
 * the lidar reads over every one of National Hall's 54 bays.
 */
function sailVault(p: Part, cx: number, cy: number, hx: number, hy: number, z0: number, a: number, b: number, n = 4) {
  const z = (u: number, v: number) => z0 + a * (1 - u * u) + a * (1 - v * v) + b * (1 - u * u) * (1 - v * v)
  surface(p, (u, v) => [cx + u * hx, cy + v * hy, z(u, v)], (u, v) => {
    const du = (-2 * a * u - 2 * b * u * (1 - v * v)) / hx
    const dv = (-2 * a * v - 2 * b * v * (1 - u * u)) / hy
    return [-du, -dv, 1]
  }, n, n)
}

/** A barrel vault over x0..x1 (its axis along x), springing at zs on y0 and y1, crown zc. */
function vaultX(p: Part, x0: number, x1: number, y0: number, y1: number, zs: number, zc: number, n = 4) {
  const cy = (y0 + y1) / 2, hy = (y1 - y0) / 2, r = zc - zs
  surface(p, (u, v) => [lerp(x0, x1, (u + 1) / 2), cy + v * hy, zs + r * (1 - v * v)], (_u, v) => [0, (2 * r * v) / hy, 1], 1, n)
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/**
 * A ruled roof between two arches facing x: at xa the arch springs at za
 * and rises ra, at xb it springs at zb and rises rb, both across y0..y1.
 */
function ruled(p: Part, xa: number, xb: number, y0: number, y1: number, za: number, ra: number, zb: number, rb: number, n = 4) {
  const cy = (y0 + y1) / 2, hy = (y1 - y0) / 2, dx = xb - xa
  const z = (s: number, v: number) => lerp(za + ra * (1 - v * v), zb + rb * (1 - v * v), s)
  surface(p, (u, v) => [lerp(xa, xb, (u + 1) / 2), cy + v * hy, z((u + 1) / 2, v)], (u, v) => {
    const s = (u + 1) / 2
    const dzdx = (zb + rb * (1 - v * v) - za - ra * (1 - v * v)) / dx
    const dzdy = (-2 * v * lerp(ra, rb, s)) / hy
    return [-dzdx, -dzdy, 1]
  }, 1, n)
}

/**
 * An arch-headed bay of wall in a vertical plane: x = at facing ±x
 * (`axis` 'x'), or y = at facing ±y (`axis` 'y'). It spans a0..a1 along the
 * wall, from zb up to the arch zs + rise·(1 − t²); the top `band` metres go
 * to `bandPart` (the gold rim), the rest to `body`.
 */
function archBay(body: Part | null, bandPart: Part, axis: 'x' | 'y', at: number, sgn: 1 | -1, a0: number, a1: number, zb: number, zs: number, rise: number, band: number, n = 4) {
  const nrm: V3 = axis === 'x' ? [sgn, 0, 0] : [0, sgn, 0]
  const P = (a: number, z: number, d = 0): V3 => (axis === 'x' ? [at + sgn * d, a, z] : [a, at + sgn * d, z])
  const arch = (t: number) => zs + rise * (1 - t * t)
  for (let k = 0; k < n; k++) {
    const t0 = -1 + (2 * k) / n, t1 = -1 + (2 * (k + 1)) / n
    const s0 = lerp(a0, a1, (t0 + 1) / 2), s1 = lerp(a0, a1, (t1 + 1) / 2)
    const h0 = arch(t0), h1 = arch(t1)
    qz(bandPart, P(s0, h0 - band, 0.05), P(s1, h1 - band, 0.05), P(s1, h1, 0.05), P(s0, h0, 0.05), nrm)
    if (body && Math.max(h0, h1) - band > zb) qz(body, P(s0, zb), P(s1, zb), P(s1, Math.max(zb, h1 - band)), P(s0, Math.max(zb, h0 - band)), nrm)
  }
}

/** A flat panel in a vertical plane (as `archBay`), lifted d off it. */
function flat(p: Part, axis: 'x' | 'y', at: number, sgn: 1 | -1, a0: number, a1: number, z0: number, z1: number, d = 0.04) {
  const nrm: V3 = axis === 'x' ? [sgn, 0, 0] : [0, sgn, 0]
  const P = (a: number, z: number): V3 => (axis === 'x' ? [at + sgn * d, a, z] : [a, at + sgn * d, z])
  qz(p, P(a0, z0), P(a1, z0), P(a1, z1), P(a0, z1), nrm)
}

/** A box of wall with a flat roof cap, its walls in `wall` and its top in `top`. */
function boxRoof(r: Rect, z0: number, z1: number, top: Part = roof, c = 0) {
  cbox(wall, r, z0, z1, { c, b: 0.4, top })
}

/** A vertical prism over a polygon (any winding) whose roof slopes in x: zw at xw, ze at xe. */
function monoPitch(walls: Part, top: Part, pts: XY[], xw: number, zw: number, xe: number, ze: number) {
  let area = 0
  for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1] }
  const ccw = area > 0 ? pts : [...pts].reverse()
  const zt = (x: number) => lerp(zw, ze, (x - xw) / (xe - xw))
  for (let i = 0; i < ccw.length; i++) {
    const a = ccw[i], b = ccw[(i + 1) % ccw.length]
    walls.tri([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], zt(b[0])]); walls.tri([a[0], a[1], 0], [b[0], b[1], zt(b[0])], [a[0], a[1], zt(a[0])])
  }
  const t = ccw.map(([x, y]) => [x, y, zt(x)] as V3)
  for (let i = 1; i < t.length - 1; i++) top.tri(t[0], t[i], t[i + 1])
}

// ===========================================================================
// National Hall: plan and heights (model frame, metres above the landside
// road at y = 0 of the model).
// ===========================================================================
const P = 13.72 // bay pitch along the hall (45 ft, Pelli; lidar crowns every 13.7 m)
const Y_N = 130.6 // north end of the domed hall (lidar)
const N_BAYS = 27 // 27 bays × 2 rows = the 54 domes
const Y_S = Y_N - N_BAYS * P
const X_AIR = -7.7 // the glass wall facing the runways (OSM, lidar)
const X_MID = -23.1 // between the two rows of domes
const X_DOME_W = -38.5 // west edge of the domes (lidar)
const X_LUN = -46 // the lunette wall over the departures curb
const X_LAND = -56 // the curb canopy's front and the arrivals-level wall (OSM)

const DEPART = 10.8 // the departures roadway deck, level with the curb (lidar)
// Domes (lidar crown 24.2, airside arch crown 22.2, corners ~19.9), drawn a
// little bolder so the scallops read at phone size.
const D_Z0 = 19.2, D_A = 3.0, D_B = -0.8
const D_SPRING = D_Z0, D_RISE = D_A
// Curb canopy vaults (lidar crown 16.8, valley 15.5) and the lunettes behind them (crown 18.2).
const CAN_ZS = 13.2, CAN_ZC = 16.9
const LUN_ZS = 14.4, LUN_ZC = 18.6
const AIR_BASE = 3.4 // top of the low apron-level base under the airside glass (photos)

const yb = (k: number) => Y_N - k * P // bay boundaries, k = 0 (north) … N_BAYS (south)

// ---- Arrivals-level block under the whole hall.
cbox(wall, rect(X_LAND, X_AIR - 0.3, Y_S, Y_N), 0, DEPART, { top: wall })
// Arrivals-level frontage, in the deep shadow of the departures deck: drawn
// as a dark shadowed band behind precast piers every second bay.
function arrivals(y0: number, y1: number) {
  flat(roof, 'x', X_LAND, -1, y0, y1, 0.6, DEPART - 1.4, 0.03)
  for (let y = y0 + 2 * P; y < y1 - 1; y += 2 * P) flat(wall, 'x', X_LAND, -1, y - 0.8, y + 0.8, 0, DEPART - 1.2, 0.08)
}
arrivals(Y_S, Y_N)
// Base ledge on the airside, under the glass wall.
cbox(wall, rect(X_AIR - 0.4, X_AIR + 0.5, Y_S, Y_N), AIR_BASE - 1.0, AIR_BASE, { b: 0.25, bottom: true })

// ---- The domes, two rows of 27.
for (let k = 0; k < N_BAYS; k++) {
  const cy = (yb(k) + yb(k + 1)) / 2
  for (const [x0, x1] of [[X_DOME_W, X_MID], [X_MID, X_AIR]]) {
    sailVault(metal, (x0 + x1) / 2, cy, (x1 - x0) / 2, P / 2, D_Z0, D_A, D_B)
    // the white lantern over each dome's oculus, a short drum drawn as a box
    const cx = (x0 + x1) / 2, top = D_Z0 + 2 * D_A + D_B
    cbox(white, rect(cx - 1.4, cx + 1.4, cy - 1.4, cy + 1.4), top - 0.5, top + 1.3, { top: true })
  }
}
// The white steel arches between the domes: a rim along every bay line
// across both rows, and one down the valley between the rows, so each dome
// reads as its own bay. Flat strips laid just proud of the crease.
function rim(axis: 'x' | 'y', at: number, a0: number, a1: number, w = 1.5, n = 3) {
  const arch = (t: number) => D_Z0 + D_A * (1 - t * t) + 0.8
  const P = (s: number, o: number, z: number): V3 => (axis === 'y' ? [s, at + o, z] : [at + o, s, z])
  const up: V3 = [0, 0, 1], N: V3[] = [up, up, up]
  for (let k = 0; k < n; k++) {
    const t0 = -1 + (2 * k) / n, t1 = -1 + (2 * (k + 1)) / n
    const s0 = lerp(a0, a1, (t0 + 1) / 2), s1 = lerp(a0, a1, (t1 + 1) / 2)
    // one shared (up) normal, so the segments weld into one strip
    const A = P(s0, -w / 2, arch(t0)), B = P(s1, -w / 2, arch(t1)), C = P(s1, w / 2, arch(t1)), D = P(s0, w / 2, arch(t0))
    white.tri(A, B, C, undefined, undefined, undefined, N)
    white.tri(A, C, D, undefined, undefined, undefined, N)
  }
}
for (let k = 1; k < N_BAYS; k++) for (const [x0, x1] of [[X_DOME_W, X_MID], [X_MID, X_AIR]]) rim('y', yb(k), x0, x1)
for (let k = 0; k < N_BAYS; k++) rim('x', X_MID, yb(k + 1), yb(k))

// ---- Airside: the full-height glass wall, one arch-headed bay per dome.
for (let k = 0; k < N_BAYS; k++) {
  const y0 = yb(k + 1), y1 = yb(k)
  archBay(win, white, 'x', X_AIR, 1, y0, y1, AIR_BASE, D_SPRING, D_RISE, 1.1) // the airside rims are white
  // the steel piers between bays
  flat(white, 'x', X_AIR, 1, y1 - 0.55, y1 + 0.55, AIR_BASE, D_SPRING - 0.5, 0.08)
  // one transom across the glass at the mezzanine line
  flat(white, 'x', X_AIR, 1, y0 + 0.55, y1 - 0.55, 9.6, 10.2, 0.07)
}
flat(white, 'x', X_AIR, 1, Y_S - 0.55, Y_S + 0.55, AIR_BASE, D_SPRING - 0.5, 0.08)

// ---- Landside: curb canopy vaults, and the glass lunettes behind them
// whose roofs climb to the west row of domes.
for (let k = 0; k < N_BAYS; k++) {
  const y0 = yb(k + 1), y1 = yb(k)
  vaultX(metal, X_LAND, X_LUN, y0, y1, CAN_ZS, CAN_ZC)
  archBay(null, gold, 'x', X_LAND, -1, y0, y1, CAN_ZS, CAN_ZS, CAN_ZC - CAN_ZS, 1.1)
  archBay(win, gold, 'x', X_LUN, -1, y0, y1, DEPART, LUN_ZS, LUN_ZC - LUN_ZS, 1.1)
  // the lunette roof climbs from the lunette's arch to the domes' west arch
  ruled(metal, X_LUN, X_DOME_W, y0, y1, LUN_ZS, LUN_ZC - LUN_ZS, D_SPRING, D_RISE)
}
// The canopy's soffit, so it reads solid from a low view.
qf(wall, [X_LAND, Y_S, CAN_ZS - 0.05], [X_LUN, Y_S, CAN_ZS - 0.05], [X_LUN, Y_N, CAN_ZS - 0.05], [X_LAND, Y_N, CAN_ZS - 0.05], [0, 0, -1])
// The departures-level wall under the canopy is the lunettes' glass (archBay from DEPART).

// The elevated departures roadway along the landside (lidar deck 10.8 m,
// x −74…−56; drawn from the checkpoints' face at −72): a pale concrete slab
// with a dark roadway top on round-ish piers, so the arrivals frontage sits
// in its shadow as in every landside photo. It stands over the map's road.
const Y_NN = 199.2 // north end of the hall block (lidar; OSM 197–210)
const Y_SS = -305 // south end of the hall block (lidar; OSM −304)
cbox(wall, rect(-72, X_LAND, Y_SS, Y_NN), DEPART - 1.3, DEPART, { top: roof, bottom: true })
for (let y = Y_SS + 12; y < Y_NN - 6; y += 3 * P) cbox(wall, rect(-65.2, -63.2, y - 1, y + 1), 0, DEPART - 1.3, { top: false })

// ---- End walls of the domed hall: arch-headed gables over each row and flat ends to the vaults.
for (const [y, s] of [[Y_N, 1], [Y_S, -1]] as [number, 1 | -1][]) {
  const base = 11.2 // the lower roofs beyond each end (lidar)
  for (const [x0, x1] of [[X_DOME_W, X_MID], [X_MID, X_AIR]]) archBay(win, gold, 'y', y, s, x0, x1, base, D_SPRING, D_RISE, 0.9)
  qf(wall, [X_LUN, y, base], [X_DOME_W, y, base], [X_DOME_W, y, D_SPRING], [X_LUN, y, LUN_ZS], [0, s, 0])
  qf(wall, [X_LAND, y, 0], [X_AIR, y, 0], [X_AIR, y, base], [X_LAND, y, base], [0, s, 0])
}

// ===========================================================================
// The control tower (1997), on the landside edge north of the middle.
// Twelve-sided, as its faceted shaft is. Heights: lidar cab roof 61.6 m,
// the rest scaled from photos (see header).
// ===========================================================================
const TX = -44.8, TY = 53.8
const N_T = 12
const tring = (r: number, z: number, n = N_T, rot = 0.5): V3[] =>
  Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * (i + rot)) / n; return [TX + r * Math.cos(a), TY + r * Math.sin(a), z] as V3 })
/** The fluted shaft: 24 points, alternately on the ribs and in the flutes. */
const flute = (r: number, z: number): V3[] => tring(r, z, 2 * N_T, 0.5).map((p, i) => i % 2 ? p : [TX + (p[0] - TX) * 0.9, TY + (p[1] - TY) * 0.9, z] as V3)
{
  // slender fluted shaft (OSM part 9.2 m across), flaring out to the drum
  white.loft([flute(4.5, 0), flute(4.3, 35.5)])
  white.loft([tring(4.25, 35.5), tring(4.6, 37.5), tring(5.6, 39.6), tring(6.3, 41.4)])
  // the equipment drum and its five dark window bands (pale bands between)
  white.loft([tring(6.3, 41.4), tring(6.45, 55.2)])
  for (const z0 of [42.6, 45.2, 47.8, 50.4, 53.0]) {
    const a = tring(6.44, z0), b = tring(6.49, z0 + 1.2)
    for (let i = 0; i < N_T; i++) { const j = (i + 1) % N_T; win.quad(a[i], a[j], b[j], b[i]) }
  }
  // the projecting gallery ring under the cab
  white.loft([tring(6.45, 55.2), tring(7.7, 55.5), tring(7.7, 56.3), tring(6.2, 56.4)])
  // the cab: tall dark glass leaning out, with white mullions at each facet
  win.loft([tring(6.2, 56.4), tring(7.0, 60.6)])
  for (let i = 0; i < N_T; i++) {
    const a = (2 * Math.PI * i) / N_T, c = Math.cos(a), sn = Math.sin(a)
    const P = (r: number, z: number, o: number): V3 => [TX + r * c - o * sn, TY + r * sn + o * c, z]
    const n: V3 = [c, sn, 0]
    qz(white, P(6.27, 56.4, -0.2), P(6.27, 56.4, 0.2), P(7.07, 60.6, 0.2), P(7.07, 60.6, -0.2), n)
  }
  // the roof: an overhanging white rim, a low cap and the antenna mast
  white.loft([tring(7.0, 60.6), tring(7.4, 60.9), tring(7.4, 61.6), tring(5.0, 62.1), tring(3.0, 62.4)])
  white.cap(tring(3.0, 62.4), true)
  cbox(white, rect(TX - 0.45, TX + 0.45, TY - 0.45, TY + 0.45), 62.4, 66.5, { top: true })
}

// ===========================================================================
// North of the domes: the lower vaulted bays, the departures-level roof,
// the north security checkpoint and Pier D's root.
// ===========================================================================
cbox(wall, rect(X_LAND, X_AIR - 0.3, Y_N, Y_NN), 0, 11.2, { top: roof, b: 0.3 })
for (let k = 0; k < 5; k++) {
  const y0 = Y_N + k * P * (Y_NN - Y_N) / (5 * P), y1 = Y_N + (k + 1) * (Y_NN - Y_N) / 5
  vaultX(metal, -24.5, X_AIR, y0, y1, 16.4, 18.4)
  archBay(win, gold, 'x', X_AIR, 1, y0, y1, 11.2, 16.4, 2.0, 0.8)
  archBay(wall, wall, 'x', -24.5, -1, y0, y1, 11.2, 16.4, 2.0, 0)
}
qf(wall, [-24.5, Y_NN, 11.2], [X_AIR, Y_NN, 11.2], [X_AIR, Y_NN, 16.4], [-24.5, Y_NN, 16.4], [0, 1, 0])
flat(win, 'y', Y_NN, 1, -23, X_AIR - 1, 11.8, 15.4)
arrivals(Y_N, Y_NN)

// North security checkpoint (2021), west of the departures roadway: a
// mono-pitch roof falling towards the road (lidar 18 → 13 m).
monoPitch(wall, roof, [[-91, 76], [-72, 76], [-72, 190], [-91, 190]], -91, 18.0, -72, 13.0)
flat(win, 'x', -72, 1, 78, 188, 4.0, 8.4)
flat(win, 'x', -91, -1, 78, 188, 9.0, 14.6)

// ===========================================================================
// Piers: flat-roofed two-storey concourses with a band of gate-lounge
// windows, a raised clerestory strip along the middle and a wider head.
// ===========================================================================
function pier(body: Rect, h: number, axis: 'x' | 'y', strip?: Rect, stripH = 0) {
  boxRoof(body, 0, h)
  const zb = 4.6, zt = Math.min(h - 1.4, 8.4)
  if (axis === 'x') {
    flat(win, 'y', body.y0, -1, body.x0 + 1.5, body.x1 - 1.5, zb, zt)
    flat(win, 'y', body.y1, 1, body.x0 + 1.5, body.x1 - 1.5, zb, zt)
  } else {
    flat(win, 'x', body.x0, -1, body.y0 + 1.5, body.y1 - 1.5, zb, zt)
    flat(win, 'x', body.x1, 1, body.y0 + 1.5, body.y1 - 1.5, zb, zt)
  }
  if (strip) cbox(wall, strip, h, stripH, { top: roof })
}
function head(r: Rect, h: number, strip?: Rect, stripH = 0) {
  boxRoof(r, 0, h)
  flat(win, 'x', r.x1, 1, r.y0 + 1.5, r.y1 - 1.5, 4.6, h - 1.6)
  flat(win, 'y', r.y0, -1, r.x0 + 1.5, r.x1 - 1.5, 4.6, h - 1.6)
  flat(win, 'y', r.y1, 1, r.x0 + 1.5, r.x1 - 1.5, 4.6, h - 1.6)
  if (strip) cbox(wall, strip, h, stripH, { top: roof })
  // jet bridges: grey stubs off the head's three outer faces, at door height
  const yc = (r.y0 + r.y1) / 2
  jet(rect(r.x1, r.x1 + 16, yc - 1.6, yc + 1.6))
  jet(rect(r.x1 - 14, r.x1 - 10.8, r.y1, r.y1 + 15))
  jet(rect(r.x1 - 14, r.x1 - 10.8, r.y0 - 15, r.y0))
}
function jet(r: Rect) {
  cbox(metal, r, 3.6, 6.6, { top: true, bottom: true })
}

// Pier D (north): root vaults over x −7.7…20, body, head.
cbox(wall, rect(X_AIR, 20, 141.5, 210), 0, 14.6, { top: roof, b: 0.3 })
pier(rect(20, 88, 160, 190), 9.7, 'x', rect(24, 86, 171, 181), 11.8)
head(rect(88, 139.8, 150, 200), 9.7, rect(100, 112, 164, 188), 13.0)

// Pier C (middle).
cbox(wall, rect(X_AIR, 17.5, -87.5, -18.2), 0, 15.2, { top: roof, b: 0.3 })
pier(rect(17.5, 101.2, -70, -36.5), 9.7, 'x', rect(20, 100, -60, -48), 11.8)
head(rect(101.2, 153.5, -79, -27.2), 9.7, rect(115, 140, -66, -40), 13.0)

// ===========================================================================
// The north connector and Concourse E (2021).
// ===========================================================================
boxRoof(rect(-23.4, X_AIR, Y_NN, 212), 0, 14.2)
pier(rect(-23.4, X_AIR, 212, 385), 11.6, 'y')
{
  // Concourse E's main hall: an L with a cut corner, 15 m high, with a raised clerestory on the diagonal.
  // as two boxes
  const zE = 15.1
  cbox(wall, rect(-36.2, -7.7, 344, 425), 0, zE, { top: roof, b: 0.4 })
  cbox(wall, rect(-7.7, 20, 395, 425), 0, zE, { top: roof, b: 0.4 })
  flat(win, 'x', -36.2, -1, 346, 423, 4.6, zE - 2.4)
  flat(win, 'y', 425, 1, -35, 19, 4.6, zE - 2.4)
  cbox(wall, rect(-16, 8, 395.5, 411), zE, 18.3, { top: roof })
  flat(win, 'y', 395.5, -1, -15, 7, zE + 0.6, 17.6)
}
pier(rect(20, 47.2, 391, 425), 11.6, 'x')
head(rect(47.2, 106.3, 378, 437), 9.8, rect(62, 92, 396, 421), 13.5)

// ===========================================================================
// South of the domes: the same lower vaulted bays, a raised departures-level
// block, the south checkpoint, Pier B and the low connector to Terminal 1.
// ===========================================================================
cbox(wall, rect(X_LAND, X_AIR - 0.3, Y_SS, Y_S), 0, 11.2, { top: roof, b: 0.3 })
boxRoof(rect(-44, -24.5, Y_SS + 4, Y_S), 11.2, 16.3)
flat(win, 'x', -44, -1, Y_SS + 5, Y_S - 1, 12.4, 15.2)
for (let k = 0; k < 5; k++) {
  const y0 = Y_SS + (k * (Y_S - Y_SS)) / 5, y1 = Y_SS + ((k + 1) * (Y_S - Y_SS)) / 5
  vaultX(metal, -24.5, X_AIR, y0, y1, 16.4, 18.4)
  archBay(win, gold, 'x', X_AIR, 1, y0, y1, 11.2, 16.4, 2.0, 0.8)
  archBay(wall, wall, 'x', -24.5, -1, y0, y1, 16.3, 16.4, 2.0, 0)
}
qf(wall, [-24.5, Y_SS, 11.2], [X_AIR, Y_SS, 11.2], [X_AIR, Y_SS, 16.4], [-24.5, Y_SS, 16.4], [0, -1, 0])
flat(win, 'y', Y_SS, -1, -23, X_AIR - 1, 11.8, 15.4)
arrivals(Y_SS, Y_S)
// The hall's southern tail, x −25.5 … −6.5 to y −315 (OSM).
boxRoof(rect(-25.5, -6.5, -315, Y_SS), 0, 9.2)

// South security checkpoint (2021), as the north one.
monoPitch(wall, roof, [[-93.8, -304], [-72, -304], [-72, -196], [-93.8, -196]], -93.8, 18.9, -72, 14.6)
flat(win, 'x', -72, 1, -302, -198, 4.0, 8.4)
flat(win, 'x', -93.8, -1, -302, -198, 9.0, 15.4)

// Pier B (south): root, body, head.
cbox(wall, rect(X_AIR, 22, -308, -247), 0, 15.5, { top: roof, b: 0.3 })
pier(rect(22, 47.2, -297, -265), 9.7, 'x', rect(24, 46, -286, -278), 11.6)
head(rect(47.2, 99.4, -307, -255.5), 9.7, rect(62, 82, -296, -268), 13.6)

// The low connector south to Terminal 1 (lidar 9.0 falling to 7.3).
pier(rect(-6.5, 6, -474, -315), 8.4, 'y')
pier(rect(6, 19.7, -516, -399), 7.3, 'y')

// ---------------------------------------------------------------------------
const lit = (p: V3, n: V3): number => {
  const d = Math.hypot(p[0] - TX, p[1] - TY)
  if (d > 8 || p[2] < 20) return 0
  return n[2] > 0.5 ? 0.3 : 0.85
}
await save('dc-dca-terminal-2', 'Ronald Reagan Washington National Airport Terminal 2', [
  { part: wall, material: finish('dca-precast', 0xdec9b3) },
  { part: white, material: { ...finish('dca-white', 0xf3eee6), floodlight: lit } },
  { part: metal, material: finish('dca-dome-metal', 0xd3d8dc, 0.5) },
  { part: gold, material: finish('dca-arch-gold', 0xd8b04c, 0.6) },
  { part: win, material: PALETTE.window },
  { part: roof, material: finish('dca-roof', 0x8b939a) },
], { bearing: 342, osm: 'way/55970519', footprint: [250, 950], height: 63 }, 6500)
