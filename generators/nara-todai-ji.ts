/**
 * Tōdai-ji Daibutsuden (東大寺大仏殿, the Great Buddha Hall), Nara —
 * procedural, CC0-1.0.
 * bun generators/nara-todai-ji.ts
 *
 * Writes models/nara-todai-ji.glb (low) and models/nara-todai-ji.detail.glb
 * (detail: the bracket sets as stacked blocks, the round columns, finer
 * roof curves with their hip ridges, the karahafu's bargeboard and
 * ornament, the doors' panelling).
 *
 * Map frame: x east, y north, z up, metres; OSM's outline runs true
 * north-south (bearing 0). Origin: the centre of the outline (way/43558119),
 * 135.8398727, 34.6889928.
 *
 * Identity, in order: the vast hipped main roof (yosemune) with its deep,
 * gently curved eaves sweeping up at the corners and the two gilt shibi
 * horns on the ridge ends; under it the skirt roof (mokoshi) all round,
 * which gives the hall its two-storey look; the great karahafu, the curved
 * gable over the middle of the front, with the window (kansō-mado) under
 * it through which the Buddha's face is seen; dark wood frames, bracket
 * sets and columns against white plaster panels; grey tile; the stone
 * platform.
 *
 * Evidence:
 *  - OSM: way/43558119 大仏殿 (73.9 × 65.2 m, height 48.742, 3 levels):
 *    taken as the stone platform's outline (the hall itself is smaller).
 *  - published (ja/en.wikipedia 東大寺大仏殿): front 57.5 m (7 bays since
 *    the 1709 rebuilding), depth 50.5 m, height 49.1 m; roof yosemune
 *    (hipped) with a mokoshi on every side. NB: the assignment calls the
 *    roof hipped-and-gabled; the photos and the published description show
 *    it hipped, and it is drawn hipped.
 *  - scaled from ONO Masanobu's frontal view (the 57.5 m front as the
 *    scale): the lower storey to 7.4 m, the skirt's bracket band to 15.0,
 *    its eave 15.4 and 72 m across; the upper storey 39 m wide, its bracket
 *    band 18.7-26 m, the upper eave 26.5 m and 61 m across; the karahafu
 *    20 m wide rising 8 m over the skirt's eave (Zairon's close view); the ridge 14.5 m long.
 *    The ridge (39 m over the platform, 42 with its ridge band, the shibi
 *    to about 45.6 m over the ground) is set between the published 49.1 m and the oblique
 *    photos (Balon Greyjoy, 663highland), whose roofs read lower.
 *  - the platform: 1.6 m (estimated from the same photo).
 *  - colours (daylight photos, pulled to the palette): wood near-black
 *    #3a302b drawn #5b4f47, plaster #efece6, tile #8c9096 (#6b6e72),
 *    gilt shibi #d9b04c, platform granite #c8c2b6; the kansō-mado and the
 *    open doors dark slate (`window`).
 *  - night: the hall is floodlit on festival nights and the kansō-mado
 *    opened, lit from inside; `_FLOODLIGHT` on the plaster and the shibi,
 *    the window material glows.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Todai-ji Daibutsuden front view in 2011.jpg, ONO Masanobu, CC0 (south)
 *  - Daibutsu-den in Todaiji Nara01bs3200.jpg, 663highland, CC BY 2.5 (south-east)
 *  - 20190121 Tōdai-ji Great Buddha Hall-1.jpg and -2.jpg, Balon Greyjoy, CC0 (south-west, south)
 *  - Tōdai-ji Daibutsuden, June 2019.jpg, Cun Cun, CC BY-SA 4.0 (south)
 *  - Daibutsuden of Todaiji.JPG, そらみみ, CC BY-SA 3.0 (south)
 *  - Nara Todai-ji Daibutsuden Exterior South Side 01.jpg and 12.jpg, Zairon, CC BY 4.0 (south)
 *  - TodaijiDaibutsuden.jpg, PlusMinus, CC BY 2.5 (south)
 * No commercial imagery. No look-only references.
 *
 * Left out: the octagonal bronze lantern and the banners in front, the
 * corridors and gates (out of scope), the iron props under the eave
 * corners.
 * Doubts: the north and west sides are not photographed in the set
 * (drawn as the east side); the upper storey's depth (32 m) is inferred
 * from its front inset; the platform height.
 *
 * Fix pass (flicker): the plaster bodies' and the bracket bands' tops, hidden
 * under the soffits, are left out (they lay in the beams' and posts' tops);
 * the upper storey's posts are 0.8 m square (they were 1.1, their faces in
 * the skirt roof's top flashing's face, which now stands 0.15 m proud of
 * them); the shibi's gilt footing rises 0.15 m over the ridge band's top
 * (it lay in it).
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { box, bar, jroof, rbox, quadOut, triOut, column, save, type HanokParts, type Mat } from './tokyo-meiji-jingu'
import { groundGrid } from './kyoto-kinkaku-ji'

type Sz = { detail: boolean }
const PL = 1.6 // platform
const L = { hx: 28.75, hy: 25.25 } // lower storey
const U = { hx: 19.5, hy: 16.0 } // upper storey
const XS = [-28.75, -21.95, -13.15, -4.6, 4.6, 13.15, 21.95, 28.75] // 7 bays, the outer ones narrow
const YS = [-25.25, -17.0, -8.5, 0, 8.5, 17.0, 25.25] // 6 bays a side (estimated)

function build(S: Sz) {
  const wood = new Part(), plaster = new Part(), tile = new Part(), gilt = new Part(), stone = new Part(), win = new Part()
  const d = S.detail

  // ---- Platform -----------------------------------------------------------------
  const P0 = { hx: 36.95, hy: 32.6 }
  stone.loft([[[-P0.hx, -P0.hy, 0], [P0.hx, -P0.hy, 0], [P0.hx, P0.hy, 0], [-P0.hx, P0.hy, 0]], [[-P0.hx, -P0.hy, PL - 0.25], [P0.hx, -P0.hy, PL - 0.25], [P0.hx, P0.hy, PL - 0.25], [-P0.hx, P0.hy, PL - 0.25]], [[-P0.hx + 0.25, -P0.hy + 0.25, PL], [P0.hx - 0.25, -P0.hy + 0.25, PL], [P0.hx - 0.25, P0.hy - 0.25, PL], [-P0.hx + 0.25, P0.hy - 0.25, PL]]])
  quadOut(stone, [-P0.hx + 0.25, -P0.hy + 0.25, PL], [P0.hx - 0.25, -P0.hy + 0.25, PL], [P0.hx - 0.25, P0.hy - 0.25, PL], [-P0.hx + 0.25, P0.hy - 0.25, PL], [0, 0, 1])
  if (d) groundGrid(stone, -P0.hx, -P0.hy, P0.hx, P0.hy, 1.9)
  // the front stairs
  for (let k = 0; k < 4; k++) box(stone, -9, -P0.hy - 2.0 + k * 0.5, 0, 9, -P0.hy, (PL * (k + 1)) / 4, 'bn')

  // ---- Lower storey ---------------------------------------------------------
  const z0 = PL, zl = PL + 7.4, zb = PL + 15.0
  box(plaster, -L.hx, -L.hy, z0, L.hx, L.hy, zb, 'tb') // its top lies hidden under the skirt roof's soffit
  // each bay: dark doors / board walls below, white above; the middle three bays of the front open doors
  const faces: ['s' | 'n' | 'e' | 'w', number[], number][] = [['s', XS, -L.hy], ['n', XS, L.hy], ['e', YS, L.hx], ['w', YS, -L.hx]]
  const panel = (p: Part, F: 's' | 'n' | 'e' | 'w', at: number, u0: number, u1: number, za: number, zz: number, out = 0.05) => {
    if (F === 's') quadOut(p, [u0, at - out, za], [u1, at - out, za], [u1, at - out, zz], [u0, at - out, zz], [0, -1, 0])
    if (F === 'n') quadOut(p, [u1, at + out, za], [u0, at + out, za], [u0, at + out, zz], [u1, at + out, zz], [0, 1, 0])
    if (F === 'e') quadOut(p, [at + out, u0, za], [at + out, u1, za], [at + out, u1, zz], [at + out, u0, zz], [1, 0, 0])
    if (F === 'w') quadOut(p, [at - out, u1, za], [at - out, u0, za], [at - out, u0, zz], [at - out, u1, zz], [-1, 0, 0])
  }
  for (const [F, us, at] of faces) {
    for (let i = 0; i < us.length - 1; i++) {
      const u0 = us[i] + 0.6, u1 = us[i + 1] - 0.6
      const open = F === 's' && i >= 2 && i <= 4
      panel(open ? win : wood, F, at, u0, u1, z0, z0 + (open ? 6.2 : 4.4))
    }
    // columns (proud), the head beam and the middle rail
    for (const u of us) {
      const [x, y] = F === 's' || F === 'n' ? [u, at] : [at, u]
      if (d) column(wood, x, y, z0, zb, 0.7, 12)
      else box(wood, x - 0.6, y - 0.6, z0, x + 0.6, y + 0.6, zb, 'b')
    }
  }
  const ring = (p: Part, hx: number, hy: number, za: number, zz: number, out = 0.12, skip = 'b') => box(p, -hx - out, -hy - out, za, hx + out, hy + out, zz, skip)
  ring(wood, L.hx, L.hy, zl - 0.6, zl + 0.3)
  // the skirt's bracket band: white with dark bracket stacks and beams
  ring(wood, L.hx, L.hy, zb - 0.9, zb, 0.2, 'tb') // its top: under the soffit
  brackets(wood, L.hx, L.hy, XS, YS, zl + 0.3, zb - 0.9, d)

  // The kansō-mado: the window under the karahafu, in the middle of the front's bracket band.
  panel(win, 's', -L.hy - 0.25, -4.2, 4.2, zl + 1.6, zb - 1.0, 0.0)
  box(wood, -4.7, -L.hy - 0.45, zl + 1.2, 4.7, -L.hy, zl + 1.6, '')

  // ---- The skirt roof (mokoshi) -------------------------------------------------
  const R: HanokParts & { edge: Part } = { roof: tile, stone: tile, red: plaster, green: plaster, teal: d ? wood : plaster, lattice: win, edge: wood }
  const zs = zb + 0.45
  jroof(R, { coarse: d ? false : true, noHips: !d,
    cx: 0, cy: 0, kind: 'skirt', ex: L.hx + 6.5, ey: L.hy + 6.5, ze: zs, gx: U.hx + 0.2, gy: U.hy + 0.2, zg: PL + 18.9,
    lift: 1.3, flare: 1.0, sag: 0.3, th: 0.75, pow: 2.2, soffit: { bx: L.hx, by: L.hy, zb },
    hipRidge: { w: 0.7, h: 0.55 },
  })
  // the karahafu over the middle of the front
  karahafu(tile, plaster, wood, 0, -L.hy - 6.4, -U.hy - 0.3, 10.0, zs - 0.4, PL + 24.0, d)

  // ---- Upper storey ------------------------------------------------------------
  const zu0 = PL + 18.7, zu1 = PL + 26.0
  box(plaster, -U.hx, -U.hy, PL + 17.5, U.hx, U.hy, zu1, 'tb')
  const UX = [-19.5, -13.0, -6.5, 0, 6.5, 13.0, 19.5], UY = [-16, -8, 0, 8, 16]
  // the posts 0.8 m square, so the skirt roof's top flashing (its face 0.55 m out from the wall line) stands
  // 0.15 m proud of them (at 1.1 m their faces lay in the flashing's face) and the karahafu's ridge clears the
  // middle front post
  for (const u of UX) for (const y of [-U.hy, U.hy]) box(wood, u - 0.4, y - 0.4, PL + 17.5, u + 0.4, y + 0.4, zu1, 'b')
  for (const u of UY) for (const x of [-U.hx, U.hx]) box(wood, x - 0.4, u - 0.4, PL + 17.5, x + 0.4, u + 0.4, zu1, 'b')
  ring(wood, U.hx, U.hy, zu0, zu0 + 0.6)
  ring(wood, U.hx, U.hy, zu1 - 1.0, zu1, 0.25, 'tb')
  brackets(wood, U.hx, U.hy, UX, UY, zu0 + 0.6, zu1 - 1.0, d)

  // ---- The main roof: hipped, the ridge 14.5 m long --------------------------------
  const zr = PL + 39.0
  jroof({ roof: tile, stone: tile, red: plaster, green: plaster, teal: d ? wood : plaster, lattice: win, edge: wood }, { coarse: d ? false : true,
    cx: 0, cy: 0, kind: 'hip', ex: U.hx + 11.0, ey: U.hy + 11.0, ze: zu1 + 0.5, gx: 7.25, gy: 0, zg: zr, zr,
    lift: 1.6, flare: 1.3, sag: 0.42, th: 0.9, pow: 2.2, soffit: { bx: U.hx, by: U.hy, zb: zu1 },
    ridge: { h: 1.5, w: 1.6 }, ridgeSag: 0.0, hipRidge: { w: 0.8, h: 0.6 },
  })
  // the gilt shibi on the ridge ends: tall horns curving inward
  for (const s of [-1, 1]) shibi(gilt, s * 7.4, 0, zr + 1.4, s, d)

  const lit = (p: V3, n: V3) => (n[2] > 0.6 ? 0.25 : 0.9)
  return [
    { part: wood, material: finish('dark-wood', 0x5b4f47) },
    { part: plaster, material: { ...finish('white-plaster', 0xefece6), floodlight: lit } },
    { part: tile, material: finish('grey-tile', 0x82878d) },
    { part: gilt, material: { ...finish('gilt', 0xd9b04c), floodlight: () => 1 } },
    { part: stone, material: finish('granite', 0xc8c2b6) },
    { part: win, material: PALETTE.window },
  ] as Mat[]
}

/** Bracket sets: a dark stack on each column and between, under a beam, on all four sides of a band. */
function brackets(p: Part, hx: number, hy: number, xs: number[], ys: number[], z0: number, z1: number, detail: boolean) {
  const h = z1 - z0
  const sets: [number, number, number, number][] = [] // x, y, outward x, outward y
  const add = (us: number[], F: 's' | 'n' | 'e' | 'w') => {
    const mids = us.slice(0, -1).map((u, i) => (u + us[i + 1]) / 2)
    for (const u of [...us, ...mids]) {
      if (F === 's') sets.push([u, -hy, 0, -1])
      if (F === 'n') sets.push([u, hy, 0, 1])
      if (F === 'e') sets.push([hx, u, 1, 0])
      if (F === 'w') sets.push([-hx, u, -1, 0])
    }
  }
  add(xs, 's'); add(xs, 'n'); add(ys, 'e'); add(ys, 'w')
  for (const [x, y, ox, oy] of sets) {
    const tiers = detail ? 4 : 2
    for (let k = 0; k < tiers; k++) {
      const za = z0 + (h * k) / tiers, zz = za + (h / tiers) * (detail ? 0.55 : 0.5)
      const reach = 0.3 + k * (detail ? 0.45 : 0.9), w = 1.4 + k * (detail ? 0.6 : 1.2)
      // a block projecting outward, wider as it rises
      const cx = x + ox * reach / 2, cy = y + oy * reach / 2
      const hx2 = ox ? reach / 2 + 0.2 : w / 2, hy2 = oy ? reach / 2 + 0.2 : w / 2
      box(p, cx - hx2, cy - hy2, za, cx + hx2, cy + hy2, zz, '', detail)
    }
  }
  // the beams between tiers, wrapping the band: the dark grid round the white panels
  for (let k = 1; k < 4; k++) {
    const f = k / 4 + 0.06
    box(p, -hx - 0.15, -hy - 0.15, z0 + h * f - 0.3, hx + 0.15, hy + 0.15, z0 + h * f + 0.12, 'b')
  }
}

