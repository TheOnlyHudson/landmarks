/**
 * Hotel Unique (São Paulo; Ruy Ohtake, opened 2002) — procedural, CC0-1.0.
 * bun generators/sao-paulo-hotel-unique.ts
 *
 * The "watermelon slice": a long slab whose side elevation is a segment of
 * a circle, its flat roof the chord and its curved underside dipping to the
 * ground in the middle, the curve's ends meeting the roof in sharp tips.
 * Green-grey patinated copper long faces pierced by rows of round
 * porthole windows; a wood-clad soffit under the curve; a tall bare
 * concrete slab standing across the south-west tip; a dark dome on the
 * roof toward the north-east end.
 *
 * Frame: x across the slab, y along it toward the north-east, z up,
 * metres; placed at bearing 58, the outline's long axis. Anchor
 * -46.666903, -23.5816864, the middle of the outline's axis.
 *
 * Sources:
 *  - OSM way/183853701 (building=hotel, height 26.25, Q18275823): 94.7 m
 *    end to end along 58 deg, 15.2 m wide. way/418350885 (height 30.8), a
 *    7 x 3 m block on the north-west side near the south-west end: the
 *    concrete slab's footing, taken as the slab's height.
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    p0 "Hotel Unique, Sao Paulo.jpg", Slyronit, CC BY-SA 4.0 (south-east
 *       side from the garden: the arc, portholes, soffit, the rocks);
 *    p1 "Hotel Unique, Ruy Ohtake (5878056631).jpg", Arte Fora do Museu,
 *       CC BY 2.0 (the concrete slab at the tip, the soffit);
 *    p2 "Hotel Unique, São Paulo - SP.jpg", Marcus, CC BY-SA 2.0 (from the
 *       street: slab at one end, the dome at the other);
 *    p3 "Hotel Unique - São Paulo.jpg", Mauro Cateb, CC BY-SA 4.0 (dusk:
 *       lit portholes, the soffit lit violet);
 *    p6 "Ruy ohtake, hotel unique, sao paulo brazil april 2006
 *       (698675849).jpg", seier+seier, CC BY 2.0 (the whole long side).
 *  - ESTIMATED from the photos, scaled to OSM's 26.25 m: the curve (a
 *    circle of radius 54 m whose lowest 27 m rest on the ground); seven
 *    rows of portholes about 2.3 m across, 3.2 m apart, columns 3.4 m;
 *    the slab 18 m wide and 2.4 m thick; the dome 12 m across, 4.5 m high,
 *    centred 30 m from the middle. Which end carries the slab follows the
 *    30.8 m OSM block (south-west); the photos agree that the slab and the
 *    dome are at opposite ends.
 *  - Left out: the dark granite "rocks" at the entrance under the curve,
 *    the roof's glass railing and pool.
 *
 * Night: the portholes glow (window), the soffit is floodlit (p3).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { face } from './bridge-kit'

const L = 94.7 / 2          // half-length
const W = 15.2 / 2          // half-width
const H = 26.25             // roof (OSM)
/**
 * The underside at y: it rests on the ground from y = -5 to +30; toward the
 * south-west tip it sweeps up on a 47.3 m circle to meet the roof; toward the
 * north-east it rises on a 21.2 m circle to 9 m, where a blunt end wall
 * closes it (p6).
 */
const Y_SW = -5, Y_NE = 30, END_NE = 9
const R_SW = ((L + Y_SW) ** 2 + H * H) / (2 * H)
const R_NE = ((L - Y_NE) ** 2 + END_NE ** 2) / (2 * END_NE)
const bottom = (y: number) => {
  if (y < Y_SW) return Math.min(H, R_SW - Math.sqrt(Math.max(0, R_SW ** 2 - (y - Y_SW) ** 2)))
  if (y > Y_NE) return R_NE - Math.sqrt(Math.max(0, R_NE ** 2 - (y - Y_NE) ** 2))
  return 0
}

const body = new Part(), soffit = new Part(), roof = new Part(), win = new Part(), concrete = new Part()

const ys: number[] = []
for (let i = 0; i <= 40; i++) ys.push(-L + (2 * L * i) / 40)

for (let i = 0; i < ys.length - 1; i++) {
  const y0 = ys[i], y1 = ys[i + 1], b0 = bottom(y0), b1 = bottom(y1)
  // Long faces.
  face(body, [W, y0, b0], [W, y1, b1], [W, y1, H], [W, y0, H], [1, 0, 0])
  face(body, [-W, y0, b0], [-W, y1, b1], [-W, y1, H], [-W, y0, H], [-1, 0, 0])
  // The curved underside (skipped where it rests on the ground).
  if (b0 > 0.01 || b1 > 0.01) {
    const dy = y1 - y0, dz = b1 - b0, l = Math.hypot(dy, dz)
    const n: V3 = [0, dz / l, -dy / l]
    face(soffit, [-W, y0, b0], [W, y0, b0], [W, y1, b1], [-W, y1, b1], n[2] < 0 ? n : [0, -n[1], -n[2]])
  }
  // Roof.
  face(roof, [-W, y0, H], [W, y0, H], [W, y1, H], [-W, y1, H], [0, 0, 1])
}
// The blunt north-east end wall.
face(body, [-W, L, bottom(L)], [W, L, bottom(L)], [W, L, H], [-W, L, H], [0, 1, 0])
// A thin copper lip round the roof edge, so the roofline reads.
for (const s of [-1, 1]) face(body, [s * W, -L, H], [s * W, L, H], [s * W, L, H + 1.1], [s * W, -L, H + 1.1], [s, 0, 0])
for (const s of [-1, 1]) face(body, [-W, s * L, H], [W, s * L, H], [W, s * L, H + 1.1], [-W, s * L, H + 1.1], [0, s, 0])

