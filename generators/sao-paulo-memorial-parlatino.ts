/**
 * Edifício do Parlamento Latino-Americano (Parlatino), Memorial da América
 * Latina, São Paulo — procedural, CC0-1.0, no textures.
 * bun generators/sao-paulo-memorial-parlatino.ts
 *
 * Oscar Niemeyer, added to the Memorial for the Latin American Parliament
 * (seat 1989-2007, pt.wikipedia). A black-glass drum under a white roof
 * crown. Frame: x east, y north; bearing 0. Anchor -46.663495, -23.526787,
 * the centre of the OSM outline way/171487609, a circle 42 m across,
 * height 20.6 m.
 *
 * The drum's glass to 16.6 m and the white roof band to 18 m are read off
 * p1 and p2 against the OSM height; the crown from p2 and p3: pointed white
 * "ears" round the rim, and on the roof a low white dome with standing
 * half-discs (lit from inside at night, p3), up to the OSM 20.6 m.
 *
 * Colours: black glass (pulled to charcoal), white concrete.
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Memorial da América Latina, Oscar Niemeyer (5878280020).jpg — Arte Fora do Museu, CC BY 2.0
 *  p2 Parlatino.jpg — Nselmo, CC BY-SA 4.0
 *  p3 Parlamento Latino-Americano, Memorial 1.jpg — Dennis Fidalgo, CC BY-SA 2.0 (night)
 *  p4 Buergerplatz,NiemeyerS.P..jpg — JanManu, CC BY-SA 3.0
 * Look-only sources: none. Doubts: the number and spacing of the ears and
 * half-discs is estimated; the entrance canopy is left out.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { annulus, cylinder, finishModel } from './sao-paulo-ipiranga-west-kit'

const white = new Part(), glass = new Part(), lamp = new Part()

const R = 21, GLASS = 16.6, ROOF = 18.0

cylinder(glass, 0, 0, R, 0, GLASS, 32)
// The white roof band, a little proud of the glass, and the flat roof.
cylinder(white, 0, 0, R + 0.5, GLASS, ROOF, 32)
annulus(white, 0, 0, R - 0.01, R + 0.5, GLASS, false, 32)
annulus(white, 0, 0, 0, R + 0.5, ROOF, true, 32)

// Pointed ears round the rim, each a thin triangular fin standing on the band.
{
  const n = 12
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * (i + 0.5)) / n, c = Math.cos(a), s = Math.sin(a), tx = -s, ty = c
    const r = R + 0.3, w = 2.2, t = 0.25
    const P = (u: number, d: number, z: number): V3 => [c * (r + d) + tx * u, s * (r + d) + ty * u, z]
    const fin = (d: number): V3[] => [P(-w, d, ROOF), P(w, d, ROOF), P(0, d, ROOF + 2.6)]
    const o = fin(t), i2 = fin(-t)
    white.tri(o[0], o[1], o[2])
    white.tri(i2[1], i2[0], i2[2])
    white.quad(i2[0], o[0], o[2], i2[2])
    white.quad(o[1], i2[1], i2[2], o[2])
  }
}
// The low dome on the roof and the standing half-discs round it.
{
  const rows = 4, n = 16, rd = 8, h = 1.6
  for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) {
    const P = (ii: number, jj: number): V3 => {
      const a = (2 * Math.PI * ii) / n, b = (Math.PI / 2) * (jj / rows)
      return [rd * Math.cos(b) * Math.cos(a), rd * Math.cos(b) * Math.sin(a), ROOF + h * Math.sin(b)]
    }
    if (j === rows - 1) white.tri(P(i, j), P(i + 1, j), P(i, j + 1))
    else { white.quad(P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)) }
  }
  const discs = 6
  for (let k = 0; k < discs; k++) {
    const a = (2 * Math.PI * k) / discs, c = Math.cos(a), s = Math.sin(a)
    const cx = c * 13, cy = s * 13, rr = 2.6, m = 8, t = 0.2
    // A half-disc standing on the roof, its face turned to the centre.
    const tx = -s, ty = c
    const pts = (d: number) => Array.from({ length: m + 1 }, (_, q) => {
      const b = Math.PI * q / m
      return [cx + tx * rr * Math.cos(b) + c * d, cy + ty * rr * Math.cos(b) + s * d, ROOF + rr * Math.sin(b)] as V3
    })
    const o = pts(t), i2 = pts(-t), base: V3 = [cx + c * t, cy + s * t, ROOF], baseI: V3 = [cx - c * t, cy - s * t, ROOF]
    for (let q = 0; q < m; q++) {
      lamp.tri(base, o[q], o[q + 1])
      lamp.tri(baseI, i2[q + 1], i2[q])
      white.quad(o[q], i2[q], i2[q + 1], o[q + 1])
    }
  }
}

const lit = (p: V3, n: V3) => (p[2] > GLASS ? 0.7 : 0)
await finishModel('sao-paulo-memorial-parlatino', 'Parlamento Latino-Americano', [
  { part: glass, material: { ...PALETTE.window, color: 0x4a4f57 } },
  { part: white, material: { ...finish('niemeyer-white', 0xf4f1ea), floodlight: lit } },
  { part: lamp, material: { ...finish('niemeyer-white-discs', 0xf1ede4), floodlight: () => 1 } },
], { osm: 'way/171487609', footprint: [43, 43], height: 20.6 })
