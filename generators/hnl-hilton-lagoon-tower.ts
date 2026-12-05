/**
 * Lagoon Tower, Hilton Hawaiian Village, Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-hilton-lagoon-tower.ts
 *
 * One building of the resort; the shared frame, heights source, materials
 * and writer are in `hnl-hilton-kit.ts`. Coordinates below are in the resort
 * frame (bearing 332: +x ENE, +y NNW); the model's origin is the centroid of
 * way/61720209, resort (-101.6, 92.105) = -157.8383417, 21.2833181.
 *
 * OSM: way/61720209 (building=hotel, 24 levels).
 *
 * Heights (lidar, above ground): roof 69.5, penthouse 73.
 *
 * Photos (EVIDENCE):
 * - Tony Hisgett, "Lagoon Tower Night (30551030651).jpg", CC BY 2.0:
 *   https://commons.wikimedia.org/wiki/File:Lagoon_Tower_Night_(30551030651).jpg
 * - Tony Hisgett, "Lagoon Waikiki Beach (30541908381).jpg" and "Lagoon
 *   Waikiki Beach 2 (30629813435).jpg", CC BY 2.0
 * - Daniel Ramirez, "The Hilton and its lagoon. (4559500103).jpg", CC BY 2.0
 *
 * Features: the slab, its penthouse, balcony bays.
 *
 * Materials (2): hilton-sand walls, window.
 *
 * Doubts: the facades are generic balconied slabs.
 */
import { block, facade, rect, WALL, writeHilton, type XY } from './hnl-hilton-kit'

const tower: XY[] = [[-138, 83.9], [-67, 77.5], [-66.4, 85.1], [-65.1, 100.2], [-70, 100.7], [-136.1, 106.7]]

if (import.meta.main) await writeHilton({
  id: 'hnl-hilton-lagoon-tower',
  name: 'Lagoon Tower',
  origin: [-101.6, 92.105],
  wall: WALL.sand,
  detail: true,
  build(P, { G, bay3, PG, SG }) {
    block(P, tower, 0, 69.5)
    block(P, rect(-90, -80, 86, 101), 69.5, 73)
    facade(P.win, tower, 6, 68.5, { col: bay3(3.8), gap: PG, rows: G(23), sgap: SG, minLen: 9 })
  },
})
