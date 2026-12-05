/**
 * AKALA Chapel & Gazebo, Hilton Hawaiian Village, Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-hilton-akala-chapel.ts
 *
 * One building of the resort; the shared frame, heights source, materials
 * and writer are in `hnl-hilton-kit.ts`. Coordinates below are in the resort
 * frame (bearing 332: +x ENE, +y NNW); the model's origin is the centroid of
 * way/1112158438, resort (4.099, -73.6) = -157.836692, 21.2824437.
 *
 * OSM: way/1112158438 (building=church, "AKALA Chapel & Gazebo").
 *
 * Heights: walls 6, hipped roof rising 5 (lidar).
 *
 * Photos (EVIDENCE; no close view, so the form follows OSM, lidar and USGS
 * NAIP):
 * - Janine from Mililani, "Hilton hawaiian village.jpg", CC BY 2.0 (the
 *   resort's low roofs from above):
 *   https://commons.wikimedia.org/wiki/File:Hilton_hawaiian_village.jpg
 * - Edmund Garman, "Rainbow Tower Waikiki (16178632002).jpg", CC BY 2.0
 *   (aerial from the SW):
 *   https://commons.wikimedia.org/wiki/File:Rainbow_Tower_Waikiki_(16178632002).jpg
 *
 * Features: walls under a terracotta hipped roof.
 *
 * Materials (2): hilton-sand walls, rainbow-orange for the terracotta roof.
 * No detail model: nothing finer to add that photos show.
 *
 * Estimated: the roof pitch; the plan is a rectangle fitted to the OSM outline.
 */
import { hip, rect, walls, WALL, writeHilton } from './hnl-hilton-kit'

if (import.meta.main) await writeHilton({
  id: 'hnl-hilton-akala-chapel',
  name: 'AKALA Chapel & Gazebo',
  origin: [4.099, -73.6],
  wall: WALL.sand,
  detail: false,
  build(P) {
    walls(P.wall, rect(-6, 17, -84, -66), 0, 6)
    hip(P.red, -6, 17, -84, -66, 0, 6, 5, 0.8)
  },
})
