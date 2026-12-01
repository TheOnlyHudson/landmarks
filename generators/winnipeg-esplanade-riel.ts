/**
 * Esplanade Riel (Étienne Gaboury with Wardrop Engineering, 2003) —
 * procedural geometry, CC0-1.0, no textures.
 * bun generators/winnipeg-esplanade-riel.ts
 *
 * One model for the whole structure inside its OSM man_made=bridge outline
 * (way/306150488): the cable-stayed pedestrian bridge over the Red River
 * from The Forks / downtown (west) to St. Boniface (east): the white needle
 * pylon at the north edge of the deck, the fan of stays to both sides, the
 * concrete box deck with its rails and the curved light standards, the
 * river piers, and the round platform on the upstream (south) side under
 * the white tent roof of the restaurant. The deck carries no road: it is a
 * walkway, the model's own surface.
 *
 * Frame: x across the bridge (+x upstream, south-south-east), y along it
 * (+y east-north-east, toward St. Boniface), z up, metres; z = 0 is the
 * river. Origin at (49.8906, -97.1275), mid-river; bearing 69.95 (the
 * outline's long edges and the footway way/33066632).
 *
 * Two levels of detail from one description:
 *  - low (<= 5,000 triangles): pylon, the stays as bold flat members, deck,
 *    piers, platform and tent, rails as solid bands, lamps as beads;
 *  - detail (<= 40,000): every stay as a round member with its anchor,
 *    the pylon's split blade and its slots, open railings with posts, the
 *    light standards' curved arms, the tent's ribs and the restaurant's
 *    glazing.
 *
 * Sources:
 * *  - OSM (ODbL): the outline way/306150488 (and, under the model and in
 *    replaces, the restaurant way/59986837 and its parts 1387356734-741, the
 *    small platform and landing structures 449101280-282, 1386360700-702,
 *    1386363447): the deck x -3.8..3.2 from
 *    y -70.4 to 127 (7 m wide), lamp-standard bays every 10 m on both
 *    edges, the round platform of radius 16.5 m centred (3.5, 19.5) on the
 *    upstream side, the pylon's round foot at (-5.2, 18.4) on the north
 *    edge, and the widening east landing to y 178; the footway
 *    way/33066632.
 *  - Published (Wikipedia "Esplanade Riel"): 197 m long; the pylon 57 m;
 *    a cable-stayed pedestrian bridge whose centre holds a restaurant;
 *    opened 2004.
 *  - Ground: Mapterhorn z15: the river from y -15 to 110, the downtown bank
 *    at 6-9 m on the west, the St. Boniface bank at 9 m on the east.
 *  - Deck heights built to (estimated from the photos and the banks): 8.0 m
 *    at the west end, 11.5 m at the pylon, 9.5 m at the east landing.
 *  - Photos (Wikimedia Commons, EVIDENCE): Thomas Quine (CC BY 2.0; from
 *    the river: pylon, both fans, platform, piers), Mhsheikholeslami
 *    (CC BY-SA 4.0), Robert Linsdell (CC BY 2.0; from above, the pylon at
 *    the deck's edge, the platform), Samsmachado (CC BY 3.0; along the
 *    deck), Ccyyrree (CC0), Ken Lund (CC BY-SA 2.0; the light standards),
 *    JacobTwo (public domain; at night), Lorie Shaull (CC BY 2.0).
 *  - Estimated: stays (ten each way) and their anchor spacing; the
 *    pylon's split top; pier positions (y -38, 52, 92); the tent's height
 *    (8 m over the platform).
 *
 * Night: the pylon floodlit, the light standards (`lamp`), the restaurant's
 * glazing (`window`).
 *
 * Joints: the light standards stand on the deck's edge just inside the
 * rails (they stood 0.4 m off it, in the air), and the low model's heads
 * hang from a short arm off the pole's top; the platform's straight edge
 * is tucked 0.3 m under the deck so its side face isn't stacked on the
 * rail's.
 *
 * Doubts: the stays' real count and anchorages, and the river piers'
 * positions, are read from photos; the deck's heights are estimates (OSM
 * has no ele).
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { finish, PALETTE } from './palette'
import { bead, band, tube, rod, stations, footedLoft, chamferedRect, groundAt, type GroundGrid } from './bridge-kit'
import { member } from './brisbane-story-bridge'

export const ID = 'winnipeg-esplanade-riel'
const ANCHOR: [number, number] = [49.8906, -97.1275]
const BEARING = 69.95

// Mapterhorn z15, metres over the river, every 20 m along y from -200, x from -40 to 40.
const GROUND: GroundGrid = { y0: -200, x0: -40, step: 20, z: [
  [7.7, 8.2, 8.5, 10.6, 10.4],
  [7.5, 8.2, 8.8, 11.5, 10.5],
  [7.9, 7.8, 9.2, 10.8, 11.9],
  [9.9, 7.4, 8.6, 9.0, 9.3],
  [7.4, 8.3, 8.8, 9.2, 9.1],
  [9.1, 9.2, 9.2, 8.9, 8.4],
  [8.0, 8.9, 9.3, 7.9, 7.7],
  [5.3, 5.7, 6.1, 6.3, 6.8],
  [3.8, 4.4, 4.7, 5.4, 6.4],
  [0.1, 0.8, 1.5, 2.0, 2.5],
  [0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.1, 0.0, 0.1, 0.1],
  [2.3, 1.7, 1.3, 0.5, 0.2],
  [4.4, 3.9, 3.6, 3.6, 2.3],
  [6.0, 7.3, 7.5, 6.5, 5.5],
  [9.4, 9.7, 9.3, 9.1, 8.1],
  [9.1, 9.4, 9.2, 9.0, 8.8],
] }
const ground = (x: number, y: number) => groundAt(GROUND, x, y)
/** Feet go 0.6 m into the ground, since this 20 m grid is coarser than the map's terrain. */
const foot = (x: number, y: number) => Math.min(ground(x, y) - 0.6, deck(y) - 1.2)

