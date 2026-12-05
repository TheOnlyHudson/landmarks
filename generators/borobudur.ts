/**
 * Borobudur, Magelang, Central Java — procedural, CC0-1.0.
 *
 *   bun generators/borobudur.ts
 *
 * Writes models/borobudur.glb (low) and models/borobudur.detail.glb.
 *
 * Scope: the monument: six square levels with redented corners, stair
 * bastions, galleries and stupa-crowned balustrades, the three circular
 * terraces with 72 perforated stupas, and the main stupa. Not the park,
 * the hill or the nearby candis.
 *
 * Frame: origin at the main stupa's centre (OSM relation/22176018, 110.2038177
 * E 7.6079389 S); bearing 0 (OSM outlines run within a degree of north).
 *
 * Evidence
 *  - OSM (OSM API, 2026-11): levels relations 22176009–22176018 (widths 126,
 *    98, 90, 81, 75, 60 m; circles 52, 40, 27 m; heights 4–34 m), main stupa
 *    way/888702914, the 72 stupas ways 1582232525–769 (rings at 24.3,
 *    17.6 and 11.3 m).
 *  - Published (Wikipedia, UNESCO): base 123 m square, 35 m tall (42 m
 *    before the main spire was lost), 72 perforated stupas (32/24/16),
 *    about 1,472 small stupas and 504 Buddha niches on the balustrades.
 *  - Photos (Wikimedia Commons):
 *    1 "Borobudur-Nothwest-view.jpg", Gunawan Kartapranata, public domain;
 *    2 "Borobudur, Java, Indonesia, 20220817 1013 8738.jpg", Jakub Hałun,
 *      CC BY-SA 4.0 — side elevation and silhouette;
 *    3 "Borobudur Magelang.jpg", Zaenulihsan91, CC BY-SA 4.0 — aerial;
 *    4 "Panoramic views of Borobudur.jpg", unknown, CC0 — aerial from the
 *      south: plan, bastions, stair, circles;
 *    5 "Borobudur-Temple-Park Indonesia Stupas-of-Borobudur-01.jpg", CEphoto,
 *      Uwe Aranas, CC BY-SA 3.0, and "Borobudur Indonesia 13.jpg", Philip
 *      Nalangan, CC BY 4.0 — the perforated stupas (diamond and square
 *      openings, harmika, spire).
 *  - Andesite sampled from 2 and 5 (#4d4b48–#6b6660), pulled light.
 * Measured (OSM): level widths (made symmetric, base 114 m + bastions),
 *   circle radii, stupa rings.
 * Estimated: level heights 3.6 m each (top square level 2.6 m) with 2.3 m balustrades (OSM heights
 *   checked against photos 1 and 2), the redent steps, the stupas' 4.9 m
 *   height, the main stupa (bell 11.2 m across, top 35.5 m).
 * Simplified: reliefs and Buddha figures are left out; the balustrade niches
 *   and pinnacles and the lattice openings are in the detail model only
 *   (the low model keeps pinnacles every 6.6 m and solid bells).
 * Ground on the map (2026-12): Mapterhorn has only z12 here (a global DEM,
 *   tens of metres a pixel), which blurs the 35 m monument and its hill into
 *   one hump, 27 m over the ground 90 m out (`terrain.ts grid`, --zoom 12).
 *   The map fills the terrain under the footprint from the ground just
 *   outside it, and that ring is still the hump's flank: tilted, about 5.4 m
 *   above the map's lowest ground along the north wall (x -30..-10), 2 m on
 *   the south and east, 0-3.4 m on the west. The real foot stands on a
 *   level lawn (photos 1, 3, 4), so the tilt is the DEM's, not the site's.
 *   As first built (base on y = 0) the foot sank on the north: 514 of
 *   3049 m² of visible tops under the drawn ground, its top (3.6 m) up to
 *   1.4 m down. Elevation stays 0 (nothing OSM leaves out under it). As for
 *   the Havana Capitolio, the walls run down to the lowest ground instead:
 *   the whole monument stands LIFT = 5.5 m up on a plain plinth (the foot's
 *   plinth moulding carried down to y = 0), so the foot's moulding starts
 *   above the drawn ground on every side (5.4 m at worst, north), and the
 *   foot's four flights start at y = 0 and climb the plinth at the same
 *   pitch (8.6 m out from the bastions, where they were 3.4 m). On the
 *   south, east and west the plinth shows as a taller plain base, up to
 *   5.5 m at the east and south corners. Heights below are above the
 *   foot's base, so the spire tip is 35.5 m over the plinth, 41 m over
 *   y = 0. If the map gets a finer DEM here, LIFT should go back to 0.
 * Loose and stacked faces (2026-12): the balustrade niches stood 0.52 m
 *   off the wall (176 floating panels in the detail model), now 0.06 m off.
 *   The gateway openings were 0.02 m off their blocks, now 0.06 m. The
 *   perforated stupas' openings stood 0.04 m off the bell, less across its
 *   facets' creases, and flickered; each is now fitted to the faceted bell
 *   and pushed out until no point is within 0.07 m radially (`shell`). The
 *   top risers of the foot's and the top square level's flights shared the
 *   cornice's face (0.04 m apart): in the detail model those flights now
 *   land on the cornice's face, 0.25 m further out.
 * Look-only: none.
 * Doubts: individual level heights (the published total is followed);
 *   OSM's base outline (126 m) is wider than the published 123 m.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { fan, latheFlat, latheSmooth, quadN, saveLods, triN, type Mat, type XY } from './bangkok-wat-arun'

/**
 * A square level's plan in one octant, from the +x axis to the diagonal:
 * a stair bastion of half-width b projecting p at the side's centre, the
 * straight side, then k redents of `step` at the corner. Every level uses
 * the same structure, so rings of different levels pair point for point.
 */
