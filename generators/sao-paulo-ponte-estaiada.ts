/**
 * Ponte Octávio Frias de Oliveira, the Ponte Estaiada (São Paulo; opened 10
 * May 2008; Enescil Engenharia, architects Valente e Valente / João Valente
 * Filho) — procedural, CC0-1.0.  bun generators/sao-paulo-ponte-estaiada.ts
 *
 * The cable-stayed part of the bridge: the X-shaped concrete mast on the
 * east bank of the Pinheiros, its struts and tie, the two curved stayed
 * decks (edge girders, parapets and soffit; the map draws the road
 * surfaces), the 144 yellow stays, and the piers at the ends of the stayed
 * spans, where the decks run on as the approach viaducts the map draws
 * from the same OSM ways. Writes a low model (stays at half density, drawn
 * thick) and a detail model (all 144 stays in their pairs) for zoom 16 up.
 *
 * What makes it the Ponte Estaiada: one tall concrete X, its two arms
 * leaning apart above the crossing with blade-cut tips; two decks that
 * curve away from each other on either side of it, crossing over each
 * other under the X at two levels; the yellow stays fanning from each arm
 * to its deck, interlaced over the river.
 *
 * Frame: x east, y north, z up, metres; bearing 0. Origin at the decks'
 * crossing in plan (OSM way/126052480 x way/96097835), -46.698983,
 * -23.612795, which is where the mast stands (the X sits over the
 * crossover, IABSE 2008).
 *
 * Published (en.wikipedia "Octávio Frias de Oliveira Bridge", citing
 * Berger et al., 17th IABSE Congress 2008, and Ribeiro 2015;
 * pt.wikipedia): mast 138 m high, 76 m wide at its base and 35.4 m at the
 * top; two decks 16 m wide, curved at a constant 275.1 m radius, crossing
 * under the tower at 12 m and 24 m, each carried by a strut between the
 * legs; stayed spans 140 m on the Roberto Marinho side (east) and 150 m on
 * the Marginal side (west), 290 m a deck; each span hangs from the arm
 * leaning away from its deck's centre of curvature by 18 pairs of stays,
 * 144 in all, on the decks' edge beams; the stays are sheathed in yellow
 * polyethylene; the Água Espraiada stream and the bank's service road pass
 * between the legs.
 *
 * OSM: the two stayed carriageways, way/126052480 (to Brooklin, layer 2:
 * the upper deck, A) and way/96097835 (to Santo Amaro, layer 1: the lower
 * deck, B), both bridge:structure=cable-stayed, wikidata Q1075303. No
 * man_made=bridge outline and no building under the footprint, so
 * `replaces` is empty and the map keeps its own parapets and piers along
 * the ways. Circles fitted to the ways within 160 m of the crossing: A
 * about (180.7, 219.8), R 284.5; B about (63.0, -248.9), R 256.8 (the
 * published 275.1 m lies between; residuals 0.9 and 1.3 m). The decks here
 * follow the OSM circles so the girders sit on the map's roadways.
 *
 * Height. z = 0 is the Pinheiros, the lowest ground under the footprint.
 * The map's terrain here is Mapterhorn z12 only (~30 m pixels; z13-15
 * 404), embedded below as GROUND (relative to its 720 m river reading);
 * it puts the east bank at the mast 5.2 m over the river. The mast and the
 * deck levels are measured from that ground: the decks' roadways cross at
 * 5.2 + 12 and 5.2 + 24 m. Away from the mast the roadway levels are
 * ESTIMATED (no lidar in Brazil; OSM has no ele): A falls 4 m and B 1 m to
 * the span ends on gentle vertical curves, as the photos show the decks
 * nearly level. Feet (mast, end piers) stand on GROUND vertex by vertex.
 *
 * Estimated from the photos, scaled to the published dimensions: the X's
 * legs are straight, so with 76 m and 35.4 m outer widths (68 and 29.4 m
 * on the centre lines) they cross 96 m up; the legs' sections (about 9 m
 * by 11 m at the foot of the shaft, 6.4 by 5 m at the top, flaring to
 * 14 x 16 m at the ground); the blade-cut tips, 7 m deep; the tie between
 * the arms at 112-115.5 m (p13, ph2); the arched portal between the feet
 * under the lower strut (p12, p24); the stays' anchors on the arms from
 * 100 to 134 m; the decks' section (edge beams 2.9 m deep with 1.1 m
 * parapets, a soffit 2.4 m under the road); the X's plane at 12.6 deg east
 * of north, square to the bisector of the decks' tangents at the crossing
 * (it straddles the stream, which runs west at y ~ -10).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - p0  "Ponte estaiada Octavio Frias - Sao Paulo.jpg", Marcosleal,
 *        CC BY-SA 3.0 (night, from the north-east: lit stays and mast).
 *  - p4  "Ponte Octávio Frias de Oliveira, São Paulo, Brasil.jpg",
 *        ikedaleo, CC0 (aerial from the south-east).
 *  - p5  "Octávio Frias de Oliveira Bridge, 2014.jpg", Wilfredor, CC0
 *        (along the river from the south: the mast edge-on).
 *  - p11 "Octavio Frias de Oliveira Bridge.jpg", Stephen Pace, CC BY 2.0
 *        (from a tower to the north-north-east: both decks and fans).
 *  - p12 "Ponte Octávio Frias de Oliveira.jpg", enioprado, CC BY-SA 3.0
 *        (under the decks: struts, portal arch, deck soffits).
 *  - p13 "X-shaped pylon of the Ponte Octávio Frias de Oliveira under a
 *        stormy sky, São Paulo.jpg", Wilfredor, CC0 (the X face-on, tie).
 *  - p24 "Foto do Dia - Ponte (Estaiada) Octávio Frias de Oliveira.jpg",
 *        Palácio do Planalto, CC BY 2.0 (night, looking east under it).
 *  - ph2 "Estacionamento sob a ponte - panoramio.jpg", RicardoSAPO, CC BY
 *        3.0 (looking west: the X face-on between both decks).
 *
 * Colours: grey concrete (every daylight photo), pulled to the palette's
 * lightness; the yellow stays. Night: the mast and stays are floodlit
 * (night photos; the lighting changes colour, drawn here as the map's warm
 * floodlight).
 *
 * Doubts: the deck levels away from the mast; which edge each fan meets
 * (drawn on the outer edge, from the arm leaning that way; the photos
 * don't settle it); the legs' exact sections; the terrain under the west
 * piers is z12 and smooths the Marginal's embankments away.
 */
