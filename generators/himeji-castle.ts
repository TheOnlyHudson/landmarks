/**
 * Himeji Castle (姫路城), the keep complex: the great keep (daitenshu),
 * the three small keeps (west, inui and east kotenshu) and the
 * watari-yagura linking them, on their stone bases — procedural, CC0-1.0.
 * bun generators/himeji-castle.ts
 *
 * Writes models/himeji-castle.glb (low) and models/himeji-castle.detail.glb
 * (detail: finer roof curves, hip ridges and shachi on every ridge, more
 * windows, the gables' ornaments and bargeboards).
 *
 * Map frame: x east, y north, z up, metres, turned to the OSM outlines,
 * whose sides run at 5.3° / 95.3° (bearing 5.3). Origin: 134.6939,
 * 34.8394 (the assignment's point), so the OSM outlines turned into the
 * frame keep round numbers: the great keep's base way/23707900 is x -3.4
 * to 26.7, y -19.2 to 6.1.
 *
 * Identity, in order: the brilliant white plastered keeps; the great keep's
 * tall stack of silver-grey tile roofs, thin eaves sweeping up at the
 * corners, white ridges, with their white-faced gables — triangular chidori
 * gables and the curved karahafu — each storey stepping in; the
 * hip-and-gable top roof with shachi on its ridge; the three smaller keeps
 * clustered west and north of it, linked by long two-storey watari-yagura,
 * so the group reads as one white mass of roofs; the battered, sweeping
 * ishigaki stone bases underneath.
 *
 * Evidence:
 *  - OSM: way/23707900 the great keep (building=castle, height 46.4,
 *    6 levels): its stone base, 30.1 × 25.3 m; way/512413531 the L-shaped
 *    range of the west and inui keeps and the watari round the north and
 *    west of the inner court; way/694001001 the watari (Ni) between the
 *    great keep and the east keep; way/694007588 the Mizu-no-go gate's roof
 *    under the watari between the west keep and the great keep.
 *  - published (en/ja.wikipedia 姫路城): the great keep is 46.4 m high,
 *    its stone base 14.85 m and the building 31.5 m; floor areas 554 m²
 *    (1st), 550 (2nd), 440 (3rd), 240 (4th), 115 m² (6th): the storeys'
 *    plans are scaled from these at the keep base's proportions.
 *  - heights of the storeys, eaves and gables: estimated from Jakub
 *    Hałun's west view and 663highland's south view (the 31.5 m keep as
 *    the scale); the small keeps' from the same photos (west keep ridge
 *    about 16 m over its base).
 *  - terrain (Mapterhorn): the DEM is flat (±1 m) over the whole complex,
 *    at the level of the ground round it. The great keep's stone base is
 *    drawn to the published 14.85 m; the base under the small keeps, the
 *    watari and the inner court is lower, 11.2 m (estimated: the photos
 *    show lower walls on the north and west, where the real ground is
 *    higher), battered on its outer faces only. `terrain.ts check`: see report.
 *  - colours (daylight photos, pulled to the palette): white plaster
 *    #f3f2ee, grey tile #8d939a (silver-grey tile; ridges drawn in the
 *    white of their mortar), ishigaki #a59a88 (grey-brown granite), windows charcoal #4a4f57
 *    (dark: the castle is floodlit at night, its windows are not lit).
 *  - night: the plaster and roofs are floodlit (lit-up photos); `_FLOODLIGHT`
 *    on the plaster, less on the roofs.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Himeji Castle, Japan, 20240819 1038 4728.jpg, Jakub Hałun, CC BY 4.0 (west)
 *  - Himeji Castle 00s3200.jpg, 663highland, CC BY 2.5 (south)
 *  - Château de Himeji02.jpg, Bernard Gagnon, CC BY-SA 3.0 (south-west)
 *  - Himeji Castle The Keep Towers.jpg, Reggaeman, public domain (south-west)
 *  - Himeji Castle, November 2016 -01.jpg and -02.jpg, Martin Falbisoner, CC BY-SA 4.0 (south-west, far)
 *  - Himeji Castle, Japan, 20240819 1029 4714.jpg, Jakub Hałun, CC BY 4.0 (south-west)
 *  - Himeji castle in may 2015.jpg, Nikos Kitsakis, CC BY-SA 4.0 (south-east)
 * No commercial imagery. Look-only: none (the GSI 2010 aerial on Commons is
 * tagged "Attribution" only and was not used).
 *
 * Left out: the outer yagura, walls and gates (out of scope), the stone
 * drop chutes, the gables' carved ornament in the low model.
 * Windows: groups of small rectangular openings per bay (two, three on
 * the great keep's top storey), with proud white frames in the detail
 * model.
 * Doubts: the north and east sides are not covered by the photos fetched;
 * the great keep's north face is drawn as its south and its east as its
 * west (mirrored gables); which block of the north range is the east keep
 * (drawn at the range's east end); the small keeps' storey heights; the
 * lower base's 11.2 m is an estimate.
 *
 * Flicker fixes (roofs flashing on the map): faces lying within a few cm
 * of each other and facing the same way were moved apart or removed.
 * The karahafu now stand 0.4 m proud of their skirt's eave (their white
 * board lay in the eave fascia's plane); the chidori's gable triangle is
 * set 0.2 m behind the bargeboards (was 0.06) and their detail ridges stop
 * in front of the next storey's window frames; the low small keeps' ridges
 * are 0.36 m wide so the 0.6 m shachi blocks' sides stand clear of them;
 * the great keep's top gable is 2.9 m deep (was 3.3), off the 45° pitch
 * that put each verge bar's end in the opposite slope's plane; the Ni
 * watari's walls are 5.9 m (was 6.2) so its roof corner no longer lies on
 * the Ro watari's; the east keep's south chidori (buried in the Ni watari,
 * flush with its wall), the storeys' top faces, the window frames' backs
 * and the windows on walls hidden inside a neighbouring building are left
 * out. In the low model the small keeps' and watari's eaves get a flat
 * white ceiling so their roofs rest on their walls.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { box, bar, jroof, rbox, quadOut, triOut, save, placed, type HanokParts, type Mat } from './tokyo-meiji-jingu'
import { groundGrid } from './kyoto-kinkaku-ji'

type Sz = { detail: boolean }
type Face = 's' | 'n' | 'e' | 'w'
type Parts = { plaster: Part; tile: Part; stone: Part; win: Part }

const P = 14.85 // top of the great keep's stone base (published)
const P2 = 11.2 // top of the lower base under the small keeps and watari (estimated)

/** A point on face F of a box centred (cx, cy) with half-sizes hx, hy: u along the face (left to right seen from outside), d outward, z. */
function onFace(F: Face, cx: number, cy: number, hx: number, hy: number) {
  return (u: number, d: number, z: number): V3 => {
    if (F === 's') return [cx + u, cy - hy - d, z]
    if (F === 'n') return [cx - u, cy + hy + d, z]
    if (F === 'e') return [cx + hx + d, cy + u, z]
    return [cx - hx - d, cy - u, z]
  }
}
const outward = (F: Face): V3 => (F === 's' ? [0, -1, 0] : F === 'n' ? [0, 1, 0] : F === 'e' ? [1, 0, 0] : [-1, 0, 0])
const faceLen = (F: Face, hx: number, hy: number) => (F === 's' || F === 'n' ? hx : hy)
/** The rbox face letter of the side facing back into the wall from face F. */
const back = (F: Face) => ({ s: 'n', n: 's', e: 'w', w: 'e' })[F]