const Y0 = -70.4, Y1 = 127, YE = 162, YP = 18.4, XP = -5.2
const X0 = -3.8, X1 = 3.2
/** The walking surface over the river. */
function deck(y: number): number {
  if (y <= YP) return 8.0 + (11.5 - 8.0) * Math.sin(((y - Y0) / (YP - Y0)) * Math.PI / 2)
  if (y <= Y1) return 11.5 - (11.5 - 9.5) * (1 - Math.cos(((y - YP) / (Y1 - YP)) * Math.PI)) / 2
  return 9.5
}
const DD = 1.6 // deck depth
const TOP = 60 // pylon top over the river

const lit = (p: V3, n: V3) => (p[2] > 12 ? (n[2] > 0.7 ? 0.3 : 1) : 0)
const WHITE: MaterialSpec = { ...finish('er-white', 0xf2f2ee), floodlight: lit }
const CONC: MaterialSpec = finish('er-concrete', 0xc4c1ba)
const PAVE: MaterialSpec = finish('er-deck', 0xb3afa6)
const LAMP: MaterialSpec = finish('lamp-er', 0x8a8f94)
const GLAZ: MaterialSpec = PALETTE.window
const TENT: MaterialSpec = { ...finish('er-tent', 0xfbfaf6), floodlight: () => 0.8 }

type K = { white: Part; conc: Part; pave: Part; lamp: Part; win: Part; tent: Part; D: boolean }