import { Part, type V3 } from './mesh'
import { face, footedLoft, rod } from './bridge-kit'
import { finish, type Swatch } from './palette'
import { writeBoth, steps } from './dal-margaret-hunt-hill-bridge'

// ---- Ground: Mapterhorn z12, metres above the river (720 m) -----------------
/** Rows from y = +250 (north) to -250, columns x = -250..250, every 12.5 m. */
const GROUND: number[][] = [
  [9.1, 9.3, 9.4, 9.4, 8.8, 8.5, 8.3, 8.3, 7.7, 6.8, 5.9, 5.2, 4.2, 3, 1.8, 0.8, 0.2, 0, 0, 0, 0, 0, 0.3, 1, 2.2, 3.9, 5.1, 5.8, 6.1, 6.6, 7.3, 8.1, 9.4, 10.5, 11.3, 11.8, 11.4, 10.5, 9.3, 8.1, 6.5],
  [8.5, 8.5, 8.5, 8.4, 8.1, 8, 8, 8, 7.4, 6.7, 6, 5.3, 4.1, 2.6, 1.2, 0.4, 0, 0, 0, 0, 0, 0, 0.3, 1, 2.2, 4, 5.3, 6.2, 6.5, 7.2, 7.7, 8.1, 9.1, 10.4, 11.6, 12.4, 12.2, 11.3, 9.9, 8.5, 6.8],
  [8.2, 8.1, 8.1, 8.1, 7.7, 7.6, 7.6, 7.6, 7.5, 7.2, 6.7, 6, 4.6, 2.9, 1.2, 0.4, 0, 0, 0, 0, 0, 0, 0.3, 1.2, 2.6, 4.3, 5.6, 6.6, 7.2, 7.7, 7.9, 8, 8.5, 9.7, 11, 12, 12, 11.3, 9.9, 8.5, 7],
  [8.3, 8.1, 8, 8, 7.6, 7.4, 7.3, 7.5, 7.5, 7.4, 7.2, 6.5, 4.9, 3, 1.2, 0.4, 0, 0, 0, 0, 0, 0, 0.5, 1.5, 2.9, 4.9, 6.4, 7.4, 8, 7.8, 7.6, 7.5, 7.6, 8.5, 9.8, 11.1, 11.4, 10.8, 9.4, 7.9, 6.6],
  [8.8, 8.4, 8.2, 8.1, 7.6, 7.3, 7.1, 7.3, 7.5, 7.5, 7.4, 6.7, 5, 3, 1.2, 0.4, 0, 0, 0, 0, 0, 0.1, 0.8, 1.9, 3.4, 5.5, 7.2, 8.3, 8.6, 7.8, 7.1, 6.6, 6.6, 7.4, 8.5, 9.8, 10.3, 9.9, 8.6, 7.3, 6.1],
  [9.5, 9.1, 8.8, 8.4, 7.7, 7.3, 7, 7, 7.3, 7.5, 7.4, 6.7, 5, 3, 1.2, 0.4, 0, 0, 0, 0, 0.1, 0.4, 1.4, 2.7, 4.1, 5.9, 7.7, 9, 9, 7.7, 6.5, 5.5, 5.5, 6.3, 7.4, 8.4, 8.9, 8.7, 7.9, 6.9, 5.8],
  [10.9, 10.6, 10, 9.1, 8.4, 7.9, 7.6, 7.4, 7.7, 7.8, 7.8, 7.1, 5.4, 3.2, 1.2, 0.4, 0, 0, 0, 0, 0.2, 0.8, 1.8, 3.2, 4.8, 6.6, 8.1, 9, 9, 7.7, 6.5, 5.5, 5.2, 5.6, 6.2, 7, 7.4, 7.5, 7.3, 6.7, 5.9],
  [12, 11.7, 10.9, 9.8, 9.1, 8.6, 8.1, 7.6, 7.8, 8, 7.9, 7.2, 5.5, 3.4, 1.2, 0.4, 0, 0, 0, 0, 0.2, 0.9, 2.1, 3.6, 5.3, 7, 8.2, 9, 8.8, 7.7, 6.6, 5.7, 5.3, 5.2, 5.4, 5.7, 5.9, 6.2, 6.6, 6.5, 6],
  [12.9, 12.4, 11.5, 10.5, 9.7, 8.9, 8.2, 7.4, 7.7, 7.8, 7.7, 7, 5.4, 3.3, 1.2, 0.3, 0, 0, 0, 0, 0.2, 0.9, 2.3, 3.9, 5.6, 7.1, 8.2, 8.8, 8.5, 7.5, 6.7, 6, 5.6, 5.2, 4.8, 4.4, 4.3, 4.8, 5.8, 6.2, 6],
  [12.9, 12.6, 11.9, 10.8, 9.5, 8.4, 7.4, 6.7, 6.7, 6.7, 6.7, 6, 4.5, 2.6, 0.8, 0.2, 0, 0, 0, 0, 0.2, 0.9, 2.5, 4.1, 5.6, 7.1, 8, 8.5, 8.1, 7.4, 6.7, 6, 5.6, 5.1, 4.3, 3.3, 3, 3.3, 4.4, 5.3, 5.6],
  [12.7, 12.2, 11.4, 10.3, 9.1, 7.8, 6.7, 6, 6.1, 6.1, 5.8, 4.7, 3.4, 2, 0.6, 0.2, 0, 0, 0, 0, 0.3, 1.2, 2.9, 4.6, 6.2, 7.6, 8.3, 8.4, 8, 7.4, 6.8, 6.3, 5.9, 5.3, 4.5, 3.4, 2.6, 2.6, 3.5, 4.6, 5.1],
  [12.2, 11.6, 10.7, 9.7, 8.6, 7.3, 6.2, 5.6, 5.7, 5.7, 5.2, 3.8, 2.6, 1.6, 0.6, 0.2, 0, 0, 0, 0.1, 0.5, 1.5, 3.3, 5.3, 7.2, 8.5, 8.9, 8.8, 8.2, 7.5, 6.9, 6.5, 6.2, 5.7, 5, 4, 3, 2.7, 3.2, 4.1, 4.6],
  [11.5, 10.9, 10.1, 9.4, 7.9, 6.8, 5.9, 5.5, 5.5, 5.3, 4.9, 3.4, 2.3, 1.3, 0.6, 0.2, 0, 0, 0, 0.2, 0.8, 1.9, 3.9, 6.2, 8.6, 9.7, 10, 9.7, 8.6, 7.9, 7.2, 6.5, 6.5, 6.3, 5.8, 5.1, 4.1, 3.5, 3.5, 3.9, 4.2],
  [11.2, 10.5, 9.7, 8.7, 7.5, 6.8, 6.3, 5.9, 5.6, 5.3, 4.9, 3.4, 2.3, 1.3, 0.6, 0.2, 0, 0, 0, 0.4, 1.2, 2.6, 4.6, 7.1, 9.7, 11.3, 11.8, 11.4, 10.1, 8.6, 7.5, 6.9, 6.9, 6.8, 6.6, 6.1, 5.1, 4.5, 4.2, 4.3, 4.4],
  [10.9, 10.1, 9.2, 8.2, 7.3, 6.8, 6.4, 6, 5.7, 5.2, 4.7, 3.4, 2.3, 1.3, 0.6, 0.2, 0, 0, 0.2, 0.8, 1.9, 3.3, 5.3, 7.8, 10.4, 12.3, 13, 12.7, 11.1, 9.2, 7.8, 7, 7, 7.1, 7.1, 6.8, 5.8, 5, 4.7, 4.6, 4.5],
  [10.5, 9.8, 9, 7.9, 7.2, 6.8, 6.4, 6.1, 5.7, 5.1, 4.3, 3.2, 2.1, 1.2, 0.5, 0.2, 0, 0, 0.4, 1.3, 2.5, 4.1, 6, 8.2, 10.6, 12.6, 13.4, 13.1, 11.5, 9.5, 8, 7, 6.9, 7.2, 7.3, 7, 6.1, 5.4, 5, 4.6, 4.5],
  [10.1, 9.7, 9, 7.9, 7.2, 6.8, 6.5, 6.4, 5.8, 5, 3.9, 2.5, 1.6, 0.9, 0.1, 0, 0, 0, 0.4, 1.5, 3, 5.1, 6.7, 8.4, 10.2, 11.4, 11.8, 11.6, 10.7, 9.3, 8, 7, 6.7, 6.8, 7, 7, 6.3, 5.6, 5, 4.6, 4.5],
  [10.3, 9.8, 9.1, 8.2, 7.3, 6.8, 6.5, 6.5, 5.9, 4.9, 3.6, 2.1, 1.2, 0.6, 0.1, 0, 0, 0.1, 0.6, 1.9, 3.7, 5.9, 7.4, 8.6, 9.4, 9.9, 9.9, 9.6, 9.1, 8.3, 7.6, 7, 6.6, 6.6, 6.7, 6.7, 6.1, 5.5, 5, 4.6, 4.5],
  [10.5, 9.9, 9.1, 8.4, 7.3, 6.7, 6.3, 6.2, 5.5, 4.5, 3.2, 1.8, 0.8, 0.3, 0, 0, 0, 0.1, 0.8, 2.4, 4.4, 6.6, 8.1, 8.9, 9, 8.6, 8.2, 7.8, 7.6, 7.5, 7.4, 7.1, 6.6, 6.5, 6.5, 6.4, 5.8, 5.3, 4.8, 4.6, 4.6],
  [10.5, 9.8, 9.1, 8.4, 7.3, 6.5, 5.9, 5.5, 4.8, 3.9, 2.8, 1.4, 0.5, 0, 0, 0, 0, 0.1, 0.8, 2.7, 5.1, 7.3, 8.8, 9.3, 8.9, 7.8, 7, 6.5, 6.5, 7.1, 7.5, 7.4, 6.7, 6.5, 6.4, 6.1, 5.7, 5.2, 4.5, 4.5, 4.8],
  [10.2, 9.5, 8.8, 8, 6.9, 6.1, 5.4, 4.8, 4.1, 3.2, 2.2, 1.3, 0.5, 0, 0, 0, 0, 0.1, 1.1, 2.9, 5.2, 7.6, 9.1, 9.6, 8.9, 7.3, 6.3, 5.8, 5.8, 6.4, 6.9, 7.1, 6.6, 6.7, 6.8, 6.4, 6.1, 5.5, 4.9, 4.9, 5.1],
  [10.1, 9.4, 8.6, 7.9, 6.8, 5.9, 5.1, 4.3, 3.6, 2.8, 1.9, 1, 0.4, 0, 0, 0, 0.1, 0.3, 1.4, 3.1, 5.2, 7.7, 9.3, 9.7, 8.8, 7.1, 5.8, 5, 5, 5.7, 6.2, 6.5, 6.3, 6.6, 7, 7, 6.7, 6.2, 5.7, 5.5, 5.7],
  [10, 9.4, 8.6, 7.8, 6.8, 5.8, 4.9, 4.1, 3.4, 2.6, 1.8, 0.8, 0.3, 0, 0, 0, 0.2, 0.6, 1.7, 3.2, 5.2, 7.6, 9.2, 9.6, 8.8, 7, 5.5, 4.5, 4.5, 5.1, 5.7, 6, 6, 6.5, 7.1, 7.5, 7.3, 6.9, 6.5, 6.2, 6.3],
  [10.1, 9.4, 8.5, 7.5, 6.7, 6, 5.1, 4.1, 3.4, 2.5, 1.5, 0.7, 0.3, 0, 0, 0, 0.2, 0.6, 1.7, 3.2, 5.1, 7.3, 8.8, 9.2, 8.4, 6.6, 5.3, 4.5, 4.5, 5.1, 5.7, 6, 6, 6.5, 7.2, 7.9, 7.6, 7.1, 6.5, 6.5, 6.7],
  [10.7, 9.8, 8.7, 7.4, 6.7, 6.2, 5.5, 4.4, 3.3, 2.2, 1.1, 0.7, 0.3, 0, 0, 0, 0.3, 0.9, 2, 3.5, 5.3, 7, 8.1, 8.3, 7.8, 6.4, 5.7, 5.5, 5.7, 6, 6.2, 6.3, 6.6, 7, 7.5, 7.9, 7.7, 7.2, 6.5, 6.3, 6.4],
  [11.4, 10.2, 8.7, 7.3, 6.7, 6.2, 5.5, 4.4, 3.2, 2, 1, 0.5, 0.2, 0, 0, 0, 0.4, 1.1, 2.3, 3.8, 5.4, 6.7, 7.4, 7.5, 7.1, 6.3, 6.1, 6.3, 6.8, 6.7, 6.7, 6.7, 6.9, 7.3, 7.7, 8, 7.7, 7.2, 6.6, 6.3, 6.4],
  [12.1, 10.4, 8.6, 6.9, 6.6, 6, 5.2, 4.1, 3, 1.9, 0.9, 0.2, 0, 0, 0, 0, 0.4, 1.2, 2.6, 4, 5.3, 6.4, 6.8, 6.8, 6.4, 6.1, 6.3, 6.7, 7.4, 7.2, 7, 7, 7, 7.5, 8, 8, 7.7, 7.3, 7, 6.6, 6.8],
  [12.1, 10.1, 8.2, 6.6, 6.2, 5.6, 4.9, 4.1, 2.8, 1.6, 0.6, 0.1, 0, 0, 0, 0, 0.5, 1.5, 2.6, 4, 5.2, 6, 6.4, 6.4, 6.1, 6, 6.4, 7.1, 7.8, 7.6, 7.3, 7, 7.3, 7.7, 8, 8, 7.9, 7.6, 7, 6.9, 7.1],
  [11.3, 9.5, 7.7, 6.2, 5.9, 5.3, 4.5, 3.8, 2.5, 1.3, 0.5, 0.1, 0, 0, 0, 0, 0.5, 1.6, 2.9, 4.2, 5.5, 6.2, 6.6, 6.6, 6.3, 6.4, 6.9, 7.5, 8.2, 8.1, 7.9, 7.8, 7.9, 8.1, 8.2, 8.2, 8.1, 7.7, 7, 7, 7.2],
  [10.1, 8.6, 7.1, 6, 5.6, 5.1, 4.4, 3.6, 2.2, 1.1, 0.5, 0.1, 0, 0, 0, 0, 0.5, 1.6, 3.1, 4.6, 5.8, 6.5, 6.9, 6.9, 6.7, 7, 7.4, 7.8, 8.4, 8.6, 8.6, 8.6, 8.6, 8.6, 8.5, 8.5, 8.2, 7.7, 7, 6.9, 7.1],
  [8.7, 7.6, 6.7, 6, 5.6, 5.2, 4.7, 3.6, 2.2, 1.1, 0.5, 0.1, 0, 0, 0, 0, 0.5, 1.7, 3.4, 5, 6.2, 6.9, 7, 7.2, 7.4, 7.5, 7.7, 8.1, 8.5, 8.8, 9, 9, 9, 8.7, 8.5, 8.5, 8.2, 7.7, 7, 6.6, 6.5],
  [7.9, 7.3, 6.9, 6.6, 6.5, 6.1, 5.3, 4, 2.5, 1.4, 0.5, 0.1, 0, 0, 0, 0.2, 0.7, 1.7, 3.4, 5, 6.1, 6.6, 6.7, 6.8, 7.2, 7.4, 7.7, 8.1, 8.5, 8.8, 8.9, 8.7, 8.4, 8.3, 8.2, 8.2, 7.9, 7.3, 6.6, 6.3, 6.2],
  [7.3, 7.1, 7.1, 7.4, 7.5, 7, 5.9, 4.2, 2.6, 1.3, 0.5, 0.1, 0, 0, 0, 0.3, 0.9, 1.8, 3.6, 5, 5.9, 6.3, 6.3, 6.5, 6.9, 7.3, 7.7, 8.1, 8.6, 8.9, 8.8, 8.5, 8.1, 8, 8, 7.8, 7.5, 7, 6.5, 6.1, 5.9],
  [7, 7, 7.4, 8.1, 8.4, 7.8, 6.4, 4.2, 2.4, 1.1, 0.4, 0.1, 0, 0, 0, 0.3, 1, 2.2, 4, 5, 5.6, 5.9, 6, 6.2, 6.6, 7.3, 7.8, 8.3, 9, 9.1, 9, 8.6, 8.3, 8.1, 8, 7.6, 7.2, 6.8, 6.4, 6.1, 5.7],
  [6.7, 6.9, 7.5, 8.4, 8.8, 8.2, 6.7, 4.3, 2.4, 1, 0.1, 0, 0, 0, 0, 0.3, 1.2, 2.5, 4, 5, 5.5, 5.6, 5.9, 6.3, 7, 7.7, 8.3, 9, 9.7, 10.1, 10, 9.7, 9.3, 9, 8.7, 8.4, 7.5, 6.7, 6.1, 5.7, 5.5],
  [6.3, 6.7, 7.5, 8.6, 9.1, 8.3, 6.4, 3.7, 2, 0.8, 0, 0, 0, 0.1, 0.2, 0.6, 1.5, 2.9, 4.3, 5.1, 5.5, 5.5, 5.8, 6.3, 7.1, 8, 8.8, 9.5, 10.2, 10.9, 11.3, 11.3, 11.1, 11, 10.6, 9.9, 8.5, 7.3, 6.2, 5.7, 5.5],
  [6.1, 6.6, 7.5, 8.6, 9.2, 8.1, 6, 3.1, 1.6, 0.6, 0, 0, 0, 0.1, 0.5, 1, 2, 3.4, 4.7, 5.3, 5.5, 5.5, 5.8, 6.4, 7.2, 8.3, 9.1, 9.9, 10.7, 11.9, 12.8, 13.4, 13.5, 13.4, 12.9, 11.6, 9.8, 8, 6.6, 5.9, 5.6],
  [6.1, 6.3, 7.2, 8.5, 8.9, 7.8, 5.6, 2.4, 1.1, 0.3, 0, 0, 0, 0.1, 0.5, 1.4, 2.7, 4.1, 5.1, 5.5, 5.5, 5.5, 5.8, 6.5, 7.6, 8.6, 9.5, 10.3, 11.3, 13, 14.6, 15.9, 16.3, 15.9, 14.9, 13.1, 10.8, 8.6, 6.9, 6.2, 5.7],
  [6.8, 7, 7.8, 8.8, 8.7, 7.2, 4.9, 2, 0.7, 0.1, 0, 0, 0, 0.1, 0.5, 1.5, 2.6, 3.7, 4.6, 5, 5.2, 5.2, 5.7, 6.6, 7.9, 9, 10, 11.1, 12.4, 14.3, 16.1, 17.4, 17.8, 17.2, 15.9, 13.6, 10.9, 8.5, 6.6, 6.2, 5.9],
  [7.7, 7.8, 8.3, 8.9, 8.3, 6.6, 4.3, 1.8, 0.5, 0, 0, 0, 0, 0.1, 0.5, 1.5, 2.5, 3.4, 4.1, 4.4, 4.7, 5, 5.8, 6.9, 8.3, 9.5, 10.5, 11.7, 13.2, 15.4, 17.3, 18.6, 18.8, 18.1, 16.5, 13.8, 10.7, 8.1, 6.3, 5.9, 5.9],
  [8.7, 8.5, 8.6, 8.8, 7.7, 5.9, 3.8, 1.7, 0.5, 0, 0, 0, 0, 0.1, 0.5, 1.5, 2.4, 3.1, 3.7, 4, 4.2, 5, 6.1, 7.3, 8.7, 10.1, 11, 12.1, 13.9, 16.3, 18.2, 19.5, 19.5, 18.5, 16.7, 13.8, 10.3, 7.6, 5.9, 5.6, 5.7],
]