/** A chidori gable: a small gabled roof standing on a skirt, its white triangle facing out. */
function chidori(M: Parts, at: (u: number, d: number, z: number) => V3, F: Face, u0: number, w: number, zb: number, zp: number, d0: number, d1: number, detail: boolean) {
  const o = outward(F)
  const th = 0.25
  const n = detail ? 4 : 1
  const sag = 0.25
  const pt = (s: number, t: number, d: number, dz = 0): V3 => at(u0 + s * w * (1 - t), d, zb + (zp - zb) * ((1 - sag) * t + sag * t * t) + dz)
  for (const s of [-1, 1]) {
    for (let j = 0; j < n; j++) {
      const t0 = j / n, t1 = (j + 1) / n
      const up: V3 = [o[0] * 0, o[1] * 0, 1]
      const side = at(u0 + s, 0, 0), mid0 = at(u0, 0, 0)
      const sv: V3 = [side[0] - mid0[0], side[1] - mid0[1], 0.8]
      quadOut(M.tile, pt(s, t0, d0), pt(s, t0, d1), pt(s, t1, d1), pt(s, t1, d0), sv)
      quadOut(M.plaster, pt(s, t0, d0, -th), pt(s, t0, d1, -th), pt(s, t1, d1, -th), pt(s, t1, d0, -th), [-sv[0], -sv[1], -1])
      // bargeboard (front edge thickness)
      quadOut(M.tile, pt(s, t0, d1, -th), pt(s, t1, d1, -th), pt(s, t1, d1), pt(s, t0, d1), o)
      void up
    }
    // eave edge along the side
    quadOut(M.tile, pt(s, 0, d0, -th), pt(s, 0, d1, -th), pt(s, 0, d1), pt(s, 0, d0), [at(u0 + s, 0, 0)[0] - at(u0, 0, 0)[0], at(u0 + s, 0, 0)[1] - at(u0, 0, 0)[1], 0])
  }
  // the white gable triangle, set back 0.2 m under the bargeboards (at
  // 0.06 it lay in the bargeboards' plane, close enough to flicker)
  const db = d1 - 0.2
  triOut(M.plaster, at(u0 - w + 0.3, db, zb - th - 0.6), at(u0 + w - 0.3, db, zb - th - 0.6), at(u0, db, zp - th - 0.1), o)
  quadOut(M.plaster, at(u0 - w + 0.3, db, zb - th - 0.6), at(u0 + w - 0.3, db, zb - th - 0.6), at(u0 + w - 0.3, d0, zb - th - 0.6), at(u0 - w + 0.3, d0, zb - th - 0.6), [0, 0, -1])
  // the ridge
  // (ending just in front of the next storey's window frames, not through them)
  if (detail) bar(M.tile, [at(u0, d1 + 0.1, zp), at(u0, d0 + 0.3 + 0.19, zp)], 0.4, 0.3, 0.05, true, false)
  if (detail) {
    // gegyo: the hanging ornament at the peak, and a small window in the gable
    const q = at(u0, db + 0.04, 0)
    rbox(M.plaster, q[0], q[1], F === 's' || F === 'n' ? 0.35 : 0.04, F === 's' || F === 'n' ? 0.04 : 0.35, zp - th - 1.0, zp - th - 0.2, 0, back(F))
  }
}

