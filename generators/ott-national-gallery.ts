/**
 * National Gallery of Canada / Musée des beaux-arts du Canada, 380 Sussex
 * Drive, Ottawa (Moshe Safdie with Parkin, 1988) — original procedural
 * geometry, CC0-1.0.
 * bun generators/ott-national-gallery.ts
 *
 * Writes two levels of detail in the same frame (as tokyo-skytree.ts):
 *  - models/ott-national-gallery.glb, the low model (≤ 6,500 triangles);
 *  - models/ott-national-gallery.detail.glb, drawn from zoom 16: the steel
 *    glazing frame on every glass facet and pavilion, transom bands on the
 *    glass walls, paired colonnade piers with their cross-beams.
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground at
 * the anchor. Bearing 329: the gallery's grid (OSM way/39036376 and its
 * parts) runs at 59°/149°, so +x runs along the colonnade (compass 59°) and
 * +y towards the Mint (compass 329°). Anchor -75.6988047, 45.4295374: the
 * area centroid of way/39036376.
 *
 * Identity (from the photos below):
 *  1. The Great Hall at the south-west corner, facing Parliament: a stepped
 *     crystalline crown of glass. A base of glass bays on a pink granite
 *     plinth behind tall concrete portal piers; low hipped glass skirts over
 *     the bays; four hipped glass pavilions on the diagonals; a central
 *     lantern with a steep faceted roof to ~43 m (GarrettRock 2005,
 *     Jeangagnon 002/003).
 *  2. The colonnade: an 85 m glass gallery along the plaza with a row of
 *     tall concrete piers carrying a beam, under a gabled glass roof
 *     (Jeangagnon 001, Tullia, Hayden Soloviev).
 *  3. The entrance pavilion at the plaza's east end: a glass box on
 *     cruciform piers, a hipped glass skirt, an octagonal glass drum and a
 *     low faceted cap (Jeangagnon 001).
 *  4. The pink granite gallery blocks behind, with the glass roofs of the
 *     two courts (Wladyslaw, Flibirigit).
 * The Maman spider on the plaza (Louise Bourgeois) is a copyrighted
 * sculpture and is left out.
 *
 * Plan: every OSM building:part of way/39036376, drawn as mapped (rings in
 * the model frame below): each part is extruded, and a wall is drawn only
 * where no neighbouring part covers it. The Great Hall's 89 parts give its
 * stepped base and the per-bay skillion skirts, lifted 2 m (glass to 20 m,
 * skirts to 23 m) so the base reads as the six or seven glazed storeys of
 * Jeangagnon 003. OSM's two upper skillion rings (h31.5, h42) are a
 * simplification of the crown, so they are cut to a deck at 23 m and the
 * crown is drawn as the photos show it, in clear pyramidal tiers as tall
 * again as the base: four crisp glass pyramids on the diagonals (10.4 m
 * square, rising straight from the skirts to points at 34 m) and the
 * lantern, a 12.4 m square glass shaft hidden to 30 m behind them and a tall
 * sharp pyramid to OSM's 42.7 m with a small steel finial to 43.6 m; every
 * hip edged in pale steel. Free-standing concrete
 * portal piers (1.5 m square, 1.6 m proud of the glass, one per bay) rise
 * past the glass to beams at 26 m.
 *
 * Heights. No lidar in Canada. OSM's part heights (mapped in 2022, some
 * marked estimated) were checked against the photos: Great Hall top 42.7
 * (OSM way/1040701366) kept; base and crown as above. Colonnade 20 (OSM) and
 * its piers to 21.2 (photo), standing 2.4 m proud of the glass. Gallery
 * block 21 (OSM), the west wing 11 (OSM); the long granite block round the
 * Great Hall (way/1040748926, OSM 18) at 14 m, lower than the colonnade as
 * on Wladyslaw's and Jeangagnon 003's photos; court roofs 21-27 (OSM). Estimated
 * from photos: the entrance pavilion (box 12.5, skirt to 15, drum walls to
 * 23.5, cap 27; OSM had 21 m to its top, jf01 shows it well above the
 * colonnade); the Great Hall's portal piers 23.5 and plinth 4.5; pier
 * spacing on the colonnade (20 bays, counted on jf01). Changed for the
 * ground: the one-storey annexes at the foot of the bluff and on the Sussex
 * side (ways 1040748924, 1040748912, 1040748911, 1041012164) stand on ground
 * 5-7 m above the lowest point, so they are 9-9.5 m tall here, one storey
 * above their own ground (tools/terrain.ts).
 *
 * Colour, sampled from daylight photos and pulled to the palette: the soft
 * grey-pink granite as ngc-pink-granite #cfc2b9; the pale concrete piers
 * #d2cec5; the glass a pale silvery grey-green, almost colourless (#abbabb
 * sampled on Jeangagnon 003), walls window #b2c1bd and sloped glazing
 * window-2 #bdcac6, edged in pale silver steel (ngc-steel #dfe3e2).
 * All the glass glows at night, as in Dennis Jarvis's night photo, which
 * shows the Great Hall crown and the colonnade lit from within (the two
 * court roofs share the sloped-glass material and glow too). Flat roofs a
 * light warm grey (OSM roof:colour lightgrey).
 *
 * Ground: Mapterhorn (tools/terrain.ts grid) rises about 5 m from the north
 * side to the plaza and Sussex Drive and 7 m to the bluff on the west;
 * elevation 0, the uphill walls sink into the ground.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Musee des beaux-arts du Canada - 001, 002, 003.jpg, Jeangagnon,
 *    CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Musee_des_beaux-arts_du_Canada_-_001.jpg
 *    https://commons.wikimedia.org/wiki/File:Musee_des_beaux-arts_du_Canada_-_002.jpg
 *    https://commons.wikimedia.org/wiki/File:Musee_des_beaux-arts_du_Canada_-_003.jpg
 *  - National Gallery of Canada glass tower 2005.jpg, GarrettRock, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:National_Gallery_of_Canada_glass_tower_2005.jpg
 *  - Ottawa - ON - National Gallery of Canada.jpg, Wladyslaw, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Ottawa_-_ON_-_National_Gallery_of_Canada.jpg
 *  - National Gallery of Canada, Ottawa.JPG, Tullia, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:National_Gallery_of_Canada,_Ottawa.JPG
 *  - National Gallery of Canada - May 2019.jpg, Maksim Sokolov, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:National_Gallery_of_Canada_-_May_2019.jpg
 *  - National Gallery of Canada in Ottawa, Ontario.jpg, Hayden Soloviev, CC BY 4.0
 *    https://commons.wikimedia.org/wiki/File:National_Gallery_of_Canada_in_Ottawa,_Ontario.jpg
 *  - National Gallery of Canada from Parliament Hill.jpg, Flibirigit, public domain
 *    https://commons.wikimedia.org/wiki/File:National_Gallery_of_Canada_from_Parliament_Hill.jpg
 *  - National gallery of canada night.jpg, Dennis G. Jarvis, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:National_gallery_of_canada_night.jpg
 * OSM: way/39036376 and its parts (ODbL). Facts: Wikipedia "National Gallery
 * of Canada" (architect, 1988). No look-only sources. No commercial imagery.
 *
 * Doubts: the north (Mint) and west (bluff) sides are seen only from far
 * away across the river; the upper crown's plan is read from photos, not
 * mapped; the entrance pavilion's heights are photo-scaled; the curatorial
 * wing (way/68588666, a separate building joined by a bridge) is not part of
 * this model; flat roof colours are a guess from OSM's tag.
 *
 * Flicker pass: the detail model's steel frame on the Great Hall's glass
 * roofs is centred on each eave, 0.3 m deep (0.15 m above and below the
 * roof), not a bar lying on the roof; the colonnade's transom bars stand
 * 0.15-0.23 m clear of its glass (they half sank into it) and clear of the
 * piers' backs; the Great Hall's portal pier by the colonnade's west end is
 * set 0.2 m west, out of the colonnade glass's plane.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { triangulate } from './chi-aon-center'

type XY = [number, number]
/** [OSM way id, height, min_height, roof:shape, roof:height, roof:direction (compass), ring (model frame, ccw)] */
type Row = [number, number, number, string, number, number, XY[]]

