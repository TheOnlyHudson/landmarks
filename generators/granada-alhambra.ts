/**
 * The Alhambra, Granada: the Alcazaba with the Torre de la Vela, the Nasrid
 * palaces with the Torre de Comares, the Palace of Charles V and the Partal,
 * inside their walls; procedural, CC0-1.0, no textures.
 * bun generators/granada-alhambra.ts
 *
 * Scope: the western two-thirds of the hill (about 380 × 200 m), from the
 * Torre de la Vela to the Partal and the Torre de las Damas, with the
 * circuit of walls and towers that encloses them. The eastern circuit
 * (the Torres de la Cautiva and de las Infantas, the Siete Suelos gate and
 * the Secano) is left out: it is a further 300 m of wall with few
 * landmarks, and the Generalife is out of scope. One model, not split: the
 * Alcazaba, the palaces and Charles V's palace are the picture everyone
 * knows from the Albaicín, and they stand within 380 m.
 *
 * Writes two levels of detail in the same frame:
 * - models/granada-alhambra.glb, the low model: the ochre rammed-earth
 *   walls following the hill, with merlons as real 3D blocks, the square
 *   towers (the Vela with its bell gable, the Homenaje, Comares rising
 *   45 m from the Darro side, Machuca, Peinador, the gate towers of the
 *   Justicia and the Vino, the Damas), the Alcazaba's ring of towers and
 *   the round Torre del Cubo; the Nasrid palaces as their halls under
 *   tiled roofs round the open Myrtle and Lion courts; the square Palace
 *   of Charles V with its tiled roof and its real round courtyard (two
 *   storeys of columns, entablatures, the gallery wall); the Partal's
 *   portico and tower.
 * - models/granada-alhambra.detail.glb: the same with merlons on every
 *   tower at their real pitch, all 32 columns a storey round the court,
 *   the palace's windows and portals, finer walls and the Partal's arches.
 *
 * Frame: built turned to the Palace of Charles V, whose walls (OSM
 * relation/2640220) run at 100.9° and 10.9°: bearing 10.9, +y towards
 * 10.9° true (the Darro side), +x towards 100.9°, z up, metres. Origin
 * lng -3.59063, lat 37.17700, the middle of the modelled part; there is
 * no single outline (the OSM city wall way/92528618 encloses the whole
 * hill).
 *
 * Ground (hill site): the Sabika hill falls about 30 m from the Alcazaba
 * to the Darro under the north walls. Every element stands on the map's
 * own terrain (Mapterhorn z15, embedded below), from 1.5 m below its
 * lowest ground to its height above its highest: the walls and Comares
 * run down the slope on the north as they do. y = 0 is the lowest ground
 * under the model as the map finds it (749.93 m, `tools/terrain.ts check`),
 * so the parts on the plateau stand about 25–40 m up. Elevation 0.
 *
 * Evidence
 * - OSM: the city wall way/92528618 (the circuit), the Alcazaba
 *   way/26935518, the inner walls
 *   way/152881192, 196481156, 196481157; the towers way/26935508 (Vela),
 *   26935509 (Armas), 196481139…147 (Hueca, Quebrada, Pólvora, Sultana,
 *   Hidalgos, Cubo, Homenaje), 1483011127, 1483011128, 117358139
 *   (Mohamed), 196481141 (Comares), 196481142 (Machuca), 196481148
 *   (Peinador), 196500564 (Damas), 92528709 (Justicia), 283661651 (Vino),
 *   196485670 (Barba), 196485672 (Carros), 1483011129 (Rocas); the Nasrid
 *   halls way/197859963…197861085, 1070349182, 1227822815, 1227822816,
 *   1484408894…1484416229; Charles V relation/2640220 (square and round
 *   court); the Partal way/51683602, 117357969. OSM gives most towers 10
 *   or 12 m; the heights here are from published figures and photos.
 * - Published: the Torre de la Vela 26.8 m on a 16 m square; the Torre de
 *   Comares 45 m; the Palace of Charles V a 63 m square round a 30 m
 *   circular court of two orders of 32 columns (en/es.wikipedia "Alhambra",
 *   "Palacio de Carlos V").
 * - Commons daylight photos (EVIDENCE):
 *   "Vista de la Alhambra desde el mirador de San Nicolás, Granada.jpg"
 *     (Dionisioortiz, CC BY-SA 3.0: the north side, Comares, Charles V),
 *   "Alhambra in the evening.jpg" (Jebulon, public domain: the whole
 *     profile from the north-west),
 *   "Torre de la Vela Alhambra.jpg" (Jebulon, CC0: the Vela, its bell),
 *   "Alcazaba remparts Alhambra Grenade.jpg" (Jebulon, CC0: the Alcazaba
 *     towers and walls),
 *   "Palacio de Carlos V en Granada.jpg" (Pepe Gadeiras, CC BY-SA 4.0: the
 *     round court, its tiled roof),
 *   "Patio del Palacio de Carlos V (Granada).jpg" (José Luis Filpo Cabana,
 *     CC BY 3.0: the court's two orders),
 *   "Torre de Comares.jpg" (Yair Haklai, CC BY-SA 3.0),
 *   "La torre de la vela desde las torres bermejas.jpg" (Raul Pérez Soto,
 *     CC BY-SA 4.0: the Alcazaba from the south-west).
 *
 * Charles V's fronts (Gadeiras, photos of the palace): a rusticated ground
 * storey to the string course at 8.2 m, a piano nobile of pilasters and
 * big windows under alternating triangular and segmental pediments,
 * eight bays a side round the central portal (estimated from the photos).
 * Estimated: walls 5 m above their inner (higher) side, so 10–25 m on
 * the outside down the slope, with merlons 1.6–1.8 m; tower heights other than the Vela and Comares (12–26 m);
 * the Nasrid halls 9 m with roofs to 11.5; Charles V's eaves 17.5, ridge
 * 21; the court's entablatures at 8.6 and 17.
 *
 * Colours: the walls and towers a warm ochre-red rammed earth (every photo,
 * redder at evening) pulled to 0xd2a278; the palace walls a paler ochre plaster
 * 0xdcb88e; Charles V's sandstone 0xdcc9a6 with pale stone columns; the
 * tiled roofs terracotta.
 *
 * Fix pass (flicker, floating, open faces): Charles V's piano nobile
 * windows on the wall in a frame ring (they and their filled frames hung
 * 0.3 m off it and flickered), the courses, string course, entablature,
 * pilasters and portal as proud courses without buried back faces and
 * closed underneath, the cornice closed above and below, the galleries'
 * floor and roof run back to the court wall (an open ring down into them),
 * the ridge's inner slope fitted to the ridge rectangle (corner holes and a
 * 5 cm slit in the low model); the Nasrid roofs face out whichever way the
 * OSM ring runs (on clockwise rings they faced in and down, open to the
 * sky); the low model's wall merlons double-sided plates and its tower
 * merlons closed blocks; the Justicia's arch on its tower's face (the
 * circuit wall no longer stands across it) and the Vino's on its skewed
 * face; the Partal's lean-to and lintel closed. Pieces on the plateau stand
 * on the map's ground, not on y = 0: `floating.ts` lists them, a
 * terrain-aware check finds none.
 *
 * Doubts: the terrain is the map's 10 m grid, so the walls' feet follow it
 * only roughly on the steep north side. The Nasrid halls are drawn from
 * their OSM outlines with one roof form each; the Partal's tower and
 * portico are simplified. The church of Santa María, the Parador and the
 * houses of the Medina are not part of this model; the small Oratorio del
 * Partal (way/117357969) is left to the map, a wall crossing 10 % of it.
 * The walls that descend the hill west of the Alcazaba are left out.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { earcut } from './dc-national-cathedral'
import { lathe, obox, prism, qf, stoneLight, tf, writeModel, type XY } from './prague-st-vitus-cathedral'
import { insetRing } from './seville-cathedral'

const TAPIAL = { ...finish('alhambra-rammed-earth', 0xd2a278), floodlight: stoneLight }
const PLASTER = { ...finish('alhambra-plaster', 0xdcb88e), floodlight: stoneLight }
const SAND = { ...finish('alhambra-sandstone', 0xdcc9a6), floodlight: stoneLight }
const TILE = PALETTE.terracotta
const WIN = { name: 'glass', color: PALETTE.window.color, roughness: 0.35 }
const MARBLE = { ...PALETTE.trim, floodlight: stoneLight }

type Parts = { ta: Part; pl: Part; sa: Part; ti: Part; win: Part; mb: Part; detail: boolean }

// Mapterhorn z15 terrain under the site (tools/terrain.ts grid, bearing 10.9, 10 m step), metres above 687.87, rows south to north
const TERRAIN = { x0: -190, y0: -190, step: 10, nx: 39, ny: 39, h: [58.1,56.2,56.3,55.3,53.4,54.6,53.3,55.3,56.6,57.9,61.6,62.9,64.8,63.8,63.5,63.6,63.6,63.2,63.0,62.9,63.4,65.5,65.8,66.2,63.7,61.8,60.8,59.4,59.9,62.7,59.8,59.4,60.1,61.0,61.9,62.8,64.1,65.3,67.4,51.2,48.3,49.4,48.3,46.7,46.0,47.6,50.2,51.4,52.3,54.1,55.8,56.1,55.2,54.3,56.1,55.9,57.8,58.7,60.3,59.8,60.3,63.3,58.5,57.8,57.0,56.8,56.9,56.7,57.4,58.1,58.9,59.7,60.8,61.9,63.0,65.2,67.4,68.8,45.6,42.5,42.0,41.8,42.4,43.0,44.0,44.8,46.5,48.4,47.6,49.6,50.1,51.2,50.8,51.7,51.1,51.8,52.2,53.2,53.5,54.1,53.8,53.9,54.0,54.2,54.1,55.1,55.8,56.7,57.7,58.8,59.8,60.8,63.2,65.2,67.0,68.6,70.7,34.4,36.7,37.2,37.2,36.7,41.7,42.4,43.7,43.9,44.6,45.8,45.9,46.4,46.1,47.0,47.2,48.1,48.9,48.8,50.2,51.3,51.2,50.8,51.2,52.1,52.6,53.5,54.9,55.4,56.6,57.9,58.9,60.3,63.6,66.4,67.6,68.4,71.4,73.9,26.4,28.2,29.5,32.0,33.3,35.3,37.8,35.8,37.3,38.8,39.2,39.8,41.5,41.9,42.8,43.5,44.2,45.5,46.8,47.4,48.4,49.5,50.2,50.7,51.5,52.4,53.9,56.3,57.2,58.1,60.3,63.1,66.5,68.4,68.4,69.5,72.2,74.6,75.9,25.9,27.2,29.4,30.7,31.2,32.7,34.0,34.5,35.7,36.9,38.0,41.6,41.4,42.9,43.9,44.5,46.2,46.5,47.7,49.2,50.1,49.5,50.0,50.6,52.6,55.7,59.2,65.2,66.6,66.1,67.3,68.9,69.5,69.5,71.6,74.1,74.8,75.4,78.3,30.5,34.6,34.1,32.6,33.6,36.2,37.6,37.9,38.6,39.9,44.0,45.9,47.1,46.9,48.5,49.4,51.4,53.2,54.2,56.2,55.3,53.4,52.1,55.6,59.8,61.6,68.0,69.8,70.4,71.1,70.6,70.2,72.0,73.0,73.9,74.6,78.6,81.3,81.8,32.4,35.8,36.5,37.4,37.7,38.0,38.8,39.6,41.3,43.0,45.4,46.9,48.4,49.9,51.1,52.9,54.5,56.0,57.5,59.2,59.8,60.0,60.3,60.4,65.8,69.1,69.2,69.7,71.5,71.2,71.5,73.5,73.4,74.2,79.8,83.5,83.7,83.2,85.5,32.5,39.6,40.6,41.1,41.2,41.8,43.7,45.0,45.4,45.6,46.7,47.7,48.7,49.9,53.1,55.1,58.5,60.5,62.0,63.4,62.0,62.0,63.4,64.8,67.4,70.3,71.6,73.1,72.1,71.8,72.6,78.9,82.5,85.1,85.7,85.2,86.3,87.2,88.1,40.9,44.2,45.4,46.5,47.1,48.3,51.2,53.6,52.7,51.9,52.9,52.7,54.9,58.3,62.1,65.5,69.8,71.7,71.4,70.0,69.4,72.9,73.0,75.6,76.4,75.9,74.9,73.7,76.2,78.7,82.1,85.1,87.7,87.0,87.5,88.4,92.7,91.7,92.5,47.2,50.3,50.8,51.7,53.6,56.8,60.0,60.6,60.2,60.5,61.6,61.5,62.3,63.3,66.1,69.2,72.0,74.1,76.7,77.7,77.5,77.6,77.6,78.5,77.7,77.0,77.9,83.0,85.2,87.7,88.5,88.2,87.8,91.4,92.5,93.0,93.4,93.6,94.0,54.4,56.2,57.6,59.6,62.3,66.9,67.2,66.9,66.3,65.6,65.3,65.9,66.0,70.0,72.1,72.5,75.7,78.2,79.2,81.2,81.9,79.9,80.7,83.5,88.1,89.3,89.5,89.6,89.8,89.4,89.5,90.7,91.7,91.1,93.1,93.5,93.7,94.4,95.0,61.4,62.2,61.7,64.8,69.9,73.4,73.0,72.8,72.3,71.2,71.2,72.3,73.1,73.4,75.6,76.9,79.1,80.6,84.1,83.5,82.9,82.5,84.2,84.2,89.0,89.3,89.3,89.6,89.8,90.0,90.5,91.0,92.2,92.1,93.1,93.9,94.3,94.7,95.1,71.0,69.4,68.7,70.8,74.4,78.4,78.8,79.7,79.7,78.8,77.3,79.8,80.2,81.1,81.2,81.7,81.2,83.7,84.8,84.5,84.3,84.9,87.7,87.9,88.5,88.1,88.1,88.7,89.8,90.0,90.6,91.2,91.9,92.6,93.3,93.6,93.8,93.8,94.8,76.5,76.3,76.1,79.8,81.8,85.0,86.8,83.3,83.5,83.8,83.1,82.1,82.1,82.1,83.7,83.5,85.2,86.3,85.7,86.5,87.2,87.9,87.8,87.9,87.9,87.9,87.9,87.9,87.9,87.9,92.0,92.5,92.6,92.9,93.2,93.2,92.5,92.7,94.4,76.7,76.9,77.4,79.0,82.6,85.8,92.3,93.0,93.2,93.1,92.6,87.3,87.5,85.5,85.3,85.9,88.6,87.3,86.5,87.0,87.3,87.6,87.9,88.0,88.1,88.3,88.3,88.2,87.9,87.9,92.0,92.4,92.6,92.8,93.0,92.3,92.2,92.3,94.0,73.1,76.8,76.9,77.5,82.1,86.8,91.2,92.2,92.5,92.5,92.4,93.1,93.4,93.3,91.4,88.0,87.1,86.6,86.0,87.3,87.4,87.6,87.9,88.2,89.1,89.4,89.5,89.4,88.5,87.9,92.0,92.5,92.7,92.8,92.8,92.2,91.7,92.1,92.4,69.6,72.3,74.5,80.4,82.0,82.0,85.3,90.0,92.4,92.9,92.9,92.8,92.9,92.6,90.3,86.4,85.9,85.9,84.9,87.3,87.4,87.7,87.9,88.2,89.2,89.2,89.1,89.4,88.7,87.9,88.7,91.5,92.2,91.8,90.2,91.1,92.3,92.0,91.3,65.4,68.0,70.1,80.6,81.5,81.6,79.7,86.2,90.3,93.1,92.6,92.7,92.6,92.4,88.5,85.7,85.6,85.6,83.8,87.3,87.4,87.7,87.9,88.3,89.2,89.1,89.1,89.3,88.7,87.9,88.3,88.9,89.4,89.6,89.8,89.8,89.9,90.0,90.2,58.5,62.7,65.8,67.8,71.5,78.0,78.3,78.8,82.7,89.2,92.4,91.7,92.1,91.3,87.1,85.3,85.3,85.4,82.7,87.3,87.4,87.6,87.9,88.1,88.8,89.2,89.3,89.2,88.0,87.5,89.0,89.1,89.3,89.4,87.3,86.7,86.5,87.1,89.2,52.8,55.9,59.2,63.1,66.5,68.6,72.6,76.6,79.4,82.0,88.7,91.9,91.7,89.1,86.8,84.5,85.1,85.1,82.0,87.2,87.3,87.4,87.8,87.2,85.2,86.0,86.8,86.9,86.3,86.5,86.6,86.2,85.7,85.6,86.2,86.6,85.9,86.8,87.7,46.5,50.2,52.8,56.9,60.8,65.6,68.3,71.9,76.1,79.8,82.6,88.5,91.0,88.4,85.2,81.2,83.1,82.9,80.9,82.5,84.7,85.7,86.3,85.1,84.2,84.5,84.5,84.5,84.8,85.2,84.4,84.5,84.5,84.5,84.7,84.9,85.0,85.6,86.4,41.7,44.2,48.5,50.6,54.2,61.8,65.7,68.1,73.2,76.9,80.2,84.4,88.4,88.5,83.0,79.8,79.4,79.1,79.1,80.0,81.2,81.6,82.0,82.6,84.3,84.6,84.4,84.4,84.5,84.3,84.3,84.2,84.3,83.6,83.4,83.4,83.5,84.7,85.5,35.9,39.7,41.5,45.8,52.1,56.3,59.5,63.5,67.6,74.2,77.3,81.1,83.8,87.0,82.2,79.5,79.2,77.7,78.9,79.5,79.7,81.5,81.4,81.5,83.7,84.3,84.4,84.5,84.8,85.9,84.3,83.8,84.1,82.1,81.7,81.9,82.0,82.7,83.4,30.5,34.0,37.9,43.7,48.1,50.5,54.1,58.8,63.8,68.8,74.6,78.2,80.3,80.0,79.8,79.1,78.2,77.7,76.7,79.0,79.8,81.4,81.4,81.5,82.7,83.2,84.4,84.5,85.0,85.3,82.0,80.7,80.6,80.5,81.4,81.7,81.9,81.9,81.9,27.5,29.6,33.5,39.2,42.1,45.7,50.1,55.4,59.6,65.5,70.6,74.1,74.7,74.6,73.3,69.3,66.2,64.6,70.7,70.6,72.1,74.5,77.6,78.9,78.9,80.8,83.1,84.3,83.5,83.1,80.5,80.5,77.3,75.9,75.8,81.6,81.9,81.9,81.9,21.0,29.1,31.4,33.8,37.7,41.9,46.4,51.6,56.4,61.1,57.6,65.5,67.5,67.9,66.9,61.8,59.3,57.6,56.3,58.6,63.1,67.1,70.7,72.2,73.0,73.0,73.9,78.1,80.9,80.6,80.4,80.5,75.8,75.3,75.4,81.6,81.9,81.6,81.9,14.8,21.7,25.6,26.0,30.0,38.6,43.6,48.3,53.5,52.2,37.8,44.3,57.1,61.4,59.2,56.4,53.1,50.5,49.1,54.2,58.1,62.1,65.1,65.4,67.2,67.8,65.7,70.7,73.1,75.1,76.6,76.1,68.4,64.7,63.4,65.6,73.2,75.0,69.8,11.8,16.0,17.1,19.9,24.5,34.1,40.8,44.8,46.4,34.1,21.0,21.2,30.0,40.1,52.6,50.5,47.6,43.5,43.3,47.8,52.8,56.7,59.3,61.1,61.3,61.3,61.5,62.1,64.8,68.2,67.3,64.9,61.4,60.3,59.0,59.8,61.1,69.1,63.9,10.0,11.2,13.1,14.0,16.4,24.3,36.9,38.9,21.4,14.7,13.5,14.0,16.7,31.3,44.5,44.9,41.5,37.3,38.2,42.7,47.9,49.7,51.4,53.5,54.7,57.0,57.8,59.3,60.8,61.6,61.7,60.4,56.9,53.0,52.1,55.2,58.5,60.7,57.8,5.9,7.3,8.0,9.9,11.2,15.1,23.7,13.6,10.8,6.7,7.2,7.6,10.4,14.1,30.2,38.8,36.2,33.1,33.6,38.3,42.1,43.6,45.0,46.4,47.7,48.7,50.1,51.8,54.1,55.5,55.7,54.1,51.4,46.5,46.0,49.0,51.9,54.9,44.9,1.3,5.4,5.8,7.1,7.4,9.1,4.5,2.3,1.6,1.2,1.6,2.9,5.7,10.3,14.4,24.1,30.2,29.5,30.0,33.4,36.3,37.6,39.1,40.5,41.6,42.6,43.2,45.3,48.3,48.7,47.6,45.6,43.8,41.0,40.6,41.9,45.3,49.0,42.0,4.8,0.0,0.8,1.5,1.8,1.4,1.3,1.3,0.9,2.2,2.2,2.0,3.7,7.8,10.4,11.5,13.5,18.4,24.9,29.0,31.5,32.7,34.1,35.6,36.5,37.4,38.7,39.8,42.1,41.6,39.2,39.2,38.5,35.3,35.3,35.6,39.5,43.5,37.4,6.3,6.3,5.4,0.1,0.3,0.8,2.0,6.3,8.0,5.1,5.6,3.4,2.3,3.8,8.1,8.1,11.4,12.8,14.5,21.6,24.1,25.2,25.4,30.5,32.6,32.8,35.2,37.0,37.1,35.4,34.9,34.6,30.3,24.4,25.7,32.4,32.1,36.4,31.8,8.0,7.6,7.2,6.8,7.0,5.3,5.3,8.1,8.2,6.6,5.9,4.2,2.7,2.5,6.0,8.3,8.2,9.9,10.3,12.5,14.9,15.8,17.7,22.0,27.7,30.7,32.0,33.2,33.0,32.6,31.9,26.5,21.1,21.2,21.9,27.1,30.3,30.9,30.3,9.3,8.2,10.2,8.4,7.3,7.6,7.6,7.9,8.2,8.4,8.2,7.0,4.5,2.9,2.1,3.9,7.6,8.6,8.8,12.2,12.4,14.2,15.7,17.7,18.7,21.1,25.8,27.4,24.9,27.4,30.3,19.9,20.0,19.7,18.7,21.7,22.9,24.6,33.1,10.1,10.0,10.1,8.9,8.9,8.8,10.1,8.8,8.4,8.6,8.8,9.1,9.2,7.8,5.1,2.7,2.6,2.5,3.8,3.6,4.5,8.1,12.4,14.0,15.1,16.2,16.8,17.9,18.0,17.5,18.0,18.5,18.6,16.9,16.7,21.0,29.0,31.5,35.0,11.5,11.2,11.0,10.4,9.9,9.8,10.3,10.3,9.0,9.4,9.7,9.4,9.4,9.6,9.8,9.8,5.7,4.8,5.8,4.7,4.6,4.2,3.4,4.5,11.3,12.9,14.4,15.1,15.0,16.2,16.3,16.9,17.0,18.2,28.6,30.8,32.3,34.5,42.4,12.5,12.1,11.9,12.5,12.4,10.6,10.3,10.8,10.5,10.4,10.6,10.6,10.5,10.1,10.2,10.2,10.3,10.6,10.7,10.9,10.9,9.5,7.4,6.2,4.4,4.4,5.8,12.5,12.6,14.5,15.1,15.8,16.1,17.3,27.4,31.8,34.1,35.2,39.2] }
// OSM rings in this frame (metres)
const R: Record<string, XY[]> = {
  'way/92528618': [[36.6,-82.7],[33.7,-96.6],[47.3,-99.4],[48.0,-96.2],[48.8,-92.4],[49.9,-87.3],[50.3,-85.5],[50.9,-82.1],[79.9,-88.9],[79.0,-92.2],[89.9,-95.1],[90.8,-91.8],[133.6,-97.9],[135.6,-98.3],[138.1,-98.9],[142.4,-99.8],[148.2,-101.0],[171.3,-105.6],[185.0,-111.2],[194.2,-116.2],[202.9,-121.9],[204.3,-119.6],[242.7,-139.2],[230.5,-161.1],[235.6,-166.2],[242.2,-168.2],[255.3,-145.2],[294.9,-164.9],[292.5,-171.2],[298.5,-173.5],[300.9,-167.2],[334.8,-174.9],[333.4,-181.9],[340.0,-183.3],[341.9,-176.3],[376.0,-177.6],[380.4,-205.6],[381.6,-208.9],[384.4,-211.1],[387.8,-211.8],[391.5,-211.5],[395.9,-210.7],[398.1,-208.7],[399.7,-205.8],[399.3,-201.5],[394.5,-175.3],[447.7,-168.7],[448.8,-176.8],[454.1,-176.1],[453.0,-167.9],[480.7,-165.4],[485.6,-173.1],[490.9,-169.7],[485.9,-161.9],[495.6,-155.2],[503.1,-149.2],[513.5,-147.1],[513.7,-148.5],[524.8,-146.9],[523.2,-136.4],[519.8,-136.9],[518.7,-135.0],[517.7,-124.6],[516.7,-113.8],[518.8,-112.1],[518.3,-108.7],[517.3,-95.1],[518.9,-93.9],[521.4,-95.0],[525.2,-92.2],[523.8,-87.6],[519.6,-86.0],[514.9,-88.1],[512.8,-89.0],[464.2,-68.6],[463.0,-68.1],[449.1,-64.5],[452.6,-54.8],[443.3,-51.5],[440.1,-60.4],[420.4,-49.5],[403.1,-34.2],[391.3,-19.8],[401.9,-11.1],[396.7,-4.9],[386.1,-13.6],[363.9,-0.3],[347.1,19.0],[342.3,22.0],[347.6,29.4],[343.3,32.5],[337.9,25.1],[331.0,28.8],[297.9,42.8],[303.5,49.4],[305.4,51.7],[304.9,55.5],[298.9,60.4],[305.3,66.8],[300.5,71.1],[305.4,76.7],[299.1,82.2],[294.1,76.8],[293.5,77.3],[284.0,67.8],[270.7,78.0],[264,69.6],[234.1,59.8],[228.7,61.6],[205.1,69.2],[191.5,77.1],[185.6,78.8],[184.5,83.6],[178.4,82.3],[177.2,88.0],[170.7,86.7],[171.9,80.9],[154.5,77.3],[154.1,79],[147.7,78.0],[144.5,74.9],[130.4,80.8],[130.9,82.2],[127.1,84.7],[126.3,83.3],[112.0,91.0],[110.0,95.4],[105.2,93.3],[107.3,88.7],[93.1,82.5],[78.7,77.7],[77.2,86.1],[61.7,83.3],[64.4,68.0],[55.8,66.5],[48.5,65.2],[39.1,66.0],[30.5,63.9],[29.9,67.4],[25.7,66.7],[26.3,63.4],[15.4,60.9],[-2.6,57.0],[-3.2,61.2],[-15.1,60.2],[-14.4,57.2],[-19.9,55.9],[-25.3,54.9],[-32.2,53.4],[-35.6,53.7],[-38.7,54.0],[-40.6,54.2],[-42.5,54.4],[-43.8,54.7],[-45.2,55.5],[-49.1,55.7],[-53.8,53.1],[-58.5,52.6],[-60.7,52.9],[-75.8,51.6],[-75.0,48.8],[-91.3,32.9],[-113.2,14.4],[-115.8,16.5],[-122.6,11.3],[-125.8,20.0],[-135.1,16.6],[-133.6,12.6],[-133.1,11.1],[-131.7,7.5],[-159.6,-3.1],[-169.4,-6.1],[-168.6,-8.7],[-204.9,-26.2],[-207.0,-23.3],[-210.5,-26.0],[-212.6,-29.2],[-213.7,-33.3],[-213.5,-37.1],[-211.7,-41.3],[-209.2,-44.2],[-199.5,-47.9],[-200.8,-50.3],[-185.5,-57.9],[-181.2,-58.8],[-181.3,-54.3],[-170.5,-51.6],[-165.2,-50.4],[-159.1,-50.2],[-145.6,-48.5],[-144.3,-48.4],[-141.8,-56.5],[-124.3,-54.7],[-125.6,-44.1],[-46.1,-33.7],[-19.9,-49.7],[-22.8,-57.7],[-13.6,-67.4],[-12.4,-70.6],[-11.6,-72.8]],
  'way/26935518': [[-125.8,20.0],[-135.1,16.6],[-133.6,12.6],[-133.1,11.1],[-131.7,7.5],[-130.6,8.0],[-125.8,-5.1],[-124.8,-7.7],[-136.2,-13.0],[-137.8,-9.2],[-156.0,-14.4],[-159.9,-15.6],[-153.9,-36.2],[-148.9,-35.4],[-145.9,-45.5],[-140.1,-44.5],[-139.1,-52.3],[-131.2,-51.2],[-132.2,-43.5],[-132.8,-38.0],[-130.5,-37.4],[-120.6,-34.9],[-120.2,-36.9],[-111.5,-35.3],[-112.0,-32.9],[-61.6,-23.0],[-61.1,-27.6],[-52.1,-26.7],[-53.1,-16.9],[-54.8,-17.1],[-56.6,-2.0],[-52.5,-1.6],[-54.5,14.3],[-58.8,13.8],[-61.5,25.9],[-55.2,27.1],[-57.4,38.7],[-68.1,36.6],[-66.5,28.2],[-69.1,28.0],[-73.7,23.7],[-76.6,26.8],[-80.6,23.1],[-78.0,20.0],[-96.8,3.8],[-99.8,6.3],[-105.1,1.5],[-102.8,-0.6],[-113.8,-8.4],[-118.1,-5.2],[-119.1,-2.6],[-124,10.8],[-122.6,11.3]],
  'way/152881192': [[-46.1,-33.7],[-46.4,-30.2],[-49.3,6.7],[-53.4,41.4]],
  'way/196481156': [[44.3,26.3],[-6.9,18.2],[-2.1,-36.4]],
  'way/196481157': [[-36.5,11.8],[-38.3,25.1],[-19.1,28.2],[-10.2,-33.1]],
  'way/26935508': [[-155.8,-19.4],[-141.1,-15.6],[-139.2,-23.0],[-137.5,-29.4],[-140.1,-30.1],[-152.2,-33.3]],
  'way/26935509': [[-135.1,16.6],[-133.6,12.6],[-133.1,11.1],[-131.7,7.5],[-130.6,8.0],[-125.8,-5.1],[-124.8,-7.7],[-121.8,-6.6],[-118.1,-5.2],[-119.1,-2.6],[-124,10.8],[-122.6,11.3],[-125.8,20.0]],
  'way/196481139': [[-54.8,-17.1],[-53.1,-16.9],[-52.1,-26.7],[-61.1,-27.6],[-61.6,-23.0],[-61.9,-20.3],[-62.1,-17.9],[-59.8,-17.6]],
  'way/196481140': [[-58.8,13.8],[-54.5,14.3],[-52.5,-1.6],[-56.6,-2.0],[-61.6,-2.7],[-63.5,13.2]],
  'way/196481143': [[-140.1,-44.5],[-139.1,-52.3],[-131.2,-51.2],[-132.2,-43.5]],
  'way/196481144': [[-120.6,-34.9],[-120.8,-33.8],[-121.0,-32.7],[-112.4,-31.1],[-112.2,-31.9],[-112.0,-32.9],[-111.5,-35.3],[-120.2,-36.9]],
  'way/196481145': [[-159.6,-3.1],[-169.4,-6.1],[-168.6,-8.7],[-165.9,-17.4],[-159.9,-15.6],[-156.0,-14.4]],
  'way/196481146': [[-53.8,53.1],[-51.7,52.4],[-49.6,50.6],[-48.9,47.5],[-48.2,42.6],[-53.4,41.4],[-55.2,41.1],[-61.0,40.1],[-62,45.2],[-62.4,47.4],[-61.7,49.5],[-60.6,51.2],[-58.5,52.6]],
  'way/196481147': [[-61.5,25.9],[-55.2,27.1],[-57.4,38.7],[-68.1,36.6],[-66.5,28.2],[-66.1,26.3],[-65.9,25.0]],
  'way/1483011127': [[-80.6,23.1],[-78.0,20.0],[-76.8,18.7],[-72.7,22.3],[-73.7,23.7],[-76.6,26.8]],
  'way/1483011128': [[-105.1,1.5],[-102.8,-0.6],[-101.5,-1.6],[-95.8,2.9],[-96.8,3.8],[-99.8,6.3]],
  'way/117358139': [[-1.8,53.0],[-13.2,50.6],[-14.4,57.2],[-15.1,60.2],[-3.2,61.2],[-2.6,57.0]],
  'way/196481141': [[64.4,68.0],[61.7,83.3],[77.2,86.1],[78.7,77.7],[79.9,70.6]],
  'way/196481142': [[26.3,63.4],[25.7,66.7],[29.9,67.4],[30.5,63.9],[30.8,62.3],[26.6,61.6]],
  'way/196481148': [[107.3,88.7],[105.2,93.3],[110.0,95.4],[112.0,91.0],[113.2,88.2],[108.5,86.0]],
  'way/196500564': [[171.9,80.9],[178.4,82.3],[177.2,88.0],[170.7,86.7]],
  'way/92528709': [[36.6,-82.7],[33.7,-96.6],[47.3,-99.4],[48.0,-96.2],[48.8,-92.4],[49.9,-87.3],[50.3,-85.5],[42.5,-83.8]],
  'way/283661651': [[-6.2,-44.5],[-6.0,-40.3],[-5.8,-36.2],[-2.1,-36.4],[1.6,-36.5],[1.4,-40.8],[1.3,-44.8]],
  'way/196485670': [[90.8,-91.8],[89.9,-95.1],[79.0,-92.2],[79.9,-88.9]],
  'way/196485672': [[133.6,-97.9],[134.5,-93.9],[136.5,-94.4],[137.7,-94.7],[143.3,-95.8],[142.4,-99.8],[138.1,-98.9],[135.6,-98.3]],
  'way/1483011129': [[-12.4,-70.6],[-19.6,-69.7],[-20.7,-78.1],[-13.3,-78.7]],
  'way/197859963': [[94.5,41.5],[104.0,43.1],[102.7,50.5],[101.8,55.4],[101.1,59.5],[98.5,59.0],[92.0,57.9]],
  'way/197859964': [[56.8,60.5],[55.8,66.5],[48.5,65.2],[49.2,61.4],[49.7,59.2],[51.3,59.5],[53.2,59.9],[55.2,60.2]],
  'way/197859965': [[49.2,61.4],[46.3,60.8],[40.1,59.5],[38.1,59.1],[41.3,42.3],[43.5,30.4],[44.3,26.3],[51.4,27.6],[53.6,27.9],[50.7,42.7],[51.6,48.5],[51.4,49.8],[49.9,57.9],[49.8,58.6],[49.7,59.2]],
  'way/197859966': [[101.8,55.4],[102.7,50.5],[110.5,51.8],[115.5,52.6],[118.9,53.2],[123.0,54.0],[122.1,58.4],[116.5,57.7],[116.4,58.8],[116.2,59.9],[111.2,59.3],[111.3,58.3],[111.4,57.3],[106.0,56.2]],
  'way/197859967': [[39.1,66.0],[40.1,59.5],[46.3,60.8],[49.2,61.4],[48.5,65.2]],
  'way/197859971': [[57.1,59.2],[56.8,60.5],[55.8,66.5],[64.4,68.0],[79.9,70.6],[86.1,71.6],[87.3,64.9],[84.5,64.3],[73.2,62.2],[63.3,60.4]],
  'way/197859972': [[110.5,51.8],[112.0,43.4],[117.1,44.3],[120.4,44.9],[118.9,53.2],[115.5,52.6]],
  'way/197859973': [[98.8,39.7],[99.1,37.9],[100.8,28.4],[102.4,19.5],[96.8,18.4],[95.5,26.1],[93.8,36.3],[93.3,38.7],[94.8,39.0]],
  'way/197859974': [[132.8,44.4],[133.2,41.7],[134.5,34.2],[135.8,26.4],[136.1,24.4],[136.7,21.4],[143.7,22.6],[139.2,49.1],[136,48.6],[132.2,47.9]],
  'way/197861085': [[113.9,10.8],[112.5,20.2],[124.4,21.9],[126.1,11.6]],
  'way/1070349182': [[113.2,88.2],[113.1,80.7],[128.6,79.1],[128.3,75.6],[126.9,60.8],[127.2,59.1],[127.9,54.8],[123.0,54.0],[122.1,58.4],[122.2,59.6],[123.6,74.0],[102.5,77.0],[104.2,66.7],[97.5,65.5],[96.1,65.3],[95.9,66.4],[94.6,73.4],[93.9,77.4],[93.5,79.8],[93.1,82.5],[107.3,88.7],[108.5,86.0]],
  'way/1227822815': [[63.0,16.3],[96.6,16.2],[96.8,18.4],[95.5,26.1],[90.5,25.4],[70.2,22.5],[63.4,21.5]],
  'way/1227822816': [[62.4,29.8],[53.6,27.9],[50.7,42.7],[51.6,48.5],[56.6,49.4],[58.8,49.8]],
  'way/1484408894': [[90.8,65.5],[92.0,57.9],[98.5,59.0],[97.5,65.5],[96.1,65.3],[95.9,66.4]],
  'way/1484408895': [[102.7,50.5],[104.0,43.1],[94.5,41.5],[94.8,39.0],[98.8,39.7],[99.1,37.9],[117.7,41.5],[132.8,44.4],[132.2,47.9],[124.2,46.3],[123.0,54.0],[118.9,53.2],[115.5,52.6],[110.5,51.8]],
  'way/1484408896': [[64.1,56.2],[85.2,59.9],[84.5,64.3],[73.2,62.2],[63.3,60.4]],
  'way/1484408897': [[93.1,82.5],[78.7,77.7],[79.9,70.6],[86.1,71.6],[85.7,75.1],[89.7,76.2],[93.9,77.4],[93.5,79.8]],
  'way/1484408898': [[136.1,24.4],[134.2,25.5],[132.5,26.4],[106.1,22.1],[104.4,20.9],[102.4,19.5],[119.1,21.9],[120.0,22.1]],
  'way/1484408899': [[102.4,19.5],[101.6,16.8],[102.9,9.8],[113.9,10.8],[126.1,11.6],[145.4,13.0],[143.7,22.6],[136.7,21.4],[136.1,24.4],[120.0,22.1],[119.1,21.9]],
  'way/1484408900': [[49.7,59.2],[49.8,58.6],[49.9,57.9],[57.1,59.2],[56.8,60.5],[55.2,60.2],[53.2,59.9],[51.3,59.5]],
  'way/1484408901': [[51.6,48.5],[56.6,49.4],[58.8,49.8],[58.6,51.1],[51.4,49.8]],
  'way/1484408902': [[103.7,36.0],[104.5,32.0],[108.2,32.6],[109.1,27],[105.3,26.2],[106.1,22.1],[104.4,20.9],[102.4,19.5],[100.8,28.4],[99.1,37.9],[101.7,36.9]],
  'way/1484408903': [[104.2,66.7],[105.8,57.4],[106.0,56.2],[101.8,55.4],[101.1,59.5],[98.5,59.0],[97.5,65.5]],
  'way/1484408904': [[132.8,44.4],[131.4,42.2],[130.2,40.4],[103.7,36.0],[101.7,36.9],[99.1,37.9],[117.7,41.5]],
  'way/1484408905': [[136.1,24.4],[134.2,25.5],[132.5,26.4],[131.6,30.4],[127.8,30.0],[127.0,35.5],[130.7,36.3],[130.2,40.4],[131.4,42.2],[132.8,44.4],[133.2,41.7],[134.5,34.2],[135.8,26.4]],
  'way/1484416226': [[85.2,59.9],[89.0,35.5],[90.5,25.4],[95.5,26.1],[93.8,36.3],[93.3,38.7],[94.8,39.0],[94.5,41.5],[92.0,57.9],[90.8,65.5],[87.3,64.9],[84.5,64.3]],
  'way/1484416229': [[63.3,60.4],[57.1,59.2],[58.6,51.1],[58.8,49.8],[62.4,29.8],[63.4,21.5],[70.2,22.5],[64.7,52.9],[64.1,56.2]],
  'way/51683602': [[184.5,83.6],[178.4,82.3],[177.2,88.0],[170.7,86.7],[171.9,80.9],[154.5,77.3],[151.1,76.6],[154.5,60.2],[159.5,61.2],[157.1,72.9],[171.1,75.8],[184.9,78.7],[185.6,78.8]],
}

/** Map terrain at (x, y), bilinear on the 10 m grid. */
function ground(x: number, y: number) {
  const { x0, y0, step, nx, ny, h } = TERRAIN
  const fx = Math.max(0, Math.min(nx - 1.001, (x - x0) / step)), fy = Math.max(0, Math.min(ny - 1.001, (y - y0) / step))
  const i = Math.floor(fx), j = Math.floor(fy), tx = fx - i, ty = fy - j
  const v = (a: number, b: number) => h[b * nx + a]
  return v(i, j) * (1 - tx) * (1 - ty) + v(i + 1, j) * tx * (1 - ty) + v(i, j + 1) * (1 - tx) * ty + v(i + 1, j + 1) * tx * ty
}
const X_MIN = -200, X_MAX = 192, Y_MIN = -125, Y_MAX = 112
let G0 = 0 // the lowest ground under the model, set in build()
const gz = (x: number, y: number) => ground(x, y) - G0
/** min and max ground over a ring's corners and centre */
function gRange(r: XY[]) {
  const c: XY = [r.reduce((s, q) => s + q[0], 0) / r.length, r.reduce((s, q) => s + q[1], 0) / r.length]
  const v = [...r, c].map(([x, y]) => gz(x, y))
  return [Math.min(...v), Math.max(...v)]
}