/** A karahafu: the curved gable over the front, its roof arched, a white board under it. */
function karahafu(tile: Part, plaster: Part, wood: Part, cx: number, yFront: number, yBack: number, w: number, zb: number, zt: number, detail: boolean) {
  const N = detail ? 16 : 12
  // a rounded arch in the middle (cos^0.6), the ends turning out and up a little
  const f = (s: number) => Math.pow(0.5 * (1 + Math.cos(Math.PI * s)), 0.6) * 0.92 + 0.08 * Math.pow(Math.abs(s), 6)
  const th = 0.9
  const pt = (s: number, y: number, dz = 0): V3 => [cx + s * (w + 0.8), y, zb + (zt - zb) * f(s) + dz]
  for (let i = 0; i < N; i++) {
    const s0 = -1 + (2 * i) / N, s1 = -1 + (2 * (i + 1)) / N
    quadOut(tile, pt(s0, yBack), pt(s1, yBack), pt(s1, yFront), pt(s0, yFront), [0, 0, 1])
    quadOut(wood, pt(s0, yBack, -th), pt(s1, yBack, -th), pt(s1, yFront, -th), pt(s0, yFront, -th), [0, 0, -1])
    // the bargeboard: tile on top, a gilt-edged dark board below
    quadOut(tile, pt(s0, yFront, -th * 0.4), pt(s1, yFront, -th * 0.4), pt(s1, yFront), pt(s0, yFront), [0, -1, 0])
    quadOut(wood, pt(s0, yFront, -th), pt(s1, yFront, -th), pt(s1, yFront, -th * 0.4), pt(s0, yFront, -th * 0.4), [0, -1, 0])
  }
  // the gable board: dark wood framing, the middle white
  const yb = yFront + 0.6
  const base: V3 = [cx, yb, zb - 1.5]
  for (let i = 0; i < N; i++) {
    const s0 = -1 + (2 * i) / N, s1 = -1 + (2 * (i + 1)) / N
    const a: V3 = [cx + s0 * w, yb, zb + (zt - zb) * f(s0) - th], b: V3 = [cx + s1 * w, yb, zb + (zt - zb) * f(s1) - th]
    triOut(wood, base, a, b, [0, -1, 0])
  }
  bar(tile, [[cx, yFront - 0.1, zt + 0.05], [cx, yBack, zt + 0.05]], 0.9, 0.6, 0.1, true, false)
  // its ornament (the gilt onigawara at the peak)
  box(tile, cx - 0.9, yFront - 0.4, zt - 0.3, cx + 0.9, yFront + 0.6, zt + 1.3, 'b', detail)
}

