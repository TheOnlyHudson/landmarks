/**
 * Tapa Tower, Hilton Hawaiian Village, Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-hilton-tapa-tower.ts
 *
 * One building of the resort; the shared frame, heights source, materials
 * and writer are in `hnl-hilton-kit.ts`. Coordinates below are in the resort
 * frame (bearing 332: +x ENE, +y NNW); the model's origin is the centroid of
 * way/49342862, resort (88.699, -53.199) = -157.8360642, 21.2829658.
 *
 * OSM: outline way/49342862 (building=hotel, 34 levels), tower part
 * way/162197168, Tapa Conference Center part way/1112158437.
 *
 * Heights (lidar, above ground): conference podium 16.5, roof 106-108,
 * penthouse 113.5, west mast 150 (lidar spike; OSM tower node 152.4).
 * The slab and its east cross-wing follow the lidar roofs: OSM's tower
 * outline sits ~6 m north of them (traced from leaning imagery).
 *
 * Photos (EVIDENCE):
 * - Jason Trbovich, "Hilton Tapa Tower, Honolulu, Hawaii 01.jpg", CC BY 2.0:
 *   https://commons.wikimedia.org/wiki/File:Hilton_Tapa_Tower,_Honolulu,_Hawaii_01.jpg
 * - Edmund Garman, "Rainbow Tower Waikiki (16178632002).jpg", CC BY 2.0
 *   (aerial from the SW, the Tapa behind)
 * - Bernard Spragg, "Hilton Waikiki Hawaii. (16545672009).jpg", CC0
 * - verygreen, "Hilton Hawaiian Village from sea, Rainbow tower - panoramio.jpg",
 *   CC BY-SA 3.0 (from the S)
 *
 * Features: the T plan (slab and east cross-wing), balcony bays, the solid
 * west end wall (its relief panels), the penthouse, the two red-and-white
 * antenna masts, the conference podium.
 *
 * Materials (3): hilton-white walls (the Tapa is whiter than its
 * neighbours), window, rainbow-orange mast bands.
 *
 * Estimated: the second mast (at OSM's tower node, ~138 m: two masts in
 * photos, only one in lidar); storey grouping and bay widths (~3.8 m).
 */
import { block, facade, flat, rect, walls, WALL, writeHilton, type XY } from './hnl-hilton-kit'

const conference: XY[] = [[96.8, -60.9], [62, -62.3], [61.6, -54.4], [51.4, -54.8], [53.3, -89.7], [63, -89.4], [63.3, -97.6], [71.3, -97.3], [70.8, -83.3], [142.1, -81], [141.2, -59.4], [148, -59.1], [146.7, -27.1], [95.2, -29.3]]

if (import.meta.main) await writeHilton({
  id: 'hnl-hilton-tapa-tower',
  name: 'Tapa Tower',
  origin: [88.699, -53.199],
  wall: WALL.white,
  detail: true,
  build(P, { G, bay, PG, SG, detail }) {
    const slabR = rect(16, 92, -61, -38), wing = rect(55, 92, -67, -30)
    block(P, conference, 0, 16.5)
    for (const r of [slabR, wing]) walls(P.wall, r, 16.5, 106)
    const plan: XY[] = [[16, -61], [55, -61], [55, -67], [92, -67], [92, -30], [55, -30], [55, -38], [16, -38]]
    block(P, plan, 106, 108, 0.4)
    block(P, rect(34, 60, -54, -42), 108, 113.5)
    // balconies on the long faces; the west end wall is solid (its relief panels)
    facade(P.win, plan, 18, 104, { col: bay(3.8), gap: PG, rows: G(32), sgap: SG, minLen: 9, end: 1.4, skip: [[10, 20, -70, -30]] })
    // the antenna masts: lidar's 150 m mast at the west end, OSM's tower node east
    for (const [x, y, h] of [[24, -59, 150], [76, -56, 138]]) {
      const n = detail ? 8 : 4, w = detail ? 0.7 : 1.1
      for (let i = 0; i < n; i++) {
        const za = 108 + ((h - 108) * i) / n, zb = 108 + ((h - 108) * (i + 1)) / n
        const p = i % 2 ? P.wall : P.red
        walls(p, rect(x - w, x + w, y - w, y + w), za, zb)
      }
      flat(P.red, rect(x - w, x + w, y - w, y + w), h)
    }
  },
})