/** A karahafu: a curved gable, its roof arched in the middle and flicked up at the ends. */
function karahafu(M: Parts, at: (u: number, d: number, z: number) => V3, F: Face, u0: number, w: number, zb: number, zt: number, d0: number, d1: number, detail: boolean) {
  const o = outward(F)
  const th = 0.25
  const N = detail ? 14 : 4
  const f = (s: number) => 0.5 * (1 + Math.cos(Math.PI * s)) * 0.92 + 0.08 * Math.pow(Math.abs(s), 6)
  const pt = (s: number, d: number, dz = 0): V3 => at(u0 + s * (w + 0.4), d, zb + (zt - zb) * f(s) + dz)
  for (let i = 0; i < N; i++) {
    const s0 = -1 + (2 * i) / N, s1 = -1 + (2 * (i + 1)) / N
    const a = pt(s0, d0), b = pt(s1, d0), c = pt(s1, d1), e = pt(s0, d1)
    quadOut(M.tile, a, b, c, e, [0, 0, 1])
    quadOut(M.plaster, pt(s0, d0, -th), pt(s1, d0, -th), pt(s1, d1, -th), pt(s0, d1, -th), [0, 0, -1])
    quadOut(M.tile, pt(s0, d1, -th), pt(s1, d1, -th), c, e, o)
  }
  // the gable board under the curve, white, a fan from the bottom middle
  const db = d1 - 0.1
  const base = at(u0, db, zb - th - 0.8)
  for (let i = 0; i < N; i++) {
    const s0 = -1 + (2 * i) / N, s1 = -1 + (2 * (i + 1)) / N
    const p0 = at(u0 + s0 * w, db, zb + (zt - zb) * f(s0) - th), p1 = at(u0 + s1 * w, db, zb + (zt - zb) * f(s1) - th)
    triOut(M.plaster, base, p0, p1, o)
  }
  if (detail) bar(M.tile, [at(u0, d1, zt + 0.02), at(u0, d0, zt + 0.02)], 0.35, 0.25, 0.05, true, false)
}