/** A shibi: a gilt horn on the ridge end, rising and curling inward (toward the ridge's middle, -s). */
function shibi(p: Part, x: number, y: number, z: number, s: number, detail: boolean) {
  const n = detail ? 8 : 5
  const pts: V3[] = []
  for (let k = 0; k <= n; k++) {
    const t = k / n
    const a = t * 1.25 * Math.PI / 2
    pts.push([x + s * 0.3 - s * (1 - Math.cos(a)) * 1.6, y, z + Math.sin(a) * 2.6])
  }
  // a tapering curved fin: wide at the base, a horn at the top
  for (let k = 0; k < n; k++) {
    const w0 = 1.0 - 0.6 * (k / n), w1 = 1.0 - 0.6 * ((k + 1) / n)
    const t0 = 0.9 - 0.5 * (k / n), t1 = 0.9 - 0.5 * ((k + 1) / n)
    const A = pts[k], B = pts[k + 1]
    const q = (P: V3, ww: number, tt: number, sx: number, sy: number): V3 => [P[0] + sx * ww * 0.5, P[1] + sy * tt * 0.5, P[2]]
    for (const [sx, sy, nx, ny] of [[1, 1, 0, 1], [-1, -1, 0, -1], [1, -1, 1, 0], [-1, 1, -1, 0]] as number[][]) {
      void sx
      if (ny !== 0) quadOut(p, q(A, w0, t0, -1, ny), q(A, w0, t0, 1, ny), q(B, w1, t1, 1, ny), q(B, w1, t1, -1, ny), [0, ny, 0])
      else quadOut(p, q(A, w0, t0, nx, -1), q(A, w0, t0, nx, 1), q(B, w1, t1, nx, 1), q(B, w1, t1, nx, -1), [nx, 0, 0.3])
      void sy
    }
  }
  const T = pts[n]
  quadOut(p, [T[0] - 0.2, y - 0.2, T[2]], [T[0] + 0.2, y - 0.2, T[2]], [T[0] + 0.2, y + 0.2, T[2]], [T[0] - 0.2, y + 0.2, T[2]], [0, 0, 1])
  rbox(p, x, y, 0.7, 0.55, z - 0.4, z + 0.25, 0, 'b') // its top 0.15 m over the ridge band's
}

if (import.meta.main) {
  const extras = { bearing: 0, elevation: 0, height: 49.1, osm: 'way/43558119' }
  await save('Tōdai-ji Daibutsuden', build({ detail: false }), 'nara-todai-ji.glb', 5000, 250_000, extras)
  await save('Tōdai-ji Daibutsuden', build({ detail: true }), 'nara-todai-ji.detail.glb', 40_000, 1536 * 1024, extras)
}
