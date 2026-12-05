/**
 * Rainbow Bazaar south building, Hilton Hawaiian Village, Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-hilton-rainbow-bazaar-south.ts
 *
 * One building of the resort; the shared frame, heights source, materials
 * and writer are in `hnl-hilton-kit.ts`. Coordinates below are in the resort
 * frame (bearing 332: +x ENE, +y NNW); the model's origin is the centroid of
 * way/1112158439, resort (-6.502, -28.402) = -157.8369868, 21.2827596.
 *
 * OSM: way/1112158439 (building=yes, no name) at the south end of the Rainbow Bazaar retail area (way/1112158443).
 *
 * Heights: roof 8 (lidar, above ground).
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
 * Features: a flat-roofed low block; shop windows in the detail model.
 *
 * Materials (2): hilton-sand walls, window.
 */
import { block, facade, WALL, writeHilton, type XY } from './hnl-hilton-kit'

const plan: XY[] = [[-20.6, -22.1], [-20.6, -34.6], [7.7, -34.7], [7.6, -22.1]]

if (import.meta.main) await writeHilton({
  id: 'hnl-hilton-rainbow-bazaar-south',
  name: 'Rainbow Bazaar south building',
  origin: [-6.502, -28.402],
  wall: WALL.sand,
  detail: true,
  build(P, { detail }) {
    block(P, plan, 0, 8)
    if (detail) facade(P.win, plan, 1.0, 7.5, { col: 4, gap: 1.2, rows: 1, sgap: 0.8, minLen: 8 })
  },
})
