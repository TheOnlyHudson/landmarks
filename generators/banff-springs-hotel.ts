/**
 * Fairmont Banff Springs, Banff (Bruce Price 1888; the central tower by
 * Walter S. Painter 1911-1914; the north and south wings by John W. Orrock
 * 1926-1928; Scottish baronial château) — original procedural geometry,
 * CC0-1.0.
 * bun generators/banff-springs-hotel.ts
 *
 * Writes models/banff-springs-hotel.glb (low) and .detail.glb (zoom 16),
 * with the château kit in victoria-fairmont-empress.ts.
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground at
 * the anchor. Bearing 331: the main range (OSM way/24823886) runs at
 * 151/331, so model +y runs along it to the north-north-west and the west
 * front faces model west (compass 241), over the Bow valley. Anchor
 * -115.5615598, 51.164127: the outline's area centroid.
 *
 * Identity (photos below):
 *  1. The tall central tower (eleven storeys) with a very steep hipped roof
 *     rising above everything, corner turrets with copper cones (DXR south,
 *     Adam Bishop).
 *  2. The long north and south wings either side, eight storeys, with
 *     steep roofs carrying rows of dormers and stepped gables, and taller end
 *     pavilions with steep pyramidal roofs (DXR west and north, Ron
 *     Cogswell).
 *  3. Dark brown-grey Rundle stone walls with pale limestone bands, dark
 *     copper roofs, and the round two-storey drum on the west front.
 *  4. Lower wings and halls stepping down the slope to the south and east.
 *
 * Plan: OSM has the whole complex as one outline (138 vertices) with no
 * parts; it is decomposed into thirteen blocks in this frame (listed in
 * SPECS below) read from the outline and the photos: the tower x -38..-14,
 * y 28..56; the wings x -40..-20; the lower east range to x 7.5; the arm to
 * x 41; the south links, halls and wings to y -150. Under them the whole
 * OSM outline (simplified to 1.2 m) is drawn as one continuous lower mass
 * 13 m above its own ground, so the blocks join into one building.
 *
 * Ground. The hotel stands on a bench above the Bow; the map's terrain
 * (Mapterhorn) falls about 15 m across the footprint, from the main range
 * to the east wing. Each block stands on its own ground: its storeys,
 * bands and windows start at the drawn terrain under its centre (the table
 * below, from tools/terrain.ts grid at 10 m), its walls run down to y = 0
 * so they sink into the slope. Elevation 0.
 *
 * Heights. No lidar; OSM has none. Published: 59.5 m and eleven storeys for
 * the tower (Wikipedia; read as from the tower's own ground). Photo-scaled
 * from DXR's south and west views with eleven storeys at 3.6 m: tower walls
 * 46 m and a pointed hipped roof 21 m above its ground (about 1/3 to 1/2
 * of the wall, as on Adam Bishop's photo); wings 29 + 13; pavilions 32-35
 * + 16-17; east range 24 + 11; the lower wings 12-20 + 4-8. Every hip is
 * pitched so it closes to a point or a full ridge. Tall gabled dormers on
 * the big blocks, copper-coned bartizans at every corner of the tower,
 * pavilions and wings. Estimated: every
 * block's extent behind the photographed fronts, dormer and chimney counts.
 *
 * Colour, from daylight photos pulled to the palette: Rundle stone a dark
 * chocolate brown #6f5a4c, limestone bands #d8cdb8, roofs dark grey-green
 * copper #56615e, turret cones copper #6f8a80. Night: lightly floodlit walls, windows glow.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Fairmont Banff Springs Hotel, west view 20240820 1.jpg, south view
 *    20240820 2.jpg, north view 20240821 1.jpg, DXR, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Fairmont_Banff_Springs_Hotel,_west_view_20240820_1.jpg
 *  - Banff Springs Hotel tower.jpg, Adam Bishop, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Banff_Springs_Hotel_tower.jpg
 *  - Banff Springs Fairmont -- Banff, Alberta, Canada September 2019, Ron
 *    Cogswell, CC BY 2.0
 *  - Banff Springs Hotel - Fall 2013-1/2.jpg, James Levy, CC BY-SA 3.0
 *  - Banff Springs Hotel 2017.jpg, Stephen Swift, CC BY-SA 4.0
 * OSM way/24823886 and the entrance canopy way/1323284979 (ODbL). Facts:
 * Wikipedia "Banff Springs Hotel". No look-only sources. No commercial
 * imagery.
 *
 * Doubts: the decomposition of a single OSM outline into blocks is an
 * interpretation of the photos; the east and south service wings are seen
 * only from far away; all heights are photo-scaled; Mapterhorn is coarse
 * on this steep site, so the downhill wings' storey bases are approximate.
 *
 * Windows (rework): every pane is placed here, not by the kit's block(),
 * and drawn only where it sits 0.06 m off its own wall and clear of every
 * other solid (the blocks with their bands, cornices and roofs, the corner
 * turrets, the lower mass, the drum), sampled every 0.15 m down the pane
 * from 0.005 to 0.36 m off the wall, and above the drawn ground. Before,
 * panes were buried in the lower mass and in neighbouring blocks, crossed
 * the bands and the eaves (the low model's 7.4 m panels ran up into the
 * roof), lay a few cm off or behind other walls (flicker), stepped up the
 * slope along the lower mass's walls, and on the drum stood 0.14-0.37 m
 * off its 12- or 24-sided wall on a true circle. Storeys are now 3.6 m,
 * level, from 1 m over each block's ground up to its upper band (eleven in
 * the tower, eight in the wings), on one grid for the lower mass, and on
 * down every wall to 0.9 m over the drawn terrain under each pane (the
 * walls below that are in the hill); the low model one panel per two
 * storeys; the drum's panes sit on its flat faces. The dormers (their
 * option had been swallowed by a comment, so none were drawn) are drawn
 * here standing on the cornice in the wall's plane, upright, their roofs
 * running back to meet the slope; dormers and stepped gables are left out
 * where their faces would stand inside a neighbouring block. Chimneys stay
 * off (the kit's chimney cap lies on its stack's top).
 *
 * Ground (review): Mapterhorn here is the same at z12-z15, about 25-30 m
 * data (no lidar in Canada). It shows two things. The broad slope is real:
 * Sulphur Mountain rises to the west and south, and the ground falls to the
 * Spray and Bow on the east. But a ridge about 8 m high runs along the
 * main range, falling away on both sides; that is the hotel itself, blurred
 * into the elevation model. Each block's storeys used to start at the ground
 * under its centre, so the blurred ridge rose a metre or three up its walls
 * and the hotel looked sunk in it. Now each block stands on its terrace:
 * the highest drawn ground along its walls (terrace(); the drum's round its
 * free half). Its walls run on down to y = 0 as its stone base, with its
 * lower storeys' windows on the downhill sides wherever a pane stands
 * 0.9 m clear of the ground. The uphill slope is left as the map draws it.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { triangulate } from './chi-aon-center'
import { simplify } from './dc-national-cathedral'
import { newCh, block, rectBlk, spineBlk, sideFrame, turret, frontGable, writeLods, box, type Ch, type Blk, type XY } from './victoria-fairmont-empress'

const LNG = -115.5615598, LAT = 51.164127, BEARING = 331

// Mapterhorn under the site (tools/terrain.ts grid, 10 m, this frame; rows
// run south (+z = -y), columns east), metres above its own lowest point.
const TX0 = -170 , TSTEP = 10, TZ0 = -170
const TERR: number[][] = [
  [40.0, 39.4, 38.4, 37.1, 35.9, 34.7, 33.7, 32.9, 32.3, 32.1, 32.3, 32.8, 33.5, 34.3, 35.2, 36.2, 37.4, 38.7, 40.0, 41.0, 41.5, 41.3, 40.3, 38.6, 36.4, 33.7, 30.7, 27.3, 23.7, 19.9, 16.2, 12.7, 9.8, 7.5, 5.6],
  [40.1, 39.7, 38.9, 37.9, 36.7, 35.5, 34.5, 33.5, 32.9, 32.7, 32.8, 33.3, 34.0, 34.8, 35.8, 37.0, 38.3, 39.7, 40.9, 41.8, 42.1, 41.8, 40.8, 39.1, 36.9, 34.4, 31.5, 28.2, 24.6, 20.6, 16.5, 12.6, 9.3, 6.8, 4.7],
  [40.1, 39.7, 39.1, 38.3, 37.2, 36.2, 35.1, 34.2, 33.5, 33.2, 33.4, 33.8, 34.5, 35.4, 36.5, 37.8, 39.3, 40.7, 41.7, 42.3, 42.4, 41.9, 40.7, 38.8, 36.6, 34.1, 31.3, 28.0, 24.5, 20.5, 16.3, 12.3, 8.8, 6.0, 3.8],
  [40.1, 39.6, 39.0, 38.3, 37.5, 36.6, 35.7, 34.8, 34.1, 33.7, 33.8, 34.3, 35.0, 36.0, 37.3, 38.9, 40.4, 41.7, 42.5, 42.7, 42.4, 41.6, 40.1, 38.1, 35.9, 33.3, 30.4, 27.1, 23.5, 19.5, 15.4, 11.4, 7.8, 4.8, 2.6],
  [40.5, 39.7, 39.0, 38.4, 37.7, 37.0, 36.2, 35.4, 34.6, 34.3, 34.3, 34.8, 35.6, 36.7, 38.3, 40.1, 41.7, 42.8, 43.3, 43.2, 42.5, 41.2, 39.5, 37.4, 35.1, 32.5, 29.5, 26.0, 22.1, 18.0, 13.9, 9.8, 6.3, 3.5, 1.4],
  [41.1, 40.3, 39.5, 38.9, 38.2, 37.5, 36.8, 36.0, 35.3, 34.9, 34.9, 35.4, 36.3, 37.7, 39.5, 41.4, 43.0, 44.0, 44.4, 44.0, 42.9, 41.2, 39.2, 37.0, 34.7, 32.1, 28.9, 25.2, 21.0, 16.7, 12.3, 8.3, 4.8, 2.2, 0.4],
  [42.2, 41.3, 40.5, 39.8, 39.1, 38.3, 37.6, 36.9, 36.2, 35.8, 35.7, 36.2, 37.3, 38.9, 40.8, 42.7, 44.4, 45.3, 45.5, 44.9, 43.6, 41.7, 39.5, 37.3, 34.9, 32.2, 29.0, 25.2, 20.8, 16.1, 11.4, 7.2, 3.9, 1.5, 0.0],
  [43.4, 42.5, 41.8, 41.1, 40.4, 39.5, 38.6, 37.9, 37.2, 36.8, 36.7, 37.3, 38.4, 40.1, 42.1, 44.1, 45.6, 46.5, 46.6, 45.9, 44.5, 42.5, 40.3, 38.0, 35.5, 32.9, 29.7, 25.9, 21.5, 16.7, 11.8, 7.4, 4.1, 1.8, 0.4],
  [44.5, 43.6, 43.0, 42.4, 41.6, 40.7, 39.7, 38.8, 38.1, 37.7, 37.8, 38.4, 39.6, 41.4, 43.4, 45.3, 46.7, 47.5, 47.4, 46.7, 45.2, 43.3, 41.2, 38.9, 36.5, 33.8, 30.7, 27.1, 22.8, 18.1, 13.2, 8.9, 5.5, 3.1, 1.5],
  [45.2, 44.2, 43.7, 43.3, 42.6, 41.6, 40.5, 39.5, 38.8, 38.5, 38.6, 39.4, 40.8, 42.6, 44.6, 46.3, 47.7, 48.3, 48.1, 47.2, 45.7, 43.9, 41.9, 39.8, 37.4, 34.8, 31.9, 28.5, 24.5, 20.0, 15.4, 11.2, 7.8, 5.2, 3.3],
  [45.5, 44.5, 44.0, 43.7, 43.0, 42.0, 41.0, 40.0, 39.3, 39.0, 39.2, 40.1, 41.6, 43.5, 45.5, 47.2, 48.5, 49.0, 48.6, 47.6, 46.1, 44.3, 42.5, 40.4, 38.2, 35.8, 33.0, 29.9, 26.2, 22.1, 17.9, 13.9, 10.5, 7.6, 5.2],
  [45.7, 44.7, 44.1, 43.7, 43.1, 42.2, 41.3, 40.4, 39.7, 39.4, 39.6, 40.6, 42.1, 44.0, 46.0, 47.8, 49.1, 49.6, 49.2, 48.0, 46.4, 44.7, 42.8, 40.8, 38.7, 36.4, 33.9, 31.1, 27.8, 24.2, 20.5, 16.8, 13.4, 10.3, 7.7],
  [45.9, 44.8, 44.1, 43.6, 43.1, 42.4, 41.6, 40.9, 40.3, 39.9, 40.0, 40.8, 42.3, 44.2, 46.4, 48.2, 49.6, 50.2, 49.8, 48.6, 46.9, 44.9, 42.9, 40.9, 38.9, 36.7, 34.5, 32.0, 29.3, 26.3, 23.1, 19.8, 16.5, 13.4, 10.5],
  [46.2, 45.0, 44.2, 43.6, 43.2, 42.8, 42.3, 41.7, 41.1, 40.5, 40.4, 41.0, 42.3, 44.3, 46.5, 48.4, 49.9, 50.5, 50.2, 48.9, 47.0, 45.0, 42.9, 40.9, 38.8, 36.8, 34.8, 32.7, 30.4, 28.0, 25.4, 22.7, 19.8, 16.8, 13.8],
  [46.5, 45.2, 44.3, 43.8, 43.5, 43.3, 43.1, 42.7, 42.0, 41.3, 41.0, 41.4, 42.6, 44.5, 46.5, 48.4, 49.8, 50.5, 50.1, 48.7, 46.8, 44.7, 42.7, 40.7, 38.7, 36.8, 35.0, 33.1, 31.2, 29.3, 27.2, 25.1, 22.7, 20.0, 17.1],
  [46.9, 45.4, 44.6, 44.1, 43.9, 43.9, 43.8, 43.5, 42.8, 42.0, 41.6, 41.9, 43.0, 44.6, 46.5, 48.2, 49.5, 49.9, 49.2, 47.7, 45.9, 44.1, 42.3, 40.4, 38.6, 36.8, 35.0, 33.3, 31.6, 30.0, 28.4, 26.7, 24.8, 22.6, 20.0],
  [47.5, 45.9, 45.0, 44.5, 44.4, 44.5, 44.5, 44.0, 43.2, 42.4, 42.0, 42.3, 43.3, 44.7, 46.4, 47.8, 48.7, 48.7, 47.8, 46.2, 44.6, 43.1, 41.6, 40.0, 38.2, 36.5, 34.7, 33.1, 31.5, 30.0, 28.7, 27.4, 26.0, 24.2, 22.0],
  [48.5, 46.7, 45.6, 45.0, 44.9, 45.0, 44.9, 44.3, 43.5, 42.6, 42.2, 42.6, 43.4, 44.7, 46.0, 47.1, 47.6, 47.2, 46.1, 44.6, 43.3, 42.1, 40.9, 39.4, 37.7, 36.0, 34.2, 32.4, 30.7, 29.3, 28.1, 27.1, 26.1, 24.8, 23.0],
  [50.1, 47.9, 46.5, 45.7, 45.3, 45.3, 45.1, 44.4, 43.5, 42.7, 42.3, 42.5, 43.3, 44.3, 45.3, 46.1, 46.2, 45.6, 44.5, 43.3, 42.3, 41.3, 40.2, 38.7, 37.1, 35.2, 33.3, 31.3, 29.5, 27.9, 26.8, 25.9, 25.2, 24.4, 23.1],
  [52.2, 49.6, 47.7, 46.4, 45.8, 45.6, 45.2, 44.7, 43.7, 42.9, 42.4, 42.4, 42.9, 43.7, 44.6, 45.1, 45.0, 44.3, 43.3, 42.5, 41.9, 41.0, 39.8, 38.1, 36.3, 34.3, 32.2, 30.0, 27.9, 26.1, 24.8, 24.0, 23.6, 23.2, 22.4],
  [54.4, 51.4, 49.0, 47.4, 46.5, 46.0, 45.7, 45.1, 44.2, 43.3, 42.6, 42.3, 42.5, 43.1, 43.7, 44.1, 43.9, 43.4, 42.8, 42.5, 42.0, 41.1, 39.7, 37.8, 35.7, 33.5, 31.1, 28.8, 26.5, 24.5, 22.9, 21.9, 21.5, 21.4, 20.9],
  [56.4, 53.1, 50.4, 48.5, 47.4, 46.9, 46.5, 46.0, 45.0, 43.9, 42.9, 42.4, 42.3, 42.7, 43.1, 43.4, 43.4, 43.2, 43.1, 43.0, 42.6, 41.6, 40.0, 37.9, 35.5, 32.9, 30.4, 27.9, 25.6, 23.4, 21.5, 20.3, 19.6, 19.4, 19.0],
  [57.9, 54.3, 51.5, 49.5, 48.4, 48.0, 47.6, 47.0, 46.0, 44.7, 43.5, 42.6, 42.2, 42.4, 42.8, 43.2, 43.5, 43.7, 43.9, 43.9, 43.4, 42.3, 40.4, 38.1, 35.5, 32.8, 30.1, 27.6, 25.2, 22.9, 20.8, 19.2, 18.2, 17.7, 17.1],
  [58.8, 55.0, 52.0, 50.1, 49.3, 49.1, 48.8, 48.3, 47.2, 45.7, 44.1, 43.0, 42.3, 42.4, 42.9, 43.5, 44.1, 44.7, 45.1, 45.0, 44.3, 42.9, 40.9, 38.5, 35.8, 33.0, 30.2, 27.6, 25.1, 22.7, 20.4, 18.4, 17.0, 16.1, 15.4],
  [59.2, 55.2, 52.2, 50.5, 49.9, 49.9, 49.9, 49.5, 48.5, 46.8, 45.0, 43.6, 42.8, 42.8, 43.3, 44.2, 45.1, 45.9, 46.3, 46.0, 45.0, 43.4, 41.3, 38.9, 36.2, 33.4, 30.5, 27.8, 25.1, 22.4, 19.7, 17.5, 15.8, 14.6, 13.7],
  [59.3, 55.2, 52.2, 50.7, 50.3, 50.6, 50.9, 50.7, 49.8, 48.1, 46.1, 44.5, 43.6, 43.7, 44.3, 45.2, 46.3, 47.1, 47.3, 46.7, 45.3, 43.6, 41.5, 39.2, 36.4, 33.6, 30.7, 27.8, 24.8, 21.7, 18.7, 16.2, 14.3, 13.0, 11.9],
  [59.4, 55.4, 52.5, 51.0, 50.7, 51.2, 51.8, 51.8, 51.0, 49.3, 47.3, 45.7, 44.9, 44.9, 45.5, 46.5, 47.5, 48.1, 47.9, 46.7, 45.0, 43.3, 41.3, 39.1, 36.5, 33.6, 30.6, 27.5, 24.2, 20.8, 17.5, 14.6, 12.5, 11.1, 9.9],
  [59.9, 55.9, 53.1, 51.6, 51.4, 51.9, 52.6, 52.9, 52.2, 50.7, 48.8, 47.3, 46.5, 46.4, 46.9, 47.7, 48.4, 48.6, 47.8, 46.1, 44.2, 42.4, 40.6, 38.6, 36.1, 33.2, 30.1, 26.9, 23.4, 19.7, 16.1, 12.9, 10.6, 8.9, 7.6],
  [60.7, 56.9, 54.0, 52.5, 52.1, 52.6, 53.4, 53.8, 53.4, 52.2, 50.6, 49.2, 48.3, 48.0, 48.1, 48.5, 48.8, 48.5, 47.2, 45.2, 43.1, 41.3, 39.6, 37.7, 35.4, 32.6, 29.5, 26.2, 22.6, 18.8, 14.8, 11.3, 8.6, 6.7, 5.3],
  [61.8, 57.9, 55.1, 53.4, 52.9, 53.2, 53.9, 54.3, 54.3, 53.5, 52.3, 51.1, 50.1, 49.4, 49.0, 48.9, 48.8, 48.0, 46.5, 44.4, 42.2, 40.4, 38.7, 36.9, 34.6, 31.8, 28.8, 25.6, 22.0, 17.9, 13.7, 9.8, 6.7, 4.6, 3.3],
  [63.0, 59.1, 56.1, 54.2, 53.5, 53.5, 53.9, 54.4, 54.5, 54.2, 53.6, 52.5, 51.3, 50.2, 49.3, 48.8, 48.4, 47.5, 45.9, 43.9, 41.8, 39.8, 38.1, 36.2, 34.0, 31.3, 28.2, 24.9, 21.3, 17.1, 12.5, 8.3, 5.0, 3.0, 1.8],
  [64.2, 60.2, 57.1, 55.0, 54.0, 53.7, 53.7, 54.0, 54.3, 54.3, 53.9, 53.1, 51.9, 50.5, 49.3, 48.5, 47.9, 47.0, 45.6, 43.7, 41.6, 39.7, 37.9, 36.0, 33.7, 31.0, 27.9, 24.4, 20.5, 16.0, 11.2, 6.9, 3.8, 1.9, 0.8],
  [65.5, 61.4, 58.1, 55.9, 54.5, 53.8, 53.5, 53.5, 53.7, 53.9, 53.7, 53.0, 51.9, 50.4, 49.0, 48.1, 47.5, 46.8, 45.5, 43.8, 41.8, 39.9, 38.1, 36.3, 34.0, 31.2, 27.9, 24.1, 19.7, 14.9, 10.1, 5.9, 3.0, 1.3, 0.4],
  [66.9, 62.6, 59.2, 56.6, 55.0, 54.0, 53.4, 53.3, 53.3, 53.4, 53.3, 52.8, 51.8, 50.3, 48.9, 47.9, 47.3, 46.6, 45.6, 44.0, 42.2, 40.4, 38.8, 37.0, 34.7, 31.8, 28.1, 23.9, 19.1, 14.0, 9.3, 5.3, 2.6, 1.0, 0.2],
  [68.3, 63.9, 60.2, 57.4, 55.4, 54.2, 53.5, 53.2, 53.0, 53.0, 53.0, 52.6, 51.7, 50.4, 49.0, 47.9, 47.2, 46.5, 45.7, 44.4, 42.8, 41.2, 39.5, 37.7, 35.4, 32.4, 28.5, 23.7, 18.5, 13.4, 8.7, 5.0, 2.5, 1.0, 0.2],
]


// OSM way/24823886 in this frame.
const OUTLINE: XY[] = [[-59.5, 103.0], [-42.7, 85.9], [-39.5, 84.2], [-39.6, 78.8], [-39.8, 68.9], [-37.9, 69.0], [-38.2, 48.5], [-40.1, 48.4], [-40.5, 32.8], [-38.8, 32.8], [-39.2, 12.3], [-41.3, 12.1], [-41.4, -8.4], [-40.1, -8.6], [-39.9, -11.5], [-38.5, -13.3], [-37.0, -14.6], [-35.0, -15.6], [-32.5, -16.8], [-32.2, -23.3], [-17.6, -41.2], [-13.6, -44.3], [-4.5, -43.9], [5.6, -54.0], [5.5, -55.7], [3.3, -56.5], [2.1, -57.4], [1.8, -59.8], [-5.7, -59.8], [-10.1, -63.9], [-10.0, -70.8], [2.2, -83.6], [-8.7, -94.1], [-9.9, -103.1], [-27.5, -109.2], [-25.0, -116.6], [-23.0, -122.1], [-13.2, -118.8], [-9.0, -129.0], [9.3, -154.9], [11.9, -153.6], [14.4, -157.0], [19.8, -153.8], [17.4, -150.1], [20.3, -148.3], [2.9, -122.2], [4.6, -101.1], [13.0, -93.8], [23.2, -93.7], [28.1, -99.7], [34.1, -99.4], [38.5, -95.0], [40.5, -90.3], [41.3, -83.6], [42.9, -83.0], [43.5, -68.5], [45.1, -68.6], [45.8, -69.1], [48.0, -69.3], [49.0, -68.7], [49.6, -68.7], [49.8, -69.7], [56.5, -70.0], [57.9, -74.6], [63.3, -101.5], [67.6, -100.5], [68.5, -104.5], [74.2, -103.3], [73.3, -99.3], [77.5, -98.3], [72.5, -78.4], [77.6, -76.9], [75.6, -68.0], [70.4, -68.9], [69.7, -66.1], [74.0, -52.4], [74.5, -52.5], [77.8, -42.4], [73.4, -41.0], [74.3, -38.1], [68.6, -36.3], [67.7, -39.1], [63.7, -37.7], [60.3, -48.2], [61.0, -48.4], [56.6, -62.8], [49.8, -62.7], [49.8, -64.3], [48.9, -64.3], [47.9, -63.5], [45.8, -63.4], [44.8, -64.2], [43.3, -64.1], [43.3, -62.7], [35.9, -62.1], [36.2, -56.6], [37.9, -56.5], [38.0, -52.8], [33.4, -52.8], [33.4, -51.8], [24.5, -51.7], [24.6, -52.8], [8.7, -51.4], [-1.0, -41.2], [0.2, -39.9], [0.7, -32.0], [-2.2, -29.1], [7.3, -20.5], [7.5, -7.5], [7.5, 22.3], [11.7, 22.2], [11.7, 20.2], [27.3, 19.6], [27.6, 21.7], [32.9, 21.3], [32.7, 30.5], [40.8, 30.2], [41.6, 45.9], [7.8, 46.4], [7.9, 82.5], [8.1, 95.7], [7.3, 97.8], [6.2, 100.4], [2.7, 104.3], [12.0, 113.2], [12.1, 121.2], [6.7, 127.3], [-2.0, 127.5], [-3.6, 125.8], [-10.8, 118.3], [-23.2, 107.2], [-22.7, 106.3], [-25.5, 103.6], [-27.1, 103.7], [-27.2, 108.6], [-35.5, 117.6], [-48.7, 105.3], [-52.2, 109.3]]


function ground(x: number, y: number): number {
  const z = -y
  const fx = Math.max(0, Math.min(TERR[0].length - 1.001, (x - TX0) / TSTEP)), fz = Math.max(0, Math.min(TERR.length - 1.001, (z - TZ0) / TSTEP))
  const i = Math.floor(fx), j = Math.floor(fz), a = fx - i, b = fz - j
  return TERR[j][i] * (1 - a) * (1 - b) + TERR[j][i + 1] * a * (1 - b) + TERR[j + 1][i] * (1 - a) * b + TERR[j + 1][i + 1] * a * b
}

// Every block below, with its height above its own ground.
type Spec = { k: Blk; h: number; roof: number; slope?: number; dormers?: boolean; name: string }
const SPECS: Spec[] = [
  // the 1914 Painter tower: eleven storeys and a steep hipped roof
  { name: 'tower', k: rectBlk(-36, -16, 31, 53), h: 46, roof: 21, dormers: true },
  // the 1928 north and south wings either side of it (Orrock), eight storeys
  { name: 'north wing', k: rectBlk(-40, -20, 53, 98), h: 29, roof: 13, slope: 3.4, dormers: true },
  { name: 'north pavilion', k: rectBlk(-45, -27, 98, 114), h: 35, roof: 17, slope: 4.0, dormers: true },
  { name: 'south wing', k: rectBlk(-40, -20, -14, 31), h: 29, roof: 13, slope: 3.4, dormers: true },
  { name: 'south pavilion', k: rectBlk(-37, -21, -30, -14), h: 32, roof: 16, slope: 4.0, dormers: true },
  // the lower back range on the east side, and its arm
  { name: 'east range', k: rectBlk(-20, 7.5, -10, 98), h: 24, roof: 11, slope: 3.2, dormers: true },
  { name: 'east arm', k: rectBlk(7.5, 41, 20, 46), h: 17, roof: 7, dormers: true },
  // the south links and wings
  { name: 'south link', k: spineBlk([-18, -36], [2, -54], 14), h: 18, roof: 7, dormers: true },
  { name: 'south block', k: rectBlk(-8, 6, -102, -58), h: 20, roof: 8, dormers: true },
  { name: 'south-west wing', k: spineBlk([-3, -122], [12, -150], 12), h: 16, roof: 7 },
  { name: 'south-east hall', k: rectBlk(8, 43, -100, -52), h: 14, roof: 6 },
  { name: 'east wing', k: spineBlk([65, -40], [70, -100], 13), h: 16, roof: 7, dormers: true },
  { name: 'east link', k: rectBlk(43, 57, -70, -62), h: 12, roof: 4 },
]

// The lowest drawn ground under the footprint, which the map sets at y = 0.
const B0 = Math.min(...SPECS.flatMap((s) => {
  const { c, u, hl, hw } = s.k
  return [[1, 1], [-1, 1], [-1, -1], [1, -1], [0, 0]].map(([a, b]) => ground(c[0] + u[0] * a * hl - u[1] * b * hw, c[1] + u[1] * a * hl + u[0] * b * hw))
}))

const OUT: XY[] = simplify(OUTLINE, 1.2)

/**
 * A block's terrace: the highest drawn ground along its walls (over the
 * model's y = 0). Its storeys start there, so the drawn hillside never
 * rises up its walls; below it, on the downhill sides, its walls run on
 * down to y = 0 as the stone base, with their own lower storeys.
 */
