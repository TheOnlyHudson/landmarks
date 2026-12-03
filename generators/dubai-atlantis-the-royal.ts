/**
 * Atlantis The Royal, Palm Jumeirah, Dubai — original procedural geometry, CC0-1.0.
 * bun generators/dubai-atlantis-the-royal.ts   (imports the plan kit from dubai-address-downtown.ts)
 *
 * Kohn Pedersen Fox, opened 2023: 43 storeys, 193 m. Long horizontal blocks of
 * three or four storeys are stacked like Jenga pieces between six cores along
 * an S-curve on the crescent, rising to a tall stack at each end; in the
 * middle a bridge block spans a seven-storey hole at 76-90 m and carries the
 * Sky Pool deck. The long faces are a deep white balcony grid, the block ends
 * warm timber screens in a white frame.
 *
 * Frame: map frame, x east, y north, z up, metres, turned to BEARING 337, so
 * the chord of the S-curve (south-west end to north-east end, compass 67) runs
 * along +x; origin at the area centroid of the outline way/959856802.
 *
 * Evidence
 * - OSM way/959856802 (building, 193 m, 43 levels, architect KPF) and its 40
 *   building:parts, mapped in detail: six cores (Core 1 189 m, Core 2 145,
 *   Core 3 95, Core A 80, Core B 110, Core C 157) and 31 stacked blocks, each
 *   with its own outline and min_height/height (24-41, 44-57, 60-73 ... up to
 *   184-193 m), the bridge block 76-90 m (way/964652270), the Sky Bridge deck
 *   90-92 m (way/964652271), and the podium parts (way/964652273 22 m,
 *   way/964879814 20 m, way/964652272 21 m, way/964652274 13 m,
 *   way/964652275 13 m, way/964652276 21 m, way/964652280 21 m the U-shaped
 *   north wing with its roof way/1243097903, the south porch canopy
 *   way/964652277 on way/964652278 and way/964652279). Every block, the deck
 *   and the podium are drawn from their OSM outlines and heights as tagged:
 *   the massing, the Jenga offsets and the holes through the building are all
 *   OSM's.
 * - Published: 193 m, 43 floors, KPF, opened 10 February 2023 (Wikipedia,
 *   https://en.wikipedia.org/wiki/Atlantis_The_Royal; Wikidata Q116730005).
 * - Photos (Wikimedia Commons):
 *   p1 "Dubai, Royal Atlantis Resort & Residences, 01.jpg", Francesco Bini,
 *      CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Dubai,_Royal_Atlantis_Resort_%26_Residences,_01.jpg
 *      (from the south-east across the lagoon, broadside: both stacks, the
 *      bridge and the hole, the Sky Pool canopy; block count per stack, 11
 *      west and 9 east, agrees with OSM);
 *   p2 "Atlantis The Royal, Dubai 1.jpg", EditQ, CC0,
 *      https://commons.wikimedia.org/wiki/File:Atlantis_The_Royal,_Dubai_1.jpg
 *      (from the crescent road to the west-south-west, end-on: the
 *      alternating block ends, white grid and timber faces, the dark gaps);
 *   p3 "Atlantis The Royal, Dubai 2.jpg" and p4 "... Dubai 4.jpg", EditQ, CC0,
 *      https://commons.wikimedia.org/wiki/File:Atlantis_The_Royal,_Dubai_2.jpg
 *      https://commons.wikimedia.org/wiki/File:Atlantis_The_Royal,_Dubai_4.jpg
 *      (from the west along the crescent, end-on, farther off);
 *   p5 "Royal Atlantis Resort hotel under construction, Palm Jumeirah,
 *      Dubai.jpg", Jpbowen, CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Royal_Atlantis_Resort_hotel_under_construction,_Palm_Jumeirah,_Dubai.jpg
 *      (from the sea to the north, frame only: the holes through the stacks
 *      and the big hole under the bridge, which OSM's parts reproduce);
 *   p6 "Atlantis Palm Jumeirah.jpg", Malghussain, CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Atlantis_Palm_Jumeirah.jpg
 *      (sunset silhouette from far out at sea: the two stacks and the low
 *      middle);
 *   p7 "Royal Atlantis Dubai.jpg", KostjaF1, CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Royal_Atlantis_Dubai.jpg
 *      (close from the garden: the timber end panels in white frames).
 * - No lidar or aerial imagery covers the UAE in the allowed sources. Map
 *   terrain: see the report; the site is flat reclaimed land, elevation 0.
 *
 * Numbers
 * - All heights and plan edges: OSM, as tagged, except the two layer=-1
 *   podium parts (below). Outlines are thinned where a vertex moves the
 *   outline less than 0.45 m (budget).
 * - Between a block and the one under it OSM leaves 3 m (41-44, 57-60 ...).
 *   The upper block carries a 1.2 m white transfer slab under it (estimated)
 *   and the remaining 1.8 m is a recessed floor (inset 1.5 m, mid shadow grey)
 *   where the two overlap; where they don't, the block cantilevers over a
 *   hole, as OSM and p5 have it. Lead review, round 2: the gaps were too
 *   heavy at 3 m and near-black.
 * - Facade, from p1 and p2 (lead review, round 2): on the long faces a white
 *   frame (2 m slab bands top and bottom, 1.7 m piers) round tall shadowed
 *   balcony cells, one per ~4 m bay per block, each spanning the block's
 *   three storeys (no per-floor grid). On the recessed block ends (edges
 *   running across the spine) one timber screen in a 1 m white frame; the
 *   outermost end faces of the two end stacks are half balcony grid, half
 *   timber screen (p2). The bridge block's lounge (s = 228-250 m) is one big
 *   glazed panel (p1). Colours from p1/p2/p7 pulled to the palette: white
 *   frame 0xf1ebe1, balcony cells a warm grey-taupe 0x988f86, timber a light
 *   honey 0xdabd99 (its fine slats are not drawn), recessed floors and the
 *   lounge glass 0x7f7d7b.
 * - Podium: OSM heights (20-22 m, 13 m), set 2 m back under the blocks so it
 *   reads as a shadowed base, white, with a taupe glazed band 1-6 m (p1).
 * - Block roofs: a pale sage 0xbac0a8, for the planted terraces (the
 *   hotel's published "sky terraces"); no licensed photo shows the roofs
 *   from above, so their colour is estimated.
 * - Sky Pool: the pool on the deck between s = 172 and 242 m along the
 *   spine, inset 4.5 m, from p1 (estimated); the white butterfly canopy at
 *   s = 252, two leaves 32 m across and 15 m high on a 3 m stem, scaled from
 *   p1 and drawn a little bold so it reads at 200 px. The pool glows its own
 *   blue at night (neon), as lit pools do.
 * - Bevels 0.5 m round the block tops; the blocks' vertical corners are left
 *   crisp (they are sharp-edged in p1/p2, and the budget goes to the cells);
 *   0.6 m chamfers on the podium corners.
 *
 * Doubts
 * - way/964652275 (13 m) and way/964652276 (21 m) are tagged layer=-1; p1
 *   shows no wall there, so they are taken as mostly below grade and drawn
 *   as a 5 m plinth (still in `replaces`, so the map does not extrude them).
 * - The planting and terrace pools on the block tops are not modelled.
 * - The north (sea) side is seen only under construction (p5) and from far
 *   off (p6); it is drawn like the south side.
 */
