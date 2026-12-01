/**
 * Canadian Museum of History / Musée canadien de l'histoire, 100 rue
 * Laurier, Gatineau, across the Ottawa River from Parliament Hill (Douglas
 * Cardinal, opened 1989) — original procedural geometry, CC0-1.0.
 * bun generators/ott-museum-of-history.ts
 *
 * Writes two levels of detail in the same frame (as tokyo-skytree.ts):
 *  - models/ott-museum-of-history.glb, the low model (≤ 6,500 triangles);
 *  - models/ott-museum-of-history.detail.glb, drawn from zoom 16: the OSM
 *    curves at full resolution, each stone band with its full rounded lip,
 *    smoother copper vault and domes.
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground at
 * the anchor. Bearing 0: the building has no straight axis, so the frame is
 * the compass frame. Anchor -75.708943, 45.429619: the area-weighted centroid
 * of the two wings' outlines (OSM way/68588595, the public wing, and
 * way/68588601, the curatorial wing). OSM way/128441158 is the museum's
 * grounds (tourism=museum), not a building, so it is not in `replaces`.
 *
 * Identity (from the photos below):
 *  1. The Grand Hall facing the river: a long curved wall of glass behind
 *     tall pale piers, a deep curving band of Tyndall stone over it, and the
 *     long green copper vault on top, with the theatre's copper dome and a
 *     small dome beside it (Michel Rathwell, Wladyslaw, remundo).
 *  2. The curatorial wing: a long curving wing of stacked horizontal bands
 *     of buff Tyndall stone, each a rounded lip over a recessed ribbon
 *     window, stepping back on the plaza side; the bands swell up and down
 *     together like rock strata (remundo).
 *  3. The public wing's lower layered terraces and copper-roofed galleries
 *     to the south-west (remundo, Michel Rathwell).
 * Every curve is a real curve: the plan is OSM's curved outlines (rings in
 * the model frame below, simplified to 0.15 m, and to 0.7 m for the low
 * model), and walls are smooth-shaded lofts of a band profile. Roofs start
 * on their walls' own top edge: the Grand Hall's copper and the curatorial
 * wing's swelling roofs are smooth height fields triangulated through the
 * ring itself (no gap at the eave, no facets), not insets of a simplified
 * ring or caps ear-clipped across the swell.
 *
 * Heights. No lidar in Canada; OSM's are estimated. The public wing's OSM
 * heights share one datum, the riverside ground (its outline's 27 m equals
 * the theatre dome's top), so they are used from y = 0: terraces 9 and 4,
 * galleries 14-15 and 9-10 under 1 m copper roofs, the dome's drum 18 and
 * dome 27, the small dome 14-19, the entrance canopy 6-8 (OSM). The Grand
 * Hall is photo-scaled from Michel Rathwell's view from the Alexandra
 * Bridge (glass : stone band : vault = 95 : 50 : 35 px) to OSM's 27 m
 * total: glass to 14, band to 21.5, vault crest 27; OSM's copper part
 * (way/1043614698, 14-20) maps only the crest, but the photos show copper
 * over the whole hall from the band up, so the vault is drawn over the
 * hall's ring (way/1043614704). Piers every ~9 m (about 12 bays on the
 * photo). The curatorial wing's OSM tiers (4.5, 8, 11.5, 15 m) are from its
 * own ground on the plaza, which is 4.4 m above the public wing's lowest
 * ground (tools/terrain.ts); they are raised to 4 m tiers (5, 9, 13, 17)
 * to match the four ribbon windows and crest seen on remundo's photo from the plaza, and
 * the strata swell by up to 4 m along the wing (estimated from the same).
 * Below the plaza the curatorial wing's base is a plain plinth, and the
 * parts on the higher ground by rue Laurier carry fewer bands, so no band
 * ledge ends up under the street (tools/terrain.ts check).
 *
 * Colour, from daylight photos pulled to the palette: Tyndall stone buff
 * #dccdb3; copper patina #6a9481 (darker and greener than the Hill's
 * copper, as on Michel Rathwell's photo); flat roofs light grey-buff;
 * windows the palette window. Night (Shawn Kent's night photo, Wladyslaw's
 * dusk photo): the Grand Hall's glass and the ribbon windows glow, the stone
 * is washed with light.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - The Canadian Museum of Civilization (40228035045).jpg, Michel Rathwell,
 *    CC BY 2.0 https://commons.wikimedia.org/wiki/File:The_Canadian_Museum_of_Civilization_(40228035045).jpg
 *  - Canadian Museum of History (30397442792).jpg, (29881703303).jpg,
 *    (29882015633).jpg, remundo, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:Canadian_Museum_of_History_(30397442792).jpg
 *    https://commons.wikimedia.org/wiki/File:Canadian_Museum_of_History_(29881703303).jpg
 *    https://commons.wikimedia.org/wiki/File:Canadian_Museum_of_History_(29882015633).jpg
 *  - Gatineau - QC - Museum of Civilisation.jpg, Wladyslaw, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Gatineau_-_QC_-_Museum_of_Civilisation.jpg
 *  - Gatineau - QC - Museum of Civilisation3.jpg, Wladyslaw, CC BY 3.0
 *    https://commons.wikimedia.org/wiki/File:Gatineau_-_QC_-_Museum_of_Civilisation3.jpg
 *  - Canadian Museum of History (42410680874).jpg, Shawn Kent, CC BY 2.0 (night)
 *    https://commons.wikimedia.org/wiki/File:Canadian_Museum_of_History_(42410680874).jpg
 *  - Canadian Museum of Civilization panorama.jpg, Óðinn, CC BY-SA 2.5 ca
 *    https://commons.wikimedia.org/wiki/File:Canadian_Museum_of_Civilization_panorama.jpg
 *  - Canadian Museum of Civilization, front entrance.jpg, Editor at Large,
 *    CC BY-SA 2.5 https://commons.wikimedia.org/wiki/File:Canadian_Museum_of_Civilization,_front_entrance.jpg
 * OSM ways 68588595, 68588601 and parts
 * (ODbL). Facts: Wikipedia "Canadian Museum of History" (architect, Tyndall
 * stone cladding, copper roof, 1989). No look-only sources. No commercial
 * imagery.
 *
 * Doubts: all heights are estimates (OSM's own or photo-scaled); the
 * curatorial wing's river side and the roofs are not seen in any photo, so
 * the roofs are plain; the extent of the copper over the Grand Hall is read
 * from oblique photos; the band count per terrace is simplified; OSM's thin
 * glass part (way/1043614709) is drawn as the hall's glass wall on the
 * hall's own ring, by which way each wall faces (north-west round to
 * south-east).
 *
 * Flicker pass: in the low model each band's lip is bevelled 0.15 m on top
 * instead of ending in a flat ledge, which lay in the plane of a
 * neighbouring block's roof (block 1043614695's 9 m roof under
 * 1043614705's band, and the 9 m blocks' shared edges); the detail model's
 * rounded lips were already clear.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { triangulate, inset } from './chi-aon-center'
import { simplify } from './dc-national-cathedral'

type XY = [number, number]
/** [OSM way id, height, min_height, roof:shape, roof:height, ring (model frame = compass frame, ccw)] */
type Row = [number, number, number, string, number, XY[]]

const BEARING = 0
const LNG = -75.708943, LAT = 45.429619