/** The map's ground at (x, y), bilinear in GROUND. */
function ground(x: number, y: number): number {
  const fx = Math.min(Math.max((x + 250) / 12.5, 0), 39.999), fy = Math.min(Math.max((250 - y) / 12.5, 0), 39.999)
  const c = Math.floor(fx), r = Math.floor(fy), tx = fx - c, ty = fy - r
  const g = (rr: number, cc: number) => GROUND[rr][cc]
  return (g(r, c) * (1 - tx) + g(r, c + 1) * tx) * (1 - ty) + (g(r + 1, c) * (1 - tx) + g(r + 1, c + 1) * tx) * ty
}

// ---- The mast ----------------------------------------------------------------
const TH = (12.6 * Math.PI) / 180
/** Along the X's plane (north-north-east) and across it (east-south-east). */
const U: [number, number] = [Math.sin(TH), Math.cos(TH)]
const NX: [number, number] = [Math.cos(TH), -Math.sin(TH)]
const BASE = ground(0, 0)          // 5.2 m: the bank at the mast
const H = 138                       // published
const TOP = BASE + H
const S0 = 34, S1 = 14.7            // centre-line half-widths at the foot and the top (76 m and 35.4 m outer)

/** Where a leg's centre line is along U at height z: leg +1 is deck A's arm (foot NNE, top SSW). */
const legS = (leg: 1 | -1, z: number) => leg * (S0 - (S0 + S1) * ((z - BASE) / H))
/** Half-widths of a leg's horizontal section at z: along U, across (NX). */
function legHalf(z: number): [number, number] {
  const t = Math.min(1, Math.max(0, (z - BASE) / H))
  let wu = 4.5 - 1.3 * t, wn = 5.5 - 3.0 * t
  const flare = Math.max(0, 1 - (z - BASE) / 16)       // the feet spread out (p12, p24)
  wu += 2.5 * flare ** 1.5; wn += 2.5 * flare ** 1.5
  return [wu, wn]
}
const at = (u: number, n: number, z: number): V3 => [u * U[0] + n * NX[0], u * U[1] + n * NX[1], z]