function octant(w: number, p: number, b: number, k: number, step: number): XY[] {
  const y0 = w - 2 * k * step // where the corner redents start
  const o: XY[] = [[w + p, 0], [w + p, b], [w, b], [w, y0]]
  for (let j = 1; j <= k; j++) o.push([w - j * step, y0 + (j - 1) * step], [w - j * step, y0 + j * step])
  return o
}

/** Mirror an octant (axis to diagonal) into a closed CCW ring at height z. */
function ring8(oct: XY[], z: number): V3[] {
  const q: XY[] = [...oct, ...oct.slice(0, -1).reverse().map(([x, y]) => [y, x] as XY)]
  const quad = q.slice(0, -1)
  const out: V3[] = []
  for (let r = 0; r < 4; r++) for (const [x, y] of quad) out.push([...(r === 0 ? [x, y] : r === 1 ? [-y, x] : r === 2 ? [-x, -y] : [y, -x]), z] as V3)
  return out
}

/** Quads between two rings of equal length at the same z (an annulus), facing up. */
function annulus(p: Part, outer: V3[], inner: V3[]) {
  for (let i = 0; i < outer.length; i++) {
    const j = (i + 1) % outer.length
    p.quad(outer[i], outer[j], inner[j], inner[i])
  }
}

/** Points along the straight runs of a ring, every `step`, at least `end` from the run's ends. */
function along(r: V3[], step: number, end: number, minLen = 4): [V3, XY][] {
  const out: [V3, XY][] = []
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < minLen) continue
    const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
    const m = Math.max(1, Math.floor((L - 2 * end) / step) + 1)
    const span = (m - 1) * step
    for (let k = 0; k < m; k++) {
      const s = (L - span) / 2 + k * step
      out.push([[a[0] + u[0] * s, a[1] + u[1] * s, a[2]], n])
    }
  }
  return out
}

// Levels: [top z, half-width]. OSM relations 22176009–22176018 (heights 4,
// 7, 11, 14, 17, 20 for the six square levels; 22, 24, 26 for the circular
// terraces; widths from their outlines, made symmetric), checked against the
// published 123 m base and 35 m height.
const SQUARE: [number, number][] = [[3.6, 57.0], [7.2, 50.0], [10.8, 46.0], [14.4, 42.3], [18.0, 38.6], [20.6, 31.0]]
const CIRC: [number, number][] = [[22.0, 26.0], [23.4, 20.0], [24.8, 13.6]]
const RINGS: [number, number, boolean][] = [[24.3, 32, false], [17.6, 24, false], [11.3, 16, true]] // radius, count, square openings
const BAL = 2.3 // balustrade height above each gallery floor
const LIFT = 5.5 // the plain plinth under the foot, for the map's coarse terrain (see the header)
const TOP = 35.5 // spire tip; the published 35 m is to the restored stub's top, 42 m before the chattra was lost

