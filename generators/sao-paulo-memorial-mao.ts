/**
 * Mão (the Hand), Memorial da América Latina, São Paulo — procedural,
 * CC0-1.0, no textures. bun generators/sao-paulo-memorial-mao.ts
 *
 * Oscar Niemeyer's concrete sculpture in the Praça Cívica: an open hand,
 * upright, 7 m tall, with a map of Latin America in low relief on the palm,
 * painted red as blood running down the wrist (pt.wikipedia, "Memorial da
 * América Latina"). Frame: x across the hand, z up, the palm facing -y;
 * placed at bearing 90, so the palm faces west, to the plaza's entrance
 * (p1: palm and map seen from the west). Anchor -46.665329, -23.527313,
 * the OSM artwork node/3273658965.
 *
 * The outline (four fingers spread, the thumb out to the side) is traced
 * from p1 and p2 at 7 m; the slab is about 1.1 m thick (p2, p3). The map is
 * a simplified outline of Latin America, from Mexico to Patagonia, with the
 * drip down the wrist.
 *
 * Colours: grey concrete, the map in red. Night: floodlit (p4).
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Buergerplatz,NiemeyerS.P..jpg — JanManu, CC BY-SA 3.0
 *  p2 Memorial da América Latina 02.JPG — Dornicke, public domain
 *  p3 Memorial da América Latina, vista geral.jpg — Dornicke, public domain
 *  p4 Area externa do Memorial da America Latina à noite.jpg — Nselmo, CC BY-SA 4.0
 * Look-only sources: none. Doubts: finger angles and the slab's thickness
 * are estimated; the real hand is more rounded and slightly cupped.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { ccw, earcut, finishModel, type XY } from './sao-paulo-ipiranga-west-kit'

const concrete = new Part(), red = new Part()

/** The hand's outline in (x, z), counter-clockwise as seen from the palm side (-y). */
const HAND: XY[] = [
  [-0.85, 0], [0.85, 0], [0.95, 2.2], [1.4, 3.0],
  [2.5, 4.3], [2.6, 4.75], [2.15, 4.8], [1.35, 3.95], [1.35, 4.8], // thumb
  [1.75, 6.55], [1.3, 6.7], [0.75, 4.85], // index
  [0.65, 4.85], [0.6, 7.0], [0.1, 7.0], [0.05, 4.85], // middle
  [-0.05, 4.85], [-0.55, 6.85], [-1.05, 6.75], [-0.65, 4.85], // ring
  [-0.75, 4.8], [-1.75, 6.1], [-2.15, 5.85], [-1.4, 4.6], // little
  [-1.3, 3.2], [-0.95, 2.2],
]
const MAP: XY[] = [
  [-1.1, 4.55], [-0.2, 4.5], [-0.15, 4.25], [-0.45, 4.0], [-0.1, 3.75], [0.6, 3.75], [1.1, 3.35], [0.95, 2.75], [0.5, 2.35],
  [0.3, 1.7], [0.05, 1.1], [0.0, 0.4], [-0.12, 1.1], [-0.3, 1.9], [-0.45, 2.7], [-0.6, 3.35], [-0.5, 3.65], [-0.75, 3.95], [-1.2, 4.25],
]

/** A flat face of an (x, z) outline at y, facing -y (front) or +y. */
function face(p: Part, ring0: XY[], y: number, front: boolean) {
  const ring = ccw(ring0)
  for (const [a, b, c] of earcut(ring)) {
    const A: V3 = [ring[a][0], y, ring[a][1]], B: V3 = [ring[b][0], y, ring[b][1]], C: V3 = [ring[c][0], y, ring[c][1]]
    if (front) p.tri(A, B, C)
    else p.tri(A, C, B)
  }
}

const T = 0.55
face(concrete, HAND, -T, true)
face(concrete, HAND, T, false)
for (let i = 0; i < HAND.length; i++) {
  const [x0, z0] = HAND[i], [x1, z1] = HAND[(i + 1) % HAND.length]
  concrete.quad([x0, -T, z0], [x0, T, z0], [x1, T, z1], [x1, -T, z1])
}
face(red, MAP, -T - 0.05, true)

const lit = (p: V3, n: V3) => (n[1] < -0.5 ? 0.9 : 0.4)
await finishModel('sao-paulo-memorial-mao', 'Mão', [
  { part: concrete, material: { ...finish('mao-concrete', 0xdcd8cf), floodlight: lit } },
  { part: red, material: { ...finish('mao-red', 0xb4473c), floodlight: lit } },
], { bearing: 90, osm: 'node/3273658965', footprint: [4.8, 1.1], height: 7 })