/** A small integer hash, so the scattered portholes don't line up in columns. */
function pick(a: number, b: number, c: number) {
  let h = (a * 374761393 + b * 668265263 + (c > 0 ? 1 : 2) * 2246822519) >>> 0
  h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0
  return (h ^ (h >>> 16)) >>> 0
}

// Portholes: flush octagons on both long faces, where there is wall behind them.
const PR = 1.15
for (const s of [-1, 1]) {
  for (let k = 0; k < 7; k++) {
    const z = 4.4 + 3.2 * k
    let col = 0
    for (let y = -L + 2.2 + (k % 2) * 1.7; y <= L - 2.2; y += 3.4, col++) {
      // The real portholes are scattered, roughly two in five bays: a fixed pseudo-random pick.
      if (pick(col, k, s) % 5 > 1) continue
      if (z - PR < bottom(y - PR) + 1.0 || z - PR < bottom(y + PR) + 1.0 || z + PR > H - 1.2) continue
      const c: V3 = [s * (W + 0.04), y, z]
      const ring: V3[] = []
      for (let j = 0; j < 8; j++) {
        const a = (j * Math.PI) / 4 + Math.PI / 8
        ring.push([c[0], y + PR * Math.cos(a), z + PR * Math.sin(a)])
      }
      for (let j = 1; j < 7; j++) {
        const t: [V3, V3, V3] = [ring[0], ring[j], ring[j + 1]]
        win.tri(t[0], t[1], t[2], undefined, undefined, undefined, [[s, 0, 0], [s, 0, 0], [s, 0, 0]])
      }
    }
  }
}

// The concrete slab across the south-west tip.
{
  const y0 = -L - 2.4, y1 = -L, hw = 9, top = 30.8
  face(concrete, [-hw, y0, 0], [hw, y0, 0], [hw, y0, top], [-hw, y0, top], [0, -1, 0])
  face(concrete, [-hw, y1, 0], [hw, y1, 0], [hw, y1, top], [-hw, y1, top], [0, 1, 0])
  face(concrete, [hw, y0, 0], [hw, y1, 0], [hw, y1, top], [hw, y0, top], [1, 0, 0])
  face(concrete, [-hw, y0, 0], [-hw, y1, 0], [-hw, y1, top], [-hw, y0, top], [-1, 0, 0])
  face(concrete, [-hw, y0, top], [hw, y0, top], [hw, y1, top], [-hw, y1, top], [0, 0, 1])
}

// The dome on the roof.
{
  const cy = 30, r = 6, h = 4.5, seg = 14, rings = 4
  const pt = (i: number, j: number): V3 => {
    const a = (2 * Math.PI * i) / seg, t = (Math.PI / 2) * (j / rings)
    return [r * Math.cos(t) * Math.cos(a), cy + r * Math.cos(t) * Math.sin(a), H + h * Math.sin(t)]
  }
  const nrm = (p: V3): V3 => { const v: V3 = [p[0] / (r * r), (p[1] - cy) / (r * r), (p[2] - H) / (h * h)]; const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l] }
  for (let j = 0; j < rings; j++) for (let i = 0; i < seg; i++) {
    const a = pt(i, j), b = pt(i + 1, j), c = pt(i + 1, j + 1), d = pt(i, j + 1)
    roof.tri(a, b, c, undefined, undefined, undefined, [nrm(a), nrm(b), nrm(c)])
    if (j < rings - 1) roof.tri(a, c, d, undefined, undefined, undefined, [nrm(a), nrm(c), nrm(d)])
  }
}

const COPPER = finish('copper-patina', 0x6f9993)
const WOOD = { ...finish('wood-soffit', 0xa47c5e), floodlight: () => 0.8 }
const CONCRETE = finish('concrete', 0xd4cfc6)

const glb = writeGlb('Hotel Unique', [
  { part: body, material: COPPER },
  { part: soffit, material: WOOD },
  { part: roof, material: PALETTE.roof },
  { part: win, material: PALETTE.window },
  { part: concrete, material: CONCRETE },
], { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin mid-axis on the ground', bearing: 58 })
await Bun.write(new URL('../models/sao-paulo-hotel-unique.glb', import.meta.url), glb)
console.log('sao-paulo-hotel-unique.glb', glb.length, 'bytes')
