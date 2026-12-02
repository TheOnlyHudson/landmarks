/**
 * Shah Mosque (Imam Mosque), Isfahan: procedural, CC0-1.0.
 * bun generators/isfahan-shah-mosque.ts
 *
 * Shah Abbas I's mosque (1611-1630) on the south side of Naqsh-e Jahan
 * Square: the entrance portal on the square with its half-domed iwan and
 * two minarets; the mosque behind it turned 45 degrees to face Mecca; the
 * four-iwan courtyard with its two storeys of tiled arcades, the qibla
 * iwan with its two minarets, the east and west iwans with their little
 * kiosks (goldasteh); the great turquoise double dome on its drum over the
 * prayer hall; the two plain brick domes over the winter halls either side;
 * the madrasa courtyards' ranges; the courts' floors and the main court's
 * pool, as the top of the plinth (see "Ground on the map"). Writes models/isfahan-shah-mosque.glb (low) and
 * models/isfahan-shah-mosque.detail.glb (the courtyard's arcades in both
 * storeys, the drum's windows, the portal's muqarnas tiers as stepped
 * bands, rounder domes).
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 32 so the
 * mosque's courtyard runs along the axes (the qibla, the main dome, is model
 * south; the portal on the square is at the model's north-west corner,
 * facing world north-north-west). Origin: the outline's area centroid
 * (relation/1627974), lng 51.6778393 lat 32.6548159.
 *
 * OSM (ODbL): relation/1627974 (the mosque, building, height 6, with the
 * courtyard and the three madrasa/garden courts as holes) and its parts:
 * way/599146023 (the courtyard's arcade front, 9), way/599146025 (the prayer
 * hall, 12), way/462926957 (the main dome, 12-52, roof:colour #375780) and
 * way/805401440 (its inner shell, 38), way/804961910 and way/804961911 (the
 * winter halls, 12) with their domes way/602161615 and way/602161616
 * (12-22), the qibla iwan way/805110484 (12-27) with its minarets
 * way/805110482 and way/805110483 (27-48), the side iwans way/805110485,
 * 805110486, 805110487 (9-18), the portal way/805110481 (27) with its
 * minarets way/805110479 and way/805110480 (27-48).
 *
 * Published (Wikipedia, "Shah Mosque (Isfahan)"): the main dome 52 m high
 * and about 25 m across inside, a double shell 14 m apart; the portal about
 * 27.5 m; the main block about 100 x 130 m. Measured from OSM: the courtyard
 * 74 x 55.6 m; the prayer hall 40 m wide; the side iwans 23 m wide; the
 * qibla iwan's pishtaq 39.7 m between its minarets; the portal's screen
 * 19.1 m. Estimated from the photos: the main dome's drum r 13.6 m (OSM's
 * outer dome 33 m across includes the drum's base), its octagonal base to
 * 15 m, the drum to 28 m with its window band at 20-25 m, the bulb widest
 * (r 14.6) a fifth of the way up; the qibla iwan's pishtaq 35 m high (OSM's
 * 27 is too low: in "Courtyard iwan Shah Mosque Isfahan 2014 (1).jpg" it
 * stands three quarters of the way up its 48 m minarets), its arch 20 m
 * wide springing at 20.5 m to an apex at 28 m;
 * the side iwans' arches 10 m wide to 15 m; the arcades in two storeys at a
 * 5.2 m pitch; the portal's minarets 42 m (OSM 48; they read shorter than
 * the qibla iwan's in "Iran 2007 175 Ali Qapu Palace View of the square"),
 * the qibla iwan's minarets 48 m (OSM); the kiosks 4 m square, roofs to 24 m;
 * the courtyard's pool about 20 x 13 m on the courtyard's centre, 0.4 m down
 * (OSM maps no pool; from the courtyard photos).
 *
 * All heights in this header are above the courts' floors and the square;
 * the model adds LIFT (4.8 m) under them.
 *
 * Colours, from the daylight photos pulled to palette lightness: the tile
 * revetment's overall blue (blue ground with white, yellow and turquoise
 * patterns, averaging a light cobalt), the turquoise of the dome and the
 * minarets, the buff brick of the outer walls, the winter halls' domes and
 * the roofs.
 *
 * Photos (Wikimedia Commons; evidence):
 * - "Iran 2007 175 Ali Qapu Palace View of the square (1731805961).jpg", David Holt, CC BY-SA 2.0 (portal and dome from the north-west, above)
 * - "Ali Qapu and Shah Mosque inside Naghshe Jahan Square.jpg", Seyed Mostafa Razavi, CC BY-SA 4.0 (from the north)
 * - "Back masjed-e shah.jpg", Fabienkhan, CC BY-SA 2.5 (dome and a winter hall's dome from outside)
 * - "Isfahan, Masjed-e Shah 30.jpg", Antoine Taveneaux, CC BY-SA 4.0 (dome and drum from the courtyard)
 * - "Isfahan, Masjed-e Shah 13.jpg", Antoine Taveneaux, CC BY-SA 4.0 (qibla minarets and a brick dome)
 * - "Courtyard iwan Shah Mosque Isfahan 2014 (1).jpg", Radosław Botev, CC BY 3.0 pl (qibla iwan)
 * - "Courtyard iwan Shah Mosque Isfahan 2014 (4).jpg", Radosław Botev, CC BY 3.0 pl (side iwan and kiosk)
 * - "Courtyard iwans Shah Mosque Isfahan 2014 (2).jpg", Radosław Botev, CC BY 3.0 pl
 * - "Shah Mosque, Isfahan 01.jpg", Bernard Gagnon, CC BY-SA 4.0 (courtyard, two iwans)
 * - "Isfahan Royal Mosque dome.JPG", Patrickringgenberg, CC BY-SA 3.0 (dome and minaret)
 * - "Naghshe-jahan Square.jpg", Hamid jamshidian, CC BY-SA 4.0 (night, from the square)
 * - "Imam Mosque, Esfahan (459681906).jpg", Ivar Husevåg Døskeland, CC BY 2.0 (dusk, from the square)
 * No look-only sources were used.
 *
 * Review round 1: the courtyard's arcades are real recessed niches in two
 * storeys in both models, with a turquoise string course; the madrasa courts'
 * faces are tiled with a storey of niches; the drum carries the dark blue
 * inscription band with a ring of turquoise lozenges; the portal is a 9 m
 * deep block with its minarets rising full height from the roofs; the outer
 * walls facing the square are tiled with two storeys of niches. The upper
 * storey's niches slope back from their sills (no floor).
 *
 * Ground on the map (2026-12): the site is flat (the square and the
 * courtyards are level paving), but Mapterhorn has no z15 here and its z12
 * (about 38 m a pixel) draws the mosque itself as a bump: `terrain.ts grid`
 * reads 6-7 m over the courtyard and the prayer hall against 0.3-2 m at the
 * north-east and east feet. The map fills the ground under the footprint but
 * not under the open courts, so with the model on y = 0 the courtyard's
 * ground stood 5.2-5.8 m up, over the whole lower storey of the arcades and
 * the iwans' doors; the filled ground at the outline stood 3.1-3.9 m up at
 * the portal on the square and up to 4.75 m on the north-west front. So the
 * whole mosque now stands LIFT = 4.8 m up, every part at its real height
 * above the plinth's top, on a plain brick plinth: the outline's walls (and
 * the portal's front, 0.8 m proud of it) run down to y = 0, and the courts
 * have floors at the plinth's top (the iwans' and the ground-floor niches'
 * floors too), so the map fills under them as well (2.1-4.1 m drawn after
 * the fill, all under the floors). The plain plinth shows as a taller base
 * where the drawn ground is lower: 3-4.5 m of it on the north-east and
 * east, 1-1.7 m at the portal, almost none on the north-west front. Its
 * walls are cut in 3 m panels so the map reads their foot at y = 0 all
 * round: with only the outline's corners there, the courts' floors at a
 * steady 4.8 m over the bump read as a model built on the terrain, and the
 * map dropped the fill. `elevation` stays 0. If the map gets a finer DEM
 * here, LIFT should go back to 0 and the courts' floors come out.
 *
 * Loose parts and flicker (2026-12): the drum's turquoise lozenges sat on
 * the true circle, up to 0.26 m off the 18-sided drum's faces (floating in
 * the low model); the drum's windows straddled its ridges. Both are now set
 * 0.05 m off its flat faces, one to a face, and the drum's turquoise ring and
 * dark inscription band are courses of the drum (the ring a solid band 0.08
 * m proud) rather than skins 0.04-0.06 m over it. The kiosks' dark pane stood
 * 2 m outside them (floating in the detail); it is now across their middle,
 * floor to roof. The winter halls stood on the outer wall's plane on the west
 * (tiled on the square side: flicker) and past the outline on the east, and
 * 0.1 m off the madrasa court's niche backs; they are now inside the outline
 * and 1 m clear of the niches. The portal's minarets stood 0.05 m past the
 * screen's ends, flickering on them; now 0.3 m inside. Bands that were 0.04 m
 * off their walls are 0.05.
 *
 * Doubts: no photo shows the madrasa courts' ranges or the back (south-west)
 * walls well: the backs are plain brick at OSM's 6 m, the courts' faces tiled
 * niches by analogy with the main courtyard. The vestibule's turn behind
 * the portal is the outline's roof only. The tilework's patterns are drawn
 * as one blue with turquoise frames and inscription bands, not as patterns.
 *
 * Night: the tiled portal, iwans and the dome are floodlit (night photos
 * from the square); the arcades' openings glow as windows.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { bandTris, ccw, flat, lathe, ngon, prism, type XY } from './sf-de-young'
import { polyTris } from './berlin-oberbaum-bridge'

type Mat = { part: Part; material: MaterialSpec }

const AX = -7, AY = 2.5 // the courtyard's axes
const CX0 = -44, CX1 = 30, CY0 = -26.4, CY1 = 29.2 // the courtyard
const BASE = 6, ARC = 9 // the ranges and the arcade front
const DOME: XY = [AX, -47]
/** How far the whole mosque stands above y = 0 on its plinth (see "Ground on the map"). */
const LIFT = 4.8
/** The plinth walls in 3 m panels, so the map reads their foot at y = 0 all round (see "Ground on the map"). */
const PLINTH_STEP = 3
/** The courtyard's pool, on its axes (estimated from the photos). */
const POOL: XY[] = [[AX - 10, AY - 6.5], [AX + 10, AY - 6.5], [AX + 10, AY + 6.5], [AX - 10, AY + 6.5]]

