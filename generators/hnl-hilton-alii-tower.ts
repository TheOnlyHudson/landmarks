/**
 * Aliʻi Tower, Hilton Hawaiian Village, Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-hilton-alii-tower.ts
 *
 * One building of the resort; the shared frame, heights source, materials
 * and writer are in `hnl-hilton-kit.ts`. Coordinates below are in the resort
 * frame (bearing 332: +x ENE, +y NNW); the model's origin is the centroid of
 * way/1112158434, resort (-72.502, -121.598) = -157.8371268, 21.2817352.
 *
 * OSM: outline way/1112158434 (building=hotel, 14 levels), tower part
 * way/496908766 (L plan), podium part way/469560075, pool-deck part
 * way/1112158433.
 *
 * Heights (lidar, above ground): roof 47.5, penthouse 52, podium 8.5, pool
 * deck 5.
 *
 * Photos (EVIDENCE):
 * - Edmund Garman, "Rainbow Tower Waikiki (16178632002).jpg", CC BY 2.0
 *   (aerial from the SW):
 *   https://commons.wikimedia.org/wiki/File:Rainbow_Tower_Waikiki_(16178632002).jpg
 * - verygreen, "Hilton Hawaiian Village from sea, Rainbow tower - panoramio.jpg",
 *   CC BY-SA 3.0 (from the S)
 * - Bernard Spragg, "Hilton Waikiki Hawaii. (16545672009).jpg", CC0
 *
 * Features: the L-plan slab, the penthouse, balcony bays, the podium and
 * pool deck.
 *
 * Materials (2): hilton-sand walls, window.
 *
 * Doubts: the facades are generic balconied slabs (few close photos).
 */
import { block, facade, rect, WALL, writeHilton, type XY } from './hnl-hilton-kit'

const tower: XY[] = [[-82.2, -120.4], [-81.4, -142.9], [-19.2, -141], [-19.9, -123.4], [-49.6, -124.5], [-50.2, -111.3], [-49, -111.2], [-49.7, -93.7], [-89, -95.1], [-88.7, -102.8], [-88.4, -109.3], [-82.6, -109.1]]
const podium: XY[] = [[-88.7, -102.8], [-116.1, -103.7], [-115.4, -121.5], [-109.6, -121.1], [-82.2, -120.4], [-82.6, -109.1], [-88.4, -109.3]]
const pool: XY[] = [[-109.6, -121.1], [-108.8, -143.7], [-81.4, -142.9], [-82.2, -120.4]]

if (import.meta.main) await writeHilton({
  id: 'hnl-hilton-alii-tower',
  name: 'Aliʻi Tower',
  origin: [-72.502, -121.598],
  wall: WALL.sand,
  detail: true,
  build(P, { G, bay3, PG, SG, detail }) {
    block(P, podium, 0, 8.5)
    block(P, pool, 0, 5)
    block(P, tower, 0, 47.5)
    block(P, rect(-82, -66, -119, -112), 47.5, 52)
    facade(P.win, tower, 9, 46.5, { col: bay3(4), gap: PG, rows: G(13), sgap: SG, minLen: 9 })
    // ground-floor shop windows round the podium (detail only)
    if (detail) facade(P.win, podium, 1.0, 7.5, { col: 4, gap: 1.2, rows: 1, sgap: 0.8, minLen: 8 })
  },
})
