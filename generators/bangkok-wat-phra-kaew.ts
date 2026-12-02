/**
 * Wat Phra Kaew (Temple of the Emerald Buddha), Grand Palace, Bangkok —
 * procedural, CC0-1.0.
 *
 *   bun generators/bangkok-wat-phra-kaew.ts
 *
 * Writes models/bangkok-wat-phra-kaew.glb (low) and
 * models/bangkok-wat-phra-kaew.detail.glb.
 *
 * Scope: the core of Wat Phra Kaew: the upper terrace with Phra Si Rattana
 * Chedi, Phra Mondop and Prasat Phra Thep Bidon; the ubosot of the Emerald
 * Buddha; Phra Wiharn Yot, Hor Phra Nak, Hor Monthian Tham, Hor Phra
 * Khanthararat; the two golden chedis; the eight prangs. Not the cloister
 * gallery or the walls (outer walls optional per the brief), the bell tower
 * or the small salas. Split from bangkok-grand-palace (see there).
 *
 * Frame: origin at Phra Mondop (OSM way/23482989 centroid, 100.4924825 E
 * 13.7516297 N); bearing 357.
 *
 * Evidence
 *  - OSM (OSM API, 2026-11): ubosot way/23482983 (60.4 × 27.5 m), chedi
 *    way/23482988 (15.7 m), mondop way/23482989, prasat way/23482990
 *    (cruciform 32 m), halls 23482985–87, prangs 23482991–98, golden chedis
 *    229771456/57, Hor Phra Khanthararat 229771451; the two dressed chedis
 *    782453388/90 on the terrace.
 *  - Photos (Wikimedia Commons):
 *    1 "The Three Chedis, Wat Phra Kaew.jpg", Supanut Arunoprayote, CC BY
 *      4.0 — chedi, mondop, prasat from the west: profiles, gold, roofs;
 *    2 "Temple of the Emerald Buddha.jpg", Nawit science, CC BY-SA 4.0 —
 *      from the north: skyline, prangs, roofs;
 *    3 "Pano view of Wat Phra Kaew (II).jpg", Supanut Arunoprayote, CC BY
 *      4.0; 4 "Wat Phra Kaew (Bangkok).jpg", AramilFeraxa, CC BY-SA 4.0.
 *  - Colours from 1 and 2: orange tile fields, green borders, gilding,
 *    pale blue-grey porcelain, white walls; pulled to the palette.
 * Measured (OSM): every footprint and position.
 * Estimated from photos: chedi 54 m (bell 15 m; the ringed spire about twice the bell, photo 1), mondop
 *   46.6 m, prasat prang 51 m, ubosot walls 10 m and ridge 25.4 m, the
 *   eight prangs 26 m, golden chedis 18 m, hall heights, terrace 2.6 m.
 * Simplified: the gallery murals, mosaics and statues; the ubosot's
 *   colonnade in the low model keeps every other pillar.
 * Ground on the map (2026-12): Mapterhorn has only z12 here (a global DEM),
 *   and it draws a 2.6 m hump over the level palace grounds, highest in the
 *   south-west (`terrain.ts check`: 2.2–2.6 m under the ubosot, 1.6–1.9 m
 *   under the upper terrace, 0–0.6 m along the eight prangs in the east).
 *   The map puts y = 0 at the lowest of it, so as first built the ubosot's
 *   1.6 m marble base sank up to 1.33 m (1661 of 4949 m² of visible tops
 *   under the ground) and the doors of Hor Phra Khanthararat and Hor Phra
 *   Nak about 1 m. Elevation stays 0 (nothing OSM leaves out under it).
 *   Instead everything stands LIFT = 1.4 m up on plain plinths that carry
 *   each building's base (terrace, walls, plinths, the prangs' and chedis'
 *   white bases) down to y = 0; where the hump is low, in the east, up to
 *   1.4 m of plain plinth shows. Heights in this file are above the plinths'
 *   tops (the courtyard). If the map gets a finer DEM here, LIFT should go
 *   back to 0.
 * Overlap: relation/10124 (the cloister roof, building=roof) and way/782453384
 *   (a small chapel) are neighbours the model touches and does not replace.
 * Look-only: none.
 * Doubts: all heights are photo estimates (no published figures used);
 *   the eight prangs' individual colours are reduced to one porcelain tone.
 * Fix pass (2026-12, flicker / floating / see-through sweep): doors and
 *   windows stand 6 cm proud (3 cm, and 2 cm on the mondop's porches,
 *   flickered); the prangs on the prasat and on Phra Wiharn Yot and the
 *   mondop's spire run down through the roofs to the walls (they floated
 *   over the slopes); every prang's spike starts inside its cob; the
 *   chedi's base and drum and the golden chedis' spires close the rings
 *   round the bells and spires above them; the terrace balustrade is a
 *   solid parapet; the roofs' gable triangles sit flush in the roofs' open
 *   ends (`gableOffset: 0`; 4 cm proud they left a hairline slit); the ubosot's pillars stop under its lowest roof skirt
 *   (they ran through both skirts); and the plinths under everything (see
 *   "Ground on the map").
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { box, fan, frame, latheFlat, latheSmooth, obox, prasatSpire, quadN, redent, saveLods, stack, thaiRoof, type Mat, type XY } from './bangkok-wat-arun'

const TERRACE = 2.6 // the upper terrace (Phra Si Rattana Chedi, Phra Mondop, Prasat Phra Thep Bidon)
const LIFT = 1.4 // the plain plinths under everything, for the map's coarse terrain (see the header)
const G = -LIFT // the plinths' foot, before the lift

function build(detail: boolean): Mat[] {
  const white = new Part() // marble terraces and white-washed walls
  const orange = new Part() // roof tile fields
  const green = new Part() // roof borders, green glass mosaic
  const gold = new Part() // gilding: the chedi, pediments, chofa, spires, pillars
  const porcelain = new Part() // porcelain-encrusted prangs (pale blue-grey)
  const shade = new Part() // doorways, colonnade depth, niches
  // gables flush with the roofs' open ends (4 cm proud left a hairline slit)
  const roofs = { field: orange, border: green, gable: gold, chofa: gold, gableOffset: 0 }
  let lastT = 0
  const sec = (name: string) => {
    const t = [white, orange, green, gold, porcelain, shade].reduce((n, q) => n + q.triangles, 0)
    if (process.env.SECTIONS) console.log((detail ? 'D ' : 'L ') + name.padEnd(20), t - lastT)
    lastT = t
  }

  /** A white-walled hall with dark doors on its ends and windows along its sides (6 cm proud: they were 3 cm and flickered), and a Thai roof. */
  const hall = (c: XY, u: XY, L: number, W: number, z0: number, wallH: number, roofH: number, o: { ends?: number; skirts?: number; doors?: number; walls?: Part } = {}) => {
    const at = frame(c, u)
    obox(o.walls ?? white, c, u, L / 2, W / 2, G, z0 + wallH) // terrace-borne halls run down to the ground inside the terrace
    for (const s of [-1, 1]) {
      const n: V3 = [u[0] * s, u[1] * s, 0]
      for (let k = 0; k < (o.doors ?? 1); k++) {
        const b = ((k + 0.5) / (o.doors ?? 1) - 0.5) * W * 0.7
        quadN(shade, at(s * (L / 2 + 0.06), b - 0.9, z0), at(s * (L / 2 + 0.06), b + 0.9, z0), at(s * (L / 2 + 0.06), b + 0.9, z0 + wallH * 0.62), at(s * (L / 2 + 0.06), b - 0.9, z0 + wallH * 0.62), n)
      }
      const v: XY = [-u[1] * s, u[0] * s]
      const m = Math.max(1, Math.round(L / 4.2))
      for (let k = 0; k < m; k++) {
        const a = ((k + 0.5) / m - 0.5) * L * 0.86
        quadN(shade, at(a - 0.6, s * (W / 2 + 0.06), z0 + wallH * 0.3), at(a + 0.6, s * (W / 2 + 0.06), z0 + wallH * 0.3), at(a + 0.6, s * (W / 2 + 0.06), z0 + wallH * 0.75), at(a - 0.6, s * (W / 2 + 0.06), z0 + wallH * 0.75), [v[0], v[1], 0])
      }
    }
    thaiRoof({ c, u, L, W, z0: z0 + wallH + 0.2, h: roofH * 1.4, ends: o.ends ?? 1, endStep: 2.4, endDrop: roofH * 0.2, skirts: o.skirts ?? 1, skirtDrop: 1.2, skirtOut: 0.9, kink: 0.06, ...roofs, chofaSize: 1.8 })
  }

  /**
   * A Khmer-style prang: redented tiers, a ribbed cob and a spike. Its white
   * base runs down to zFoot: the ground, or for a prang on a roof the top of
   * the walls under it (prangs on roofs used to stand on their open feet
   * 1.5–2 m over the slopes either side of the ridge).
   */
  const prang = (cx: number, cy: number, z0: number, w: number, h: number, body: Part, bands: Part[], zFoot = z0) => {
    const K = detail ? 2 : 0
    const ring = (ww: number, z: number) => redent(cx, cy, ww, z, K, 0.4)
    const prof: [number, number, Part][] = [[zFoot, w, white], [z0 + h * 0.06, w, white], [z0 + h * 0.06, w * 0.8, body], [z0 + h * 0.14, w * 0.74, body], [z0 + h * 0.14, w * 0.64, body], [z0 + h * 0.36, w * 0.56, body], [z0 + h * 0.36, w * 0.64, white], [z0 + h * 0.39, w * 0.64, white], [z0 + h * 0.39, w * 0.5, white]]
    const ribs = detail ? 7 : 3
    const zc0 = z0 + h * 0.39, zc1 = z0 + h * 0.88
    for (let i = 0; i < ribs; i++) {
      const t0 = i / ribs, t1 = (i + 1) / ribs
      const wa = w * 0.5 * (t0 < 0.5 ? 1 : Math.sqrt(1 - ((t0 - 0.5) / 0.5) ** 2) * 0.95 + 0.05)
      const wb = w * 0.5 * (t1 < 0.5 ? 1 : Math.sqrt(Math.max(0, 1 - ((t1 - 0.5) / 0.5) ** 2)) * 0.95 + 0.05)
      const za = zc0 + (zc1 - zc0) * t0, zb = zc0 + (zc1 - zc0) * t1
      prof.push([za, wa * 1.04, white], [zb, wb * 0.95, bands[i % bands.length]])
    }
    stack(prof, ring)
    // the spike starts a rib down, inside the cob (from the cob's tip, 0.1 m
    // across, its 0.9 m foot overhung it and floated)
    const zs = zc1 - (zc1 - zc0) / ribs
    latheFlat(gold, cx, cy, [[w * 0.1, zs], [w * 0.05, z0 + h * 0.95], [0, z0 + h]], 4, Math.PI / 4)
  }
  /** prasatSpire's foot (its base ring, w0 · 0.78 redented as it draws it) carried down from z1 to z0. */
  const spireFoot = (p: Part, cx: number, cy: number, w0: number, z0: number, z1: number) =>
    stack([[z0, w0 * 0.78, p], [z1, w0 * 0.78, p]], (w, z) => redent(cx, cy, w, z, detail ? 1 : 0, 0.3), null)

  // ------------------------------------------------------------- the upper terrace
  // Plinth under the three monuments of the upper terrace (OSM puts them on
  // one axis: chedi x −29…−13, mondop −7…7, prasat 10…43, model frame).
  {
    const r: V3[] = [[-31.5, -17.5, G], [44.5, -17.5, G], [44.5, 17.5, G], [-31.5, 17.5, G]]
    white.loft([r, r.map(([x, y]) => [x, y, TERRACE] as V3)])
    fan(white, r.map(([x, y]) => [x, y, TERRACE] as V3), true)
    if (detail) {
      // balustrade along the terrace edge: a solid parapet 0.3 m thick (it
      // was a single outward face, see-through from the terrace)
      const b = r.map(([x, y]) => [x, y, TERRACE] as V3), t = r.map(([x, y]) => [x, y, TERRACE + 0.9] as V3)
      const inset = (q: V3[]) => q.map(([x, y, z]) => [x - Math.sign(x) * 0.3, y - Math.sign(y) * 0.3, z] as V3)
      white.loft([b, t])
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; white.quad(t[i], t[j], inset(t)[j], inset(t)[i]) }
      white.loft([[...inset(b)].reverse(), [...inset(t)].reverse()])
    }
  }
  sec('terrace')

  // Phra Si Rattana Chedi: the golden bell chedi (OSM way/23482988, 15.7 m
  // across; about 40 m tall, from photo "The Three Chedis").
  {
    const cx = -21.1, cy = -0.2, z = TERRACE
    const n = detail ? 40 : 14
    latheFlat(gold, cx, cy, [[9.6, G], [9.6, z + 0.9], [9.0, z + 0.9], [9.0, z + 1.8], [8.4, z + 1.8], [8.4, z + 2.7], [6.9, z + 2.7]], n, Math.PI / n, false) // ledge under the bell's foot (it stopped at 8.0 m: an open ring round the bell)
    latheSmooth(gold, cx, cy, [[7.0, z + 2.7], [6.9, z + 4.5], [6.6, z + 8.5], [6.0, z + 12.0], [5.0, z + 14.2], [3.6, z + 15.0], [3.0, z + 15.1]], n, Math.PI / n)
    // harmika (square, with colonnettes), then the ringed spire (plong chanai)
    const sq = (h: number, zz: number): V3[] => [[cx - h, cy - h, zz], [cx + h, cy - h, zz], [cx + h, cy + h, zz], [cx - h, cy + h, zz]]
    gold.loft([sq(2.9, z + 15.0), sq(2.9, z + 16.7)])
    gold.loft([sq(2.9, z + 16.7), sq(3.2, z + 17.0)])
    fan(gold, sq(3.2, z + 17.0), true)
    if (detail) for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2
      latheFlat(white, cx + 2.3 * Math.cos(a), cy + 2.3 * Math.sin(a), [[0.16, z + 17.0], [0.16, z + 18.6]], 4, 0, false)
    }
    latheFlat(gold, cx, cy, [[2.6, z + 17.0], [2.4, z + 18.6], [2.6, z + 19.0], [2.4, z + 19.0]], n, 0, false) // closed under the spire's foot
    const rings = detail ? 26 : 9, z0 = z + 19.0, z1 = z + 46.0
    const prof: XY[] = []
    for (let i = 0; i <= rings; i++) {
      const t = i / rings, zz = z0 + (z1 - z0) * t, r = 2.5 * (1 - t) + 0.35 * t
      prof.push([r, zz])
      if (i < rings) prof.push([r * 0.86, zz + ((z1 - z0) / rings) * 0.5])
    }
    prof.push([0.22, z1 + 2.4], [0.38, z1 + 3.0], [0, z + 51.5])
    latheFlat(gold, cx, cy, prof, detail ? 16 : 6, 0)
  }
  sec('chedi')

  // Phra Mondop: square library with green glass mosaic, gilded pillars and a
  // seven-tiered spire (OSM way/23482989, 13.6 m square; about 34 m).
  {
    const cx = 0, cy = -1.4, z = TERRACE
    box(white, cx - 7.2, cx + 7.2, cy - 7.6, cy + 7.6, G, z + 1.2)
    box(green, cx - 6.0, cx + 6.0, cy - 6.4, cy + 6.4, z + 1.2, z + 9.0)
    // gilded corner pillars and porches
    for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) box(gold, cx + sx * 6.6 - 0.6, cx + sx * 6.6 + 0.6, cy + sy * 7.0 - 0.6, cy + sy * 7.0 + 0.6, z + 1.2, z + 9.3)
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const c: XY = [cx + dx * 6.4, cy + dy * 6.8]
      obox(gold, c, [dx || 1, dy] as XY, dx ? 0.5 : 2.4, dx ? 2.4 : 0.5, z + 1.2, z + 7.6)
      const f = 0.56 // the door 6 cm proud of the porch (it was 2 cm and flickered)
      quadN(shade, [c[0] + dx * f - dy * 1.2, c[1] + dy * f + dx * 1.2, z + 1.4], [c[0] + dx * f + dy * 1.2, c[1] + dy * f - dx * 1.2, z + 1.4], [c[0] + dx * f + dy * 1.2, c[1] + dy * f - dx * 1.2, z + 5.6], [c[0] + dx * f - dy * 1.2, c[1] + dy * f + dx * 1.2, z + 5.6], [dx, dy, 0])
    }
    thaiRoof({ c: [cx, cy], u: [0, 1], L: 13.0, W: 11.0, z0: z + 9.2, h: 4.2, ends: 0, skirts: 1, skirtDrop: 0.8, skirtOut: 0.8, ...roofs, field: green, chofaSize: 0.9 })
    thaiRoof({ c: [cx, cy], u: [1, 0], L: 12.0, W: 11.0, z0: z + 9.2, h: 4.2, ends: 0, ...roofs, field: green, chofaSize: 0.9 })
    prasatSpire(green, gold, cx, cy, z + 12.4, 4.6, detail ? 7 : 5, z + 27.0, z + 44.0, detail ? 1 : 0, detail ? 10 : 6)
    spireFoot(green, cx, cy, 4.6, z + 9.0, z + 12.4) // down through the roofs to the walls' top (it floated over the slopes)
  }
  sec('mondop')

  // Prasat Phra Thep Bidon: cruciform royal pantheon with tiered roofs and a
  // porcelain prang over the crossing (OSM way/23482990, 32 × 32 m).
  {
    const cx = 26.6, cy = 0.0, z = TERRACE
    hall([cx, cy], [1, 0], 30.0, 11.0, z, 8.0, 6.4, { ends: 1, skirts: 1, doors: 1 })
    hall([cx, cy], [0, 1], 30.0, 11.0, z, 8.0, 6.4, { ends: 1, skirts: 1, doors: 1 })
    prang(cx, cy, z + 12.4, 4.4, 36.0, white, [green, white], z + 8.0)
  }
  sec('prasat')

  // The ubosot of the Emerald Buddha: hall in a gilded colonnade on a white
  // base, three telescoped roof tiers and two skirts (OSM way/23482983,
  // 60.4 × 27.5 m incl. the colonnade).
  {
    const c: XY = [10.7, -50.6], u: XY = [1, 0]
    obox(white, c, u, 30.2, 13.75, G, 1.6)
    obox(gold, c, u, 26.0, 9.6, 1.6, 10.2) // mosaic walls of the hall: gilt and glass
    // the colonnade: gilded square pillars round the hall
    const at = frame(c, u)
    const pillars: XY[] = []
    for (let k = 0; k <= 16; k++) for (const s of [-1, 1]) pillars.push([-28.6 + (57.2 * k) / 16, s * 12.2])
    for (let k = 1; k < 6; k++) for (const s of [-1, 1]) pillars.push([s * 28.6, -12.2 + (24.4 * k) / 6])
    for (const [a, b] of pillars) {
      const p = at(a, b, 0)
      // up to the underside of the lowest roof skirt (to 10.0 m they ran
      // through both skirts and stood out above them)
      if (detail || (Math.round(a * 10) % 2 === 0)) box(gold, p[0] - 0.5, p[0] + 0.5, p[1] - 0.5, p[1] + 0.5, 1.6, 8.1)
    }
    // the dark hall wall seen between the pillars
    for (const s of [-1, 1]) {
      quadN(shade, at(-26, s * 9.65, 1.6), at(26, s * 9.65, 1.6), at(26, s * 9.65, 8.4), at(-26, s * 9.65, 8.4), [0, s, 0])
      quadN(shade, at(s * 26.05, -9.6, 1.6), at(s * 26.05, 9.6, 1.6), at(s * 26.05, 9.6, 8.4), at(s * 26.05, -9.6, 8.4), [s, 0, 0])
    }
    thaiRoof({ c, u, L: 52.0, W: 20.0, z0: 10.4, h: 15.0, ends: 2, endStep: 3.2, endDrop: 2.2, skirts: 2, skirtDrop: 1.3, skirtOut: 1.4, kink: 0.06, ...roofs, chofaSize: 2.4 })
  }
  sec('ubosot')

  // Other halls of the compound
  hall([3.0, 37.4], [0, 1], 18.5, 6.6, 0, 6.5, 5.0, { ends: 0 }) // Phra Wiharn Yot (cruciform)
  hall([3.0, 37.4], [1, 0], 12.0, 6.6, 0, 6.5, 5.0, { ends: 0 })
  prang(3.0, 37.4, 11.0, 2.4, 13.0, porcelain, [porcelain, green], 6.5)
  hall([-27.0, 44.0], [1, 0], 24.0, 11.0, 0, 6.0, 5.4) // Hor Phra Nak
  hall([33.9, 41.3], [1, 0], 33.0, 18.0, 0, 7.0, 7.6, { ends: 2 }) // Hor Monthian Tham
  hall([57.7, -70.0], [0, 1], 13.0, 8.8, 0, 6.0, 5.4) // Hor Phra Khanthararat
  sec('halls')

  // The two golden chedis held up by yaksha, east of the Prasat (OSM
  // 229771456, 229771457: 9.5 m across)
  for (const [cx, cy] of [[48.1, -14.9], [46.7, 17.9]]) {
    const n = detail ? 24 : 10
    stack([[G, 4.7, white], [1.4, 4.7, white], [1.4, 4.2, gold], [3.4, 4.0, gold], [3.4, 3.5, gold], [4.6, 3.3, gold]], (w, z) => redent(cx, cy, w, z, detail ? 3 : 1, 0.45))
    latheSmooth(gold, cx, cy, [[3.0, 4.6], [3.0, 5.6], [2.7, 7.6], [2.0, 9.0], [1.3, 9.4]], n, 0)
    // from a ledge over the bell's open top (r 1.3 m; the spire's 1.0 m foot left a ring open and floated)
    latheFlat(gold, cx, cy, [[1.35, 9.4], [1.0, 9.4], [0.8, 10.4], [0.6, 12.5], [0.15, 16.8], [0, 18.0]], n > 12 ? 12 : 6, 0)
  }
  sec('golden chedis')

  // The eight prangs (Phra Atthamaha Chedi) along the east side, porcelain in
  // different colours (OSM 23482991–98: 9.2 m across; about 20 m tall).
  {
    const pr: XY[] = [[64.9, 49.1], [66.7, 29.5], [66.6, 11.5], [68.8, -7.8], [71.8, -24.9], [73.5, -42.9], [76.1, -57.1], [77.9, -75.7]]
    pr.forEach(([x, y], i) => prang(x, y, 0, 4.5, 26.0, porcelain, i % 2 ? [white, porcelain] : [porcelain, white], G))
  }
  sec('prangs')

  // stand it all LIFT up: the plinths' feet (built at G = -LIFT) go to y = 0
  for (const p of [white, orange, green, gold, porcelain, shade]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT

  const flood = (_p: V3, n: V3) => 0.85 - Math.max(0, n[2]) * 0.4
  return [
    { part: white, material: { ...finish('wpk-white', 0xefe9df), floodlight: flood } },
    { part: orange, material: finish('thai-roof-orange', 0xcc7559) },
    { part: green, material: finish('thai-roof-green', 0x76a083) },
    { part: gold, material: { ...finish('thai-gilt', 0xd9b866), floodlight: flood } },
    { part: porcelain, material: { ...finish('wpk-porcelain', 0xaec0c8), floodlight: flood } },
    { part: shade, material: finish('wpk-shade', 0x6f6a64) },
  ]
}

if (import.meta.main) {
  const extras = { bearing: 357, osm: 'way/23482983' }
  await saveLods('bangkok-wat-phra-kaew', 'Wat Phra Kaew', build(false), build(true), extras, 6500)
}