function terrace(k: Blk): number {
  const { c, u, hl, hw } = k
  let m = -Infinity
  for (let t = 0; t <= 40; t++) for (let side = 0; side < 4; side++) {
    const f = (t / 40) * 2 - 1, [a, b] = side === 0 ? [f, -1] : side === 1 ? [1, f] : side === 2 ? [-f, 1] : [-1, -f]
    m = Math.max(m, ground(c[0] + u[0] * a * hl - u[1] * b * hw, c[1] + u[1] * a * hl + u[0] * b * hw) - B0)
  }
  return m
}
/** The drum's terrace: the highest drawn ground round its free (west) half. */
function drumTerrace(): number {
  let m = -Infinity
  for (let i = 0; i <= 24; i++) { const a = Math.PI / 2 + (i / 24) * Math.PI; m = Math.max(m, ground(DRUM.cx + DRUM.R * Math.cos(a), DRUM.cy + DRUM.R * Math.sin(a)) - B0) }
  return m
}
const OUT_TRIS = triangulate(OUT)
const OUT_TOP = OUT.map(([x, y]) => ground(x, y) - B0 + 13)

/** The lower mass's flat-ish roof height over (x, y), or -1 outside it. */
function massTop(x: number, y: number): number {
  for (const [i, j, k] of OUT_TRIS) {
    const A = OUT[i], B = OUT[j], C = OUT[k]
    const det = (B[1] - C[1]) * (A[0] - C[0]) + (C[0] - B[0]) * (A[1] - C[1])
    const l1 = ((B[1] - C[1]) * (x - C[0]) + (C[0] - B[0]) * (y - C[1])) / det
    const l2 = ((C[1] - A[1]) * (x - C[0]) + (A[0] - C[0]) * (y - C[1])) / det, l3 = 1 - l1 - l2
    if (l1 >= -1e-9 && l2 >= -1e-9 && l3 >= -1e-9) return l1 * OUT_TOP[i] + l2 * OUT_TOP[j] + l3 * OUT_TOP[k]
  }
  return -1
}