const BEARING = 329
const LNG = -75.6988047, LAT = 45.4295374

const GH: Row[] = [
  [1040701278, 17, 0, 'flat', 0, 0, [[-22.0, -50.7], [-19.36, -50.79], [-19.27, -48.01], [-22.06, -48.03]]],
  [1040701279, 17, 0, 'flat', 0, 0, [[-27.96, -56.43], [-25.08, -56.52], [-25.03, -53.83], [-28.01, -53.86]]],
  [1040701280, 17, 0, 'flat', 0, 0, [[-42.23, -56.63], [-39.54, -56.71], [-39.58, -53.98], [-42.2, -54.0]]],
  [1040701281, 17, 0, 'flat', 0, 0, [[-48.15, -50.79], [-45.47, -50.87], [-45.52, -48.21], [-48.21, -48.23]]],
  [1040701282, 21, 0, 'skillion', 3, 13, [[-22.0, -39.52], [-21.87, -36.52], [-25.13, -36.5]]],
  [1040701283, 21, 0, 'skillion', 3, 13, [[-27.93, -33.89], [-27.92, -30.79], [-31.33, -30.72]]],
  [1040701284, 31.5, 0, 'skillion', 6, 13, [[-25.24, -39.61], [-22.0, -39.52], [-25.13, -36.5]]],
  [1040701285, 31.5, 0, 'skillion', 6, 13, [[-31.41, -33.91], [-27.93, -33.89], [-31.33, -30.72]]],
  [1040701286, 31.5, 0, 'skillion', 6, 103, [[-28.0, -50.73], [-31.01, -50.73], [-31.09, -53.92]]],
  [1040701287, 31.5, 0, 'skillion', 6, 103, [[-25.15, -48.07], [-21.89, -44.71], [-25.14, -44.72]]],
  [1040701288, 21, 0, 'skillion', 3, 103, [[-22.06, -48.03], [-21.89, -44.71], [-25.15, -48.07]]],
  [1040701289, 21, 0, 'skillion', 3, 103, [[-28.01, -53.86], [-28.0, -50.73], [-31.09, -53.92]]],
  [1040701290, 21, 0, 'skillion', 3, 193, [[-39.58, -53.98], [-36.43, -54.0], [-39.72, -50.84]]],
  [1040701291, 21, 0, 'skillion', 3, 193, [[-45.52, -48.21], [-42.35, -48.19], [-45.55, -45.09]]],
  [1040701292, 31.5, 0, 'skillion', 6, 193, [[-36.43, -54.0], [-36.31, -50.81], [-39.72, -50.84]]],
  [1040701293, 31.5, 0, 'skillion', 6, 193, [[-45.55, -45.09], [-42.35, -48.19], [-42.42, -44.93]]],
  [1040701294, 31.5, 0, 'skillion', 6, 283, [[-39.94, -33.88], [-36.58, -33.98], [-36.92, -30.76]]],
  [1040701295, 21, 0, 'skillion', 3, 283, [[-39.94, -33.88], [-36.92, -30.76], [-39.92, -30.71]]],
  [1040701296, 21, 0, 'skillion', 3, 283, [[-42.68, -36.38], [-45.74, -36.33], [-45.69, -39.48]]],
  [1040701297, 31.5, 0, 'skillion', 6, 283, [[-42.68, -36.38], [-45.69, -39.48], [-42.52, -39.79]]],
  [1040701298, 21, 0, 'skillion', 3, 13, [[-19.46, -39.48], [-16.31, -39.49], [-19.42, -36.59]]],
  [1040701299, 21, 0, 'skillion', 3, 13, [[-25.19, -33.85], [-21.92, -33.86], [-25.06, -30.86]]],
  [1040701300, 21, 0, 'skillion', 3, 13, [[-31.37, -28.34], [-27.91, -28.33], [-31.24, -25.25]]],
  [1040701301, 21, 0, 'skillion', 3, 283, [[-36.98, -28.41], [-37.02, -25.2], [-39.96, -28.25]]],
  [1040701302, 21, 0, 'skillion', 3, 283, [[-42.73, -33.92], [-42.81, -30.69], [-45.79, -33.76]]],
  [1040701303, 21, 0, 'skillion', 3, 283, [[-48.37, -36.33], [-51.51, -39.62], [-48.33, -39.52]]],
  [1040701304, 21, 0, 'skillion', 3, 193, [[-48.21, -48.23], [-48.21, -45.13], [-51.45, -45.1]]],
  [1040701305, 21, 0, 'skillion', 3, 193, [[-42.2, -54.0], [-42.3, -50.87], [-45.47, -50.87]]],
  [1040701306, 21, 0, 'skillion', 3, 193, [[-36.38, -56.56], [-39.54, -56.71], [-36.64, -59.52]]],
  [1040701307, 21, 0, 'skillion', 3, 103, [[-30.84, -59.45], [-27.96, -56.43], [-31.04, -56.48]]],
  [1040701308, 21, 0, 'skillion', 3, 103, [[-19.27, -48.01], [-16.23, -44.83], [-19.35, -44.67]]],
  [1040701309, 21, 0, 'skillion', 3, 103, [[-25.03, -53.83], [-22.0, -50.7], [-25.09, -50.7]]],
  [1040701310, 31.5, 0, 'skillion', 6, 193, [[-39.73, -44.9], [-39.79, -48.15], [-36.37, -48.13]]],
  [1040701311, 31.5, 0, 'skillion', 6, 103, [[-31.06, -48.07], [-28.06, -48.12], [-27.86, -44.77]]],
  [1040701312, 31.5, 0, 'skillion', 6, 13, [[-27.9, -39.64], [-27.88, -36.54], [-31.36, -36.29]]],
  [1040701313, 31.5, 0, 'skillion', 6, 283, [[-36.52, -36.37], [-39.89, -36.34], [-39.83, -39.76]]],
  [1040701314, 42, 0, 'skillion', 6, 283, [[-36.52, -36.37], [-39.83, -39.76], [-36.6, -39.69]]],
  [1040701315, 42, 0, 'skillion', 6, 193, [[-36.49, -44.91], [-39.73, -44.9], [-36.37, -48.13]]],
  [1040701316, 42, 0, 'skillion', 6, 103, [[-31.15, -44.83], [-31.06, -48.07], [-27.86, -44.77]]],
  [1040701317, 42, 0, 'skillion', 6, 13, [[-31.18, -39.61], [-27.9, -39.64], [-31.36, -36.29]]],
  [1040701318, 21, 0, 'flat', 0, 0, [[-31.33, -30.72], [-31.37, -28.34], [-36.98, -28.41], [-36.92, -30.76]]],
  [1040701319, 21, 0, 'flat', 0, 0, [[-42.68, -36.38], [-39.89, -36.34], [-39.94, -33.88], [-42.73, -33.92]]],
  [1040701320, 21, 0, 'flat', 0, 0, [[-45.55, -45.09], [-45.69, -39.48], [-48.33, -39.52], [-48.21, -45.13]]],
  [1040701321, 21, 0, 'flat', 0, 0, [[-39.72, -50.84], [-39.79, -48.15], [-42.35, -48.19], [-42.3, -50.87]]],
  [1040701322, 21, 0, 'flat', 0, 0, [[-36.43, -54.0], [-36.38, -56.56], [-31.04, -56.48], [-31.09, -53.92]]],
  [1040701323, 21, 0, 'flat', 0, 0, [[-28.06, -48.12], [-28.0, -50.73], [-25.09, -50.7], [-25.15, -48.07]]],
  [1040701324, 21, 0, 'flat', 0, 0, [[-21.89, -44.71], [-19.35, -44.67], [-19.46, -39.48], [-22.0, -39.52]]],
  [1040701325, 21, 0, 'flat', 0, 0, [[-27.88, -36.54], [-25.13, -36.5], [-25.19, -33.85], [-27.93, -33.89]]],
  [1040701326, 31.5, 0, 'flat', 0, 0, [[-39.73, -44.9], [-39.83, -39.76], [-42.52, -39.79], [-42.42, -44.93]]],
  [1040701327, 31.5, 0, 'flat', 0, 0, [[-31.06, -48.07], [-36.37, -48.13], [-36.31, -50.81], [-31.01, -50.73]]],
  [1040701328, 31.5, 0, 'flat', 0, 0, [[-27.86, -44.77], [-25.14, -44.72], [-25.24, -39.61], [-27.9, -39.64]]],
  [1040701329, 31.5, 0, 'flat', 0, 0, [[-31.36, -36.29], [-31.41, -33.91], [-36.58, -33.98], [-36.52, -36.37]]],
  [1040701330, 21, 0, 'skillion', 3, 328, [[-21.87, -36.52], [-22.0, -39.52], [-19.46, -39.48], [-19.42, -36.59]]],
  [1040701331, 21, 0, 'skillion', 3, 328, [[-27.93, -33.89], [-25.19, -33.85], [-25.06, -30.86], [-27.92, -30.79]]],
  [1040701332, 21, 0, 'skillion', 3, 328, [[-31.37, -28.34], [-31.24, -25.25], [-37.02, -25.2], [-36.98, -28.41]]],
  [1040701333, 21, 0, 'skillion', 3, 328, [[-42.73, -33.92], [-39.94, -33.88], [-39.92, -30.71], [-42.81, -30.69]]],
  [1040701334, 21, 0, 'skillion', 3, 328, [[-45.74, -36.33], [-48.37, -36.33], [-48.33, -39.52], [-45.69, -39.48]]],
  [1040701335, 31.5, 0, 'skillion', 6, 328, [[-27.9, -39.64], [-25.24, -39.61], [-25.13, -36.5], [-27.88, -36.54]]],
  [1040701336, 31.5, 0, 'skillion', 6, 328, [[-31.41, -33.91], [-31.33, -30.72], [-36.92, -30.76], [-36.58, -33.98]]],
  [1040701337, 31.5, 0, 'skillion', 6, 328, [[-42.68, -36.38], [-42.52, -39.79], [-39.83, -39.76], [-39.89, -36.34]]],
  [1040701338, 42, 0, 'skillion', 6, 328, [[-31.18, -39.61], [-31.36, -36.29], [-36.52, -36.37], [-36.6, -39.69]]],
  [1040701339, 21, 0, 'skillion', 3, 238, [[-51.51, -39.62], [-51.45, -45.1], [-48.21, -45.13], [-48.33, -39.52]]],
  [1040701340, 21, 0, 'skillion', 3, 238, [[-39.96, -28.25], [-39.92, -30.71], [-36.92, -30.76], [-36.98, -28.41]]],
  [1040701341, 21, 0, 'skillion', 3, 238, [[-39.58, -53.98], [-39.54, -56.71], [-36.38, -56.56], [-36.43, -54.0]]],
  [1040701342, 21, 0, 'skillion', 3, 238, [[-45.79, -33.76], [-45.74, -36.33], [-42.68, -36.38], [-42.73, -33.92]]],
  [1040701343, 21, 0, 'skillion', 3, 238, [[-45.52, -48.21], [-45.47, -50.87], [-42.3, -50.87], [-42.35, -48.19]]],
  [1040701344, 31.5, 0, 'skillion', 6, 238, [[-45.69, -39.48], [-45.55, -45.09], [-42.42, -44.93], [-42.52, -39.79]]],
  [1040701345, 31.5, 0, 'skillion', 6, 238, [[-39.94, -33.88], [-39.89, -36.34], [-36.52, -36.37], [-36.58, -33.98]]],
  [1040701346, 31.5, 0, 'skillion', 6, 238, [[-39.79, -48.15], [-39.72, -50.84], [-36.31, -50.81], [-36.37, -48.13]]],
  [1040701347, 42, 0, 'skillion', 6, 238, [[-39.83, -39.76], [-39.73, -44.9], [-36.49, -44.91], [-36.6, -39.69]]],
  [1040701348, 31.5, 0, 'skillion', 6, 148, [[-27.86, -44.77], [-28.06, -48.12], [-25.15, -48.07], [-25.14, -44.72]]],
  [1040701349, 21, 0, 'skillion', 3, 148, [[-21.89, -44.71], [-22.06, -48.03], [-19.27, -48.01], [-19.35, -44.67]]],
  [1040701350, 21, 0, 'skillion', 3, 148, [[-28.01, -53.86], [-25.03, -53.83], [-25.09, -50.7], [-28.0, -50.73]]],
  [1040701351, 21, 0, 'skillion', 3, 148, [[-48.21, -45.13], [-48.21, -48.23], [-45.52, -48.21], [-45.55, -45.09]]],
  [1040701352, 31.5, 0, 'skillion', 6, 148, [[-42.42, -44.93], [-42.35, -48.19], [-39.79, -48.15], [-39.73, -44.9]]],
  [1040701353, 21, 0, 'skillion', 3, 148, [[-42.3, -50.87], [-42.2, -54.0], [-39.58, -53.98], [-39.72, -50.84]]],
  [1040701354, 21, 0, 'skillion', 3, 148, [[-36.38, -56.56], [-36.64, -59.52], [-30.84, -59.45], [-31.04, -56.48]]],
  [1040701355, 31.5, 0, 'skillion', 6, 148, [[-36.31, -50.81], [-36.43, -54.0], [-31.09, -53.92], [-31.01, -50.73]]],
  [1040701356, 42, 0, 'skillion', 6, 148, [[-36.49, -44.91], [-36.37, -48.13], [-31.06, -48.07], [-31.15, -44.83]]],
  [1040701357, 31.5, 0, 'skillion', 6, 58, [[-31.41, -33.91], [-31.36, -36.29], [-27.88, -36.54], [-27.93, -33.89]]],
  [1040701358, 21, 0, 'skillion', 3, 58, [[-25.13, -36.5], [-21.87, -36.52], [-21.92, -33.86], [-25.19, -33.85]]],
  [1040701359, 21, 0, 'skillion', 3, 58, [[-27.92, -30.79], [-27.91, -28.33], [-31.37, -28.34], [-31.33, -30.72]]],
  [1040701360, 21, 0, 'skillion', 3, 58, [[-31.04, -56.48], [-27.96, -56.43], [-28.01, -53.86], [-31.09, -53.92]]],
  [1040701361, 21, 0, 'skillion', 3, 58, [[-25.09, -50.7], [-22.0, -50.7], [-22.06, -48.03], [-25.15, -48.07]]],
  [1040701362, 31.5, 0, 'skillion', 6, 58, [[-31.01, -50.73], [-28.0, -50.73], [-28.06, -48.12], [-31.06, -48.07]]],
  [1040701363, 21, 0, 'skillion', 3, 58, [[-19.35, -44.67], [-16.23, -44.83], [-16.24, -43.97], [-16.31, -39.49], [-19.46, -39.48]]],
  [1040701364, 31.5, 0, 'skillion', 6, 58, [[-25.14, -44.72], [-21.89, -44.71], [-22.0, -39.52], [-25.24, -39.61]]],
  [1040701365, 42, 0, 'skillion', 6, 59, [[-31.15, -44.83], [-27.86, -44.77], [-27.9, -39.64], [-31.18, -39.61]]],
  [1040701366, 42.7, 0, 'pyramidal', 0.7, 0, [[-36.6, -39.69], [-36.49, -44.91], [-31.15, -44.83], [-31.18, -39.61]]],
]

