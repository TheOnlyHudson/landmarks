/**
 * Rainbow Tower, Hilton Hawaiian Village, Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-hilton-rainbow-tower.ts
 *
 * One building of the resort; the shared frame, heights source, materials
 * and writer are in `hnl-hilton-kit.ts`. Coordinates below are in the resort
 * frame (bearing 332: +x ENE, +y NNW); the model's origin is the centroid of
 * way/497651726, resort (-157.4, -25.5) = -157.8382844, 21.2821421.
 *
 * OSM: tower way/497651726 (building=hotel, 35 levels), part way/61720210,
 * podium part way/469560071, and the one-storey lobby wing way/1112158428
 * (a separate outline sharing the tower's north-east corner walls; it is
 * the tower's ground-floor lobby, so it is drawn here).
 *
 * Heights (lidar, above ground): roof 84.6, roof cap 85.8, core penthouse
 * 94, podium 6.5, lobby wing 5.5. Slab 86 x 24 m on lidar.
 *
 * Photos (EVIDENCE):
 * - Edmund Garman, "Rainbow Tower Waikiki (16178632002).jpg", CC BY 2.0
 *   (aerial from the SW): https://commons.wikimedia.org/wiki/File:Rainbow_Tower_Waikiki_(16178632002).jpg
 * - w_lemay, "Hilton Hawaiian Village, Kalia Road, Waikiki", CC BY-SA 2.0
 *   (the WSW mosaic face-on): https://www.flickr.com/photos/59081381@N03/52270945470
 * - Daniel Ramirez, "The Hilton and its lagoon. (4559500103).jpg", CC BY 2.0
 * - Antonio Salsedo, "Hilton Hawaiian Village Rainbow Tower ... Ala Wai Boat
 *   Harbor ... 2006.jpg", CC BY 3.0 (from the W)
 * - Sullynyflhi, "Rainbow Tower.jpg", public domain (from the W)
 * - verygreen, "Hilton Hawaiian Village from sea, Rainbow tower - panoramio.jpg",
 *   CC BY-SA 3.0 (from the S)
 * - Bernard Spragg, "Hilton Waikiki Hawaii. (16545672009).jpg", CC0
 * - mandolin davis, "Waikiki", CC BY-SA 2.0 (night):
 *   https://www.flickr.com/photos/43546149@N00/497384892
 *
 * Features: the Rainbow mosaics on both end walls (identity); balcony bays
 * on the long faces with the core strip left solid; the overhanging roof cap;
 * the core penthouse at the east third; the podium and lobby wing.
 *
 * The mosaic (published: ~286 ft x 26 ft, ceramic tile, both ends): drawn
 * from the face-on photo, from just above the podium (6.8 m) to just under
 * the roof cap (83.8 m): one great arc of red-orange, yellow, green and blue
 * bands bowing to the viewer's left, on a red-orange ground, with a dark
 * confetti field in the top-left corner and inside the arc's upper part.
 * Drawn 12 m wide on the 24 m end wall (real ~8 m: widened 1.5x so it reads
 * at phone size); the same design on the ENE wall (only the WSW face was
 * seen face-on).
 *
 * Materials (6): hilton-tan walls (the tower is a warmer tan than its
 * neighbours), window, and the four mosaic colours. Night: windows glow;
 * the mosaic carries _FLOODLIGHT (it is floodlit, night photo).
 *
 * Estimated: storey grouping and bay widths (~3.9 m from photos); mosaic
 * proportions and band widths. Doubts: the north face is more generic than
 * the real one.
 */
import { block, facade, mosaic, onWall, rect, slab, walls, WALL, writeHilton, type XY } from './hnl-hilton-kit'

const podium: XY[] = [[-201.3, -30.1], [-182.2, -49], [-149.2, -49], [-142.4, -41.1], [-121.4, -41.3], [-121.4, -31.3]]
const lobby: XY[] = [[-85.5, -8.2], [-87.5, -7.7], [-104.9, -7.2], [-104.7, 4.1], [-136.4, 4.8], [-136.6, -7.3], [-109.8, -7.6], [-109.9, -13.9], [-91.7, -14.4], [-91.4, -14.5]]

if (import.meta.main) await writeHilton({
  id: 'hnl-hilton-rainbow-tower',
  name: 'Rainbow Tower',
  origin: [-157.4, -25.5],
  wall: WALL.tan,
  detail: true,
  build(P, L) {
    const { G, bay, PG, SG, detail } = L
    const x0 = -197, x1 = -111, y0 = -32, y1 = -8, top = 84.6
    block(P, podium, 0, 6.5)
    block(P, lobby, 0, 5.5)
    walls(P.wall, rect(x0, x1, y0, y1), 0, top)
    slab(P, rect(x0, x1, y0, y1), top, top + 1.2, 0.7)
    // the lift and stair core rises as a penthouse at the east third
    block(P, rect(-146, -131, -29, -11), top + 1.2, 94)
    // long faces: balconies in bays, the core strip solid
    facade(P.win, rect(x0, x1, y0, y1), 7, 83.5, {
      col: bay(3.9), gap: PG, rows: G(30), sgap: SG, minLen: 40, end: 1.5,
      skip: [[-147, -132, -40, 0]],
    })
    // end walls: a balcony column either side of the 8 m mosaic
    for (const [a, b] of [[[x0, y1], [x0, y0]], [[x1, y0], [x1, y1]]] as [XY, XY][]) {
      const Lw = 24, m0 = Lw / 2 - 6, m1 = Lw / 2 + 6
      const { P: W } = onWall(a, b)
      const h = (83.5 - 7) / G(30)
      for (const [sa, sb] of [[1.4, m0 - 0.7], [m1 + 0.7, Lw - 1.4]]) {
        const cols = detail ? 2 : 1, w = (sb - sa) / cols
        for (let c = 0; c < cols; c++) for (let j = 0; j < G(30); j++) {
          const za = 7 + j * h + 0.5, zb = 7 + (j + 1) * h - 0.5
          const s = sa + c * w + (c ? 0.3 : 0), e = sa + (c + 1) * w - (c < cols - 1 ? 0.3 : 0)
          P.win.quad(W(s, za, 0.05), W(e, za, 0.05), W(e, zb, 0.05), W(s, zb, 0.05))
        }
      }
      mosaic(P, a, b, m0, m1, 6.8, 83.8, detail ? 64 : 18, detail)
    }
    // ground-floor shop windows round the podium (detail only)
    if (detail) facade(P.win, podium, 1.0, 7.5, { col: 4, gap: 1.2, rows: 1, sgap: 0.8, minLen: 8 })
  },
})
