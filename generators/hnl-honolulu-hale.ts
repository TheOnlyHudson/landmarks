/**
 * Honolulu Hale (City Hall), 530 South King Street, Honolulu (1928-29;
 * Louis E. Davis with C. W. Dickey, Hart Wood, Robert Miller; wings 1951;
 * NRHP 78001021) — original procedural geometry, CC0-1.0, no textures.
 * bun generators/hnl-honolulu-hale.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * anchor. Built turned to the building's own axes: catalog bearing 51.45
 * (the OSM outline's walls run at 51.5 / 231.5 and 141.3 / 321.3 degrees).
 * Model -y is the King Street front (south-west), -x the Punchbowl Street
 * side (north-west), +y the rear (Kalanimoku side), +x the Kawaiahaʻo side.
 * Anchor = centroid of the OSM outline way/61956010: -157.8569957,
 * 21.3052831.
 *
 * Identity, in order: the red clay tile hip roofs over every range, with
 * deep eaves; the tall square tower on the Punchbowl side with its
 * chamfered top stage, balconettes, oriel and low tiled octagonal roof;
 * the King Street front: a two-storey range with the three arched entrance
 * portals in a projecting loggia block, the taller hip-roofed west end
 * pavilion and the set-back third-storey gallery of piers over it; the
 * cream stucco walls with punched multi-pane windows and pierced grille
 * panels; the raised tile roof over the central Bargello-style court hall,
 * the flat roofs round it, and the 1951 wings round an open rear court.
 *
 * Evidence
 * - OSM way/61956010 (Honolulu Hale, building=yes, height 23, 4 levels):
 *   one outline over the 1928 building and its 1951 wings, 66 x 66 m with
 *   the south-east wing reaching east along King Street.
 * - Lidar: USGS_LPC_HI_Oahu_2012_LAS_2015 (flown 2012), 1 m grid, read in
 *   the model frame. The newer NOAA HI_NOAAMauiOahu_2_B20 (2020) cloud has
 *   no returns over the south half of the site and was not used. Heights
 *   are lidar minus 1.2 m (the lidar's ground minimum lies about 1.2 m under
 *   the street round the building). Measured: the King Street range's eaves
 *   13.2 and ridge 15.3 (lidar), so 12.0 / 14.1 here; the west end pavilion's
 *   peak 20.3; the west range 15-19; the gallery piers 18.7 alternating with
 *   12.5 openings (a pier rhythm of about 4 m); the flat roofs round the
 *   court 18.4; a raised hip roof over the court hall rising from about 20
 *   just behind the gallery piers to 22.3; the east range 13-15.5; the
 *   south-east wing 15.3-18; the north range ridge 17.9; the 1951 rear
 *   wings 12-14.9 round an open court (ground) 16 x 12 m; a one-storey
 *   entrance block on Punchbowl Street at 5.4; the tower 33-35.5 at
 *   x -28..-17, y -7..5.
 * - USGS NAIP: the U of red tile roofs round the open rear court, the red
 *   south-east wing, the pale flat roofs in the middle. NAIP also shows the
 *   raised centre roof pale, with lines across it; every street photo
 *   (2008-2022) shows red tile over the gallery, so it is drawn as tile.
 * - Terrain (Mapterhorn z15): 2 m of fall across the box, lowest in a dip
 *   inside the footprint; elevation 0.
 * - Published: NRHP; Wikipedia "Honolulu Hale" (1928, courtyard modelled on
 *   the Bargello, two three-storey wings added 1951).
 * - Colours from the daylight photos: stucco cream #efe7d6, roof tile a
 *   salmon red drawn #bf6a56 (pulled light), flat roofs pale #d6d6d0, doors
 *   dark bronze, the oriel hood copper.
 *
 * Photos (all evidence):
 *  - Honolulu-Hale-widefront.JPG, -tower.JPG, -frontcornerview.JPG,
 *    HonoluluHale-1951wing-Punchbowl-side.JPG, Joel Bradshaw, public domain
 *    https://commons.wikimedia.org/wiki/File:Honolulu-Hale-widefront.JPG
 *    https://commons.wikimedia.org/wiki/File:Honolulu-Hale-tower.JPG
 *    https://commons.wikimedia.org/wiki/File:Honolulu-Hale-frontcornerview.JPG
 *    https://commons.wikimedia.org/wiki/File:HonoluluHale-1951wing-Punchbowl-side.JPG
 *  - Honolulu Hale (2854542722).jpg and (2853709557).jpg, Cliff, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Honolulu_Hale_(2854542722).jpg
 *    https://commons.wikimedia.org/wiki/File:Honolulu_Hale_(2853709557).jpg
 *  - Honolulu City Hall (5721373110).jpg, InSapphoWeTrust, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:Honolulu_City_Hall_(5721373110).jpg
 *  - Honolulu Hale (Honolulu City Hall), King Street, w_lemay, CC BY-SA 2.0
 *    (Flickr 52230184261 the east side, 52230419719 from King and
 *    Punchbowl, 52230457989, 52230668915, 52230667385, 52230187811 the
 *    tower top) https://www.flickr.com/photos/59081381@N03/52230419719
 *  - Honolulu City Lights - Honolulu Hale (8328246703).jpg, Daniel Ramirez,
 *    CC BY 2.0 (night: the front floodlit)
 *    https://commons.wikimedia.org/wiki/File:Honolulu_City_Lights_-_Honolulu_Hale_(8328246703).jpg
 *  Look-only, not used for shape: wallyg and "hawaii" Flickr photos
 *  (CC BY-NC-ND). No commercial imagery.
 *
 * Low model: every range as a hip-roofed block at its lidar heights, the
 * flat roofs, the raised court-hall roof, the tower with its chamfered top and
 * roof, the gallery piers, the loggia with its three arched portals and
 * doors, the Punchbowl entrance, windows as a panel per real window.
 * Detail adds: sills, ridge tiles, eave fascias, grille panels, the tower's
 * balconettes, corbelled oriel with its copper hood, the shields over the
 * portals and the lanterns beside them, the gallery's arched heads.
 *
 * Left out: the carved ornament, window joinery, gutters and downpipes.
 *
 * Doubts: the inner faces of the ranges and the court-hall roof are from
 * lidar and NAIP only (no licensed photo of the courtyard or from above;
 * NAIP shows that roof pale, the street photos red tile); window
 * bays are a regular 3.4 m rhythm read from the photos, not counted face by
 * face; the north-west pavilion's height (lidar there is mixed with
 * palms) follows the 1951 wing photo; the tower may stand 1-2 m off OSM.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, walls, type XY } from './chi-aon-center'

const ID = 'hnl-honolulu-hale'
const ANCHOR: [number, number] = [21.3052831, -157.8569957]
const BEARING = 51.45

type Mat = { stucco: Part; tile: Part; win: Part; flat: Part; glass: Part; door: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** A wall face of a rectangle: side 0 south (-y), 1 east, 2 north, 3 west; s along it (left to right seen from outside). */
type W = { a: XY; u: XY; n: XY; L: number }
function wallOf(x0: number, y0: number, x1: number, y1: number, side: number): W {
  const c: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const a = c[side], b = c[(side + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  return { a, u, n: [u[1], -u[0]], L }
}
const WP = (w: W, s: number, o: number, z: number): V3 => [w.a[0] + w.u[0] * s + w.n[0] * o, w.a[1] + w.u[1] * s + w.n[1] * o, z]
const WD = (w: W, ds: number, dn: number, dz: number): V3 => [w.u[0] * ds + w.n[0] * dn, w.u[1] * ds + w.n[1] * dn, dz]
function wquad(p: Part, w: W, s0: number, s1: number, o: number, z0: number, z1: number) {
  face(p, [WP(w, s0, o, z0), WP(w, s1, o, z0), WP(w, s1, o, z1), WP(w, s0, o, z1)], WD(w, 0, 1, 0))
}
function wbox(p: Part, w: W, s0: number, s1: number, o0: number, o1: number, z0: number, z1: number, skip = 'b') {
  const A = (s: number, o: number, z: number) => WP(w, s, o, z)
  if (!skip.includes('f')) face(p, [A(s0, o1, z0), A(s1, o1, z0), A(s1, o1, z1), A(s0, o1, z1)], WD(w, 0, 1, 0))
  if (!skip.includes('k')) face(p, [A(s0, o0, z0), A(s1, o0, z0), A(s1, o0, z1), A(s0, o0, z1)], WD(w, 0, -1, 0))
  if (!skip.includes('l')) face(p, [A(s0, o0, z0), A(s0, o1, z0), A(s0, o1, z1), A(s0, o0, z1)], WD(w, -1, 0, 0))
  if (!skip.includes('r')) face(p, [A(s1, o0, z0), A(s1, o1, z0), A(s1, o1, z1), A(s1, o0, z1)], WD(w, 1, 0, 0))
  if (!skip.includes('t')) face(p, [A(s0, o0, z1), A(s1, o0, z1), A(s1, o1, z1), A(s0, o1, z1)], [0, 0, 1])
  if (!skip.includes('b')) face(p, [A(s0, o0, z0), A(s1, o0, z0), A(s1, o1, z0), A(s0, o1, z0)], [0, 0, -1])
}
function warch(p: Part, w: W, s: number, wd: number, z0: number, zr: number, o: number, seg = 8) {
  const pts: V3[] = [WP(w, s - wd / 2, o, z0), WP(w, s + wd / 2, o, z0)]
  for (let i = 0; i <= seg; i++) { const t = (Math.PI * i) / seg; pts.push(WP(w, s + (wd / 2) * Math.cos(t), o, zr + (wd / 2) * Math.sin(t))) }
  face(p, pts, WD(w, 0, 1, 0))
}

// ---- blocks ----------------------------------------------------------------------
type Block = {
  name: string; x0: number; y0: number; x1: number; y1: number; h: number
  roof: 'hip' | 'flat'; ridge?: number; storeys?: number[]; sides?: number[]; bay?: number
}
const FRONT_Y = -32.2
const BLOCKS: Block[] = [
  // the King Street range, two tall storeys
  { name: 'front', x0: -25.0, y0: FRONT_Y, x1: 23.5, y1: -25.5, h: 11.8, roof: 'hip', ridge: 14.1, storeys: [1.2, 6.6], sides: [0] },
  // the west end pavilion on King Street
  { name: 'west-pavilion', x0: -25.0, y0: FRONT_Y, x1: -12.0, y1: -21.5, h: 15.0, roof: 'hip', ridge: 19.1, storeys: [1.2, 5.6, 10.0], sides: [0, 3, 1] },
  // the west range
  { name: 'west', x0: -25.0, y0: -21.5, x1: -12.0, y1: -2.0, h: 14.0, roof: 'hip', ridge: 17.8, storeys: [1.2, 5.4, 9.6], sides: [3] },
  // the central block round the court, flat-roofed, and the gallery storey on its front
  { name: 'centre', x0: -12.0, y0: -25.5, x1: 14.0, y1: -2.0, h: 17.2, roof: 'flat', storeys: [13.4], sides: [1] },
  // the east range
  { name: 'east', x0: 14.0, y0: -25.5, x1: 23.5, y1: 3.7, h: 11.5, roof: 'hip', ridge: 14.3, storeys: [1.2, 5.4], sides: [1] },
  // the south-east wing along King Street
  { name: 'south-east', x0: 20.4, y0: FRONT_Y, x1: 35.8, y1: -13.0, h: 14.0, roof: 'hip', ridge: 17.0, storeys: [1.2, 5.4, 9.6], sides: [0, 1, 2] },
  // the north range behind the court
  { name: 'north', x0: -30.0, y0: -2.0, x1: 24.5, y1: 10.0, h: 14.0, roof: 'hip', ridge: 16.7, storeys: [1.2, 5.4, 9.6], sides: [1, 3] },
  // the 1951 wings round the open rear court
  { name: 'rear-west', x0: -21.0, y0: 10.0, x1: -8.0, y1: 33.4, h: 11.6, roof: 'hip', ridge: 13.8, storeys: [1.2, 4.8, 8.4], sides: [1, 2] },
  { name: 'rear-north', x0: -8.0, y0: 25.0, x1: 10.0, y1: 33.6, h: 11.6, roof: 'hip', ridge: 13.8, storeys: [1.2, 4.8, 8.4], sides: [0, 2] },
  { name: 'rear-east', x0: 10.0, y0: 10.0, x1: 24.5, y1: 33.6, h: 11.6, roof: 'hip', ridge: 13.8, storeys: [1.2, 4.8, 8.4], sides: [1, 2, 3] },
  // the Punchbowl Street wing's pavilion and its one-storey entrance block
  { name: 'nw-pavilion', x0: -30.25, y0: 22.0, x1: -21.0, y1: 33.3, h: 13.6, roof: 'hip', ridge: 17.4, storeys: [1.2, 5.2, 9.2], sides: [3, 2, 0] },
  { name: 'nw-entrance', x0: -29.4, y0: 10.0, x1: -21.0, y1: 22.0, h: 4.6, roof: 'flat', storeys: [], sides: [3] },
]
const TOWER = { x0: -30.0, y0: -5.6, x1: -19.6, y1: 4.8, h: 30.4, cham: 2.8, top: 31.8, peak: 34.3 }

/** A hip roof with eaves overhanging by `ov`; ridge along the long axis. */
function hipRoof(m: Mat, x0: number, y0: number, x1: number, y1: number, ze: number, zr: number, ov: number, det: boolean) {
  const X0 = x0 - ov, X1 = x1 + ov, Y0 = y0 - ov, Y1 = y1 + ov
  const dx = X1 - X0, dy = Y1 - Y0, run = Math.min(dx, dy) / 2, zt = zr, zeo = ze - ov * (zr - ze) / (Math.min(x1 - x0, y1 - y0) / 2)
  const cx = (X0 + X1) / 2, cy = (Y0 + Y1) / 2
  let r0: V3, r1: V3
  if (dx >= dy) { r0 = [X0 + run, cy, zt]; r1 = [X1 - run, cy, zt] } else { r0 = [cx, Y0 + run, zt]; r1 = [cx, Y1 - run, zt] }
  const A: V3 = [X0, Y0, zeo], B: V3 = [X1, Y0, zeo], C: V3 = [X1, Y1, zeo], D: V3 = [X0, Y1, zeo]
  if (dx >= dy) {
    face(m.tile, [A, B, r1, r0], [0, -1, 1]); face(m.tile, [C, D, r0, r1], [0, 1, 1])
    face(m.tile, [B, C, r1], [1, 0, 1]); face(m.tile, [D, A, r0], [-1, 0, 1])
  } else {
    face(m.tile, [B, C, r1, r0], [1, 0, 1]); face(m.tile, [D, A, r0, r1], [-1, 0, 1])
    face(m.tile, [A, B, r0], [0, -1, 1]); face(m.tile, [C, D, r1], [0, 1, 1])
  }
  // fascia and soffit
  const fz = det ? 0.25 : 0.18
  walls(m.tile, rect(X0, Y0, X1, Y1), zeo - fz, zeo)
  cap(m.stucco, rect(X0, Y0, X1, Y1), zeo - fz, false)
  if (det) {
    // ridge and hip tiles as low rounded bars
    const bar = (p: V3, q: V3) => {
      const d: V3 = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], l = Math.hypot(d[0], d[1])
      const nx = l ? -d[1] / l * 0.14 : 0.14, ny = l ? d[0] / l * 0.14 : 0
      face(m.tile, [[p[0] + nx, p[1] + ny, p[2] + 0.02], [q[0] + nx, q[1] + ny, q[2] + 0.02], [q[0], q[1], q[2] + 0.14], [p[0], p[1], p[2] + 0.14]], [nx, ny, 0.2])
      face(m.tile, [[p[0], p[1], p[2] + 0.14], [q[0], q[1], q[2] + 0.14], [q[0] - nx, q[1] - ny, q[2] + 0.02], [p[0] - nx, p[1] - ny, p[2] + 0.02]], [-nx, -ny, 0.2])
    }
    bar(r0, r1)
    if (dx >= dy) { bar(A, r0); bar(D, r0); bar(B, r1); bar(C, r1) } else { bar(A, r0); bar(B, r0); bar(C, r1); bar(D, r1) }
  }
}

/** Window panels along a wall, one per bay and storey. */
function windows(m: Mat, w: W, storeys: number[], det: boolean, bay = 3.4, hgt = 2.2, wd = 1.5, from = 1.2, to = w.L - 1.2) {
  const use = to - from
  const n = Math.max(1, Math.round(use / bay))
  for (let i = 0; i < n; i++) {
    const s = from + (i + 0.5) * use / n
    for (const z of storeys) {
      wquad(m.win, w, s - wd / 2, s + wd / 2, 0.04, z + 0.6, z + 0.6 + hgt)
      if (det) wbox(m.stucco, w, s - wd / 2 - 0.12, s + wd / 2 + 0.12, 0, 0.14, z + 0.42, z + 0.6, 'kb')
    }
  }
}

function block(m: Mat, b: Block, det: boolean) {
  walls(m.stucco, rect(b.x0, b.y0, b.x1, b.y1), 0, b.h)
  if (b.roof === 'hip') hipRoof(m, b.x0, b.y0, b.x1, b.y1, b.h, b.ridge!, 0.85, det)
  else {
    // parapet and flat roof
    const r = rect(b.x0, b.y0, b.x1, b.y1), ri = rect(b.x0 + 0.35, b.y0 + 0.35, b.x1 - 0.35, b.y1 - 0.35)
    walls(m.stucco, r, b.h, b.h + 0.6)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      face(m.stucco, [[r[i][0], r[i][1], b.h + 0.6], [r[j][0], r[j][1], b.h + 0.6], [ri[j][0], ri[j][1], b.h + 0.6], [ri[i][0], ri[i][1], b.h + 0.6]], [0, 0, 1])
      face(m.stucco, [[ri[i][0], ri[i][1], b.h + 0.6], [ri[j][0], ri[j][1], b.h + 0.6], [ri[j][0], ri[j][1], b.h], [ri[i][0], ri[i][1], b.h]], [(b.x0 + b.x1) / 2 - (ri[i][0] + ri[j][0]) / 2, (b.y0 + b.y1) / 2 - (ri[i][1] + ri[j][1]) / 2, 0])
    }
    cap(m.flat, ri, b.h)
  }
  for (const side of b.sides ?? []) windows(m, wallOf(b.x0, b.y0, b.x1, b.y1, side), b.storeys ?? [], det, b.bay)
}