const OUTER: XY[] = [[-35.0,52.0],[-36.2,50.7],[-63.5,25.4],[-67.8,25.6],[-69.6,19.8],[-78.0,11.9],[-76.5,-66.5],[62.5,-67.0],[62.7,-61.8],[66.7,-61.7],[67.8,-11.9],[63.7,-12.0],[64.7,40.9],[62.0,41.0],[62.3,48.6],[54.7,48.6],[53.8,74.4],[22.7,73.2],[23.2,67.0],[7.3,66.0],[1.4,71.2],[-6.4,63.2],[-25.1,80.8],[-28.4,77.6],[-21.1,70.6],[-21.3,65.3],[-28.2,58.5]]
const COURTS: XY[][] = [
  [[CX0, CY1], [CX1, CY1], [CX1, CY0], [CX0, CY0]],
  [[28.6,66.8],[47.3,67.1],[47.7,55.3],[29.1,55.0]],
  [[-73.4,-61.1],[-73.9,-11.7],[-50.2,-11.4],[-49.8,-60.7]],
  [[33.0,-60.9],[33.7,-10.9],[59.3,-11.3],[58.3,-61.1]],
]

// ---- face helpers (as in lahore-badshahi-mosque.ts)
function arch(c: number, w: number, b: number, s: number, t: number, n: number): XY[] {
  const h = w / 2, rise = t - s
  const R = (h * h + rise * rise) / (2 * h), cx = h - R, a1 = Math.atan2(rise, -cx)
  const out: XY[] = [[c - h, b], [c + h, b]]
  for (let i = 0; i < n; i++) { const a = (a1 * i) / n; out.push([c + cx + R * Math.cos(a), s + R * Math.sin(a)]) }
  out.push([c, t])
  for (let i = n - 1; i >= 0; i--) { const a = (a1 * i) / n; out.push([c - cx - R * Math.cos(a), s + R * Math.sin(a)]) }
  return out
}
const rect = (u0: number, u1: number, v0: number, v1: number): XY[] => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]
function faceOf(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  const n: V3 = [t[1], -t[0], 0]
  const P = (u: number, v: number, d = 0): V3 => [a[0] + t[0] * u - n[0] * d, a[1] + t[1] * u - n[1] * d, v]
  return { L, t, n, P }
}
type Face = ReturnType<typeof faceOf>
function fill(p: Part, f: Face, rings: XY[][], d = 0) {
  for (const [A, B, C] of bandTris(rings)) p.tri(f.P(A[0], A[1], d), f.P(B[0], B[1], d), f.P(C[0], C[1], d), undefined, undefined, undefined, [f.n, f.n, f.n])
}
/** A recess cut `depth` into face f; its floor (the edge on the ground) goes on `floor`, or is left out without one. */
function recess(walls: Part, back: Part, f: Face, ring: XY[], depth: number, floor?: Part) {
  for (let i = 0; i < ring.length; i++) {
    const A = ring[i], B = ring[(i + 1) % ring.length], du = B[0] - A[0], dv = B[1] - A[1], l = Math.hypot(du, dv) || 1
    const iu = -dv / l, iv = du / l
    const n: V3 = [f.t[0] * iu, f.t[1] * iu, iv]
    const w = iv > 0.99 && A[1] <= 0.01 ? floor : walls // the floor, on the deck
    if (!w) continue
    w.tri(f.P(A[0], A[1]), f.P(B[0], B[1]), f.P(B[0], B[1], depth), undefined, undefined, undefined, [n, n, n])
    w.tri(f.P(A[0], A[1]), f.P(B[0], B[1], depth), f.P(A[0], A[1], depth), undefined, undefined, undefined, [n, n, n])
  }
  fill(back, f, [ring], depth)
}
/** A niche whose back slopes from the face at its sill to `depth` at the springing, so it has no floor (a sill that would sit in the map's coarse terrain). */
function niche(walls: Part, back: Part, f: Face, ring: XY[], depth: number, sill: number, spring: number) {
  const d = (v: number) => depth * Math.min(1, Math.max(0, (v - sill) / (spring - sill)))
  for (let i = 0; i < ring.length; i++) {
    const A = ring[i], B = ring[(i + 1) % ring.length]
    if (Math.abs(A[1] - B[1]) < 1e-6 && A[1] <= sill + 1e-6) continue
    const du = B[0] - A[0], dv = B[1] - A[1], l = Math.hypot(du, dv) || 1
    const iu = -dv / l, iv = du / l
    const n: V3 = [f.t[0] * iu, f.t[1] * iu, iv]
    walls.tri(f.P(A[0], A[1]), f.P(B[0], B[1]), f.P(B[0], B[1], d(B[1])), undefined, undefined, undefined, [n, n, n])
    walls.tri(f.P(A[0], A[1]), f.P(B[0], B[1], d(B[1])), f.P(A[0], A[1], d(A[1])), undefined, undefined, undefined, [n, n, n])
  }
  for (const [A, B, C] of bandTris([ring])) back.tri(f.P(A[0], A[1], d(A[1])), f.P(B[0], B[1], d(B[1])), f.P(C[0], C[1], d(C[1])), undefined, undefined, undefined, [f.n, f.n, f.n])
}
const ringOf = (f: Face, u0: number, u1: number, d0: number, d1: number): XY[] =>
  [f.P(u0, 0, d0), f.P(u1, 0, d0), f.P(u1, 0, d1), f.P(u0, 0, d1)].map((q) => [q[0], q[1]] as XY)