import { Part, type V3 } from './mesh'
import { finish, windowVariant, type Swatch } from './palette'
import { type V2, add2, area, block, chamfer, clip, inset, mul2, nrm2, sub2, walls, writeModel } from './dubai-address-downtown'

const ID = 'dubai-atlantis-the-royal'
const ANCHOR = { lng: 55.127793, lat: 25.1382557 } // area centroid of the outline way/959856802
const BEARING = 337 // model +x runs along the S-curve's chord, compass 67

// OSM parts: id, min_height, height, name, outline as lon,lat pairs.
type Raw = [string, number, number, string, number[]]
const OSM: Raw[] = [
  ['way/959856802', 0, 193, 'Atlantis The Royal', [55.1259462,25.1375893,55.1260403,25.1375121,55.1261211,25.1374458,55.1261390,25.1374311,55.1261803,25.1374702,55.1262133,25.1375014,55.1263272,25.1376086,55.1264476,25.1377115,55.1264734,25.1377307,55.1265121,25.1377596,55.1265673,25.1378007,55.1266803,25.1378730,55.1268210,25.1379427,55.1269607,25.1380036,55.1269911,25.1380147,55.1271181,25.1380547,55.1272116,25.1380772,55.1273064,25.1380926,55.1275287,25.1381183,55.1279838,25.1381568,55.1281285,25.1381698,55.1282792,25.1381878,55.1284287,25.1382098,55.1285532,25.1382375,55.1286669,25.1382707,55.1287754,25.1383105,55.1288764,25.1383554,55.1290041,25.1384208,55.1291230,25.1384958,55.1292111,25.1385553,55.1293325,25.1386436,55.1294419,25.1387420,55.1295237,25.1388364,55.1295951,25.1389408,55.1294011,25.1390635,55.1293851,25.1390736,55.1293177,25.1389879,55.1292352,25.1389000,55.1291200,25.1387973,55.1289956,25.1387066,55.1288723,25.1386293,55.1287673,25.1385704,55.1286317,25.1385145,55.1284784,25.1384683,55.1283614,25.1384428,55.1282408,25.1384203,55.1280790,25.1383965,55.1279138,25.1383789,55.1274652,25.1383367,55.1273349,25.1383253,55.1272447,25.1383155,55.1271705,25.1383049,55.1271111,25.1382947,55.1270467,25.1382799,55.1269696,25.1382594,55.1269002,25.1382368,55.1267973,25.1381959,55.1266665,25.1381344,55.1265510,25.1380701,55.1264211,25.1379867,55.1262972,25.1378926,55.1261991,25.1378181,55.1260941,25.1377271]],
  ['way/964652235', 0, 189, 'Core 1', [55.1260597,25.1376466,55.1261924,25.1375295,55.1263119,25.1376350,55.1264329,25.1377377,55.1263114,25.1378659,55.1261721,25.1377501]],
  ['way/964652236', 0, 145, 'Core 2', [55.1269027,25.1382078,55.1269736,25.1380392,55.1268946,25.1380068,55.1267671,25.1379511,55.1266695,25.1379010,55.1265732,25.1380549,55.1267312,25.1381365]],
  ['way/964652237', 0, 95, 'Core 3', [55.1274756,25.1381383,55.1274584,25.1383158,55.1273405,25.1383060,55.1272287,25.1382921,55.1271819,25.1382837,55.1272144,25.1381030,55.1273451,25.1381228]],
  ['way/964652238', 0, 80, 'Core A', [55.1279884,25.1381827,55.1279623,25.1383605,55.1281066,25.1383756,55.1282382,25.1383938,55.1282677,25.1382147,55.1281651,25.1382009]],
  ['way/964652239', 0, 110, 'Core B', [55.1285532,25.1382651,55.1284938,25.1384501,55.1286440,25.1384966,55.1287641,25.1385437,55.1288541,25.1383762,55.1287074,25.1383133]],
  ['way/964652240', 0, 157, 'Core C', [55.1291158,25.1385214,55.1289916,25.1386690,55.1291522,25.1387860,55.1292514,25.1388753,55.1294098,25.1387520,55.1293224,25.1386715,55.1291977,25.1385762]],
  ['way/964652241', 24, 41, '', [55.1295951,25.1389408,55.1294011,25.1390635,55.1293351,25.1389751,55.1292528,25.1388848,55.1291420,25.1387889,55.1289769,25.1386693,55.1291115,25.1385094,55.1291230,25.1384958,55.1292111,25.1385553,55.1293325,25.1386436,55.1294419,25.1387420,55.1295237,25.1388364]],
  ['way/964652242', 60, 73, '', [55.1291230,25.1384958,55.1292111,25.1385553,55.1293325,25.1386436,55.1294419,25.1387420,55.1295237,25.1388364,55.1295139,25.1388436,55.1293351,25.1389751,55.1292528,25.1388848,55.1291420,25.1387889,55.1289769,25.1386693,55.1291115,25.1385094]],
  ['way/964652243', 92, 105, '', [55.1293351,25.1389751,55.1292528,25.1388848,55.1291420,25.1387889,55.1289769,25.1386693,55.1291115,25.1385094,55.1291230,25.1384958,55.1292111,25.1385553,55.1293325,25.1386436,55.1294419,25.1387420,55.1295237,25.1388364,55.1295139,25.1388436]],
  ['way/964652244', 124, 137, '', [55.1293351,25.1389751,55.1292528,25.1388848,55.1291420,25.1387889,55.1289769,25.1386693,55.1291115,25.1385094,55.1291230,25.1384958,55.1292111,25.1385553,55.1293325,25.1386436,55.1294419,25.1387420,55.1295237,25.1388364,55.1295139,25.1388436]],
  ['way/964652245', 152, 161, '', [55.1293351,25.1389751,55.1292528,25.1388848,55.1291420,25.1387889,55.1289769,25.1386693,55.1291115,25.1385094,55.1291230,25.1384958,55.1292111,25.1385553,55.1293325,25.1386436,55.1294419,25.1387420,55.1295237,25.1388364,55.1295139,25.1388436]],
  ['way/964652246', 44, 57, '', [55.1292352,25.1389000,55.1294261,25.1387512,55.1293170,25.1386566,55.1291997,25.1385661,55.1291115,25.1385094,55.1290044,25.1384395,55.1288534,25.1383641,55.1287101,25.1383053,55.1285476,25.1382554,55.1284828,25.1384545,55.1284784,25.1384683,55.1286317,25.1385145,55.1287673,25.1385704,55.1288723,25.1386293,55.1289956,25.1387066,55.1291200,25.1387973]],
  ['way/964652247', 76, 89, '', [55.1292352,25.1389000,55.1294261,25.1387512,55.1293170,25.1386566,55.1291997,25.1385661,55.1291115,25.1385094,55.1290044,25.1384395,55.1288534,25.1383641,55.1287101,25.1383053,55.1285476,25.1382554,55.1284828,25.1384545,55.1284784,25.1384683,55.1286317,25.1385145,55.1287673,25.1385704,55.1288723,25.1386293,55.1289956,25.1387066,55.1291200,25.1387973]],
  ['way/964652248', 108, 121, '', [55.1292352,25.1389000,55.1294261,25.1387512,55.1293170,25.1386566,55.1291997,25.1385661,55.1291115,25.1385094,55.1290044,25.1384395,55.1288534,25.1383641,55.1287101,25.1383053,55.1285476,25.1382554,55.1284828,25.1384545,55.1284784,25.1384683,55.1286317,25.1385145,55.1287673,25.1385704,55.1288723,25.1386293,55.1289956,25.1387066,55.1291200,25.1387973]],
  ['way/964652249', 140, 149, '', [55.1292352,25.1389000,55.1294261,25.1387512,55.1293170,25.1386566,55.1291997,25.1385661,55.1291115,25.1385094,55.1290044,25.1384395,55.1288723,25.1386293,55.1289956,25.1387066,55.1291200,25.1387973]],
  ['way/964652250', 24, 41, '', [55.1287682,25.1385527,55.1288764,25.1383554,55.1287754,25.1383105,55.1286669,25.1382707,55.1285532,25.1382375,55.1284287,25.1382098,55.1282792,25.1381878,55.1281285,25.1381698,55.1279838,25.1381568,55.1279813,25.1381741,55.1279535,25.1383684,55.1281018,25.1383851,55.1282333,25.1384024,55.1283705,25.1384277,55.1284828,25.1384545,55.1286442,25.1385041]],
  ['way/964652251', 60, 73, '', [55.1287682,25.1385527,55.1288764,25.1383554,55.1287754,25.1383105,55.1286669,25.1382707,55.1285532,25.1382375,55.1284287,25.1382098,55.1282792,25.1381878,55.1281285,25.1381698,55.1279838,25.1381568,55.1279813,25.1381741,55.1279535,25.1383684,55.1281018,25.1383851,55.1282333,25.1384024,55.1283705,25.1384277,55.1284828,25.1384545,55.1286442,25.1385041]],
  ['way/964652252', 92, 105, '', [55.1287682,25.1385527,55.1288764,25.1383554,55.1287754,25.1383105,55.1286669,25.1382707,55.1285532,25.1382375,55.1284287,25.1382098,55.1283705,25.1384277,55.1284828,25.1384545,55.1286442,25.1385041]],
  ['way/964652253', 44, 57, '', [55.1282408,25.1384203,55.1282760,25.1382081,55.1281587,25.1381927,55.1279813,25.1381741,55.1279418,25.1381698,55.1279138,25.1383789,55.1280790,25.1383965]],
  ['way/964652254', 24, 41, '', [55.1259462,25.1375893,55.1260403,25.1375121,55.1261211,25.1374458,55.1262212,25.1375423,55.1263344,25.1376442,55.1264449,25.1377377,55.1262972,25.1378926,55.1261991,25.1378181,55.1260941,25.1377271]],
  ['way/964652255', 60, 73, '', [55.1259462,25.1375893,55.1260403,25.1375121,55.1261211,25.1374458,55.1262212,25.1375423,55.1263344,25.1376442,55.1264449,25.1377377,55.1262972,25.1378926,55.1261991,25.1378181,55.1260941,25.1377271]],
  ['way/964652256', 92, 105, '', [55.1262972,25.1378926,55.1261991,25.1378181,55.1260941,25.1377271,55.1259462,25.1375893,55.1260403,25.1375121,55.1261211,25.1374458,55.1262212,25.1375423,55.1263344,25.1376442,55.1264449,25.1377377]],
  ['way/964652257', 124, 137, '', [55.1259462,25.1375893,55.1260403,25.1375121,55.1261211,25.1374458,55.1262212,25.1375423,55.1263344,25.1376442,55.1264449,25.1377377,55.1262972,25.1378926,55.1261991,25.1378181,55.1260941,25.1377271]],
  ['way/964652258', 156, 169, '', [55.1259462,25.1375893,55.1260403,25.1375121,55.1261211,25.1374458,55.1262212,25.1375423,55.1263344,25.1376442,55.1264449,25.1377377,55.1262972,25.1378926,55.1261991,25.1378181,55.1260941,25.1377271]],
  ['way/964652259', 184, 193, '', [55.1262972,25.1378926,55.1261991,25.1378181,55.1260941,25.1377271,55.1259462,25.1375893,55.1260403,25.1375121,55.1261211,25.1374458,55.1262212,25.1375423,55.1263344,25.1376442,55.1264449,25.1377377]],
  ['way/964652260', 44, 57, '', [55.1260495,25.1376452,55.1262133,25.1375014,55.1263272,25.1376086,55.1264476,25.1377115,55.1264734,25.1377307,55.1265121,25.1377596,55.1265673,25.1378007,55.1266803,25.1378730,55.1268210,25.1379427,55.1269607,25.1380036,55.1269911,25.1380147,55.1269078,25.1382197,55.1267231,25.1381436,55.1265669,25.1380608,55.1264265,25.1379645,55.1263625,25.1379160,55.1263051,25.1378725,55.1261779,25.1377673]],
  ['way/964652261', 76, 89, '', [55.1260495,25.1376452,55.1262133,25.1375014,55.1263272,25.1376086,55.1264476,25.1377115,55.1264734,25.1377307,55.1265121,25.1377596,55.1265673,25.1378007,55.1266803,25.1378730,55.1268210,25.1379427,55.1269607,25.1380036,55.1269911,25.1380147,55.1269078,25.1382197,55.1267231,25.1381436,55.1265669,25.1380608,55.1264265,25.1379645,55.1263625,25.1379160,55.1263051,25.1378725,55.1261779,25.1377673]],
  ['way/964652262', 109, 121, '', [55.1260495,25.1376452,55.1262133,25.1375014,55.1263272,25.1376086,55.1264476,25.1377115,55.1264734,25.1377307,55.1265121,25.1377596,55.1265673,25.1378007,55.1266803,25.1378730,55.1268210,25.1379427,55.1269607,25.1380036,55.1269911,25.1380147,55.1269078,25.1382197,55.1267231,25.1381436,55.1265669,25.1380608,55.1264265,25.1379645,55.1263625,25.1379160,55.1263051,25.1378725,55.1261779,25.1377673]],
  ['way/964652263', 140, 153, '', [55.1260495,25.1376452,55.1262133,25.1375014,55.1263272,25.1376086,55.1264476,25.1377115,55.1264734,25.1377307,55.1265121,25.1377596,55.1265673,25.1378007,55.1266803,25.1378730,55.1268210,25.1379427,55.1269607,25.1380036,55.1269911,25.1380147,55.1269078,25.1382197,55.1267231,25.1381436,55.1265669,25.1380608,55.1264265,25.1379645,55.1263625,25.1379160,55.1263051,25.1378725,55.1261779,25.1377673]],
  ['way/964652264', 172, 181, '', [55.1260495,25.1376452,55.1262133,25.1375014,55.1263272,25.1376086,55.1264476,25.1377115,55.1264734,25.1377307,55.1265121,25.1377596,55.1263625,25.1379160,55.1263051,25.1378725,55.1261779,25.1377673]],
  ['way/964652265', 24, 41, '', [55.1265510,25.1380701,55.1266647,25.1378886,55.1267732,25.1379442,55.1269086,25.1380029,55.1269768,25.1380311,55.1270528,25.1380556,55.1271091,25.1380723,55.1271750,25.1380880,55.1272971,25.1381072,55.1274856,25.1381296,55.1274652,25.1383367,55.1273349,25.1383253,55.1272447,25.1383155,55.1271705,25.1383049,55.1271111,25.1382947,55.1270467,25.1382799,55.1269696,25.1382594,55.1269002,25.1382368,55.1267973,25.1381959,55.1266665,25.1381344]],
  ['way/964652266', 60, 73, '', [55.1265510,25.1380701,55.1266647,25.1378886,55.1267732,25.1379442,55.1269086,25.1380029,55.1269768,25.1380311,55.1270528,25.1380556,55.1271091,25.1380723,55.1271750,25.1380880,55.1272971,25.1381072,55.1274856,25.1381296,55.1274652,25.1383367,55.1273349,25.1383253,55.1272447,25.1383155,55.1271705,25.1383049,55.1271111,25.1382947,55.1270467,25.1382799,55.1269696,25.1382594,55.1269002,25.1382368,55.1267973,25.1381959,55.1266665,25.1381344]],
  ['way/964652267', 92, 105, '', [55.1265510,25.1380701,55.1266647,25.1378886,55.1267732,25.1379442,55.1269086,25.1380029,55.1269768,25.1380311,55.1270528,25.1380556,55.1271091,25.1380723,55.1271750,25.1380880,55.1272971,25.1381072,55.1274856,25.1381296,55.1274652,25.1383367,55.1273349,25.1383253,55.1272447,25.1383155,55.1271705,25.1383049,55.1271111,25.1382947,55.1270467,25.1382799,55.1269696,25.1382594,55.1269002,25.1382368,55.1267973,25.1381959,55.1266665,25.1381344]],
  ['way/964652268', 124, 137, '', [55.1265510,25.1380701,55.1266647,25.1378886,55.1267732,25.1379442,55.1269086,25.1380029,55.1269768,25.1380311,55.1270528,25.1380556,55.1271091,25.1380723,55.1270467,25.1382799,55.1269696,25.1382594,55.1269002,25.1382368,55.1267973,25.1381959,55.1266665,25.1381344]],
  ['way/964652269', 44, 57, '', [55.1271731,25.1382897,55.1272116,25.1380772,55.1273064,25.1380926,55.1275287,25.1381183,55.1275096,25.1383275,55.1274547,25.1383240,55.1273393,25.1383132,55.1272309,25.1383001]],
  ['way/964652270', 76, 90, '', [55.1272116,25.1380772,55.1273064,25.1380926,55.1275287,25.1381183,55.1279838,25.1381568,55.1281285,25.1381698,55.1282792,25.1381878,55.1282760,25.1382081,55.1282408,25.1384203,55.1280790,25.1383965,55.1279138,25.1383789,55.1274652,25.1383367,55.1273349,25.1383253,55.1272447,25.1383155,55.1271705,25.1383049,55.1271731,25.1382897]],
  ['way/964652271', 90, 92, 'Sky Bridge', [55.1269027,25.1382078,55.1268841,25.1382495,55.1269585,25.1382757,55.1270383,25.1382995,55.1271341,25.1383194,55.1272418,25.1383341,55.1273557,25.1383479,55.1274768,25.1383592,55.1277666,25.1383828,55.1279126,25.1383947,55.1280438,25.1384092,55.1281568,25.1384236,55.1282481,25.1384393,55.1283618,25.1384616,55.1284818,25.1384856,55.1284938,25.1384501,55.1285532,25.1382651,55.1285679,25.1382240,55.1284389,25.1381923,55.1282813,25.1381690,55.1279871,25.1381373,55.1275294,25.1380993,55.1273111,25.1380750,55.1272154,25.1380591,55.1271237,25.1380364,55.1269930,25.1379952,55.1269736,25.1380392]],
  ['way/964652272', 0, 21, '', [55.1285476,25.1382554,55.1287101,25.1383053,55.1288534,25.1383641,55.1290044,25.1384395,55.1291115,25.1385094,55.1291997,25.1385661,55.1293170,25.1386566,55.1294261,25.1387512,55.1295139,25.1388436,55.1293351,25.1389751,55.1293177,25.1389879,55.1292352,25.1389000,55.1291200,25.1387973,55.1289956,25.1387066,55.1288723,25.1386293,55.1287673,25.1385704,55.1286317,25.1385145,55.1284784,25.1384683,55.1284828,25.1384545]],
  ['way/964652273', 0, 22, '', [55.1261390,25.1374311,55.1261211,25.1374458,55.1260403,25.1375121,55.1259462,25.1375893,55.1260941,25.1377271,55.1261991,25.1378181,55.1262972,25.1378926,55.1264211,25.1379867,55.1265510,25.1380701,55.1266665,25.1381344,55.1267973,25.1381959,55.1269002,25.1382368,55.1269078,25.1382197,55.1269911,25.1380147,55.1269607,25.1380036,55.1268210,25.1379427,55.1266803,25.1378730,55.1265673,25.1378007,55.1265121,25.1377596,55.1264734,25.1377307,55.1264476,25.1377115,55.1263272,25.1376086,55.1262133,25.1375014,55.1261803,25.1374702]],
  ['way/964652274', 0, 13, '', [55.1293851,25.1390736,55.1294011,25.1390635,55.1295951,25.1389408,55.1295237,25.1388364,55.1294419,25.1387420,55.1293325,25.1386436,55.1292111,25.1385553,55.1291230,25.1384958,55.1290041,25.1384208,55.1288764,25.1383554,55.1287754,25.1383105,55.1286669,25.1382707,55.1285532,25.1382375,55.1285476,25.1382554,55.1284828,25.1384545,55.1284784,25.1384683,55.1286317,25.1385145,55.1287673,25.1385704,55.1288723,25.1386293,55.1289956,25.1387066,55.1291200,25.1387973,55.1292352,25.1389000,55.1293177,25.1389879]],
  ['way/964652275', 0, 13, '', [55.1285532,25.1382375,55.1285613,25.1382149,55.1287256,25.1382675,55.1288886,25.1383383,55.1289066,25.1383134,55.1291537,25.1384547,55.1291367,25.1384796,55.1292275,25.1385417,55.1293558,25.1386322,55.1294629,25.1387304,55.1295460,25.1388291,55.1296179,25.1389353,55.1296727,25.1390221,55.1294210,25.1391562,55.1293669,25.1390829,55.1293036,25.1390035,55.1292199,25.1389173,55.1291019,25.1388114,55.1289647,25.1387149,55.1287531,25.1385884,55.1286234,25.1385331,55.1284705,25.1384890,55.1284784,25.1384683,55.1284828,25.1384545]],
  ['way/964652276', 0, 21, '', [55.1282382,25.1383938,55.1282288,25.1384477,55.1280675,25.1384261,55.1278564,25.1384022,55.1278489,25.1384610,55.1278222,25.1386713,55.1275265,25.1386405,55.1275516,25.1384305,55.1275580,25.1383769,55.1274097,25.1383649,55.1272846,25.1383539,55.1271718,25.1383391,55.1271819,25.1382837,55.1272144,25.1381030,55.1272409,25.1379573,55.1274117,25.1379840,55.1275082,25.1379945,55.1275257,25.1379962,55.1276292,25.1380061,55.1279789,25.1380387,55.1279961,25.1380401,55.1281679,25.1380594,55.1282929,25.1380732,55.1282677,25.1382147]],
  ['way/964652277', 20, 21, '', [55.1279961,25.1380401,55.1280142,25.1379081,55.1279963,25.1379064,55.1275412,25.1378637,55.1275243,25.1378621,55.1275082,25.1379945,55.1275257,25.1379962,55.1276292,25.1380061,55.1279789,25.1380387]],
  ['way/964652278', 0, 21, '', [55.1275243,25.1378621,55.1275412,25.1378637,55.1275257,25.1379962,55.1275082,25.1379945]],
  ['way/964652279', 0, 21, '', [55.1280142,25.1379081,55.1279963,25.1379064,55.1279789,25.1380387,55.1279961,25.1380401]],
  ['way/964652280', 0, 21, '', [55.1278489,25.1384610,55.1279397,25.1384712,55.1279073,25.1387349,55.1279041,25.1387593,55.1278724,25.1387559,55.1274519,25.1387094,55.1274208,25.1387063,55.1274237,25.1386818,55.1274544,25.1384206,55.1275516,25.1384305,55.1275265,25.1386405,55.1278222,25.1386713]],
  ['way/964879814', 0, 20, '', [55.1269002,25.1382368,55.1269078,25.1382197,55.1269911,25.1380147,55.1271181,25.1380547,55.1272116,25.1380772,55.1273064,25.1380926,55.1275287,25.1381183,55.1279838,25.1381568,55.1281285,25.1381698,55.1282792,25.1381878,55.1284287,25.1382098,55.1285532,25.1382375,55.1285476,25.1382554,55.1284828,25.1384545,55.1284784,25.1384683,55.1283614,25.1384428,55.1282408,25.1384203,55.1280790,25.1383965,55.1279138,25.1383789,55.1274652,25.1383367,55.1273349,25.1383253,55.1272447,25.1383155,55.1271705,25.1383049,55.1271111,25.1382947,55.1270467,25.1382799]],
  ['way/1243097903', 20, 21, '', [55.1274208,25.1387063,55.1274519,25.1387094,55.1278724,25.1387559,55.1279041,25.1387593,55.1279073,25.1387349,55.1279397,25.1384712,55.1278489,25.1384610,55.1278222,25.1386713,55.1275265,25.1386405,55.1275516,25.1384305,55.1274544,25.1384206,55.1274237,25.1386818]],
  ['way/1243097904', 0, 21, '', [55.1274208,25.1387063,55.1274519,25.1387094,55.1274549,25.1386850,55.1274237,25.1386818]],
  ['way/1243097905', 0, 21, '', [55.1278724,25.1387559,55.1279041,25.1387593,55.1279073,25.1387349,55.1278756,25.1387315]],
]