/** The inner faces round the open rear court get windows too. */
function rearCourt(m: Mat, det: boolean) {
  const st = [1.2, 4.8, 8.4]
  // court x -8..10, y 10..25: the faces looking into it
  windows(m, wallOf(-21.0, 10.0, -8.0, 33.4, 1), st, det, 3.4, 2.2, 1.5, 1.2, 13.8) // west wing's east face, south part
  windows(m, wallOf(10.0, 10.0, 24.5, 33.6, 3), st, det, 3.4, 2.2, 1.5, 9.8, 22.4)
  windows(m, wallOf(-8.0, 25.0, 10.0, 33.6, 0), st, det)
  windows(m, wallOf(-30.0, -2.0, 24.5, 10.0, 2), [1.2, 5.4, 9.6], det, 3.4, 2.2, 1.5, 23.2, 39.8)
}

/** The King Street front: the projecting loggia with its three portals, and the gallery storey. */
function front(m: Mat, det: boolean) {
  // windows of the front range's two storeys, beside the loggia
  const fw = wallOf(-12.0, FRONT_Y, 20.4, -25.5, 0)
  windows(m, fw, [6.6], det, 3.4, 2.4, 1.5, 0.8, fw.L - 0.8)
  windows(m, fw, [1.2], det, 3.4, 2.4, 1.5, 15.2, fw.L - 0.8)
  // the loggia block, x -10.4..3.6, projecting 1.6 m, parapet at 6.6
  const LX0 = -11.6, LX1 = 2.4, LP = 1.6, LH = 6.5
  const lw = wallOf(LX0, FRONT_Y - LP, LX1, FRONT_Y, 0)
  const seg = det ? 10 : 6
  const cs = [2.3, 7.0, 11.7], AW2 = 1.6, SPR = 3.6, REC = 1.2
  // front wall round the three arches
  let s = 0
  for (const c of cs) {
    wquad(m.stucco, lw, s, c - AW2, 0, 0, LH)
    for (let i = 0; i < seg; i++) {
      const a = Math.PI - (Math.PI * i) / seg, bb = Math.PI - (Math.PI * (i + 1)) / seg
      const sa = c + AW2 * Math.cos(a), za = SPR + AW2 * Math.sin(a), sb = c + AW2 * Math.cos(bb), zb = SPR + AW2 * Math.sin(bb)
      face(m.stucco, [WP(lw, sa, 0, za), WP(lw, sb, 0, zb), WP(lw, sb, 0, LH), WP(lw, sa, 0, LH)], WD(lw, 0, 1, 0))
      face(m.stucco, [WP(lw, sa, 0, za), WP(lw, sb, 0, zb), WP(lw, sb, -REC, zb), WP(lw, sa, -REC, za)], WD(lw, c - (sa + sb) / 2, 0, SPR - (za + zb) / 2))
    }
    for (const sg of [-1, 1]) face(m.stucco, [WP(lw, c + sg * AW2, 0, 0), WP(lw, c + sg * AW2, -REC, 0), WP(lw, c + sg * AW2, -REC, SPR), WP(lw, c + sg * AW2, 0, SPR)], WD(lw, -sg, 0, 0))
    // back of the portal: the door and the arched head over it
    warch(m.stucco, lw, c, 2 * AW2, 0, SPR, -REC, seg)
    wquad(m.door, lw, c - 1.05, c + 1.05, -REC + 0.04, 0, 3.4)
    if (det) {
      // the carved shield over the door, and lanterns beside the outer portals
      wbox(m.stucco, lw, c - 0.4, c + 0.4, -REC, -REC + 0.2, 3.9, 4.9, 'k')
    }
    s = c + AW2
  }
  wquad(m.stucco, lw, s, lw.L, 0, 0, LH)
  // the loggia's sides, stepped piers and parapet top
  for (const side of [1, 3]) wquad(m.stucco, wallOf(LX0, FRONT_Y - LP, LX1, FRONT_Y, side), 0, LP, 0, 0, LH)
  face(m.stucco, [[LX0, FRONT_Y - LP, LH], [LX1, FRONT_Y - LP, LH], [LX1, FRONT_Y, LH], [LX0, FRONT_Y, LH]], [0, 0, 1])
  for (const ps of [0, 4.65, 9.35, 14.0]) {
    const s0 = Math.max(0, ps - 0.5), s1 = Math.min(lw.L, ps + 0.5)
    wbox(m.stucco, lw, s0, s1, 0, 0.35, 0, LH + 0.9, ps === 0 ? 'bk' : ps === 14 ? 'bk' : 'bk')
  }
  if (det) for (const c of [0.0, 14.0]) {
    const p = WP(lw, c === 0 ? 0.9 : 13.1, 0.55, 3.2)
    walls(m.door, rect(p[0] - 0.22, p[1] - 0.22, p[0] + 0.22, p[1] + 0.22), 3.0, 3.8)
    cap(m.door, rect(p[0] - 0.22, p[1] - 0.22, p[0] + 0.22, p[1] + 0.22), 3.8)
  }
  // the gallery: the central block's front face over the front range, a row of piers with windows between
  const gw = wallOf(-12.0, -25.5, 14.0, -2.0, 0)
  const n = 7, pitch = gw.L / n
  for (let i = 0; i < n; i++) {
    const c = (i + 0.5) * pitch
    wquad(m.win, gw, c - pitch / 2 + 0.75, c + pitch / 2 - 0.75, 0.04, 13.4, 16.2)
    if (det) warch(m.stucco, gw, c, pitch - 1.5, 15.6, 15.6, 0.05, 6)
  }
  for (let i = 0; i <= n; i++) {
    const c = i * pitch
    wbox(m.stucco, gw, Math.max(0, c - 0.55), Math.min(gw.L, c + 0.55), 0, 0.5, 12.0, 17.8, 'bk')
  }
  // the raised tile hip roof over the court hall, behind the gallery piers
  walls(m.stucco, rect(-7.0, -23.5, 9.0, -3.0), 17.2, 18.9)
  hipRoof(m, -7.0, -23.5, 9.0, -3.0, 18.9, 21.1, 0.6, det)
  // grille panels on the King Street ground floor, east of the loggia
  if (det) for (const sx of [6.0, 9.0]) wquad(m.flat, fw, sx + 6.0, sx + 7.6, 0.05, 0.9, 2.6)
}