/**
 * A pishtaq (the tall frame of an iwan) on face f centred at u: w wide, to height h, standing `proud` out of the
 * face and `deep` into it; its arch `aw` wide springing at s to apex t, recessed `rd`; a turquoise frame band.
 */
function pishtaq(tile: Part, turq: Part, shade: Part, open: Part, floor: Part, f: Face, u: number, w: number, z0: number, h: number, proud: number, aw: number, s: number, t: number, rd: number, AN: number, detail: boolean, bd = proud + 0.2) {
  const P0 = f.P(u - w / 2, 0, -proud), P1 = f.P(u + w / 2, 0, -proud)
  const pf = faceOf([P0[0], P0[1]], [P1[0], P1[1]])
  const iw = arch(w / 2, aw, z0, s, t, AN)
  recess(tile, shade, pf, iw, rd, floor)
  fill(tile, pf, [rect(0, w, z0, h), iw])
  // the doorway and the window over it at the iwan's back
  fill(open, pf, [arch(w / 2, aw * 0.36, z0, z0 + (s - z0) * 0.45, z0 + (s - z0) * 0.6, AN)], rd - 0.05)
  if (detail) {
    fill(open, pf, [rect(w / 2 - aw * 0.15, w / 2 + aw * 0.15, z0 + (s - z0) * 0.7, z0 + (s - z0) * 0.9)], rd - 0.05)
    // the muqarnas half-dome as stepped tiers across the arch's head
    for (let k = 0; k < 4; k++) {
      const v = s + ((t - s) * k) / 4, ww = aw * (1 - (k + 1) / 5.5)
      prism(tile, ringOf(pf, w / 2 - ww / 2, w / 2 + ww / 2, rd - 0.8 - k * 0.9, rd), v - 0.5, v, tile)
    }
  }
  // the turquoise frame round the arch and the inscription band across the top
  const fb = 0.9
  fill(turq, pf, [rect(w / 2 - aw / 2 - fb - 1.2, w / 2 + aw / 2 + fb + 1.2, z0, t + fb + 1.2), rect(w / 2 - aw / 2 - 1.2, w / 2 + aw / 2 + 1.2, z0, t + 1.2)], -0.05)
  fill(turq, pf, [rect(0.6, w - 0.6, h - 2.6, h - 0.8)], -0.05)
  // its sides and top
  const back = bd
  for (const [a, b] of [[f.P(u + w / 2, 0, -proud), f.P(u + w / 2, 0, back)], [f.P(u - w / 2, 0, back), f.P(u - w / 2, 0, -proud)]] as V3[][]) fill(tile, faceOf([a[0], a[1]], [b[0], b[1]]), [rect(0, proud + back, z0, h)])
  flat(tile, ringOf(f, u - w / 2, u + w / 2, -proud, back), h)
  // and its back, above the roofs behind
  fill(tile, faceOf([f.P(u + w / 2, 0, back)[0], f.P(u + w / 2, 0, back)[1]], [f.P(u - w / 2, 0, back)[0], f.P(u - w / 2, 0, back)[1]]), [rect(0, w, z0, h)])
  return pf
}