type Level = { hx: number; hy: number; z0: number; z1: number }
type Gable = { F: Face; kind: 'c' | 'k'; u: number; w: number; h: number }

/**
 * A keep: storeys stepping in, each with its skirt roof up to the next, and
 * a hip-and-gable top roof (ridge along x unless `ridgeY`). Windows: a row
 * of small dark windows on each storey.
 */
function keep(M: Parts, S: Sz, o: {
  cx: number; cy: number; zb: number; levels: Level[]; over: number[]; top: { over: number; zg: number; zr: number; gx: number; gy: number }
  gables: Gable[][]; ridgeY?: boolean; winStep?: number; skipFaces?: Face[][]; lite?: boolean
}) {
  const { cx, cy, zb } = o
  const d = S.detail
  const R: HanokParts & { edge?: Part } = { roof: M.tile, stone: d ? M.plaster : new Part(), red: M.plaster, green: M.plaster, teal: M.plaster, lattice: M.win, edge: d ? M.tile : undefined }
  const L = o.levels
  for (let i = 0; i < L.length; i++) {
    const l = L[i]
    // no top: it lies under the roofs, and the ground storey's top met the
    // ends of the watari roofs that run into it
    box(M.plaster, cx - l.hx, cy - l.hy, zb + l.z0, cx + l.hx, cy + l.hy, zb + l.z1, 'bt')
    // windows: groups of small rectangular openings, one group per bay,
    // white plaster mullions between them (the wall shows through) and, in
    // the detail model, a proud white frame round each group
    const step = (o.winStep ?? 2.6) * 1.75
    for (const F of ['s', 'n', 'e', 'w'] as Face[]) {
      if (o.skipFaces?.[i]?.includes(F)) continue
      const at = onFace(F, cx, cy, l.hx, l.hy)
      const half = faceLen(F, l.hx, l.hy)
      const n = Math.max(1, Math.floor((2 * half - 1.5) / step))
      const h = l.z1 - l.z0
      const tall = i === L.length - 1 && h > 3.5 // the great keep's top storey: tall windows
      // (in the low model the small keeps and watari show each group as one opening)
      const one = !d && !!o.lite
      const per = tall ? 3 : one ? 1 : 2
      const ww = tall ? 0.36 : one ? 0.55 : 0.3, gap = 0.18
      const wz0 = zb + l.z0 + h * (tall ? 0.4 : 0.4), wz1 = tall ? zb + l.z0 + h * 0.74 : Math.min(wz0 + 0.8, zb + l.z1 - 0.5)
      for (let k = 0; k < n; k++) {
        const u = -half + 0.75 + (2 * half - 1.5) * (k + 0.5) / n
        const gw = per * 2 * ww + (per - 1) * gap
        for (let j = 0; j < per; j++) {
          const uc = u - gw / 2 + ww + j * (2 * ww + gap)
          quadOut(M.win, at(uc - ww, 0.04, wz0), at(uc + ww, 0.04, wz0), at(uc + ww, 0.04, wz1), at(uc - ww, 0.04, wz1), outward(F))
        }
        if (d) {
          // the frame: sill and head as proud white bars, jambs at the ends
          const o2 = outward(F)
          const P0 = at(u, 0.09, 0)
          const along = F === 's' || F === 'n'
          rbox(M.plaster, P0[0], P0[1], along ? gw / 2 + 0.15 : 0.09, along ? 0.09 : gw / 2 + 0.15, wz0 - 0.18, wz0, 0, back(F))
          rbox(M.plaster, P0[0], P0[1], along ? gw / 2 + 0.15 : 0.09, along ? 0.09 : gw / 2 + 0.15, wz1, wz1 + 0.15, 0, back(F))
          for (const e of [-1, 1]) {
            const Q = at(u + e * (gw / 2 + 0.07), 0.09, 0)
            rbox(M.plaster, Q[0], Q[1], along ? 0.08 : 0.09, along ? 0.09 : 0.08, wz0, wz1, 0, 'tb' + back(F))
          }
          void o2
        }
      }
    }
    const next = L[i + 1]
    if (next) {
      const ov = o.over[i]
      jroof(R, { coarse: d ? false : 2, noHips: !d,
        cx, cy, kind: 'skirt', ex: l.hx + ov, ey: l.hy + ov, ze: zb + l.z1 + 0.35, gx: next.hx + 0.15, gy: next.hy + 0.15, zg: zb + next.z0 + 0.25,
        lift: 1.35, flare: 0.7, sag: 0.3, th: 0.26, pow: 2.2, soffit: d || !o.lite ? { bx: l.hx, by: l.hy, zb: zb + l.z1 } : undefined,
        hipRidge: { w: 0.32, h: 0.28 },
      })
      if (!d && o.lite) ceiling(M.plaster, cx, cy, l.hx + ov, l.hy + ov, zb + l.z1 + 0.35 - 0.26 + 0.05)
      // white band where the skirt meets the wall above
      if (d) box(M.plaster, cx - next.hx - 0.06, cy - next.hy - 0.06, zb + next.z0, cx + next.hx + 0.06, cy + next.hy + 0.06, zb + next.z0 + 0.35, 'bt')
      // gables on this skirt
      for (const g of o.gables[i] ?? []) {
        const at = onFace(g.F, cx, cy, l.hx, l.hy)
        const ze = zb + l.z1 + 0.35
        // from the eave line back to the next storey's wall
        const back = -((g.F === 's' || g.F === 'n' ? l.hy - next.hy : l.hx - next.hx)) - 0.3
        if (g.kind === 'c') chidori(M, at, g.F, g.u, g.w, ze + 0.1, ze + g.h, back, ov - 0.15, d)
        // the karahafu stands 0.4 m proud of the skirt's eave, so its white
        // board (0.3 m proud) is clear of the eave fascia it used to lie in,
        // flare included
        else karahafu(M, at, g.F, g.u, g.w, ze + 0.05, ze + g.h, back, ov + 0.4, d)
      }
    }
  }
  // the top roof: hip-and-gable
  const t = L[L.length - 1], T = o.top
  const lite = !d && !!o.lite
  const opts = { coarse: d ? false : 2 as boolean | 2, lite, cx: 0, cy: 0, kind: 'paljak' as const,
    ex: (o.ridgeY ? t.hy : t.hx) + T.over, ey: (o.ridgeY ? t.hx : t.hy) + T.over, ze: zb + t.z1 + 0.35, gx: T.gx, gy: T.gy, zg: zb + T.zg, zr: zb + T.zr, rx: T.gx * 0.92,
    lift: 1.3, flare: 0.7, sag: 0.4, th: 0.28, pow: 2.0, soffit: { bx: o.ridgeY ? t.hy : t.hx, by: o.ridgeY ? t.hx : t.hy, zb: zb + t.z1 },
    // (the low model's small keeps and watari: a 0.36 m ridge, so the 0.6 m
    // shachi blocks' sides stand clear of it and it rests on the roof's apex)
    ridge: { h: 0.5, w: lite ? 0.36 : 0.6, ornament: d ? 1.3 : 1.1 }, ridgeSag: 0.05, hipRidge: { w: 0.32, h: 0.28 } }
  const Q = placed({ tile: M.tile, plaster: M.plaster, win: M.win }, o.ridgeY ? Math.PI / 2 : 0, cx, cy)
  jroof({ roof: Q.tile, stone: Q.plaster, red: Q.plaster, green: Q.plaster, teal: Q.plaster, lattice: Q.win, edge: d ? Q.tile : undefined }, opts)
  if (lite) ceiling(M.plaster, cx, cy, t.hx + T.over, t.hy + T.over, zb + t.z1 + 0.35 - 0.28 + 0.05)
  if (lite && T.zr - t.z1 > 3.5) {
    // shachi as plain blocks on the ridge ends
    const rl = T.gx * 0.92 + 0.3
    for (const s of [-1, 1]) {
      const [x, y] = o.ridgeY ? [cx, cy + s * rl] : [cx + s * rl, cy]
      box(M.tile, x - 0.3, y - 0.3, zb + T.zr + 0.3, x + 0.3, y + 0.3, zb + T.zr + 1.4, 'b')
    }
  }
}