/** The Punchbowl Street entrance: bronze doors in an arched surround. */
function punchbowl(m: Mat, det: boolean) {
  const w = wallOf(-29.4, 10.0, -21.0, 22.0, 3)
  warch(m.stucco, w, 6.0, 3.2, 0, 2.8, 0.06, det ? 8 : 6)
  wquad(m.door, w, 4.9, 7.1, 0.1, 0, 2.8)
  // the set-back upper storeys of the wing behind it, with windows
  const up = wallOf(-21.0, 10.0, -8.0, 22.0, 3)
  windows(m, up, [4.8, 8.4], det, 3.4, 2.0, 2.4)
}

// ---- the tower ----------------------------------------------------------------------
function tower(m: Mat, det: boolean) {
  const { x0, y0, x1, y1, h, cham, top, peak } = TOWER
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, hw = (x1 - x0) / 2
  const sqr = rect(x0, y0, x1, y1)
  const z1 = h - 5.2 // the chamfered stage starts
  walls(m.stucco, sqr, 0, z1)
  // a plain corner step from the shaft to the octagon
  const oct = (r: number, c: number): XY[] => [
    [cx - r + c, cy - r], [cx + r - c, cy - r], [cx + r, cy - r + c], [cx + r, cy + r - c],
    [cx + r - c, cy + r], [cx - r + c, cy + r], [cx - r, cy + r - c], [cx - r, cy - r + c]]
  // stepped parapet blocks at the corners (the balconettes' backs) up to z1 + 1.1
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    const r = rect(Math.min(cx + sx * hw, cx + sx * (hw - cham - 0.3)), Math.min(cy + sy * hw, cy + sy * (hw - cham - 0.3)), Math.max(cx + sx * hw, cx + sx * (hw - cham - 0.3)), Math.max(cy + sy * hw, cy + sy * (hw - cham - 0.3)))
    walls(m.stucco, r, z1, z1 + 1.2)
    cap(m.stucco, r, z1 + 1.2)
  }
  const o = oct(hw, cham)
  walls(m.stucco, o, z1, top)
  // low tiled octagonal roof with eaves, and the vent box on top
  const oe = oct(hw + 0.6, cham + 0.25)
  walls(m.tile, oe, top - 0.2, top)
  cap(m.stucco, oe, top - 0.2, false)
  for (let i = 0; i < 8; i++) {
    const a = oe[i], b = oe[(i + 1) % 8]
    face(m.tile, [[a[0], a[1], top], [b[0], b[1], top], [cx, cy, peak]], [(a[0] + b[0]) / 2 - cx, (a[1] + b[1]) / 2 - cy, 3])
  }
  walls(m.stucco, rect(cx - 0.9, cy - 0.9, cx + 0.9, cy + 0.9), peak - 0.8, peak + 0.6)
  cap(m.flat, rect(cx - 0.9, cy - 0.9, cx + 0.9, cy + 0.9), peak + 0.6)
  // openings: a pair of tall windows in the top stage of each face, small windows down the shaft
  for (let side = 0; side < 4; side++) {
    const w = wallOf(x0, y0, x1, y1, side)
    for (const s of [hw - 0.75, hw + 0.75]) wquad(m.win, w, s - 0.45, s + 0.45, 0.04, z1 + 0.6, z1 + 2.4)
    for (const z of [6.0, 11.0, 16.0, 21.0]) wquad(m.win, w, hw - 0.5, hw + 0.5, 0.04, z, z + 1.6)
    // the corbelled balconette under the top windows
    wbox(m.stucco, w, hw - 1.6, hw + 1.6, 0, det ? 0.9 : 0.7, z1 - 1.0, z1 + 0.4, 'k')
    if (det) {
      wbox(m.stucco, w, hw - 0.8, hw + 0.8, 0, 0.6, z1 - 2.2, z1 - 1.0, 'k')
      // the oriel half-way up, with its copper hood
      wbox(m.stucco, w, hw - 1.2, hw + 1.2, 0, 0.75, 13.0, 13.6, 'k')
      wquad(m.win, w, hw - 0.6, hw + 0.6, 0.04, 13.7, 15.8)
      wbox(m.stucco, w, hw - 1.0, hw + 1.0, 0, 0.6, 15.9, 16.5, 'k')
      const p0 = WP(w, hw - 1.0, 0, 16.5), p1 = WP(w, hw + 1.0, 0, 16.5), p2 = WP(w, hw + 1.0, 0.6, 16.5), p3 = WP(w, hw - 1.0, 0.6, 16.5), tip = WP(w, hw, 0.15, 18.0)
      face(m.door, [p3, p2, tip], WD(w, 0, 1, 0.5)); face(m.door, [p0, p3, tip], WD(w, -1, 0, 0.5)); face(m.door, [p2, p1, tip], WD(w, 1, 0, 0.5))
      // pierced grille panels flanking the balconette
      for (const s of [hw - 3.2, hw + 2.4]) wquad(m.flat, w, s, s + 0.8, 0.05, z1 - 1.8, z1 - 0.6)
    }
  }
}

function build(det: boolean): Mat {
  const m: Mat = { stucco: new Part(), tile: new Part(), win: new Part(), flat: new Part(), glass: new Part(), door: new Part() }
  for (const b of BLOCKS) block(m, b, det)
  rearCourt(m, det)
  front(m, det)
  punchbowl(m, det)
  tower(m, det)
  return m
}

const flood = (p: V3, n: V3) => (n[2] > 0.8 ? 0.15 : p[1] < -24 || p[0] < -18 ? 0.9 : 0.35)
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.stucco, material: { ...finish('hale-stucco', 0xefe7d6), floodlight: flood } },
    { part: m.tile, material: finish('hale-tile', 0xbf6a56) },
    { part: m.win, material: PALETTE.window },
    { part: m.flat, material: finish('hale-flat-roof', 0xd6d6d0) },
    { part: m.door, material: finish('hale-bronze', 0x7a6a55) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  const glb = writeGlb('Honolulu Hale', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: TOWER.peak + 0.6,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
