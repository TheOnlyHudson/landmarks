/**
 * Grand Palace, Bangkok: Phra Thinang Chakri Maha Prasat — procedural, CC0-1.0.
 *
 *   bun generators/bangkok-grand-palace.ts
 *
 * Writes models/bangkok-grand-palace.glb (low) and
 * models/bangkok-grand-palace.detail.glb.
 *
 * Scope: Phra Thinang Chakri Maha Prasat, the front throne hall of the
 * Grand Palace: the European body (basement, two storeys, centre pavilion,
 * wings, end pavilions) under three Thai prasat roofs with gilded spires.
 * Split from Wat Phra Kaew (bangkok-wat-phra-kaew), 200 m to the north-east
 * inside the same palace walls: one model for both would be a 300 m
 * footprint of mostly courtyards, and each needs its own budget. Not the
 * halls behind it (ways 229891966/69/96), Dusit Maha Prasat or the walls.
 *
 * Frame: origin at the centre of the front hall (OSM relation/18593471,
 * 100.4912766 E 13.7500529 N); bearing 357; front faces north. Placement wikidata Q873769 (the Grand Palace); the hall itself is Q16304974.
 *
 * Evidence
 *  - OSM (OSM API, 2026-11): relation/18593471 (87 × 13 m, centre stair
 *    projection), name and wikidata Q16304974.
 *  - Photos (Wikimedia Commons):
 *    1 "Phra Thinang Chakri Maha Prasat (II) BKK.jpg", Supanut Arunoprayote,
 *      CC BY 4.0 — face-on north elevation (11.8 px/m): storeys, bays,
 *      roof and spire heights;
 *    2 "Phra Thinang Chakri Maha Prasat (1).jpg", Radosław Botev, CC BY 3.0
 *      pl — three-quarter from the north-east;
 *    3 "Chakri Maha Prasat Hall (8418515167).jpg", Francisco Anzola, CC BY
 *      2.0; 4 "Grand Palace Bangkok, Thailand.jpg", Andy Marchand, CC BY-SA
 *      3.0 — roofs and gables.
 *  - Colours from 1 (render #ece6dc, basement #a0705a, windows dark blue,
 *    tiles orange-red with green borders, gilding), pulled to the palette.
 * Estimated from photo 1: basement 4 m, cornice 20.4 m (centre 22.4 m),
 *   end-pavilion spires 39.8 m, central spire 48 m, the eight bays per wing.
 * Simplified: columns, balustrades, pediment carving and window frames.
 * Look-only: none.
 * Doubts: the depth of the end pavilions and the rear of the roofs (no
 *   photo from the south used); the spire heights are photo estimates.
 * Fix pass (2026-12, flicker / floating / see-through sweep): the walls of
 *   the centre block, wings and end pavilions run into each other (a 10 cm
 *   slit through the building at each junction); the basement arcade sits
 *   on the basement face (it stood 0.25 m off); the three spires' feet run
 *   down through the roofs to the walls' top (they stood on open feet over
 *   the slopes); no baluster stands inside a column; the upper windows are
 *   0.85 m half-wide and the upper columns 0.28 m, so no column stands on
 *   glass; the wing roofs' eaves are flush with the cornice; the stair's
 *   risers face down the flight (they were culled), the flights are closed
 *   behind and their sloped balustrade is a solid rail; the centre block's
 *   side windows, hidden behind the wings, are dropped; the roofs' gable
 *   triangles sit flush in the roofs' open ends (`gableOffset: 0`; 4 cm
 *   proud they left a hairline slit).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { box, fan, prasatSpire, quadN, redent, saveLods, stack, thaiRoof, type Mat, type XY } from './bangkok-wat-arun'

// Plan (model frame, metres; the front hall, OSM relation/18593471, made
// symmetric): the centre pavilion, the two wings and their end pavilions.
const CX = 9.25 // centre block half-width
const CF = 7.6, CB = -6.55 // centre block front (north) and back
const WX = 43.75 // wing ends
const PX = 31.0 // end pavilions start
const WF = 6.55, WB = -6.55 // wings' front and back
const BASE = 4.0 // the rusticated basement storey (photo supanut2, 11.8 px/m)
const EAVE = 20.4 // wings' cornice
const CEAVE = 22.4 // centre block's eave

function build(detail: boolean): Mat[] {
  const white = new Part(), base = new Part(), win = new Part(), roof = new Part(), green = new Part(), gold = new Part()

  // ---------------------------------------------------------- bodies
  // Balustrade along a run parallel to x (low model: a solid parapet; detail:
  // balusters and a rail), on the edge at y, from z.
  // The front columns' x positions (see "columns and arcade"): no baluster
  // is drawn inside a column (they used to cut through them, faces 2 cm apart).
  const pitch = (PX - CX - 3.2) / 8
  const colX: number[] = [-7.0, -2.3, 2.3, 7.0]
  for (const s of [-1, 1]) {
    for (let i = 0; i <= 8; i++) colX.push(s * (CX + 1.6 + i * pitch))
    for (let i = 0; i <= 3; i++) colX.push(s * (PX + ((WX - PX) * i) / 3))
  }
  const balX = (x0: number, x1: number, y: number, z: number, skip: number[] = []) => {
    if (!detail) { box(white, x0, x1, y - 0.12, y + 0.12, z, z + 0.95); return }
    box(white, x0, x1, y - 0.16, y + 0.16, z + 0.8, z + 0.95)
    box(white, x0, x1, y - 0.14, y + 0.14, z, z + 0.15)
    const n = Math.max(1, Math.round((x1 - x0) / 0.45))
    for (let i = 0; i < n; i++) {
      const x = x0 + ((i + 0.5) * (x1 - x0)) / n
      if (skip.some((c) => Math.abs(x - c) < 0.5)) continue
      box(white, x - 0.07, x + 0.07, y - 0.07, y + 0.07, z + 0.15, z + 0.8)
    }
  }
  const TER = 1.6 // the basement terrace in front of the main floor
  const body = (x0: number, x1: number, y0: number, y1: number, zTop: number, front = true) => {
    box(base, x0 - 0.2, x1 + 0.2, y0, y1 + (front ? TER : 0.2), 0, BASE)
    // the walls run 5 cm into the neighbouring block (they used to stop 5 cm
    // short, leaving a 10 cm slit through the facade at each junction); the
    // outer ends stay 5 cm in
    box(white, x0 === -WX ? x0 + 0.05 : x0 - 0.05, x1 === WX ? x1 - 0.05 : x1 + 0.05, y0 + 0.05, y1 - 0.05, BASE, zTop)
    // cornice: a projecting band
    box(white, x0 - 0.45, x1 + 0.45, y0 - 0.45, y1 + 0.45, zTop - 0.6, zTop)
    // balcony ledge under the upper storey
    box(white, x0 - 0.3, x1 + 0.3, y0, y1 + 0.6, 13.0, 13.25)
    if (front) {
      balX(x0, x1, y1 + TER - 0.15, BASE)
      balX(x0, x1, y1 + 0.45, 13.25, colX)
    }
  }
  body(-CX, CX, CB, CF, CEAVE)
  for (const s of [-1, 1]) {
    const [a, b] = s > 0 ? [CX, PX] : [-PX, -CX]
    body(a, b, WB, WF, EAVE)
    const [c, d] = s > 0 ? [PX, WX] : [-WX, -PX]
    body(c, d, WB - 0.4, WF + 0.6, EAVE)
  }

  // ---------------------------------------------------------- windows
  // Arched windows of the upper storey and square-headed ones below, as
  // panels on the walls; the bays from photo supanut2 (2.75 m pitch).
  const arch = (y: number, nrm: number, xc: number, hw: number, z0: number, z1: number) => {
    const n: V3 = [0, nrm, 0]
    const yy = y + nrm * 0.05
    const zs = z1 - hw
    quadN(win, [xc - hw, yy, z0], [xc + hw, yy, z0], [xc + hw, yy, zs], [xc - hw, yy, zs], n)
    const seg = detail ? 8 : 3
    for (let i = 0; i < seg; i++) {
      const a0 = (Math.PI * i) / seg, a1 = (Math.PI * (i + 1)) / seg
      quadN(win, [xc, yy, zs], [xc + hw * Math.cos(a0), yy, zs + hw * Math.sin(a0)], [xc + hw * Math.cos(a1), yy, zs + hw * Math.sin(a1)], [xc, yy, zs], n)
    }
  }
  const rect = (y: number, nrm: number, xc: number, hw: number, z0: number, z1: number) => {
    const yy = y + nrm * 0.05
    quadN(win, [xc - hw, yy, z0], [xc + hw, yy, z0], [xc + hw, yy, z1], [xc - hw, yy, z1], [0, nrm, 0])
  }
  const sideRect = (x: number, nrm: number, yc: number, hw: number, z0: number, z1: number) => {
    const xx = x + nrm * 0.05
    quadN(win, [xx, yc - hw, z0], [xx, yc + hw, z0], [xx, yc + hw, z1], [xx, yc - hw, z1], [nrm, 0, 0])
  }
  for (const s of [-1, 1]) {
    // wings: 8 bays each, front and back
    for (let i = 0; i < 8; i++) {
      const xc = s * (CX + 1.6 + (i + 0.5) * ((PX - CX - 3.2) / 8))
      for (const [y, nrm] of [[WF, 1], [WB, -1]] as [number, number][]) {
        arch(y, nrm, xc, 0.85, 14.2, 18.4) // 0.85 (was 0.95): clear of the columns, which overlapped the glass
        rect(y, nrm, xc, 0.7, 8.6, 12.4)
        if (detail) rect(y, nrm, xc, 0.6, 5.6, 7.6)
      }
    }
    // end pavilions: three bays on the front and back, four on the ends
    for (let i = 0; i < 3; i++) {
      const xc = s * (PX + (WX - PX) * ((i + 0.5) / 3))
      for (const [y, nrm] of [[WF + 0.6, 1], [WB - 0.4, -1]] as [number, number][]) {
        arch(y, nrm, xc, 0.85, 14.2, 18.0)
        rect(y, nrm, xc, 0.65, 8.6, 12.2)
      }
    }
    for (let i = 0; i < 4; i++) {
      const yc = WB - 0.4 + (WF + 1.0 - WB) * ((i + 0.5) / 4)
      sideRect(s * WX, s, yc, 0.65, 14.4, 18.0)
      sideRect(s * WX, s, yc, 0.65, 8.6, 12.2)
    }
  }
  // centre block: the great arched doorways of the main floor and the
  // arched windows above, front and back
  for (const [y, nrm] of [[CF, 1], [CB, -1]] as [number, number][]) {
    for (const xc of [-4.6, 0, 4.6]) {
      arch(y, nrm, xc, xc === 0 ? 1.4 : 1.1, 6.6, xc === 0 ? 12.8 : 12.0)
      arch(y, nrm, xc, 0.9, 15.0, 19.6)
    }
  }
  // (the centre block's side windows were dropped: they lay behind the
  // wings' end walls, wholly hidden)

  // ---------------------------------------------------------- columns and arcade
  // A column order between the upper arched windows and pilasters below,
  // the basement's arcade as arched openings (photo supanut2).
  const col = (x: number, y: number, nrm: number, z0: number, z1: number, hw = 0.32) => box(base, x - hw, x + hw, nrm > 0 ? y - 0.1 : y - 0.42, nrm > 0 ? y + 0.42 : y + 0.1, z0, z1)
  for (const s of [-1, 1]) {
    for (let i = 0; i <= 8; i++) {
      const x = s * (CX + 1.6 + i * pitch)
      for (const [y, nrm] of [[WF, 1], [WB, -1]] as [number, number][]) {
        col(x, y, nrm, 13.25, EAVE - 0.6, 0.28)
        if (detail || nrm > 0) col(x, y, nrm, BASE, 13.0, 0.26)
      }
      // the arcade's openings on the basement face (they stood 0.25 m off it)
      if (i < 8) arch(WF + TER, 1, s * (CX + 1.6 + (i + 0.5) * pitch), 0.75, 0.5, 3.3)
    }
    for (let i = 0; i <= 3; i++) {
      const x = s * (PX + ((WX - PX) * i) / 3)
      col(x, WF + 0.6, 1, 13.25, EAVE - 0.6)
      if (i < 3) arch(WF + 0.6 + TER, 1, s * (PX + ((WX - PX) * (i + 0.5)) / 3), 0.75, 0.5, 3.3)
    }
  }
  for (const x of [-7.0, -2.3, 2.3, 7.0]) col(x, CF, 1, BASE, CEAVE - 0.6, 0.4)

  // ---------------------------------------------------------- wing roofs
  // Low hipped roofs in orange-red tiles with a green border (photo supanut2)
  for (const s of [-1, 1]) {
    const x0 = s > 0 ? CX : -PX, x1 = s > 0 ? PX : -CX
    const o = 0.45, ze = EAVE, zr = EAVE + 2.8 // eave flush with the cornice (0.5 left a 5 cm slit under it)
    const e: V3[] = [[x0 - o, WB - o, ze], [x1 + o, WB - o, ze], [x1 + o, WF + o, ze], [x0 - o, WF + o, ze]]
    const ym = (WB + WF) / 2
    const r0: V3 = [x0 + 3, ym, zr], r1: V3 = [x1 - 3, ym, zr]
    const t = 0.22 // border band fraction
    const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]
    const planes: [V3, V3, V3, V3][] = [[e[0], e[1], r1, r0], [e[2], e[3], r0, r1]]
    for (const [a, b, c, d] of planes) {
      const a1 = mix(a, d, t), b1 = mix(b, c, t)
      quadN(green, a, b, b1, a1, [0, a[1] < ym ? -1 : 1, 2])
      quadN(roof, a1, b1, c, d, [0, a[1] < ym ? -1 : 1, 2])
    }
    for (const [a, b, c] of [[e[1], e[2], r1], [e[3], e[0], r0]] as [V3, V3, V3][]) {
      const a1 = mix(a, c, t), b1 = mix(b, c, t)
      const nx = a[0] > (x0 + x1) / 2 ? 1 : -1
      quadN(green, a, b, b1, a1, [nx, 0, 2])
      quadN(roof, a1, b1, c, c, [nx, 0, 2])
    }
  }

  // ---------------------------------------------------------- the three prasat roofs
  // A spire's base carried down through the roofs to the body's top (the
  // spires' open feet stood 1.4–1.8 m over the slopes either side of the
  // ridge): the base ring of prasatSpire (w0 · 0.78, redented as it is)
  // from z1 down to z0.
  const spireFoot = (cx: number, cy: number, z1: number, w0: number, z0: number) =>
    stack([[z0, w0 * 0.78, gold], [z1, w0 * 0.78, gold]], (w, z) => redent(cx, cy, w, z, detail ? 1 : 0, 0.3), null)
  // gables flush with the roofs' open ends (4 cm proud left a hairline slit)
  const roofs = { field: gold, border: green, borderFrac: 0.08, gable: gold, chofa: gold, skirtField: roof, skirtBorder: green, gableOffset: 0 }
  // end pavilions: cruciform tiered roofs, gables to all four sides
  for (const s of [-1, 1]) {
    const cx = s * (PX + WX) / 2, cy = (WB - 0.4 + WF + 0.6) / 2
    const L = WF + 0.6 - (WB - 0.4), W = WX - PX
    thaiRoof({ c: [cx, cy], u: [0, 1], L, W: W * 0.95, z0: EAVE + 0.2, h: 7.4, ends: 1, endStep: 2.0, endDrop: 1.3, skirts: 2, skirtDrop: 1.0, skirtOut: 1.0, ...roofs, chofaSize: 1.3 })
    thaiRoof({ c: [cx, cy], u: [1, 0], L: W, W: L * 0.55, z0: EAVE - 0.4, h: 5.8, ends: 0, ...roofs, chofaSize: 1.2 })
    prasatSpire(gold, gold, cx, cy, EAVE + 5.6, 3.3, 4, 33.8, 39.8, detail ? 1 : 0, detail ? 10 : 6)
    spireFoot(cx, cy, EAVE + 5.6, 3.3, EAVE)
  }
  // centre: the tallest, layered gables to the front
  {
    const cy = (CF + CB) / 2
    thaiRoof({ c: [0, cy], u: [0, 1], L: CF - CB, W: 2 * CX * 0.85, z0: CEAVE + 0.2, h: 7.2, ends: 2, endStep: 2.4, endDrop: 1.2, skirts: 1, skirtDrop: 1.0, skirtOut: 1.0, ...roofs, chofaSize: 1.5 })
    thaiRoof({ c: [0, cy + 2], u: [1, 0], L: 2 * CX, W: 12, z0: CEAVE + 0.2, h: 7.2, ends: 1, endStep: 2.2, endDrop: 1.1, ...roofs, chofaSize: 1.2 })
    prasatSpire(gold, gold, 0, cy + 2, CEAVE + 6.0, 4.0, 5, 37.4, 48.0, detail ? 1 : 0, detail ? 10 : 6)
    spireFoot(0, cy + 2, CEAVE + 6.0, 4.0, CEAVE)
  }

  // ---------------------------------------------------------- the front stair
  // Two flights rising along the front from the outer ends to a landing at
  // the terrace in front of the centre pavilion, with balustrades (photo
  // supanut2: flights from about ±15.7 m to ±9.3 m).
  {
    const y0 = CF + TER, y1 = CF + TER + 2.8
    box(base, -9.3, 9.3, CF, y1, 0, BASE) // landing
    balX(-9.3, 9.3, y1 - 0.12, BASE)
    for (const s of [-1, 1]) {
      const xi = s * 9.3, xo = s * 15.7
      const n = detail ? 14 : 1
      for (let i = 0; i < n; i++) {
        const xa = xi + ((xo - xi) * i) / n, xb = xi + ((xo - xi) * (i + 1)) / n
        const ZB = 1.4 // the flights land on a stone block, the paving falls away from the hall
        const za = BASE - (BASE - ZB) * (i / n), zb = BASE - (BASE - ZB) * ((i + 1) / n)
        if (detail) {
          // the riser faces down the flight (it faced up it, culled: the
          // arcade showed through between the treads); the first is the landing's own face
          if (i > 0) quadN(white, [xa, y0, zb], [xa, y1, zb], [xa, y1, za], [xa, y0, za], [s, 0, 0])
          quadN(white, [xa, y0, zb], [xb, y0, zb], [xb, y1, zb], [xa, y1, zb], [0, 0, 1])
          quadN(base, [xa, y0, 0], [xb, y0, 0], [xb, y0, zb], [xa, y0, zb], [0, -1, 0]) // the flight's back, stepped
        } else {
          quadN(white, [xa, y0, za], [xa, y1, za], [xb, y1, zb], [xb, y0, zb], [s * 0.6, 0, 1])
          quadN(base, [xa, y0, 0], [xb, y0, 0], [xb, y0, zb], [xa, y0, za], [0, -1, 0]) // the flight's back
        }
      }
      // the flight's front cheek and its sloped balustrade
      quadN(base, [xi, y1, 0], [xo, y1, 0], [xo, y1, 1.4], [xi, y1, BASE], [0, 1, 0])
      box(base, Math.min(xo, xo + s * 1.4), Math.max(xo, xo + s * 1.4), y0, y1, 0, 1.4)
      // the sloped balustrade as a solid rail (it was one face, see-through from the stair)
      {
        const ya = y1 - 0.22, yb = y1 + 0.02, h = 0.95
        const B = (x: number, y: number, z: number): V3 => [x, y, z]
        const [p0, p1, p2, p3] = [B(xi, ya, BASE), B(xo, ya, 1.4), B(xo, yb, 1.4), B(xi, yb, BASE)]
        const up = (p: V3): V3 => [p[0], p[1], p[2] + h]
        const [q0, q1, q2, q3] = [up(p0), up(p1), up(p2), up(p3)]
        const slope: V3 = [s * (BASE - 1.4), 0, xo - xi > 0 ? xo - xi : xi - xo]
        quadN(white, p3, p2, q2, q3, [0, 1, 0])
        quadN(white, p0, p1, q1, q0, [0, -1, 0])
        quadN(white, q0, q1, q2, q3, slope)
        quadN(white, p0, p1, p2, p3, [-slope[0], 0, -slope[2]])
        quadN(white, p1, p2, q2, q1, [s, 0, 0])
        quadN(white, p0, p3, q3, q0, [-s, 0, 0])
      }
    }
  }

  return [
    { part: white, material: finish('chakri-render', 0xefe9df) },
    { part: base, material: finish('chakri-stone', 0xd5d2cb) },
    { part: win, material: PALETTE.window },
    { part: roof, material: finish('thai-roof-orange', 0xcc7559) },
    { part: green, material: finish('thai-roof-green', 0x76a083) },
    { part: gold, material: finish('thai-gilt', 0xd9b866) },
  ]
}

if (import.meta.main) {
  const extras = { bearing: 357, osm: 'relation/18593471' }
  await saveLods('bangkok-grand-palace', 'Grand Palace (Chakri Maha Prasat)', build(false), build(true), extras, 5000)
}