/**
 * The low model's small keeps and watari have no soffits: a flat white
 * ceiling just inside the eave fascia and 0.05 m above its lower edge
 * closes the eaves, so the roofs sit on their walls instead of floating.
 */
function ceiling(p: Part, cx: number, cy: number, ex: number, ey: number, z: number) {
  quadOut(p, [cx - ex + 0.05, cy - ey + 0.05, z], [cx + ex - 0.05, cy - ey + 0.05, z], [cx + ex - 0.05, cy + ey - 0.05, z], [cx - ex + 0.05, cy + ey - 0.05, z], [0, 0, -1])
}

/** A watari-yagura or plain yagura: a white block with windows under a hip-and-gable roof along its length. */
function yagura(M: Parts, S: Sz, x0: number, y0: number, x1: number, y1: number, zb: number, h: number, over = 1.1, rise = 3.0, hidden: Face[] = []) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, hx = (x1 - x0) / 2, hy = (y1 - y0) / 2
  const along = hx >= hy
  keep(M, S, { cx, cy, zb, levels: [{ hx, hy, z0: 0, z1: h }], over: [], winStep: S.detail ? 4.2 : 4.8, lite: true,
    top: { over, zg: h + rise * 0.45, zr: h + rise, gx: (along ? hx : hy) - 1.2, gy: (along ? hy : hx) * 0.45 }, gables: [], ridgeY: !along, skipFaces: [hidden] })
}

