/**
 * Toronto-Dominion Bank Tower and Banking Pavilion, Toronto-Dominion Centre
 * (66 Wellington St W / 55 King St W; Ludwig Mies van der Rohe with John B.
 * Parkin and Bregman + Hamann, 1967-68) — procedural geometry, CC0-1.0.
 * bun generators/tor-td-centre.ts
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * centroid of the OSM tower outline way/141693728 (43.6475280,
 * -79.3810709). Toronto's street grid runs 16.3 deg west of north, so the
 * frame is turned to bearing 343.7 and the tower is square to it.
 *
 * The model is the TD Bank Tower and, 45 m north-east of it across the
 * granite plaza, the single-storey Banking Pavilion at King and Bay
 * (way/110166031): Mies's tower-and-pavilion pair is how the complex is
 * known, and the pavilion is its own OSM building so it is replaced whole.
 * The other TD Centre towers are separate buildings and are left to the map.
 *
 * Identity: a plain black steel slab, eight bays by four; bronze glass
 * between bold I-beam mullions; the dark louvred mechanical bands that cross
 * it at two heights; the glazed double-height lobby set back behind the
 * exposed perimeter columns; the low black pavilion with its deep fascia,
 * exposed posts and glass walls.
 *
 * Evidence
 *  - plan: OSM outline, 75.8 x 39.4 m (the small jog on its east side is a
 *    tracing artefact and is squared off). Pavilion: OSM way/110166031,
 *    45.1 x 45.7 m, squared to 45.4 m.
 *  - height: 222.86 m, 56 floors (published, Wikipedia "Toronto-Dominion
 *    Centre"; same value tagged in OSM).
 *  - curtain wall module 1.5 m (published); 48 modules on the long faces,
 *    24 on the short. Mullions are drawn every second module (3.16 m), as
 *    the reviewer asks for grouped, bold mullions rather than pinstripes,
 *    with a wider column cover every six modules (the 9.5 m structural bay,
 *    estimated: eight bays on the long face in every photo).
 *  - lobby: "double-height, glass set back from the exterior column line"
 *    (published); 7.6 m and a 3 m setback estimated from Korab 1973 and
 *    Payne 2026.
 *  - mechanical bands: two dark louvre bands, at about 52 m and 176 m,
 *    measured on Payne's January 2026 photo by proportion between the
 *    pavilion roof and the top (estimated, +-1 floor); the lower one also
 *    shows above the pavilion in Korab's 1973 photo. 5 m each.
 *  - pavilion: 12 m high with a 2 m fascia, twelve posts per face (counted
 *    on Korab 1973, which shows the King St face square on).
 *  - colours: the steel is matte black, drawn as the palette's darkest
 *    allowed charcoal; the glass reads dark warm bronze-grey in every
 *    daylight photo. The pavilion roof is drawn black steel like its fascia
 *    (lead review); Wikipedia reports a 22,000 sq ft green roof on it, which
 *    no licensed photo shows, so it is noted as a doubt.
 *
 * Night: offices lit (window), lobby and pavilion glass lit (entrance).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Toronto Dominion Centre, January 26 2026 (cropped).jpg, Dillan Payne,
 *    CC BY-SA 4.0 (from King and Bay, the pavilion in front)
 *  - Toronto-Dominion Centre, August 6 2026.jpg, Dillan Payne, CC BY-SA 4.0
 *  - Toronto-Dominion Centre in Toronto 1973.jpg, Balthazar Korab, public
 *    domain (pavilion from King St, tower behind)
 *  - Toronto-Dominion Centre - Paul Bica.jpg, paul (dex) bica, CC BY 2.0
 *  - Toronto Dominion Centre.jpg, Tim Brown, CC BY 2.0
 *  - Royal Bank Plaza, Toronto, Ontario (29889523112).jpg, Ken Lund,
 *    CC BY-SA 2.0 (from the CN Tower: roof)
 * No commercial imagery, no 3D tiles. Canada has no USGS lidar.
 *
 * Doubts: which TD tower carries which mechanical band was read from one
 * photo; the band heights are estimated. The south and west faces are not
 * photographed square on and are taken as mirrors of the north and east.
 * Left out: the TD logos, the travertine cores seen through the lobby
 * glass, the pavilion's waffle ceiling.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, rect, walls, cap, inset, save } from './chi-aon-center'

const STEEL = finish('td-steel', 0x4a4f57)
const GLASS = { ...PALETTE.window, color: 0x5a5853 }
const LOBBY = { ...PALETTE.entrance, color: 0x8d877a }
const ROOF = PALETTE.roof

/** A box between two heights, optionally bevelled on its top edge. */
function box(p: Part, top: Part | null, r: XY[], z0: number, z1: number, bev = 0, bottom = false) {
  if (bev > 0) {
    const i = inset(r, bev)
    walls(p, r, z0, z1 - bev)
    walls(p, r, z1 - bev, z1, i)
    if (top) cap(top, i, z1)
  } else {
    walls(p, r, z0, z1)
    if (top) cap(top, r, z1)
  }
  if (bottom) cap(p, r, z0, false)
}