/** Merlons along a segment at the wall top (real blocks), pitch by LOD. */
function merlonLine(p: Part, a: XY, b: XY, z: number, t: number, pitch: number, cheap = false) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < pitch * 0.8) return
  const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = Math.floor(L / pitch)
  for (let k = 0; k < n; k++) {
    const s = (L - (n - 1) * pitch) / 2 + k * pitch
    const c: XY = [a[0] + u[0] * s, a[1] + u[1] * s]
    if (cheap) merlonPlate(p, c, u, 0.7, z, 1.8)
    else obox(p, c, u, 0.55, t / 2, z, z + 1.6, true)
  }
}

/**
 * A cheap merlon for the low model's walls: a plate on the wall's middle line
 * drawn from both sides (the old two faces and a top were open at the ends).
 */
function merlonPlate(p: Part, c: XY, u: XY, hw: number, z: number, h: number) {
  const v: XY = [-u[1], u[0]]
  const A: V3 = [c[0] - u[0] * hw, c[1] - u[1] * hw, z], B: V3 = [c[0] + u[0] * hw, c[1] + u[1] * hw, z]
  for (const s of [1, -1]) qf(p, A, B, [B[0], B[1], z + h], [A[0], A[1], z + h], [v[0] * s, v[1] * s, 0])
}
/** A corner merlon for the low model's towers: a closed block. */
function merlon2(p: Part, c: XY, u: XY, hw: number, t: number, z: number, h: number) {
  obox(p, c, u, hw, t / 2, z, z + h, true)
}