// Every solid a window could be buried in or cross: the blocks (walls,
// bands, cornice, hipped roof), the corner turrets, the lower mass and the
// drum. A pane is drawn only where it sits clear of all of them.
type Solid = (x: number, y: number, z: number) => boolean
const DRUM = { cx: -46, cy: 10, R: 9 }
function solids(D: boolean): Solid[] {
  const out: Solid[] = []
  for (const s of SPECS) {
    const g = terrace(s.k), { c, u, hl, hw } = s.k
    const eave = g + s.h, slope = Math.max(1.25, s.roof / (hw - 0.1))
    const d = Math.min(hw - 0.05, s.roof / slope), zr = eave + d * slope
    const bands = [g + 3.2, g + s.h - 3.4]
    out.push((x, y, z) => {
      const dx = x - c[0], dy = y - c[1], ss = Math.abs(dx * u[0] + dy * u[1]), tt = Math.abs(-dx * u[1] + dy * u[0])
      let m = 0
      for (const b of bands) if (z >= b - 0.04 && z <= b + 0.44) m = 0.15
      if (z >= eave - 0.64 && z <= eave + 0.04) m = 0.38
      const inner = Math.min(hl - ss, hw - tt)
      if (z <= eave) return inner > -m && z >= 0
      return inner > -0.33 && z < Math.min(zr + 0.03, eave + 0.03 + ((inner + 0.33) / (d + 0.3)) * (zr - eave))
    })
    if (s.h >= (D ? 24 : 29)) for (const [a, b] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
      const x0 = c[0] + u[0] * a * hl - u[1] * b * hw, y0 = c[1] + u[1] * a * hl + u[0] * b * hw
      const r = s.name === 'tower' ? 1.7 : 1.4, z0 = g + s.h - 8, z1 = g + s.h + 1.5, tip = g + s.h + (s.name === 'tower' ? 12 : 9)
      // the drum, its trim ring, and its copper cone up to the tip
      out.push((x, y, z) => {
        const q = Math.hypot(x - x0, y - y0)
        if (z > z1) return z <= tip && q < (r + 0.33) * (tip - z) / (tip - z1) + 0.03
        return z >= z0 && q < r + (z >= z1 - 0.44 ? 0.33 : 0.03)
      })
    }
  }
  out.push((x, y, z) => { const t = massTop(x, y); return t > 0 && z >= 0 && z < t })
  const gd = drumTerrace()
  const dn = D ? 24 : 12
  out.push((x, y, z) => {
    // the drum is a many-sided wall: measure along the normal of the face the point is over
    const a = Math.atan2(y - DRUM.cy, x - DRUM.cx), f = (Math.floor(((a / (2 * Math.PI)) * dn + dn) % dn) + 0.5) * ((2 * Math.PI) / dn)
    const q = (x - DRUM.cx) * Math.cos(f) + (y - DRUM.cy) * Math.sin(f), ap = Math.cos(Math.PI / dn)
    return z >= 0 && ((z <= gd + 9 && q < DRUM.R * ap) || (z >= gd + 8.99 && z <= gd + 10 && q < (DRUM.R + 0.3) * ap + 0.01))
  })
  return out
}