// --- frame ---------------------------------------------------------------
const KX = Math.cos((ANCHOR.lat * Math.PI) / 180) * 111320, KY = 110574
const B = (BEARING * Math.PI) / 180
function local(lon: number, lat: number): V2 {
  const e = (lon - ANCHOR.lng) * KX, n = (lat - ANCHOR.lat) * KY
  return [e * Math.cos(B) - n * Math.sin(B), e * Math.sin(B) + n * Math.cos(B)]
}

/** Drop near-duplicate and nearly collinear vertices; CCW. */
function tidy(poly: V2[]): V2[] {
  let p = area(poly) < 0 ? [...poly].reverse() : [...poly]
  for (let pass = 0; pass < 4; pass++) {
    const out: V2[] = []
    for (let i = 0; i < p.length; i++) {
      const a = out.length ? out[out.length - 1] : p[p.length - 1], b = p[i], c = p[(i + 1) % p.length]
      if (Math.hypot(...sub2(b, a)) < 1.4) continue
      const u = nrm2(sub2(b, a)), v = nrm2(sub2(c, b))
      if (Math.abs(u[0] * v[1] - u[1] * v[0]) < 0.05 && u[0] * v[0] + u[1] * v[1] > 0) continue
      out.push(b)
    }
    p = out
  }
  // then drop, one at a time, the vertex whose removal moves the outline
  // least, while that is under 0.45 m: the curves keep their shape with
  // fewer, longer facade edges (budget)
  for (;;) {
    let best = -1, bd = 0.45
    for (let i = 0; i < p.length && p.length > 4; i++) {
      const a = p[(i + p.length - 1) % p.length], b = p[i], c = p[(i + 1) % p.length]
      const u = nrm2(sub2(c, a)), w = sub2(b, a), dist = Math.abs(u[0] * w[1] - u[1] * w[0])
      if (dist < bd) { bd = dist; best = i }
    }
    if (best < 0) break
    p.splice(best, 1)
  }
  return p
}