/** A wall along a polyline: each run stands from its lowest ground to H above its highest. */
function wall(P: Parts, pts: XY[], H: number, T: number, closed = false) {
  const n = closed ? pts.length : pts.length - 1
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    if (Math.min(a[0], b[0]) < X_MIN || Math.max(a[0], b[0]) > X_MAX || Math.min(a[1], b[1]) < Y_MIN || Math.max(a[1], b[1]) > Y_MAX) continue
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 0.5) continue
    // the Puerta de la Justicia's outer face is its tower's own (the wall stood 1.3 m in front of the arch)
    if (a[0] === 33.7 && a[1] === -96.6 && b[0] === 47.3 && b[1] === -99.4) continue
    // long runs are split so the wall follows the slope
    const k = Math.max(1, Math.ceil(L / (P.detail ? 12 : 40)))
    for (let s = 0; s < k; s++) {
      const p: XY = [a[0] + ((b[0] - a[0]) * s) / k, a[1] + ((b[1] - a[1]) * s) / k], q: XY = [a[0] + ((b[0] - a[0]) * (s + 1)) / k, a[1] + ((b[1] - a[1]) * (s + 1)) / k]
      const u: XY = [(q[0] - p[0]) / (L / k), (q[1] - p[1]) / (L / k)], v: XY = [-u[1], u[0]]
      // along the palaces the halls and towers themselves are the wall
      const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2
      if (mx > 22 && mx < 150 && my > 55) continue
      const probe = [p, q, [p[0] + v[0] * 4, p[1] + v[1] * 4], [p[0] - v[0] * 4, p[1] - v[1] * 4], [q[0] + v[0] * 4, q[1] + v[1] * 4], [q[0] - v[0] * 4, q[1] - v[1] * 4]] as XY[]
      const g = probe.map(([x, y]) => gz(x, y))
      const z0 = Math.max(0, Math.min(...g) - 1.5), z1 = Math.max(...g) + H
      const c: XY = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
      obox(P.ta, c, u, L / k / 2 + T / 2, T / 2, z0, z1, true)
      merlonLine(P.ta, p, q, z1, T * 0.55, P.detail ? 2.4 : 12, !P.detail)
    }
  }
}

