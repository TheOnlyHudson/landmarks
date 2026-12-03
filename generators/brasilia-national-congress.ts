/**
 * National Congress of Brazil (Palácio do Congresso Nacional), Oscar
 * Niemeyer, 1958–60 — procedural, CC0-1.0.
 *
 *   bun generators/brasilia-national-congress.ts
 *
 * Writes models/brasilia-national-congress.glb (low) and
 * models/brasilia-national-congress.detail.glb.
 *
 * Scope: the long low slab with its glazed ground floor under a white roof
 * plate, the roof ramp on the Esplanada side, the upturned bowl of the
 * Chamber of Deputies and the dome of the Senate on the roof, the two
 * 28-storey towers joined by their bridge (the H), and the low link to them.
 * Not the reflecting pools, the lawns or the annexes.
 *
 * Frame: origin at the centroid of OSM way/124198934 (-47.8641536 E
 * 15.7996969 S), turned to bearing 17.8: model +y runs along the slab (the
 * Senate end), +x towards the towers and the Praça dos Três Poderes.
 *
 * Evidence
 *  - OSM (OSM API, 2026-11): way/124198934 (slab, 201.7 × 89.4 m), parts
 *    way/825499918 (roof, 11 m), 825499920 (glazed floor, 11 m), 825499922 /
 *    825499921 / 128360954 (Chamber bowl: 39.6 m at 11–16 m, 50.7 m to 20 m,
 *    62.4 m rim at 21 m), 128360953 (Senate dome, 39.6 m, 11–21 m),
 *    230362386 with 230844490/230844491 (towers, 28 levels, 44.5 × 10–11 m),
 *    429913466 (bridge, 40–50 m), 825499919 (link, 39.6 × 8.2 m).
 *  - Published (Wikipedia "National Congress of Brazil"): towers 28 storeys,
 *    about 100 m; the bowl seats the Chamber, the dome the Senate.
 *  - Photos (Wikimedia Commons):
 *    1 "Brazilian National Congress.jpg", Eurico Zimbres, CC BY-SA 2.5 —
 *      square-on from the Esplanada (west): tower gap, bridge height, bowl
 *      and dome proportions, ramp;
 *    2 "Brasilia Eixo Monumental Nat Congress Ministries from TV Tower.jpg",
 *      Cayambe, CC BY-SA 3.0 — the whole group from the west, far;
 *    3 "Congresso Nacional, Brasília-DF, Brasil.jpg", Dária Baísa, CC BY 2.0
 *      — tower glass faces and the bowl from the south-west;
 *    4 "Congresso do Brasil.jpg", P - A - S, CC BY-SA 2.0 — slab colonnade;
 *    5 "Congreso Nacional, Brasília DF, 05 2006.JPG" and "Brasilia Congresso
 *      Nacional 05 2007 221.jpg", Mario Roberto Durán Ortiz, public domain;
 *    6 "Palácio do Congresso Nacional visto do Anexo IV.jpg", Juliana
 *      Werneck, CC BY-SA 4.0 — from above, the roof plaza and the bowl's top;
 *    7 "Congresso Nacional Brasil.jpg", Leandro Ciuffo, CC BY 2.0.
 * Measured (OSM): slab plan, dome and bowl diameters and heights, tower
 *   plans and positions, bridge levels.
 * Published: tower height 100 m, 28 storeys.
 * Estimated (photo 1): tower gap 4 m (OSM's outlines leave 9.5 m; the
 *   photo shows a narrow slot), slab 10.5 m with a 1.2 m roof fascia, the
 *   ramp's line, the bowl's concave top.
 * Look-only: none.
 * Doubts: the slab's end notches are simplified.
 *
 * Ground (2026-12 fix, "sunk slightly"): Mapterhorn here is z12 only, and
 *   it reads the site as a saddle: lowest (y = 0) on the Esplanada lawn west
 *   of the slab's middle, but 6.0-8.2 m higher along both ends of the slab
 *   (`bun tools/terrain.ts grid -47.8641536 -15.7996969 140 20 --bearing
 *   17.8 --zoom 12`) and 2.4-4.6 m higher under the towers. The slab was
 *   built from y = 0, so at its ends the map's ground hid 6-8 m of the
 *   9.3 m glazed floor and the roof plate sat almost on the grass. Following
 *   STYLE ("start the facade detail at that side's real ground level"), the
 *   glazed floor now starts at SLAB_BASE = 7 m, about the ground at the
 *   slab's ends (the high side), and a plain white base, set back with the
 *   glass, runs down to y = 0 so the low middle doesn't float; the roof,
 *   bowl, dome and ramp go up with it. The towers and the link start their
 *   storeys at TOW_BASE = 3.5 m, the ground under them, with their walls
 *   run down to y = 0, so the towers keep their published 100 m above their
 *   own ground. The ramp now lands on the lawn further west (x -106, ground
 *   about 1.2 m, sides run down to y = 0) to keep it from steepening much.
 *   The link's glass, which had been drawn inside its white box, is now a
 *   glazed band under a white roof plate. Elevation stays 0: an ordinary
 *   building on a slope. If the real ground is flatter than z12 shows, the
 *   white base is the part that would be wrong.
 *
 * Flicker (2026-12 sweep): the towers' floor bands and mullions were
 *   panels 0.03-0.035 m off the glass, and the slab's floor band (detail)
 *   0.03 m off its glass; all flickered. Each is now a solid strip set into
 *   the glass and standing 0.15 m proud of it (on the towers, flush with
 *   the marble ends, its ends run into them; on the slab it wraps the
 *   corners).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { box, crect, fan, latheFlat, latheSmooth, quadN, saveLods, type Mat, type XY } from './chichen-itza-el-castillo'

const SLAB_X = 44.6, SLAB_Y = 100.8, SLAB_H = 10.5
/** Where the glazed floor starts: the map's ground at the slab's ends (see Ground). */
const SLAB_BASE = 7.0, SLAB_Z = SLAB_BASE + SLAB_H
/** Where the towers' and the link's storeys start: the ground under them. */
const TOW_BASE = 3.5, TOW_Z = TOW_BASE + 100
const BOWL: XY = [-7.9, -44.2]
const DOME: XY = [-6.6, 56.9]
const TOW_X0 = 56.5, TOW_X1 = 101, TOW_W = 11.5, TOW_Y = [13.0, 28.5]