/** A vertical fin standing out of the wall a→b (counter-clockwise ring), centred s along it. */
function fin(p: Part, a: XY, b: XY, s: number, w: number, d: number, z0: number, z1: number) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
  const P = (t: number, o: number): XY => [a[0] + u[0] * t + n[0] * o, a[1] + u[1] * t + n[1] * o]
  const r = [P(s - w / 2, -0.02), P(s + w / 2, -0.02), P(s + w / 2, d), P(s - w / 2, d)]
  // ring counter-clockwise seen from above
  box(p, p, ccw(r), z0, z1)
}
const ccw = (r: XY[]) => (area(r) > 0 ? r : [...r].reverse())
const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2

/** A flat band standing `out` proud of every wall of ring r. */
function band(p: Part, r: XY[], z0: number, z1: number, out = 0.06) {
  const o = inset(r, -out)
  walls(p, o, z0, z1)
  // lips top and bottom
  for (let i = 0; i < r.length; i++) {
    const j = (i + 1) % r.length
    p.quad([o[i][0], o[i][1], z1], [o[j][0], o[j][1], z1], [r[j][0], r[j][1], z1], [r[i][0], r[i][1], z1])
    p.quad([r[i][0], r[i][1], z0], [r[j][0], r[j][1], z0], [o[j][0], o[j][1], z0], [o[i][0], o[i][1], z0])
  }
}

