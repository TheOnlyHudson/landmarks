/**
 * Hilton Hawaiian Village Parking, Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-hilton-parking.ts
 *
 * One building of the resort; the shared frame, heights source, materials
 * and writer are in `hnl-hilton-kit.ts`. Coordinates below are in the resort
 * frame (bearing 332: +x ENE, +y NNW); the model's origin is the centroid of
 * way/61720208, resort (25.399, 64.803) = -157.8371371, 21.2836393.
 *
 * OSM: way/61720208 (building=parking, 6 levels; the Mid-Pacific Conference
 * Center node sits inside it).
 *
 * Heights (lidar, above ground): 23.5.
 *
 * Photos (EVIDENCE):
 * - Edmund Garman, "Rainbow Tower Waikiki (16178632002).jpg", CC BY 2.0
 *   (aerial from the SW):
 *   https://commons.wikimedia.org/wiki/File:Rainbow_Tower_Waikiki_(16178632002).jpg
 * - Bernard Spragg, "Hilton Waikiki Hawaii. (16545672009).jpg", CC0
 *
 * Features: the deck and its rows of openings (two bands in the low model,
 * one per level in the detail).
 *
 * Materials (2): hilton-sand walls, window (the openings).
 */
import { block, facade, WALL, writeHilton, type XY } from './hnl-hilton-kit'

const deck: XY[] = [[-50.5, 94.6], [-51.4, 83.8], [-55.5, 37.3], [-5.8, 32.4], [87.7, 24.5], [100.4, 23.4], [101.3, 35], [105.1, 79.9], [105.7, 87.7], [106.1, 92.7], [61, 96.6], [24.9, 99.8], [-49.6, 106.3]]

if (import.meta.main) await writeHilton({
  id: 'hnl-hilton-parking',
  name: 'Hilton Hawaiian Village Parking',
  origin: [25.399, 64.803],
  wall: WALL.sand,
  detail: true,
  build(P, { detail }) {
    block(P, deck, 0, 23.5)
    facade(P.win, deck, 2.5, 22.5, { col: detail ? 9 : 24, gap: 2, rows: detail ? 6 : 2, sgap: detail ? 1.6 : 3, minLen: 15 })
  },
})
