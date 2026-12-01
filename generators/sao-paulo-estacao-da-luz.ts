/**
 * Estação da Luz (with the Museu da Língua Portuguesa), São Paulo —
 * procedural, CC0-1.0, no textures.
 * bun generators/sao-paulo-estacao-da-luz.ts
 *
 * Frame: x along the tracks (model east = compass bearing 105.5°), y across
 * them (model north faces Praça da Luz and the Jardim da Luz), z up, metres.
 * Placed at bearing 15.5°. Anchor -46.63527, -23.53516, near the middle of
 * the OSM outline. y = 0 is street level; the sunken tracks are the map's.
 *
 * Masses, all from the OSM outline way/8105832 (height 19.2 m, Prefeitura de
 * São Paulo survey) and its parts, read in this frame:
 * - North range (Museu da Língua Portuguesa), part way/453409290: x -70..57,
 *   y 17..34, roof 19.2–21.5 m (OSM). Three storeys east of the clock tower
 *   with a slate mansard and a central pavilion; two storeys between the tower
 *   and the west end pavilion (photo l3); end pavilions of three storeys with
 *   steep slate torreões at their corners (l7 from the east, l12 from the
 *   west, l14 from the north-east).
 * - Clock tower, way/1466919862: 7 x 6.5 m at x -31..-24, flush with the
 *   north front. Height estimated from photos (no published figure): shaft to
 *   31 m, clock stage to 38 m, belfry to 43 m, lantern and cap to 49.5 m,
 *   finial 53 m — scaled from the 7 m width in l12 and l3. ESTIMATE.
 * - Train shed: the gare is 40 m span, 150 m long, 25 m high over the
 *   (sunken) tracks (pt.wikipedia, "Estação da Luz"). Here y -22.4..16.8,
 *   x -79..66, springing 8.5 m and crown 20 m above the street (the tracks
 *   are about 5 m lower; the crown sits level with the north range's cornice
 *   in l7 and l12), with a glazed
 *   ridge lantern (interior photos l1, l2) and glazed arched end screens with
 *   the ground under them open for the trains (l7, l12).
 * - Four square corner turrets at the shed ends, from the outline's notches
 *   (8.5 x 9 m each), steep slate spires (l7, l12). Heights ESTIMATED from l12.
 * - Rua Mauá side: a long red-brick arcade wall with ochre arched surrounds
 *   (l10), ~10 m, and the central entrance block in the outline's bulge.
 * - The iron canopy along the north front (the outline's 4 m strip), and the
 *   two low red-tiled pavilions at the ends (building=roof ways/1466919858,
 *   /1466919863; l7, l12).
 *
 * Colours from the daylight photos: ochre-yellow render, red brick panels and
 * tower shaft, dark blue-grey slate mansards and spires, dark grey shed roof
 * (folded into the slate). Night: the north front and tower are floodlit and
 * the clock faces glow (l12 at dusk).
 *
 * Photos (Wikimedia Commons; evidence):
 *  l1 Estação da Luz 2015.jpg — Wilfredor, CC BY-SA 4.0
 *  l3 Estação da Luz, vista do Parque da Luz.jpg — PedroBDoprattsen, CC BY-SA 4.0
 *  l4 ESTAÇÃO DA LUZ-VISTA LATERAL.jpg — Bonicontro, CC BY-SA 4.0
 *  l5 Estação da Luz SP 6.jpg — Sergio Furtado, CC BY-SA 4.0
 *  l7 Webysther 20150509172554 - Estação da Luz.jpg — Webysther Nunes, CC BY-SA 4.0
 *  l9 Estação da Luz vista do relógio.jpg — Renato Ferreira de Souza, CC BY-SA 4.0
 *  l10 Rua Maua - atraz da Estaçao da Luz - panoramio.jpg — Paulo Humberto, CC BY-SA 3.0
 *  l12 2015-07-22-Estacao da Luz-01.jpg — M. B., Jr., CC BY-SA 4.0
 *  l14 Estação da Luz-edit-01.jpg — Cralize / Gaf.arq, public domain
 * No lidar here (tools/lidar.py is US-only). Look-only sources: none.
 * Doubts: the tower and turret heights; the two-storey stretch west of the
 * tower is from l3 alone; the Rua Mauá side and the shed's south face are
 * from one street photo (l10).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import {
  archFill, barrel, box, faces, farch, fblock, fgable, finishModel, fpanel, hip, ledge, pavilionRoof, pyramid, rect, spike, windowRow,
  type Face, type Rect,
} from './sao-paulo-luz-kit'

const ochre = new Part(), brick = new Part(), slate = new Part(), win = new Part(), glass = new Part(), clock = new Part()

// ---------------------------------------------------------------------------
// North range

const Y0 = 17, Y1 = 34 // the range's south (shed side) and north (street) walls

/** One three-storey bay of the north front: ground arch, brick panel, two arched windows. */
function bay3(f: Face, s: number, w = 4.4, ground = true) {
  if (ground) farch(win, f, s, 3.0, 0.6, 3.9, 0.06, 6)
  fpanel(brick, f, s - w * 0.42, s + w * 0.42, 6.7, 17.6, 0.04)
  farch(win, f, s, 1.6, 8.0, 11.0, 0.09, 6)
  farch(win, f, s, 1.4, 13.2, 15.7, 0.09, 6)
}
/** One two-storey bay: ground arch, brick panel, a square-headed window. */
function bay2(f: Face, s: number, w = 4.4) {
  farch(win, f, s, 3.0, 0.6, 3.9, 0.06, 6)
  fpanel(brick, f, s - w * 0.42, s + w * 0.42, 6.7, 12.2, 0.04)
  fpanel(win, f, s - 0.8, s + 0.8, 8.0, 11.2, 0.09)
}
function bays(f: Face, s0: number, s1: number, n: number, kind: 2 | 3, ground = true) {
  const pitch = (s1 - s0) / n
  for (let i = 0; i < n; i++) kind === 3 ? bay3(f, s0 + pitch * (i + 0.5), pitch, ground) : bay2(f, s0 + pitch * (i + 0.5), pitch)
}

