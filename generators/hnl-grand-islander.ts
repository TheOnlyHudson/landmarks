/**
 * The Grand Islander by Hilton Grand Vacations, Hilton Hawaiian Village,
 * Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-grand-islander.ts
 *
 * One building of the resort; the shared frame, heights source, materials
 * and writer are in `hnl-hilton-kit.ts`. Coordinates below are in the resort
 * frame (bearing 332: +x ENE, +y NNW); the model's origin is the centroid of
 * way/1112158435, resort (110.796, -99.599) = -157.8356661, 21.2826891.
 *
 * OSM: outline way/1112158435 (building=hotel, 40 levels, Wikidata
 * Q111395368), tower part way/1112158436, and the two-level base part
 * relation/14871014 (outer way/1112158465 round the tower part; missing
 * from the combined resort model's list, found by tools/overlap.ts).
 *
 * Heights (lidar, above ground; the survey includes the 2017 tower): base
 * 17, west block 105, east block 109, plus 1.2 m roof caps (OSM's 120 is too
 * high). The towers follow the lidar roofs: OSM's outline sits ~6 m north
 * of them (traced from leaning imagery). The base keeps OSM's ring, its west
 * and north edges shared with the Tapa Tower's conference podium.
 *
 * Photos (EVIDENCE):
 * - The Eloquent Peasant, "Grand Islander tower in the Hilton Hawaiian Village
 *   Waikīkī Beach Resort 02.jpg", CC BY-SA 4.0 (from the NE):
 *   https://commons.wikimedia.org/wiki/File:Grand_Islander_tower_in_the_Hilton_Hawaiian_Village_Waik%C4%ABk%C4%AB_Beach_Resort_02.jpg
 * - Bernard Spragg, "Hilton Waikiki Hawaii. (16545672009).jpg", CC0
 * - verygreen, "Hilton Hawaiian Village from sea, Rainbow tower - panoramio.jpg",
 *   CC BY-SA 3.0 (from the S)
 *
 * Features: the stepped top (east block 4 m higher), balcony bays in threes,
 * the teal glass stair halls full height on both long faces, the white
 * trellis arcs over the crown.
 *
 * Materials (3): hilton-pink walls (the Grand Islander is pinker than its
 * neighbours), window, rainbow-blue for the teal glass.
 *
 * Estimated: trellis arc size; bay widths (~3.6 m).
 */
import { block, facade, rect, slab, walls, WALL, writeHilton, type XY } from './hnl-hilton-kit'

const base: XY[] = [[70.8, -83.3], [71.3, -97.3], [71.2, -114], [98.8, -113.7], [99.6, -120.8], [143, -116.7], [147.4, -115.4], [149.3, -112.7], [147, -82.7], [142.1, -81]]

if (import.meta.main) await writeHilton({
  id: 'hnl-grand-islander',
  name: 'The Grand Islander',
  origin: [110.796, -99.599],
  wall: WALL.pink,
  detail: true,
  build(P, { G, bay3, PG, SG, detail }) {
    block(P, base, 0, 17)
    const w = rect(76, 100, -116.8, -92), e = rect(100, 146, -117.5, -90)
    walls(P.wall, w, 17, 105); walls(P.wall, e, 17, 109)
    slab(P, w, 105, 106.2, 0.9); slab(P, e, 109, 110.2, 0.9)
    facade(P.win, w, 19, 104, { col: bay3(3.6), gap: PG, rows: G(30), sgap: SG, minLen: 9, skip: [[86.2, 89.8, -125, -80], [122.2, 125.8, -125, -80]] })
    facade(P.win, e, 19, 108, { col: bay3(3.6), gap: PG, rows: G(31), sgap: SG, minLen: 9, skip: [[86.2, 89.8, -125, -80], [122.2, 125.8, -125, -80]] })
    // the teal glass stair halls, full height on the long faces
    for (const [x, yn, top] of [[88, -92, 104], [124, -90, 108]]) {
      const ys = x < 100 ? -116.86 : -117.56
      P.blue.quad([x + 1.6, yn + 0.06, 18], [x - 1.6, yn + 0.06, 18], [x - 1.6, yn + 0.06, top], [x + 1.6, yn + 0.06, top])
      P.blue.quad([x - 1.6, ys, 18], [x + 1.6, ys, 18], [x + 1.6, ys, top], [x - 1.6, ys, top])
    }
    // the white trellis arcs over the crown
    const arcs = detail ? [80, 88, 96, 104, 112, 120, 128, 136, 142] : [82, 98, 114, 130, 142]
    for (const x of arcs) {
      const z = x < 100 ? 106.2 : 110.2, seg = detail ? 6 : 3
      for (let i = 0; i < seg; i++) {
        const t0 = (i / seg) * Math.PI, t1 = ((i + 1) / seg) * Math.PI
        const yA = -104 - 12 * Math.cos(t0), yB = -104 - 12 * Math.cos(t1)
        const zA = z + 4 * Math.sin(t0), zB = z + 4 * Math.sin(t1)
        walls(P.wall, rect(x - 0.6, x + 0.6, Math.min(yA, yB), Math.max(yA, yB)), Math.min(zA, zB), Math.max(zA, zB) + 0.6)
      }
    }
  },
})