/**
 * A window pane 0.06 m off a wall: o is the wall point at the pane's left
 * foot, u the unit run along the wall, n the outward normal; w wide, z0..z1.
 * Drawn only if it is clear of every solid (sampled down both edges and
 * the middle every 0.15 m, from 0.005 to 0.36 m off its wall) and above
 * the ground (0.9 m or more over the terrain grid under the pane).
 */
function pane(K: Ch, S: Solid[], o: XY, u: XY, n: XY, w: number, z0: number, z1: number) {
  const P = (s: number, z: number, d = 0.06): V3 => [o[0] + u[0] * s + n[0] * d, o[1] + u[1] * s + n[1] * d, z]
  const nz = Math.ceil((z1 - z0) / 0.15), grid: number[][] = []
  for (let i = 0; i <= nz; i++) for (const s of [0.02, w / 2, w - 0.02]) grid.push([s, z0 + 0.02 + ((z1 - z0 - 0.04) * i) / nz])
  for (const [s, z] of grid) {
    const [x, y] = P(s, z)
    if (z0 < ground(x, y) - B0 + 0.9) return // about a metre over the drawn ground under it
    for (const d of [0.005, 0.03, 0.06, 0.09, 0.11, 0.16, 0.26, 0.36]) { const p = P(s, z, d); if (S.some((f) => f(p[0], p[1], p[2]))) return }
  }
  K.win.quad(P(0, z0), P(w, z0), P(w, z1), P(0, z1))
}