function build(S: Sz) {
  const M: Parts = { plaster: new Part(), tile: new Part(), stone: new Part(), win: new Part() }
  const d = S.detail

  // ---- The stone bases: the great keep's (14.85 m, published) and a lower
  // one under the small keeps and watari to its west and north, battered on
  // their outer faces only
  const base = (poly: [number, number][], h: number, inner: number[]) => {
    const n = poly.length
    const bat = (e: number) => (inner.includes(e) ? 0 : B)
    const off = (k: number, f: number): [number, number] => {
      const p = poly[k], a = poly[(k + n - 1) % n], b = poly[(k + 1) % n]
      const n1 = norm2([-(p[1] - a[1]), p[0] - a[0]]), n2 = norm2([-(b[1] - p[1]), b[0] - p[0]])
      const b1 = bat((k + n - 1) % n) * f, b2 = bat(k) * f
      return [p[0] + b1 * n1[0] + b2 * n2[0], p[1] + b1 * n1[1] + b2 * n2[1]]
    }
    const prof = d ? [0, 0.3, 0.55, 0.78, 1] : [0, 0.5, 1]
    M.stone.loft(prof.map((t) => poly.map((_, k) => { const q = off(k, 1 - (1 - t) * (1 - t)); return [q[0], q[1], h * t] as V3 })))
    topCap(M.stone, poly.map((_, k) => off(k, 1)), h)
  }
  const B = 3.0 // batter
  base([[-3.4, -19.2], [26.7, -19.2], [26.7, 6.1], [-3.4, 6.1]], P, [])
  base([[-22.2, -9.2], [-3.4, -9.2], [-3.4, 6.1], [21.6, 6.1], [21.6, 22.6], [-15.9, 22.6], [-15.9, 20.2], [-25.7, 20.2], [-25.7, 6.9], [-22.2, 6.9]], P2, [1, 2])
  if (d) groundGrid(M.stone, -25.7, -19.2, 26.7, 22.6, 1.9)
  // a white plaster parapet band (the base of the walls) is the buildings' own

  const tally = (l: string) => { if (process.env.TALLY) console.log(l, M.plaster.triangles, M.tile.triangles, M.stone.triangles, M.win.triangles) }
  tally('base')
  // ---- The great keep (daitenshu) -----------------------------------------
  const kc = { cx: 11.65, cy: -6.55 }
  keep(M, S, { ...kc, zb: P,
    levels: [
      { hx: 12.0, hy: 9.6, z0: 0, z1: 3.6 },
      { hx: 11.3, hy: 9.1, z0: 5.3, z1: 7.6 },
      { hx: 10.1, hy: 8.2, z0: 9.3, z1: 11.2 },
      { hx: 8.5, hy: 7.0, z0: 12.9, z1: 15.0 },
      { hx: 7.3, hy: 6.0, z0: 16.7, z1: 18.9 },
      { hx: 6.0, hy: 4.9, z0: 20.6, z1: 24.8 },
    ],
    over: [1.35, 1.45, 1.5, 1.5, 1.55],
    // (gy 2.9, was 3.3: at 3.3 the top roof's pitch at the ridge was 45°, so
    // the end of each verge bar lay in the plane of the opposite slope)
    top: { over: 1.75, zg: 27.9, zr: 30.9, gx: 5.2, gy: 2.9 },
    gables: [
      [],
      [{ F: 's', kind: 'k', u: 0, w: 3.6, h: 3.4 }, { F: 'n', kind: 'k', u: 0, w: 3.6, h: 3.4 }, { F: 'w', kind: 'k', u: 5.4, w: 2.4, h: 2.8 }, { F: 'e', kind: 'k', u: 5.4, w: 2.4, h: 2.8 }],
      [{ F: 's', kind: 'c', u: -5.2, w: 3.1, h: 3.6 }, { F: 's', kind: 'c', u: 5.2, w: 3.1, h: 3.6 }, { F: 'n', kind: 'c', u: -5.2, w: 3.1, h: 3.6 }, { F: 'n', kind: 'c', u: 5.2, w: 3.1, h: 3.6 },
        { F: 'w', kind: 'c', u: 0, w: 5.6, h: 6.4 }, { F: 'e', kind: 'c', u: 0, w: 5.6, h: 6.4 }],
      [{ F: 's', kind: 'c', u: 0, w: 3.9, h: 3.9 }, { F: 'n', kind: 'c', u: 0, w: 3.9, h: 3.9 }, { F: 'w', kind: 'c', u: -3.6, w: 2.0, h: 2.4 }, { F: 'e', kind: 'c', u: -3.6, w: 2.0, h: 2.4 }],
      [{ F: 'w', kind: 'k', u: 0, w: 2.2, h: 1.8 }, { F: 'e', kind: 'k', u: 0, w: 2.2, h: 1.8 }],
    ],
  })

  tally('great keep')
  // ---- The small keeps --------------------------------------------------------
  // West keep (nishi-kotenshu), on the south-west of the range.
  keep(M, S, { lite: true, cx: -14.8, cy: -3.4, zb: P2,
    levels: [{ hx: 4.2, hy: 3.6, z0: 0, z1: 3.6 }, { hx: 3.8, hy: 3.2, z0: 5.0, z1: 7.4 }, { hx: 3.1, hy: 2.6, z0: 8.9, z1: 11.6 }],
    over: [1.15, 1.2], top: { over: 1.3, zg: 13.6, zr: 16.0, gx: 2.3, gy: 1.5 },
    gables: [[{ F: 's', kind: 'c', u: 0, w: 2.6, h: 2.6 }, { F: 'w', kind: 'c', u: 0, w: 2.2, h: 2.3 }], [{ F: 'w', kind: 'k', u: 0, w: 1.4, h: 1.2 }]], skipFaces: [['e']],
  })
  // Inui keep (north-west), the largest of the three, four storeys under three roofs.
  keep(M, S, { lite: true, cx: -18.0, cy: 12.6, zb: P2,
    levels: [{ hx: 4.5, hy: 4.4, z0: 0, z1: 3.8 }, { hx: 4.1, hy: 4.0, z0: 5.3, z1: 7.8 }, { hx: 3.3, hy: 3.2, z0: 9.4, z1: 12.8 }],
    over: [1.2, 1.3], top: { over: 1.4, zg: 14.8, zr: 17.4, gx: 2.4, gy: 1.8 }, ridgeY: true,
    gables: [[{ F: 'w', kind: 'c', u: 0, w: 2.8, h: 2.7 }, { F: 'n', kind: 'k', u: 0, w: 2.2, h: 2.0 }, { F: 's', kind: 'c', u: 0, w: 2.4, h: 2.4 }], [{ F: 'w', kind: 'k', u: 0, w: 1.5, h: 1.3 }]], skipFaces: [['s']],
  })
  // East keep, at the east end of the north range.
  keep(M, S, { lite: true, cx: 15.0, cy: 16.0, zb: P2,
    levels: [{ hx: 3.4, hy: 3.3, z0: 0, z1: 3.4 }, { hx: 3.0, hy: 2.9, z0: 4.8, z1: 7.0 }, { hx: 2.5, hy: 2.4, z0: 8.4, z1: 10.8 }],
    over: [1.1, 1.15], top: { over: 1.25, zg: 12.4, zr: 14.4, gx: 1.8, gy: 1.2 },
    // (its south chidori was buried in the Ni watari, its side flush with the watari's west wall)
    gables: [[{ F: 'e', kind: 'c', u: 0, w: 2.0, h: 2.1 }], []], skipFaces: [['s', 'w']],
  })

  tally('small keeps')
  // ---- Watari-yagura --------------------------------------------------------
  yagura(M, S, -13.5, 13.6, 11.6, 19.4, P2, 6.4, 1.1, 3.2, ['w', 'e']) // Ro, the north range
  yagura(M, S, -19.0, 0.6, -12.6, 8.2, P2, 6.2, 1.0, 2.8, ['n']) // Ha, west keep to inui keep
  // (Ni's walls 5.9 m, were 6.2: at 6.2 its flared north-west roof corner
  // lay along the Ro watari's south-east corner, the two within 2 cm)
  yagura(M, S, 13.0, 5.0, 18.4, 12.7, P2, 5.9, 1.0, 2.8, ['n']) // Ni, east keep to the great keep
  yagura(M, S, -10.6, -6.0, -0.35, -1.8, P2, 6.0, 1.0, 2.6, ['w', 'e']) // I, west keep to the great keep, over the Mizu-no-go gate
  yagura(M, S, -10.8, 7.6, -1.2, 13.4, P2, 5.6, 0.9, 2.6) // the kitchen yagura in the court's north-west

  // (windows on the walls where a watari meets a keep were inside the
  // other building: left out, as are those keeps' ground-storey windows there)
  tally('watari')
  const lit = (p: V3, nn: V3) => (p[2] < P - 0.5 ? 0.6 : nn[2] > 0.6 ? 0.35 : 1)
  return [
    { part: M.plaster, material: { ...finish('white-plaster', 0xf3f2ee), floodlight: lit } },
    { part: M.tile, material: { ...finish('grey-tile', 0x8d939a), floodlight: (p: V3) => (p[2] > P ? 0.5 : 0) } },
    { part: M.stone, material: { ...finish('ishigaki', 0xa59a88), floodlight: (p: V3, nn: V3) => (nn[2] > 0.6 ? 0.1 : 0.6) } },
    { part: M.win, material: finish('charcoal', 0x4a4f57) },
  ] as Mat[]
}

