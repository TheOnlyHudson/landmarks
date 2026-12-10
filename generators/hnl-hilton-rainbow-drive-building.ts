/**
 * Rainbow Drive building, Hilton Hawaiian Village, Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-hilton-rainbow-drive-building.ts
 *
 * One building of the resort; the shared frame, heights source, materials
 * and writer are in `hnl-hilton-kit.ts`. Coordinates below are in the resort
 * frame (bearing 332: +x ENE, +y NNW); the model's origin is the centroid of
 * way/1112158416, resort (-33.298, 113.095) = -157.8378553, 21.2837757.
 *
 * OSM: way/1112158416 (building=yes, no name), the low-rise on Rainbow Drive between the Lagoon Tower, the parking deck and the Grand Waikikian; it shares walls with all three.
 *
 * Heights: roof 11 (lidar, above ground).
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
 * Features: a flat-roofed low block; ground-floor windows in the detail model.
 *
 * Materials (2): hilton-sand walls, window.
 */
import { block, facade, WALL, writeHilton, type XY } from './hnl-hilton-kit'

const plan: XY[] = [[27.8, 130.8], [-14.1, 133.9], [-14.6, 126.2], [-23.4, 126.8], [-24, 116.8], [-34.7, 117.6], [-34.6, 120.3], [-42.1, 120.8], [-42, 122.9], [-41.3, 132.6], [-54.2, 133.6], [-62.5, 134.2], [-63.1, 124.7], [-63.4, 120.8], [-68.4, 121.1], [-70, 100.7], [-65.1, 100.2], [-66.4, 85.1], [-63.1, 84.7], [-58.3, 84.4], [-51.4, 83.8], [-50.5, 94.6], [-49.6, 106.3], [24.9, 99.8], [25.2, 104.2], [4.9, 105.8], [5.2, 109.6], [-0.9, 110.1], [0.4, 128.8], [7.3, 128.2], [7.5, 130.8], [27.7, 129.3]]

if (import.meta.main) await writeHilton({
  id: 'hnl-hilton-rainbow-drive-building',
  name: 'Rainbow Drive building',
  origin: [-33.298, 113.095],
  wall: WALL.sand,
  detail: true,
  build(P, { detail }) {
    block(P, plan, 0, 11)
    if (detail) facade(P.win, plan, 1.0, 10, { col: 4, gap: 1.2, rows: 1, sgap: 0.8, minLen: 8 })
  },
})