function build(D: boolean): Array<{ part: Part; material: MaterialSpec }> {
  const k: K = { white: new Part(), conc: new Part(), pave: new Part(), lamp: new Part(), win: new Part(), tent: new Part(), D }
  const ys = stations(Y0, YE, D ? 3 : 5)

  // ---- the deck: a walking surface, a concrete box under it, rails ----
  band(k.pave, X0, X1, ys, (y) => deck(y), (y) => deck(y) - 0.25, { top: true, ends: true })
  band(k.conc, X0, X1, ys.filter((y) => y <= Y1 + 0.01), (y) => deck(y) - 0.25, (y) => deck(y) - DD, { out: true, in: true, bottom: true, ends: true })
  for (const [xa, xb] of [[X0 - 0.25, X0], [X1, X1 + 0.25]] as [number, number][]) {
    if (D) {
      band(k.white, xa, xb, ys, (y) => deck(y) + 1.15, (y) => deck(y) + 1.0, { out: true, in: true, top: true, bottom: true })
      for (const y of stations(Y0, YE, 2.0)) rod(k.white, [(xa + xb) / 2, y, deck(y)], [(xa + xb) / 2, y, deck(y) + 1.05], 0.05, 3)
    } else band(k.white, xa, xb, ys, (y) => deck(y) + 1.15, (y) => deck(y), { out: true, in: true, top: true })
  }
  // the east landing widens to the bank
  {
    const plan = chamferedRect(X0 - 1, X1 + 2, Y1, YE, 0)
    footedLoft(k.conc, foot, [{ plan, z: 'ground' }, { plan, z: 9.5 - 0.25 }], 3)
  }

  // ---- piers in the river and on the banks ----
  for (const y of [-38, 52, 92]) {
    const g = 0
    const z = deck(y) - DD
    const plan = chamferedRect(-2.6, 2.0, y - 1.4, y + 1.4, 0.8)
    footedLoft(k.conc, ground, [{ plan: chamferedRect(-1.6, 1.0, y - 1.2, y + 1.2, 0.5), z: 'ground' }, { plan: chamferedRect(-1.6, 1.0, y - 1.2, y + 1.2, 0.5), z: Math.max(g, z - 2.5) }, { plan, z }], 3)
  }
  // the west abutment on the downtown bank, from the end to the river's edge
  {
    for (let y = Y0; y < -45; y += 2.5) {
      const plan = chamferedRect(X0 - 0.5, X1 + 0.5, y, y + 2.5, 0)
      footedLoft(k.conc, foot, [{ plan, z: 'ground' }, { plan, z: deck(y) - 0.3 }], 1.5)
    }
  }

  // ---- the platform and the restaurant under its tent ----
  {
    const cx = 3.5, cy = 19.5, R = 16.5, n = D ? 32 : 24
    const zd = deck(cy)
    // half-disc on the upstream side, from the deck's edge
    const arc: [number, number][] = []
    for (let i = 0; i <= n; i++) {
      const a = -Math.PI / 2 + (i / n) * Math.PI
      arc.push([cx + R * Math.cos(a) * 1.0, cy + R * Math.sin(a)])
    }
    // its straight edge tucked 0.3 m under the deck, so its side face isn't stacked on the rail's
    const plan = [[X1 - 0.3, cy - R], ...arc.map(([x, y]) => [Math.max(X1, x), y]), [X1 - 0.3, cy + R]] as [number, number][]
    footedLoft(k.pave, () => zd - 0.25, [{ plan, z: zd - 0.25 }, { plan, z: zd }], 4)
    footedLoft(k.conc, () => zd - DD - 1.2, [{ plan, z: zd - DD - 1.2 }, { plan, z: zd - 0.25 }], 4, false)
    // its soffit
    for (let i = 1; i < plan.length - 1; i++) k.conc.tri([X1 - 0.3, cy, zd - DD - 1.2], [plan[i + 1][0], plan[i + 1][1], zd - DD - 1.2], [plan[i][0], plan[i][1], zd - DD - 1.2])
    // the platform's pier: a round column into the river
    footedLoft(k.conc, ground, [{ plan: chamferedRect(cx - 2.5, cx + 2.5, cy - 2.5, cy + 2.5, 1.2), z: 'ground' }, { plan: chamferedRect(cx - 2.5, cx + 2.5, cy - 2.5, cy + 2.5, 1.2), z: zd - DD - 1.2 }], 3)
    // the restaurant: a glazed drum under the tent
    const rr = 9.0, m = D ? 24 : 20
    const ring = (r: number, z: number): V3[] => Array.from({ length: m }, (_, i) => [cx + 1.5 + r * Math.cos((i / m) * 2 * Math.PI), cy + r * Math.sin((i / m) * 2 * Math.PI), z] as V3)
    k.win.loft([ring(rr, zd), ring(rr, zd + 3.6)])
    // the white tent: a cone with a scalloped hem, peaked at the pylon side
    const apex: V3 = [cx - 2.0, cy, zd + 9.5]
    const hem = Array.from({ length: m }, (_, i) => {
      const a = (i / m) * 2 * Math.PI, r = R * 0.85 * (i % 2 ? 0.92 : 1)
      return [cx + 1.5 + r * Math.cos(a), cy + r * Math.sin(a), zd + 3.6 + (i % 2 ? 0.6 : 0)] as V3
    })
    for (let i = 0; i < m; i++) {
      const a = hem[i], b = hem[(i + 1) % m]
      k.tent.tri(a, b, apex)
      k.tent.tri(a, apex, b) // seen from below too
    }
    if (D) for (const h of hem) rod(k.white, h, apex, 0.08, 3)
  }

  // ---- the pylon: a white tapering needle at the deck's north edge ----
  {
    const zb = 0
    const sec = (z: number) => {
      const t = (z - zb) / (TOP - zb), w = 2.8 - 2.2 * t, d = 6.0 - 5.2 * Math.pow(t, 0.8)
      return chamferedRect(XP - w / 2, XP + w / 2, YP - d / 2, YP + d / 2, Math.min(w, d) * 0.35)
    }
    const zs = D ? [zb, 6, 14, 24, 34, 44, 52, TOP - 1.5] : [zb, 14, 34, TOP - 1.5]
    if (D) {
      // split blade near the top: two leaves with a slot between, from 44 m
      footedLoft(k.white, ground, zs.slice(0, 6).map((z) => ({ plan: sec(z), z: z === zb ? 'ground' : z })), 6, false)
      for (const s of [-1, 1]) {
        const leaf = (z: number) => {
          const r = sec(z), xs = r.map((p) => p[0]), ys2 = r.map((p) => p[1])
          const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys2), y1 = Math.max(...ys2), ym = (y0 + y1) / 2
          return chamferedRect(x0, x1, s < 0 ? y0 : ym + 0.15, s < 0 ? ym - 0.15 : y1, 0.1)
        }
        footedLoft(k.white, ground, [44, 52, TOP - 1.5, TOP].map((z) => ({ plan: leaf(z), z })), 6)
      }
    } else {
      footedLoft(k.white, ground, [...zs.map((z) => ({ plan: sec(z), z: z === zb ? 'ground' as const : z })), { plan: chamferedRect(XP - 0.15, XP + 0.15, YP - 0.2, YP + 0.2, 0), z: TOP }], 6)
    }
  }

  // ---- the stays: a fan each way from the upper pylon to the deck's north edge ----
  {
    const anchors = [-60, -52, -44, -36, -28, -20, -12, -4, 4, 10, 27, 33, 41, 49, 57, 65, 73, 81, 89, 97]
    for (const y of anchors) {
      const far = Math.abs(y - YP) / 76
      const zt = 36 + 22 * Math.min(1, far)
      const a: V3 = [XP + 0.2, YP + Math.sign(y - YP) * 0.6, zt]
      const b: V3 = [X0 - 0.2, y, deck(y) + 0.3]
      if (D) {
        rod(k.white, a, b, 0.09, 6)
        member(k.conc, [b[0], b[1], b[2] - 0.2], [b[0], b[1], b[2] + 0.3], 0.5, 0.5, [1, 0, 0])
      } else member(k.white, a, b, 0.45, 0.45, [1, 0, 0], false, true)
    }
  }

  // ---- the curved light standards along both edges, every 10 m ----
  for (const s of [-1, 1]) for (let y = Y0 + 1.5; y < Y1; y += 10.2) {
    if (s > 0 && y > 2 && y < 37) continue
    // standing on the deck's edge just inside the rail, so the foot meets the walking surface
    const x = s < 0 ? X0 + 0.15 : X1 - 0.15, z = deck(y)
    if (D) {
      tube(k.white, [[x, y, z], [x, y, z + 5.0], [x - s * 0.6, y, z + 6.0], [x - s * 1.4, y, z + 6.3]], 0.08, 4)
      bead(k.lamp, [x - s * 1.4, y, z + 6.1], 0.35)
    } else {
      rod(k.white, [x, y, z], [x, y, z + 6.0], 0.12, 3)
      // the head hangs from a short arm off the pole's top
      rod(k.white, [x, y, z + 5.95], [x - s * 0.8, y, z + 6.1], 0.08, 3)
      bead(k.lamp, [x - s * 0.8, y, z + 6.1], 0.45, true)
    }
  }

  return [
    { part: k.white, material: WHITE },
    { part: k.conc, material: CONC },
    { part: k.pave, material: PAVE },
    { part: k.lamp, material: LAMP },
    { part: k.win, material: GLAZ },
    { part: k.tent, material: TENT },
  ]
}

async function write(file: string, parts: { part: Part; material: MaterialSpec }[], maxTri: number, maxBytes: number) {
  const used = parts.filter((x) => x.part.triangles > 0)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb('Esplanade Riel', used, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(false), 5000, 250_000)
  await write(`${ID}.detail.glb`, build(true), 40_000, 1536 * 1024)
}
