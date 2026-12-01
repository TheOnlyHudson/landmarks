/**
 * MASP — Museu de Arte de São Paulo Assis Chateaubriand (Lina Bo Bardi,
 * 1957–1968), Avenida Paulista 1578, São Paulo.
 *
 * A glass-and-concrete box 8.4 m over the open belvedere plaza (the "vão
 * livre"), hung from two red prestressed beams on its roof that turn down
 * at each end into four red pillars: a 74 m clear span.
 *
 * Frame: built turned to bearing 44, so +x runs along Avenida Paulista
 * towards the south-east and +y faces the avenue (north-east).
 *
 * Sources:
 *  - OSM way/1370081491 (outline, levels, 8.4–24.75 m), building:parts
 *    way/1578212882 (the box, 8.4–22 m), way/1370081494 and 1370081495
 *    (the roof beams, 22–24.75 m), way/1578212878–1578212881 (the four
 *    pillars, 0–24.75 m). The plan is drawn on these: box 71.2 × 30 m,
 *    beams 2.8 m wide inset 5 m from the long faces, pillars 3 × 2.8 m
 *    beyond each end.
 *  - Published: a 74 m span between the supports and the box 8 m over the
 *    plaza (pt.wikipedia, "Museu de Arte de São Paulo").
 *  - Photos (Wikimedia Commons, all evidence):
 *    MASP_Brazil.jpg (Wilfredor, CC0), from the avenue at the north-west end;
 *    Museu_de_Arte_de_São_Paulo_Assis_Chateaubriand_-_MASP.jpg (Marcelo N
 *    Valente, CC BY-SA 4.0), from the avenue, east;
 *    Museu_de_Arte_de_São_Paulo_(MASP).jpg (Rodrigo Soldon, public domain),
 *    the north-west end with the pillars;
 *    Underside_-_Museu_de_Arte_de_São_Paulo_DSC07428.jpg (Daderot, CC0), the
 *    stair under the box;
 *    Vista_aérea_de_la_Avenida_Paulista_de_São_Paulo_06.jpg, _09.jpg (straight down) and _14.jpg
 *    (ProtoplasmaKid, CC BY-SA 4.0), drone views of the roof: the beams'
 *    real width and height, the stepped concrete roof ribs between and
 *    outside them.
 *  - Estimated from the photos: the concrete bands over and under the
 *    glass (1.6 m and 1.2 m), the floor line between the two gallery
 *    storeys, the roof rib spacing (3.4 m, 21 ribs, top-down drone photo 09), the stair under the box.
 *  - No lidar here, and no look-only sources.
 *
 * Colours: the bright red of the frame (repainted 1989) pulled a little
 * toward the palette's lightness; raw grey concrete; the dark blue-grey
 * glass as the palette `window`.
 *
 * Night: the glass box is lit from inside (window) and the red frame is
 * floodlit from the plaza (floodlight on the pillars and the beams' sides).
 *
 * Left out: the sunken civic hall and the belvedere terrace (they are the
 * ground the map draws), the new Pietro Maria Bardi tower next door (its own
 * building), the mullions, the lift, the temporary red stage box under the
 * north-west end seen in 2025.
 *
 * Doubts: the beams' top is OSM's 24.75 m; the drone photos make them look
 * a little taller, but that is kept. The map's terrain here is z12 (about
 * 30 m a pixel) and slopes several metres across the footprint, which the
 * real plaza does not.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cap, rect, save, walls, panel, type XY } from './chi-aon-center'
import { face } from './phl-independence-hall'

const ID = 'sao-paulo-masp'
const NAME = 'MASP — Museu de Arte de São Paulo'
const ANCHOR: [number, number] = [-46.6559665, -23.5615013]
const BEARING = 44

// Plan, model frame (OSM, turned to the bearing).
const BX = 35.6, BY0 = -14.6, BY1 = 15.3 // the box
const Z0 = 8.4, Z1 = 22, ZB = 24.75 // box underside, roof, beam top
const PX0 = 37.0, PX1 = 41.4 // pillars beyond each end: OSM 35.6–38.6; the beams reach 5.8 m past the box in the top-down drone photo (09), the pillar face is ~4.2 m in MASP_Brazil.jpg
const BEAMS: [number, number][] = [[-11.0, -7.6], [7.4, 10.8]] // y-extents of the two frames

export function build() {
  const red = new Part(), concrete = new Part(), glass = new Part(), roof = new Part()

  // --- The red frames: a beam on the roof turning down into a pillar at each end.
  for (const [y0, y1] of BEAMS) {
    // the beam, end to end over the pillars, its top edges bevelled
    block(red, red, rect(-PX1, y0, PX1, y1), Z1, ZB, 0.3)
    // the pillars, from the ground to the beam
    for (const s of [-1, 1]) {
      const [x0, x1] = s < 0 ? [-PX1, -PX0] : [PX0, PX1]
      walls(red, rect(x0, y0, x1, y1), 0, Z1)
      // the beam's underside between the box and the pillar
      cap(red, s < 0 ? rect(-PX0, y0, -BX, y1) : rect(BX, y0, PX0, y1), Z1, false)
    }
  }

  // --- The box: concrete underside band, glass walls, concrete roof band.
  const box = rect(-BX, BY0, BX, BY1)
  const G0 = Z0 + 1.2, G1 = Z1 - 1.6
  walls(concrete, box, Z0, Z1)
  cap(concrete, box, Z0, false)
  // glass on all four faces, between the bands, with the floor line between the two storeys
  const ring = box
  const FLOOR = 14.6
  for (let i = 0; i < 4; i++) {
    const a = ring[i], b = ring[(i + 1) % 4]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    panel(glass, a, b, 0.4, L - 0.4, G0, FLOOR - 0.3, 0.05)
    panel(glass, a, b, 0.4, L - 0.4, FLOOR + 0.3, G1, 0.05)
  }
  // the roof slab, a shallow lip round it
  cap(roof, box, Z1)
  // the stepped concrete roof: transverse ribs across the whole width, under the beams
  for (let x = -BX + 2.2; x < BX - 1; x += 3.4) {
    for (const [ya, yb] of [[BY0 + 0.6, BEAMS[0][0]], [BEAMS[0][1], BEAMS[1][0]], [BEAMS[1][1], BY1 - 0.6]] as XY[]) {
      block(concrete, concrete, rect(x - 0.4, ya, x + 0.4, yb), Z1, Z1 + 1.1, 0.15)
    }
  }

  // --- The stair from the plaza up into the box, under its south-east half
  // (Daderot's photo): a concrete flight with its landing.
  {
    const sx0 = 14, sx1 = 22, sy0 = -3, sy1 = 1
    const ring: V3[] = [[sx0, sy0, 0], [sx1, sy0, 0], [sx1, sy0, Z0], [sx0, sy0, 2]]
    const far: V3[] = ring.map(([x, , z]) => [x, sy1, z] as V3)
    face(concrete, ring, [0, -1, 0]); face(concrete, far, [0, 1, 0])
    face(concrete, [ring[3], ring[2], far[2], far[3]], [-(Z0 - 2), 0, sx1 - sx0]) // the treads
    face(concrete, [ring[1], far[1], far[2], ring[2]], [1, 0, 0]) // the landing end
    face(concrete, [ring[0], ring[3], far[3], far[0]], [-1, 0, 0]) // the foot
  }

  const flood = (p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : Math.max(0.3, 1 - p[2] / 40))
  return [
    { part: red, material: { ...finish('masp-red', 0xd4423a), floodlight: flood } },
    { part: concrete, material: finish('masp-concrete', 0xbdbab2) },
    { part: glass, material: { ...PALETTE.window, color: 0x587293 } },
    { part: roof, material: PALETTE.roof },
  ]
}

if (import.meta.main) await save(ID, NAME, ANCHOR, BEARING, build() as any, 5000)
