/**
 * Ala Moana Boulevard shops, Hilton Hawaiian Village, Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-hilton-ala-moana-shops.ts
 *
 * One building of the resort; the shared frame, heights source, materials
 * and writer are in `hnl-hilton-kit.ts`. Coordinates below are in the resort
 * frame (bearing 332: +x ENE, +y NNW); the model's origin is the centroid of
 * way/1112158414, resort (78.599, 115.3) = -157.8369128, 21.2842684.
 *
 * OSM: way/1112158414 (building=yes, no name), the shops on Ala Moana Boulevard east of the Grand Waikikian (Kobe, Sacred Art Tattoo, ABC in OSM).
 *
 * Heights: roof 8 (lidar, above ground).
 *
 * Photos (EVIDENCE; no close view, so the form follows OSM, lidar and USGS
 * NAIP):
 * - Edmund Garman, "Rainbow Tower Waikiki (16178632002).jpg", CC BY 2.0
 *   (aerial from the SW):
 *   https://commons.wikimedia.org/wiki/File:Rainbow_Tower_Waikiki_(16178632002).jpg
 *
 * Features: a flat-roofed low block; shop windows in the detail model.
 *
 * Materials (2): hilton-sand walls, window.
 */
import { block, facade, WALL, writeHilton, type XY } from './hnl-hilton-kit'

const plan: XY[] = [[91.2, 100.5], [92.5, 122.9], [81.6, 127.9], [66.8, 128.8], [65.3, 102.4], [74.2, 101.8], [74.5, 107.7], [83.9, 107.2], [83.5, 101]]

if (import.meta.main) await writeHilton({
  id: 'hnl-hilton-ala-moana-shops',
  name: 'Ala Moana Boulevard shops',
  origin: [78.599, 115.3],
  wall: WALL.sand,
  detail: true,
  build(P, { detail }) {
    block(P, plan, 0, 8)
    if (detail) facade(P.win, plan, 1.0, 7.5, { col: 4, gap: 1.2, rows: 1, sgap: 0.8, minLen: 8 })
  },
})
