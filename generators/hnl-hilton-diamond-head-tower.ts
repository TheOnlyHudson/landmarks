/**
 * Diamond Head Tower, Hilton Hawaiian Village, Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-hilton-diamond-head-tower.ts
 *
 * One building of the resort; the shared frame, heights source, materials
 * and writer are in `hnl-hilton-kit.ts`. Coordinates below are in the resort
 * frame (bearing 332: +x ENE, +y NNW); the model's origin is the centroid of
 * way/496908763, resort (24.998, -121.104) = -157.8362991, 21.2821531.
 *
 * OSM: way/496908763 (building=hotel, 14 levels).
 *
 * Heights (lidar, above ground): roof 47.5, ocean-side terrace 36, base 6.5,
 * penthouses 52.
 *
 * Photos (EVIDENCE):
 * - verygreen, "Hilton Hawaiian Village from sea, Rainbow tower - panoramio.jpg",
 *   CC BY-SA 3.0 (from the S):
 *   https://commons.wikimedia.org/wiki/File:Hilton_Hawaiian_Village_from_sea,_Rainbow_tower_-_panoramio.jpg
 * - Edmund Garman, "Rainbow Tower Waikiki (16178632002).jpg", CC BY 2.0
 *   (aerial from the SW)
 * - Bernard Spragg, "Hilton Waikiki Hawaii. (16545672009).jpg", CC0
 *
 * Features: two 14-storey blocks joined by a lower link, the terraced ocean
 * side, the penthouses, balcony bays.
 *
 * Materials (2): hilton-sand walls, window.
 *
 * Doubts: the facades are generic balconied slabs (few close photos).
 */
import { block, facade, rect, WALL, writeHilton } from './hnl-hilton-kit'

if (import.meta.main) await writeHilton({
  id: 'hnl-hilton-diamond-head-tower',
  name: 'Diamond Head Tower',
  origin: [24.998, -121.104],
  wall: WALL.sand,
  detail: true,
  build(P, { G, bay3, PG, SG }) {
    block(P, rect(-14, 64, -140, -126), 0, 6.5)
    block(P, rect(-12, 64, -133, -126), 6.5, 36)
    const a = rect(-14, 29, -126, -108), b = rect(33, 63, -126, -108)
    block(P, a, 0, 47.5); block(P, b, 0, 47.5)
    block(P, rect(28, 34, -124, -110), 0, 36)
    block(P, rect(10, 19, -121, -106), 47.5, 52); block(P, rect(36, 41, -121, -110), 47.5, 52)
    facade(P.win, a, 8, 46.5, { col: bay3(4), gap: PG, rows: G(13), sgap: SG, minLen: 15 })
    facade(P.win, b, 8, 46.5, { col: bay3(4), gap: PG, rows: G(13), sgap: SG, minLen: 15 })
    facade(P.win, rect(-12, 64, -133, -126), 8, 35, { col: bay3(4), gap: PG, rows: G(9), sgap: SG, minLen: 30, skip: [[-20, 70, -129, -120]] })
  },
})
