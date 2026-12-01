/**
 * Salão de Atos Tiradentes, Memorial da América Latina, São Paulo —
 * procedural, CC0-1.0, no textures. bun generators/sao-paulo-memorial-salao-de-atos.ts
 *
 * Oscar Niemeyer, 1989. The focus of the Praça Cívica: one concrete vault
 * resting on a long beam carried by two tall blade pylons (pt.wikipedia,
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
 * Heights from p1, scaled by the 7 m Mão in front (pt.wikipedia) at its
 * distance: pylons 30 m, vault crown 17 m, beam 5-9.5 m, dark glazing
 * under the beam and vault. OSM's 9.6 m is an average over the vault.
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
 * Look-only sources: none. Doubts: all heights are estimated from photos;
 * the pylon tops' slant and the vault's exact curve are read from p1 and p3.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bbox, endWall, finishModel, parabola, prism, rect, sheet, type XY } from './sao-paulo-ipiranga-west-kit'

const white = new Part(), glass = new Part()

const BX = -14.6 // beam and pylon line
const CROWN = 17

// The vault: a parabola across x from -15 to 16, its ends slanting as the outline does.
{
  const prof = parabola(31, CROWN, 12).map(([u, z]) => [u + 0.5, z] as [number, number])
  const yS = (x: number) => -11 + ((x + 15) / 31) * -6
  const yN = (x: number) => 10.7 + ((x + 15) / 31) * 7.7
  const rows: V3[][] = []
  const n = 6
  for (let i = 0; i <= n; i++) {
    const t = i / n
    rows.push(prof.map(([x, z]) => [x, yS(x) + (yN(x) - yS(x)) * t, z] as V3))
  }
  sheet(white, rows, [0.5, 0, 60])
  // Glazed ends: seen from the south the profile runs west to east (left to right); from the north, east to west.
  endWall(glass, rows[0], 0)
  endWall(glass, [...rows[n]].reverse(), 0)
  // A thin white rim round each end, so the outline reads.
  for (const row of [rows[0], rows[n]]) {
    for (let j = 0; j < row.length - 1; j++) {
      const a = row[j], b = row[j + 1]
      const sgn = row === rows[0] ? -1 : 1
      const a2: V3 = [a[0], a[1] + sgn * 0.5, a[2]], b2: V3 = [b[0], b[1] + sgn * 0.5, b[2]]
      white.quad(a, b, b2, a2)
      white.quad(a, a2, b2, b)
    }
  }
}

// Dark glazed ground floor under the beam, inside the vault's ends.
prism(glass, [[-14.6, -11.0], [13.5, -16.4], [13.5, 17.6], [-14.6, 10.7]] as XY[], 0, 5.0)

// The beam between the pylons.
bbox(white, rect(BX - 1.3, BX + 1.3, -29.7, 29.8), 5.0, 9.5, 0.3, true)

// The blade pylons, their tops cut on a slant (p1, p3).
for (const y of [-29.7, 29.8]) {
  const x0 = BX - 2.9, x1 = BX + 3.0, y0 = y - 1.25, y1 = y + 1.25
  const zw = 30, ze = 27.5
  const b: V3[] = [[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]]
  const t: V3[] = [[x0, y0, zw], [x1, y0, ze], [x1, y1, ze], [x0, y1, zw]]
  white.loft([b, t])
  white.quad(t[0], t[1], t[2], t[3])
}

const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : 0.6)
await finishModel('sao-paulo-memorial-salao-de-atos', 'Salão de Atos Tiradentes', [
  { part: white, material: { ...finish('niemeyer-white', 0xf4f1ea), floodlight: lit } },
  { part: glass, material: { ...PALETTE.window, color: 0x4a4f57 } },
], { bearing: 6, osm: 'way/320729071', footprint: [37, 62], height: 30 })