/** A chamfered section ring, counter-clockwise from above. */
function ring(c: number, wu: number, wn: number, z: (u: number) => number, ch = 0.7): V3[] {
  const pts: [number, number][] = [[wu - ch, -wn], [wu, -wn + ch], [wu, wn - ch], [wu - ch, wn], [-wu + ch, wn], [-wu, wn - ch], [-wu, -wn + ch], [-wu + ch, -wn]]
  let r = pts.map(([u, n]) => at(c + u, n, z(u)))
  let area = 0
  for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; area += a[0] * b[1] - b[0] * a[1] }
  if (area < 0) r = r.reverse()
  return r
}

function leg(p: Part, l: 1 | -1) {
  const levels = [BASE + 4, BASE + 10, BASE + 16, BASE + 40, BASE + 70, BASE + 96, BASE + 118, TOP - 7]
  const rings: V3[][] = []
  // The foot: each corner on the ground, a little under it.
  {
    const z = BASE + 0
    const [wu, wn] = legHalf(z)
    const c = legS(l, z)
    const r = ring(c, wu, wn, () => 0)
    rings.push(r.map(([x, y]) => [x, y, ground(x, y) - 0.4] as V3))
  }
  for (const z of levels) {
    const [wu, wn] = legHalf(z)
    rings.push(ring(legS(l, z), wu, wn, () => z))
  }
  // The blade-cut tip: the outer side (the way the arm leans) reaches the top, the inner side stops 7 m lower.
  const [wu, wn] = legHalf(TOP)
  const out = -l   // the arm's top leans to -l along U
  rings.push(ring(legS(l, TOP), wu, wn, (u) => TOP - 7 * (1 - (u * out + wu) / (2 * wu))))
  p.loft(rings)
  p.cap(rings[rings.length - 1], true)
}