const PARTS: Row[] = [
  [1043614694, 19, 14, 'dome', 5, [[-18.48, 3.74], [-15.71, 2.24], [-12.60, 1.68], [-9.47, 2.09], [-6.62, 3.44], [-4.33, 5.61], [-2.82, 8.36], [-2.25, 11.44], [-2.66, 14.56], [-4.02, 17.39], [-6.20, 19.66], [-8.98, 21.16], [-12.09, 21.73], [-15.22, 21.32], [-18.07, 19.97], [-20.36, 17.80], [-21.87, 15.05], [-22.44, 11.96], [-22.02, 8.85], [-20.66, 6.02]]],
  [1043614695, 9, 0, 'flat', 0, [[-65.63, -52.48], [-61.23, -57.01], [-55.42, -59.50], [-49.19, -59.67], [-43.53, -57.69], [-39.23, -53.36], [-36.04, -48.48], [-35.09, -41.03], [-35.19, -33.33], [-33.47, -30.36], [-29.91, -28.67], [-26.19, -29.95], [-21.37, -34.94], [-9.16, -51.75], [12.00, -74.75], [32.01, -90.57], [52.81, -103.53], [55.43, -100.98], [60.15, -100.36], [65.80, -102.59], [69.31, -75.48], [52.13, -47.69], [21.33, -17.21], [-9.58, 2.47], [-61.13, -9.71]]],
  [1043614696, 10, 4, 'round', 1, [[-28.84, -77.45], [-16.76, -91.15], [-3.40, -103.27], [12.52, -115.91], [27.93, -126.01], [31.69, -127.36], [35.79, -127.36], [39.08, -126.05], [42.01, -123.77], [44.16, -121.01], [45.05, -117.16], [45.10, -114.79], [42.65, -113.42], [39.55, -113.05], [36.36, -113.99], [33.69, -115.65], [15.56, -103.05], [-3.09, -86.92], [-19.33, -70.02], [-22.26, -69.08], [-22.31, -70.75], [-23.15, -72.98], [-25.24, -75.22], [-28.18, -76.31]]],
  [1043614697, 15, 0, 'round', 1, [[-24.46, -35.15], [-25.66, -37.44], [-28.97, -38.84], [-32.00, -39.00], [-19.54, -58.62], [-3.55, -76.36], [13.52, -91.61], [31.49, -105.19], [49.46, -115.59], [53.59, -116.01], [56.32, -115.59], [58.68, -114.30], [61.14, -112.11], [63.23, -109.36], [65.80, -102.59], [60.15, -100.36], [55.43, -100.98], [52.81, -103.53], [32.01, -90.57], [12.00, -74.75], [-9.16, -51.75], [-21.37, -34.94], [-24.47, -31.73]]],
  [1043614698, 20, 14, 'round', 6, [[-14.55, -30.11], [-1.41, -48.37], [15.04, -65.69], [32.75, -80.90], [51.19, -93.48], [64.38, -100.67], [67.50, -101.56], [70.73, -101.54], [73.83, -100.61], [76.55, -98.85], [78.65, -96.42], [79.98, -93.48], [80.43, -90.29], [79.94, -87.11], [78.58, -84.19], [76.45, -81.78], [53.49, -68.51], [34.73, -53.52], [16.19, -34.06], [4.51, -17.77], [2.37, -15.36], [-0.36, -13.63], [-3.47, -12.75], [-6.71, -12.76], [-9.81, -13.69], [-12.52, -15.45], [-14.63, -17.89], [-15.96, -20.82], [-16.40, -24.01], [-15.92, -27.19]]],
  [1043614699, 4, 0, 'flat', 0, [[49.35, -117.16], [42.65, -113.42], [39.55, -113.05], [36.36, -113.99], [33.69, -115.65], [15.56, -103.05], [-3.09, -86.92], [-19.33, -70.02], [-22.26, -69.08], [-22.31, -70.75], [-23.15, -72.98], [-25.24, -75.22], [-28.18, -76.31], [-29.91, -79.28], [-32.94, -80.79], [-36.66, -81.21], [-40.38, -79.90], [-42.40, -87.01], [-41.44, -85.62], [-39.98, -84.73], [-38.08, -83.95], [-35.88, -83.65], [-33.15, -84.39], [-30.88, -86.25], [-26.09, -87.87], [-22.82, -90.25], [2.46, -111.05], [11.66, -117.97], [23.89, -126.16], [28.99, -128.79], [32.27, -129.59], [35.26, -129.57], [40.52, -127.48], [43.54, -125.01], [47.15, -118.16]]],
  [1043614700, 9, 0, 'flat', 0, [[-42.40, -87.01], [-40.38, -79.90], [-36.66, -81.21], [-32.94, -80.79], [-29.91, -79.28], [-28.18, -76.31], [-25.24, -75.22], [-23.15, -72.98], [-22.31, -70.75], [-22.26, -69.08], [-19.33, -70.02], [-3.09, -86.92], [15.56, -103.05], [33.69, -115.65], [36.36, -113.99], [39.55, -113.05], [42.65, -113.42], [49.35, -117.16], [53.80, -117.24], [56.87, -116.67], [59.34, -115.17], [62.05, -112.58], [64.20, -109.74], [66.17, -104.12], [65.80, -102.59], [63.23, -109.36], [61.14, -112.11], [58.68, -114.30], [56.32, -115.59], [53.59, -116.01], [49.46, -115.59], [31.49, -105.19], [13.52, -91.61], [-3.55, -76.36], [-19.54, -58.62], [-32.00, -39.00], [-28.97, -38.84], [-25.66, -37.44], [-24.46, -35.15], [-24.47, -31.73], [-26.19, -29.95], [-29.91, -28.67], [-33.47, -30.36], [-35.19, -33.33], [-35.09, -41.03], [-36.04, -48.48], [-39.23, -53.36], [-43.53, -57.69], [-46.36, -64.76], [-47.15, -70.49], [-46.51, -75.42], [-43.11, -83.28]]],
  [1043614701, 14, 0, 'flat', 0, [[-75.48, -85.63], [-77.86, -89.42], [-75.85, -91.67], [-73.70, -96.19], [-70.93, -100.04], [-67.78, -102.49], [-61.81, -104.82], [-55.89, -104.61], [-50.18, -103.32], [-46.25, -99.88], [-43.05, -94.13], [-42.55, -91.90], [-42.40, -87.01], [-43.11, -83.28], [-46.51, -75.42], [-47.15, -70.49], [-46.36, -64.76], [-43.53, -57.69], [-49.19, -59.67], [-55.42, -59.50], [-61.23, -57.01], [-65.63, -52.48]]],
  [1043614702, 8, 0, 'flat', 0, [[-78.19, -93.48], [-76.55, -98.81], [-74.97, -103.02], [-72.61, -106.86], [-69.57, -109.84], [-66.26, -112.07], [-61.89, -113.94], [-57.60, -115.18], [-54.68, -115.59], [-52.60, -115.48], [-51.11, -113.92], [-50.23, -112.07], [-49.71, -110.15], [-48.67, -108.65], [-45.58, -107.14], [-43.83, -105.75], [-42.60, -103.60], [-41.98, -101.02], [-43.05, -94.13], [-46.25, -99.88], [-50.18, -103.32], [-55.89, -104.61], [-61.81, -104.82], [-67.78, -102.49], [-70.93, -100.04], [-73.70, -96.19], [-75.85, -91.67], [-77.86, -89.42]]],
  [1043614703, 14, 10, 'flat', 0, [[-70.08, -40.56], [-70.77, -47.17], [-73.33, -53.00], [-76.53, -57.17], [-79.88, -60.59], [-82.08, -63.92], [-85.27, -72.63], [-85.71, -76.43], [-86.30, -86.81], [-85.08, -86.77], [-80.90, -87.65], [-77.86, -89.42], [-75.48, -85.63], [-65.63, -52.48], [-68.57, -46.65]]],
  [1043614704, 14, 10, 'flat', 0, [[-67.62, -11.69], [-64.27, -14.71], [-60.55, -15.75], [-55.26, -15.64], [-50.08, -14.40], [-44.21, -11.69], [-40.49, -9.09], [-39.12, -12.31], [-39.55, -12.73], [-39.97, -14.60], [-36.45, -25.21], [-35.19, -33.33], [-33.47, -30.36], [-29.91, -28.67], [-26.19, -29.95], [-21.37, -34.94], [-9.16, -51.75], [12.00, -74.75], [32.01, -90.57], [52.81, -103.53], [55.43, -100.98], [60.15, -100.36], [65.80, -102.59], [66.17, -104.12], [69.51, -104.02], [73.33, -103.22], [77.04, -101.54], [80.16, -98.86], [82.19, -95.86], [83.19, -92.50], [83.16, -88.79], [82.30, -85.68], [79.15, -77.73], [75.19, -68.67], [70.43, -58.78], [64.59, -49.02], [59.06, -40.90], [53.08, -33.38], [44.64, -24.07], [42.15, -21.43], [36.19, -16.44], [25.05, -7.70], [1.27, 6.90], [0.02, 8.44], [-0.34, 10.79], [-0.30, 13.83], [-1.03, 16.34], [-2.33, 18.91], [-4.80, 21.39], [-8.73, 23.32], [-12.60, 23.90], [-16.14, 23.41], [-19.29, 22.06], [-21.93, 19.62], [-23.59, 16.48], [-24.51, 10.87], [-25.08, 9.49], [-26.44, 8.93], [-28.37, 9.48], [-33.09, 9.71], [-35.61, 8.97], [-45.19, 5.04], [-48.21, 4.47], [-50.80, 4.58], [-53.15, 4.98], [-55.30, 4.74], [-57.83, 3.98], [-60.11, 2.52], [-64.99, 1.03], [-68.12, -0.42], [-70.24, -2.29], [-71.43, -5.22], [-71.34, -9.24], [-70.66, -12.10]]],
  [1043614705, 18, 9, 'flat', 0, [[-38.11, -19.94], [-39.97, -14.60], [-39.55, -12.73], [-39.12, -12.31], [-40.49, -9.09], [-44.21, -11.69], [-50.08, -14.40], [-55.26, -15.64], [-60.55, -15.75], [-64.27, -14.71], [-67.62, -11.69], [-70.66, -12.10], [-70.35, -16.00], [-71.08, -20.48], [-71.71, -27.65], [-70.97, -36.92], [-68.57, -46.65], [-65.63, -52.48], [-61.23, -57.01], [-55.42, -59.50], [-49.19, -59.67], [-43.53, -57.69], [-39.23, -53.36], [-36.04, -48.48], [-35.09, -41.03], [-35.19, -33.33], [-36.45, -25.21]]],
  [1043614706, 27, 18, 'dome', 9, [[-68.88, -18.48], [-69.46, -18.92], [-69.67, -19.54], [-70.29, -25.00], [-69.67, -35.42], [-67.10, -45.88], [-64.01, -52.27], [-59.97, -55.55], [-53.48, -57.42], [-48.24, -57.21], [-42.84, -54.61], [-39.65, -51.23], [-37.08, -46.03], [-36.51, -38.90], [-37.03, -30.00], [-38.87, -21.83], [-40.80, -16.69], [-41.54, -15.48], [-42.32, -15.07], [-43.32, -15.02], [-53.85, -17.15], [-62.44, -18.03], [-68.26, -18.24]]],
  [1043614707, 8, 6, 'flat', 0, [[-49.44, -4.92], [-50.65, -1.17], [-53.37, 0.18], [-57.05, -0.24], [-59.45, -1.69], [-64.58, -3.78], [-71.43, -5.22], [-74.02, -6.52], [-76.22, -8.62], [-77.46, -11.72], [-77.58, -15.13], [-77.26, -18.89], [-77.51, -22.99], [-78.17, -27.53], [-79.62, -31.80], [-80.46, -35.37], [-81.03, -39.53], [-80.54, -47.47], [-81.04, -51.79], [-83.38, -59.58], [-83.83, -61.86], [-84.14, -64.95], [-83.82, -68.61], [-83.81, -73.03], [-84.18, -80.53], [-85.08, -86.77], [-85.26, -91.04], [-81.56, -91.67], [-78.19, -93.48], [-77.86, -89.42], [-75.48, -85.63], [-80.46, -84.84], [-79.47, -74.23], [-75.06, -60.44], [-69.51, -46.81], [-70.08, -21.46], [-68.72, -12.42], [-67.41, -9.44], [-64.58, -7.47]]],
  [1043614708, 10, 5, 'flat', 0, [[-17.44, 12.25], [-15.92, 15.04], [-12.88, 16.31], [-9.87, 15.71], [-8.22, 13.50], [-6.55, 8.66], [-5.73, 7.52], [-4.69, 9.70], [-4.42, 12.44], [-5.12, 15.10], [-6.70, 17.37], [-8.95, 18.97], [-11.63, 19.70], [-14.39, 19.48], [-16.91, 18.33], [-18.89, 16.41], [-20.08, 13.92], [-20.34, 11.18], [-19.65, 8.51], [-18.77, 7.25]]],
  [1043614709, 10, 0, 'flat', 0, [[65.80, -102.59], [70.67, -101.50], [75.60, -99.15], [78.58, -96.13], [79.21, -92.34], [78.06, -87.81], [70.72, -69.44], [59.78, -49.88], [49.83, -35.83], [41.62, -26.31], [39.03, -23.76], [22.80, -10.65], [8.44, -1.69], [-1.46, 3.66], [-4.60, 5.95], [-6.55, 8.66], [-8.22, 13.50], [-9.87, 15.71], [-12.88, 16.31], [-15.92, 15.04], [-17.44, 12.25], [-18.77, 7.25], [-21.32, 4.39], [-35.56, -0.86], [-49.44, -4.92], [-64.58, -7.47], [-67.41, -9.44], [-68.72, -12.42], [-70.08, -21.46], [-69.51, -46.81], [-75.06, -60.44], [-79.47, -74.23], [-80.46, -84.84], [-75.48, -85.63], [-65.63, -52.48], [-61.13, -9.71], [-9.58, 2.47], [21.33, -17.21], [52.13, -47.69], [69.31, -75.48]]],
  [1043614710, 15, 11.5, 'flat', 0, [[-32.00, 176.16], [-41.06, 145.25], [-41.33, 142.29], [-40.86, 139.65], [-37.51, 134.56], [-33.82, 132.46], [-32.87, 131.48], [-31.01, 128.17], [-28.88, 127.16], [-25.45, 127.06], [-23.62, 125.69], [-10.66, 112.75], [-3.77, 100.93], [0.85, 90.03], [1.32, 87.07], [0.77, 84.91], [0.73, 82.41], [1.34, 80.60], [2.87, 78.16], [3.52, 75.43], [3.65, 72.71], [6.32, 67.75], [9.88, 65.02], [16.04, 61.76], [23.84, 56.19], [30.65, 49.81], [36.36, 42.83], [37.95, 40.12], [42.48, 41.33], [48.11, 42.04], [54.58, 41.79], [55.87, 42.00], [56.38, 42.87], [56.69, 44.69], [56.32, 47.19], [53.20, 50.94], [49.93, 56.50], [47.99, 61.58], [46.39, 68.35], [47.08, 71.81], [46.11, 74.48], [45.90, 76.93], [46.44, 79.77], [47.18, 81.40], [47.12, 83.31], [44.69, 87.08], [44.06, 89.18], [44.61, 92.59], [44.14, 93.56], [42.99, 94.65], [41.62, 97.06], [37.65, 109.48], [32.23, 121.58], [31.07, 123.39], [30.91, 125.56], [30.18, 126.98], [28.92, 127.92], [27.59, 129.38], [26.83, 131.31], [26.59, 133.98], [25.75, 135.77], [24.52, 137.10], [22.22, 138.31], [20.09, 140.23], [19.16, 141.94], [18.71, 143.58], [17.34, 144.65], [15.77, 145.25], [11.45, 149.98], [5.72, 155.19], [-0.47, 160.00], [-4.87, 162.91], [-5.91, 164.11], [-6.38, 165.12], [-7.48, 165.83], [-9.13, 165.91], [-10.52, 166.42], [-12.15, 167.67], [-14.43, 170.54], [-15.50, 171.52], [-16.89, 171.94], [-21.29, 171.94], [-23.44, 173.00], [-26.16, 175.56], [-28.16, 175.74], [-29.46, 175.56]]],
  [1043614711, 11.5, 8, 'flat', 0, [[-38.13, 179.90], [-45.15, 149.31], [-45.20, 144.83], [-43.84, 141.08], [-40.96, 137.44], [-38.44, 136.11], [-34.67, 134.77], [-32.34, 133.36], [-31.22, 131.10], [-29.84, 129.46], [-28.19, 128.52], [-22.52, 127.23], [-20.34, 125.40], [-9.05, 113.25], [-2.14, 102.52], [2.55, 90.95], [2.88, 87.23], [2.18, 84.48], [2.47, 82.23], [5.22, 77.11], [5.55, 72.92], [4.96, 69.97], [4.94, 66.21], [8.96, 57.94], [20.59, 50.60], [27.25, 44.10], [31.23, 38.14], [42.48, 41.33], [48.11, 42.04], [54.58, 41.79], [56.44, 42.10], [57.29, 43.02], [58.00, 45.60], [57.31, 48.46], [51.71, 57.00], [49.93, 61.16], [47.80, 68.37], [48.57, 71.70], [47.10, 75.00], [47.08, 77.71], [48.77, 82.00], [48.41, 83.83], [45.79, 88.19], [45.63, 90.64], [45.84, 92.41], [45.58, 93.79], [44.45, 95.09], [43.38, 97.27], [39.90, 109.79], [34.08, 122.17], [32.83, 124.31], [32.64, 126.46], [31.62, 128.31], [30.47, 129.04], [29.08, 131.07], [28.34, 132.97], [28.19, 135.67], [27.25, 137.37], [25.62, 138.62], [22.98, 139.71], [21.46, 141.40], [19.96, 145.10], [18.84, 145.87], [17.45, 146.31], [9.80, 154.20], [2.02, 160.68], [-3.45, 164.37], [-6.07, 167.44], [-8.35, 167.91], [-10.19, 168.77], [-12.20, 170.62], [-13.80, 172.64], [-15.79, 173.84], [-20.27, 174.00], [-22.84, 174.91], [-24.07, 176.21], [-25.32, 177.10], [-28.44, 177.10], [-30.77, 177.95]]],
  [1043614712, 8, 4.5, 'flat', 0, [[31.23, 38.14], [42.48, 41.33], [48.11, 42.04], [54.58, 41.79], [57.03, 42.20], [58.18, 43.47], [59.49, 45.97], [59.44, 48.62], [54.36, 56.25], [52.26, 60.38], [51.32, 62.67], [51.08, 65.17], [50.22, 66.81], [49.66, 68.71], [50.11, 70.97], [49.87, 72.74], [48.98, 74.66], [49.04, 77.21], [50.48, 81.61], [50.08, 83.75], [47.33, 88.79], [47.73, 92.98], [46.89, 94.88], [45.82, 96.52], [44.85, 100.92], [41.55, 111.17], [34.66, 124.96], [34.61, 126.60], [34.13, 128.29], [31.34, 130.81], [30.18, 133.10], [29.37, 137.52], [27.93, 139.31], [26.25, 139.94], [24.00, 141.81], [22.61, 143.58], [21.80, 145.92], [20.36, 147.17], [18.55, 148.21], [14.36, 152.48], [5.92, 159.98], [-2.62, 166.33], [-4.79, 168.90], [-8.72, 170.10], [-10.91, 171.71], [-11.97, 173.60], [-13.51, 175.02], [-16.10, 175.74], [-17.80, 175.33], [-21.32, 176.31], [-23.51, 178.39], [-25.41, 178.91], [-28.70, 179.12], [-31.16, 180.63], [-34.30, 181.00], [-44.68, 183.39], [-49.97, 152.17], [-49.92, 146.91], [-47.62, 142.78], [-45.90, 141.11], [-42.85, 139.64], [-38.13, 138.48], [-33.08, 136.17], [-31.24, 133.98], [-29.44, 130.89], [-27.55, 129.92], [-22.26, 129.12], [-19.69, 127.40], [-6.75, 113.61], [-0.36, 102.73], [4.04, 91.75], [4.46, 87.65], [3.75, 84.16], [4.22, 81.77], [6.71, 78.49], [7.52, 74.75], [7.45, 69.33], [5.57, 60.25], [5.70, 57.60], [6.55, 55.05], [9.64, 49.98], [13.89, 47.16], [18.91, 43.27], [25.29, 35.63]]],
  [1043614713, 4.5, 0, 'flat', 0, [[55.83, 23.09], [56.30, 21.64], [57.30, 20.82], [58.85, 20.49], [63.81, 20.33], [66.80, 19.67], [69.03, 18.31], [71.12, 16.56], [74.79, 12.80], [77.58, 11.78], [80.56, 11.13], [84.12, 11.46], [87.55, 12.27], [90.07, 13.70], [92.22, 15.79], [94.15, 18.68], [95.13, 22.37], [95.33, 25.66], [94.62, 29.39], [93.03, 32.65], [90.53, 35.42], [87.40, 37.20], [76.97, 40.60], [73.32, 42.10], [66.83, 45.89], [62.82, 49.23], [59.89, 52.92], [57.46, 56.62], [55.31, 60.47], [52.37, 68.68], [52.15, 70.76], [52.32, 72.40], [51.58, 76.12], [51.50, 78.05], [52.70, 82.21], [52.65, 83.99], [52.15, 85.66], [50.15, 88.43], [49.57, 90.63], [49.88, 94.41], [47.79, 98.22], [45.24, 106.77], [43.69, 110.99], [37.65, 123.91], [36.60, 126.41], [36.22, 128.16], [35.09, 130.19], [33.67, 131.38], [32.26, 133.15], [31.62, 135.29], [31.50, 137.60], [30.69, 139.35], [29.38, 140.59], [27.47, 141.37], [24.94, 143.08], [23.65, 145.18], [22.94, 147.30], [21.66, 148.71], [18.63, 150.79], [10.73, 158.72], [-1.41, 167.90], [-3.32, 170.06], [-4.98, 171.20], [-9.10, 172.22], [-10.20, 173.08], [-11.46, 175.79], [-12.62, 176.90], [-14.24, 177.56], [-16.38, 177.62], [-18.14, 177.11], [-21.62, 178.63], [-23.55, 180.46], [-26.40, 180.62], [-29.05, 181.28], [-31.35, 182.62], [-34.41, 183.06], [-38.31, 184.37], [-51.73, 186.86], [-56.22, 158.28], [-56.49, 155.07], [-56.31, 152.33], [-55.83, 149.85], [-54.69, 147.35], [-53.00, 145.57], [-51.08, 144.07], [-47.62, 142.78], [-41.91, 141.81], [-36.08, 140.00], [-31.32, 136.98], [-29.54, 132.87], [-27.39, 131.04], [-24.87, 130.47], [-21.58, 130.42], [-18.85, 128.86], [-4.81, 113.92], [1.42, 102.79], [5.72, 92.07], [5.98, 88.12], [5.35, 85.25], [5.51, 82.75], [6.92, 80.25], [8.39, 78.60], [9.28, 72.92], [8.86, 64.18], [5.47, 50.99], [5.47, 48.19], [6.37, 44.75], [8.44, 41.58], [11.38, 39.29], [15.61, 35.27], [18.09, 31.75], [21.33, 33.85], [31.23, 38.14], [42.48, 41.33], [48.11, 42.04], [54.58, 41.79], [58.54, 42.46], [62.53, 41.72], [69.34, 39.85], [71.62, 38.63], [73.01, 37.35], [74.45, 35.35], [75.29, 33.09], [75.26, 31.00], [74.47, 28.71], [73.33, 26.81], [71.39, 25.45], [69.00, 24.59], [66.79, 24.67], [64.16, 25.51], [62.32, 23.20], [59.20, 25.74], [57.53, 25.94], [56.11, 24.62]]],
]


