/**
 * Kalia Tower, Hilton Hawaiian Village, Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-hilton-kalia-tower.ts
 *
 * One building of the resort; the shared frame, heights source, materials
 * and writer are in `hnl-hilton-kit.ts`. Coordinates below are in the resort
 * frame (bearing 332: +x ENE, +y NNW); the model's origin is the centroid of
 * way/61720207, resort (126.198, 49.804) = -157.8362112, 21.2839475.
 *
 * OSM: outline way/61720207 (building=hotel), tower part way/1112158413,
 * six-storey wing part way/496908767.
 *
 * Heights (lidar, above ground): roof 87, penthouse 93, wing 24.
 *
 * Photos (EVIDENCE):
 * - Edmund Garman, "Rainbow Tower Waikiki (16178632002).jpg", CC BY 2.0
 *   (aerial from the SW):
 *   https://commons.wikimedia.org/wiki/File:Rainbow_Tower_Waikiki_(16178632002).jpg
 * - Bernard Spragg, "Hilton Waikiki Hawaii. (16545672009).jpg", CC0
 * - verygreen, "Hilton Hawaiian Village from sea, Rainbow tower - panoramio.jpg",
 *   CC BY-SA 3.0 (from the S)
 *
 * Features: the stepped tower plan, its penthouse, balcony bays, the wing.
 *
 * Materials (2): hilton-white walls (the Kalia is whiter than its
 * neighbours), window.
 *
 * Doubts: the facades are generic balconied slabs (few close photos).
 */
import { block, facade, rect, WALL, writeHilton, type XY } from './hnl-hilton-kit'

const tower: XY[] = [[115.6, 33.6], [113.6, 14.6], [135.5, 12.2], [136.6, 22.4], [146, 21.4], [150.8, 68], [139.6, 69.2], [141, 82.6], [120.8, 84.7], [120.2, 78.4]]
const wing: XY[] = [[101.3, 35], [104.7, 34.7], [109.6, 34.3], [115.6, 33.6], [120.2, 78.4], [114.6, 79], [108.9, 79.5], [105.1, 79.9]]

if (import.meta.main) await writeHilton({
  id: 'hnl-hilton-kalia-tower',
  name: 'Kalia Tower',
  origin: [126.198, 49.804],
  wall: WALL.white,
  detail: true,
  build(P, { G, bay3, PG, SG }) {
    block(P, wing, 0, 24)
    facade(P.win, wing, 4, 23, { col: bay3(4), gap: PG, rows: G(6), sgap: SG, minLen: 30 })
    block(P, tower, 0, 87)
    block(P, rect(134, 146, 36, 51), 87, 93)
    facade(P.win, tower, 8, 86, { col: bay3(3.8), gap: PG, rows: G(25), sgap: SG, minLen: 9 })
  },
})