/** True when every point is clear of every solid. */
const clear = (S: Solid[], pts: V3[]) => pts.every((p) => !S.some((f) => f(p[0], p[1], p[2])))

/**
 * A gabled dormer standing on the cornice in the plane of the wall below it
 * (side f of a block), with its window upright in its face and its roof
 * running back until it meets the main roof's slope `sl`.
 */
function dormer(K: Ch, f: ReturnType<typeof sideFrame>, s: number, sc: number, eave: number, sl: number) {
  const w = 1.5 * sc, h = 1.6 * sc, zb = eave, zt = zb + h, zp = zt + w * 1.1
  const P = (ss: number, z: number, d: number) => f.P(ss, z, d)
  const back = (z: number) => -((z - eave) / sl - 0.3 + 0.25) // where the main roof reaches z, a little beyond
  K.trim.quad(P(s - w / 2, zb, 0), P(s + w / 2, zb, 0), P(s + w / 2, zt, 0), P(s - w / 2, zt, 0))
  K.trim.tri(P(s - w / 2, zt, 0), P(s + w / 2, zt, 0), P(s, zp, 0))
  // cheeks, down to the roof's slope
  for (const sd of [-1, 1]) {
    const A = P(s + (sd * w) / 2, zb, 0), B = P(s + (sd * w) / 2, zt, 0), C = P(s + (sd * w) / 2, zt, back(zt))
    if (sd > 0) K.trim.tri(A, C, B); else K.trim.tri(A, B, C)
  }
  K.win.quad(P(s - w / 2 + 0.3, zb + 0.3 * sl + 0.2, 0.06), P(s + w / 2 - 0.3, zb + 0.3 * sl + 0.2, 0.06), P(s + w / 2 - 0.3, zt - 0.2, 0.06), P(s - w / 2 + 0.3, zt - 0.2, 0.06))
  const e = 0.15, R0 = P(s, zp + 0.05, 0.2), R1 = P(s, zp + 0.05, back(zp))
  K.roof.quad(P(s - w / 2 - e, zt - 0.08, 0.2), R0, R1, P(s - w / 2 - e, zt - 0.08, back(zt)))
  K.roof.quad(R0, P(s + w / 2 + e, zt - 0.08, 0.2), P(s + w / 2 + e, zt - 0.08, back(zt)), R1)
}