type M = { D: boolean; stone: Part; win: Part; copper: Part; roof: Part }

const ring = (id: number, D: boolean): XY[] => {
  const r = PARTS.find((p) => p[0] === id)![5]
  return D ? r : simplify(r, 0.7)
}

/** Unit outward normals at each vertex of a ccw ring (bisector of its two edges). */
function vnormals(r: XY[]): XY[] {
  const n = r.length
  const en = r.map((a, i) => { const b = r[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / L, -(b[0] - a[0]) / L] as XY })
  return r.map((_, i) => {
    const a = en[(i - 1 + n) % n], b = en[i], x = a[0] + b[0], y = a[1] + b[1], L = Math.hypot(x, y) || 1
    const k = Math.max(0.5, (x * a[0] + y * a[1]) / L) // mitre, limited
    return [x / L / k, y / L / k] as XY
  })
}

/**
 * Walls of a ring lofted through a profile: each step is (outward offset,
 * height), heights may vary along the ring (zf). Smooth-shaded, since every
 * wall here is a curve. Which part each step goes to is chosen per step.
 */
function profileWalls(r: XY[], prof: Array<{ d: number; z: number }>, parts: Part[], zf: (i: number, z: number) => number = (_i, z) => z, use?: (i: number) => boolean) {
  const n = r.length, vn = vnormals(r)
  const P = (i: number, k: number): V3 => [r[i][0] + vn[i][0] * prof[k].d, r[i][1] + vn[i][1] * prof[k].d, zf(i, prof[k].z)]
  for (let k = 0; k < prof.length - 1; k++) {
    const part = parts[k]
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      if (use && !use(i)) continue
      const dz = prof[k + 1].z - prof[k].z, dd = prof[k + 1].d - prof[k].d, L = Math.hypot(dz, dd) || 1
      const N = (q: number): V3 => [vn[q][0] * dz / L, vn[q][1] * dz / L, -dd / L]
      const a = P(i, k), b = P(j, k), c = P(j, k + 1), d = P(i, k + 1)
      if (Math.abs(a[2] - d[2]) < 1e-4 && Math.abs(dd) < 1e-4) continue
      part.tri(a, b, c, undefined, undefined, undefined, [N(i), N(j), N(j)])
      part.tri(a, c, d, undefined, undefined, undefined, [N(i), N(j), N(i)])
    }
  }
}