function build(detail: boolean): Mat[] {
  const white = new Part() // painted concrete: roof plate, bowl, dome, ramp
  const marble = new Part() // the towers' white marble ends and the parapets
  const win = new Part() // glass: tower faces, the slab's glazed floor
  const roof = new Part() // the slab's roof plaza
  const frame = new Part() // pale grey: tower mullion and floor bands, slab mullions
  const twin = new Part() // the towers' glass faces

  // ---- the slab: glazed walls set back under a roof plate with a white fascia
  {
    const inset = 3.5
    const gz = SLAB_Z - 1.2
    // the plain base down to the lowest ground, in line with the glass
    white.loft([crect(0, 0, SLAB_X - inset, SLAB_Y - inset, 0), crect(0, 0, SLAB_X - inset, SLAB_Y - inset, SLAB_BASE)])
    // glazed walls
    win.loft([crect(0, 0, SLAB_X - inset, SLAB_Y - inset, SLAB_BASE), crect(0, 0, SLAB_X - inset, SLAB_Y - inset, gz)])
    // roof plate (soffit, fascia, top)
    const p0 = crect(0, 0, SLAB_X, SLAB_Y, gz), p1 = crect(0, 0, SLAB_X, SLAB_Y, SLAB_Z)
    fan(white, p0, false)
    white.loft([p0, p1])
    fan(roof, p1, true)
    // columns along the long sides, in front of the glass
    const step = detail ? 10 : 20
    for (const sx of [-1, 1]) for (let y = -SLAB_Y + 5; y <= SLAB_Y - 4.9; y += step) {
      const x = sx * (SLAB_X - 1.6)
      box(white, x - 0.35, x + 0.35, y - 0.35, y + 0.35, 0, gz)
    }
    if (detail) {
      // the floor band between the two floors: a solid strip standing 0.15 m
      // proud of the glass, wrapping the corners
      const gx = SLAB_X - inset, gy = SLAB_Y - inset, z0 = SLAB_BASE + 4.4, z1 = SLAB_BASE + 4.9
      for (const sx of [-1, 1]) box(frame, Math.min(sx * (gx - 0.05), sx * (gx + 0.15)), Math.max(sx * (gx - 0.05), sx * (gx + 0.15)), -gy - 0.15, gy + 0.15, z0, z1, true)
      for (const sy of [-1, 1]) box(frame, -gx + 0.05, gx - 0.05, Math.min(sy * (gy - 0.05), sy * (gy + 0.15)), Math.max(sy * (gy - 0.05), sy * (gy + 0.15)), z0, z1, true)
    }
  }

  // ---- the ramp from the Esplanada lawn up to the roof (photo 1)
  {
    const top: XY = [-SLAB_X, 6], foot: XY = [-106, -11], footZ = 1.2
    const d: XY = [foot[0] - top[0], foot[1] - top[1]], L = Math.hypot(d[0], d[1])
    const u: XY = [d[0] / L, d[1] / L], v: XY = [-u[1], u[0]]
    const hw = 4.5
    const P = (s: number, t: number, z: number): V3 => [top[0] + u[0] * s + v[0] * t, top[1] + u[1] * s + v[1] * t, z]
    const T = 0.8
    // deck top; the underside runs from under the roof plate to the ground at
    // the foot, so the ramp is a wedge that stands on y = 0 there
    quadN(white, P(0, -hw, SLAB_Z), P(0, hw, SLAB_Z), P(L, hw, footZ), P(L, -hw, footZ), [0, 0, 1])
    quadN(white, P(0, -hw, SLAB_Z - T), P(0, hw, SLAB_Z - T), P(L, hw, 0), P(L, -hw, 0), [0, 0, -1])
    for (const sg of [-1, 1]) quadN(white, P(0, sg * hw, SLAB_Z - T), P(0, sg * hw, SLAB_Z), P(L, sg * hw, footZ), P(L, sg * hw, 0), [v[0] * sg, v[1] * sg, 0])
    // the foot's end wall
    quadN(white, P(L, -hw, 0), P(L, -hw, footZ), P(L, hw, footZ), P(L, hw, 0), [u[0], u[1], 0])
  }

  // ---- the Chamber of Deputies' bowl (OSM: 39.6 m at 11, 50.7 at 16-20, rim 62.4 m at 21)
  {
    const z0 = SLAB_Z
    const seg = detail ? 48 : 24
    const under: XY[] = [[16.0, z0], [19.8, z0 + 1.4], [23.6, z0 + 3.4], [27.1, z0 + 6.0], [29.6, z0 + 8.6], [30.9, z0 + 10.6], [31.2, z0 + 11.3]]
    latheSmooth(white, BOWL[0], BOWL[1], under, seg)
    // rim and the concave top
    latheFlat(white, BOWL[0], BOWL[1], [[31.2, z0 + 11.3], [30.6, z0 + 11.45]], seg, 0, false)
    const top: XY[] = [[30.6, z0 + 11.45], [26, z0 + 10.2], [18, z0 + 8.9], [8, z0 + 8.2], [0.01, z0 + 8.05]].reverse() as XY[]
    // the concave top faces up: lathe from the centre outward, inverted profile
    latheSmooth(white, BOWL[0], BOWL[1], top.slice().reverse(), seg)
    // a short drum under the bowl, on the roof
    latheFlat(frame, BOWL[0], BOWL[1], [[15.5, z0], [15.5, z0 + 0.6]], seg, 0, false)
  }

  // ---- the Senate's dome (OSM: 39.6 m, 11–21 m)
  {
    const z0 = SLAB_Z
    const R = 19.8, H = 10.2
    const n = detail ? 10 : 6
    const prof: XY[] = []
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * (Math.PI / 2)
      prof.push([Math.max(0.01, R * Math.cos(a)), z0 + H * Math.sin(a)])
    }
    latheSmooth(white, DOME[0], DOME[1], prof, detail ? 48 : 24)
  }

  // ---- the low link from the slab to the towers (OSM way/825499919):
  // glazed, under a white roof plate, from the slab's base to the tower
  box(win, SLAB_X - 3.5, TOW_X0, 1.2, 40.0, 0, TOW_BASE + 5.7)
  box(white, SLAB_X, TOW_X0, 0.8, 40.4, TOW_BASE + 5.7, TOW_BASE + 6.5, true)

  // ---- the towers: marble ends, glass long faces, flat roofs, the bridge
  {
    const floors = 28
    const fh = (TOW_Z - TOW_BASE - 1.5) / floors
    for (const yc of TOW_Y) {
      const y0 = yc - TOW_W / 2, y1 = yc + TOW_W / 2
      // marble end walls (x ends) as full-height slabs; the long faces glass
      box(marble, TOW_X0, TOW_X0 + 1.2, y0, y1, 0, TOW_Z)
      box(marble, TOW_X1 - 1.2, TOW_X1, y0, y1, 0, TOW_Z)
      box(twin, TOW_X0 + 1.2, TOW_X1 - 1.2, y0 + 0.15, y1 - 0.15, 0, TOW_Z - 0.6)
      box(marble, TOW_X0, TOW_X1, y0, y1, TOW_Z - 0.6, TOW_Z)
      // floor bands every three floors and mullions on the glass faces (pale
      // lines): solid strips set into the glass and standing 0.15 m proud of
      // it, flush with the marble ends (they had been panels 0.03 m off it)
      const proud = (sy: number): [number, number] => {
        const g = sy < 0 ? y0 + 0.15 : y1 - 0.15
        return [Math.min(g - sy * 0.05, g + sy * 0.15), Math.max(g - sy * 0.05, g + sy * 0.15)]
      }
      const every = detail ? 3 : 6
      for (let f = every; f < floors; f += every) {
        const z = TOW_BASE + f * fh
        for (const sy of [-1, 1]) box(frame, TOW_X0 + 1.1, TOW_X1 - 1.1, ...proud(sy), z - 0.25, z + 0.25, true)
      }
      const nm = detail ? 8 : 4
      for (let k = 1; k < nm; k++) {
        const x = TOW_X0 + 1.2 + (k * (TOW_X1 - TOW_X0 - 2.4)) / nm
        for (const sy of [-1, 1]) box(frame, x - 0.15, x + 0.15, ...proud(sy), TOW_BASE + 0.5, TOW_Z - 0.8, true)
      }
    }
    // the bridge between them, three storeys at about 38–54 m (photo 1; OSM
    // tags 40–50 m), glazed, in a marble frame
    const gy0 = TOW_Y[0] + TOW_W / 2, gy1 = TOW_Y[1] - TOW_W / 2
    const bx0 = (TOW_X0 + TOW_X1) / 2 - 5.5, bx1 = (TOW_X0 + TOW_X1) / 2 + 5.5
    const b = TOW_BASE
    box(marble, bx0, bx1, gy0 - 0.1, gy1 + 0.1, b + 38, b + 38.8)
    box(marble, bx0, bx1, gy0 - 0.1, gy1 + 0.1, b + 53.2, b + 54)
    box(win, bx0 + 0.3, bx1 - 0.3, gy0, gy1, b + 38.8, b + 53.2)
    for (const z of [b + 43.8, b + 48.6]) box(marble, bx0 + 0.2, bx1 - 0.2, gy0 + 0.05, gy1 - 0.05, z, z + 0.5)
  }

  return [
    { part: white, material: { ...finish('congress-white', 0xf2f1ec), floodlight: (_p: V3, n: V3) => (n[2] > 0.9 ? 0.25 : 0.9) } },
    { part: marble, material: finish('congress-marble', 0xe6e4dd) },
    { part: win, material: PALETTE.window },
    { part: twin, material: windowVariant(2, 0x7d8f9c) },
    { part: roof, material: finish('congress-roof', 0xc9c8c2) },
    { part: frame, material: finish('congress-frame', 0xb9c0c4) },
  ]
}

if (import.meta.main) {
  const extras = { bearing: 17.8, osm: 'way/124198934' }
  await saveLods('brasilia-national-congress', 'National Congress of Brazil', build(false), build(true), extras, 5000)
}
