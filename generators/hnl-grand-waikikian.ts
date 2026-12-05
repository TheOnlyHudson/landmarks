/**
 * The Grand Waikikian by Hilton Grand Vacations, Hilton Hawaiian Village,
 * Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-grand-waikikian.ts
 *
 * One building of the resort; the shared frame, heights source, materials
 * and writer are in `hnl-hilton-kit.ts`. Coordinates below are in the resort
 * frame (bearing 332: +x ENE, +y NNW); the model's origin is the centroid of
 * way/61720213, resort (33.898, 115.299) = -157.8372933, 21.2840786.
 *
 * OSM: way/61720213 (building=hotel, 32 levels, Wikidata Q111393285).
 *
 * Heights (lidar, above ground): walls 104, crown to 111-112.
 *
 * Photos (EVIDENCE):
 * - Tony Hisgett, "Grand Waikikian by Hilton (29913073614).jpg", CC BY 2.0:
 *   https://commons.wikimedia.org/wiki/File:Grand_Waikikian_by_Hilton_(29913073614).jpg
 * - Tony Hisgett, "Lagoon Waikiki Beach (30541908381).jpg" and "Lagoon
 *   Waikiki Beach 2 (30629813435).jpg", CC BY 2.0
 *
 * Features: the eaved green hipped crown with its lantern, the central
 * balcony stacks.
 *
 * Materials (3): hilton-sand walls, window, rainbow-green for the crown.
 *
 * Doubts: the real tower has a brown crown band under the green roof, not
 * drawn.
 */
import { facade, hip, rect, slab, walls, WALL, writeHilton, type XY } from './hnl-hilton-kit'

const tower: XY[] = [[27.8, 130.8], [27.7, 129.3], [7.5, 130.8], [7.3, 128.2], [0.4, 128.8], [-0.9, 110.1], [5.2, 109.6], [4.9, 105.8], [25.2, 104.2], [24.9, 99.8], [61, 96.6], [61.8, 108.4], [64.6, 108.2], [65.4, 119.9], [62.8, 120.1], [63.3, 128.4]]

if (import.meta.main) await writeHilton({
  id: 'hnl-grand-waikikian',
  name: 'The Grand Waikikian',
  origin: [33.898, 115.299],
  wall: WALL.sand,
  detail: true,
  build(P, { G, bay, PG, SG }) {
    walls(P.wall, tower, 0, 104)
    const crown = rect(-1, 65, 97, 131)
    slab(P, crown, 104, 105.5, 1.4, P.green)
    hip(P.green, -1, 65, 97, 131, 0, 105.5, 5.5, 0)
    hip(P.green, 27, 37, 109, 119, 0, 109.5, 3.5, 0.4)
    facade(P.win, tower, 20, 102, { col: bay(3.6), gap: PG, rows: G(34), sgap: SG, minLen: 9, centre: 0.45 })
  },
})