// East three-storey block, tower to the east end pavilion.
const east = rect(-24, 50.5, Y0, Y1)
box(ochre, east, 0, 18.4)
ledge(ochre, east, 6.2, 0.35, 0.5)
ledge(ochre, east, 12.4, 0.3, 0.4)
ledge(ochre, east, 18.4, 0.6, 1.0)
box(ochre, rect(-24, 50.5, Y0 + 0.4, Y1 - 0.4), 19.4, 20.2) // balustrade band
hip(slate, rect(-23.6, 50.1, Y0 + 0.8, Y1 - 0.8), 20.2, 1.6, 2.2)
{
  const F = faces(east)
  // North front: s runs east to west from x = 50.5. Central pavilion x 7.5..25.5 is drawn on its own.
  bays(F.n, 0, 25, 6, 3)
  bays(F.n, 43, 74.5, 7, 3)
  // Shed side: only the upper floors show over the shed roof.
  windowRow(win, F.s, 0, 74.5, 16, 1.4, 13.2, 16.4, true)
}

// Central pavilion, a metre proud of the front, with a tall slate mansard and a gabled dormer.
const pav = rect(7.5, 25.5, Y0, Y1 + 1)
box(ochre, pav, 0, 20.4)
ledge(ochre, pav, 6.2, 0.35, 0.5)
ledge(ochre, pav, 20.4, 0.6, 1.0, true)
hip(slate, rect(8.2, 24.8, Y0 + 0.7, Y1 + 0.3), 21.4, 5.6, 3.2)
{
  const F = faces(pav)
  bays(F.n, 0, 18, 4, 3)
  // Dormer gable on the front, ochre with an arched window; pinnacles at its shoulders.
  fblock(ochre, F.n, 6, 12, 20.4, 24.6, -1.2, 0.2)
  fgable(ochre, F.n, 6, 12, 24.6, 2.0, -1.2, 0.2)
  farch(win, F.n, 9, 1.5, 21.2, 23.4, 0.26, 6)
  for (const x of [8.2, 24.8]) spike(slate, x, Y1 + 0.6, 0.35, 21.4, 25.5)
  spike(slate, 16.5, (Y0 + Y1) / 2, 0.25, 26.9, 31)
}