/** A box in the X's frame: u0..u1 along it, n0..n1 across, z0..z1. */
function xBox(p: Part, u0: number, u1: number, n0: number, n1: number, z0: number, z1: number) {
  const A = (u: number, n: number, z: number) => at(u, n, z)
  const nU: V3 = [U[0], U[1], 0], nN: V3 = [NX[0], NX[1], 0]
  face(p, A(u0, n0, z1), A(u1, n0, z1), A(u1, n1, z1), A(u0, n1, z1), [0, 0, 1])
  face(p, A(u0, n0, z0), A(u1, n0, z0), A(u1, n1, z0), A(u0, n1, z0), [0, 0, -1])
  face(p, A(u0, n1, z0), A(u1, n1, z0), A(u1, n1, z1), A(u0, n1, z1), nN)
  face(p, A(u0, n0, z0), A(u1, n0, z0), A(u1, n0, z1), A(u0, n0, z1), [-nN[0], -nN[1], 0])
  face(p, A(u1, n0, z0), A(u1, n1, z0), A(u1, n1, z1), A(u1, n0, z1), nU)
  face(p, A(u0, n0, z0), A(u0, n1, z0), A(u0, n1, z1), A(u0, n0, z1), [-nU[0], -nU[1], 0])
}

/** A strut between the legs, its top at z1, h deep, d across; ends buried in the legs. */
function strut(p: Part, z1: number, h: number, d: number) {
  const zm = z1 - h / 2
  const a = Math.abs(legS(1, zm))
  xBox(p, -a, a, -d, d, z1 - h, z1)
}