/**
 * The museum's signature: walls of stacked horizontal Tyndall stone bands,
 * each a rounded lip overhanging a recessed ribbon window (photos:
 * Wladyslaw, remundo). `bands` bands from z0 to z1.
 */
function bandProfile(D: boolean, z0: number, z1: number, bands: number) {
  const prof: Array<{ d: number; z: number }> = [], mats: Array<'win' | 'stone'> = []
  const h = (z1 - z0) / bands
  for (let b = 0; b < bands; b++) {
    const zb = z0 + b * h, w = Math.min(1.3, h * 0.32)
    prof.push({ d: -0.45, z: b === 0 ? zb : zb + (D ? 0.05 : 0) })
    mats.push('win')
    prof.push({ d: -0.45, z: zb + w })
    mats.push('stone')
    if (D) {
      prof.push({ d: 0.15, z: zb + w + 0.25 }); mats.push('stone')
      prof.push({ d: 0.42, z: zb + w + 0.75 }); mats.push('stone')
      prof.push({ d: 0.45, z: zb + h - 0.6 }); mats.push('stone')
      prof.push({ d: 0.3, z: zb + h - 0.15 }); mats.push('stone')
      prof.push({ d: b === bands - 1 ? 0 : -0.45, z: zb + h }); mats.push('stone')
    } else {
      // the lip's top is bevelled 0.15 m (as the detail's rounded lip), not a
      // flat ledge: a flat one lay on a neighbouring block's roof at the
      // same height (block 1043614695 at 9 m under 1043614705's band)
      prof.push({ d: 0.4, z: zb + w + 0.45 }); mats.push('stone')
      prof.push({ d: 0.4, z: zb + h - 0.15 }); mats.push('stone')
      if (b === bands - 1) { prof.push({ d: 0, z: zb + h }); mats.push('stone') }
    }
  }
  mats.pop()
  return { prof, mats }
}