/** A tiled minaret at c: shaft r from z0, the muqarnas balcony, the lantern and its cap, to `top`. */
function minaret(turq: Part, tile: Part, c: XY, z0: number, top: number, r: number, seg: number) {
  const bz = top - 6.5
  lathe(turq, [[r * 1.05, z0], [r, bz - 2]], seg, c, 0, false)
  lathe(tile, [[r, bz - 2], [r * 1.55, bz], [r * 1.55, bz + 1.0], [r * 0.9, bz + 1.0]], seg, c, 0, false)
  lathe(turq, [[r * 0.9, bz + 1.0], [r * 0.9, bz + 3.6], [r * 1.05, bz + 4.0], [r * 0.75, bz + 4.6], [0.15, top - 0.6], [0.001, top]], seg, c)
}

/** A brick or tiled onion dome over a drum at c: drum radius rd z0..z1, the bulb widest rb, to zt; finial to zf. */
function dome(m: Part, cap: Part, c: XY, rd: number, z1: number, rb: number, zt: number, zf: number, seg: number) {
  const h = zt - z1
  lathe(m, [[rd, z1], [rb * 0.99, z1 + h * 0.1], [rb, z1 + h * 0.2], [rb * 0.97, z1 + h * 0.34], [rb * 0.88, z1 + h * 0.5], [rb * 0.7, z1 + h * 0.67], [rb * 0.46, z1 + h * 0.82], [rb * 0.2, z1 + h * 0.94], [0.001, zt]], seg, c)
  lathe(cap, [[0.35, zt - 0.2], [0.5, zt + (zf - zt) * 0.3], [0.18, zt + (zf - zt) * 0.6], [0.001, zf]], 6, c)
}