type Piece = { id: string; z0: number; z1: number; name: string; poly: V2[]; s0: number; s1: number }
const ALL = OSM.map(([id, z0, z1, name, ll]) => {
  const pts: V2[] = []
  for (let i = 0; i < ll.length; i += 2) pts.push(local(ll[i], ll[i + 1]))
  return { id, z0, z1, name, poly: tidy(pts), s0: 0, s1: 0 } as Piece
})

// --- the spine: through the six cores, west to east -------------------------
const cen = (p: V2[]): V2 => mul2(p.reduce((a, b) => add2(a, b), [0, 0] as V2), 1 / p.length)
const cores = ALL.filter((p) => p.name.startsWith('Core')).map((p) => cen(p.poly)).sort((a, b) => a[0] - b[0])
const ext = (a: V2, b: V2, d: number): V2 => add2(b, mul2(nrm2(sub2(b, a)), d))
const SPINE: V2[] = [ext(cores[1], cores[0], 45), ...cores, ext(cores[4], cores[5], 55)]
const SEG = SPINE.slice(1).map((b, i) => Math.hypot(...sub2(b, SPINE[i])))
/** Arc length along the spine, and the spine's tangent there. */
function spine(p: V2) {
  let best = { d: Infinity, s: 0, t: [1, 0] as V2 }, acc = 0
  for (let i = 0; i < SEG.length; i++) {
    const a = SPINE[i], t = nrm2(sub2(SPINE[i + 1], a))
    const u = Math.max(0, Math.min(SEG[i], (p[0] - a[0]) * t[0] + (p[1] - a[1]) * t[1]))
    const q = add2(a, mul2(t, u)), d = Math.hypot(...sub2(p, q))
    if (d < best.d) best = { d, s: acc + u, t }
    acc += SEG[i]
  }
  return best
}
function spineAt(s: number): { p: V2; t: V2 } {
  let acc = 0
  for (let i = 0; i < SEG.length; i++) {
    if (s <= acc + SEG[i] || i === SEG.length - 1) {
      const t = nrm2(sub2(SPINE[i + 1], SPINE[i]))
      return { p: add2(SPINE[i], mul2(t, s - acc)), t }
    }
    acc += SEG[i]
  }
  throw new Error('unreachable')
}
for (const p of ALL) {
  const ss = p.poly.map((q) => spine(q).s)
  p.s0 = Math.min(...ss); p.s1 = Math.max(...ss)
}
/** The polygon cut to the stretch of spine between sa and sb. */
function cut(poly: V2[], sa: number, sb: number): V2[] {
  const A = spineAt(sa), Bq = spineAt(sb)
  let r = clip(poly, mul2(A.t, -1), -(A.p[0] * A.t[0] + A.p[1] * A.t[1]))
  r = clip(r, Bq.t, Bq.p[0] * Bq.t[0] + Bq.p[1] * Bq.t[1])
  return r
}