const OTHER: Row[] = [
  [1040748926, 18, 0, 'flat', 0, 0, [[-14.06, -44.1], [-14.07, -39.17], [70.68, -38.47], [70.73, -36.35], [-14.18, -36.9], [-14.14, -22.29], [-28.77, -22.24], [-28.93, 10.46], [20.86, 10.95], [20.97, 30.83], [20.95, 41.8], [20.95, 54.85], [20.6, 63.37], [-33.0, 63.2], [-36.9, 63.14], [-39.82, 63.01], [-62.3, 40.26], [-62.43, 30.58], [-54.69, 23.02], [-54.4, -27.85], [-51.83, -28.06], [-51.67, -31.36], [-48.58, -34.45], [-48.37, -36.33], [-45.74, -36.33], [-45.79, -33.76], [-42.81, -30.69], [-39.92, -30.71], [-39.96, -28.25], [-37.02, -25.2], [-31.24, -25.25], [-27.91, -28.33], [-27.92, -30.79], [-25.06, -30.86], [-21.92, -33.86], [-21.87, -36.52], [-19.42, -36.59], [-16.31, -39.49], [-16.24, -43.97]]],
  [1040748913, 21, 0, 'flat', 0, 0, [[-14.14, -22.29], [-14.18, -36.9], [70.73, -36.35], [75.1, -36.36], [78.75, -36.34], [78.7, -32.85], [78.32, 11.41], [73.76, 11.37], [20.86, 10.95], [-28.93, 10.46], [-28.77, -22.24]]],
  [1040748925, 11, 0, 'flat', 0, 0, [[-48.58, -34.45], [-51.67, -31.36], [-51.83, -28.06], [-54.4, -27.85], [-54.69, 23.02], [-62.43, 30.58], [-62.3, 40.26], [-67.98, 40.36], [-68.74, 40.42], [-68.82, 39.73], [-68.17, 39.71], [-65.57, 37.05], [-65.49, 33.84], [-67.95, 31.17], [-68.72, 31.09], [-68.29, -16.72], [-70.82, -16.68], [-70.7, -23.31], [-65.63, -28.27], [-63.05, -28.25], [-63.05, -31.38], [-59.35, -34.86], [-56.77, -34.57], [-56.56, -37.92], [-54.69, -39.72], [-51.51, -39.62], [-48.37, -36.33]]],
  [1040748924, 4, 0, 'flat', 0, 0, [[-68.29, -16.72], [-68.72, 31.09], [-71.32, 31.1], [-73.98, 33.58], [-74.05, 36.87], [-71.36, 39.77], [-68.82, 39.73], [-68.74, 40.42], [-67.98, 40.36], [-67.95, 44.3], [-71.27, 44.24], [-78.91, 36.94], [-78.95, 33.99], [-71.77, 26.16], [-70.9, -12.69], [-70.82, -16.68]]],
  [1040748912, 4, 0, 'flat', 0, 0, [[78.32, 11.41], [78.7, -32.85], [82.05, -30.13], [86.14, -30.2], [85.81, 11.12], [81.62, 11.16]]],
  [1040748911, 4, 0, 'flat', 0, 0, [[81.62, 11.16], [78.23, 14.48], [78.14, 18.19], [71.54, 18.37], [71.52, 14.25], [73.61, 14.17], [73.76, 11.37], [78.32, 11.41]]],
  [1041012164, 4, 0, 'flat', 0, 0, [[81.51, 21.69], [85.58, 21.61], [85.61, 24.82], [81.76, 24.87]]],
  [1040748919, 20, 0, 'gabled', 2, 0, [[70.8, -44.63], [70.8, -43.11], [70.68, -38.47], [-14.07, -39.17], [-14.06, -44.1], [-14.05, -44.71]]],
  [1040748921, 20, 18, 'gabled', 2, 0, [[-37.57, 28.33], [-37.01, -21.48], [-30.96, -21.41], [-31.46, 28.42]]],
  [1040748922, 28, 18, 'mansard', 6, 0, [[-36.71, 40.75], [-39.78, 37.71], [-39.74, 33.71], [-36.6, 30.6], [-32.61, 30.57], [-29.57, 33.66], [-29.63, 37.73], [-32.82, 40.86]]],
  [1040748907, 21, 11, 'mansard', 3, 0, [[82.03, -36.22], [78.83, -39.46], [78.87, -43.46], [82.37, -46.89], [86.66, -46.77], [89.83, -43.42], [89.5, -39.43], [86.36, -36.12]]],
  [1040748918, 11, 0, 'flat', 0, 0, [[76.08, -46.72], [78.75, -46.5], [78.99, -49.32], [82.56, -52.59], [86.15, -52.46], [89.8, -49.15], [89.5, -46.72], [92.17, -46.49], [95.48, -43.28], [95.35, -39.61], [92.01, -36.08], [89.54, -36.12], [89.44, -33.48], [86.14, -30.2], [82.05, -30.13], [78.7, -32.85], [78.75, -36.34], [75.1, -36.36], [72.44, -39.47], [72.55, -43.09]]],
  [1040748917, 8, 0, 'flat', 0, 0, [[70.8, -43.11], [72.55, -43.09], [72.44, -39.47], [75.1, -36.36], [70.73, -36.35], [70.68, -38.47]]],
  [1040748914, 8, 0, 'flat', 0, 0, [[92.01, -36.08], [91.96, -33.51], [89.44, -33.48], [89.54, -36.12]]],
  [1040748915, 8, 0, 'flat', 0, 0, [[89.5, -46.72], [89.8, -49.15], [92.4, -49.06], [92.17, -46.49]]],
  [1040748916, 8, 0, 'flat', 0, 0, [[78.99, -49.32], [78.75, -46.5], [76.08, -46.72], [76.27, -49.41]]],
  [1040748908, 27, 21, 'dome', 6, 0, [[45.97, -4.02], [46.01, -21.46], [63.78, -21.58], [63.78, -3.67]]],
  [1040748909, 27, 21, 'hipped', 6, 0, [[-13.94, -4.26], [-13.93, -22.12], [12.18, -22.02], [12.19, -4.11]]],
  [1040748904, 22, 18, 'gabled', 2, 0, [[-17.76, 39.13], [-17.6, 32.36], [17.85, 32.67], [17.71, 39.55]]],
  [1040748903, 20, 18, 'flat', 0, 0, [[17.71, 39.55], [17.85, 32.67], [-17.6, 32.36], [-17.73, 29.82], [16.15, 30.05], [20.97, 30.83], [20.95, 41.8], [16.2, 42.03], [-17.69, 41.88], [-17.76, 39.13]]],
  [1040748920, 20, 0, 'flat', 0, 0, [[20.97, 30.83], [23.46, 33.26], [23.52, 39.4], [20.95, 41.8]]],
  [1040748923, 13, 0, 'mansard', 2, 0, [[-68.17, 39.71], [-68.82, 39.73], [-71.36, 39.77], [-74.05, 36.87], [-73.98, 33.58], [-71.32, 31.1], [-68.72, 31.09], [-67.95, 31.17], [-65.49, 33.84], [-65.57, 37.05]]],
  [1040748910, 7, 0, 'mansard', 3, 0, [[81.51, 21.69], [78.14, 18.19], [78.23, 14.48], [81.62, 11.16], [85.81, 11.12], [88.94, 14.53], [88.89, 17.94], [85.58, 21.61]]],
]


