/**
 * Conjunto Nacional (David Libeskind, 1955–1962), Avenida Paulista 2073,
 * São Paulo: a horizontal block filling the whole city block between
 * Avenida Paulista, Rua Augusta, Alameda Santos and Rua Padre João Manuel,
 * and a 25-storey residential and office slab standing on its roof.
 *
 * Frame: built turned to bearing 44, so +x runs along Avenida Paulista
 * towards the south-east (Padre João Manuel) and +y faces the avenue.
 *
 * Sources:
 *  - OSM way/258418502 (the block, 122 × 105 m) and way/1218038200 (the
 *    slab, 118 × 20 m, set back towards Alameda Santos; 25 levels).
 *  - Published: 25 storeys in the slab, the gallery block over the whole
 *    lot, the aluminium geodesic dome on the roof terrace (pt.wikipedia,
 *    "Conjunto Nacional"; Wikidata Q5161188).
 *  - Photos (Wikimedia Commons, all evidence):
 *    Facade_of_the_Conjunto_Nacional_cropped_version.jpg (Wilfredor, CC0),
 *    the slab's ribbon windows face on;
 *    Conjunto_Nacional_02.JPG and _07.JPG (Dornicke, CC BY-SA 3.0), the
 *    corner and the slab with the roof sign;
 *    At_Avenida_Paulista,_São_Paulo_2019_24.jpg (Mike Peel, CC BY-SA 4.0),
 *    the whole block from the Augusta corner;
 *    Conjunto_Nacional_em_31_de_julho_de_2025.jpg,
 *    Conjunto_Nacional_vista_da_Av_Paulista_em_julho_de_2025.jpg and
 *    Vista_Lateral_do_Conjunto_Nacional_em_2025.jpg (Boaventuravinicius,
 *    CC BY 4.0): the louvred band, the recessed shopfronts and the white
 *    roof pavilions;
 *    Conjunto_Nacional_-_Terraço.jpg (Gabigeraldelli, CC BY-SA 4.0), the
 *    terrace colonnade.
 *  - Estimated: the slab's height. OSM gives 60 m, which cannot hold 25
 *    storeys over the gallery block; 25 storeys of about 2.7 m
 *    (the photos) over the block (12 m) and the slab's open pilotis
 *    storey (4.5 m) put its roof at 84 m. The block's height (12 m: shopfronts 4.5 m, the louvred band
 *    two storeys over them), the roof pavilions, the sign frame's size.
 *  - No lidar here, and no look-only sources.
 *
 * Colours: the slab's white concrete as palette trim, its ribbon windows
 * as a light `window` (the dense small panes and white frames read pale
 * grey from the street); the beige aluminium louvres; the dark recessed shopfronts;
 * the bank sign on the roof as a plain lit box in the bank's blue (the
 * lettering is left out: it changes with the sponsor).
 *
 * Night: the slab's windows and the shopfronts glow; the roof sign is lit.
 *
 * Left out: the aluminium geodesic dome on the terrace. Its Commons photo
 *  (Conjunto_Nacional,_cúpula_1.JPG) could not be fetched while building,
 *  and no other open source places it, so it is not guessed. Also the
 *  louvres' individual slats (drawn as five bold fins), the
 * gardens on the terrace, the lettering of the roof sign, the ramps and
 * the galleries inside.
 *
 * Doubts: the slab height (above); whether the sign frame still stands as
 * drawn (2008 and 2019 photos).
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cap, inset, panel, rect, save, walls, type XY } from './chi-aon-center'

const ID = 'sao-paulo-conjunto-nacional'
const NAME = 'Conjunto Nacional'
const ANCHOR: [number, number] = [-46.6600023, -23.5592175]
const BEARING = 44

// The block (OSM), model frame.
const X0 = -91.7, X1 = 30.6, Y0 = -55.1, Y1 = 50.3
const ZG = 4.5, ZL = 12 // shopfronts, top of the louvred band = the terrace
// The slab (OSM way/1218038200, squared up).
const SX0 = -90.4, SX1 = 27.8, SY0 = -25.2, SY1 = -5.4
const ZS0 = 16.5, ZS1 = 84, STOREY = 2.7 // 25 storeys of 2.7 m over the pilotis storey

export function build() {
  const white = new Part(), win = new Part(), brise = new Part(), roof = new Part(), sign = new Part(), dark = new Part()

  // --- The gallery block: dark shopfronts set back under the louvred band.
  const outer = rect(X0, Y0, X1, Y1)
  const shop = inset(outer, 2.2)
  walls(dark, shop, 0, ZG)
  walls(white, outer, ZG, ZG + 0.6) // band's foot
  cap(white, outer, ZG, false) // the band's soffit over the arcade
  // louvred band: a recessed beige wall with five bold horizontal fins
  const band = inset(outer, 0.6)
  walls(brise, band, ZG + 0.6, ZL - 0.5)
  for (let k = 0; k < 5; k++) {
    const z = ZG + 1.3 + k * 1.25
    walls(brise, outer, z, z + 0.4)
    cap(brise, outer, z + 0.4)
    cap(brise, outer, z, false)
  }
  block(white, roof, outer, ZL - 0.5, ZL, 0.2)

  // --- Roof pavilions on the terrace (white flat roofs on columns, glazed walls behind).
  const pav = (x0: number, y0: number, x1: number, y1: number, z1: number) => {
    walls(win, rect(x0 + 1.5, y0 + 1.5, x1 - 1.5, y1 - 1.5), ZL, z1)
    block(white, white, rect(x0, y0, x1, y1), z1, z1 + 0.8, 0.2)
    cap(white, rect(x0, y0, x1, y1), z1, false)
  }
  pav(-70, 34, 22, 46, ZL + 4) // along the avenue
  // the white box on columns at the Augusta corner
  block(white, white, rect(X0 + 1, 30, -70, Y1 - 1), ZL + 1.5, ZL + 8.5, 0.3)
  cap(white, rect(X0 + 1, 30, -70, Y1 - 1), ZL + 1.5, false)
  for (const [x, y] of [[X0 + 3, 32], [X0 + 3, Y1 - 3], [-72, 32], [-72, Y1 - 3]] as XY[]) walls(white, rect(x - 0.4, y - 0.4, x + 0.4, y + 0.4), ZL, ZL + 1.5)
  // the slab's base: pilotis storey glazed behind
  walls(win, rect(SX0 + 1.2, SY0 + 1.2, SX1 - 1.2, SY1 - 1.2), ZL, ZS0)

  // --- The slab: white concrete with ribbon windows, two storeys a band.
  const slab = rect(SX0, SY0, SX1, SY1)
  walls(white, slab, ZS0, ZS1 - 0.6)
  block(white, roof, slab, ZS1 - 0.6, ZS1, 0.3)
  cap(white, slab, ZS0, false)
  const n = Math.floor((ZS1 - 1.5 - ZS0) / (2 * STOREY))
  for (let k = 0; k < n; k++) {
    const z0 = ZS0 + 0.8 + k * 2 * STOREY, z1 = z0 + 2 * STOREY - 1.6
    for (const [a, b] of [[slab[0], slab[1]], [slab[2], slab[3]]] as [XY, XY][]) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      panel(win, a, b, 1.2, L - 1.2, z0, z1, 0.05)
    }
  }
  // lift and stair cores over the roof
  for (const x of [-60, -20, 15]) block(white, roof, rect(x - 3, SY0 + 4, x + 3, SY1 - 4), ZS1, ZS1 + 3, 0.2)

  // --- The sign on the roof: a frame on legs carrying a long lit panel.
  {
    const x0 = -22, x1 = 26, y = SY1 - 4, zb = ZS1 + 2, zt = ZS1 + 11
    for (let x = x0 + 1; x <= x1 - 1; x += (x1 - x0 - 2) / 4) walls(roof, rect(x - 0.3, y - 3, x + 0.3, y + 0.3), ZS1, zb)
    block(sign, sign, rect(x0, y - 0.4, x1, y + 0.4), zb, zt, 0.1)
    cap(sign, rect(x0, y - 0.4, x1, y + 0.4), zb, false)
  }

  return [
    { part: white, material: PALETTE.trim },
    { part: win, material: { ...PALETTE.window, color: 0x8796a5 } },
    { part: brise, material: finish('cn-louvres', 0xc9bba3) },
    { part: roof, material: PALETTE.roof },
    { part: sign, material: finish('neon-cn-sign', 0x3d6fb0) },
    { part: dark, material: { ...PALETTE.entrance, color: 0x5d6670 } },
  ]
}

if (import.meta.main) await save(ID, NAME, ANCHOR, BEARING, build() as any, 5000)