/** The portal under the lower strut: a deep beam whose underside arches between the legs' feet (p12). */
function portal(p: Part, z1: number, d: number) {
  const ua = Math.abs(legS(1, BASE + 3)) - legHalf(BASE + 3)[0] + 1
  const soffit = (u: number) => BASE + 2.5 + 5.2 * (1 - (u / ua) ** 2)
  const us = steps(-ua, ua, ua / 6)
  const nN: V3 = [NX[0], NX[1], 0]
  for (let i = 0; i < us.length - 1; i++) {
    const u0 = us[i], u1 = us[i + 1]
    face(p, at(u0, d, soffit(u0)), at(u1, d, soffit(u1)), at(u1, d, z1), at(u0, d, z1), nN)
    face(p, at(u0, -d, soffit(u0)), at(u1, -d, soffit(u1)), at(u1, -d, z1), at(u0, -d, z1), [-nN[0], -nN[1], 0])
    const du = u1 - u0, dz = soffit(u1) - soffit(u0), l = Math.hypot(du, dz)
    const n: V3 = [(dz / l) * U[0], (dz / l) * U[1], -du / l]
    face(p, at(u0, -d, soffit(u0)), at(u1, -d, soffit(u1)), at(u1, d, soffit(u1)), at(u0, d, soffit(u0)), n)
  }
  face(p, at(-ua, -d, z1), at(ua, -d, z1), at(ua, d, z1), at(-ua, d, z1), [0, 0, 1])
}

