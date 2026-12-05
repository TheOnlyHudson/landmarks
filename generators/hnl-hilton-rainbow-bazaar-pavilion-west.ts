/**
 * Rainbow Bazaar pavilion (west), Hilton Hawaiian Village, Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-hilton-rainbow-bazaar-pavilion-west.ts
 *
 * One building of the resort; the shared frame, heights source, materials
 * and writer are in `hnl-hilton-kit.ts`. Coordinates below are in the resort
 * frame (bearing 332: +x ENE, +y NNW); the model's origin is the centroid of
 * way/1112158440, resort (50.001, 21.303) = -157.8367308, 21.2833964.
 *
 * OSM: way/1112158440 (building=yes, no name), a restaurant pavilion (Hatsuhana in OSM) in the Rainbow Bazaar retail area (way/1112158443), south of the parking deck.
 *
 * Heights: roof 9.5 (lidar, above ground).
 *
 * Photos (EVIDENCE; no close view, so the form follows OSM, lidar and USGS
 * NAIP):
 * - Edmund Garman, "Rainbow Tower Waikiki (16178632002).jpg", CC BY 2.0
 *   (aerial from the SW):
 *   https://commons.wikimedia.org/wiki/File:Rainbow_Tower_Waikiki_(16178632002).jpg
 *
 * Features: a flat-roofed pavilion.
 *
 * Materials (1): hilton-sand walls.
 * No detail model: nothing finer to add that photos show.
 */
import { block, WALL, writeHilton, type XY } from './hnl-hilton-kit'

const plan: XY[] = [[40.3, 26.2], [39.7, 17.6], [59.7, 16.3], [60.2, 24.9]]

if (import.meta.main) await writeHilton({
  id: 'hnl-hilton-rainbow-bazaar-pavilion-west',
  name: 'Rainbow Bazaar pavilion (west)',
  origin: [50.001, 21.303],
  wall: WALL.sand,
  detail: false,
  build(P) {
    block(P, plan, 0, 9.5)
  },
})
