/**
 * Lions Gate Bridge (First Narrows Bridge; Monsarrat & Pratley, 1937-38;
 * suspended structure replaced 2000-01) — procedural geometry, CC0-1.0, no
 * textures.
 * bun generators/van-lions-gate-bridge.ts
 *
 * One model for the whole structure inside its OSM man_made=bridge outline
 * (way/497479013, 1.55 km from the Prospect Point cliff in Stanley Park over
 * First Narrows and along the North Viaduct to Marine Drive): the two green
 * steel towers on their concrete piers, the main cables over the 473 m
 * main span and the two side spans to the anchorages, the hangers, the
 * shallow stiffening trusses under the deck edges and the deck's soffit,
 * the two walkways cantilevered outside the cables, the south abutment on
 * the cliff, the north anchorage, and the North Viaduct's plate girders on
 * braced steel bents. The roadway (three lanes) is the map's: nothing here
 * draws a road surface.
 *
 * Frame: x across the bridge (east-south-east +), y along it (north-north-
 * east +, toward West Vancouver), z up, metres; origin on the water of the
 * main span, midway between the OSM pylons way/497479011 and way/497479010
 * (49.31544355, -123.1385884), bearing 31.03 (the line through them, and of
 * the deck way/4755915).
 *
 * Two levels of detail from one description:
 *  - low (<= 6,500 triangles): towers with their crossed bracing and
 *    portals, cables, the trusses as solid fascias, walkways, viaduct
 *    girders and bents, the necklace lights as small beads;
 *  - detail (<= 40,000): the same with every hanger, the stiffening trusses
 *    opened into chords, posts and diagonals, the viaduct bents' X-bracing,
 *    walkway railings, and rounder lights.
 *
 * Sources:
 *  - OSM (ODbL): the outline way/497479013; the pylons way/497479011 (south)
 *    and way/497479010 (north), 25 x 5.5 m, tagged 111 m; the south tower's
 *    pier way/497479012 (about 44 x 19 m, rounded ends); the deck way/4755915
 *    (trunk, three lanes, a reversible middle lane).
 *  - Published (Wikipedia "Lions Gate Bridge"): main span 473 m; 1,517.3 m
 *    with the approach spans and 1,823 m with the North Viaduct; towers
 *    111 m; clearance 61 m; three lanes; walkways cantilevered outside the
 *    cables in the 2001 rebuild; the "necklace" of 170 lights along the
 *    cables (1986, LED since 2009); side spans 187 m (Structurae).
 *  - The OSM pylons stand 453 m apart; the towers are drawn 473 m apart, at
 *    y = +-236.5, about 10 m from each pylon way, keeping the published span.
 *  - Photos (Wikimedia Commons, EVIDENCE): "Lions Gate Bridge south side"
 *    (Emma0mb, CC BY 4.0; the tower along the deck, its stacked X-bracing and
 *    portal); "Lions Gate Bridge, Vancouver, Canada" (ThomasLendt, CC BY-SA
 *    4.0; the tower's crown); "Lions Gate Bridge (air)" (CC BY-SA 3.0; the
 *    north tower's pier, the deck from above); "View of Lions Gate Bridge"
 *    and "View to Lions Gate Bridge" (Poidabro, CC BY-SA 4.0; the elevation
 *    from Stanley Park: deck profile, cable sag, the side spans);
 *    "Lion's Gate Bridge" (David J Laporte, CC BY 2.0); "Lions Gate Bridge
 *    North Approach" (CC BY 2.0; the viaduct's bents and girders); "Lions
 *    Gate Bridge Night" (Alexey Golubev, CC BY-SA 4.0; the necklace);
 *    "Lions Gate Bridge - IanMoVill" (CC BY 4.0); "Lions-Gate-Bridge-North-
 *    Shore" (Penapox, CC BY-SA 4.0; the viaduct from above).
 *  - Ground: Mapterhorn z15 every 20 m in this frame, less its water
 *    reading, in GROUND: the Prospect Point cliff rises from the south shore
 *    at y -280 to about 51 m in the road's cut at the south end; the north
 *    flats lie 2-8 m over the water.
 *  - Roadway heights built to (metres over the water; estimated, OSM has no
 *    ele): 52 at the south end (the road's cut on the cliff), 60.5 at the
 *    south tower, 64.5 at mid-span (the published 61 m clearance under a
 *    3.5 m deck), 59.5 at the north tower, falling along the north side
 *    span and the viaduct to 18.5 at the outline's north end, where the
 *    ground's embankment stands.
 *  - The north side span (photo "Lions Gate Bridge North Approach"): the
 *    cables fall from the north tower through the deck about 90 m out and
 *    on down to anchorages on the ground about 250 m from the tower (y 486.5,
 *    estimated from the photo: the cable crosses the deck about 135 m out); the deck is hung
 *    from them until they pass it, and carried on from there by the
 *    viaduct's bents, every other one a braced four-legged tower.
 *  - Estimated: the cable sag (saddles on the legs' tops, the cable's centre
 *    at 111.4 m; low point 67.5 m); the
 *    towers' legs (3.6 x 5 m, 21 m apart), bracing levels and portal; the
 *    stiffening truss 3.2 m deep under the deck edges, 23 m apart; the
 *    walkways 2.6 m wide; hanger spacing 12 m; viaduct bents every 25 m.
 *  - Colour: the steel a mid green (#5a8a72, from the photos' #3f6b57 pulled
 *    to the palette's lightness); piers and anchorages concrete.
 *
 * Night: the necklace, 85 lights along each main cable (`lamp`); the
 * towers floodlit (_FLOODLIGHT).
 *
 * Joints: the cables rest on the legs' tops and run into the anchorage
 * blocks' faces; the hangers run from the cable's underside to the floor's
 * soffit; the deck rests on the towers' lower struts (raised to the
 * soffit) and on the south abutment (raised to it); the necklace's lights
 * sit on the cable; the walkways' inner edges reach over the trusses (main
 * span, 0.15 m inside their faces so the faces don't stack) and onto the
 * girders (viaduct); the detail railings stand on posts every 12 m; the
 * viaduct's footings top out a metre over the highest ground under them.
 *
 * Doubts: the roadway heights are estimates (no ele on the OSM deck): they
 * should be tagged in OSM from a survey so the map's deck meets the
 * trusses; the towers' spacing departs from the OSM pylons by 10 m each;
 * the North Viaduct's bents are drawn evenly spaced; the south side span's
 * clearance over the cliff is estimated.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { finish } from './palette'
import { footedLoft, groundAt, chamferedRect, bead, band, truss, ribbon, tube, rod, stations, type GroundGrid } from './bridge-kit'
import { member } from './brisbane-story-bridge'

export const ID = 'van-lions-gate-bridge'
const ANCHOR: [number, number] = [49.31544355, -123.1385884]
const BEARING = 31.03

const GROUND: GroundGrid = { y0: -1100, x0: -100, step: 20, z: [
  [63.9, 62.4, 60.6, 57.9, 54.9, 52.2, 49.9, 47.2, 43.6, 40.6, 36.4],
  [64.0, 62.9, 61.1, 58.6, 55.6, 52.6, 49.9, 47.1, 44.1, 40.2, 37.2],
  [64.8, 63.4, 61.6, 59.1, 55.9, 53.0, 50.2, 46.9, 43.8, 39.2, 37.6],
  [65.1, 63.9, 61.6, 58.9, 56.4, 53.2, 50.2, 47.1, 43.6, 39.9, 36.8],
  [65.5, 64.1, 62.1, 59.4, 56.4, 53.5, 50.1, 47.1, 43.6, 40.9, 36.9],
  [65.9, 64.0, 61.9, 59.4, 56.6, 53.6, 50.5, 47.1, 42.8, 40.6, 37.1],
  [65.5, 63.6, 61.8, 59.4, 56.6, 53.5, 50.5, 46.9, 43.6, 40.6, 37.6],
  [65.5, 63.1, 61.3, 58.9, 56.1, 53.6, 50.4, 47.1, 44.9, 40.8, 37.9],
  [65.0, 62.6, 60.6, 58.1, 55.8, 53.1, 50.1, 46.8, 45.1, 41.4, 38.9],
  [64.3, 61.9, 60.3, 57.6, 55.6, 52.9, 50.0, 47.5, 44.1, 41.8, 39.0],
  [63.9, 61.6, 59.6, 57.4, 55.1, 52.1, 50.1, 48.4, 45.5, 43.1, 40.9],
  [63.6, 61.3, 59.6, 57.4, 55.1, 52.4, 50.2, 49.1, 45.6, 44.0, 42.1],
  [63.1, 61.1, 59.4, 57.4, 55.1, 52.9, 50.9, 49.6, 46.8, 45.6, 44.1],
  [62.8, 61.1, 59.1, 57.3, 55.1, 52.8, 51.4, 49.6, 48.5, 47.5, 45.4],
  [62.1, 60.6, 58.9, 56.8, 55.1, 53.0, 52.0, 50.6, 49.6, 47.6, 46.6],
  [61.9, 60.6, 58.6, 56.6, 55.0, 53.6, 52.6, 51.4, 50.5, 49.2, 48.2],
  [61.8, 60.4, 58.6, 56.8, 55.5, 54.1, 53.2, 51.9, 51.0, 50.6, 49.4],
  [61.6, 60.1, 58.9, 56.9, 55.9, 54.6, 54.1, 52.4, 52.1, 51.8, 51.4],
  [61.6, 60.4, 58.8, 57.1, 56.1, 55.2, 54.6, 53.4, 53.4, 53.2, 53.1],
  [61.8, 60.4, 59.3, 57.6, 56.6, 55.5, 55.4, 54.8, 54.1, 53.6, 54.1],
  [61.9, 60.3, 59.4, 58.1, 57.1, 55.6, 55.6, 55.5, 55.1, 54.9, 55.2],
  [62.1, 60.6, 60.1, 58.6, 57.6, 55.8, 56.4, 56.4, 56.1, 56.4, 55.6],
  [62.3, 61.1, 60.4, 59.3, 58.4, 55.9, 57.4, 57.4, 57.4, 57.3, 56.1],
  [62.3, 61.4, 60.8, 59.9, 58.9, 55.9, 58.4, 58.1, 58.3, 57.6, 55.6],
  [62.6, 61.9, 61.1, 60.3, 59.6, 55.8, 59.3, 59.4, 59.1, 57.6, 54.5],
  [62.9, 62.3, 61.6, 61.6, 60.9, 55.5, 60.6, 60.4, 59.1, 56.8, 53.6],
  [63.9, 63.4, 62.8, 62.1, 61.8, 55.0, 60.6, 60.4, 58.1, 55.6, 52.1],
  [64.8, 63.9, 63.4, 62.4, 61.9, 54.4, 60.4, 59.6, 56.4, 53.0, 48.4],
  [65.0, 64.3, 63.6, 62.9, 61.4, 53.4, 59.3, 57.8, 54.0, 49.5, 43.2],
  [65.8, 65.3, 64.1, 63.4, 60.6, 52.6, 58.1, 54.9, 50.2, 45.0, 39.6],
  [66.3, 66.0, 64.6, 63.4, 59.6, 51.9, 55.0, 52.1, 46.1, 41.0, 35.6],
  [66.6, 65.5, 65.1, 62.6, 57.4, 51.5, 51.5, 48.0, 42.9, 36.6, 31.9],
  [66.5, 66.4, 64.5, 61.4, 54.0, 51.2, 51.1, 44.6, 38.4, 32.9, 28.8],
  [67.1, 66.8, 63.1, 58.6, 51.6, 51.1, 47.1, 40.1, 34.2, 29.6, 26.4],
  [67.3, 63.9, 59.9, 55.0, 50.8, 46.1, 42.0, 35.4, 30.4, 27.1, 23.5],
  [66.8, 62.3, 55.9, 52.5, 46.9, 41.8, 36.2, 31.2, 27.6, 24.1, 21.2],
  [65.2, 58.9, 52.5, 47.6, 42.5, 37.6, 31.5, 28.1, 24.9, 21.5, 19.4],
  [60.4, 53.2, 48.1, 43.0, 37.4, 32.5, 27.1, 24.6, 22.5, 20.0, 17.4],
  [53.8, 46.6, 42.8, 38.1, 33.1, 27.6, 24.6, 22.8, 20.0, 17.1, 14.7],
  [48.2, 34.8, 26.2, 26.1, 28.0, 25.4, 23.5, 20.1, 17.1, 14.5, 12.0],
  [40.5, 24.5, 13.0, 9.7, 9.5, 11.2, 18.4, 17.4, 14.2, 11.5, 8.5],
  [28.2, 16.5, 5.5, 1.5, 0.2, 1.0, 2.2, 6.7, 5.3, 3.7, 0.0],
  [12.2, 9.8, 0.2, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [2.4, 0.3, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.3, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.2, 0.2, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.2, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.2, 0.2, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.2, 0.2, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.2, 0.0, 0.2, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.2, 0.0, 0.2, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.2, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.2, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.0, 0.2, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.0, 0.2, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.0, 0.0, 0.5, 0.2, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.0, 3.0, 2.7, 2.9, 0.9, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.2, 2.8, 2.8, 3.0, 1.8, 0.4, 0.0, 0.0],
  [0.0, 0.0, 0.0, 1.4, 3.3, 2.7, 2.9, 2.3, 1.8, 1.0, 0.4],
  [0.0, 0.2, 1.3, 2.8, 2.9, 2.4, 2.8, 3.0, 2.3, 1.9, 1.5],
  [0.0, 0.9, 2.8, 2.7, 2.5, 2.3, 2.3, 3.5, 3.3, 2.3, 2.2],
  [0.3, 2.3, 2.4, 3.0, 2.2, 2.2, 2.0, 3.3, 4.0, 2.8, 1.9],
  [1.5, 2.3, 2.5, 3.3, 2.2, 2.3, 2.0, 3.2, 3.5, 2.9, 2.2],
  [2.5, 1.9, 2.7, 3.4, 2.3, 2.5, 2.2, 2.8, 2.9, 2.4, 2.0],
  [2.2, 2.2, 2.5, 3.4, 2.4, 2.8, 2.2, 2.8, 2.3, 2.5, 2.2],
  [4.2, 4.0, 3.9, 3.8, 2.3, 2.4, 2.3, 2.4, 1.9, 1.3, 2.0],
  [4.3, 4.3, 4.2, 4.2, 2.3, 2.3, 2.3, 2.8, 1.4, 1.2, 0.4],
  [4.2, 4.3, 4.0, 2.2, 2.5, 2.4, 2.3, 2.8, 1.9, 1.7, 0.4],
  [3.8, 4.2, 3.5, 2.2, 2.7, 2.4, 2.3, 2.8, 2.5, 2.8, 0.5],
  [4.2, 4.0, 1.8, 2.0, 3.8, 2.7, 2.4, 3.2, 2.9, 2.8, 0.7],
  [4.2, 3.0, 2.8, 4.2, 3.0, 2.8, 2.8, 4.2, 3.2, 2.7, 0.8],
  [3.8, 4.0, 3.9, 3.9, 2.9, 3.2, 2.8, 4.8, 3.8, 3.7, 3.5],
  [3.7, 4.5, 4.3, 3.9, 3.2, 3.2, 3.0, 5.7, 3.8, 2.9, 3.8],
  [3.7, 3.9, 3.8, 3.9, 3.8, 3.4, 3.7, 4.0, 4.3, 4.3, 4.3],
  [5.2, 5.2, 5.0, 4.9, 4.9, 4.8, 4.8, 4.8, 4.8, 4.9, 4.8],
  [4.8, 4.5, 4.8, 4.7, 4.7, 4.7, 4.4, 4.4, 4.4, 4.3, 4.3],
  [3.2, 3.0, 2.9, 2.8, 3.2, 3.3, 4.4, 4.2, 4.0, 3.9, 3.0],
  [2.8, 2.8, 2.8, 2.8, 2.8, 4.0, 4.2, 4.2, 4.2, 4.7, 3.7],
  [3.2, 3.2, 3.4, 3.0, 2.8, 3.8, 4.2, 4.3, 4.4, 4.4, 4.0],
  [3.5, 3.3, 3.5, 3.2, 3.2, 3.8, 4.2, 5.8, 4.2, 4.2, 4.2],
  [3.7, 3.4, 3.5, 3.3, 3.2, 3.9, 4.2, 4.3, 4.3, 4.3, 4.3],
  [3.8, 3.7, 3.5, 3.3, 3.3, 3.9, 5.7, 4.7, 4.3, 4.2, 4.2],
  [4.3, 4.7, 4.2, 3.8, 3.5, 4.2, 7.8, 4.4, 4.3, 4.2, 4.2],
  [4.5, 4.8, 3.9, 7.0, 3.9, 4.4, 6.5, 4.3, 4.4, 4.2, 4.2],
  [4.2, 4.3, 4.2, 4.2, 4.2, 4.3, 5.0, 5.4, 5.3, 4.7, 4.4],
  [4.0, 4.2, 4.2, 4.2, 4.3, 4.8, 5.5, 5.5, 5.2, 5.0, 5.0],
  [4.5, 4.4, 4.5, 4.4, 4.5, 5.8, 5.4, 5.4, 5.2, 4.8, 5.2],
  [4.7, 4.8, 4.8, 4.7, 5.0, 5.9, 5.8, 5.9, 5.2, 4.8, 5.2],
  [5.0, 4.8, 4.9, 5.0, 5.0, 5.8, 5.8, 6.5, 5.3, 4.9, 4.9],
  [5.0, 5.0, 5.0, 5.4, 5.8, 6.2, 6.0, 6.7, 5.3, 5.0, 5.8],
  [5.2, 5.2, 5.2, 5.2, 5.7, 6.2, 6.4, 6.5, 5.3, 5.2, 5.8],
  [5.3, 5.3, 5.2, 5.2, 5.8, 7.2, 7.0, 6.8, 5.4, 5.2, 5.5],
  [5.7, 5.5, 5.2, 5.4, 6.2, 7.3, 7.3, 7.3, 5.5, 5.3, 5.2],
  [5.9, 5.8, 5.7, 5.8, 6.4, 7.5, 7.5, 6.9, 5.8, 5.3, 5.7],
  [6.2, 6.2, 6.2, 6.3, 6.8, 7.5, 7.5, 6.9, 5.8, 5.5, 5.7],
  [6.5, 6.2, 6.3, 6.5, 7.0, 7.5, 7.7, 7.2, 6.0, 5.7, 5.9],
  [6.5, 6.3, 6.5, 7.2, 7.3, 7.4, 7.3, 6.7, 6.3, 5.7, 5.9],
  [6.7, 6.5, 6.8, 7.2, 7.4, 7.4, 6.8, 6.3, 6.2, 5.8, 6.0],
  [8.0, 7.8, 7.7, 7.7, 7.5, 8.3, 7.2, 6.7, 6.3, 5.9, 6.2],
  [6.7, 6.8, 6.9, 7.4, 8.8, 18.5, 13.2, 6.8, 6.3, 6.0, 6.4],
  [6.8, 7.0, 7.2, 7.7, 9.2, 18.1, 12.7, 7.0, 6.5, 6.2, 6.8],
] }
const ground = (x: number, y: number) => groundAt(GROUND, x, y)

// ---- the deck's profile and the cables -------------------------------------------------
const YT = 236.5 // towers at y = -YT and +YT
const YS = -468.5, YA_S = -YT - 187, YA_N = YT + 250, YN = 1079
const mainRoad = (y: number) => 64.5 - (y < 0 ? 4.0 : 5.0) * (y / YT) ** 2
/** The roadway over the water, along the whole bridge. */
function road(y: number): number {
  if (y < -YT) return 60.5 + (52 - 60.5) * ((-YT - y) / (-YT - YS))
  if (y <= YT) return mainRoad(y)
  return 59.5 + (18.5 - 59.5) * ((y - YT) / (YN - YT)) ** 1.15
}
/** The cable's centre over the saddles: it rests on the legs' tops (111 m). */
const SADDLE = 111.4, LOW = 67.5
/** Where the north side span's cable passes down through the deck (the hangers end there; the viaduct's bents carry the deck on). */
const YX = (() => { let y = YT + 1; while (cable(y) - road(y) > 1.0) y += 0.5; return y })()
/** The main cable's height: a parabola over the main span, flatter ones over the side spans to the anchorages. */
function cable(y: number): number {
  if (Math.abs(y) <= YT) return LOW + (SADDLE - LOW) * (y / YT) ** 2
  const s = y < 0 ? -1 : 1, ya = s < 0 ? YA_S : YA_N, za = s < 0 ? 53.5 : 7.0
  const t = (Math.abs(y) - YT) / (Math.abs(ya) - YT)
  // a chord from the saddle to the anchorage, sagging 4 % of the side span at its middle
  return SADDLE + (za - SADDLE) * t - (s < 0 ? 0.04 * 187 : 0) * 4 * t * (1 - t)
}
const XC = 10.2 // the cables' planes
const XT = 11.6 // the stiffening trusses
const DECK = 3.2 // truss depth under the roadway