function banded(M: M, r: XY[], z0: number, z1: number, bands: number, zf?: (i: number, z: number) => number, use?: (i: number) => boolean) {
  const { prof, mats } = bandProfile(M.D, z0, z1, bands)
  profileWalls(r, prof, mats.map((m) => (m === 'win' ? M.win : M.stone)), zf, use)
}

/** A flat cap; with zf, warped to per-vertex heights. */
function cap(p: Part, r: XY[], z: (i: number) => number, up = true) {
  for (const [a, b, c] of triangulate(r)) {
    const A: V3 = [r[a][0], r[a][1], z(a)], B: V3 = [r[b][0], r[b][1], z(b)], C: V3 = [r[c][0], r[c][1], z(c)]
    if (up) p.tri(A, B, C); else p.tri(A, C, B)
  }
}

/**
 * A small rounded copper roof on a gallery: insets of the ring, rising on a
 * quarter circle to a flat top. Its first ring is the wall's own top edge,
 * and it is smooth-shaded so the 1 m roll reads as a curve, not a chamfer.
 */
function vault(M: M, r: XY[], z0: number, h: number, depth: number, steps: number) {
  const vn = vnormals(r)
  const N = (i: number, t: number): V3 => [vn[i][0] * Math.cos(t), vn[i][1] * Math.cos(t), Math.sin(t) + 0.0001]
  let prev = r, prevZ = z0, prevT = 0
  for (let k = 1; k <= steps; k++) {
    const t = (k / steps) * (Math.PI / 2), d = depth * (1 - Math.cos(t)), z = z0 + h * Math.sin(t)
    const cur = inset(r, d)
    for (let i = 0; i < r.length; i++) {
      const j = (i + 1) % r.length
      const a: V3 = [prev[i][0], prev[i][1], prevZ], b: V3 = [prev[j][0], prev[j][1], prevZ], c: V3 = [cur[j][0], cur[j][1], z], e: V3 = [cur[i][0], cur[i][1], z]
      M.copper.tri(a, b, c, undefined, undefined, undefined, [N(i, prevT), N(j, prevT), N(j, t)])
      M.copper.tri(a, c, e, undefined, undefined, undefined, [N(i, prevT), N(j, t), N(i, t)])
    }
    prev = cur; prevZ = z; prevT = t
  }
  cap(M.copper, prev, () => prevZ)
}