/** A square tower on its OSM ring: base below its lowest ground, top H above its highest, merlons. */
function tower(P: Parts, r: XY[], H: number, opts: { part?: Part; merlons?: boolean; cap?: 'tile' } = {}) {
  const p = opts.part ?? P.ta
  const [lo, hi] = gRange(r)
  const z0 = Math.max(0, lo - 1.5), z1 = hi + H
  prism(p, r, z0, z1, true)
  if (opts.cap === 'tile') {
    const c: XY = [r.reduce((s, q) => s + q[0], 0) / r.length, r.reduce((s, q) => s + q[1], 0) / r.length]
    const R = Math.max(...r.map((q) => Math.hypot(q[0] - c[0], q[1] - c[1])))
    lathe(P.ti, c[0], c[1], [[R * 0.75, z1], [0, z1 + R * 0.45]], 4, Math.atan2(r[0][1] - c[1], r[0][0] - c[0]))
    return z1
  }
  if (opts.merlons !== false && P.detail) {
    const ri = insetRing(r, 0.4)
    for (let i = 0; i < ri.length; i++) merlonLine(P.ta, ri[i], ri[(i + 1) % ri.length], z1, 0.7, 2.2)
  } else if (opts.merlons !== false && H >= 20) {
    // low model: one merlon at each corner of the taller towers
    for (const q of insetRing(r, 0.7)) merlon2(P.ta, q, [1, 0], 0.6, 1.2, z1, 1.6)
  }
  return z1
}