// ---- The decks -----------------------------------------------------------------
type Deck = { cx: number; cy: number; r: number; phi0: number; dir: number; road: (s: number) => number; arm: 1 | -1 }
function deck(cx: number, cy: number, road: (s: number) => number, arm: 1 | -1): Deck {
  const r = Math.hypot(cx, cy), phi0 = Math.atan2(-cy, -cx)
  return { cx, cy, r, phi0, dir: -Math.sign(Math.sin(phi0)), road, arm }   // s grows to the east
}
/** Deck A, to Brooklin (OSM layer 2), 24 m up at the mast; deck B, to Santo Amaro (layer 1), 12 m. */
const A = deck(180.7, 219.8, (s) => BASE + 24 - 4 * (s / 150) ** 2, 1)
const B = deck(63.0, -248.9, (s) => BASE + 12 - 1 * (s / 150) ** 2, -1)
const S_WEST = -150, S_EAST = 140   // published stayed spans
const HALF = 8                       // 16 m decks

/** The deck's centre line at arc length s, and its outward (away from the centre) and tangent directions. */
function frame(d: Deck, s: number): { p: [number, number]; out: [number, number]; tan: [number, number] } {
  const phi = d.phi0 + (d.dir * s) / d.r
  const out: [number, number] = [Math.cos(phi), Math.sin(phi)]
  return { p: [d.cx + d.r * out[0], d.cy + d.r * out[1]], out, tan: [-d.dir * out[1], d.dir * out[0]] }
}
const deckPt = (d: Deck, s: number, n: number, dz: number): V3 => {
  const f = frame(d, s)
  return [f.p[0] + n * f.out[0], f.p[1] + n * f.out[1], d.road(s) + dz]
}

/**
 * The deck's section, [n, dz] (n outward from the curve's centre, dz from
 * the road), walked counter-clockwise: up the inner parapet's road face,
 * down its back, along the soffit, up the outer edge beam.
 */
const SECTION: [number, number][] = [
  [-HALF + 0.45, -0.3], [-HALF + 0.45, 1.1], [-HALF, 1.1], [-HALF, -1.9], [-HALF + 1.6, -2.4],
  [HALF - 1.6, -2.4], [HALF, -1.9], [HALF, 1.1], [HALF - 0.45, 1.1], [HALF - 0.45, -0.3],
]
/** Which segments are the soffit (drawn in shade), the rest are girders and parapets. */
const SOFFIT_SEGS = new Set([3, 4, 5])

function sweepDeck(d: Deck, girders: Part, soffit: Part, ss: number[]) {
  for (let i = 0; i < SECTION.length - 1; i++) {
    const [na, za] = SECTION[i], [nb, zb] = SECTION[i + 1]
    const dn = nb - na, dzz = zb - za, l = Math.hypot(dn, dzz)
    const sn = dzz / l, sz = -dn / l     // right of the walk: outward
    for (let k = 0; k < ss.length - 1; k++) {
      const s0 = ss[k], s1 = ss[k + 1], m = frame(d, (s0 + s1) / 2)
      const n: V3 = [sn * m.out[0], sn * m.out[1], sz]
      face(SOFFIT_SEGS.has(i) ? soffit : girders, deckPt(d, s0, na, za), deckPt(d, s0, nb, zb), deckPt(d, s1, nb, zb), deckPt(d, s1, na, za), n)
    }
  }
  // End faces.
  for (const [s, sg] of [[ss[0], -1], [ss[ss.length - 1], 1]] as [number, number][]) {
    const t = frame(d, s).tan, n: V3 = [sg * t[0], sg * t[1], 0]
    const P = (q: [number, number]) => deckPt(d, s, q[0], q[1])
    const box: [number, number][] = [[-HALF, -0.3], [-HALF, -1.9], [-HALF + 1.6, -2.4], [HALF - 1.6, -2.4], [HALF, -1.9], [HALF, -0.3]]
    for (let i = 1; i < box.length - 1; i++) {
      const a = P(box[0]), b = P(box[i]), c = P(box[i + 1])
      face(girders, a, b, c, c, n)
    }
    for (const [n0, n1] of [[-HALF, -HALF + 0.45], [HALF - 0.45, HALF]]) face(girders, P([n0, -0.3]), P([n1, -0.3]), P([n1, 1.1]), P([n0, 1.1]), n)
  }
}

