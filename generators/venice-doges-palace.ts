/**
 * Doge's Palace (Palazzo Ducale), Venice: procedural, CC0-1.0, no textures.
 *   bun generators/venice-doges-palace.ts
 * writes models/venice-doges-palace.glb (low) and
 * models/venice-doges-palace.detail.glb (detail, drawn from z16).
 * Uses the kit exported by venice-st-marks-basilica.ts.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 344.6 (the
 * Piazzetta front is the model's west face, the lagoon front its south
 * face). Origin: the centroid of the OSM outline way/138803915 at
 * 12.3403793, 45.4340571.
 *
 * Modelled: the two Gothic fronts, south (lagoon, 17 bays) and west
 * (Piazzetta, 18 bays): the ground-floor portico of pointed arches on stout
 * round columns with their capitals; above it the loggia of twice as many
 * ogee arches on slender columns, with its balustrade and the band of
 * quatrefoil roundels over the columns, all cut right through so the
 * galleries read as galleries, with the dark back walls behind; the great
 * wall above in pink with the white diamond lattice at its real scale
 * (2.3 m lozenges), the big pointed windows in white frames (two with
 * tracery on the lagoon front), the central balcony windows with their
 * white aedicules, pinnacles and statues of Justice, the row of oculi; the
 * cornice, the white crenellation of lobed merlons (and the thin spikes
 * between them, detail) and the corner pinnacles; the pale lead hipped
 * roofs. The east wing along the Rio di Palazzo in white Istrian stone with
 * its window bays and its brick end on the lagoon; the courtyard faces;
 * the Porta della Carta with its pinnacles and statue, the Arco Foscari
 * block and the low northern parts to the basilica, to OSM's outline.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11 with the API map call: outline
 *   way/138803915 (height 24) and parts way/430896949 (south wing, 30 m,
 *   hipped 5), way/431003726 (west wing, 28 m, hipped 3), way/431003719,
 *   way/810476268 (east wing, 29 m, gabled 4), way/452881848, way/810476266,
 *   way/810476267 (28 m), way/452881858 (27 m, hipped), way/810476260 and
 *   way/810476261 (17 m), way/810476262 (12 m), way/810476263 (the Giants'
 *   Staircase, 6 m), way/810476264 (6 m), way/810476265 (14 m).
 * - Photos (Wikimedia Commons and Flickr, EVIDENCE):
 *   1 Didier Descouens, "(Venice) Doge's Palace facing the sea.jpg", CC BY-SA
 *     4.0 (the lagoon front, nearly frontal: every height and window
 *     position, scaled at 16 px/m from the 69 m front; the lattice measured
 *     on a 3000 px copy at 37.5 px/m);
 *     https://commons.wikimedia.org/wiki/File:(Venice)_Doge%27s_Palace_facing_the_sea.jpg
 *   2 Didier Descouens, "(Venice) Doge's Palace and campanile of St. Mark's
 *     Basilica facing the sea.jpg", CC BY-SA 4.0;
 *     https://commons.wikimedia.org/wiki/File:(Venice)_Doge%27s_Palace_and_campanile_of_St._Mark%27s_Basilica_facing_the_sea.jpg
 *   3 ell brown, "Piazzetta San Marco, Venice - Doge's Palace", Flickr, CC BY
 *     2.0 (the west front: loggia tracery, quatrefoils, windows, merlons);
 *     https://www.flickr.com/photos/39415781@N06/4838109991
 *     https://www.flickr.com/photos/39415781@N06/4838093927
 *   4 Armin Kleiner, "Venice, Molo di Palazzo Ducale, west view.jpg", CC
 *     BY-SA 4.0 (south-west corner, portico depth);
 *     https://commons.wikimedia.org/wiki/File:Venice,_Molo_di_Palazzo_Ducale,_west_view.jpg
 *   5 Wolfgang Moroder, "Piazzetta San Marco Marciana Campanile Palazzo
 *     Ducale Venezia.jpg", CC BY-SA 3.0 (from the south-west);
 *     https://commons.wikimedia.org/wiki/File:Piazzetta_San_Marco_Marciana_Campanile_Palazzo_Ducale_Venezia.jpg
 *   6 Wolfgang Moroder, "Basilica di San Marco dal cortile del Palazzo
 *     Ducale Venezia.jpg", CC BY-SA 3.0 (the courtyard: arcades, brick
 *     upper walls of the west wing, white Renaissance east wing);
 *     https://commons.wikimedia.org/wiki/File:Basilica_di_San_Marco_dal_cortile_del_Palazzo_Ducale_Venezia.jpg
 *   7 Anton Nosik, "Aerial photographs of Venice 2013, Anton Nossik, 045 /
 *     053.jpg", CC BY 3.0 (the pale lead roofs, the plan);
 *     https://commons.wikimedia.org/wiki/File:Aerial_photographs_of_Venice_2013,_Anton_Nossik,_053.jpg
 *   8 Matthias Kabel, "Venice St Marks Basilica frontview.jpg", CC BY-SA 3.0
 *     (the west front in the distance, its window rhythm).
 * - Terrain: Mapterhorn has only z13 here; flat. Elevation 0.
 *
 * Numbers
 * - Measured from OSM: the plan of every wing, the courtyard, the northern
 *   parts and their heights.
 * - Estimated from photo 1 (16 px/m): portico to 6.1 m (columns to 3.9,
 *   arches to 5.6), loggia 6.1-13.4 (columns 6.1-9.4, arches to 10.8,
 *   roundels at 11.9, 1.9 m across), cornice 25.0-25.6, merlons to 27.4,
 *   roof ridge 30; windows: plain ones 3.0 m wide, 15.3-20.3 m, the two
 *   traceried ones 3.6 m, 14.8-19.8; the balcony window 14.4-18.9 and its
 *   aedicule to 27, the statue to 30; oculi 1.6 m at 23.3 m. Portico and
 *   loggia depth 5 m (photo 4). Lattice lozenges 2.3 m (photo 1 at 37.5
 *   px/m).
 * - Estimated from photo 8 and the painting by Albotto only for the
 *   order: the west front's seven windows (three, the balcony, three).
 * - Invented: the rio front's window bays (no photo of it was used), the
 *   courtyard faces beyond what photo 6 shows.
 *
 * Low model: the galleries stay cut through (arches with soffits, round
 *   and square columns) but the quatrefoils are dark lobed panels on the
 *   band, the merlons single-faced, the courtyard arcades plain dark bays,
 *   no balusters or spikes; the detail model
 *   cuts the quatrefoils through the tracery, adds the balusters, column
 *   capitals, the inner lozenges of the lattice, window tracery and spikes.
 *
 * Doubts: the west front's window spacing is evened out; the east (rio)
 *   front and the northern parts are kept plain.
 *
 * Night: both Gothic fronts are floodlit; the galleries and windows glow.
 */