const cross2 = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])

function inside(r: XY[], q: XY): boolean {
  let s = false
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    if ((r[i][1] > q[1]) !== (r[j][1] > q[1]) && q[0] < ((r[j][0] - r[i][0]) * (q[1] - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) s = !s
  }
  return s
}

/** Distance from q to a ring's edges, and the nearest point on them. */
function nearest(r: XY[], q: XY): { d: number; p: XY } {
  let best = Infinity, bp: XY = r[0]
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], dx = b[0] - a[0], dy = b[1] - a[1]
    const t = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)))
    const p: XY = [a[0] + dx * t, a[1] + dy * t], d = Math.hypot(q[0] - p[0], q[1] - p[1])
    if (d < best) { best = d; bp = p }
  }
  return { d: best, p: bp }
}

/**
 * Constrained Delaunay triangulation of a ccw ring plus interior points:
 * Bowyer–Watson, then edge flips (Sloan) to restore every ring edge, then
 * the triangles outside the ring are dropped. Returns triangles as indices
 * into [...ring, ...extra]. Ear-clipping a long curved ring gives long
 * slivers, which cannot carry a curved roof; this can.
 */
function cdt(r: XY[], extra: XY[]): [number, number, number][] {
  const pts: XY[] = [...r, ...extra], n = pts.length
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity
  for (const p of pts) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]) }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.max(x1 - x0, y1 - y0) * 20 + 10
  pts.push([cx - R, cy - R], [cx + R, cy - R], [cx, cy + R])
  type T = { v: [number, number, number]; x: number; y: number; r2: number }
  const mk = (a: number, b: number, c: number): T => {
    if (cross2(pts[a], pts[b], pts[c]) < 0) [b, c] = [c, b]
    const [ax, ay] = pts[a], [bx, by] = pts[b], [qx, qy] = pts[c]
    const d = 2 * (ax * (by - qy) + bx * (qy - ay) + qx * (ay - by)) || 1e-12
    const ux = ((ax * ax + ay * ay) * (by - qy) + (bx * bx + by * by) * (qy - ay) + (qx * qx + qy * qy) * (ay - by)) / d
    const uy = ((ax * ax + ay * ay) * (qx - bx) + (bx * bx + by * by) * (ax - qx) + (qx * qx + qy * qy) * (bx - ax)) / d
    return { v: [a, b, c], x: ux, y: uy, r2: (ax - ux) ** 2 + (ay - uy) ** 2 }
  }
  let tris: T[] = [mk(n, n + 1, n + 2)]
  for (let i = 0; i < n; i++) {
    const [px, py] = pts[i], bad: T[] = [], keep: T[] = []
    for (const t of tris) ((px - t.x) ** 2 + (py - t.y) ** 2 < t.r2 * (1 - 1e-12) ? bad : keep).push(t)
    const edges = new Map<string, [number, number]>()
    for (const t of bad) for (let k = 0; k < 3; k++) {
      const a = t.v[k], b = t.v[(k + 1) % 3], key = a < b ? `${a},${b}` : `${b},${a}`
      if (edges.has(key)) edges.delete(key); else edges.set(key, [a, b])
    }
    for (const [a, b] of edges.values()) keep.push(mk(a, b, i))
    tris = keep
  }
  // restore the ring's edges by flipping the edges that cross them
  const crosses = (a: XY, b: XY, c: XY, d: XY) => cross2(a, b, c) * cross2(a, b, d) < -1e-12 && cross2(c, d, a) * cross2(c, d, b) < -1e-12
  const has = (a: number, b: number) => tris.some((t) => t.v.includes(a) && t.v.includes(b))
  for (let i = 0; i < r.length; i++) {
    const a = i, b = (i + 1) % r.length
    if (has(a, b)) continue
    const queue: Array<[number, number]> = []
    const seen = new Set<string>()
    for (const t of tris) for (let k = 0; k < 3; k++) {
      const u = t.v[k], v = t.v[(k + 1) % 3], key = u < v ? `${u},${v}` : `${v},${u}`
      if (seen.has(key)) continue
      seen.add(key)
      if (u !== a && u !== b && v !== a && v !== b && crosses(pts[a], pts[b], pts[u], pts[v])) queue.push([u, v])
    }
    let guard = 0
    while (queue.length && guard++ < 100000) {
      const [u, v] = queue.shift()!
      const two = tris.filter((t) => t.v.includes(u) && t.v.includes(v))
      if (two.length !== 2) continue
      const p = two[0].v.find((w) => w !== u && w !== v)!, q = two[1].v.find((w) => w !== u && w !== v)!
      if (!crosses(pts[p], pts[q], pts[u], pts[v])) { queue.push([u, v]); continue } // not convex yet
      tris = tris.filter((t) => t !== two[0] && t !== two[1])
      tris.push(mk(p, q, u), mk(p, q, v))
      if (p !== a && p !== b && q !== a && q !== b && crosses(pts[a], pts[b], pts[p], pts[q])) queue.push([p, q])
    }
    if (!has(a, b)) throw new Error(`cdt: could not restore ring edge ${a}-${b}`)
  }
  return tris
    .filter((t) => t.v.every((w) => w < n))
    .filter((t) => { const [a, b, c] = t.v.map((w) => pts[w]); return inside(r, [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3]) })
    .map((t) => t.v)
}

/**
 * A roof over a ring as a smooth height field z(x, y) with its normal:
 * the ring itself (so it meets the walls' top edge exactly) plus interior
 * points, triangulated, every vertex lifted onto the surface.
 */
function fieldRoof(p: Part, r: XY[], extra: XY[], z: (q: XY, ring: number) => number, nrm: (q: XY, ring: number) => V3) {
  // drop interior points that sit on the ring or on one another
  const pts: XY[] = []
  for (const q of extra) {
    if (!inside(r, q) || nearest(r, q).d < 0.2) continue
    if (pts.some((o) => Math.hypot(o[0] - q[0], o[1] - q[1]) < 0.3)) continue
    pts.push(q)
  }
  const all = [...r, ...pts]
  const ri = (i: number) => (i < r.length ? i : -1)
  const P = (i: number): V3 => [all[i][0], all[i][1], z(all[i], ri(i))]
  const N = (i: number): V3 => nrm(all[i], ri(i))
  for (const [a, b, c] of cdt(r, pts)) p.tri(P(a), P(b), P(c), undefined, undefined, undefined, [N(a), N(b), N(c)])
}

