/**
 * White Beach Chapel, Hilton Hawaiian Village, Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-hilton-white-beach-chapel.ts
 *
 * One building of the resort; the shared frame, heights source, materials
 * and writer are in `hnl-hilton-kit.ts`. Coordinates below are in the resort
 * frame (bearing 332: +x ENE, +y NNW); the model's origin is the centroid of
 * way/1112158420, resort (-170.902, 134.702) = -157.8391244, 21.283364.
 *
 * OSM: way/1112158420 (building=yes, "White Beach Chapel").
 *
 * Heights: walls 5, hipped roof rising 3 (lidar).
 *
 * Photos (EVIDENCE; no close view, so the form follows OSM, lidar and USGS
 * NAIP):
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
  id: 'hnl-hilton-white-beach-chapel',
  name: 'White Beach Chapel',
  origin: [-170.902, 134.702],
  wall: WALL.sand,
  detail: false,
  build(P) {
    walls(P.wall, rect(-191, -150, 129, 140), 0, 5)
    hip(P.red, -191, -150, 129, 140, 0, 5, 3, 0.8)
  },
})