// --- materials ---------------------------------------------------------------
const white = new Part(), win = new Part(), timber = new Part(), dark = new Part(), terrace = new Part(), pool = new Part()

const at = (p: V2, z: number): V3 => [p[0], p[1], z]
function panel(part: Part, a: V2, b: V2, z0: number, z1: number) {
  const d = nrm2(sub2(b, a)), o = mul2([d[1], -d[0]], 0.05)
  const a2 = add2(a, o), b2 = add2(b, o)
  part.quad(at(a2, z0), at(b2, z0), at(b2, z1), at(a2, z1))
}

const BAY = 4.0, PIER = 1.7
/** Tall shadowed balcony cells, one per ~4 m bay, between u0 and u1 along a→b. */
function cells(a: V2, d: V2, u0: number, u1: number, z0: number, z1: number) {
  const L = u1 - u0
  if (L < 2.5) return
  let n = Math.max(1, Math.round((L - PIER) / BAY)), w = (L - PIER * (n + 1)) / n
  if (w < 1.2) { n = 1; w = Math.max(1.2, L - 2 * PIER) }
  const p0 = u0 + (L - n * w - (n - 1) * PIER) / 2
  for (let j = 0; j < n; j++) {
    const u = p0 + j * (w + PIER)
    panel(win, add2(a, mul2(d, u)), add2(a, mul2(d, u + w)), z0, z1)
  }
}