import { Part, cross, sub, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { earcut, extrude, smooth, type XY } from './dc-wwii-memorial'
import {
  box, boxOn, column, face, flat, hipRoof, lathe, ngon, ogeeArc, pointedArc, prismUp, pyramid, roundArc, slab, writeModel, type Face, type Mat,
} from './venice-st-marks-basilica'

const PORTICO = 6.1, LOGGIA = 13.4, CORNICE = 25.4, DEPTH = 5.0

/** A quad on the boundary edge a->b of a CCW (u, v) polygon, between w0 and w1, facing out of the polygon. */
function edgeQuad(p: Part, f: Face, a: XY, b: XY, w0: number, w1: number) {
  const A = f.at(a[0], a[1], w0), B = f.at(b[0], b[1], w0), C = f.at(b[0], b[1], w1), D = f.at(a[0], a[1], w1)
  const du = b[0] - a[0], dv = b[1] - a[1]
  const want: V3 = [f.t[0] * dv, f.t[1] * dv, -du] // (dv, -du) in (u, v) is out of a CCW polygon
  const g = cross(sub(B, A), sub(C, A))
  if (g[0] * want[0] + g[1] * want[1] + g[2] * want[2] < 0) p.quad(A, D, C, B)
  else p.quad(A, B, C, D)
}

/**
 * A row of n arches between u0 and u1: per bay a spandrel from the springing
 * line to z1, with the arch head cut out (and, with `notch`, half a roundel
 * at each column), front and back faces and the soffits, so the openings are
 * real. Columns are left to the caller.
 */
function arcadeRow(out: Part, f: Face, u0: number, u1: number, n: number, s: number, z1: number, w0: number, w1: number,
  head: (a: number, b: number) => XY[], ch: number, notch?: { zc: number; r: number; seg: number }, back = true) {
  smooth(out, (p) => arcadeRowRaw(p, f, u0, u1, n, s, z1, w0, w1, head, ch, notch, back), 40)
}
function arcadeRowRaw(p: Part, f: Face, u0: number, u1: number, n: number, s: number, z1: number, w0: number, w1: number,
  head: (a: number, b: number) => XY[], ch: number, notch: { zc: number; r: number; seg: number } | undefined, back: boolean) {
  const pitch = (u1 - u0) / n
  const lobe = (c: number, sign: number): XY[] => {
    if (!notch) return []
    const pts: XY[] = []
    // a half quatrefoil, bulging into the bay (sign +1 on the left edge)
    for (let i = 1; i < notch.seg; i++) {
      const th = Math.PI / 2 - (i / notch.seg) * Math.PI // +90 .. -90 degrees
      const r = notch.r * (0.62 + 0.38 * Math.abs(Math.cos(2 * th)))
      pts.push([c + sign * r * Math.cos(th), notch.zc + r * Math.sin(th)])
    }
    return pts
  }
  for (let k = 0; k < n; k++) {
    const a = u0 + k * pitch, b = a + pitch
    const h = head(a + ch, b - ch)
    const right = notch ? [[b, notch.zc - notch.r] as XY, ...lobe(b, -1).reverse(), [b, notch.zc + notch.r] as XY] : []
    const left = notch ? [[a, notch.zc + notch.r] as XY, ...lobe(a, 1), [a, notch.zc - notch.r] as XY] : []
    const poly: XY[] = [[a, s], ...h, [b, s], ...right, [b, z1], [a, z1], ...left]
    // clean duplicates
    const ring = poly.filter((q, i) => i === 0 || Math.hypot(q[0] - poly[i - 1][0], q[1] - poly[i - 1][1]) > 1e-4)
    flat(p, f, ring, w1)
    if (back) flat(p, f, ring, w0, true)
    // soffits: every edge except the two vertical bay edges outside the notches and the top
    for (let i = 0; i < ring.length; i++) {
      const q0 = ring[i], q1 = ring[(i + 1) % ring.length]
      const vertical = Math.abs(q0[0] - q1[0]) < 1e-6 && (Math.abs(q0[0] - a) < 1e-6 || Math.abs(q0[0] - b) < 1e-6)
      const top = Math.abs(q0[1] - z1) < 1e-6 && Math.abs(q1[1] - z1) < 1e-6
      if (vertical || top) continue
      edgeQuad(p, f, q0, q1, w0, w1)
    }
  }
}

/** Clip a convex polygon to a rectangle (Sutherland-Hodgman). */
function clipRect(poly: XY[], u0: number, u1: number, v0: number, v1: number): XY[] {
  const planes: [(q: XY) => number][] = [[(q) => q[0] - u0], [(q) => u1 - q[0]], [(q) => q[1] - v0], [(q) => v1 - q[1]]]
  let out = poly
  for (const [d] of planes) {
    const inp = out
    out = []
    for (let i = 0; i < inp.length; i++) {
      const A = inp[i], B = inp[(i + 1) % inp.length]
      const da = d(A), db = d(B)
      if (da >= 0) out.push(A)
      if ((da >= 0) !== (db >= 0)) {
        const t = da / (da - db)
        out.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t])
      }
    }
    if (!out.length) return out
  }
  return out
}

