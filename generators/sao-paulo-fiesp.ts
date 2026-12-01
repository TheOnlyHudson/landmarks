/**
 * Edifício da FIESP — Edifício Luís Eulálio de Bueno Vidigal Filho (Rino
 * Levi, Roberto Cerqueira César and Luiz Roberto Carvalho Franco, 1979),
 * Avenida Paulista 1313, São Paulo: the Federation of Industries' dark
 * truncated pyramid on a concrete podium, its avenue face a trapezoid
 * (since 2012 an LED screen at night, the Galeria de Arte Digital do SESI),
 * with a bronze office tower rising behind its south-east shoulder.
 *
 * Frame: built turned to bearing 41, so +x runs along Avenida Paulista
 * towards the south-east and +y faces the avenue (north-east).
 *
 * Sources:
 *  - OSM way/115800684 (the podium, 11.6 m), way/407381463 (the pyramid's
 *    top, 81.1 m, 14 m wide) and way/407381479 (the bronze tower, 93.9 m).
 *    The decimals look lidar-derived (São Paulo's open building heights).
 *    The neighbouring Edifício Paulista I (the blue glass tower with the
 *    mast, way/407403382 and its parts) is a separate building and is left
 *    to the map.
 *  - Published: 92.8 m, 18 storeys (Wikidata Q43102002).
 *  - Photos (Wikimedia Commons, all evidence):
 *    Edifício_da_FIESP.jpg (Wilfredor, CC BY-SA 4.0), the avenue face straight on:
 *    the base 33 m and the top 14 m wide, the bronze tower behind on the
 *    left, the concrete podium with its brackets;
 *    FIESP_EM_2025.jpg (Boaventuravinicius, CC BY 4.0), the sloped end;
 *    Federação_das_Indústrias_do_Estado_de_São_Paulo_(Fiesp)Rino_Levi_e_
 *    Paulo_Mendes_da_Rocha_(5877573943).jpg (Arte Fora do Museu, CC BY
 *    2.0), the perforated
 *    skin and the pale edge strips;
 *    Fiesp_building_at_night.jpg, FIESP_building_52.jpg, Fiesp_building_20
 *    .jpg, Fiesp_building_02.jpg and FIESP_building_48.jpg (Mauro Cateb, CC
 *    BY-SA 4.0), the LED facade at night;
 *    Vista_aérea_de_la_Avenida_Paulista_de_São_Paulo_02.jpg
 *    (ProtoplasmaKid, CC BY-SA 4.0), the sloped end from above the avenue.
 *  - Measured on Edifício_da_FIESP.jpg: the pyramid's foot at 15.5 m (the
 *    concrete deck under it is 0.24 of its height). That photo makes the
 *    pyramid broader for its height (base 0.63 of the height) than OSM's
 *    33 m base and 81 m top allow (0.50); OSM's footprint and height are
 *    kept.
 *  - Estimated: the pyramid's depth (the OSM height polygons, 45 m), the
 *    podium's open ground floor (8 m) and fascia, the tower's window bands
 *    and its plant storey.
 *  - No lidar here, and no look-only sources.
 *
 * Colours: the near-black perforated metal skin drawn at the palette's
 * charcoal limit, with a slight blue; the pale edge strips; raw concrete (also on the podium roof and the
 * pyramid's roof garden, to keep to six materials);
 * the bronze tower.
 *
 * Night: the avenue face and the sloped ends carry the LED screen, so they
 * are one `neon` material in the skin's own colour; the tower's windows
 * and the podium's glazing glow.
 *
 * Doubts: the bronze tower's place. OSM's height polygons put it along the
 * whole south-east side; the photos show it rising behind the sloped end,
 * its left edge inside the pyramid's base from the avenue and the slope
 * passing in front of it from the east, so it is drawn on the back half of
 * that side. Whether the back face is vertical (no photo shows it); the
 * pyramid's depth; the tower's crown.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cap, panel, rect, save, walls, type XY } from './chi-aon-center'
import { face } from './phl-independence-hall'

const ID = 'sao-paulo-fiesp'
const NAME = 'Edifício da FIESP'
const ANCHOR: [number, number] = [-46.654706, -23.5636757]
const BEARING = 41

// OSM way/115800684 in the model frame: the podium.
const PODIUM: XY[] = [
  [-4.4, -45.0], [16.7, -45.3], [17.2, -16.8], [17.7, 14.2], [18.2, 37.9], [18.2, 39.6], [2.0, 40.0], [-12.6, 40.4],
  [-12.6, 38.1], [-13.9, 38.2], [-14.6, 14.2], [-15.1, -25.0], [-13.8, -25.0], [-14.3, -44.9],
]
const ZP = 11.6, ZT = 81.1 // podium top, pyramid top (OSM)
const ZB = 15.5 // the pyramid's foot, on its concrete deck (photo: the deck is 0.24 of the pyramid's height)
const BX0 = -14.6, BX1 = 18.2, TX0 = -4.4, TX1 = 9.4 // base and top of the trapezoid
const Y0 = -25, Y1 = 20 // back and avenue faces

export function build() {
  const skin = new Part(), back = new Part(), trim = new Part(), concrete = new Part(), win = new Part(), bronze = new Part()

  // --- The podium: glazed ground floor under a concrete fascia.
  const ring = PODIUM
  walls(win, ring, 0, 8)
  walls(concrete, ring, 8, ZP)
  cap(concrete, ring, ZP)
  // the concrete deck the pyramid stands on, over the open ground floor
  block(concrete, concrete, rect(BX0, Y0, BX1, Y1 + 0.4), ZP, ZB, 0.2)
  // --- The pyramid: vertical avenue and back faces, the ends sloping in.
  const P = (x: number, y: number, z: number): V3 => [x, y, z]
  const b0 = P(BX0, Y1, ZB), b1 = P(BX1, Y1, ZB), t1 = P(TX1, Y1, ZT), t0 = P(TX0, Y1, ZT)
  const c0 = P(BX0, Y0, ZB), c1 = P(BX1, Y0, ZB), u1 = P(TX1, Y0, ZT), u0 = P(TX0, Y0, ZT)
  face(skin, [b0, b1, t1, t0], [0, 1, 0]) // the avenue face (LED screen)
  face(back, [c1, c0, u0, u1], [0, -1, 0]) // the back: the same skin, unlit
  const slope = (ZT - ZB) / (BX1 - TX1)
  face(skin, [b1, c1, u1, t1], [slope, 0, 1]) // south-east end
  face(skin, [c0, b0, t0, u0], [-slope, 0, 1]) // north-west end
  // the roof garden, and a low parapet
  face(concrete, [t0, t1, u1, u0], [0, 0, 1])
  block(concrete, concrete, rect(TX0 + 2, Y0 + 6, TX1 - 2, Y1 - 10), ZT, ZT + 2.2, 0.2)
  // pale strips on the four sloped edges, set just proud of the skin
  for (const y of [Y1, Y0]) {
    const s = y > 0 ? 1 : -1
    for (const [bx, tx] of [[BX0, TX0], [BX1, TX1]] as XY[]) {
      const e = bx < 0 ? 1 : -1 // inward along x
      const w = 0.7
      face(trim, [P(bx, y + s * 0.05, ZB), P(bx + e * w, y + s * 0.05, ZB), P(tx + e * w, y + s * 0.05, ZT), P(tx, y + s * 0.05, ZT)], [0, s, 0])
    }
  }
  // the top edge of the avenue face
  face(trim, [P(TX0, Y1 + 0.05, ZT - 0.8), P(TX1, Y1 + 0.05, ZT - 0.8), P(TX1, Y1 + 0.05, ZT), P(TX0, Y1 + 0.05, ZT)], [0, 1, 0])

  // --- The bronze tower rising through the back of the south-east shoulder
  // (OSM way/407381479's height; its place from the photos, see the header).
  {
    const tx0 = 6.5, tx1 = 18.2, ty0 = -20.5, ty1 = -3, top = 93.9
    const r = rect(tx0, ty0, tx1, ty1)
    walls(bronze, r, ZP, top - 4)
    block(bronze, concrete, r, top - 4, top - 3.2, 0.25)
    // plant storey, set in
    block(bronze, concrete, rect(tx0 + 2, ty0 + 3, tx1 - 2, ty1 - 3), top - 3.2, top, 0.3)
    // window bands, two storeys each, on the faces that show
    for (let z = ZP + 1; z + 8 < top - 4; z += 9.2) {
      for (let i = 0; i < 4; i++) {
        const a = r[i], b = r[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
        if (i === 3 && z < ZT) continue // the west face is inside the pyramid up to its roof
        panel(win, a, b, 1.2, L - 1.2, z + 1.2, z + 7.4, 0.05)
      }
    }
  }

  return [
    { part: skin, material: finish('neon-fiesp-skin', 0x4b505c) },
    { part: back, material: finish('fiesp-skin', 0x4b505c) },
    { part: trim, material: PALETTE.trim },
    { part: concrete, material: finish('fiesp-concrete', 0xb8b4ac) },
    { part: win, material: { ...PALETTE.window, color: 0x56636f } },
    { part: bronze, material: finish('fiesp-bronze', 0x8c7b69) },
  ]
}

if (import.meta.main) await save(ID, NAME, ANCHOR, BEARING, build() as any, 5000)
