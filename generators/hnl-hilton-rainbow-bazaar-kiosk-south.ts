/**
 * Rainbow Bazaar kiosk (south), Hilton Hawaiian Village, Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-hilton-rainbow-bazaar-kiosk-south.ts
 *
 * One building of the resort; the shared frame, heights source, materials
 * and writer are in `hnl-hilton-kit.ts`. Coordinates below are in the resort
 * frame (bearing 332: +x ENE, +y NNW); the model's origin is the centroid of
 * way/1112158423, resort (-23.599, 5.397) = -157.8372853, 21.2829569.
 *
 * OSM: way/1112158423 (building=yes, no name), a kiosk in the Rainbow Bazaar retail area (way/1112158443).
 *
 * Heights: roof 5 (lidar, above ground).
 *
 * Photos (EVIDENCE; no close view, so the form follows OSM, lidar and USGS
 * NAIP):
 * - Edmund Garman, "Rainbow Tower Waikiki (16178632002).jpg", CC BY 2.0
 *   (aerial from the SW):
 *   https://commons.wikimedia.org/wiki/File:Rainbow_Tower_Waikiki_(16178632002).jpg
 *
 * Features: a flat-roofed one-storey kiosk.
 *
 * Materials (1): hilton-sand walls.
 * No detail model: nothing finer to add that photos show.
 */
import { block, WALL, writeHilton, type XY } from './hnl-hilton-kit'

const plan: XY[] = [[-32.5, 9.5], [-32.9, 2.4], [-14.7, 1.4], [-14.3, 8.4]]

if (import.meta.main) await writeHilton({
  id: 'hnl-hilton-rainbow-bazaar-kiosk-south',
  name: 'Rainbow Bazaar kiosk (south)',
  origin: [-23.599, 5.397],
  wall: WALL.sand,
  detail: false,
  build(P) {
    block(P, plan, 0, 5)
  },
})