const lit = (p: V3, n: V3) => (p[2] > 6 && Math.abs(Math.abs(p[1]) - YT) < 8 ? (n[2] > 0.7 ? 0.3 : 0.9) : 0)
const GREEN: MaterialSpec = { ...finish('lg-green', 0x5a8a72), floodlight: lit }
const CONCRETE: MaterialSpec = finish('lg-concrete', 0xb9b3a8)
const WALK: MaterialSpec = finish('lg-walkway', 0xa3a7a8)
const LAMP: MaterialSpec = finish('lamp-lg-necklace', 0x4c6e5d)

type K = { steel: Part; conc: Part; walk: Part; lamp: Part; D: boolean }

/** A tower: two legs from the pier top to the saddles, the crossed bracing above the deck, struts and the crowned portal. */
function tower(k: K, y0: number) {
  const zb = y0 < 0 ? 4.0 : Math.max(4.0, ground(0, y0) + 2.0)
  // the pier: a round-ended concrete block, its foot on the ground or the water
  const pier = chamferedRect(-21, 21, y0 - 9, y0 + 9, 6)
  footedLoft(k.conc, ground, [{ plan: pier, z: 'ground' }, { plan: pier, z: zb }], 6)
  const legX = 10.5, top = 111
  const W = (z: number) => 3.6 - 1.0 * ((z - zb) / (top - zb)), T = (z: number) => 5.0 - 1.2 * ((z - zb) / (top - zb))
  for (const s of [-1, 1]) {
    const ring = (z: number) => chamferedRect(s * legX - W(z) / 2, s * legX + W(z) / 2, y0 - T(z) / 2, y0 + T(z) / 2, 0.4)
    footedLoft(k.steel, ground, [{ plan: ring(zb), z: zb }, { plan: ring(top - 3), z: top - 3 }, { plan: chamferedRect(s * legX - 1.6, s * legX + 1.6, y0 - 2.4, y0 + 2.4, 0.6), z: top }], 8)
  }
  const deckZ = road(y0)
  // struts: under the deck, at the deck, between the crosses, the portal
  const strut = (z0: number, z1: number) => member(k.steel, [-legX + 1.4, y0, (z0 + z1) / 2], [legX - 1.4, y0, (z0 + z1) / 2], 3.0, z1 - z0, [0, 1, 0])
  // the deck strut carries the floor: its top meets the soffit (the deck rests on it)
  strut(deckZ - DECK - 2.6, deckZ - DECK + 0.9)
  strut(80.5, 82.5)
  strut(101, 106.5)
  // the stacked St Andrew's crosses above the deck, and one below it
  const cross = (z0: number, z1: number, w: number) => {
    member(k.steel, [-legX + 1.2, y0, z0], [legX - 1.2, y0, z1], w, 1.4, [0, 1, 0])
    member(k.steel, [legX - 1.2, y0, z0], [-legX + 1.2, y0, z1], w, 1.4, [0, 1, 0])
  }
  cross(deckZ + 5, 80.5, k.D ? 1.2 : 1.5)
  cross(82.5, 101, k.D ? 1.2 : 1.5)
  if (zb + 6 < deckZ - DECK - 4) cross(zb + 4, deckZ - DECK - 3, k.D ? 1.2 : 1.5)
  // the crown over the portal: a ring standing on the top strut (the photos' circle)
  {
    const n = k.D ? 16 : 10, R = 3.2, cz = 106.5 + R + 0.2
    const pts: V3[] = Array.from({ length: n + 1 }, (_, i) => [R * Math.cos((i / n) * 2 * Math.PI), y0, cz + R * Math.sin((i / n) * 2 * Math.PI)] as V3)
    for (let i = 0; i < n; i++) member(k.steel, pts[i], pts[i + 1], 0.8, 0.8, [0, 1, 0])
    if (k.D) for (const s of [-1, 1]) rod(k.steel, [s * legX, y0, top], [s * legX, y0, top + 3.5], 0.25, 4)
  }
}