/** The white lozenge lattice over a wall rectangle: two families of diagonal strips. */
function lattice(p: Part, f: Face, u0: number, u1: number, v0: number, v1: number, period: number, width: number, w: number) {
  const H = v1 - v0
  for (const sgn of [1, -1]) {
    // strips along u = c + sgn * (v - v0); c steps by `period`
    const cMin = sgn > 0 ? u0 - H - period : u0 - period
    const cMax = sgn > 0 ? u1 + period : u1 + H + period
    for (let k = Math.floor((cMin - u0) / period); u0 + k * period <= cMax; k++) {
      const c = u0 + k * period
      const hw = width / 2 * Math.SQRT2 // horizontal half width of a 45-degree strip
      const quad: XY[] = [[c - hw, v0], [c + hw, v0], [c + hw + sgn * H, v1], [c - hw + sgn * H, v1]]
      const q = clipRect(quad, u0, u1, v0, v1)
      if (q.length >= 3) flat(p, f, q, w)
    }
  }
}

type Front = {
  f: Face
  bays: number // portico bays (the loggia has twice as many)
  windows: { u: number; w: number; sill: number; top: number; tracery?: boolean }[]
  balcony: number
  oculi: number[]
}

function build(detail: boolean): Mat[] {
  const white = new Part(), pink = new Part(), lead = new Part(), win = new Part(), shade = new Part(), brick = new Part()

  // ------------------------------------------------------------ the plan
  const SW: XY = [-44.1, -51.6], SE: XY = [25.0, -51.6], NW: XY = [-44.1, 25.1]
  const fronts: Front[] = [
    {
      f: face(SW, SE), bays: 17, balcony: 33.1,
      windows: [
        { u: 6.6, w: 3.0, sill: 15.3, top: 20.3 }, { u: 15.6, w: 3.0, sill: 15.3, top: 20.3 }, { u: 25.3, w: 3.0, sill: 15.3, top: 20.3 },
        { u: 41.4, w: 3.0, sill: 15.3, top: 20.3 }, { u: 51.6, w: 3.6, sill: 14.8, top: 19.8, tracery: true }, { u: 62.8, w: 3.6, sill: 14.8, top: 19.8, tracery: true },
      ],
      oculi: [4.1, 12.5, 21.3, 27.8, 37.2, 44.4, 56.9, 65.0],
    },
    {
      f: face(NW, SW), bays: 18, balcony: 38.35,
      windows: [9.55, 19.15, 28.75, 47.95, 57.55, 67.15].map((u) => ({ u, w: 3.0, sill: 15.3, top: 20.3 })),
      oculi: [4.6, 14.35, 23.95, 33.4, 43.3, 52.75, 62.35, 72.0],
    },
  ]

  // ------------------------------------------------- the wings' masses
  // The two Gothic wings: a core behind the galleries up to the loggia's
  // ceiling, and the full-depth upper wall from there to the cornice.
  const core: XY[] = [[-44.1 + DEPTH, -51.6 + DEPTH], [25.0, -51.6 + DEPTH], [25.0, -25.3], [-26.0, -25.3], [-26.0, 25.1], [-44.1 + DEPTH, 25.1]]
  prismUp(white, core, 0, LOGGIA)
  const upper: XY[] = [SW, SE, [25.0, -25.3], [-26.0, -25.3], [-26.0, 25.1], NW]
  extrude(pink, upper, LOGGIA - 0.4, CORNICE, undefined, { caps: [true, false] })
  // the dark back walls of the galleries
  for (const [a, b] of [[[-44.1 + DEPTH, -51.6 + DEPTH], [25.0, -51.6 + DEPTH]], [[-44.1 + DEPTH, 25.1], [-44.1 + DEPTH, -51.6 + DEPTH]]] as [XY, XY][]) {
    const f = face(a, b)
    flat(shade, f, [[0, 0], [f.L, 0], [f.L, LOGGIA - 0.4], [0, LOGGIA - 0.4]], 0.03)
  }
  // the floor between portico and loggia
  for (const fr of fronts) boxOn(white, fr.f, 0, fr.f.L, PORTICO - 0.5, PORTICO, -DEPTH, 0)
  // the galleries' end walls (north end of the west front, east end of the south front)
  box(white, -44.1, -44.1 + DEPTH, 24.4, 25.1, 0, LOGGIA)
  box(white, 24.3, 25.0, -51.6, -51.6 + DEPTH, 0, LOGGIA)

  // --------------------------------------------------------- the fronts
  for (const fr of fronts) {
    const f = fr.f, L = f.L
    // the portico: pointed arches on round columns
    const n = fr.bays, pitch = L / n
    arcadeRow(white, f, 0, L, n, 3.9, PORTICO - 0.5, -0.9, 0, (a, b) => pointedArc(a, b, 3.9, detail ? 6 : 2, 0.72), 0.5, undefined, detail)
    for (let k = 0; k <= n; k++) {
      const at = f.at(k * pitch, 0, -0.45), c: XY = [at[0], at[1]]
      if (detail) {
        lathe(white, [[0.52, 0], [0.5, 3.2]], 10, c)
        lathe(white, [[0.5, 3.2], [0.62, 3.45], [0.72, 3.9], [0, 3.9]], 10, c, { crease: 50 })
      } else {
        lathe(white, [[0.55, 0], [0.52, 3.3], [0.75, 3.9]], 4, c, { crease: 95, phase: Math.PI / 4 + Math.atan2(f.t[1], f.t[0]) })
      }
    }
    // a string course over the portico
    boxOn(white, f, 0, L, PORTICO - 0.5, PORTICO, 0, 0.25)
    // the loggia: ogee arches on slender columns, quatrefoils over the columns
    const m = 2 * n, lp = L / m
    arcadeRow(white, f, 0, L, m, 9.4, LOGGIA - 0.4, -0.5, 0, (a, b) => ogeeArc(a, b, 9.4, 1.4, detail ? 5 : 2, 0.5), 0.22,
      detail ? { zc: 11.9, r: 0.8, seg: 8 } : undefined, detail)
    for (let k = 0; k <= m; k++) {
      const at = f.at(k * lp, 0, -0.25), c: XY = [at[0], at[1]]
      if (detail) {
        lathe(white, [[0.24, PORTICO], [0.22, 8.9]], 10, c)
        lathe(white, [[0.22, 8.9], [0.3, 9.15], [0.36, 9.4], [0, 9.4]], 10, c, { crease: 50 })
      } else {
        lathe(white, [[0.28, PORTICO], [0.28, 9.4]], 4, c, { phase: Math.PI / 4 + Math.atan2(f.t[1], f.t[0]), crease: 95 })
      }
      if (!detail) {
        // the quatrefoil roundel over the column, as a dark lobed opening in the band
        const lobe: XY[] = Array.from({ length: 6 }, (_, i) => {
          const th = (i / 6) * Math.PI * 2 + Math.PI / 2, r = 0.8 * (0.62 + 0.38 * Math.abs(Math.cos(2 * th)))
          return [k * lp + r * Math.cos(th), 11.9 + r * Math.sin(th)] as XY
        }).filter((q) => q[0] >= 0 && q[0] <= L)
        if (lobe.length >= 3) flat(shade, f, lobe, 0.03)
      }
    }
    // the loggia's balustrade between the columns
    if (detail) {
      boxOn(white, f, 0, L, PORTICO, PORTICO + 0.15, -0.4, -0.1)
      boxOn(white, f, 0, L, PORTICO + 0.95, PORTICO + 1.1, -0.42, -0.08)
      for (let u = 0.2; u < L; u += 0.42) {
        if (Math.abs(((u + lp / 2) % lp) - lp / 2) < 0.35) continue
        const at = f.at(u, 0, -0.25)
        lathe(white, [[0.08, PORTICO + 0.15], [0.11, PORTICO + 0.4], [0.05, PORTICO + 0.7], [0.07, PORTICO + 0.95]], 4, [at[0], at[1]])
      }
    } else boxOn(white, f, 0, L, PORTICO, PORTICO + 1.05, -0.35, -0.15)
    // the string course over the loggia
    boxOn(white, f, -0.3, L + 0.3, LOGGIA - 0.4, LOGGIA, 0, 0.35)

    // the lattice on the upper wall (the pink is the wall itself)
    lattice(white, f, 0, L, LOGGIA, CORNICE - 0.4, 2.3, detail ? 0.5 : 0.6, 0.03)
    if (detail) {
      // the small white lozenge at the heart of each pink one
      for (let j = 1; LOGGIA + j * 1.15 < CORNICE - 0.4; j++) {
        const v = LOGGIA + j * 1.15
        for (let u = j % 2 === 1 ? 0 : 1.15; u < L; u += 2.3) {
          const d = 0.38
          const q: XY[] = [[u, v - d], [u + d, v], [u, v + d], [u - d, v]]
          if (u - d > 0 && u + d < L && v + d < CORNICE - 0.4) flat(white, f, q, 0.03)
        }
      }
    }
    // windows: white frames with the dark panes, pointed heads
    for (const w of fr.windows) {
      const r = w.w / 2, spring = w.top - r * 1.3
      const outer: XY[] = [[w.u - r - 0.35, w.sill - 0.3], [w.u + r + 0.35, w.sill - 0.3], ...pointedArc(w.u - r - 0.35, w.u + r + 0.35, spring, detail ? 6 : 3, 0.9).reverse()]
      flat(white, f, outer, 0.05)
      const pane: XY[] = [[w.u - r, w.sill], [w.u + r, w.sill], ...pointedArc(w.u - r, w.u + r, spring, detail ? 6 : 3, 0.9).reverse()]
      flat(win, f, pane, 0.07)
      if (detail) boxOn(white, f, w.u - r - 0.5, w.u + r + 0.5, w.sill - 0.45, w.sill - 0.15, 0, 0.35)
      if (w.tracery) {
        // two mullions, a transom and a roundel in the head
        for (const du of [-r / 3, r / 3]) flat(white, f, [[w.u + du - 0.09, w.sill], [w.u + du + 0.09, w.sill], [w.u + du + 0.09, spring], [w.u + du - 0.09, spring]], 0.09)
        flat(white, f, [[w.u - r, spring - 0.1], [w.u + r, spring - 0.1], [w.u + r, spring + 0.1], [w.u - r, spring + 0.1]], 0.09)
        const ring: XY[] = [...roundArc(w.u, 0.75, spring + 0.95, 8), ...roundArc(w.u, 0.75, spring + 0.95, 8).map(([x, y]) => [x, 2 * (spring + 0.95) - y] as XY).reverse().slice(1, -1)]
        if (detail) flat(white, f, ring, 0.09)
      } else if (detail) {
        flat(white, f, [[w.u - 0.08, w.sill], [w.u + 0.08, w.sill], [w.u + 0.08, spring], [w.u - 0.08, spring]], 0.09)
      }
    }
    // oculi
    for (const u of fr.oculi) {
      flat(white, f, ngon(u, 23.3, 0.85, detail ? 16 : 6), 0.05)
      const lobes: XY[] = Array.from({ length: detail ? 16 : 4 }, (_, i) => {
        const th = (i / (detail ? 16 : 4)) * Math.PI * 2, rr = 0.6 * (0.62 + 0.38 * Math.abs(Math.cos(2 * th)))
        return [u + rr * Math.cos(th), 23.3 + rr * Math.sin(th)] as XY
      })
      flat(win, f, lobes, 0.07)
    }
    // the balcony window and its aedicule
    {
      const u = fr.balcony
      boxOn(white, f, u - 3.3, u + 3.3, LOGGIA, 26.6, 0, 0.5)
      const pane: XY[] = [[u - 1.3, 14.6], [u + 1.3, 14.6], ...pointedArc(u - 1.3, u + 1.3, 17.6, detail ? 6 : 3, 0.9).reverse()]
      flat(win, f, pane, 0.53)
      // the balcony
      boxOn(white, f, u - 2.6, u + 2.6, 14.0, 14.6, 0.5, 1.6)
      boxOn(white, f, u - 2.6, u + 2.6, 14.6, 15.6, 1.35, 1.6)
      // flanking pinnacles and the crowning tabernacle with the statue of Justice
      for (const du of [-3.0, 3.0]) {
        const at = f.at(u + du, 0, 0.55)
        box(white, at[0] - 0.4, at[0] + 0.4, at[1] - 0.4, at[1] + 0.4, 18.0, 26.6)
        pyramid(white, ngon(at[0], at[1], 0.6, 4, Math.PI / 4), 26.6, [at[0], at[1], 28.6])
      }
      slab(white, f, ogeeArc(u - 2.2, u + 2.2, 20.6, 3.6, detail ? 8 : 4, 0.6).concat([[u - 2.2, 20.6]]), 0.5, 0.9)
      flat(shade, f, [[u - 1.0, 21.6], [u + 1.0, 21.6], ...roundArc(u, 1.0, 22.8, 6).reverse()], 0.92)
      const st = f.at(u, 0, 0.3)
      lathe(white, [[0.55, 26.6], [0.5, 28.6], [0.3, 28.9], [0.26, 29.6], [0, 30.0]], detail ? 10 : 6, [st[0], st[1]])
    }
    // the cornice and the crenellation
    boxOn(white, f, -0.4, L + 0.4, CORNICE - 0.4, CORNICE + 0.2, 0, 0.45)
    const mp = 2.3, nm = Math.floor(L / mp)
    for (let k = 0; k < nm; k++) {
      const u = (L - nm * mp) / 2 + (k + 0.5) * mp
      // a lobed merlon: a slab with a pointed lobed head and a hole
      const merlon: XY[] = detail
        ? [[u - 0.55, CORNICE + 0.2], [u + 0.55, CORNICE + 0.2], [u + 0.55, CORNICE + 0.9], [u + 0.35, CORNICE + 1.05], [u + 0.45, CORNICE + 1.35], [u + 0.2, CORNICE + 1.5], [u + 0.1, CORNICE + 1.85], [u, CORNICE + 2.05], [u - 0.1, CORNICE + 1.85], [u - 0.2, CORNICE + 1.5], [u - 0.45, CORNICE + 1.35], [u - 0.35, CORNICE + 1.05], [u - 0.55, CORNICE + 0.9]]
        : [[u - 0.55, CORNICE + 0.2], [u + 0.55, CORNICE + 0.2], [u + 0.5, CORNICE + 1.3], [u, CORNICE + 2.0], [u - 0.5, CORNICE + 1.3]]
      if (detail) slab(white, f, merlon, 0.1, 0.4)
      else flat(white, f, merlon, 0.4)
      if (detail) {
        // the thin pink spike between merlons
        const sp = f.at(u + mp / 2, 0, 0.25)
        if (u + mp / 2 < L - 0.5) lathe(pink, [[0.13, CORNICE + 0.2], [0.1, CORNICE + 1.3], [0, CORNICE + 1.9]], 5, [sp[0], sp[1]])
      }
    }
  }
  // corner pinnacles: south-west, south-east, north-west
  for (const [x, y] of [[-44.1, -51.6], [25.0, -51.6], [-44.1, 25.1]] as XY[]) {
    box(white, x - 0.6, x + 0.6, y - 0.6, y + 0.6, CORNICE, 27.8)
    lathe(white, [[0.55, 27.8], [0.3, 29.6], [0, 30.6]], detail ? 8 : 4, [x, y], { hard: true })
  }

  // --------------------------------------------------------------- roofs
  hipRoof(lead, -44.1, 25.0, -51.6, -25.3, CORNICE, 4.8, true)
  hipRoof(lead, -44.1, -26.0, -51.6, 25.1, CORNICE, 3.2, false)

  // ------------------------------------------------- the brick end on the lagoon
  box(brick, 25.0, 30.0, -51.6, -30.9, 0, CORNICE)
  {
    const f = face([25.0, -51.6], [30.0, -51.6])
    for (const z of [3.0, 10.0, 17.0]) flat(win, f, [[1.6, z], [3.4, z], [3.4, z + 3.6], [1.6, z + 3.6]], 0.03)
  }
  hipRoof(lead, 25.0, 30.0, -51.6, -30.9, CORNICE, 2.2, false)

  // ------------------------------------------------------ the east wing
  // Along the Rio di Palazzo: white Istrian stone, two tiers of window bays.
  const east: XY[] = [[9.0, -30.9], [31.5, -30.9], [32.6, 12.3], [33.6, 50.0], [8.8, 50.0]]
  prismUp(white, east, 0, CORNICE)
  {
    // gabled roof along y over the wing
    const z = CORNICE, h = 4.0
    const a: V3 = [9.0, -30.9, z], b: V3 = [31.5, -30.9, z], c: V3 = [33.6, 50.0, z], d: V3 = [8.8, 50.0, z]
    const r0: V3 = [20.25, -30.9 + 0.01, z + h], r1: V3 = [21.2, 50.0 - 0.01, z + h]
    lead.quad(a, r0, r1, d)
    lead.quad(b, c, r1, r0)
    white.tri(a, b, r0)
    white.tri(c, d, r1)
  }
  for (const [a, b] of [[[31.5, -30.9], [32.6, 12.3]], [[32.6, 12.3], [33.6, 50.0]]] as [XY, XY][]) {
    const f = face(a, b), nb = Math.floor(f.L / 4.2)
    for (let k = 0; k < nb; k++) {
      const u = (k + 0.5) * (f.L / nb)
      for (const [z0, z1] of [[2.5, 10.5], [13.0, 22.5]]) flat(win, f, [[u - 0.9, z0], [u + 0.9, z0], [u + 0.9, z1], [u - 0.9, z1]], 0.03)
    }
  }
  // the northern tail of the east wing, behind the basilica
  for (const [x0, x1, y0, y1, h] of [[8.8, 34.0, 50.0, 58.1, 25.0], [24.0, 34.6, 58.1, 66.8, 25.0], [18.7, 35.0, 66.7, 84.8, 24.0], [32.0, 35.0, 84.8, 90.4, 24.0]] as number[][]) {
    box(white, x0, x1, y0, y1, 0, h)
    hipRoof(lead, x0, x1, y0, y1, h, Math.min(3.0, (Math.min(x1 - x0, y1 - y0)) / 3), (x1 - x0) > (y1 - y0))
  }
  for (const [x0, x1] of [[19.0, 34.6]] as number[][]) {
    const f = face([x1 + 0.4, 66.8], [x1 + 0.4, 84.8])
    void x0
    if (detail) for (let k = 0; k < 4; k++) flat(win, f, [[2 + k * 4.2, 13], [3.8 + k * 4.2, 13], [3.8 + k * 4.2, 21], [2 + k * 4.2, 21]], 0.03)
  }

  // ---------------------------------------------------- courtyard faces
  // the inner faces of the Gothic wings: two tiers of arches, brick above
  for (const [a, b] of [[[25.0 - 16.0, -25.3], [-26.0, -25.3]], [[-26.0, -25.3], [-26.0, 25.1]]] as [XY, XY][]) {
    const f = face(a, b)
    const nb = Math.floor(f.L / 4.0), p = f.L / nb
    for (let k = 0; k < nb; k++) {
      const c = (k + 0.5) * p
      if (detail) {
        flat(shade, f, [[c - 1.5, 0], [c + 1.5, 0], ...roundArc(c, 1.5, 4.5, 6).reverse()], 0.03)
        flat(shade, f, [[c - 1.2, 7.2], [c + 1.2, 7.2], ...roundArc(c, 1.2, 10.6, 6).reverse()], 0.03)
      } else flat(shade, f, [[c - 1.4, 0], [c + 1.4, 0], [c + 1.4, 10.6], [c - 1.4, 10.6]], 0.03)
    }
    flat(brick, f, [[0, LOGGIA], [f.L, LOGGIA], [f.L, CORNICE - 0.2], [0, CORNICE - 0.2]], 0.02)
  }
  {
    // the east wing's courtyard face: white, arcaded below, windows above
    const f = face([9.0, 23.0], [9.0, -25.3])
    const nb = 11, p = f.L / nb
    for (let k = 0; k < nb; k++) {
      const c = (k + 0.5) * p
      if (detail) {
        flat(shade, f, [[c - 1.4, 0], [c + 1.4, 0], ...roundArc(c, 1.4, 4.4, 6).reverse()], 0.03)
        flat(shade, f, [[c - 1.2, 7.0], [c + 1.2, 7.0], ...roundArc(c, 1.2, 10.4, 6).reverse()], 0.03)
      } else flat(shade, f, [[c - 1.3, 0], [c + 1.3, 0], [c + 1.3, 10.4], [c - 1.3, 10.4]], 0.03)
      flat(win, f, [[c - 0.8, 14.0], [c + 0.8, 14.0], [c + 0.8, 22.5], [c - 0.8, 22.5]], 0.03)
    }
  }

  // ------------------------------------------------- the northern parts
  // Porta della Carta (west face at x = -38.6) and the Foscari passage.
  box(white, -38.6, -26.0, 25.1, 32.7, 0, 15.5)
  box(white, -26.0, -13.9, 24.1, 32.7, 0, 12.0)
  box(white, -13.9, -5.9, 23.0, 32.8, 0, 17.0)
  hipRoof(lead, -26.0, -13.9, 24.1, 32.7, 12.0, 1.5, true)
  {
    const f = face([-38.6, 32.7], [-38.6, 25.1]), c = f.L / 2
    // the gate: a deep pointed doorway, the great traceried window over it, pinnacles
    flat(shade, f, [[c - 1.6, 0], [c + 1.6, 0], ...pointedArc(c - 1.6, c + 1.6, 6.0, detail ? 6 : 3, 0.8).reverse()], 0.04)
    flat(win, f, [[c - 1.9, 9.0], [c + 1.9, 9.0], ...pointedArc(c - 1.9, c + 1.9, 12.0, detail ? 6 : 3, 0.8).reverse()], 0.04)
    for (const du of [-3.3, 3.3]) {
      const at = f.at(c + du, 0, 0.4)
      box(white, at[0] - 0.4, at[0] + 0.4, at[1] - 0.4, at[1] + 0.4, 0, 18.5)
      pyramid(white, ngon(at[0], at[1], 0.6, 4, Math.PI / 4), 18.5, [at[0], at[1], 21.5])
    }
    slab(white, f, ogeeArc(c - 2.8, c + 2.8, 15.5, 3.5, detail ? 8 : 4, 0.6).concat([[c - 2.8, 15.5]]), -0.2, 0.3)
    const st = f.at(c, 0, 0.0)
    lathe(white, [[0.5, 19.0], [0.45, 20.8], [0.28, 21.1], [0.24, 21.7], [0, 22.1]], detail ? 10 : 6, [st[0], st[1]])
  }
  {
    // the Arco Foscari block: white with pinnacles
    for (const [x, y] of [[-13.9, 23.0], [-5.9, 23.0]] as XY[]) {
      box(white, x - 0.4, x + 0.4, y - 0.4, y + 0.4, 17.0, 19.0)
      pyramid(white, ngon(x, y, 0.6, 4, Math.PI / 4), 19.0, [x, y, 21.5])
    }
    hipRoof(lead, -13.9, -5.9, 23.0, 32.8, 17.0, 1.5, false)
  }
  // the Giants' Staircase and the low parts by the basilica
  extrude(white, [[-3.2, 27.1], [6.2, 27.1], [6.2, 31.4], [-3.2, 31.4]], 0, 6.0, undefined, { caps: [false, true] })
  box(white, 6.2, 8.8, 24.6, 35.3, 0, 6.0)
  box(white, -7.3, 8.8, 42.7, 49.0, 0, 14.0)
  hipRoof(lead, -7.3, 8.8, 42.7, 49.0, 14.0, 1.5, true)
  box(white, -38.6, -26.0, 25.1, 32.7, 15.5, 15.6)
  hipRoof(lead, -38.6, -26.0, 25.1, 32.7, 15.5, 1.5, true)

  const lit = (p: V3, n: V3) => (n[2] > 0.8 ? 0.25 : (p[1] < -50 || p[0] < -43) ? 1 : 0.4)
  return [
    { part: white, material: { ...finish('palazzo-istrian', 0xf1ebe2), floodlight: lit } },
    { part: pink, material: { ...finish('palazzo-pink', 0xeacbb8), floodlight: lit } },
    { part: lead, material: finish('palazzo-lead', 0xc6c9cb) },
    { part: win, material: PALETTE.window },
    { part: shade, material: finish('palazzo-shade', 0x8f8581) },
    { part: brick, material: finish('palazzo-brick', 0xc5806a) },
  ]
}

if (import.meta.main) {
  const extras = { bearing: 344.6, elevation: 0, height: 30.6 }
  await writeModel('venice-doges-palace.glb', "Doge's Palace", build(false), 6500, 250_000, extras)
  await writeModel('venice-doges-palace.detail.glb', "Doge's Palace", build(true), 40_000, 1536 * 1024, extras)
}
void earcut