function build(D: boolean): Array<{ part: Part; material: MaterialSpec }> {
  const K = newCh(D), S = solids(D)
  for (const s of SPECS) {
    const g = terrace(s.k)
    const slope = Math.max(1.25, s.roof / (s.k.hw - 0.1)) // pointed hips and full ridges, as in the photos
    const r = block(K, s.k, g + s.h, { bands: [g + 3.2, g + s.h - 3.4], rows: [], ridge: g + s.h + s.roof, slope })
    // Storeys of 3.6 m from 1 m over the block's own ground, up to the upper
    // band (eleven in the tower, eight in the wings), and on down the slope
    // where its walls stand on lower ground (each pane kept only where it is
    // 0.9 m or more over the terrain under it); the low model draws one
    // panel per two storeys. Bays as the photos' regular rhythm, every pane
    // upright in its own wall's plane.
    const rows: Array<[number, number]> = []
    if (D) { for (let z = g + 1.0 - 3.6 * Math.floor((g + 1.0) / 3.6); z + 2.0 <= g + s.h - 3.8; z += 3.6) rows.push([z, z + 2.0]) }
    else for (let z = g + 4.4 - 7.2 * Math.floor((g + 4.4) / 7.2); z + 5.6 <= g + s.h - 3.8; z += 7.2) rows.push([z, z + 5.6]) // clear of the lower band
    const gab: number[] = []
    if (s.h >= 24 && s.k.hl > 15) for (const t of D ? [-0.5, 0.5] : [0]) gab.push(s.k.hl + t * s.k.hl)
    for (let side = 0; side < 4; side++) {
      const f = sideFrame(s.k, side), bay = D ? 3.2 : 4.8, n = Math.max(1, Math.floor((f.L - 1.0) / bay))
      const w = Math.min(1.5, (f.L / n) * 0.45)
      for (const [z0, z1] of rows) for (let i = 0; i < n; i++) {
        const sc = (f.L * (i + 0.5)) / n - w / 2
        pane(K, S, [f.a[0] + f.u[0] * sc, f.a[1] + f.u[1] * sc], f.u, f.n, w, z0, z1)
      }
    }
    // steep stepped gables on the long faces of the big blocks (photos)
    // (not where the face would stand inside a neighbouring block or its roof)
    for (const side of D ? [0, 2] : [0]) for (const sg of gab) {
      const f = sideFrame(s.k, side)
      if (clear(S, [0.5, 1.5, 4].flatMap((d) => [f.P(sg, r.eave + 1, d), f.P(sg, r.eave + 4, d), f.P(sg - 2, r.eave + 1, d), f.P(sg + 2, r.eave + 1, d), f.P(sg, r.eave + 6.5, d)])))
        frontGable(K, s.k, side, sg, 5.2, r.eave, r.eave + 6.5)
    }
    // rows of gabled dormers along the long sides
    if (s.dormers && (D || s.h >= 29)) for (const side of [0, 2]) {
      const f = sideFrame(s.k, side), sc = s.h >= 24 ? 1.7 : 1.2, sp = D ? 3.4 : 7.5, w = 1.5 * sc
      const reach = (1.6 * sc + w * 1.1) / slope + 0.5, lo = reach + w, hi = f.L - reach - w
      const m = Math.floor((hi - lo) / sp) + 1
      for (let i = 0; i < m; i++) {
        const ss = (lo + hi) / 2 + (i - (m - 1) / 2) * sp
        if (gab.some((q) => Math.abs(q - ss) < 2.6 + w / 2 + 0.5)) continue
        const zt = r.eave + 1.6 * sc
        if (!clear(S, [0.4, 1.5, 4].flatMap((d) => [f.P(ss, r.eave + 1, d), f.P(ss - w / 2, zt, d), f.P(ss + w / 2, zt, d), f.P(ss, zt + w * 1.1, d)]))) continue
        dormer(K, f, ss, sc, r.eave, (r.zr - r.eave) / (Math.min(s.k.hw - 0.05, s.roof / slope) + 0.3))
      }
    }
    // corner turrets with tall copper cones on the tower and pavilions
    if (s.h >= (D ? 24 : 29)) {
      const { c, u, hl, hw } = s.k
      for (const [a, b] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
        const x = c[0] + u[0] * a * hl - u[1] * b * hw, y = c[1] + u[1] * a * hl + u[0] * b * hw
        turret(K, x, y, s.name === 'tower' ? 1.7 : 1.4, g + s.h - 8, g + s.h + 1.5, g + s.h + (s.name === 'tower' ? 12 : 9))
      }
    }
  }
  // The whole outline as one continuous lower mass, so the blocks join as
  // the real hotel does: walls from y = 0 to 13 m above the ground at each
  // corner, a dark roof. Its windows run in level 3.6 m storeys on one grid
  // for the whole mass (1 m, 4.6 m, ... over the model's y = 0), every pane
  // kept where it stands 0.9 m or more over the terrain under it and 1 m
  // under the mass's top there, so the rows run on down a sloping wall.
  {
    const r = OUT, top = OUT_TOP
    for (let i = 0; i < r.length; i++) {
      const j = (i + 1) % r.length, a = r[i], b = r[j]
      K.wall.quad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], top[j]], [a[0], a[1], top[i]])
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 2.4) continue
      const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]], m = Math.max(1, Math.floor(L / (D ? 3.2 : 4.8)))
      const lid = (t: number) => top[i] + (top[j] - top[i]) * (t / L) - 1.0
      const hi = Math.max(top[i], top[j])
      for (let z0 = 1.0; z0 < hi; z0 += D ? 3.6 : 7.2) {
        const z1 = z0 + (D ? 2.0 : 5.6)
        for (let k = 0; k < m; k++) {
          const s0 = (L * (k + 0.5)) / m - 0.7
          if (z1 > Math.min(lid(s0), lid(s0 + 1.4))) continue
          pane(K, S, [a[0] + u[0] * s0, a[1] + u[1] * s0], u, n, 1.4, z0, z1)
        }
      }
    }
    for (const [i, j, k] of OUT_TRIS) K.roof.tri([r[i][0], r[i][1], top[i]], [r[j][0], r[j][1], top[j]], [r[k][0], r[k][1], top[k]])
  }

  // the round two-storey drum on the west front (photo: a curved stone wall
  // with a terrace on top, between the tower and the south wing); its
  // windows on the flat faces of the many-sided wall
  {
    const { cx, cy, R } = DRUM, g = drumTerrace(), n = D ? 24 : 12
    const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, z] as V3 })
    K.wall.loft([ring(R, 0), ring(R, g + 9)])
    K.trim.loft([ring(R + 0.3, g + 9), ring(R + 0.3, g + 10)])
    K.roof.cap(ring(R + 0.3, g + 10), true)
    const ap = R * Math.cos(Math.PI / n)
    for (let i = 0; i < n; i++) {
      const a = ((i + 0.5) / n) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a)
      if (c > 0.3) continue // the side against the building
      pane(K, S, [cx + c * ap + s * 0.6, cy + s * ap - c * 0.6], [-s, c], [c, s], 1.2, g + 3, g + 7)
    }
  }

  const lit = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : 0.5)
  return [
    { part: K.wall, material: { ...finish('rundle-stone', 0x6f5a4c), floodlight: lit } },
    { part: K.trim, material: { ...finish('limestone-trim', 0xd8cdb8), floodlight: lit } },
    { part: K.roof, material: finish('dark-copper-roof', 0x56615e) },
    { part: K.cap, material: finish('copper-cap', 0x6f8a80) },
    { part: K.win, material: { name: 'window', color: 0x64798a, roughness: 0.35 } },
  ]
}


void box
await writeLods('banff-springs-hotel', 'Fairmont Banff Springs', build, { bearing: BEARING, elevation: 0, height: 62, anchor: [LNG, LAT] })