// ---------------------------------------------------------------------------
// What each OSM part is drawn as.
const GLASS_BLOCKS = new Set([1040748919, 1040748921, 1040748922, 1040748907, 1040748918, 1040748917, 1040748908, 1040748909, 1040748904, 1040748920, 1040748923, 1040748910])
const CONCRETE = new Set([1040748914, 1040748915, 1040748916])
/**
 * Rooftop skylights: OSM gives these two only a glass roof (no glass walls;
 * way/1040748904 has building:colour lightgrey), standing 18 m up on the
 * gallery roof. Their low walls are light grey, the roof glass, so the back
 * (north) shows no glass wall where there is none.
 */
const SKYLIGHTS = new Set([1040748904, 1040748921])
/** Parts OSM stands on way/1040748926 at 18 m, which this model lowers to 14 m (see HEIGHT); they come down with it. */
const ON_LOWERED = new Set([1040748921, 1040748922])
/** Heights changed from OSM, with the reason in the header. */
const HEIGHT: Record<number, number> = { 1040748918: 12.5, 1040748914: 12.5, 1040748915: 12.5, 1040748916: 12.5, 1040748924: 9, 1040748912: 9.5, 1040748911: 9.5, 1041012164: 9, 1040748926: 14 }
const PLINTH = 4.5
const DECK = 23
/** The Great Hall's base glass and skirts stand 2 m above OSM's (18/21 m), photo-scaled (see header). */
const GH_LIFT = 2
/** The Great Hall's centre (centroid of OSM way/1040701366, its top). */
const GHC: XY = [-33.9, -42.2] // the Great Hall's pink granite base, below its glass