/** A wall pier under a deck at s, from the ground to the soffit. */
function pier(p: Part, d: Deck, s: number) {
  const f = frame(d, s)
  const corners: [number, number][] = [[-5, -1.4], [5, -1.4], [5, 1.4], [-5, 1.4]].map(([n, t]) =>
    [f.p[0] + n * f.out[0] + t * f.tan[0], f.p[1] + n * f.out[1] + t * f.tan[1]])
  let area = 0
  for (let i = 0; i < 4; i++) { const a = corners[i], b = corners[(i + 1) % 4]; area += a[0] * b[1] - b[0] * a[1] }
  const plan = area < 0 ? corners.reverse() : corners
  footedLoft(p, ground, [{ plan, z: 'ground' }, { plan, z: d.road(s) - 2.2 }], 2.5, false)
}

// ---- The stays -------------------------------------------------------------------
/**
 * Each of a deck's two spans: 18 anchors on its arm, 100-134 m up, on the
 * arm's face toward the span; 18 on the deck's outer edge beam, 14 m out to
 * 4 m short of the span's end, the highest to the farthest.
 */
function stays(d: Deck): [V3, V3, [number, number]][] {
  const out: [V3, V3, [number, number]][] = []
  for (const side of [1, -1]) {
    const L = side > 0 ? S_EAST : -S_WEST
    for (let k = 0; k < 18; k++) {
      const z = BASE + 100 + (34 * k) / 17
      const [, wn] = legHalf(z)
      const top = at(legS(d.arm, z), side * wn * 0.85, z)
      const s = side * (14 + ((L - 18) * k) / 17)
      const tan = frame(d, s).tan
      out.push([top, deckPt(d, s, HALF - 0.4, 0.8), tan])
    }
  }
  return out
}

if (import.meta.main) {
  const mast = new Part(), girders = new Part(), soffit = new Part(), staysLow = new Part(), staysD = new Part()

  leg(mast, 1)
  leg(mast, -1)
  portal(mast, B.road(0) - 2.4, 3.2)                       // the lower deck rests on it
  strut(mast, A.road(0) - 2.4, 2.6, 3.2)                   // the upper deck's strut
  {
    const z0 = BASE + 112, z1 = BASE + 115.5, a = Math.abs(legS(1, (z0 + z1) / 2))
    xBox(mast, -a, a, -2.2, 2.2, z0, z1)                   // the tie between the arms
  }

  for (const d of [A, B]) {
    sweepDeck(d, girders, soffit, steps(S_WEST, S_EAST, 7.5))
    pier(mast, d, S_WEST + 2)
    pier(mast, d, S_EAST - 2)
  }

  // Stays: the low model draws one per pair, every other pair, thick; the detail model every pair.
  for (const d of [A, B]) {
    const all = stays(d)
    all.forEach(([a, b], i) => { if (i % 2 === 0) rod(staysLow, a, b, 0.5, 3) })
    for (const [a, b, t] of all) for (const o of [-0.35, 0.35]) {
      rod(staysD, [a[0] + o * t[0], a[1] + o * t[1], a[2]], [b[0] + o * t[0], b[1] + o * t[1], b[2]], 0.17, 5)
    }
  }

  // Night: the mast and stays are floodlit from below; the deck's faces barely.
  const lit = (p: V3, n: V3) => (p[2] < BASE + 3 ? 0 : n[2] > 0.7 ? 0.45 : 0.9)
  const CONCRETE = { ...finish('concrete', 0xdad8d1), floodlight: lit }
  const DECK = { ...finish('concrete-deck', 0xe2e0d9), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.35) }
  const SOFFIT: Swatch = finish('concrete-soffit', 0xc3c2bc)
  const STAY = { ...finish('stay-yellow', 0xe3d264), floodlight: () => 0.85 }

  await writeBoth('sao-paulo-ponte-estaiada', 'Ponte Octávio Frias de Oliveira', [
    { part: mast, material: CONCRETE },
    { part: girders, material: DECK },
    { part: soffit, material: SOFFIT },
    { part: staysLow, material: STAY },
  ], [
    { part: mast, material: CONCRETE },
    { part: girders, material: DECK },
    { part: soffit, material: SOFFIT },
    { part: staysD, material: { ...STAY, doubleSided: true } },
  ], {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the decks\' crossing under the mast, on the river',
    bearing: 0, elevation: 0, mastBase: BASE, mastTop: TOP,
    roadwayAtMast: { upper: A.road(0), lower: B.road(0) },
    roadwayEnds: { upper: [A.road(S_WEST), A.road(S_EAST)], lower: [B.road(S_WEST), B.road(S_EAST)] },
  })
}
