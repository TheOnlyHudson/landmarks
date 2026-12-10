/**
 * Grand Lobby, Hilton Hawaiian Village, Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-hilton-grand-lobby.ts
 *
 * One building of the resort; the shared frame, heights source, materials
 * and writer are in `hnl-hilton-kit.ts`. Coordinates below are in the resort
 * frame (bearing 332: +x ENE, +y NNW); the model's origin is the centroid of
 * way/61720481, resort (-54.394, -42.999) = -157.8373284, 21.2824397.
 *
 * OSM: way/61720481 (building=hotel, 2 levels, "Hilton Hawaiian Village
 * Grand Lobby").
 *
 * Heights: walls 6 (lidar eaves), hipped terracotta roofs at ~30% pitch.
 *
 * Photos (EVIDENCE):
 * - Janine from Mililani, "Hilton hawaiian village.jpg", CC BY 2.0 (the
 *   Grand Lobby's terracotta hipped roofs from above):
 *   https://commons.wikimedia.org/wiki/File:Hilton_hawaiian_village.jpg
 * - Edmund Garman, "Rainbow Tower Waikiki (16178632002).jpg", CC BY 2.0
 *   (aerial from the SW)
 *
 * Features: five pavilions under terracotta hipped roofs, fitted to the OSM
 * outline in a frame turned 43 degrees.
 *
 * Materials (2): hilton-sand walls, rainbow-orange for the terracotta roofs.
 * No detail model: nothing finer to add that photos show.
 *
 * Estimated: the pavilion split and the hip pitch.
 */
import { hip, orect, walls, WALL, writeHilton } from './hnl-hilton-kit'

/** The pavilions, as rectangles in a frame turned 43 degrees. */
const pavilions: [number, number, number, number][] = [[-93.7, -60.3, -25.7, 0.6], [-60.3, -43.6, -33.7, 3.8], [-92.7, -60.3, 0.6, 14.5], [-84.9, -48, 14.5, 36.6], [-83.5, -67, 36.6, 52]]

if (import.meta.main) await writeHilton({
  id: 'hnl-hilton-grand-lobby',
  name: 'Grand Lobby',
  origin: [-54.394, -42.999],
  wall: WALL.sand,
  detail: false,
  build(P) {
    for (const [r0, r1, s0, s1] of pavilions) {
      walls(P.wall, orect(r0, r1, s0, s1, 43), 0, 6)
      hip(P.red, r0, r1, s0, s1, 43, 6, Math.min(r1 - r0, s1 - s0) * 0.3, 1.0)
    }
  },
})