type P = { id: number; h: number; min: number; shape: string; rh: number; dir: number; r: XY[]; kind: 'gh' | 'glass' | 'granite' | 'concrete'; frame?: boolean }

function parts(): P[] {
  const out: P[] = []
  // The Great Hall's base tier as OSM maps it; the upper tiers (OSM's h31.5
  // and h42 skillion rings) are cut to a deck at 21 m and drawn instead as
  // the real pavilions and lantern (see crown()).
  for (const [id, h, min, shape, rh, dir, r] of GH)
    out.push(h > 21.5 ? { id, h: DECK, min, shape: 'flat', rh: 0, dir: 0, r, kind: 'gh' } : { id, h: h + GH_LIFT, min, shape, rh, dir, r, kind: 'gh' })
  for (const [id, h, min, shape, rh, dir, r] of OTHER) if (id !== 1040748907)
    // parts standing on the long granite block (way/1040748926) go down with it (18 -> 14 m)
    out.push({ id, h: (HEIGHT[id] ?? h) - (ON_LOWERED.has(id) ? 4 : 0), min: min - (ON_LOWERED.has(id) ? 4 : 0), shape, rh, dir, r, kind: GLASS_BLOCKS.has(id) ? 'glass' : CONCRETE.has(id) ? 'concrete' : 'granite', frame: id === 1040748903 })
  return out
}

/** The downslope unit vector, in the model frame, of a compass direction. */
const downslope = (deg: number): XY => {
  const a = ((deg - BEARING) * Math.PI) / 180
  return [Math.sin(a), Math.cos(a)]
}
/** The height of a part's wall top (its roof's eaves) at a point of its ring. */
function wallTop(p: P, q: XY): number {
  if (p.shape === 'skillion') {
    const d = downslope(p.dir), s = p.r.map((v) => v[0] * d[0] + v[1] * d[1])
    const lo = Math.min(...s), hi = Math.max(...s), t = (q[0] * d[0] + q[1] * d[1] - lo) / (hi - lo || 1)
    return p.h - p.rh * t
  }
  if (p.shape === 'flat') return p.h
  return p.h - p.rh
}

const key = (a: XY) => `${a[0].toFixed(1)},${a[1].toFixed(1)}`

export type Mats = { granite: Part; trim: Part; win: Part; glass: Part; roof: Part; frame: Part }

function quad(p: Part, a: V3, b: V3, c: V3, d: V3) { p.quad(a, b, c, d) }

/** One wall strip between heights za0..za1 at a and zb0..zb1 at b (ring order a→b). */
function strip(p: Part, a: XY, b: XY, za0: number, zb0: number, za1: number, zb1: number) {
  if (za1 - za0 < 0.02 && zb1 - zb0 < 0.02) return
  za1 = Math.max(za1, za0); zb1 = Math.max(zb1, zb0)
  if (za1 - za0 < 0.02) p.tri([a[0], a[1], za0], [b[0], b[1], zb0], [b[0], b[1], zb1])
  else if (zb1 - zb0 < 0.02) p.tri([a[0], a[1], za0], [b[0], b[1], zb0], [a[0], a[1], za1])
  else quad(p, [a[0], a[1], za0], [b[0], b[1], zb0], [b[0], b[1], zb1], [a[0], a[1], za1])
}

/** A cap over a ring at per-vertex heights. */
function capZ(p: Part, r: XY[], z: (q: XY) => number) {
  for (const [i, j, k] of triangulate(r)) p.tri([r[i][0], r[i][1], z(r[i])], [r[j][0], r[j][1], z(r[j])], [r[k][0], r[k][1], z(r[k])])
}

const len2 = (a: XY, b: XY) => Math.hypot(b[0] - a[0], b[1] - a[1])
/** The ring's oriented box along its longest edge: centre, unit axis, half-length, half-width. */
function obox(r: XY[]) {
  let best = 0, u: XY = [1, 0]
  r.forEach((a, i) => { const b = r[(i + 1) % r.length], L = len2(a, b); if (L > best) { best = L; u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L] } })
  const v: XY = [-u[1], u[0]]
  const su = r.map((q) => q[0] * u[0] + q[1] * u[1]), sv = r.map((q) => q[0] * v[0] + q[1] * v[1])
  const u0 = Math.min(...su), u1 = Math.max(...su), v0 = Math.min(...sv), v1 = Math.max(...sv)
  const cu = (u0 + u1) / 2, cv = (v0 + v1) / 2
  return { c: [u[0] * cu + v[0] * cv, u[1] * cu + v[1] * cv] as XY, u, v, hl: (u1 - u0) / 2, hw: (v1 - v0) / 2 }
}
const at = (c: XY, u: XY, v: XY, s: number, t: number): XY => [c[0] + u[0] * s + v[0] * t, c[1] + u[1] * s + v[1] * t]