function build(detail: boolean): Mat[] {
  const tile = new Part(), turq = new Part(), brick = new Part(), shade = new Part(), open = new Part()
  const SEG = detail ? 32 : 18, AN = detail ? 5 : 3

  // ---- The ranges: the outline at 6 m, its courts as holes.
  // walls face out of the building: the outline counter-clockwise, the courts clockwise (the main court's walls are the arcade front)
  {
    const r = ccw(OUTER)
    // world north-north-west (the square) in this frame
    const sq: XY = [Math.sin((-13 - 32) * Math.PI / 180), Math.cos((-13 - 32) * Math.PI / 180)]
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length]
      const f = faceOf(a, b)
      if (f.n[0] * sq[0] + f.n[1] * sq[1] > 0.6 && f.L > 3) {
        // the walls on the square: tiled, two storeys of niches like the square's own arcades
        const n = Math.floor((f.L - 0.6) / 4.4), off = (f.L - n * 4.4) / 2
        const hs: XY[][] = []
        for (let k = 0; k < n; k++) { const u = off + 4.4 * (k + 0.5); hs.push(arch(u, 2.8, 0.2, 1.9, 2.8, 2), arch(u, 2.6, 3.3, 4.6, 5.4, 2)) }
        fill(tile, f, [rect(0, f.L, 0, BASE)])
        for (const h of hs) fill(open, f, [h], -0.05)
        fill(turq, f, [rect(0, f.L, BASE - 0.6, BASE - 0.2)], -0.05)
        continue
      }
      brick.quad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], BASE], [a[0], a[1], BASE])
    }
  }
  // the madrasa courts' faces are tiled too, a storey of pointed niches round each
  for (const c of COURTS.slice(1)) {
    const r = [...ccw(c)].reverse()
    for (let i = 0; i < r.length; i++) {
      const f = faceOf(r[i], r[(i + 1) % r.length])
      const n = Math.floor((f.L - 1) / 4.6), off = (f.L - n * 4.6) / 2
      const hs: XY[][] = []
      for (let k = 0; k < n; k++) hs.push(arch(off + 4.6 * (k + 0.5), 3.0, 0, 3.2, 4.8, detail ? AN : 2))
      if (detail) { for (const h of hs) recess(tile, open, f, h, 1.4, brick); fill(tile, f, [rect(0, f.L, 0, BASE), ...hs]) } // floors at the ground: none drawn
      else { fill(tile, f, [rect(0, f.L, 0, BASE)]); for (const h of hs) fill(open, f, [h], -0.05) }
      fill(turq, f, [rect(0, f.L, BASE - 0.7, BASE - 0.25)], -0.05)
    }
  }
  for (const [A, B, C] of polyTris(OUTER, COURTS)) brick.tri([A[0], A[1], BASE], [B[0], B[1], BASE], [C[0], C[1], BASE], undefined, undefined, undefined, [[0, 0, 1], [0, 0, 1], [0, 0, 1]])

  // ---- The courtyard's arcade front: 9 m, two storeys of arches on each side, broken by the iwans.
  const cRing: XY[] = [[CX0, CY1], [CX1, CY1], [CX1, CY0], [CX0, CY0]] // clockwise: each face's right is the courtyard
  const iwans: { s: number; u: number; w: number }[] = [] // side index, centre along it, width
  iwans.push({ s: 0, u: AX - CX0, w: 23 }) // north
  iwans.push({ s: 1, u: CY1 - AY, w: 23.5 }) // east
  iwans.push({ s: 2, u: CX1 - AX, w: 39.7 }) // south: the qibla iwan
  iwans.push({ s: 3, u: AY - CY0, w: 23.5 }) // west
  for (let s = 0; s < 4; s++) {
    const f = faceOf(cRing[s], cRing[(s + 1) % 4])
    const iw = iwans.find((q) => q.s === s)!
    const holes: XY[][] = []
    const pitch = 5.2
    for (const [u0, u1] of [[0.6, iw.u - iw.w / 2 - 0.4], [iw.u + iw.w / 2 + 0.4, f.L - 0.6]]) {
      const n = Math.floor((u1 - u0) / pitch)
      const off = (u1 - u0 - n * pitch) / 2
      for (let k = 0; k < n; k++) {
        const u = u0 + off + pitch * (k + 0.5)
        holes.push(arch(u, 3.4, 0, 2.5, 4.0, detail ? AN : 2))
        holes.push(arch(u, 3.0, 4.9, 6.8, 8.1, detail ? AN : 2))
      }
    }
    // every bay a real pointed niche, two storeys of them, its back dark (the cells' openings)
    for (const h of holes) {
      const sill = h[0][1]
      if (sill > 0.01) niche(tile, open, f, h, detail ? 1.8 : 1.5, sill, sill + 1.9)
      else recess(tile, open, f, h, detail ? 1.8 : 1.5, brick)
    }
    fill(tile, f, [rect(0, f.L, 0, ARC), ...holes])
    // the turquoise string course between the storeys
    for (const [u0, u1] of [[0, iw.u - iw.w / 2], [iw.u + iw.w / 2, f.L]]) fill(turq, f, [rect(u0, u1, 4.3, 4.65)], -0.05)
    // the front's roof edge: the arcade block runs 6 m back
    const back = ringOf(f, 0, f.L, 0, 6)
    flat(brick, back, ARC)
    const fb = faceOf(back[2], back[3])
    fill(brick, fb, [rect(0, f.L, BASE, ARC)])
    fill(turq, f, [rect(0, f.L, ARC - 0.9, ARC - 0.2)], -0.05)
    // the iwan
    const big = s === 2
    const pf = pishtaq(tile, turq, shade, open, brick, f, iw.u, iw.w, 0, big ? 35 : 18, big ? 1.5 : 1.0, big ? 20 : 10, big ? 20.5 : 11.5, big ? 28 : 15, big ? 9 : 5, AN, detail)
    if (big) {
      for (const u of [0, iw.w]) { const q = pf.P(u, 0, 1.5); minaret(turq, tile, [q[0], q[1]], ARC, 48, 1.3, detail ? 12 : 8) }
    } else if (s === 1 || s === 3) {
      // the kiosk (goldasteh) on top: four posts, a roof slab, a turquoise pyramid
      const q = pf.P(iw.w / 2, 0, 2.5), c: XY = [q[0], q[1]], hw = 2.1
      for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) prism(brick, ngon(c[0] + dx * (hw - 0.25), c[1] + dy * (hw - 0.25), 0.25, 4, Math.PI / 4), 18, 20.8, null)
      prism(brick, [[c[0] - hw - 0.4, c[1] - hw - 0.4], [c[0] + hw + 0.4, c[1] - hw - 0.4], [c[0] + hw + 0.4, c[1] + hw + 0.4], [c[0] - hw - 0.4, c[1] + hw + 0.4]], 20.8, 21.4, null)
      flat(brick, [[c[0] - hw - 0.4, c[1] - hw - 0.4], [c[0] + hw + 0.4, c[1] - hw - 0.4], [c[0] + hw + 0.4, c[1] + hw + 0.4], [c[0] - hw - 0.4, c[1] + hw + 0.4]], 20.8, false)
      lathe(turq, [[(hw + 0.4) * Math.SQRT2, 21.4], [0.001, 24.4]], 4, c, Math.PI / 4, false)
      // the dark of the kiosk's inside, a pane across its middle from floor to roof
      if (detail) fill(open, faceOf([c[0] - hw, c[1] - hw], [c[0] + hw, c[1] - hw]), [rect(0.3, 2 * hw - 0.3, 18, 20.8)], hw)
    }
  }

  // ---- The prayer hall, its octagonal base, the drum and the turquoise dome.
  const hall: XY[] = [[AX - 20, -66.2], [AX + 20, -66.2], [AX + 20, CY0 - 6], [AX - 20, CY0 - 6]]
  prism(brick, hall, 0, 14, brick)
  const oct = ngon(DOME[0], DOME[1], 16.2, 8, Math.PI / 8)
  prism(brick, oct, 14, 16.5, brick, 0.4)
  // the drum: tiled, a band of windows, the inscription band at its top. The bands are courses of the drum
  // itself (the turquoise ring a solid band standing 0.08 clear), not skins laid over it; the windows and the
  // lozenges are set 0.05 off the drum's flat faces, one to a face, not on the true circle across its ridges.
  lathe(tile, [[13.6, 16.5], [13.6, 25.0]], SEG, DOME, 0, false)
  lathe(turq, [[13.6, 25.0], [13.68, 25.0], [13.68, 25.45], [13.6, 25.45]], SEG, DOME, 0, false)
  lathe(tile, [[13.6, 25.45], [13.6, 25.6]], SEG, DOME, 0, false)
  lathe(shade, [[13.6, 25.6], [13.6, 27.8]], SEG, DOME, 0, false)
  lathe(tile, [[13.6, 27.8], [13.6, 28]], SEG, DOME, 0, false)
  flat(tile, ngon(DOME[0], DOME[1], 13.6, SEG), 28)
  /** A point on the drum's face j (centred at angle (j + 0.5) 2π/SEG), `u` along it, 0.05 off it, at height z. */
  const onFace = (j: number, u: number, z: number): V3 => {
    const a = ((j + 0.5) / SEG) * 2 * Math.PI, r = 13.6 * Math.cos(Math.PI / SEG) + 0.05
    return [DOME[0] + r * Math.cos(a) - u * Math.sin(a), DOME[1] + r * Math.sin(a) + u * Math.cos(a), z]
  }
  const faceN = (j: number): V3 => { const a = ((j + 0.5) / SEG) * 2 * Math.PI; return [Math.cos(a), Math.sin(a), 0] }
  // 16 windows on every other face of the detail's 32, one on each of the low model's 18
  const wstep = detail ? 2 : 1, ww = detail ? 1.2 : 1.3
  for (let j = 0; j < SEG; j += wstep) {
    const nn = faceN(j)
    const pts = [onFace(j, -ww, 19.5), onFace(j, ww, 19.5), onFace(j, ww, 23.2), onFace(j, 0, 24.6), onFace(j, -ww, 23.2)]
    for (let i = 1; i < pts.length - 1; i++) open.tri(pts[0], pts[i], pts[i + 1], undefined, undefined, undefined, [nn, nn, nn])
  }
  // the pattern ring on the dark band: a turquoise lozenge on each face
  for (let j = 0; j < SEG; j++) {
    const nn = faceN(j), zc = 26.7, hw = 0.75
    turq.tri(onFace(j, 0, zc - 0.8), onFace(j, hw, zc), onFace(j, 0, zc + 0.8), undefined, undefined, undefined, [nn, nn, nn])
    turq.tri(onFace(j, 0, zc - 0.8), onFace(j, 0, zc + 0.8), onFace(j, -hw, zc), undefined, undefined, undefined, [nn, nn, nn])
  }
  dome(turq, brick, DOME, 13.6, 28, 14.6, 50.2, 52.5, SEG)
  // the winter halls and their plain brick domes
  for (const c of [[-61.2, AY], [48.9, AY]] as XY[]) {
    // inside the outline and clear of the madrasa courts' niches (they stood on the outer wall's and the niches' planes)
    const x0 = c[0] < 0 ? -76.8 : 33.5, x1 = c[0] < 0 ? -44.3 : 63
    prism(brick, [[x0, AY - 11], [x1, AY - 11], [x1, AY + 9], [x0, AY + 9]], BASE - 0.5, 12, brick)
    lathe(brick, [[9.0, 12], [9.0, 13.6]], detail ? 24 : 14, c, 0, false)
    dome(brick, brick, c, 9.0, 13.6, 9.3, 22, 23, detail ? 24 : 14)
  }

  // ---- The portal on the square: a pishtaq on the screen B-A, its minarets at the screen's ends.
  {
    const A: XY = [-35.0, 52.0], B: XY = [-21.3, 65.3]
    const f = faceOf(B, A) // right of B→A is the square
    const pf = pishtaq(tile, turq, shade, open, brick, f, f.L / 2, f.L, 0, 27.5, 0.8, 10.4, 15.5, 21, 7.5, AN + 1, detail, 9)
    for (const u of [1.75, f.L - 1.75]) { const q = pf.P(u, 0, 2.6); minaret(turq, tile, [q[0], q[1]], BASE, 42, 1.45, detail ? 12 : 8) }
  }

  // ---- The courts' floors: the plinth's top (see "Ground on the map"), so the map fills the ground under
  // them, and the main court's pool as a basin 0.4 m deep.
  for (const [A, B, C] of polyTris(COURTS[0], [POOL])) brick.tri([A[0], A[1], 0], [B[0], B[1], 0], [C[0], C[1], 0], undefined, undefined, undefined, [[0, 0, 1], [0, 0, 1], [0, 0, 1]])
  for (const c of COURTS.slice(1)) flat(brick, c, 0)
  const water = new Part()
  flat(water, POOL, -0.4)
  {
    const r = [...ccw(POOL)].reverse() // the basin's sides face in
    for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; brick.quad([a[0], a[1], -0.4], [b[0], b[1], -0.4], [b[0], b[1], 0], [a[0], a[1], 0]) }
  }

  // ---- The plinth: everything above stands LIFT up, and plain brick walls carry the outline (and the
  // portal's front, 0.8 m proud of it) down to y = 0. No top: the building and the courts' floors cover it.
  const parts = [tile, turq, brick, shade, open, water]
  for (const p of parts) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT
  {
    const r = ccw(OUTER)
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / PLINTH_STEP))
      for (let k = 0; k < n; k++) {
        const p = (t: number): XY => [a[0] + ((b[0] - a[0]) * t) / n, a[1] + ((b[1] - a[1]) * t) / n], c = p(k), d = p(k + 1)
        brick.quad([c[0], c[1], 0], [d[0], d[1], 0], [d[0], d[1], LIFT], [c[0], c[1], LIFT])
      }
    }
    const f = faceOf([-21.3, 65.3], [-35.0, 52.0]), q = [f.P(f.L, 0, 0), f.P(f.L, 0, -0.8), f.P(0, 0, -0.8), f.P(0, 0, 0)]
    for (let i = 0; i < 3; i++) { const a = q[i], b = q[i + 1]; brick.quad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], LIFT], [a[0], a[1], LIFT]) }
  }

  const lit = (p: V3, n: V3) => (n[2] > 0.85 ? 0.35 : 0.9)
  return [
    { part: tile, material: { ...finish('shah-tile-blue', 0x7f9cc6), floodlight: lit } },
    { part: turq, material: { ...finish('shah-turquoise', 0x6cbcc2), floodlight: lit } },
    { part: brick, material: { ...finish('shah-brick', 0xd8c29e), floodlight: (p: V3) => (p[2] > LIFT + 12 ? 0.6 : p[2] > LIFT - 0.5 ? 0.3 : 0) } },
    { part: shade, material: { ...finish('shah-tile-dark', 0x4f6b9e), floodlight: () => 0.5 } },
    { part: open, material: { name: 'window', color: 0x5a5f6c, roughness: 0.6 } },
    { part: water, material: finish('shah-pool', 0x5f8ea0, 0.3) },
  ].filter((p) => p.part.triangles > 0)
}

async function write(file: string, parts: Mat[], limit: number, bytes: number) {
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  if (triangles > limit) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Shah Mosque', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 32, elevation: 0, height: 52.5 + LIFT,
  })
  if (glb.length > bytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write('isfahan-shah-mosque.glb', build(false), 6500, 250_000)
  await write('isfahan-shah-mosque.detail.glb', build(true), 40_000, 1536 * 1024)
}
