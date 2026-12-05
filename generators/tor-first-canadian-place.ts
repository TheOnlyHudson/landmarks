/**
 * First Canadian Place (100 King St W; Bregman + Hamann with Edward Durell
 * Stone, 1975; reclad 2009-12, Moed de Armas & Shannon) — procedural
 * geometry, CC0-1.0.
 * bun generators/tor-first-canadian-place.ts
 *
 * Writes two levels of detail in one frame: models/tor-first-canadian-place.glb
 * (low) and models/tor-first-canadian-place.detail.glb (from zoom 16: finer
 * bays, mullion fins in the corner slots, an open lattice mast).
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * centroid of the OSM outline way/27767627 (43.6487663, -79.3816906). The
 * frame is turned to bearing 343.7, Toronto's street grid, and the tower is
 * square to it.
 *
 * Identity, in order: Canada's tallest office tower, a plain square white
 * shaft; its notched corners, glazed dark bronze from base to top so each
 * corner reads as a dark slot; the fine horizontal banding of white frit
 * spandrels and grey glass; the plain white crown band carrying the BMO
 * sign, and the tall lattice radio mast standing on the roof.
 *
 * Evidence
 *  - plan: OSM outline, 57.9 x 55.1 m with every corner notched about
 *    4.3 m each way (the OSM notches differ by a few decimetres; made equal
 *    here). Published: the same plan as Stone's Aon Center in Chicago.
 *  - heights (published, Wikipedia "First Canadian Place"): 298.1 m
 *    architectural (the parapet here), 289.9 m to the top floor, 355 m to
 *    the antenna tip, 72 floors. OSM tags the outline 292 m and a central
 *    30 x 22 m roof part (way/289330446) 298 m; no photo shows a penthouse
 *    above the crown band, so it is kept below the parapet.
 *  - cladding (published): white ceramic frit glass on the faces, bronze
 *    tint on the corners, since 2012. Colours sampled from Vågen 2017,
 *    TooMuchFrixion 2023 and Halava: cool white faces, grey vision glass,
 *    dark bronze corners.
 *  - banding: the real facade alternates frit and vision glass every floor
 *    (~4 m) in continuous ribbons. Drawn grouped as the reviewer asks: a
 *    blue-grey glass panel two storeys high and a white frit spandrel one
 *    storey high, three storeys to a band, cut into six bays a face by
 *    narrow white piers (ten bays and two-storey bands in the detail model).
 *  - corners: the notches are drawn 5.0 m deep each way (OSM 4.0-4.6 m,
 *    deepened a little so the dark slot reads at phone size) and glazed in
 *    dark bronze from the lobby to the crown.
 *  - crown: plain white band about three floors deep (Vågen 2017; Rivett,
 *    which shows the pre-2012 marble crown of the same shape, the BMO sign
 *    and the mast), carrying the red BMO roundel on the north and south
 *    faces as a plain lit disc (neon, red): the M-bar inside it and the
 *    "BMO" letters are left out, as lettering must be traced from photos.
 *  - mast: lattice mast to 355 m (published tip), placed a little west of
 *    centre and about 2.5 m square at its base, both estimated from
 *    Rivett's photo; drawn as a tapered solid shaft with a thin top rod.
 *  - base: the tall glazed lobby, 9 m (two floors) estimated; the
 *    surrounding podium is left to the map (see Doubts).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - First Canadian Place August 2017 01.jpg, Arild Vågen, CC BY-SA 4.0
 *  - First Canadian Place (January 2023).jpg, TooMuchFrixion, CC BY-SA 4.0
 *  - First Canadian Place 01.jpg, Halava, CC BY-SA 3.0
 *  - First Canadian Place (1).jpg, Andrew Rivett, CC BY 2.0 (crown, mast;
 *    pre-recladding)
 *  - First Canadian Place, Toronto, Ontario (29708834570).jpg, Ken Lund,
 *    CC BY-SA 2.0 (the bronze corner from below)
 * No commercial imagery, no 3D tiles; no lidar in Canada.
 *
 * Doubts: the podium. OSM maps the retail podium round the tower only as
 * two large untagged blobs (way/61429747, way/366222382, one marked fixme)
 * that run on under Exchange Tower and other buildings, so they are left
 * to the map rather than replaced. The mast's position and base size are
 * estimates. The night crown lighting is not modelled (no licensed night
 * photo); offices glow as windows.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant, type Swatch } from './palette'
import { type XY, walls, cap, inset, panel } from './chi-aon-center'

const FRIT = finish('fcp-frit', 0xeaebe7)
const BRONZE = { ...PALETTE.window, color: 0x57524b }
const VISION = windowVariant(2, 0x8fa3b2)
const ROOF = PALETTE.roof
const METAL = finish('fcp-mast', 0x8e8f91)
const SIGN = finish('neon-bmo-red', 0xd2443a)

function build(D: boolean) {
  const frit = new Part(), bronze = new Part(), vision = new Part(), roof = new Part(), mast = new Part(), sign = new Part()
  const HX = 28.9, HY = 27.55, N = 5.0
  const H = 298.1, CROWN = 286.0, BASE = 9.0, ROOFZ = 295.6
  const ring: XY[] = [
    [-(HX - N), -HY], [HX - N, -HY], [HX - N, -(HY - N)], [HX, -(HY - N)],
    [HX, HY - N], [HX - N, HY - N], [HX - N, HY], [-(HX - N), HY],
    [-(HX - N), HY - N], [-HX, HY - N], [-HX, -(HY - N)], [-(HX - N), -(HY - N)],
  ]
  // shaft: long faces frit, notch walls bronze, from the lobby to the crown; crown all frit
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    ;(L > 10 ? frit : bronze).quad([a[0], a[1], BASE], [b[0], b[1], BASE], [b[0], b[1], CROWN], [a[0], a[1], CROWN])
    frit.quad([a[0], a[1], CROWN], [b[0], b[1], CROWN], [b[0], b[1], H - 0.5], [a[0], a[1], H - 0.5])
  }
  // frit band at the crown's foot, slightly proud, so the crown reads as a cap
  {
    const o = inset(ring, -0.25)
    walls(frit, o, CROWN, CROWN + 1.2)
    for (let i = 0; i < ring.length; i++) {
      const j = (i + 1) % ring.length
      frit.quad([ring[i][0], ring[i][1], CROWN], [ring[j][0], ring[j][1], CROWN], [o[j][0], o[j][1], CROWN], [o[i][0], o[i][1], CROWN])
      frit.quad([o[i][0], o[i][1], CROWN + 1.2], [o[j][0], o[j][1], CROWN + 1.2], [ring[j][0], ring[j][1], CROWN + 1.2], [ring[i][0], ring[i][1], CROWN + 1.2])
    }
  }
  // bevelled parapet, sunk roof
  const top = inset(ring, 0.5), inner = inset(ring, 1.2)
  walls(frit, ring, H - 0.5, H, top)
  for (let i = 0; i < ring.length; i++) {
    const j = (i + 1) % ring.length
    frit.quad([top[i][0], top[i][1], H], [top[j][0], top[j][1], H], [inner[j][0], inner[j][1], H], [inner[i][0], inner[i][1], H])
    frit.quad([inner[j][0], inner[j][1], H], [inner[i][0], inner[i][1], H], [inner[i][0], inner[i][1], ROOFZ], [inner[j][0], inner[j][1], ROOFZ])
  }
  cap(roof, inner, ROOFZ)
  {
    const p: XY[] = [[-14.8, -10.8], [14.8, -10.8], [14.8, 10.8], [-14.8, 10.8]], t = inset(p, 0.4)
    walls(roof, p, ROOFZ, H - 0.9); walls(roof, p, H - 0.9, H - 0.5, t); cap(roof, t, H - 0.5)
  }
  // glazed lobby recessed 1.2 m, white soffit, white corner piers carrying the shaft down
  const rec = inset(ring, 1.2)
  walls(bronze, rec, 0, BASE)
  for (let i = 0; i < ring.length; i++) {
    const j = (i + 1) % ring.length
    frit.quad([ring[i][0], ring[i][1], BASE], [rec[i][0], rec[i][1], BASE], [rec[j][0], rec[j][1], BASE], [ring[j][0], ring[j][1], BASE])
  }
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    const px = sx * (HX - N), py = sy * (HY - N), w = 1.4
    const r: XY[] = [[px - w, py - w], [px + w, py - w], [px + w, py + w], [px - w, py + w]]
    walls(frit, r, 0, BASE)
  }

  // lobby: white mullion fins at the bay rhythm in front of the recessed glass
  for (const [a, b] of [[[-(HX - N), -HY], [HX - N, -HY]], [[HX, -(HY - N)], [HX, HY - N]], [[HX - N, HY], [-(HX - N), HY]], [[-HX, HY - N], [-HX, -(HY - N)]]] as [XY, XY][]) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
    for (let k = 1; k < 8; k++) {
      const s0 = (k * L) / 8, c: XY = [a[0] + u[0] * s0 - n[0] * 0.6, a[1] + u[1] * s0 - n[1] * 0.6]
      const r: XY[] = [[c[0] - 0.35, c[1] - 0.35], [c[0] + 0.35, c[1] - 0.35], [c[0] + 0.35, c[1] + 0.35], [c[0] - 0.35, c[1] + 0.35]]
      walls(frit, r, 0, BASE)
    }
  }
  // grouped bands on the long faces: a glass panel two storeys high over a frit spandrel, per bay
  const FL = (289.9 - BASE) / 70
  const per = D ? 2 : 3, glassSt = D ? 1.35 : 2, nb = D ? 10 : 6, pier = D ? 0.7 : 0.9, end = 0.9
  const faces: [XY, XY][] = [
    [[-(HX - N), -HY], [HX - N, -HY]], [[HX, -(HY - N)], [HX, HY - N]],
    [[HX - N, HY], [-(HX - N), HY]], [[-HX, HY - N], [-HX, -(HY - N)]],
  ]
  for (const [a, b] of faces) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), w = (L - 2 * end - (nb - 1) * pier) / nb
    for (let z = BASE + 0.6 * FL; z + glassSt * FL < CROWN - 1; z += per * FL) {
      for (let q = 0; q < nb; q++) {
        const s0 = end + q * (w + pier)
        panel(vision, a, b, s0, s0 + w, z, z + glassSt * FL - 0.3, 0.06)
      }
    }
  }
  // detail: bronze mullion fins in the corner slots
  if (D) for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    for (let k = 1; k < 4; k++) {
      const t = (k * N) / 4
      for (const [x, y, ax] of [[sx * (HX - N + t), sy * (HY - N), 0], [sx * (HX - N), sy * (HY - N + t), 1]] as [number, number, number][]) {
        const dx = ax ? sx * 0.35 : 0.12, dy = ax ? 0.12 : sy * 0.35
        const r: XY[] = [[x - Math.abs(dx), y - Math.abs(dy)], [x + Math.abs(dx), y - Math.abs(dy)], [x + Math.abs(dx), y + Math.abs(dy)], [x - Math.abs(dx), y + Math.abs(dy)]]
        walls(bronze, r, BASE, CROWN)
      }
    }
  }

  // BMO roundels on the crown, north and south faces (lit sign)
  for (const sy of [-1, 1]) {
    const cx = sy < 0 ? 12 : -12, cz = 292.0, R = 4.2, seg = D ? 24 : 14, y = sy * (HY + 0.08)
    for (let k = 0; k < seg; k++) {
      const t0 = (k / seg) * 2 * Math.PI, t1 = ((k + 1) / seg) * 2 * Math.PI
      const A: V3 = [cx, y, cz], B: V3 = [cx + R * Math.cos(t0), y, cz + R * Math.sin(t0)], C: V3 = [cx + R * Math.cos(t1), y, cz + R * Math.sin(t1)]
      if (sy < 0) sign.tri(A, B, C); else sign.tri(A, C, B)
    }
  }

  // mast: tapered lattice to 343 m and a rod to the 355 m tip; a second, shorter antenna
  const MX = -3.5, MY = 1.5, MTOP = 343
  const sq = (cx: number, cy: number, h: number, z: number): V3[] => [[cx - h, cy - h, z], [cx + h, cy - h, z], [cx + h, cy + h, z], [cx - h, cy + h, z]]
  if (!D) {
    mast.loft([sq(MX, MY, 1.3, ROOFZ), sq(MX, MY, 1.3, H + 4), sq(MX, MY, 0.55, MTOP)])
    mast.cap(sq(MX, MY, 0.55, MTOP), true)
  } else {
    // four corner legs and cross rings every 6 m
    const hw = (z: number) => 1.3 - (0.75 * Math.max(0, z - (H + 4))) / (MTOP - H - 4)
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const ring2: V3[][] = []
      for (const z of [ROOFZ, H + 4, MTOP]) ring2.push(sq(MX + sx * hw(z), MY + sy * hw(z), 0.16, z))
      mast.loft(ring2)
    }
    for (let z = H + 2; z < MTOP; z += 6) {
      const h = hw(z)
      mast.loft([sq(MX, MY, h + 0.12, z), sq(MX, MY, h + 0.12, z + 0.3)])
    }
    mast.cap(sq(MX, MY, 0.55, MTOP), true)
  }
  mast.loft([sq(MX, MY, 0.22, MTOP), sq(MX, MY, 0.18, 355)])
  mast.cap(sq(MX, MY, 0.18, 355), true)
  mast.loft([sq(9, -4, 0.35, ROOFZ), sq(9, -4, 0.2, 322)])
  mast.cap(sq(9, -4, 0.2, 322), true)

  return [
    { part: frit, material: FRIT },
    { part: bronze, material: BRONZE },
    { part: vision, material: VISION },
    { part: roof, material: ROOF },
    { part: mast, material: METAL },
    { part: sign, material: SIGN },
  ]
}

async function write(file: string, parts: { part: Part; material: Swatch }[], maxTri: number, maxBytes: number) {
  const used = parts.filter(x => x.part.triangles > 0)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb('First Canadian Place', used, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [43.6487663, -79.3816906], bearing: 343.7 })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write('tor-first-canadian-place.glb', build(false), 5000, 250_000)
  await write('tor-first-canadian-place.detail.glb', build(true), 40_000, 1536 * 1024)
}