function build(D: boolean): Array<{ part: Part; material: MaterialSpec }> {
  const k: K = { steel: new Part(), conc: new Part(), walk: new Part(), lamp: new Part(), D }

  tower(k, -YT)
  tower(k, YT)

  // ---- main cables, over the saddles to the anchorages ----
  // A ring at each saddle, so the cable sits on the leg's top, and one on
  // each anchorage block's face, so it runs into it; the low model's thicker
  // cable is lifted by the difference in radius to sit on the same tops.
  const CR = D ? 0.45 : 0.6, cz = (y: number) => cable(y) + CR - 0.45
  const ys = [...new Set([...stations(YA_S, -YT, D ? 6 : 15), ...stations(-YT, YT, D ? 6 : 15), ...stations(YT, YA_N, D ? 6 : 15), YA_S + 1, YA_N - 2])].sort((a, b) => a - b)
  for (const s of [-1, 1]) tube(k.steel, ys.map((y) => [s * XC, y, cz(y)] as V3), CR, D ? 8 : 4)

  // ---- hangers (detail), every 12 m over the suspended spans: from the
  // cable's underside down to the floor's soffit, between the trusses ----
  if (D) for (const s of [-1, 1]) for (let y = YA_S + 12; y < YX; y += 12) {
    if (Math.abs(Math.abs(y) - YT) < 6) continue
    const zc = cz(y) - CR + 0.05, zd = road(y) - DECK + 0.9
    if (zc - road(y) > 1.5) rod(k.steel, [s * XC, y, zd], [s * XC, y, zc], 0.16, 3)
  }

  // ---- the necklace: 85 lights along each cable ----
  for (const s of [-1, 1]) {
    const pts: V3[] = []
    // sitting on the cable: the low model's tetrahedra low enough that their feet are in it
    const L = (y: number) => [s * XC, y, cz(y) + (D ? 1.05 : 0.45)] as V3
    const tot = 170 / 2
    for (let i = 0; i < tot; i++) pts.push(L(YA_S + ((YX - YA_S) * (i + 0.5)) / tot))
    for (const p of pts) bead(k.lamp, p, D ? 0.7 : 0.9, !D)
  }

  // ---- the suspended deck: stiffening trusses under the deck edges, soffit, walkways ----
  const yd0 = YA_S, yd1 = YX + 8
  const top = (y: number) => road(y) - 0.4, bot = (y: number) => road(y) - DECK
  const dys = [...new Set([...stations(yd0, yd1, D ? 6 : 20), -YT, YT])].sort((a, b) => a - b)
  for (const s of [-1, 1]) {
    if (D) truss(k.steel, k.steel, s * XT, stations(yd0, yd1, 6), top, bot, { chordW: 0.7, topD: 0.6, botD: 0.7, member: 0.35, curve: dys })
    else band(k.steel, s * XT - 0.35, s * XT + 0.35, dys, top, bot, { out: true, in: true, bottom: true })
  }
  // the soffit: floor beams' underside between the trusses
  band(k.steel, -XT, XT, dys, (y) => bot(y) + 1.2, (y) => bot(y) + 0.9, { bottom: true, top: false })
  // walkways outside the cables, with their outer fascia; the inner edge
  // over the truss (0.15 m inside its face, so the two don't stack), and in
  // detail the railing's two rails on posts every 12 m
  for (const s of [-1, 1]) {
    const xw = s * 12.65
    ribbon(k.walk, dys.map((y) => [xw, y, road(y) + 0.05] as V3), 2.5, 0.6)
    if (D) {
      const rys = stations(yd0, yd1, 12)
      for (const z of [1.1, 0.55]) tube(k.steel, rys.map((y) => [s * 13.85, y, road(y) + z] as V3), 0.05, 3)
      for (const y of rys) rod(k.steel, [s * 13.85, y, road(y) + 0.05], [s * 13.85, y, road(y) + 1.1], 0.05, 3)
    }
  }

  // ---- the south abutment on the cliff and the south anchorage ----
  {
    const plan = chamferedRect(-7, 7, -436, YA_S, 0) // south of -436 the road lies on the cliff in its cut
    footedLoft(k.conc, ground, [{ plan, z: 'ground' }, { plan, z: road(YA_S) - DECK + 0.9 }], 4) // the floor's soffit rests on it
    // the cable anchorage blocks either side
    for (const s of [-1, 1]) {
      const a = chamferedRect(s * XC - 2.5, s * XC + 2.5, YA_S - 14, YA_S + 1, 0.5)
      const gmax = Math.max(...a.map(([x, y]) => ground(x, y)))
      footedLoft(k.conc, ground, [{ plan: a, z: 'ground' }, { plan: a, z: Math.max(cable(YA_S) + 1.5, gmax + 2.5) }], 4)
    }
  }
  // ---- the north anchorage: the cables come down under the viaduct to blocks on the ground ----
  for (const sx of [-1, 1]) {
    const a = chamferedRect(sx * XC - 3, sx * XC + 3, YA_N - 2, YA_N + 16, 0.8)
    const g = Math.max(ground(sx * XC, YA_N), ground(sx * XC, YA_N + 16))
    footedLoft(k.conc, ground, [{ plan: a, z: 'ground' }, { plan: a, z: g + 8.5 }], 5)
  }

  // ---- the North Viaduct: plate girders on braced steel bents every 25 m ----
  {
    const v0 = YX + 8, v1 = YN - 6
    const vys = stations(v0, v1, D ? 10 : 25)
    const XG = 6.0
    for (const s of [-1, 1]) {
      band(k.steel, s * XG - 0.3, s * XG + 0.3, vys, (y) => road(y) - 0.4, (y) => road(y) - 2.6, { out: true, in: D, bottom: true, ends: true })
      // the walk cantilevered off the girder: its inner edge on the girder's top, out to 9.6 m
      ribbon(k.walk, vys.map((y) => [s * 7.875, y, road(y) + 0.05] as V3), 3.45, 0.5)
    }
    band(k.steel, -XG, XG, vys, (y) => road(y) - 2.0, (y) => road(y) - 2.3, { bottom: true, top: false })
    let bi = 0
    for (let y = v0 + 12; y < v1 - 2; y += 25, bi++) {
      const zt = road(y) - 2.6
      // every other bent is a braced tower of four legs, 6 m deep along the bridge (Thank You's and Laporte's photos)
      const towerBent = bi % 2 === 0 && zt - ground(0, y) > 12
      for (const s of [-1, 1]) {
        const g = ground(s * 5.0, y)
        if (zt - g < 2.5) continue
        if (towerBent) {
          for (const dy of [-3, 3]) member(k.steel, [s * 5.0, y + dy, ground(s * 5.0, y + dy) - 0.4], [s * 5.0, y + dy, zt], 0.9, 0.9, [1, 0, 0])
          // X-bracing in the tower's side faces, by storeys of about 10 m
          const nS = Math.max(1, Math.round((zt - g) / (D ? 10 : 20)))
          for (let i = 0; i < nS; i++) {
            const za = g + ((zt - g) * i) / nS, zb = g + ((zt - g) * (i + 1)) / nS
            member(k.steel, [s * 5.0, y - 3, za], [s * 5.0, y + 3, zb], 0.4, 0.4, [1, 0, 0])
            if (D) member(k.steel, [s * 5.0, y + 3, za], [s * 5.0, y - 3, zb], 0.4, 0.4, [1, 0, 0])
          }
          continue
        }
        member(k.steel, [s * 5.0, y, g - 0.4], [s * 5.0, y, zt], 1.0, 1.0, [1, 0, 0])
        const fp = chamferedRect(s * 5 - 1.2, s * 5 + 1.2, y - 1.2, y + 1.2, 0)
        // the footing's top a metre over the highest ground under it (the bank rises steeply at the north end)
        footedLoft(k.conc, ground, [{ plan: fp, z: 'ground' }, { plan: fp, z: Math.max(g, ...fp.map(([x, yy]) => ground(x, yy))) + 1.0 }], 3)
      }
      member(k.steel, [-6.5, y, zt - 0.6], [6.5, y, zt - 0.6], 1.2, 1.2, [0, 1, 0])
      const gm = Math.max(ground(-5, y), ground(5, y))
      if (zt - gm > 7 && D) {
        member(k.steel, [-5, y, gm + 1.5], [5, y, zt - 1.4], 0.4, 0.4, [0, 1, 0])
        member(k.steel, [5, y, gm + 1.5], [-5, y, zt - 1.4], 0.4, 0.4, [0, 1, 0])
      } else if (zt - gm > 7) member(k.steel, [-5, y, gm + 1.5], [5, y, zt - 1.4], 0.5, 0.5, [0, 1, 0])
    }
  }

  return [
    { part: k.steel, material: GREEN },
    { part: k.conc, material: CONCRETE },
    { part: k.walk, material: WALK },
    { part: k.lamp, material: LAMP },
  ]
}

async function write(file: string, parts: { part: Part; material: MaterialSpec }[], maxTri: number, maxBytes: number) {
  const used = parts.filter((x) => x.part.triangles > 0)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb('Lions Gate Bridge', used, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(false), 6500, 250_000)
  await write(`${ID}.detail.glb`, build(true), 40_000, 1536 * 1024)
}