/**
 * The long faces: a white frame round tall balcony cells. The recessed block
 * ends: a timber screen. The outermost ends of the two end stacks: half
 * grid, half timber (p2). `glass`: an s-range drawn as one big glazed panel
 * (the bridge block's lounge, p1).
 */
function facade(poly: V2[], z0: number, z1: number, slabB: number, slabT: number, ends = true, glass?: [number, number]) {
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], L = Math.hypot(...sub2(b, a))
    if (L < 2.8) continue
    const d = nrm2(sub2(b, a)), sp = spine(mul2(add2(a, b), 0.5)), t = sp.t
    const along = Math.abs(d[0] * t[0] + d[1] * t[1]) > 0.62
    const outer = sp.s < S_OUTER[0] || sp.s > S_OUTER[1]
    if (!along && ends) {
      if (outer) {
        cells(a, d, 0, L / 2, z0 + slabB, z1 - slabT)
        panel(timber, add2(a, mul2(d, L / 2 + 0.6)), add2(b, mul2(d, -1.0)), z0 + 1.6, z1 - 1.6)
      } else panel(timber, add2(a, mul2(d, 1.0)), add2(b, mul2(d, -1.0)), z0 + 1.0, z1 - 1.0)
      continue
    }
    if (glass) {
      // the stretch of this edge inside the glazed s-range, s taken as linear along the edge
      const sa = spine(a).s, sb = spine(b).s
      const toU = (s: number) => ((s - sa) / (sb - sa)) * L
      let g0 = Math.max(0, Math.min(L, toU(glass[0]))), g1 = Math.max(0, Math.min(L, toU(glass[1])))
      if (g0 > g1) [g0, g1] = [g1, g0]
      if (g1 - g0 > 2) {
        cells(a, d, 0, g0, z0 + slabB, z1 - slabT)
        panel(dark, add2(a, mul2(d, g0 + 0.8)), add2(a, mul2(d, g1 - 0.8)), z0 + 1.4, z1 - 1.4)
        cells(a, d, g1, L, z0 + slabB, z1 - slabT)
        continue
      }
    }
    cells(a, d, 0, L, z0 + slabB, z1 - slabT)
  }
}