function norm2(v: [number, number]): [number, number] { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l] }

/** An upward cap over an orthogonal polygon: split into horizontal strips between its distinct y values. */
function topCap(p: Part, poly: [number, number][], z: number) {
  const ys = [...new Set(poly.map((q) => +q[1].toFixed(4)))].sort((a, b) => a - b)
  for (let i = 0; i < ys.length - 1; i++) {
    const ym = (ys[i] + ys[i + 1]) / 2
    // crossings of the horizontal line y = ym with vertical edges
    const xs: number[] = []
    for (let k = 0; k < poly.length; k++) {
      const a = poly[k], b = poly[(k + 1) % poly.length]
      if ((a[1] - ym) * (b[1] - ym) < 0) xs.push(a[0] + ((ym - a[1]) * (b[0] - a[0])) / (b[1] - a[1]))
    }
    xs.sort((a, b) => a - b)
    for (let j = 0; j + 1 < xs.length; j += 2) quadOut(p, [xs[j], ys[i], z], [xs[j + 1], ys[i], z], [xs[j + 1], ys[i + 1], z], [xs[j], ys[i + 1], z], [0, 0, 1])
  }
}

if (import.meta.main) {
  const extras = { bearing: 5.3, elevation: 0, height: 46.9, osm: 'way/23707900' }
  await save('Himeji Castle', build({ detail: false }), 'himeji-castle.glb', 6500, 250_000, extras)
  await save('Himeji Castle', build({ detail: true }), 'himeji-castle.detail.glb', 40_000, 1536 * 1024, extras)
}