function build(detail: boolean) {
  const P: Parts = { ta: new Part(), pl: new Part(), sa: new Part(), ti: new Part(), win: new Part(), mb: new Part(), detail }
  // the lowest ground under the model as the map finds it (tools/terrain.ts check: 749.93 m),
  // in this grid's units (metres above 687.87)
  G0 = 749.93 - 687.87
  walls(P)
  towers(P)
  nasrid(P)
  carlosV(P)
  partal(P)
  return [
    { part: P.ta, material: TAPIAL }, { part: P.pl, material: PLASTER }, { part: P.sa, material: SAND },
    { part: P.ti, material: TILE }, { part: P.win, material: WIN }, { part: P.mb, material: MARBLE },
  ] as Array<{ part: Part; material: MaterialSpec }>
}

// ---------------------------------------------------------------------------

function walls(P: Parts) {
  // the walls stand a parapet's height above their inner (higher) ground and run down the slope outside
  wall(P, R['way/92528618'], 5, 2.6, true)
  wall(P, R['way/26935518'], 6, 2.6, true)
  for (const k of ['way/152881192', 'way/196481156', 'way/196481157']) wall(P, R[k], 4, 2.0)
}

function towers(P: Parts) {
  // the Torre de la Vela: 26.8 m (published) above its foot, with the bell gable
  const vz = tower(P, R['way/26935508'], 0, { merlons: false })
  const vr = R['way/26935508'], [vlo] = gRange(vr)
  // rebuild it to its published height from its foot
  prism(P.ta, vr, vz, vlo + 26.8, true)
  const vc: XY = [vr.reduce((s, q) => s + q[0], 0) / vr.length, vr.reduce((s, q) => s + q[1], 0) / vr.length]
  const vi = insetRing(vr, 0.5)
  if (P.detail) for (let i = 0; i < vi.length; i++) merlonLine(P.ta, vi[i], vi[(i + 1) % vi.length], vlo + 26.8, 0.7, 2.2)
  else for (const q of insetRing(vr, 0.8)) merlon2(P.ta, q, [1, 0], 0.7, 1.4, vlo + 26.8, 1.6)
  // the bell gable (espadaña) on the roof, with its arch
  const bz = vlo + 26.8
  obox(P.ta, [vc[0] - 3, vc[1] + 3], [1, 0], 1.3, 0.5, bz, bz + 4.4, true)
  obox(P.win, [vc[0] - 3, vc[1] + 2.45], [1, 0], 0.55, 0.06, bz + 1.6, bz + 3.4, true)
  // the Alcazaba's other towers
  tower(P, R['way/196481147'], 26) // Homenaje
  for (const k of ['way/26935509', 'way/196481139', 'way/196481140']) tower(P, R[k], 15)
  for (const k of ['way/196481143', 'way/196481144', 'way/196481145', 'way/1483011127', 'way/1483011128']) tower(P, R[k], 12)
  // the round Torre del Cubo
  const cr = R['way/196481146'], [clo, chi] = gRange(cr)
  const cc: XY = [cr.reduce((s, q) => s + q[0], 0) / cr.length, cr.reduce((s, q) => s + q[1], 0) / cr.length]
  lathe(P.ta, cc[0], cc[1], [[6.6, Math.max(0, clo - 1.5)], [6.6, chi + 12], [0, chi + 12]], P.detail ? 16 : 10)
  // Comares: 45 m from the Darro side (its foot on the slope), 26 above the court
  const kr = R['way/196481141'], [klo, khi] = gRange(kr)
  const kz = Math.max(klo + 45, khi + 24)
  prism(P.ta, kr, Math.max(0, klo - 1.5), kz, true)
  if (P.detail) for (const ri of [insetRing(kr, 0.4)]) for (let i = 0; i < ri.length; i++) merlonLine(P.ta, ri[i], ri[(i + 1) % ri.length], kz, 0.8, 2.2)
  else for (const q of insetRing(kr, 0.8)) merlon2(P.ta, q, [1, 0], 0.7, 1.4, kz, 1.6)
  // Comares' windows on the Darro face, high up
  for (const f of [0.3, 0.5, 0.7]) {
    const a = kr[0], b = kr[1]
    const c: XY = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
    void c
  }
  // the palace and gate towers
  tower(P, R['way/196481142'], 14) // Machuca
  tower(P, R['way/196481148'], 15) // Peinador de la Reina
  tower(P, R['way/117358139'], 14) // Mohamed
  tower(P, R['way/196500564'], 9, { part: P.pl, cap: 'tile' }) // Damas
  for (const k of ['way/92528709', 'way/196485670', 'way/196485672']) tower(P, R[k], 15) // Justicia, Barba, Carros
  tower(P, R['way/283661651'], 11) // Puerta del Vino
  tower(P, R['way/1483011129'], 12) // Rocas
  // the horseshoe arch of the Puerta de la Justicia (its outer face, to the south-west)
  // (both on their towers' real faces: the Vino's ran into its skewed face and flickered)
  const jr = R['way/92528709'], [jlo] = gRange(jr)
  const jc: XY = [jr.reduce((s, q) => s + q[0], 0) / jr.length, jr.reduce((s, q) => s + q[1], 0) / jr.length]
  const jf = onFace(jr[1], jr[2], [jc[0] - 2, jc[1] - 8.3], 0, jc)
  horseshoe(P, jf.c, jf.n, 2.4, jlo + 4.0)
  const wr = R['way/283661651'], [wlo] = gRange(wr)
  const wc: XY = [wr.reduce((s, q) => s + q[0], 0) / wr.length, wr.reduce((s, q) => s + q[1], 0) / wr.length]
  const wf = onFace(wr[6], wr[0], [wc[0], wc[1] - 4.6], 0, wc)
  horseshoe(P, wf.c, wf.n, 1.6, wlo + 3.4)
}