/** Inset a convex-ish ccw ring towards its centroid by d (for mansard tops). */
function shrink(r: XY[], d: number): XY[] {
  const cx = r.reduce((s, q) => s + q[0], 0) / r.length, cy = r.reduce((s, q) => s + q[1], 0) / r.length
  return r.map((q) => { const L = Math.hypot(q[0] - cx, q[1] - cy) || 1; return [q[0] - ((q[0] - cx) * d) / L, q[1] - ((q[1] - cy) * d) / L] as XY })
}

/** The pitched roofs OSM tags: gabled, hipped, pyramidal (and the square "dome"), mansard. */
function pitched(p: P, M: Mats, D: boolean) {
  const roofP = M.glass, z0 = p.h - p.rh, z1 = p.h
  if (p.shape === 'mansard') {
    const top = shrink(p.r, p.rh * 0.75)
    for (let i = 0; i < p.r.length; i++) {
      const j = (i + 1) % p.r.length
      quad(roofP, [p.r[i][0], p.r[i][1], z0], [p.r[j][0], p.r[j][1], z0], [top[j][0], top[j][1], z1], [top[i][0], top[i][1], z1])
    }
    capZ(roofP, top, () => z1)
    return
  }
  const { c, u, v, hl, hw } = obox(p.r)
  const E = (s: number, t: number, z: number): V3 => { const q = at(c, u, v, s, t); return [q[0], q[1], z] }
  if (p.shape === 'gabled') {
    // eaves on the long sides, gable ends in the wall's own glass
    const A = E(-hl, -hw, z0), B = E(hl, -hw, z0), C = E(hl, hw, z0), Dd = E(-hl, hw, z0), R0 = E(-hl, 0, z1), R1 = E(hl, 0, z1)
    quad(roofP, A, B, R1, R0)
    quad(roofP, C, Dd, R0, R1)
    M.win.tri(B, C, R1)
    M.win.tri(Dd, A, R0)
    return
  }
  // hipped, pyramidal, dome: a hip roof whose ridge shrinks to a point on a square
  const ridge = Math.max(0, hl - hw)
  const A = E(-hl, -hw, z0), B = E(hl, -hw, z0), C = E(hl, hw, z0), Dd = E(-hl, hw, z0), R0 = E(-ridge, 0, z1), R1 = E(ridge, 0, z1)
  quad(roofP, A, B, R1, R0)
  quad(roofP, C, Dd, R0, R1)
  roofP.tri(B, C, R1)
  roofP.tri(Dd, A, R0)
  if (D && p.shape !== 'pyramidal') {
    // the glazing frame of the court roofs: hips and a ridge in trim
    for (const [a, b] of [[A, R0], [B, R1], [C, R1], [Dd, R0], [R0, R1]] as [V3, V3][]) bar(M.trim, a, b, 0.35, 0.3)
  }
}

/** A bar between two points, w wide and t deep, square to its run. */
function bar(p: Part, A: V3, B: V3, w: number, t: number) {
  const ax = [B[0] - A[0], B[1] - A[1], B[2] - A[2]] as V3, L = Math.hypot(...ax) || 1
  const a: V3 = [ax[0] / L, ax[1] / L, ax[2] / L]
  let s: V3 = [a[1], -a[0], 0]
  const ls = Math.hypot(...s)
  s = ls < 1e-6 ? [1, 0, 0] : [s[0] / ls, s[1] / ls, 0]
  const up: V3 = [s[1] * a[2] - s[2] * a[1], s[2] * a[0] - s[0] * a[2], s[0] * a[1] - s[1] * a[0]]
  const C = (P: V3, i: number): V3 => { const ss = i === 0 || i === 3 ? w / 2 : -w / 2, uu = i < 2 ? t / 2 : -t / 2; return [P[0] + s[0] * ss + up[0] * uu, P[1] + s[1] * ss + up[1] * uu, P[2] + s[2] * ss + up[2] * uu] }
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    p.quad(C(A, i), C(B, i), C(B, j), C(A, j))
    p.quad(C(A, j), C(B, j), C(B, i), C(A, i))
  }
}

/** A vertical box (pier), optionally chamfered at its top. */
function pier(p: Part, x: number, y: number, hx: number, hy: number, z0: number, z1: number, u: XY = [1, 0]) {
  const v: XY = [-u[1], u[0]]
  const ring = (z: number, k = 0): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => {
    const q = at([x, y], u, v, a * (hx - k), b * (hy - k)); return [q[0], q[1], z] as V3
  })
  const b = Math.min(0.25, hx * 0.4)
  p.loft([ring(z0), ring(z1 - b), ring(z1, b)])
  p.cap(ring(z1, b), true)
}

/** A chamfered square ring (8 corners, ccw) about c, half-size a, chamfer k. */
function chamferSq(c: XY, a: number, k: number): XY[] {
  const P: XY[] = [[a, -a + k], [a, a - k], [a - k, a], [-a + k, a], [-a, a - k], [-a, -a + k], [-a + k, -a], [a - k, -a]]
  return P.map(([x, y]) => [c[0] + x, c[1] + y] as XY)
}

/**
 * A glass pavilion of the crown: vertical glass walls z0..z1 on a chamfered
 * square, then a steep frustum of glass to a small flat top at z2, its eight
 * facets edged in the pale steel frame (photos: GarrettRock 2005, Jeangagnon 003).
 */
function pavilion(M: Mats, D: boolean, c: XY, a: number, k: number, z0: number, z1: number, top: number, z2: number) {
  const r0 = chamferSq(c, a, k), r1 = chamferSq(c, top, top * (k / a))
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8
    quad(M.win, [r0[i][0], r0[i][1], z0], [r0[j][0], r0[j][1], z0], [r0[j][0], r0[j][1], z1], [r0[i][0], r0[i][1], z1])
    quad(M.glass, [r0[i][0], r0[i][1], z1], [r0[j][0], r0[j][1], z1], [r1[j][0], r1[j][1], z2], [r1[i][0], r1[i][1], z2])
  }
  capZ(M.frame, r1, () => z2)
  // a pale steel sill where the walls meet the roof, bold enough for a phone
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8
    bar(M.frame, [r0[i][0], r0[i][1], z1], [r0[j][0], r0[j][1], z1], D ? 0.35 : 0.5, D ? 0.35 : 0.5)
    if (D) {
      bar(M.frame, [r0[i][0], r0[i][1], z1], [r1[i][0], r1[i][1], z2], 0.25, 0.2)
      bar(M.frame, [r0[i][0], r0[i][1], z0], [r0[i][0], r0[i][1], z1], 0.25, 0.25)
      // mid rail across each sloped facet and a transom on the walls
      const m = 0.5, A: V3 = [r0[i][0] + (r1[i][0] - r0[i][0]) * m, r0[i][1] + (r1[i][1] - r0[i][1]) * m, z1 + (z2 - z1) * m]
      const B: V3 = [r0[j][0] + (r1[j][0] - r0[j][0]) * m, r0[j][1] + (r1[j][1] - r0[j][1]) * m, z1 + (z2 - z1) * m]
      bar(M.frame, A, B, 0.2, 0.15)
      transoms(M.frame, r0[i], r0[j], z0, z0, z1, z1, 2.6)
      // two mullions per wall facet and two ribs up each sloped facet
      for (const t of [1 / 3, 2 / 3]) {
        const a: XY = [r0[i][0] + (r0[j][0] - r0[i][0]) * t, r0[i][1] + (r0[j][1] - r0[i][1]) * t]
        const b: XY = [r1[i][0] + (r1[j][0] - r1[i][0]) * t, r1[i][1] + (r1[j][1] - r1[i][1]) * t]
        bar(M.frame, [a[0], a[1], z0], [a[0], a[1], z1], 0.16, 0.16)
        bar(M.frame, [a[0], a[1], z1], [b[0], b[1], z2], 0.16, 0.14)
      }
    }
  }
}