/** Points along a ring's inside at distance d, every s metres, where that distance holds. */
function offsetRow(r: XY[], d: number, s: number): XY[] {
  const out: XY[] = []
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 1e-6) continue
    const ix = -(b[1] - a[1]) / L, iy = (b[0] - a[0]) / L // inward (left of a ccw edge)
    const m = Math.max(1, Math.round(L / s))
    for (let k = 0; k < m; k++) {
      const t = (k + 0.5) / m, q: XY = [a[0] + (b[0] - a[0]) * t + ix * d, a[1] + (b[1] - a[1]) * t + iy * d]
      if (inside(r, q) && Math.abs(nearest(r, q).d - d) < 0.15 * d + 0.05) out.push(q)
    }
  }
  return out
}

/** Grid points inside a ring, at least `margin` from its edges and outside `hole`. */
function gridIn(r: XY[], g: number, margin: number, hole?: XY[]): XY[] {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity
  for (const p of r) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]) }
  const out: XY[] = []
  for (let y = y0 + g / 2; y < y1; y += g) for (let x = x0 + g / 2; x < x1; x += g) {
    const q: XY = [x, y]
    if (!inside(r, q) || nearest(r, q).d < margin) continue
    if (hole && (inside(hole, q) || nearest(hole, q).d < margin)) continue
    out.push(q)
  }
  return out
}

/** A copper dome over a roundish ring: rings scaled towards its centroid. */
function dome(M: M, r: XY[], z0: number, h: number, steps: number) {
  const cx = r.reduce((s, q) => s + q[0], 0) / r.length, cy = r.reduce((s, q) => s + q[1], 0) / r.length
  const at = (k: number) => { const t = (k / steps) * (Math.PI / 2); return { s: Math.cos(t), z: z0 + h * Math.sin(t) } }
  for (let k = 0; k < steps; k++) {
    const a = at(k), b = at(k + 1)
    for (let i = 0; i < r.length; i++) {
      const j = (i + 1) % r.length
      const P = (q: XY, s: number, z: number): V3 => [cx + (q[0] - cx) * s, cy + (q[1] - cy) * s, z]
      const n = (q: XY, kk: number): V3 => { const t = (kk / steps) * (Math.PI / 2), dx = q[0] - cx, dy = q[1] - cy, L = Math.hypot(dx, dy) || 1; return [(dx / L) * Math.cos(t), (dy / L) * Math.cos(t), Math.sin(t)] }
      if (k === steps - 1) M.copper.tri(P(r[i], a.s, a.z), P(r[j], a.s, a.z), [cx, cy, b.z], [0, 0], [0, 0], [0, 0], [n(r[i], k), n(r[j], k), [0, 0, 1]])
      else {
        M.copper.tri(P(r[i], a.s, a.z), P(r[j], a.s, a.z), P(r[j], b.s, b.z), [0, 0], [0, 0], [0, 0], [n(r[i], k), n(r[j], k), n(r[j], k + 1)])
        M.copper.tri(P(r[i], a.s, a.z), P(r[j], b.s, b.z), P(r[i], b.s, b.z), [0, 0], [0, 0], [0, 0], [n(r[i], k), n(r[j], k + 1), n(r[i], k + 1)])
      }
    }
  }
}

/** Plain smooth walls (stone) between two heights. */
function plain(p: Part, r: XY[], z0: number, z1: number, zf?: (i: number, z: number) => number) {
  profileWalls(r, [{ d: 0, z: z0 }, { d: 0, z: z1 }], [p], zf)
}

/** Compass bearing of a ring vertex's outward normal. */
const facing = (r: XY[], i: number) => { const n = vnormals(r)[i]; return ((Math.atan2(n[0], n[1]) * 180) / Math.PI + 360) % 360 }

// Heights (see header). The public wing's OSM heights share one datum, the
// riverside ground; the curatorial wing's are from its own ground, CUR above.
const HALL_GLASS = 14, HALL_BAND = 21.5, HALL_TOP = 27
const CUR = 4.4