/**
 * Radius of a lathe's faceted surface (n sides, first corner at angle a0) in
 * direction th at height z, the profile read piecewise linear.
 */
function shell(prof: XY[], n: number, a0: number, th: number, z: number): number {
  let r = prof[prof.length - 1][0]
  for (let k = 0; k < prof.length - 1; k++) {
    const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
    if (z >= z0 && z <= z1) { r = r0 + ((r1 - r0) * (z - z0)) / (z1 - z0 || 1); break }
  }
  const seg = (Math.PI * 2) / n
  const d = ((((th - a0) % seg) + seg) % seg) - seg / 2
  return (r * Math.cos(seg / 2)) / Math.cos(d)
}

function build(detail: boolean): Mat[] {
  const stone = new Part() // andesite walls
  const dark = new Part() // shaded stone: stairs, niches, lattice openings
  const floor = new Part() // walking surfaces and copings, lit from above
  const bell = new Part() // the stupas (a touch lighter: cleaned stone)
  const SEGB = detail ? 10 : 5
  let lastT = 0
  const sec = (name: string) => {
    const t = [stone, dark, floor, bell].reduce((n, q) => n + q.triangles, 0)
    if (process.env.SECTIONS) console.log((detail ? 'D ' : 'L ') + name.padEnd(20), t - lastT)
    lastT = t
  }

  const K = detail ? 4 : 2
  // stair bastion: half-width and projection per level
  const plan = (i: number, inset = 0) => {
    const [, w] = SQUARE[i]
    const p = i === 0 ? 4.5 : 3.0, b = i === 0 ? 11 : 8.5
    return octant(w - inset, p, b - inset * 0.0, K, i === 0 ? 3.2 : 2.6)
  }

  // ------------------------------------------------------------- square levels
  let z0 = 0
  for (let i = 0; i < SQUARE.length; i++) {
    const [z1] = SQUARE[i]
    const hasBal = i >= 1 && i <= 4
    const zTop = hasBal ? z1 + BAL : z1
    const outer = (z: number) => ring8(plan(i), z)
    // the wall: a plinth moulding at the foot, the riser, a cornice
    if (detail) {
      const lo = outer(z0), m1 = ring8(plan(i, -0.35), z0 + 0.7), m1b = ring8(plan(i, 0), z0 + 0.7)
      // the foot's plinth moulding runs on down as the plain LIFT plinth
      stone.loft([ring8(plan(i, -0.35), i === 0 ? -LIFT : z0), m1])
      annulus(floor, m1, m1b)
      void lo
      stone.loft([m1b, outer(zTop - 0.45)])
      const c0 = ring8(plan(i, -0.25), zTop - 0.45)
      // cornice: step out and up
      for (let k = 0; k < c0.length; k++) {
        const l = (k + 1) % c0.length
        const a = outer(zTop - 0.45)
        stone.quad(a[k], a[l], c0[l], c0[k])
      }
      stone.loft([c0, ring8(plan(i, -0.25), zTop)])
    } else stone.loft([outer(i === 0 ? -LIFT : z0), outer(zTop)])
    // top: balustrade coping and the gallery floor up to the next level
    const edge = detail ? ring8(plan(i, -0.25), zTop) : outer(zTop)
    if (hasBal && !detail) {
      annulus(floor, edge, ring8(plan(i + 1, 0), zTop))
    } else if (hasBal) {
      const inner = ring8(plan(i, 1.0), zTop)
      annulus(floor, edge, inner)
      const innerLo = ring8(plan(i, 1.0), z1)
      // inner face of the balustrade, facing the gallery
      stone.loft([innerLo.slice().reverse(), inner.slice().reverse()])
      annulus(floor, innerLo, ring8(plan(i + 1, 0), z1))
    } else if (i < SQUARE.length - 1) annulus(floor, edge, ring8(plan(i + 1, 0), z1))
    else fan(floor, edge, true, [0, 0, z1])
    z0 = z1
  }
  sec('square levels')

  // stairs: one straight flight per level at each side's centre, from the
  // level below's floor up the bastion face, with the gateway on top
  for (let f = 0; f < 4; f++) {
    const u: XY = [[1, 0], [0, 1], [-1, 0], [0, -1]][f] as XY
    const v: XY = [-u[1], u[0]]
    const at = (a: number, b: number, z: number): V3 => [u[0] * a + v[0] * b, u[1] * a + v[1] * b, z]
    let zb = -LIFT // the foot's flight climbs the plinth too, from the map's lowest ground
    for (let i = 0; i < SQUARE.length; i++) {
      const [zt, w] = SQUARE[i]
      // in the detail model, levels without a balustrade end in a cornice
      // 0.25 m proud: the flight lands on its face, so the top risers don't
      // share it
      const face = w + (i === 0 ? 4.5 : 3.0) + (detail && (i === 0 || i === SQUARE.length - 1) ? 0.25 : 0)
      const run = (zt - zb) * 0.95
      const hw = 1.7
      const outN: V3 = [u[0], u[1], 0]
      // treads as a sloped surface (or steps), cheeks as triangles
      if (detail) {
        const n = Math.max(4, Math.round((zt - zb) / 0.22))
        for (let s = 0; s < n; s++) {
          const a0 = face + run * (1 - s / n), a1 = face + run * (1 - (s + 1) / n)
          const za = zb + ((zt - zb) * s) / n, zc = zb + ((zt - zb) * (s + 1)) / n
          quadN(dark, at(a0, -hw, za), at(a0, hw, za), at(a0, hw, zc), at(a0, -hw, zc), outN)
          quadN(floor, at(a0, -hw, zc), at(a0, hw, zc), at(a1, hw, zc), at(a1, -hw, zc), [0, 0, 1])
        }
      } else quadN(dark, at(face + run, -hw, zb), at(face + run, hw, zb), at(face, hw, zt), at(face, -hw, zt), [u[0], u[1], 1])
      for (const sb of [-1, 1]) {
        const b = sb * (hw + 0.6)
        const nb = [v[0] * sb, v[1] * sb, 0] as V3
        triN(stone, at(face + run + 0.6, b, zb), at(face, b, zt + 0.6), at(face, b, zb), nb)
        quadN(stone, at(face + run + 0.6, sb * hw, zb), at(face + run + 0.6, b, zb), at(face, b, zt + 0.6), at(face, sb * hw, zt + 0.6), [u[0], u[1], 1])
        triN(stone, at(face + run + 0.6, sb * hw, zb), at(face, sb * hw, zt + 0.6), at(face, sb * hw, zb), [-nb[0], -nb[1], 0])
      }
      // gateway over the top of each flight on the galleries: a block with a dark opening
      if (i >= 1 && i <= 4) {
        const g0 = face - 0.2, g1 = face - 1.4, zg = zt, H = BAL + 2.6
        const ring: V3[] = [at(g0, -2.6, zg), at(g0, 2.6, zg), at(g1, 2.6, zg), at(g1, -2.6, zg)]
        const cc = (r: V3[]) => ((r[1][0] - r[0][0]) * (r[2][1] - r[0][1]) - (r[1][1] - r[0][1]) * (r[2][0] - r[0][0]) > 0 ? r : [...r].reverse())
        const R = cc(ring), T = R.map(([x, y]) => [x, y, zg + H] as V3)
        stone.loft([R, T])
        // a stepped pyramidal top
        const T2 = R.map(([x, y]) => [x * 0.985 + 0, y * 0.985, zg + H] as V3)
        void T2
        const apex: V3 = [...at((g0 + g1) / 2, 0, zg + H + 1.6).slice(0, 2), zg + H + 1.6] as V3
        fan(stone, T, true, apex)
        quadN(dark, at(g0 + 0.06, 1.0, zg), at(g0 + 0.06, -1.0, zg), at(g0 + 0.06, -1.0, zg + 2.4), at(g0 + 0.06, 1.0, zg + 2.4), outN)
      }
      zb = zt
    }
  }
  sec('stairs')

  // balustrade ornament: Buddha niches with stupa-roofed tops on the outer
  // face, small stupas along the coping (detail model only)
  {
    for (let i = 1; i <= 4; i++) {
      const [z1] = SQUARE[i]
      const zTop = z1 + BAL
      const r = ring8(plan(i, -0.25), zTop)
      for (const [p, n] of along(r, detail ? 3.7 : 6.6, 1.4, 3)) {
        const [x, y] = p
        // skip the stair gateways
        if (Math.min(Math.abs(x), Math.abs(y)) < 3.6) continue
        if (!detail) {
          latheFlat(stone, x - n[0] * 0.5, y - n[1] * 0.5, [[0.6, zTop], [0, zTop + 1.9]], 4, Math.PI / 4, false)
          continue
        }
        latheFlat(stone, x - n[0] * 0.5, y - n[1] * 0.5, [[0.55, zTop], [0.55, zTop + 0.4], [0.42, zTop + 0.9], [0.12, zTop + 1.4], [0, zTop + 1.9]], 4, Math.PI / 4)
        const t: XY = [-n[1], n[0]]
        const P = (s: number, z: number): V3 => [x - n[0] * 0.19 + t[0] * s, y - n[1] * 0.19 + t[1] * s, z]
        quadN(dark, P(-0.5, z1 + 0.5), P(0.5, z1 + 0.5), P(0.5, z1 + 1.55), P(-0.5, z1 + 1.55), [n[0], n[1], 0])
      }
      // relief panels' frames on the main wall of the level above (the gallery's inner wall): shade bands
    }
  }
  sec('balustrades')

  // ------------------------------------------------------------- circular terraces
  {
    let zb = SQUARE[SQUARE.length - 1][0]
    const n = detail ? 48 : 24
    for (const [zt, r] of CIRC) {
      latheFlat(stone, 0, 0, [[r, zb], [r, zt - 0.35]], n, 0, false)
      latheFlat(floor, 0, 0, [[r, zt - 0.35], [r + 0.2, zt - 0.2], [r + 0.2, zt], [r - 0.4, zt]], n, 0, false)
      zb = zt
    }
    // floors between the circles, and under the main stupa
    for (let i = 0; i < CIRC.length; i++) {
      const [zt, r] = CIRC[i]
      const rIn = i < CIRC.length - 1 ? CIRC[i + 1][1] : 0.01
      latheFlat(floor, 0, 0, [[r - 0.4, zt], [rIn, zt]], n, 0, false)
    }
  }
  sec('circular terraces')

  // ------------------------------------------------------------- the perforated stupas
  // 32 + 24 + 16 on the three circles (OSM: rings at 24.3, 17.6 and 11.3 m),
  // bells with diamond openings (square on the top circle), a cubic harmika
  // and an octagonal spire, about 4.9 m tall (photos ce01, ce14, nal13).
  RINGS.forEach(([R, count, square], ri) => {
    const z0 = CIRC[ri][0]
    for (let k = 0; k < count; k++) {
      const a = (k / count) * Math.PI * 2 + Math.PI / count
      const x = R * Math.cos(a), y = R * Math.sin(a)
      const s = 1.0
      // double lotus cushion and bell
      const prof: XY[] = detail
        ? [[1.95, z0], [2.05, z0 + 0.3], [1.95, z0 + 0.55], [2.0, z0 + 0.85], [1.9, z0 + 1.0], [1.85, z0 + 1.6], [1.7, z0 + 2.3], [1.35, z0 + 2.9], [0.8, z0 + 3.3], [0.35, z0 + 3.45]]
        : [[2.0, z0], [1.75, z0 + 2.2], [0.35, z0 + 3.5]]
      latheSmooth(bell, x, y, prof, SEGB, a)
      if (!detail) {
        latheFlat(bell, x, y, [[0.4, z0 + 3.45], [0, z0 + 4.9]], 3, a)
        continue
      }
      // harmika (square) and spire (octagonal)
      const hz = z0 + 3.45 * s
      const sq = (h: number, z: number): V3[] => [[x - h, y - h, z], [x + h, y - h, z], [x + h, y + h, z], [x - h, y + h, z]]
      bell.loft([sq(0.42, hz - 0.1), sq(0.42, hz + 0.55)])
      bell.loft([sq(0.42, hz + 0.55), sq(0.5, hz + 0.62)])
      fan(bell, sq(0.5, hz + 0.62), true)
      latheFlat(bell, x, y, [[0.28, hz + 0.62], [0.2, hz + 1.1], [0.05, hz + 1.45]], detail ? 8 : 4, Math.PI / 8)
      // openings: two rows round the bell, drawn as dark flush shapes
      if (detail) {
        const rows: [number, number, number, number][] = square ? [[z0 + 1.3, z0 + 1.95, 1.88, 8], [z0 + 2.15, z0 + 2.65, 1.6, 8]] : [[z0 + 1.15, z0 + 2.0, 1.88, 10], [z0 + 2.15, z0 + 2.75, 1.55, 8]]
        rows.forEach(([za, zc, rr, m], row) => {
          for (let j = 0; j < m; j++) {
            const t = a + ((j + (row ? 0.5 : 0)) / m) * Math.PI * 2
            const c = Math.cos(t), sn = Math.sin(t)
            const zm = (za + zc) / 2, hw = square ? 0.22 : 0.27, hh = (zc - za) / 2
            // Each corner stands out from the faceted bell at its own angle
            // and height, then the whole shape is pushed out until no point
            // of it is within 0.07 m (radially; about 0.06 m square to the
            // sloping bell) of the facets and their creases. It stood 0.04 m
            // off, less across the creases, and flickered.
            const corners: XY[] = square ? [[-hw, zm - hh], [hw, zm - hh], [hw, zm + hh], [-hw, zm + hh]] : [[0, zm - hh], [hw, zm], [0, zm + hh], [-hw, zm]]
            const P = ([dt, z]: XY, e: number): V3 => {
              const th = t + dt / rr, rp = shell(prof, SEGB, a, th, z) + 0.07 + e
              return [x + Math.cos(th) * rp, y + Math.sin(th) * rp, z]
            }
            let e = 0
            for (let it = 0; it < 4; it++) {
              const q = corners.map((k) => P(k, e))
              let worst = Infinity
              for (const [A, B, C] of [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]) for (let u = 0; u <= 6; u++) for (let v = 0; u + v <= 6; v++) {
                const w0 = 1 - (u + v) / 6, w1 = u / 6, w2 = v / 6
                const px = A[0] * w0 + B[0] * w1 + C[0] * w2 - x, py = A[1] * w0 + B[1] * w1 + C[1] * w2 - y, pz = A[2] * w0 + B[2] * w1 + C[2] * w2
                worst = Math.min(worst, Math.hypot(px, py) - shell(prof, SEGB, a, Math.atan2(py, px), pz))
              }
              if (worst >= 0.0699) break
              e += 0.07 - worst
            }
            const q = corners.map((k) => P(k, e))
            quadN(dark, q[0], q[1], q[2], q[3], [c, sn, 0.3])
          }
        })
      }
    }
  })
  sec('perforated stupas')

  // ------------------------------------------------------------- the main stupa
  {
    const z0 = CIRC[CIRC.length - 1][0]
    const seg = detail ? 40 : 20
    latheFlat(stone, 0, 0, [[8.9, z0], [8.9, z0 + 0.8], [7.6, z0 + 0.8], [7.6, z0 + 1.6], [6.3, z0 + 1.6], [6.3, z0 + 2.4], [5.6, z0 + 2.4]], seg, 0, false)
    latheSmooth(bell, 0, 0, [[5.6, z0 + 2.4], [5.5, z0 + 3.4], [5.2, z0 + 5.0], [4.4, z0 + 6.6], [3.0, z0 + 7.7], [1.1, z0 + 8.1]], seg, 0)
    // harmika: a square block, then the octagonal spire (restored stub)
    const hz = z0 + 8.0
    const sq = (h: number, z: number): V3[] => [[-h, -h, z], [h, -h, z], [h, h, z], [-h, h, z]]
    bell.loft([sq(1.1, hz), sq(1.1, hz + 1.1)])
    bell.loft([sq(1.1, hz + 1.1), sq(1.3, hz + 1.3)])
    fan(bell, sq(1.3, hz + 1.3), true)
    latheFlat(bell, 0, 0, [[0.7, hz + 1.3], [0.55, hz + 2.0], [0.3, TOP - 0.3], [0, TOP]], 8, Math.PI / 8)
  }
  sec('main stupa')

  // stand it all LIFT up: the plinth's foot (built at -LIFT) goes to y = 0
  for (const p of [stone, dark, floor, bell]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT

  return [
    { part: stone, material: finish('borobudur-andesite', 0x8c877f) },
    { part: floor, material: finish('borobudur-andesite-top', 0x9b958b) },
    { part: bell, material: finish('borobudur-stupa', 0x99948b) },
    { part: dark, material: finish('borobudur-shade', 0x5f5c57) },
  ]
}

if (import.meta.main) {
  const extras = { bearing: 0, osm: 'relation/22176009' }
  await saveLods('borobudur', 'Borobudur', build(false), build(true), extras, 6500)
}
