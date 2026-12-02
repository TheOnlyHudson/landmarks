/**
 * Salão de Atos Tiradentes, Memorial da América Latina, São Paulo —
 * procedural, CC0-1.0, no textures. bun generators/sao-paulo-memorial-salao-de-atos.ts
 * Writes models/sao-paulo-memorial-salao-de-atos.glb (low) and .detail.glb
 * (detail: the glazing's mullion grid, finer curves).
 *
 * Oscar Niemeyer, 1989. The focus of the Praça Cívica: one concrete vault
 * resting on a long beam carried by two tall pylons (pt.wikipedia,
 * "Memorial da América Latina"). Frame: y along the beam (model north is
 * placed at bearing 6), x across it; the beam and pylons stand on the west
 * (plaza) side, the vault behind them to the east. Anchor -46.664710,
 * -23.527565, the middle of the OSM outline way/320729071.
 *
 * From the OSM outline, in this frame:
 * - the pylons, about 5.9 x 2.5 m, at y +29.8 (north) and -29.7 (south),
 *   on the line x = -14.6; the beam runs between them (59.5 m);
 * - the vault's feet at x = -15 (west, under the beam) and x = 16 (east);
 *   its glazed ends slant: the north end from y 10.7 (west) to 18.4 (east),
 *   the south end from y -11 to -17. The vault runs parallel to the beam
 *   (p1: seen broadside, both glazed ends showing).
 * Heights from p6/p7 (scaled by the 30 m pylons at their distance) and p1
 * (by the 7 m Mão): pylons 30 m, vault crown 17 m, beam 4.5-9.8 m, dark
 * glazing under the beam and vault. OSM's 9.6 m is an average over the
 * vault.
 *
 * Forms from the close-ups (p7 crops, p8, p12):
 * - the pylons are rounded shafts, not flat blades: a stadium in plan, the
 *   top cut by a plane falling towards the plaza, so its elliptical face
 *   shows from below (p7);
 * - the beam runs into each pylon in two concave sweeps, its top curving
 *   up and its soffit curving down (p7 crop);
 * - the vault's shell shows as a thick white rim round each glazed end;
 *   the black glass is a curtain wall on a square grid of about 1.6 m (p8),
 *   drawn as mullions in the detail model; the glazed ground floor has
 *   mullions every 2 m, one plane under the whole beam (p7).
 * The low white wedge seen south of the south pylon (p1, p7, p10) stands
 * outside the outline and is left to the map.
 *
 * Colours: white concrete; black glass at the ground floor and in the
 * vault's ends. Night: the glazing is lit, the concrete floodlit (p4).
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Buergerplatz,NiemeyerS.P..jpg — JanManu, CC BY-SA 3.0
 *  p2 Memorial da América Latina, vista geral.jpg — Dornicke, public domain
 *  p3 Memorial da América Latina em São Paulo Brasil.jpg — Ana Paula Hirama, CC BY-SA 2.0 (aerial)
 *  p4 Area externa do Memorial da America Latina à noite.jpg — Nselmo, CC BY-SA 4.0
 *  p5 Oscar Niemeyer, Passarela e Salão de Atos (Memorial da America Latina) (5336655689).jpg — paulisson miura, CC BY 2.0
 *  p6 Webysther 20150321164336 - Mão e o Salão de Atos.jpg — Webysther Nunes, CC BY-SA 4.0
 *  p7 SalãodeatosTiradentes.jpg — Gabrielt4e, CC BY-SA 3.0
 *  p8 Memorial- Salão dos Atos.jpg — Mariangela Ratto, CC BY-SA 4.0
 *  p10 Memorial da América Latina 2.jpg — Francisco Baraglia, CC BY-SA 4.0
 *  p12 Memorial da América Latina.jpg — Daniel Pêssego, CC BY-SA 4.0
 * Look-only sources: none. Doubts: all heights are estimated from photos;
 * the pylon tops' slant and the vault's exact curve are read from p1, p3
 * and p7.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bbox, box, finishModel, prism, rect, sheet, type XY } from './sao-paulo-ipiranga-west-kit'

const ID = 'sao-paulo-memorial-salao-de-atos'
const BX = -14.6 // beam and pylon line
const CROWN = 17, B0 = 4.5, B1 = 9.8

function build(D: boolean) {
  const white = new Part(), glass = new Part(), frame = new Part()

  // --- The vault: a parabola across x from -15 to 16, its ends slanting as the outline does.
  const span = 31, xc = 0.5
  const NP = D ? 24 : 14
  const zOf = (x: number) => CROWN * (1 - (2 * (x - xc) / span) ** 2)
  const yS = (x: number) => -11 + ((x + 15) / 31) * -6
  const yN = (x: number) => 10.7 + ((x + 15) / 31) * 7.7
  const xs = Array.from({ length: NP + 1 }, (_, k) => xc - span / 2 + (span * k) / NP)
  {
    const rows: V3[][] = []
    const n = D ? 10 : 5
    for (let i = 0; i <= n; i++) {
      const t = i / n
      rows.push(xs.map((x) => [x, yS(x) + (yN(x) - yS(x)) * t, zOf(x)] as V3))
    }
    sheet(white, rows, [xc, 0, 60])
    // The shell's thick rim round each end (0.8 m), and the black glass set 0.6 m in.
    const T = 0.8
    const inner = (x: number) => {
      // The point T inside the parabola, along its inward normal.
      const dz = -8 * CROWN * (x - xc) / (span * span)
      const l = Math.hypot(1, dz)
      return [x + (dz / l) * T, zOf(x) - (1 / l) * T] as [number, number]
    }
    for (const [yE, out] of [[yS, -1], [yN, 1]] as [(x: number) => number, number][]) {
      // The end's outward normal in plan, so each face winds to face out.
      const ex = 31, ey = yE(16) - yE(-15), el = Math.hypot(ex, ey)
      const NN: V3 = [(-ey / el) * out, (ex / el) * out, 0]
      const nq = (part: Part, a: V3, b: V3, c: V3, d2: V3) => {
        part.tri(a, b, c, undefined, undefined, undefined, [NN, NN, NN])
        part.tri(a, c, d2, undefined, undefined, undefined, [NN, NN, NN])
      }
      for (let k = 0; k < NP; k++) {
        const a = xs[k], b = xs[k + 1], ia = inner(a), ib = inner(b)
        const A: V3 = [a, yE(a), zOf(a)], B: V3 = [b, yE(b), zOf(b)]
        const IA: V3 = [ia[0], yE(ia[0]), Math.max(0, ia[1])], IB: V3 = [ib[0], yE(ib[0]), Math.max(0, ib[1])]
        nq(white, A, B, IB, IA)
      }
      // The glass: a fan under the inner profile, set in from the rim.
      const set = -out * 0.6
      const ip = xs.map((x) => inner(x)).filter(([, z]) => z > 0)
      const ring: XY[] = ip.map(([x, z]) => [x, z])
      const P = (x: number, z: number): V3 => [x, yE(x) + set, z]
      const x0 = ring[0][0], x1 = ring[ring.length - 1][0]
      for (let k = 0; k < ring.length - 1; k++) {
        const [a, za] = ring[k], [b, zb] = ring[k + 1]
        nq(glass, P(a, 0), P(b, 0), P(b, zb), P(a, za))
      }
      if (D) {
        // Mullion grid, about 1.6 m square (p8), clipped to the arch.
        const hw = (z: number) => (span / 2) * Math.sqrt(Math.max(0, 1 - z / CROWN)) - 1.0
        const d = set + out * 0.08
        const bar = (a: V3, b: V3, w: number) => {
          const dx = b[0] - a[0], dz = b[2] - a[2], L = Math.hypot(dx, dz) || 1
          const nx = (-dz / L) * w / 2, nz = (dx / L) * w / 2
          const Q = (p: V3, s: number): V3 => [p[0] + nx * s, yE(p[0] + nx * s) + d, p[2] + nz * s]
          nq(frame, Q(a, -1), Q(b, -1), Q(b, 1), Q(a, 1))
        }
        for (let z = 1.6; z < CROWN - 1.2; z += 1.6) { const w = hw(z); bar([xc - w, 0, z], [xc + w, 0, z], 0.14) }
        for (let x = x0 + 1.6; x < x1 - 0.8; x += 1.6) {
          const top = CROWN * (1 - (2 * (x - xc) / (span - 2)) ** 2) - 0.2
          if (top > 0.5) bar([x, 0, 0], [x, 0, top], 0.14)
        }
      }
    }
  }

  // --- Dark glazed ground floor under the beam, inside the vault's ends, with mullions.
  const gp: XY[] = [[-14.6, -10.3], [13.5, -15.7], [13.5, 16.9], [-14.6, 10.0]]
  prism(glass, gp.map(([x, y]) => [Math.max(x, BX + 0.6), y] as XY), 0, B0)
  // One glazed plane under the whole beam, set back from its face (p7).
  box(glass, rect(BX - 0.4, BX + 0.6, -27.5, 27.5), 0, B0, { top: false })
  if (D) for (let y = -27; y <= 27; y += 2) box(frame, rect(BX - 0.52, BX - 0.4, y - 0.06, y + 0.06), 0, B0)

  // --- The beam between the pylons, its ends sweeping into them top and bottom (p7).
  bbox(white, rect(BX - 1.3, BX + 1.3, -27.2, 27.3), B0, B1, 0.3, true)
  {
    const R0 = 2.6, R1 = 3.2, n = D ? 10 : 5
    for (const [yp, s] of [[-29.7, 1], [29.8, -1]] as [number, number][]) {
      const yEdge = yp + s * 1.25 // the pylon face
      // The end block's side outline in (y, z): the soffit sweep down to the
      // pylon face, up the face, and the top sweep back to the beam's top.
      const bot = Array.from({ length: n + 1 }, (_, k) => {
        const a = (Math.PI / 2) * (k / n)
        return [yEdge + s * R0 * (1 - Math.sin(a)), B0 - R0 * (1 - Math.cos(a))] as XY
      })
      const topS = Array.from({ length: n + 1 }, (_, k) => {
        const a = (Math.PI / 2) * (k / n)
        return [yEdge + s * R1 * (1 - Math.sin(a)), B1 + R1 * (1 - Math.cos(a))] as XY
      })
      const outline: XY[] = [...bot, ...[...topS].reverse()]
      const area = outline.reduce((acc, q, k) => { const r = outline[(k + 1) % outline.length]; return acc + q[0] * r[1] - r[0] * q[1] }, 0)
      const xa = BX - 1.3, xb = BX + 1.3
      for (let k = 0; k < outline.length; k++) {
        const q = outline[k], r = outline[(k + 1) % outline.length]
        const dy = r[0] - q[0], dz = r[1] - q[1], l = Math.hypot(dy, dz) || 1
        const nn: V3 = area > 0 ? [0, dz / l, -dy / l] : [0, -dz / l, dy / l]
        const A: V3 = [xa, q[0], q[1]], B: V3 = [xb, q[0], q[1]], C: V3 = [xb, r[0], r[1]], E: V3 = [xa, r[0], r[1]]
        white.tri(A, B, C, undefined, undefined, undefined, [nn, nn, nn])
        white.tri(A, C, E, undefined, undefined, undefined, [nn, nn, nn])
      }
      for (const [x, fx] of [[xa, -1], [xb, 1]] as [number, number][]) {
        const nn: V3 = [fx, 0, 0], c: V3 = [x, yEdge + s * 0.9, (B0 + B1) / 2]
        for (let k = 0; k < outline.length; k++) {
          const q = outline[k], r = outline[(k + 1) % outline.length]
          white.tri(c, [x, q[0], q[1]], [x, r[0], r[1]], undefined, undefined, undefined, [nn, nn, nn])
        }
      }
    }
  }

  // --- The pylons: rounded shafts, the top cut by a plane falling towards the plaza (p7).
  for (const y of [-29.7, 29.8]) {
    const n = D ? 28 : 16, hx = 2.95, hy = 1.25, r = hy
    const ring: XY[] = []
    for (let i = 0; i < n; i++) {
      // A stadium: two semicircles joined by straights, along x.
      const t = i / n
      let x: number, yy: number
      if (t < 0.5) { const a = -Math.PI / 2 + Math.PI * (t / 0.5); x = BX + hx - r + r * Math.cos(a); yy = y + r * Math.sin(a) }
      else { const a = Math.PI / 2 + Math.PI * ((t - 0.5) / 0.5); x = BX - hx + r + r * Math.cos(a); yy = y + r * Math.sin(a) }
      ring.push([x, yy])
    }
    const top = (x: number) => 30 - ((BX + hx - x) / (2 * hx)) * 4.0 // high on the east, 4 m lower on the west
    const nrm = (x: number, yy: number): V3 => {
      // Outward normal of the stadium at a ring point.
      const cx = Math.max(BX - hx + r, Math.min(BX + hx - r, x))
      const dx = x - cx, dy = yy - y, l = Math.hypot(dx, dy) || 1
      return [dx / l, dy / l, 0]
    }
    for (let i = 0; i < n; i++) {
      const a = ring[i], b = ring[(i + 1) % n]
      const A0: V3 = [a[0], a[1], 0], B0v: V3 = [b[0], b[1], 0], A1: V3 = [a[0], a[1], top(a[0])], B1v: V3 = [b[0], b[1], top(b[0])]
      const na = nrm(a[0], a[1]), nb = nrm(b[0], b[1])
      white.tri(A0, B0v, B1v, undefined, undefined, undefined, [na, nb, nb])
      white.tri(A0, B1v, A1, undefined, undefined, undefined, [na, nb, na])
    }
    const cx = ring.reduce((s, p) => s + p[0], 0) / n
    const C: V3 = [cx, y, top(cx)]
    for (let i = 0; i < n; i++) {
      const a = ring[i], b = ring[(i + 1) % n]
      white.tri(C, [a[0], a[1], top(a[0])], [b[0], b[1], top(b[0])])
    }
  }

  const lit = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : 0.6)
  return [
    { part: white, material: { ...finish('niemeyer-white', 0xf4f1ea), floodlight: lit } },
    { part: glass, material: { ...PALETTE.window, color: 0x4a4f57 } },
    { part: frame, material: finish('glazing-frame', 0x8a9096) },
  ]
}

const extras = { bearing: 6, osm: 'way/320729071', footprint: [37, 62], height: 30 }
await finishModel(ID, 'Salão de Atos Tiradentes', build(false), extras, 5000)
await finishModel(ID, 'Salão de Atos Tiradentes', build(true), extras, 40000, true)