/** The point of plan edge a→b nearest q, and the edge's normal pointing away from the ring's centre `in`. */
function onFace(a: XY, b: XY, q: XY, off: number, inside: XY): { c: XY; n: XY } {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  let n: XY = [u[1], -u[0]]
  if ((inside[0] - a[0]) * n[0] + (inside[1] - a[1]) * n[1] > 0) n = [-n[0], -n[1]]
  const t = (q[0] - a[0]) * u[0] + (q[1] - a[1]) * u[1]
  return { c: [a[0] + u[0] * t + n[0] * off, a[1] + u[1] * t + n[1] * off], n }
}

/** A horseshoe-arched opening, flat on a wall facing n, with a pale frame. */
function horseshoe(P: Parts, c: XY, n: XY, r: number, zs: number) {
  const u: XY = [-n[1], n[0]], seg = P.detail ? 12 : 6, R0 = r / Math.cos(Math.PI / 6)
  const pts: V3[] = [[c[0] - u[0] * r + n[0] * 0.06, c[1] - u[1] * r + n[1] * 0.06, zs - 4], [c[0] + u[0] * r + n[0] * 0.06, c[1] + u[1] * r + n[1] * 0.06, zs - 4]]
  for (let k = 0; k <= seg; k++) {
    const t = -Math.PI / 6 + ((Math.PI * 4) / 3 * k) / seg
    pts.push([c[0] + u[0] * R0 * Math.cos(t) + n[0] * 0.06, c[1] + u[1] * R0 * Math.cos(t) + n[1] * 0.06, zs + R0 * Math.sin(t)])
  }
  for (let i = 1; i < pts.length - 1; i++) tf(P.win, pts[0], pts[i], pts[i + 1], [n[0], n[1], 0])
  obox(P.pl, [c[0] + n[0] * 0.1, c[1] + n[1] * 0.1], u, R0 + 0.9, 0.1, zs + R0 + 0.3, zs + R0 + 1.0, true)
}

// ---------------------------------------------------------------------------