// End pavilions with their corner torreões: east (x 50.5..57) and west (x -70..-60).
function endPavilion(x0: number, x1: number, outward: 1 | -1) {
  const r = rect(x0, x1, Y0, Y1)
  box(ochre, r, 0, 19.6)
  ledge(ochre, r, 6.2, 0.35, 0.5)
  ledge(ochre, r, 19.6, 0.6, 0.9, true)
  const F = faces(r)
  bays(F.n, 0, x1 - x0, 2, 3)
  const endFace = outward > 0 ? F.e : F.w
  bays(endFace, 0, Y1 - Y0, 3, 3)
  // Curved gable between the torreões on the end front.
  fblock(ochre, endFace, 6, 11, 19.6, 23.4, -1.5, 0.2)
  fgable(ochre, endFace, 6, 11, 23.4, 1.8, -1.5, 0.2)
  // Torreões at both corners of the end front.
  const tx0 = outward > 0 ? x1 - 6 : x0 - 0.5, tx1 = outward > 0 ? x1 + 0.5 : x0 + 6
  for (const [ty0, ty1] of [[Y1 - 6, Y1 + 0.6], [Y0 - 0.6, Y0 + 6]]) {
    const t = rect(tx0, tx1, ty0, ty1)
    box(ochre, t, 0, 21.6)
    ledge(ochre, t, 21.6, 0.4, 0.8, true)
    pavilionRoof(slate, rect(tx0 + 0.2, tx1 - 0.2, ty0 + 0.2, ty1 - 0.2), 22.4, 7.6)
    spike(slate, (tx0 + tx1) / 2, (ty0 + ty1) / 2, 0.22, 29.8, 33.5)
    const TF = faces(t)
    for (const f of [outward > 0 ? TF.e : TF.w, ty1 > Y1 ? TF.n : TF.s]) farch(win, f, 3.25, 1.3, 19.4, 20.8, 0.08, 6)
  }
}
endPavilion(50.5, 57, 1)
endPavilion(-70, -60, -1)

// Two-storey stretch between the west end pavilion and the tower.
const westMid = rect(-60, -31, Y0, Y1)
box(ochre, westMid, 0, 12.8)
ledge(ochre, westMid, 6.2, 0.35, 0.5)
ledge(ochre, westMid, 12.8, 0.5, 0.8)
box(ochre, rect(-60, -31, Y0 + 0.3, Y1 - 0.3), 13.6, 14.4)
hip(slate, rect(-60, -31, Y0 + 0.6, Y1 - 0.6), 14.4, 2.4, 3.5)
bays(faces(westMid).n, 0, 29, 6, 2)

// The iron canopy over the north pavement: a slab on slender posts.
{
  const c = rect(-70, 57, Y1, Y1 + 3.6)
  box(ochre, c, 5.6, 6.3, { bottom: true })
  for (let x = -66; x <= 54; x += 10) box(slate, rect(x - 0.15, x + 0.15, Y1 + 3.1, Y1 + 3.4), 0, 5.6, { top: false })
}

// ---------------------------------------------------------------------------
// Clock tower

{
  const T = rect(-31, -24, 27, Y1 + 0.2)
  box(ochre, T, 0, 31)
  const F = faces(T)
  for (const f of [F.n, F.e, F.w, F.s]) {
    const L = f === F.n || f === F.s ? 7 : 7.2
    fpanel(brick, f, 1.1, L - 1.1, 20.2, 30.0, 0.04)
    // Three tall round-headed openings in the upper shaft (l5).
    for (const s of [L / 2 - 1.5, L / 2, L / 2 + 1.5]) farch(win, f, s, 0.9, 22.0, 28.8, 0.08, 6)
  }
  fpanel(brick, F.n, 1.1, 5.9, 8.0, 19.4, 0.04)
  ledge(ochre, T, 31, 0.45, 0.7)
  const C = rect(-31.3, -23.7, 26.7, Y1 + 0.5)
  box(ochre, C, 31.7, 38)
  // Clock faces, flush discs on all four sides.
  const CF = faces(C)
  for (const f of [CF.n, CF.e, CF.s, CF.w]) {
    const L = f === CF.n || f === CF.s ? 7.6 : 7.8
    const n = 14, r = 2.3, zc = 34.9
    const P = (a: number, rr: number): V3 => {
      const L2 = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1]), ux = (f.b[0] - f.a[0]) / L2, uy = (f.b[1] - f.a[1]) / L2, s = L / 2 + rr * Math.cos(a), d = 0.08
      return [f.a[0] + ux * s + uy * d, f.a[1] + uy * s - ux * d, zc + rr * Math.sin(a)]
    }
    for (let k = 0; k < n; k++) clock.tri(P(0, 0), P((2 * Math.PI * k) / n, r), P((2 * Math.PI * (k + 1)) / n, r))
  }
  ledge(ochre, C, 38, 0.4, 0.7)
  const B = rect(-30.6, -24.4, 27.4, Y1 - 0.2)
  box(ochre, B, 38.7, 43)
  for (const f of Object.values(faces(B))) farch(win, f, 3.1, 2.0, 39.2, 42.4, 0.08, 6)
  ledge(ochre, B, 43, 0.5, 0.7)
  const Lt = rect(-29.4, -25.6, 28.6, Y1 - 1.4)
  box(ochre, Lt, 43.7, 46.6)
  for (const f of Object.values(faces(Lt))) farch(win, f, 1.9, 1.2, 44.1, 46.0, 0.08, 6)
  pyramid(slate, rect(-29.8, -25.2, 28.2, Y1 - 1), 46.6, 2.9)
  spike(slate, -27.5, 30.4, 0.16, 49.4, 53)
}