/**
 * A crisp glass pyramid on a square (axis-aligned, half-size a) from z0 to an
 * apex: steep straight facets meeting in a point, the hips edged in pale
 * steel; in the detail model, ribs and rails across each facet.
 */
function pyramid(M: Mats, D: boolean, c: XY, a: number, z0: number, apex: number, finialTo = 0) {
  const B: V3[] = [[c[0] - a, c[1] - a, z0], [c[0] + a, c[1] - a, z0], [c[0] + a, c[1] + a, z0], [c[0] - a, c[1] + a, z0]]
  const T: V3 = [c[0], c[1], apex]
  for (let i = 0; i < 4; i++) M.glass.tri(B[i], B[(i + 1) % 4], T)
  for (let i = 0; i < 4; i++) bar(M.frame, B[i], T, D ? 0.28 : 0.45, D ? 0.24 : 0.4)
  if (D) for (let i = 0; i < 4; i++) {
    const P = B[i], Q = B[(i + 1) % 4]
    const L = (p: V3, q: V3, t: number): V3 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t]
    for (const t of [0.25, 0.5, 0.75]) bar(M.frame, L(P, Q, t), T, 0.14, 0.12)
    for (const h of [0.22, 0.45, 0.68]) bar(M.frame, L(P, T, h), L(Q, T, h), 0.14, 0.12)
  }
  if (finialTo > apex) bar(M.frame, [c[0], c[1], apex - 0.3], [c[0], c[1], finialTo], 0.3, 0.3)
}

/**
 * The Great Hall's crown above its base tier, in clear pyramidal tiers
 * (photos: Jeangagnon 003, GarrettRock 2005): four glass pyramids on the
 * diagonals, rising straight from the skirts to points at 34 m, and over
 * them the lantern, a square glass shaft whose tall sharp pyramid ends in a
 * small finial; its apex is OSM's 42.7 m.
 */
function crown(M: Mats, D: boolean) {
  const [cx, cy] = GHC
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]])
    pyramid(M, D, [cx + sx * 6.0, cy + sy * 6.0], 5.2, DECK - 1, 34)
  // the lantern's shaft, hidden below the pavilions' points, then its pyramid
  const a = 6.2, Z = 30
  const r: XY[] = [[cx - a, cy - a], [cx + a, cy - a], [cx + a, cy + a], [cx - a, cy + a]]
  for (let i = 0; i < 4; i++) {
    const p = r[i], q = r[(i + 1) % 4]
    M.win.quad([p[0], p[1], DECK - 0.5], [q[0], q[1], DECK - 0.5], [q[0], q[1], Z], [p[0], p[1], Z])
    if (D) transoms(M.frame, p, q, DECK - 0.5, DECK - 0.5, Z, Z, 2.6)
  }
  pyramid(M, D, [cx, cy], a, Z, 42.7, 43.6)
}