function build(D: boolean): M {
  const M: M = { D, stone: new Part(), win: new Part(), copper: new Part(), roof: new Part() }

  // ---------------- The public wing (OSM way/68588595) ----------------
  // The Grand Hall: a curved glass wall facing the river (north to east),
  // tall pale piers, a deep band of Tyndall stone and the long copper vault.
  {
    const r = ring(1043614704, D), n = r.length
    const glassy = (i: number) => { const f = facing(r, i); return f > 285 || f < 140 }
    const isG = r.map((_, i) => glassy(i) && glassy((i + 1) % n))
    profileWalls(r, [{ d: 0, z: 0 }, { d: 0, z: 0.6 }], [M.stone])
    profileWalls(r, [{ d: 0, z: 0.6 }, { d: 0, z: HALL_GLASS }], [M.win], undefined, (i) => isG[i])
    banded(M, r, 0.6, HALL_GLASS, 2, undefined, (i) => !isG[i])
    // the stone band: a curved fascia, swelling out a little at its foot
    profileWalls(r, D
      ? [{ d: -0.2, z: HALL_GLASS }, { d: 0.5, z: HALL_GLASS + 0.6 }, { d: 0.6, z: HALL_GLASS + 2 }, { d: 0.45, z: HALL_BAND - 0.6 }, { d: 0, z: HALL_BAND }]
      : [{ d: -0.2, z: HALL_GLASS }, { d: 0.55, z: HALL_GLASS + 1.2 }, { d: 0.45, z: HALL_BAND - 0.6 }, { d: 0, z: HALL_BAND }],
      [M.stone, M.stone, M.stone, M.stone])
    // piers before the glass, about every 9 m (rath1: ~12 bays)
    const vn = vnormals(r)
    let acc = 4.5
    for (let i = 0; i < n; i++) {
      if (!isG[i]) { acc = 4.5; continue }
      const j = (i + 1) % n, L = Math.hypot(r[j][0] - r[i][0], r[j][1] - r[i][1])
      let s = acc
      while (s < L) {
        const t = s / L, x = r[i][0] + (r[j][0] - r[i][0]) * t, y = r[i][1] + (r[j][1] - r[i][1]) * t
        const nx = vn[i][0] * (1 - t) + vn[j][0] * t, ny = vn[i][1] * (1 - t) + vn[j][1] * t, nl = Math.hypot(nx, ny) || 1
        const u: XY = [-ny / nl, nx / nl], o: XY = [nx / nl, ny / nl]
        const pr: XY[] = [[-0.5, -0.1], [0.5, -0.1], [0.5, 1.0], [-0.5, 1.0]].map(([a, b]) => [x + u[0] * a + o[0] * b, y + u[1] * a + o[1] * b] as XY)
        // ccw: u is left of o, so walk (−u,0) → (+u,0) → (+u,+o) → (−u,+o) clockwise-check
        const ccw = (pr[1][0] - pr[0][0]) * (pr[2][1] - pr[0][1]) - (pr[1][1] - pr[0][1]) * (pr[2][0] - pr[0][0]) > 0 ? pr : [...pr].reverse()
        plain(M.stone, ccw as XY[], 0, HALL_GLASS + 0.3)
        cap(M.stone, ccw as XY[], () => HALL_GLASS + 0.3)
        s += 9
      }
      acc = s - L
    }
    // the copper vault (OSM 1043614698), rising to the crest
    // The copper (OSM 1043614698 maps only its crest) covers the whole hall
    // in the photos, from the stone band up: drawn over the hall's own ring.
    // It is one smooth surface, its height a quarter sine of the distance
    // in from the band's top edge (7 m to the crest), so it starts exactly
    // on that edge (no gap) and rolls up to the crest without steps.
    const H = HALL_TOP - HALL_BAND, DEPTH = 7
    const hz = (q: XY, i: number) => (i >= 0 ? HALL_BAND : HALL_BAND + H * Math.sin((Math.min(1, nearest(r, q).d / DEPTH) * Math.PI) / 2))
    const hn = (q: XY, i: number): V3 => {
      let gx: number, gy: number, u = 0
      if (i >= 0) { const L = Math.hypot(vn[i][0], vn[i][1]) || 1; gx = -vn[i][0] / L; gy = -vn[i][1] / L } else {
        const { d, p } = nearest(r, q)
        u = Math.min(1, d / DEPTH); gx = (q[0] - p[0]) / (d || 1); gy = (q[1] - p[1]) / (d || 1)
      }
      const s = u >= 1 ? 0 : ((H * Math.PI) / (2 * DEPTH)) * Math.cos((u * Math.PI) / 2)
      const L = Math.hypot(gx * s, gy * s, 1)
      return [(-gx * s) / L, (-gy * s) / L, 1 / L]
    }
    const rows = D ? [0.2, 0.45, 0.7, 1] : [0.45, 1]
    fieldRoof(M.copper, r, rows.flatMap((u) => offsetRow(r, u * DEPTH, D ? 3 : 7)), hz, hn)
  }

  // Layered stone terraces of the public wing, each with its ribbon windows.
  const blocks: Array<[number, number, number, number]> = [
    // id, z0, z1, bands (fewer bands on the parts standing on the higher
    // ground by Rue Laurier, so no band's ledge ends up below the street)
    [1043614695, 0, 9, 1], [1043614700, 0, 9, 1], [1043614699, 0, 4, 1], [1043614701, 0, 14, 2],
    [1043614702, 0, 8, 1], [1043614703, 0, 14, 2], [1043614705, 0, 18, 2],
  ]
  for (const [id, z0, z1, b] of blocks) {
    const r = ring(id, D)
    banded(M, r, z0, z1, b)
    cap(M.roof, r, () => z1)
  }
  // Copper-roofed galleries on the south-west side (OSM "round", 1 m roofs).
  for (const [id, z0, z1, b] of [[1043614697, 0, 14, 3], [1043614696, 4, 9, 1]] as Array<[number, number, number, number]>) {
    const r = ring(id, D)
    banded(M, r, z0, z1, b)
    if (z0 > 0) cap(M.stone, r, () => z0, false)
    vault(M, r, z1, 1, 1.2, D ? 3 : 1)
  }
  // The theatre dome (OSM 1043614706) on its drum, and the little dome at the north tip.
  dome(M, ring(1043614706, D), 18, 9, D ? 6 : 4)
  {
    const r = ring(1043614694, D)
    banded(M, r, 0, 14, 2)
    dome(M, r, 14, 5, D ? 5 : 3)
    const g = ring(1043614708, D)
    plain(M.win, g, 0, 10)
    cap(M.roof, g, () => 10)
  }
  // The entrance canopy on Rue Laurier (OSM 1043614707): a curving stone slab.
  {
    const r = ring(1043614707, D)
    profileWalls(r, [{ d: 0, z: 6 }, { d: 0.4, z: 6.8 }, { d: 0, z: 8 }], [M.stone, M.stone])
    cap(M.stone, r, () => 8)
    cap(M.stone, r, () => 6, false)
  }

  // ---------------- The curatorial wing (OSM way/68588601) ----------------
  // Four stacked tiers, each a stone band over a ribbon window, stepping back
  // on the plaza side; the crest undulates in long swells (remundo).
  const tiers: Array<[number, number, number, number]> = [
    [1043614713, 0, CUR + 5, 2], [1043614712, CUR + 5, CUR + 9, 1], [1043614711, CUR + 9, CUR + 13, 1], [1043614710, CUR + 13, CUR + 17, 1],
  ]
  // The strata swell together: one wave field over the wing's plan, growing
  // with height, so every band's edge rises and falls like the crest.
  const TOP = CUR + 17
  const wave = (x: number, y: number) => 2.0 * (1 - Math.cos((2 * Math.PI * (y + 0.35 * x - 20)) / 45))
  const liftAt = (x: number, y: number, z: number) => z + (wave(x, y) * Math.max(0, z - CUR)) / (TOP - CUR)
  for (let t = 0; t < tiers.length; t++) {
    const [id, z0, z1, b] = tiers[t], r = ring(id, D)
    const lift = (i: number, z: number) => liftAt(r[i][0], r[i][1], z)
    // the lowest tier stands in the slope: a plain plinth up to the plaza,
    // set in line with the recessed first ribbon window so the band stands
    // on it (no ledge, which would be a top face under the street)
    if (z0 === 0) {
      profileWalls(r, [{ d: -0.45, z: 0 }, { d: -0.45, z: CUR }], [M.stone])
      banded(M, r, CUR, z1, 1, lift)
    } else banded(M, r, z0, z1, b, lift)
    // The roof follows the same swell as the bands. A cap ear-clipped from
    // the ring alone is long slivers that cut straight across the swell, so
    // the tier above hung over it or sank into it; instead the roof is the
    // wave surface itself, through the foot of the tier above (so that tier
    // stands on it) and a grid on the open terrace, smooth-shaded.
    const up = t + 1 < tiers.length ? ring(tiers[t + 1][0], D) : undefined
    const foot: XY[] = up ? (() => { const un = vnormals(up); return up.map((q, i) => [q[0] - un[i][0] * 0.45, q[1] - un[i][1] * 0.45] as XY) })() : []
    const g = D ? 5 : 14, k = (z1 - CUR) / (TOP - CUR)
    fieldRoof(M.roof, r, [...foot, ...gridIn(r, g, 0.4 * g, up)], (q) => liftAt(q[0], q[1], z1), (q) => {
      const dw = (2 * Math.sin((2 * Math.PI * (q[1] + 0.35 * q[0] - 20)) / 45) * 2 * Math.PI) / 45
      const L = Math.hypot(k * 0.35 * dw, k * dw, 1)
      return [(-k * 0.35 * dw) / L, (-k * dw) / L, 1 / L]
    })
  }
  return M
}

function materials(M: M): Array<{ part: Part; material: MaterialSpec }> {
  const flood = (_p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : 0.6)
  return [
    { part: M.stone, material: { ...finish('tyndall-stone', 0xdccdb3), floodlight: flood } },
    { part: M.win, material: PALETTE.window },
    { part: M.copper, material: finish('copper-patina', 0x6a9481) },
    { part: M.roof, material: { ...PALETTE.roof, color: 0xc4bfb4 } },
  ]
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const used = parts.filter((p) => p.part.triangles > 0)
  const triangles = used.reduce((t, { part }) => t + part.triangles, 0)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Canadian Museum of History', used, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: BEARING, elevation: 0, height: HALL_TOP, anchor: [LNG, LAT],
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

await write('ott-museum-of-history.glb', materials(build(false)), 6500, 250_000)
await write('ott-museum-of-history.detail.glb', materials(build(true)), 40_000, 1536 * 1024)
