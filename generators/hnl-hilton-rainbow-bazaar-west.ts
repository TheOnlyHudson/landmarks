/**
 * Rainbow Bazaar west building, Hilton Hawaiian Village, Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-hilton-rainbow-bazaar-west.ts
 *
 * One building of the resort; the shared frame, heights source, materials
 * and writer are in `hnl-hilton-kit.ts`. Coordinates below are in the resort
 * frame (bearing 332: +x ENE, +y NNW); the model's origin is the centroid of
 * way/1112158422, resort (-37.602, 23.801) = -157.8374878, 21.2830444.
 *
 * OSM: way/1112158422 (building=yes, no name) inside the Rainbow Bazaar retail area (way/1112158443); restaurants in OSM: Lappert’s, Fresco, Round Table Pizza, CJ’s Deli. Its north wall is shared with the parking deck.
 *
 * Heights: roof 10 (lidar, above ground).
 *
 * Photos (EVIDENCE; no close view, so the form follows OSM, lidar and USGS
 * NAIP):
 * - Edmund Garman, "Rainbow Tower Waikiki (16178632002).jpg", CC BY 2.0
 *   (aerial from the SW):
 *   https://commons.wikimedia.org/wiki/File:Rainbow_Tower_Waikiki_(16178632002).jpg
 * - Janine from Mililani, "Hilton hawaiian village.jpg", CC BY 2.0 (the
 *   resort's low roofs from above):
 *   https://commons.wikimedia.org/wiki/File:Hilton_hawaiian_village.jpg
 *
 * Features: a flat-roofed L-plan low block; shop windows in the detail model.
 *
 * Materials (2): hilton-sand walls, window.
 */
import { block, facade, WALL, writeHilton, type XY } from './hnl-hilton-kit'

const plan: XY[] = [[-55.5, 37.3], [-58.2, 8.2], [-36.1, 6.1], [-34.4, 24.3], [-6.8, 21.6], [-5.8, 32.4]]

if (import.meta.main) await writeHilton({
  id: 'hnl-hilton-rainbow-bazaar-west',
  name: 'Rainbow Bazaar west building',
  origin: [-37.602, 23.801],
  wall: WALL.sand,
  detail: true,
  build(P, { detail }) {
    block(P, plan, 0, 10)
    if (detail) facade(P.win, plan, 1.0, 9, { col: 4, gap: 1.2, rows: 1, sgap: 0.8, minLen: 8 })
  },
})