let S_OUTER: [number, number] = [0, 0]
const LOW = ['way/964652275', 'way/964652276']
function build() {
  const blocks = ALL.filter((p) => !p.name.startsWith('Core') && p.z0 >= 24 && p.id !== 'way/964652271')
  const podium = ALL.filter((p) => p.z0 === 0 && !p.name.startsWith('Core') && p.id !== 'way/959856802'
    && !['way/1243097904', 'way/1243097905', 'way/964652278', 'way/964652279'].includes(p.id))
  const supports = [...blocks, ...podium.filter((p) => !LOW.includes(p.id))]
  S_OUTER = [Math.min(...blocks.map((b) => b.s0)) + 5, Math.max(...blocks.map((b) => b.s1)) - 5]

  // --- the stacked blocks ---
  for (const k of blocks) {
    const below = supports.filter((L) => L !== k && L.z1 <= k.z0 - 0.5 && L.z1 >= k.z0 - 4.5)
    // a block that stands on another carries a 1.2 m white transfer slab
    // under it, so the recessed floor between the two reads 1.8 m, not 3
    const zb = below.length ? k.z0 - 1.2 : k.z0
    // crisp vertical corners (the real blocks are sharp-edged boxes; the
    // budget goes to the balcony cells), a 0.5 m bevel round the top
    const P = k.poly
    block(white, P, zb, k.z1, { bev: 0.5, bottom: true, topPart: terrace })
    facade(P, k.z0, k.z1, 2.0, 2.0, true, k.id === 'way/964652270' ? [228, 250] : undefined)
    for (const L of below) {
      const sa = Math.max(k.s0, L.s0) + 1.5, sb = Math.min(k.s1, L.s1) - 1.5
      if (sb - sa < 3) continue
      const band = cut(inset(k.poly, 1.5), sa, sb)
      if (band.length < 3 || Math.abs(area(band)) < 20) continue
      walls(dark, band, L.z1, band, zb, 35)
    }
  }

  // --- podium: low and pale, a glazed band at the foot ---
  for (const k of podium) {
    // way/964652275 and way/964652276 are tagged layer=-1: mostly below
    // grade; drawn as a 5 m plinth (lead review, round 2; p1 shows no wall there)
    const h = LOW.includes(k.id) ? 5 : k.z1
    // set 2 m back under the blocks' faces, so it reads as a shadowed base (p1)
    const P = chamfer(LOW.includes(k.id) ? k.poly : inset(k.poly, 2), 0.6, 30)
    block(white, P, 0, h, { bev: 0.5 })
    if (h >= 12) for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length], L = Math.hypot(...sub2(b, a))
      if (L < 4) continue
      const d = nrm2(sub2(b, a))
      panel(win, add2(a, mul2(d, 0.8)), add2(b, mul2(d, -0.8)), 1.0, 6.0)
    }
  }
  // the south porch: a canopy slab on two walls
  for (const id of ['way/964652278', 'way/964652279']) {
    const k = ALL.find((p) => p.id === id)!
    block(white, k.poly, 0, 20, { bev: 0 })
  }

  // --- the Sky Bridge deck, the pool and its canopy ---
  const deck = ALL.find((p) => p.id === 'way/964652271')!
  const D = chamfer(deck.poly, 0.6, 30)
  block(white, D, deck.z0, deck.z1, { bev: 0.4, bottom: true, topPart: white })
  const pl = cut(inset(deck.poly, 4.5), 172, 242)
  for (let i = 1; i < pl.length - 1; i++) pool.tri(at(pl[0], deck.z1 + 0.06), at(pl[i], deck.z1 + 0.06), at(pl[i + 1], deck.z1 + 0.06))
  {
    // butterfly canopy: two leaves rising from a central spine, s = 252
    const { p, t } = spineAt(252), nrm: V2 = [-t[1], t[0]]
    const z = deck.z1
    const pt = (u: number, v: number, h: number): V3 => { const q = add2(p, add2(mul2(t, u), mul2(nrm, v))); return [q[0], q[1], z + h] }
    for (const sgn of [-1, 1]) {
      const a = pt(0, -5, 5), b = pt(0, 5, 5), c = pt(sgn * 16, 9, 15), d = pt(sgn * 16, -9, 15)
      white.quad(a, b, c, d); white.quad(a, d, c, b)
    }
    // the stem
    const s0: V2 = add2(p, mul2(nrm, -1.6)), s1: V2 = add2(p, mul2(nrm, 1.6))
    const sq: V2[] = [add2(s0, mul2(t, -1.6)), add2(s0, mul2(t, 1.6)), add2(s1, mul2(t, 1.6)), add2(s1, mul2(t, -1.6))]
    block(white, area(sq) < 0 ? sq.reverse() : sq, z, z + 5.1, { bev: 0, top: false })
  }

  const mats: Swatch[] = [
    finish('royal-white', 0xf1ebe1),
    { name: 'window', color: 0x988f86, roughness: 0.35 },
    finish('royal-timber', 0xdabd99),
    windowVariant(2, 0x7f7d7b),
    finish('roof-terrace', 0xbac0a8),
    finish('neon-sky-pool', 0x5fb4c9, 0.3),
  ]
  return [white, win, timber, dark, terrace, pool].map((part, i) => ({ part, material: mats[i] }))
}


export const REPLACES = OSM.map((r) => r[0])

if (import.meta.main) {
  await writeModel(ID, 'Atlantis The Royal', build(), {
    bearing: BEARING, elevation: 0, anchor: [ANCHOR.lat, ANCHOR.lng], height: 193, replaces: REPLACES,
  }, 6500)
}