// ---------------------------------------------------------------------------
// Train shed

const SX0 = -79, SX1 = 66, SY0 = -22.4, SY1 = Y0 - 0.2, SPRING = 8.5, RISE = 11.5
{
  const prof = barrel(slate, SX0, SX1, SY0, SY1, SPRING, RISE, 12)
  // Underside, so the vault reads from inside its open ends too.
  const under = new Part()
  barrel(under, SX0, SX1, SY0, SY1, SPRING - 0.05, RISE, 12)
  for (let i = 0; i < under.pos.length; i += 9) {
    const a: V3 = [under.pos[i], -under.pos[i + 2], under.pos[i + 1]]
    const b: V3 = [under.pos[i + 3], -under.pos[i + 5], under.pos[i + 4]]
    const c: V3 = [under.pos[i + 6], -under.pos[i + 8], under.pos[i + 7]]
    slate.tri(a, c, b)
  }
  // Glazed ridge lantern along the crown.
  const yc = (SY0 + SY1) / 2, R = 6.8 / 2
  const half = (SY1 - SY0) / 2, Rv = (half * half + RISE * RISE) / (2 * RISE)
  const zAt = (dy: number) => SPRING + RISE - Rv + Math.sqrt(Rv * Rv - dy * dy)
  const zl = zAt(R), zt = SPRING + RISE + 1.3
  const lan = rect(SX0 + 4, SX1 - 4, yc - R, yc + R)
  const LF = faces(lan)
  for (const f of [LF.s, LF.n]) fpanel(glass, f, 0, SX1 - SX0 - 8, zl - 0.1, zt, 0)
  for (const f of [LF.e, LF.w]) fpanel(slate, f, 0, 2 * R, zl - 0.1, zt, 0)
  hip(slate, rect(SX0 + 3.6, SX1 - 3.6, yc - R - 0.4, yc + R + 0.4), zt, 1.1)
  // End screens: glazing over an iron transom; open below for the trains.
  for (const [x, outward] of [[SX1, true], [SX0, false]] as [number, boolean][]) {
    const inset = outward ? -0.3 : 0.3
    archFill(glass, x + inset, prof.map(([y, z]) => [y, Math.max(z, 7.8)] as [number, number]), 7.8, outward)
    box(slate, rect(x - 0.5, x + 0.5, SY0, SY1), 6.9, 7.8, { bottom: true })
    // Iron rim round the arch.
    for (let k = 0; k < prof.length - 1; k++) {
      const [ya, za] = prof[k], [yb, zb] = prof[k + 1]
      const o = outward ? 0.35 : -0.35
      const A: V3 = [x + o, ya, za], B: V3 = [x + o, yb, zb], A2: V3 = [x + o, ya, za - 0.9], B2: V3 = [x + o, yb, zb - 0.9]
      if (outward) slate.quad(A2, B2, B, A)
      else slate.quad(B2, A2, A, B)
    }
  }
}

// Rua Mauá side: brick arcade wall with ochre arched surrounds, and the entrance block.
{
  const w = rect(SX0, SX1, -23.2, SY0)
  box(brick, w, 0, 10.4)
  ledge(ochre, w, 10.0, 0.5, 0.6, true)
  const F = faces(w)
  const segs: [number, number][] = [[0, 53.6], [90.4, 145]] // either side of the entrance block
  for (const [s0, s1] of segs) {
    const n = Math.round((s1 - s0) / 5.6)
    for (let i = 0; i < n; i++) {
      const s = s0 + ((s1 - s0) / n) * (i + 0.5)
      farch(ochre, F.s, s, 3.6, 1.6, 6.6, 0.05, 6)
      farch(win, F.s, s, 2.8, 2.0, 6.6, 0.09, 6)
    }
  }
  const e = rect(-24.9, 11.4, -27, -23.2)
  box(ochre, e, 0, 11.6)
  ledge(ochre, e, 11.6, 0.5, 0.7)
  hip(slate, rect(-24.9, 11.4, -27, -22.4), 12.3, 2.0, 1.4)
  const EF = faces(e)
  for (let i = 0; i < 6; i++) {
    const s = 3 + i * 6.06
    farch(win, EF.s, s, 2.6, 0.6, 5.6, 0.08, 6)
    farch(win, EF.s, s, 1.6, 7.0, 10.2, 0.08, 6)
  }
}