/** The Nasrid halls: plastered walls under tiled roofs round the courts. */
function nasrid(P: Parts) {
  const halls = Object.keys(R).filter((k) => /^way\/(19785|19786|10703|12278|14844)/.test(k))
  for (const k of halls) {
    const r = R[k]
    const area = Math.abs(r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2)
    if (area < 12) continue
    if (!P.detail && area < 90) { const [lo2, hi2] = gRange(r); prism(P.pl, r, Math.max(0, lo2 - 1.5), hi2 + 9, false); for (const [a, b, c] of earcut(r)) tf(P.ti, [r[a][0], r[a][1], hi2 + 9], [r[b][0], r[b][1], hi2 + 9], [r[c][0], r[c][1], hi2 + 9], [0, 0, 1]); continue }
    const [lo, hi] = gRange(r)
    const ze = hi + (k === 'way/1070349182' ? 7 : 9)
    prism(P.pl, r, Math.max(0, lo - 1.5), ze, false)
    // a tiled roof: eaves to an inset ring, then flat at the ridge level
    const d = Math.min(2.6, Math.sqrt(area) * 0.22)
    const ri = insetRing(r, d)
    let cap: [number, number, number][] = []
    try { cap = ri.every((q) => Number.isFinite(q[0]) && Number.isFinite(q[1])) ? earcut(ri) : [] } catch { cap = [] }
    if (!cap.length) { prism(P.ti, r, ze, ze + 0.15, true); continue }
    // the slopes face out and up whichever way the OSM ring runs (on clockwise rings they faced
    // in and down, so the map culled them and the hall stood open to the sky)
    const sg = r.reduce((t, a, i) => { const b = r[(i + 1) % r.length]; return t + a[0] * b[1] - b[0] * a[1] }, 0) > 0 ? 1 : -1
    for (let i = 0; i < r.length; i++) {
      const j = (i + 1) % r.length, L = Math.hypot(r[j][0] - r[i][0], r[j][1] - r[i][1]) || 1
      qf(P.ti, [r[i][0], r[i][1], ze], [r[j][0], r[j][1], ze], [ri[j][0], ri[j][1], ze + d * 0.6], [ri[i][0], ri[i][1], ze + d * 0.6], [(sg * (r[j][1] - r[i][1])) / L, (-sg * (r[j][0] - r[i][0])) / L, 1])
    }
    for (const [a, b, c] of cap) tf(P.ti, [ri[a][0], ri[a][1], ze + d * 0.6], [ri[b][0], ri[b][1], ze + d * 0.6], [ri[c][0], ri[c][1], ze + d * 0.6], [0, 0, 1])
  }
}

// ---------------------------------------------------------------------------

/** The Palace of Charles V: a 63 m square round a 30 m circular court. */
function carlosV(P: Parts) {
  const { sa, ti, mb, win, detail } = P
  // the square from the OSM outer ring, axis-aligned in this frame
  const sq: XY[] = [[33.0, -46.2], [95.5, -46.2], [95.5, 16.4], [33.0, 16.4]]
  const c: XY = [64.25, -14.9]
  const [lo, hi] = gRange(sq)
  const base = Math.max(0, lo - 1.5), F = hi, EA = F + 17.5, RI = F + 21
  const Rc = 15.2, Rw = 19.4, N = detail ? 32 : 12
  // outer walls and cornice
  prism(sa, sq, base, EA - 0.8, false)
  // the cornice: a band 0.4 proud, closed on top and underneath (it was open both ways)
  { const so = insetRing(sq, -0.4)
    prism(sa, so, EA - 0.8, EA, false)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      qf(sa, [sq[i][0], sq[i][1], EA], [sq[j][0], sq[j][1], EA], [so[j][0], so[j][1], EA], [so[i][0], so[i][1], EA], [0, 0, 1])
      qf(sa, [sq[i][0], sq[i][1], EA - 0.8], [sq[j][0], sq[j][1], EA - 0.8], [so[j][0], so[j][1], EA - 0.8], [so[i][0], so[i][1], EA - 0.8], [0, 0, -1])
    } }
  // the court wall (inside the gallery): a ring facing the court
  const ring = (r: number, n: number, rot = 0): XY[] => Array.from({ length: n }, (_, i) => { const t = rot + (2 * Math.PI * i) / n; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)] as XY })
  const rw = ring(Rw, N)
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N
    qf(sa, [rw[i][0], rw[i][1], F], [rw[j][0], rw[j][1], F], [rw[j][0], rw[j][1], EA], [rw[i][0], rw[i][1], EA], [c[0] - rw[i][0], c[1] - rw[i][1], 0])
    // doors and windows in the gallery wall (dark)
    const m: XY = [(rw[i][0] + rw[j][0]) / 2, (rw[i][1] + rw[j][1]) / 2], n: XY = [(c[0] - m[0]) / Rw, (c[1] - m[1]) / Rw]
    if (i % 2 === 0 || detail) for (const [z0, z1] of [[F + 0.2, F + 4.2], [F + 10.2, F + 13.6]]) {
      const u: XY = [-n[1], n[0]], w = 0.9
      qf(win, [m[0] + n[0] * 0.05 - u[0] * w, m[1] + n[1] * 0.05 - u[1] * w, z0], [m[0] + n[0] * 0.05 + u[0] * w, m[1] + n[1] * 0.05 + u[1] * w, z0], [m[0] + n[0] * 0.05 + u[0] * w, m[1] + n[1] * 0.05 + u[1] * w, z1], [m[0] + n[0] * 0.05 - u[0] * w, m[1] + n[1] * 0.05 - u[1] * w, z1], [n[0], n[1], 0])
    }
  }
  // the roof: tiles from the outer eaves up to a ridge ring and down to the court
  const ridge = ring((Rw + 31.25 * 1.0) / 2, N)
  // outer slope: square eaves to a square ridge (hip), inner slope: ridge square to the court ring
  const rs = insetRing(sq, 9.0)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    qf(ti, [sq[i][0], sq[i][1], EA], [sq[j][0], sq[j][1], EA], [rs[j][0], rs[j][1], RI], [rs[i][0], rs[i][1], RI], [sq[j][1] - sq[i][1], -(sq[j][0] - sq[i][0]), 2])
  }
  // inner slope from the ridge square down to the gallery wall ring: fan per ring segment to its nearest ridge point
  const toSq = (q: XY): XY => {
    // onto the ridge rectangle itself (62.5 × 62.6: a square's half-width left a 5 cm slit along two ridges)
    const hx = (rs[1][0] - rs[0][0]) / 2, hy = (rs[2][1] - rs[1][1]) / 2, cx = (rs[0][0] + rs[1][0]) / 2, cy = (rs[1][1] + rs[2][1]) / 2
    const dx = q[0] - cx, dy = q[1] - cy, s = Math.max(Math.abs(dx) / hx, Math.abs(dy) / hy) || 1
    return [cx + dx / s, cy + dy / s]
  }
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, A = rw[i], B = rw[j], As = toSq(A), Bs = toSq(B)
    const h: V3 = [c[0] - A[0], c[1] - A[1], 3]
    // where the segment's ends fall on two sides of the ridge square, run the ridge through its corner
    // (in the low model the corners were cut off, leaving a hole at each corner of the ridge)
    const corner = rs.find((k) => Math.abs(As[0] - Bs[0]) > 1e-3 && Math.abs(As[1] - Bs[1]) > 1e-3 && (Math.abs(k[0] - As[0]) < 1e-3 || Math.abs(k[1] - As[1]) < 1e-3) && (Math.abs(k[0] - Bs[0]) < 1e-3 || Math.abs(k[1] - Bs[1]) < 1e-3))
    if (corner) {
      tf(ti, [B[0], B[1], EA], [A[0], A[1], EA], [As[0], As[1], RI], h)
      tf(ti, [B[0], B[1], EA], [As[0], As[1], RI], [corner[0], corner[1], RI], h)
      tf(ti, [B[0], B[1], EA], [corner[0], corner[1], RI], [Bs[0], Bs[1], RI], h)
    } else qf(ti, [B[0], B[1], EA], [A[0], A[1], EA], [As[0], As[1], RI], [Bs[0], Bs[1], RI], h)
  }
  void ridge
  // the two orders of columns round the court and their entablatures
  const cols = ring(Rc, N, Math.PI / N)
  for (const [z0, z1] of [[F, F + 7.6], [F + 9.0, F + 16.0]]) {
    for (const q of cols) {
      if (detail) lathe(mb, q[0], q[1], [[0.45, z0], [0.45, z0 + 0.4], [0.36, z0 + 0.5], [0.32, z1 - 0.4], [0.45, z1]], 8)
      else obox(mb, q, [(q[0] - c[0]) / Rc, (q[1] - c[1]) / Rc], 0.35, 0.35, z0, z1, false)
    }
  }
  for (const [z0, z1] of [[F + 7.6, F + 9.0], [F + 16.0, EA]]) {
    const ri2 = ring(Rc - 0.45, N)
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N
      qf(mb, [ri2[i][0], ri2[i][1], z0], [ri2[j][0], ri2[j][1], z0], [ri2[j][0], ri2[j][1], z1], [ri2[i][0], ri2[i][1], z1], [c[0] - ri2[i][0], c[1] - ri2[i][1], 0])
      // the gallery ceiling from the entablature back to the wall
      qf(sa, [ri2[j][0], ri2[j][1], z0], [ri2[i][0], ri2[i][1], z0], [rw[i][0], rw[i][1], z0], [rw[j][0], rw[j][1], z0], [0, 0, -1])
      // its top runs back to the gallery wall: the upper gallery's floor, and over it the gallery's roof
      // (both stopped at the entablature, an open ring down into the galleries)
      qf(mb, [ri2[i][0], ri2[i][1], z1], [ri2[j][0], ri2[j][1], z1], [rw[j][0], rw[j][1], z1], [rw[i][0], rw[i][1], z1], [0, 0, 1])
    }
  }
  // the gallery floor of the upper storey is the lower ceiling; the balustrade between the upper columns
  if (detail) {
    const rb = ring(Rc - 0.2, N)
    for (let i = 0; i < N; i++) obox(mb, [(rb[i][0] + rb[(i + 1) % N][0]) / 2, (rb[i][1] + rb[(i + 1) % N][1]) / 2], [rb[(i + 1) % N][0] - rb[i][0], rb[(i + 1) % N][1] - rb[i][1]].map((v) => v / Math.hypot(rb[(i + 1) % N][0] - rb[i][0], rb[(i + 1) % N][1] - rb[i][1])) as XY, Math.hypot(rb[(i + 1) % N][0] - rb[i][0], rb[(i + 1) % N][1] - rb[i][1]) / 2 - 0.4, 0.15, F + 9.0, F + 10.0, true)
  }
  // facades (west, south, east): a rusticated ground storey under a string course, the
  // piano nobile with its pilaster order and big pedimented windows, the portal in the middle
  for (const [a, b, n] of [[sq[0], sq[1], [0, -1]], [sq[3], sq[0], [-1, 0]], [sq[1], sq[2], [1, 0]]] as [XY, XY, XY][]) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    const at = (s: number, d: number): XY => [a[0] + u[0] * s + n[0] * d, a[1] + u[1] * s + n[1] * d]
    const flat = (p: Part, s: number, hw: number, z0: number, z1: number, d: number) => {
      const m = at(s, d)
      qf(p, [m[0] - u[0] * hw, m[1] - u[1] * hw, z0], [m[0] + u[0] * hw, m[1] + u[1] * hw, z0], [m[0] + u[0] * hw, m[1] + u[1] * hw, z1], [m[0] - u[0] * hw, m[1] - u[1] * hw, z1], [n[0], n[1], 0])
    }
    /** A frame ring flat on the wall round an opening (a filled panel under the glass flickered with it). */
    const frame = (p: Part, s: number, ho: number, hi: number, zo0: number, zi0: number, zi1: number, zo1: number, d: number) => {
      const m = at(s, d), Q = (a: number, z: number): V3 => [m[0] + u[0] * a, m[1] + u[1] * a, z]
      for (const [a0, a1, z0, z1] of [[-ho, -hi, zo0, zo1], [hi, ho, zo0, zo1], [-hi, hi, zo0, zi0], [-hi, hi, zi1, zo1]]) qf(p, Q(a0, z0), Q(a1, z0), Q(a1, z1), Q(a0, z1), [n[0], n[1], 0])
    }
    /** A course standing d proud of the wall along s0..s1: no back face (it was buried in the wall, coplanar with the next course's), closed underneath if `bot`. */
    const proud = (p: Part, s0: number, s1: number, d: number, z0: number, z1: number, bot: boolean, top = true) => {
      const A = at(s0, 0), B = at(s1, 0), C = at(s1, d), D = at(s0, d)
      const V = (q: XY, z: number): V3 => [q[0], q[1], z]
      qf(p, V(D, z0), V(C, z0), V(C, z1), V(D, z1), [n[0], n[1], 0])
      qf(p, V(A, z0), V(D, z0), V(D, z1), V(A, z1), [-u[0], -u[1], 0])
      qf(p, V(C, z0), V(B, z0), V(B, z1), V(C, z1), [u[0], u[1], 0])
      if (top) qf(p, V(A, z1), V(D, z1), V(C, z1), V(B, z1), [0, 0, 1])
      if (bot) qf(p, V(A, z0), V(B, z0), V(C, z0), V(D, z0), [0, 0, -1])
    }
    // rustication: projecting courses on the ground storey (each course in detail, a plinth and bands in low)
    const courses = detail ? [F + 0.0, F + 1.35, F + 2.7, F + 4.05, F + 5.4, F + 6.75] : [F + 4.0]
    for (const z of courses) proud(sa, -0.15, L + 0.15, 0.3, z, z + (detail ? 1.05 : 1.2), z > F)
    // the string course between the storeys, the entablature under the cornice
    proud(mb, -0.3, L + 0.3, 0.6, F + 8.2, F + 9.0, true)
    if (detail) proud(mb, -0.2, L + 0.2, 0.4, EA - 1.6, EA - 0.8, true)
    // the bays: pilasters between them, a big window with a pediment in each (alternating triangle and segment)
    const nb = 8, bw = L / nb
    for (let i = 0; i <= nb; i++) {
      if (!detail && i % 2) continue
      const hw = detail ? 0.45 : 0.55
      proud(sa, i * bw - hw, i * bw + hw, 0.5, F + 9.0, EA - 1.6, false, !detail) // closed on top where no entablature covers it
    }
    for (let i = 0; i < nb; i++) {
      const s = (i + 0.5) * bw
      if (Math.abs(s - L / 2) < 6) continue
      if (!detail && (i === 1 || i === 6)) continue
      // ground storey: a square window on the face of the rustication
      flat(win, s, 0.85, F + 2.4, F + 5.4, 0.36)
      // piano nobile: tall window on the wall in its pale frame, pediment (they hung 0.3 m off the wall)
      frame(mb, s, 1.35, 1.0, F + 10.2, F + 10.5, F + 14.4, F + 14.9, 0.06)
      flat(win, s, 1.0, F + 10.5, F + 14.4, 0.06)
      const c = at(s, 0.06)
      if (i % 2 === 0 || !detail) {
        tf(mb, [c[0] - u[0] * 1.6, c[1] - u[1] * 1.6, F + 14.9], [c[0] + u[0] * 1.6, c[1] + u[1] * 1.6, F + 14.9], [c[0], c[1], F + 16.0], [n[0], n[1], 0])
      } else {
        const arc: V3[] = []
        for (let k = 0; k <= 4; k++) { const t = Math.PI * (1 - k / 4); arc.push([c[0] + u[0] * 1.6 * Math.cos(t), c[1] + u[1] * 1.6 * Math.cos(t), F + 14.9 + 0.8 * Math.sin(t)]) }
        for (let k = 0; k < 4; k++) tf(mb, [c[0], c[1], F + 14.9], arc[k], arc[k + 1], [n[0], n[1], 0])
      }
      if (detail) flat(win, s, 0.55, F + 6.4, F + 7.5, 0.36) // the mezzanine light over the lower window
    }
    // the portal: a pale frame, columns, a dark arch
    proud(mb, L / 2 - 5.5, L / 2 + 5.5, 0.6, F, F + 15.5, false)
    flat(win, L / 2, 1.8, F, F + 6.5, 0.66)
    flat(win, L / 2, 1.3, F + 10.2, F + 14.4, 0.66)
  }
}