function build(D: boolean) {
  const M: Mats = { granite: new Part(), trim: new Part(), win: new Part(), glass: new Part(), roof: new Part(), frame: new Part() }
  const all = parts()

  // Edges shared between parts: a wall is drawn only where no neighbour covers it.
  const edges = new Map<string, P[]>()
  for (const p of all) p.r.forEach((a, i) => {
    const b = p.r[(i + 1) % p.r.length], k1 = key(a) + '|' + key(b), k2 = key(b) + '|' + key(a)
    for (const k of [k1, k2]) { if (!edges.has(k)) edges.set(k, []); edges.get(k)!.push(p) }
  })
  /** Exposed wall edges of the Great Hall, for its piers and portal beams. */
  const ghOuter: [XY, XY, number, number][] = []

  for (const p of all) {
    const n = p.r.length
    for (let i = 0; i < n; i++) {
      const a = p.r[i], b = p.r[(i + 1) % n]
      const nb = (edges.get(key(a) + '|' + key(b)) ?? []).filter((q) => q !== p)
      let ta = wallTop(p, a), tb = wallTop(p, b)
      // Intervals covered by neighbours at each end.
      let lo: [number, number] = [p.min, p.min]
      let covA = [p.min, p.min], covB = [p.min, p.min]
      for (const q of nb) {
        if (q.min <= p.min + 0.05) { covA[1] = Math.max(covA[1], wallTop(q, a)); covB[1] = Math.max(covB[1], wallTop(q, b)) }
      }
      lo = [Math.max(p.min, covA[1]), Math.max(p.min, covB[1])]
      if (ta - lo[0] < 0.05 && tb - lo[1] < 0.05) continue
      const wallPart = p.kind === 'granite' ? M.granite : p.kind === 'concrete' ? M.trim : p.frame || SKYLIGHTS.has(p.id) ? M.roof : M.win
      if (p.kind === 'gh') {
        // granite plinth, glass above
        const s0 = Math.min(PLINTH, ta), s1 = Math.min(PLINTH, tb)
        if (lo[0] < PLINTH || lo[1] < PLINTH) strip(M.granite, a, b, lo[0], lo[1], Math.max(lo[0], s0), Math.max(lo[1], s1))
        strip(M.win, a, b, Math.max(lo[0], PLINTH), Math.max(lo[1], PLINTH), ta, tb)
        if (nb.length === 0 && p.h >= 17) ghOuter.push([a, b, ta, tb])
        transoms(M.frame, a, b, Math.max(lo[0], PLINTH), Math.max(lo[1], PLINTH), ta, tb, D ? 2.6 : 5.2, D ? 0.28 : 0.45)
      } else {
        strip(wallPart, a, b, lo[0], lo[1], ta, tb)
        if (D && wallPart === M.win && p.id !== 1040748919) transoms(M.trim, a, b, lo[0], lo[1], ta, tb, 3.6)
      }
    }
    // Roofs.
    if (p.shape === 'flat' || p.shape === 'skillion') {
      const roofP = p.kind === 'granite' || p.frame ? M.roof : p.kind === 'concrete' ? M.trim : M.glass
      capZ(roofP, p.r, (q) => wallTop(p, q))
      if (D && p.kind === 'gh') {
        // the glazing frame of every glass facet
        for (let i = 0; i < n; i++) {
          const a = p.r[i], b = p.r[(i + 1) % n]
          // centred on the eave, 0.3 deep: its top 0.15 m over the glass
          // roof and its bottom 0.15 m under it (a 0.16 m bar sitting on the
          // roof lay in the roof's plane)
          bar(M.frame, [a[0], a[1], wallTop(p, a)], [b[0], b[1], wallTop(p, b)], 0.22, 0.3)
        }
      }
    } else pitched(p, M, D)
  }

  crown(M, D)

  // --- The Great Hall's concrete piers: one at each outer corner of its
  // stepped base, standing proud of the glass and rising past it to portal
  // beams (photos: Jeangagnon 002/003, GarrettRock).
  const corners = new Map<string, { q: XY; n: XY[] }>()
  for (const [a, b] of ghOuter) {
    const L = len2(a, b), nrm: XY = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L]
    for (const q of [a, b]) { const k = key(q); if (!corners.has(k)) corners.set(k, { q, n: [] }); corners.get(k)!.n.push(nrm) }
  }
  const PIER_TOP = 26, PW = 0.75
  const pierAt = new Map<string, XY>()
  for (const [k, { q, n }] of corners) {
    const sx = n.reduce((s, v) => s + v[0], 0), sy = n.reduce((s, v) => s + v[1], 0), L = Math.hypot(sx, sy)
    if (L < 0.5) continue // a re-entrant step: no pier
    const o: XY = [q[0] + (sx / L) * 1.6, q[1] + (sy / L) * 1.6]
    // the pier by the colonnade's west end stood with its face in the plane
    // of the colonnade's glass (y -44.71 from x -14.05): set it just west
    if (o[0] + PW > -14.1 && o[0] - PW < 70.8 && Math.abs(o[1] - PW + 44.71) < 0.1) o[0] = -14.1 - PW
    // one pier per bay: skip corners of the small diagonal steps
    if ([...pierAt.values()].some((p) => len2(p, o) < 4.5)) continue
    pierAt.set(k, o)
    pier(M.trim, o[0], o[1], PW, PW, 0, PIER_TOP, [1, 0])
  }
  for (const [a, b] of ghOuter) {
    const A = pierAt.get(key(a)), B = pierAt.get(key(b))
    if (A && B && len2(A, B) < 12) bar(M.trim, [A[0], A[1], PIER_TOP - 0.7], [B[0], B[1], PIER_TOP - 0.7], 0.9, 1.2)
  }

  // --- The colonnade (OSM way/1040748919): its front on the plaza is a row
  // of tall paired concrete piers carrying a beam, in front of the glass.
  // About 20 bays between the Great Hall and the entrance pavilion (jf01).
  const CX0 = -12.8, CX1 = 69.6, CY = -44.6, NB = 20, CTOP = 21.2
  for (let k = 0; k <= NB; k++) {
    const x = CX0 + ((CX1 - CX0) * k) / NB
    if (D) {
      pier(M.trim, x - 0.55, CY - 1.3, 0.3, 1.1, 0, CTOP)
      pier(M.trim, x + 0.55, CY - 1.3, 0.3, 1.1, 0, CTOP)
      for (const z of [7.2, 14.2]) bar(M.trim, [x - 0.55, CY - 1.3, z], [x + 0.55, CY - 1.3, z], 1.4, 0.5)
      bar(M.trim, [x, CY - 1.6, CTOP - 0.5], [x, CY + 4.5, CTOP - 0.5], 0.6, 0.6)
    } else pier(M.trim, x, CY - 1.3, 0.6, 1.1, 0, CTOP)
  }
  bar(M.trim, [CX0 - 0.6, CY - 1.3, CTOP - 0.55], [CX1 + 0.6, CY - 1.3, CTOP - 0.55], 2.2, 1.1)
  // transom bars before the glass (y -44.71 to -44.63): solid, 0.15 m or
  // more clear of it and 6 cm clear of the piers' backs (y -44.8)
  if (D) for (let z = 3.6; z < 18; z += 3.6) bar(M.frame, [-14, -44.93, z], [70.8, -44.93, z], 0.14, 0.22)

  // --- The entrance pavilion (way/1040748907 on 1040748918): a glass box,
  // a hipped glass skirt up to the octagonal drum, the drum and its cap.
  // Photo-scaled (jf01, against the colonnade's 21 m): box to 12.5 m, skirt
  // to 15 m, drum walls to 23.5 m, a low cap to 27 m (OSM's 21 m was a guess).
  const EC: XY = [84.3, -41.5]
  const skirt = chamferSq(EC, 8.4, 3.4), base = chamferSq(EC, 5.4, 2.2)
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8
    quad(M.glass, [skirt[i][0], skirt[i][1], 12.55], [skirt[j][0], skirt[j][1], 12.55], [base[j][0], base[j][1], 15], [base[i][0], base[i][1], 15])
  }
  pavilion(M, D, EC, 5.4, 2.2, 15, 23.5, 1.2, 27)
  // cruciform concrete piers carry the box's corners (jf01)
  for (const [x, y] of [[77.4, -48.0], [91.0, -48.0], [90.7, -34.8], [77.2, -34.8]] as XY[]) {
    pier(M.trim, x, y, 1.2, 0.4, 0, 13.4)
    pier(M.trim, x, y, 0.4, 1.2, 0, 13.4)
  }
  return M
}

function materials(M: Mats): Array<{ part: Part; material: MaterialSpec }> {
  const lit = (_p: V3, n: V3) => (n[2] > 0.6 ? 0.2 : 0.8)
  return [
    { part: M.granite, material: { ...finish('ngc-pink-granite', 0xcfc2b9), floodlight: (_p, n) => (n[2] > 0.6 ? 0.1 : 0.35) } },
    { part: M.trim, material: { ...finish('ngc-concrete', 0xd2cec5), floodlight: lit } },
    { part: M.win, material: { ...PALETTE.window, color: 0xb2c1bd } },
    { part: M.glass, material: windowVariant(2, 0xbdcac6) },
    { part: M.frame, material: finish('ngc-steel', 0xdfe3e2, 0.5) },
    { part: M.roof, material: { ...PALETTE.roof, color: 0xd5cec6 } },
  ]
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const used = parts.filter((p) => p.part.triangles > 0)
  const triangles = used.reduce((t, { part }) => t + part.triangles, 0)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('National Gallery of Canada', used, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: BEARING, elevation: 0, height: 43.6, anchor: [LNG, LAT],
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

/** Horizontal transom bands across a glass wall (detail model only). */
function transoms(p: Part, a: XY, b: XY, za0: number, zb0: number, za1: number, zb1: number, step: number, t = 0.28) {
  const L = len2(a, b)
  if (L < 1.2) return
  // solid bars standing o out from the glass, with top and bottom faces
  // (flat bands 6 cm over the glass flickered on the map)
  const n: XY = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L], o = 0.2
  for (let z = Math.ceil((Math.min(za0, zb0) + 0.5) / step) * step; z < Math.min(za1, zb1) - 0.6; z += step) {
    if (z < Math.max(za0, zb0) + 0.3) continue
    if (z < 7.5) continue // the ground rises up to 7 m round the site: no bars buried in it
    const A: V3 = [a[0] + n[0] * o, a[1] + n[1] * o, z], B: V3 = [b[0] + n[0] * o, b[1] + n[1] * o, z]
    const A0: V3 = [a[0], a[1], z], B0: V3 = [b[0], b[1], z]
    p.quad(A, B, [B[0], B[1], z + t], [A[0], A[1], z + t])
    p.quad([A0[0], A0[1], z + t], [A[0], A[1], z + t], [B[0], B[1], z + t], [B0[0], B0[1], z + t])
    p.quad(A0, B0, B, A)
  }
}

await write('ott-national-gallery.glb', materials(build(false)), 6500, 250_000)
await write('ott-national-gallery.detail.glb', materials(build(true)), 40_000, 1536 * 1024)