// Corner turrets at the shed ends, with steep slate spires.
for (const t of [rect(-87.5, -79, -24, -15), rect(-87.3, -79, 10.9, 19.6), rect(66, 74.2, -24.3, -15.3), rect(66, 74.3, 10.7, 19.7)]) {
  box(ochre, t, 0, 18)
  ledge(ochre, t, 6.2, 0.3, 0.4)
  ledge(ochre, t, 18, 0.5, 0.8, true)
  const F = faces(t), w = t.x1 - t.x0, d = t.y1 - t.y0
  const out = t.x0 > 0 ? F.e : F.w
  for (const f of [out, F.n, F.s]) {
    const L = f === out ? d : w
    fpanel(brick, f, 1.0, L - 1.0, 6.9, 17.2, 0.04)
    farch(win, f, L / 2, 2.2, 7.6, 12.0, 0.09, 6)
    // Round window / clock in the top stage.
    const zc = 14.6, r = 1.25, n = 10
    for (let k = 0; k < n; k++) {
      const P = (a: number, rr: number, d: number): V3 => {
        const Lf = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1]), ux = (f.b[0] - f.a[0]) / Lf, uy = (f.b[1] - f.a[1]) / Lf
        const s = L / 2 + rr * Math.cos(a)
        return [f.a[0] + ux * s + uy * d, f.a[1] + uy * s - ux * d, zc + rr * Math.sin(a)]
      }
      const a0 = (2 * Math.PI * k) / n, a1 = (2 * Math.PI * (k + 1)) / n
      ochre.tri(P(0, 0, 0.07), P(a0, r + 0.35, 0.07), P(a1, r + 0.35, 0.07))
      win.tri(P(0, 0, 0.11), P(a0, r, 0.11), P(a1, r, 0.11))
    }
    farch(win, f, L / 2, 2.4, 0.4, 4.6, 0.08, 6)
  }
  pyramid(slate, grow(t, 0.4), 18.8, 10.4)
  spike(slate, (t.x0 + t.x1) / 2, (t.y0 + t.y1) / 2, 0.2, 29, 32.5)
}

// Low red-tiled pavilions at the two ends of the north range.
for (const r of [rect(-93.8, -70.4, 19.4, 30.9), rect(57.2, 81.4, 19.9, 31.0)]) {
  box(ochre, r, 0, 5.6)
  ledge(ochre, r, 5.6, 0.5, 0.5)
  hip(brick, grow(r, 0.4), 6.1, 3.0)
  const F = faces(r)
  for (const f of [F.n, r.x0 > 0 ? F.e : F.w]) {
    const L = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1])
    windowRow(win, f, 0.6, L - 0.6, Math.max(2, Math.round(L / 4.2)), 2.2, 0.6, 4.4, true)
  }
}

function grow(r: Rect, d: number): Rect { return rect(r.x0 - d, r.x1 + d, r.y0 - d, r.y1 + d) }

// ---------------------------------------------------------------------------

// Floodlit: the north front and the tower brightly, the other fronts dimly.
const lit = (p: V3, n: V3): number => {
  if (p[0] > -31.5 && p[0] < -23.5 && p[1] > 26) return n[2] > 0.7 ? 0.3 : 0.95
  if (n[2] > 0.7) return 0.1
  return n[1] > 0.5 && p[1] > Y1 - 1 ? 0.85 : 0.3
}
await finishModel('sao-paulo-estacao-da-luz', 'Estação da Luz', [
  { part: ochre, material: { ...finish('luz-ochre', 0xe2c991), floodlight: lit } },
  { part: brick, material: { ...finish('luz-brick', 0xc0846a), floodlight: lit } },
  { part: slate, material: finish('luz-slate', 0x6c7482) },
  { part: win, material: PALETTE.window },
  { part: glass, material: { ...PALETTE.glass, color: 0x8597a6, doubleSided: true } },
  { part: clock, material: finish('neon-luz-clock', 0xf1ead8) },
], { bearing: 15.5, osm: 'way/8105832', footprint: [162, 65], height: 53 })
