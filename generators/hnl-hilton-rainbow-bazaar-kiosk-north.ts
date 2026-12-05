/**
 * Rainbow Bazaar kiosk (north), Hilton Hawaiian Village, Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-hilton-rainbow-bazaar-kiosk-north.ts
 *
 * One building of the resort; the shared frame, heights source, materials
 * and writer are in `hnl-hilton-kit.ts`. Coordinates below are in the resort
 * frame (bearing 332: +x ENE, +y NNW); the model's origin is the centroid of
 * way/1112158424, resort (-17.605, 15.697) = -157.8372809, 21.2830646.
 *
 * OSM: way/1112158424 (building=yes, no name), a kiosk in the Rainbow Bazaar retail area (way/1112158443).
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

const plan: XY[] = [[-22.6, 20.7], [-23.2, 11.5], [-12.5, 10.7], [-11.9, 19.9]]

if (import.meta.main) await writeHilton({
  id: 'hnl-hilton-rainbow-bazaar-kiosk-north',
  name: 'Rainbow Bazaar kiosk (north)',
  origin: [-17.605, 15.697],
  wall: WALL.sand,
  detail: false,
  build(P) {
    block(P, plan, 0, 5)
  },
})