// ---------------------------------------------------------------------------

/** The Partal: the portico of five arches before its pool, and the hall behind. */
function partal(P: Parts) {
  const { pl, ti, win, detail } = P
  const r = R['way/51683602']
  const [lo, hi] = gRange(r)
  // the hall: a block behind the portico
  const hall: XY[] = [[158, 74], [176, 74], [176, 82], [158, 82]]
  prism(pl, hall, Math.max(0, lo - 1.5), hi + 8, false)
  const ri = insetRing(hall, 2.2)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    qf(ti, [hall[i][0], hall[i][1], hi + 8], [hall[j][0], hall[j][1], hi + 8], [ri[j][0], ri[j][1], hi + 9.4], [ri[i][0], ri[i][1], hi + 9.4], [hall[j][1] - hall[i][1], -(hall[j][0] - hall[i][0]), 1])
  }
  prism(ti, ri, hi + 9.4, hi + 9.45, true)
  // the portico: five arches facing south
  const y = 74, z0 = hi - 0.5
  for (let k = 0; k <= 5; k++) obox(pl, [158 + k * 3.6, y - 0.4], [1, 0], 0.35, 0.4, z0, hi + 5.2, false)
  obox(pl, [167, y - 0.4], [1, 0], 9.4, 0.45, hi + 5.2, hi + 6.6, true, true) // the lintel, closed underneath
  for (let k = 0; k < 5; k++) {
    const m = 159.8 + k * 3.6
    const seg = detail ? 8 : 3
    const pts: V3[] = [[m - 1.45, y - 0.86, z0], [m + 1.45, y - 0.86, z0]]
    for (let s = 0; s <= seg; s++) { const t = (Math.PI * s) / seg; pts.push([m + 1.45 * Math.cos(t), y - 0.86, hi + 3.6 + 1.45 * Math.sin(t)]) }
    void pts
  }
  qf(win, [158, y - 0.05, z0], [176, y - 0.05, z0], [176, y - 0.05, hi + 5.2], [158, y - 0.05, hi + 5.2], [0, -1, 0])
  // the portico's lean-to, from the lintel's front edge (it overhung it open underneath), its ends closed
  qf(ti, [157.6, y - 0.85, hi + 6.6], [176.4, y - 0.85, hi + 6.6], [176.4, y + 0.2, hi + 7.4], [157.6, y + 0.2, hi + 7.4], [0, -1, 1])
  for (const x of [157.6, 176.4]) tf(pl, [x, y - 0.85, hi + 6.6], [x, y + 0.2, hi + 7.4], [x, y + 0.2, hi + 6.6], [x < 167 ? -1 : 1, 0, 0])
}

if (import.meta.main) {
  const extras = { name: 'Alhambra', source: 'generators/granada-alhambra.ts' }
  const nl = !!process.env.NOLIMIT
  await writeModel('granada-alhambra.glb', 'Alhambra', build(false), nl ? 1e9 : 6500, nl ? 1e9 : 255_000, extras)
  await writeModel('granada-alhambra.detail.glb', 'Alhambra', build(true), nl ? 1e9 : 40_000, nl ? 1e9 : 1536 * 1024, extras)
}