function build() {
  const steel = new Part(), glass = new Part(), lobby = new Part(), roof = new Part()

  // ---- Tower -------------------------------------------------------------
  const HX = 37.9, HY = 19.7, H = 222.86, LOB = 7.6, SET = 3.0
  const body = rect(-HX, -HY, HX, HY)
  const FL = (H - LOB - 3.4) / 55 // typical floor, ~3.85 m
  // lobby glass, set back
  box(lobby, null, rect(-HX + SET, -HY + SET, HX - SET, HY - SET), 0, LOB)
  // soffit over the lobby recess (faces down)
  {
    const o = body, i = rect(-HX + SET, -HY + SET, HX - SET, HY - SET)
    for (let k = 0; k < 4; k++) {
      const l = (k + 1) % 4
      steel.quad([o[k][0], o[k][1], LOB], [i[k][0], i[k][1], LOB], [i[l][0], i[l][1], LOB], [o[l][0], o[l][1], LOB])
    }
  }
  // exposed perimeter columns: 9 x 5 on the 9.5 / 9.85 m grid
  for (let i = 0; i <= 8; i++) for (const y of [-HY, HY]) {
    const x = -HX + (2 * HX * i) / 8, cx = Math.max(-HX + 0.4, Math.min(HX - 0.4, x)), cy = y < 0 ? -HY + 0.4 : HY - 0.4
    box(steel, null, rect(cx - 0.4, cy - 0.4, cx + 0.4, cy + 0.4), 0, LOB)
  }
  for (let j = 1; j <= 3; j++) for (const x of [-HX, HX]) {
    const y = -HY + (2 * HY * j) / 4, cx = x < 0 ? -HX + 0.4 : HX - 0.4
    box(steel, null, rect(cx - 0.4, y - 0.4, cx + 0.4, y + 0.4), 0, LOB)
  }

  // glass walls of the shaft
  const TOPB = H - 3.0 // top louvre band
  walls(glass, body, LOB, TOPB)
  // top band and roof with a parapet lip
  box(steel, null, body, TOPB, H - 0.4)
  walls(steel, body, H - 0.4, H, inset(body, 0.4))
  const pi = inset(body, 0.4), pr = inset(body, 0.9)
  walls(steel, [...pr].reverse(), H - 1.0, H, [...pr].reverse()) // inner face of parapet
  for (let k = 0; k < 4; k++) {
    const l = (k + 1) % 4
    steel.quad([pi[k][0], pi[k][1], H], [pi[l][0], pi[l][1], H], [pr[l][0], pr[l][1], H], [pr[k][0], pr[k][1], H])
  }
  cap(roof, pr, H - 1.0)
  // penthouse block on the roof (OSM roof light grey; Lund's view from the CN Tower)
  box(roof, roof, rect(-14, -8, 14, 8), H - 1.0, H + 3.2, 0.4)

  // horizontal spandrels: one every three floors, and the two mechanical bands
  const MECH: [number, number][] = [[50, 55], [174, 179]]
  for (let z = LOB + 3 * FL; z < TOPB - 2; z += 3 * FL) {
    if (MECH.some(([a, b]) => z > a - 2 && z < b + 2)) continue
    band(steel, body, z - 0.45, z + 0.45)
  }
  band(steel, body, LOB, LOB + 0.9)
  for (const [a, b] of MECH) band(steel, body, a, b)

  // mullions: every second 1.58 m module, a wider column cover every sixth
  const faces: [XY, XY, number][] = [
    [[-HX, -HY], [HX, -HY], 48], [[HX, -HY], [HX, HY], 24], [[HX, HY], [-HX, HY], 48], [[-HX, HY], [-HX, -HY], 24],
  ]
  for (const [a, b, n] of faces) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = L / n
    for (let k = 2; k < n; k += 2) {
      const col = k % 6 === 0
      fin(steel, a, b, k * m, col ? 0.7 : 0.36, col ? 0.55 : 0.45, LOB, TOPB)
    }
    // corner piers
    fin(steel, a, b, 0.45, 0.9, 0.5, LOB, TOPB)
  }

  // ---- Banking Pavilion ----------------------------------------------------
  const PCX = 46.85, PCY = 60.7, PH = 22.7, PZ = 12.0, FAS = 2.0
  const pav = rect(PCX - PH, PCY - PH, PCX + PH, PCY + PH)
  box(steel, null, pav, PZ - FAS, PZ, 0, true)
  const pt = inset(pav, 0.3)
  walls(steel, pav, PZ, PZ, pt)
  for (let k = 0; k < 4; k++) {
    const l = (k + 1) % 4
    steel.quad([pav[k][0], pav[k][1], PZ], [pav[l][0], pav[l][1], PZ], [pt[l][0], pt[l][1], PZ], [pt[k][0], pt[k][1], PZ])
  }
  cap(steel, pt, PZ)
  // glass walls under the fascia, set in 0.6 m
  box(lobby, null, inset(pav, 0.6), 0, PZ - FAS)
  // twelve exposed posts per face
  for (let i = 0; i < 12; i++) {
    const t = -PH + 0.4 + (i * (2 * PH - 0.8)) / 11
    for (const [x, y] of [[PCX + t, PCY - PH], [PCX + t, PCY + PH], [PCX - PH, PCY + t], [PCX + PH, PCY + t]] as XY[]) {
      if ((i === 0 || i === 11) && (x === PCX - PH || x === PCX + PH)) continue // corners drawn once
      box(steel, null, rect(x - 0.22, y - 0.22, x + 0.22, y + 0.22), 0, PZ - FAS)
    }
  }

  return [
    { part: steel, material: STEEL },
    { part: glass, material: GLASS },
    { part: lobby, material: LOBBY },
    { part: roof, material: ROOF },
  ]
}

if (import.meta.main) await save('tor-td-centre', 'Toronto-Dominion Centre', [43.647528, -79.3810709], 343.7, build())
