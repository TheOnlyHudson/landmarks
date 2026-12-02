/**
 * Florence Cathedral (Cattedrale di Santa Maria del Fiore), Piazza del
 * Duomo, Florence: procedural, CC0-1.0, no textures.
 *   bun generators/florence-cathedral.ts
 * Writes models/florence-cathedral.glb (low) and
 * models/florence-cathedral.detail.glb (finer dome and lantern, the
 * lantern's volutes and finials, the ballatoio on the south-east drum
 * face, the niche gallery and crenellations of the facade, tracery in the
 * aisle windows, the side portals, the exedrae's niches and columns).
 *
 * Giotto's Campanile is a separate OSM building (way/251650632) and a
 * separate model, florence-giottos-campanile. The Baptistery is not
 * modelled.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 1.35: the
 * nave's axis runs 91.35 degrees, so the model is built with the nave along
 * +x (facade at the west end, x = -82). Origin: the centroid of the OSM
 * outline way/43768260 (11.256628, 43.773128), about 24 m west of the dome's
 * axis. The model follows OSM's plan as it is: the nave and facade centre
 * on y = +0.4, the octagon, dome and tribunes on y = -0.35 (0.75 m apart,
 * not drawn as a kink anywhere visible).
 *
 * Modelled (real 3D): the lower body on OSM's whole outline (aisles,
 * the three tribunes' chapel rings, the sacristies) to the aisle cornice,
 * with broad white panels framed by green pilaster strips and string
 * courses, a pink frieze, and tall pointed windows; the clerestory with a
 * round window per bay and the low tiled nave roof; the neo-Gothic facade:
 * four buttress-piers rising as turrets, the three gabled portals with
 * bronze doors, the great rose window over the centre, the two side
 * oculi, the niche gallery, the crenellated side parts and the central
 * gable; the octagonal drum with a round oculus in every face inside a
 * pink ring and green-framed panels, and its cornice; the four exedrae
 * (tribune morte) on the diagonal faces with their tiled caps; the upper
 * drums and tiled domes of the three apse tribunes; Brunelleschi's dome as
 * a real octagonal cloister vault on the pointed-fifth profile, terracotta
 * webs and eight white marble ribs, the eye ring; the lantern with its
 * windows, eight buttresses, cornice, cone, gilt ball and cross.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11 via the OSM API: the outline way/43768260
 *   (building=cathedral, height 25); its parts: nave roof way/358335221
 *   (gabled, 45), the dome way/397848200 (octagon, apothem 26.3, 114.5,
 *   roof colour #a0744e), the lantern way/398015279 (from 114.5: mis-tagged,
 *   drawn from published heights), the tribunes' upper drums way/398010693,
 *   398010694, 398010695 (45), the exedrae way/398010696, 398010697,
 *   398010698, 398010699 (45). All listed in `replaces`.
 * - Published (Wikipedia "Florence Cathedral", fetched 2026-11): length 153
 *   m, 90 m across the transept, dome and lantern 114.5 m, the dome rising
 *   from 52 m above the floor and spanning 44 m inside; facade by De Fabris
 *   1876-87 in white (Carrara), green (Prato) and red (Siena) marble; three
 *   bronze doors.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Petar Milošević, "Florence Duomo from Michelangelo hill.jpg", CC
 *     BY-SA 4.0 (from the south-east, ~1.3 km: heights at 5.5 px/m scaled
 *     on the cross 114.5 and the campanile 84.7: lantern base 90, drum
 *     cornice 56.7, oculi 45, nave ridge 45.5, clerestory 40, aisle cornice
 *     ~29.5, tribune domes 39);
 *     https://commons.wikimedia.org/wiki/File:Florence_Duomo_from_Michelangelo_hill.jpg
 *   2 Zairon, "Firenze Cattedrale di Santa Maria del Fiore Esterno
 *     Facciata 01.jpg" and "... 02.jpg", CC BY 4.0 (the facade: piers,
 *     portals, rose windows, niche gallery, colours);
 *     https://commons.wikimedia.org/wiki/File:Firenze_Cattedrale_di_Santa_Maria_del_Fiore_Esterno_Facciata_02.jpg
 *   3 Giuseppe Barberis, "Firenze Facciata della Cattedrale di Santa Maria
 *     del Fiore.jpg", public domain engraving (facade composition, side
 *     wall bays and windows);
 *     https://commons.wikimedia.org/wiki/File:Firenze_Facciata_della_Cattedrale_di_Santa_Maria_del_Fiore.jpg
 *   4 Sailko, "Duomo di firenze da terrazza in p. duomo, cupola.JPG" and
 *     "... tribune morte.JPG", CC BY 3.0 (drum panels and oculus, exedrae,
 *     tribune drums and domes);
 *     https://commons.wikimedia.org/wiki/File:Duomo_di_firenze_da_terrazza_in_p._duomo,_cupola.JPG
 *   5 Gzen92, "Cathédrale Santa Maria del Fiore - sommet (Florence).jpg",
 *     CC BY-SA 4.0 (the lantern);
 *     https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Santa_Maria_del_Fiore_-_sommet_(Florence).jpg
 *   6 RoseHAN, "Duomo di Firenze, Firenze, Tuscany.jpg", CC BY-SA 4.0
 *     (from the east: the east tribune, drum panels);
 *     https://commons.wikimedia.org/wiki/File:Duomo_di_Firenze,_Firenze,_Tuscany.jpg
 *   7 Giulio1996Cordignano, edited by MenkinAlRire, "Santa Maria del Fiore from Palazzo
 *     Vecchio-edit.jpg", CC BY-SA 4.0, and Stefano Travasci, "Santa Maria
 *     del Fiore vista da Palazzo Vecchio, Firenze (1).jpg", CC BY 4.0
 *     (elevated from the south-west: massing, roofs);
 *     https://commons.wikimedia.org/wiki/File:Santa_Maria_del_Fiore_from_Palazzo_Vecchio-edit.jpg
 *   8 trolvag, "Battistero, kampanile & Duomo, Florence, Tuscany, Italy -
 *     panoramio.jpg", CC BY-SA 3.0 (facade heights against the dome);
 *     https://commons.wikimedia.org/wiki/File:Battistero,_kampanile_%26_Duomo,_Florence,_Tuscany,_Italy_-_panoramio.jpg
 *   9 Max_Ryazanov, "Florence Cathedral at night.jpg", CC BY-SA 3.0
 *     (night: facade, flanks and drum floodlit, the dome dimmer).
 *     https://commons.wikimedia.org/wiki/File:Florence_Cathedral_at_night.jpg
 * - Terrain: Mapterhorn z13 only (z14-15 404); 0.8 m over 160 m. Elevation 0.
 *
 * Numbers
 * - Measured from OSM: the plan (outline, octagon apothem 26.3 centred at
 *   x 26.1, the tribunes' upper drums half-octagons of apothem 13.5, the
 *   exedrae r 6.8 on the diagonal faces, lantern apothem 4).
 * - Published: 114.5 m to the cross.
 * - Measured on photo 1: lantern base 90.5, drum cornice 55.3 (+ 1 m),
 *   oculus centres 46.5, nave ridge 45, clerestory 40.5, aisle and
 *   chapel cornice 29.2, tribune domes 40.5.
 * - Estimated: facade heights from photos 2, 3, 8 against the aisle cornice
 *   and the drum (side parts 35 with merlons, central cornice 49, gable
 *   apex 56.5, inner piers 58, outer piers 38.5; the engraving gives the
 *   central part about 1.5 times the side parts); rose window r 4 at 40.4;
 *   side oculi r 2.1 at 23; portals (centre 7 m wide, apex 20.5; sides
 *   5 m, apex 16); the clerestory's half-width 11 m (OSM's nave part is
 *   offset); the dome's profile (pointed fifth through the drum cornice and
 *   the eye, scaled to 35 m of rise); ribs 2.6 m wide, 0.7 m proud; lantern
 *   stages (body 92-101, cornice 102.2, cone to 110.5, ball r 1.2 at 111.6).
 * - Simplified: panelling drawn as broad frames per bay, not every slab; no
 *   statues, mosaics, tracery cusps, Mandorla or Canonici portal sculpture.
 *
 * Doubts: the facade's heights are estimated from oblique street photos
 *   (no published elevation found); the low lower-body roofs are drawn as
 *   one flat tiled roof at the cornice, where the real aisle and chapel
 *   roofs are low pitched behind the parapet; the nave roof reads darker
 *   and greyer than the dome in photos but shares the dome's tile colour
 *   (six-material limit). The blind arcade and panel frames are a regular
 *   abstraction of far denser real panelling.
 *
 * Night: the facade and flanks are floodlit (photo 9), the drum and
 *   lantern washed, the dome's tiles dim.
 *
 * Fix pass (2026-12): the polychrome panelling was drawn as stacked panels
 *   (a green panel with a white one 1 cm over it, bands and windows 2-5 cm
 *   off the wall and over each other) and flickered (~30,800 / 29,100 units
 *   at a 3.5 cm gap). Now every band, frame and window lies in one layer,
 *   L1 = 0.06 m off its wall: the green panels are frames (the bars only,
 *   the marble wall shows inside), the arcade arches are outlines, marble
 *   window surrounds and oculus rings on marble walls are dropped (they
 *   were invisible), the central green band is split round the pink one and
 *   broken by the upper windows, the side oculi's frames stop at the pink
 *   band (and the lower side windows' heads at 16.2 + arch, under them), the
 *   tribune windows sit at 30.6 clear of their band; mullions, forks, rose
 *   tracery, statues, gablets and the side portals' frames are solid pieces
 *   standing 0.2 m or more clear; the portals' gables are slabs with their
 *   inlays one layer out. Closed: the facade's back above the aisle roofs
 *   (side parts, centre and piers; it was a front-only shell, open from the
 *   roofs), the slits beside the inner piers, the merlons' backs, the
 *   turret caps' undersides, the nave eaves' west ends, the low model's
 *   cornice soffits. The exedrae's columns now stand on the roof and are
 *   capped. The low model's blind arcade is spaced 5 m (was 4.2) for the
 *   file budget. Flicker 0 in both levels.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { earcut, prism, save, smooth, type XY } from './dc-wwii-memorial'

const TAU = Math.PI * 2

// ---------------------------------------------------------------- plan

/** OSM outline way/43768260 in the model frame (counter-clockwise). */
const OUTLINE: XY[] = [
  [-82.0, 22.4], [-82.0, -21.6], [-1.8, -21.5], [-1.0, -22.8], [3.3, -26.8], [7.2, -26.6],
  [6.9, -37.5], [18.5, -48.7], [34.0, -48.8], [43.7, -37.8], [43.5, -27.2], [46.9, -27.1],
  [52.2, -23.0], [52.2, -18.1], [62.3, -18.3], [73.4, -7.9], [73.7, 7.5], [63.2, 18.2],
  [52.0, 18.2], [51.6, 23.5], [47.7, 27.2], [44.2, 27.3], [44.3, 36.8], [33.8, 47.6],
  [18.0, 47.5], [8.0, 37.5], [7.7, 27.9], [3.4, 28.0], [-0.6, 24.9], [-1.8, 22.4],
]
const YN = 0.4 // nave and facade centre line
const OX = 26.1, OY = -0.35 // octagon (dome) axis
const APO = 26.3 // drum apothem
const LOW = 29.2 // aisle and chapel cornice
const X_F = -82.0 // facade plane

const NAVE_HW = 11 // clerestory half-width
const CLER = 40.5, RIDGE = 45.0
const DRUM_TOP = 55.3
const EYE = 90.5

type Mat = { part: Part; material: any }

function build(detail: boolean): Mat[] {
  const marble = new Part()
  const green = new Part()
  const pink = new Part()
  const tile = new Part()
  const win = new Part()
  const gold = new Part()
  const SEG = detail ? 16 : 10

  // ---------------------------------------------------------- helpers
  const tri = (p: Part, a: V3, b: V3, c: V3, dir: V3) => {
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
    if (n[0] * dir[0] + n[1] * dir[1] + n[2] * dir[2] < 0) p.tri(a, c, b)
    else p.tri(a, b, c)
  }
  const quad = (p: Part, a: V3, b: V3, c: V3, d: V3, dir: V3) => { tri(p, a, b, c, dir); tri(p, a, c, d, dir) }

  /** A vertical wall plane: origin (ox, oy), unit tangent t, outward normal n. */
  type Wall = { o: XY; t: XY; n: XY }
  const at = (w: Wall, u: number, v: number, d = 0): V3 => [w.o[0] + w.t[0] * u + w.n[0] * d, w.o[1] + w.t[1] * u + w.n[1] * d, v]
  const nrm = (w: Wall): V3 => [w.n[0], w.n[1], 0]
  /** A flat polygon in the wall's (u, v) plane, `d` metres out. */
  const flat = (p: Part, w: Wall, ring: XY[], d: number) => {
    for (const [i, j, k] of earcut(ring)) tri(p, at(w, ...ring[i], d), at(w, ...ring[j], d), at(w, ...ring[k], d), nrm(w))
  }
  const rect = (p: Part, w: Wall, u0: number, u1: number, v0: number, v1: number, d: number) =>
    flat(p, w, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], d)
  /** A block standing out of the wall: front face plus its sides and top. */
  const block = (p: Part, w: Wall, u0: number, u1: number, v0: number, v1: number, d0: number, d1: number, top = true) => {
    const t: V3 = [w.t[0], w.t[1], 0]
    rect(p, w, u0, u1, v0, v1, d1)
    quad(p, at(w, u0, v0, d0), at(w, u0, v0, d1), at(w, u0, v1, d1), at(w, u0, v1, d0), [-t[0], -t[1], 0])
    quad(p, at(w, u1, v0, d1), at(w, u1, v0, d0), at(w, u1, v1, d0), at(w, u1, v1, d1), t)
    if (top) quad(p, at(w, u0, v1, d0), at(w, u0, v1, d1), at(w, u1, v1, d1), at(w, u1, v1, d0), [0, 0, 1])
  }
  const circle = (uc: number, vc: number, r: number, n = SEG): XY[] =>
    Array.from({ length: n }, (_, i) => [uc + r * Math.cos((i / n) * TAU), vc + r * Math.sin((i / n) * TAU)] as XY)
  const annulus = (p: Part, w: Wall, uc: number, vc: number, r0: number, r1: number, d: number, n = SEG) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU, b = ((i + 1) / n) * TAU
      quad(p, at(w, uc + r0 * Math.cos(a), vc + r0 * Math.sin(a), d), at(w, uc + r1 * Math.cos(a), vc + r1 * Math.sin(a), d),
        at(w, uc + r1 * Math.cos(b), vc + r1 * Math.sin(b), d), at(w, uc + r0 * Math.cos(b), vc + r0 * Math.sin(b), d), nrm(w))
    }
  }
  /** A pointed (equilateral) arch opening: jambs u0..u1 from v0, springing at vs. */
  const lancet = (u0: number, u1: number, v0: number, vs: number, n = detail ? 5 : 3): XY[] => {
    const s = u1 - u0, pts: XY[] = [[u0, v0], [u1, v0], [u1, vs]]
    // Right arc: centre at the left jamb, radius = span.
    const apexA = Math.PI / 3
    for (let k = 1; k <= n; k++) { const a = (apexA * k) / n; pts.push([u0 + s * Math.cos(a), vs + s * Math.sin(a)]) }
    for (let k = n - 1; k >= 1; k--) { const a = (apexA * k) / n; pts.push([u1 - s * Math.cos(a), vs + s * Math.sin(a)]) }
    pts.push([u0, vs])
    return pts
  }
  const roundArch = (u0: number, u1: number, v0: number, vs: number, n = detail ? 8 : 4): XY[] => {
    const r = (u1 - u0) / 2, c = (u0 + u1) / 2, pts: XY[] = [[u0, v0], [u1, v0]]
    for (let k = 0; k <= n; k++) { const a = (Math.PI * k) / n; pts.push([c + r * Math.cos(a), vs + r * Math.sin(a)]) }
    return pts
  }
  /** The inlay layer: bands, frames and windows lie this far off a wall
   * (one layer only, so no two colours are ever stacked). */
  const L1 = 0.06
  /** A rectangular frame of bar width b: the bars only, no panel under it. */
  const frame = (p: Part, w: Wall, u0: number, u1: number, v0: number, v1: number, b: number, d = L1) => {
    rect(p, w, u0, u1, v0, v0 + b, d)
    rect(p, w, u0, u1, v1 - b, v1, d)
    rect(p, w, u0, u0 + b, v0 + b, v1 - b, d)
    rect(p, w, u1 - b, u1, v0 + b, v1 - b, d)
  }
  /** The band between two outlines with the same number of points. */
  const band = (p: Part, w: Wall, outer: XY[], inner: XY[], d = L1) => {
    for (let i = 0; i < outer.length; i++) {
      const j = (i + 1) % outer.length
      quad(p, at(w, ...outer[i], d), at(w, ...outer[j], d), at(w, ...inner[j], d), at(w, ...inner[i], d), nrm(w))
    }
  }
  /** A convex polygon standing out of the wall from d0 to d1: front and sides. */
  const relief = (p: Part, w: Wall, ring: XY[], d0: number, d1: number) => {
    flat(p, w, ring, d1)
    const cu = ring.reduce((s, q) => s + q[0], 0) / ring.length, cv = ring.reduce((s, q) => s + q[1], 0) / ring.length
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length]
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 1e-6) continue
      const mu = (a[0] + b[0]) / 2 - cu, mv = (a[1] + b[1]) / 2 - cv
      quad(p, at(w, ...a, d0), at(w, ...b, d0), at(w, ...b, d1), at(w, ...a, d1), [w.t[0] * mu, w.t[1] * mu, mv])
    }
  }
  const wallOf = (a: XY, b: XY): Wall & { L: number } => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    return { o: a, t, n: [t[1], -t[0]], L } // outline is CCW, so (ty, -tx) is outward
  }
  /** Surface of revolution about (cx, cy): rows [r, z]; faces right of travel. */
  const lathe = (p: Part, cx: number, cy: number, prof: XY[], n: number, phase = 0, crease = 50) =>
    smooth(p, m => {
      m.loft(prof.map(([r, z]) => Array.from({ length: n }, (_, i) => {
        const a = phase + (i / n) * TAU
        return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] as V3
      })))
    }, crease)
  /** An octagon ring of apothem a about the dome axis, corners on the diagonals of the faces. */
  const oct = (a: number, z: number, cx = OX, cy = OY): V3[] => Array.from({ length: 8 }, (_, i) => {
    const ang = ((i + 0.5) / 8) * TAU, R = a / Math.cos(Math.PI / 8)
    return [cx + R * Math.cos(ang), cy + R * Math.sin(ang), z] as V3
  })

  // ---------------------------------------------------------- lower body
  // OSM's whole outline to the aisle cornice: aisles, chapels, sacristies.
  {
    const ring = OUTLINE
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length]
      quad(marble, [a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], LOW], [a[0], a[1], LOW], [b[1] - a[1], a[0] - b[0], 0])
    }
    for (const [i, j, k] of earcut(ring)) tri(tile, [...ring[i], LOW] as V3, [...ring[j], LOW] as V3, [...ring[k], LOW] as V3, [0, 0, 1])

    // Panelling on every face but the facade's.
    for (let i = 1; i < ring.length; i++) {
      const w = wallOf(ring[i], ring[(i + 1) % ring.length])
      const L = w.L
      if (L < 2.5) continue
      // Base course, string courses and the pink frieze under the cornice.
      rect(green, w, 0, L, 0, 1.4, L1)
      rect(green, w, 0, L, 10.2, 10.8, L1)
      rect(pink, w, 0, L, 25.6, 27.0, L1)
      rect(marble, w, 0, L, 27.6, LOW, 0.25)
      // The cornice's soffit and top (closed in both levels).
      quad(marble, at(w, 0, 27.6, 0), at(w, L, 27.6, 0), at(w, L, 27.6, 0.25), at(w, 0, 27.6, 0.25), [0, 0, -1])
      quad(marble, at(w, 0, LOW, 0), at(w, 0, LOW, 0.25), at(w, L, LOW, 0.25), at(w, L, LOW, 0), [0, 0, 1])
      // The blind arcade under the frieze (photos 1, 6): round arches
      // outlined in green, running round every face (the outline only).
      {
        const sp = detail ? 3.4 : 5.0, u0 = Math.min(1.2, L / 6), span = L - 2 * u0
        const na = Math.max(1, Math.round(span / sp)), aw = span / na
        for (let k = 0; k < na; k++) {
          const a0 = u0 + k * aw + 0.25, a1 = u0 + (k + 1) * aw - 0.25, r = (a1 - a0) / 2
          const sprg = 25.3 - r
          band(green, w, roundArch(a0, a1, Math.min(22.9, sprg - 0.6), sprg, detail ? 6 : 3),
            roundArch(a0 + 0.3, a1 - 0.3, Math.min(23.2, sprg - 0.3), sprg, detail ? 6 : 3))
        }
      }
      // Corner pilasters: green strips at both ends.
      const pw = Math.min(1.2, L / 6)
      rect(green, w, 0, pw, 1.4, 22.9, L1)
      rect(green, w, L - pw, L, 1.4, 22.9, L1)
      // Bays: the long aisle walls have four (20 m), with a green pilaster
      // strip between bays and a tall pointed window in each.
      const long = L > 40
      const nb = long ? 4 : 1
      const bw = L / nb
      for (let k = 0; k < nb; k++) {
        const u0 = k * bw, uc = u0 + bw / 2
        if (k > 0) rect(green, w, u0 - 0.6, u0 + 0.6, 1.4, 22.9, L1)
        // Broad panels framed in green either side of the window.
        if (bw > 7) {
          const half = long ? 2.0 : 1.4
          const gap = (bw - 2 * half) / 2 - pw
          if (gap > 2.5) for (const s of [-1, 1]) {
            const c = uc + s * (half + gap / 2 + 0.2), hw = gap / 2 - 0.5
            frame(green, w, c - hw, c + hw, 2.6, 9.2, 0.45)
            frame(green, w, c - hw, c + hw, 11.8, 21.8, 0.45)
          }
        }
        // The window: pointed (long walls 3.4 m wide); its white frame is
        // the marble wall itself.
        const ww = long ? 1.7 : bw > 7 ? 1.1 : 0
        if (ww > 0) {
          const vs = long ? 18.8 : 18.5
          flat(win, w, lancet(uc - ww, uc + ww, 12.2, vs), L1)
          if (detail) {
            // Two lights: a central mullion and the fork under the head,
            // solid, standing 0.2 m clear of the glass.
            relief(marble, w, [[uc - 0.09, 12.2], [uc + 0.09, 12.2], [uc + 0.09, vs + 0.6], [uc - 0.09, vs + 0.6]], L1, 0.26)
            const span = 2 * ww
            relief(marble, w, [[uc - 0.09, vs + 0.6], [uc + 0.09, vs + 0.6], [uc + 0.09 + span * 0.18, vs + span * 0.55], [uc - 0.09 - span * 0.18, vs + span * 0.55]], L1, 0.26)
          }
        }
        // Side portals (Porta dei Canonici south, della Mandorla north):
        // a gabled marble frame standing out and a bronze door in the third bay.
        if (long && k === 2 && detail) {
          relief(marble, w, [[uc - 2.8, 0], [uc + 2.8, 0], [uc + 2.8, 8.5], [uc, 12.5], [uc - 2.8, 8.5]], 0, 0.35)
          flat(green, w, lancet(uc - 1.6, uc + 1.6, 0, 6.0), 0.35 + L1)
        }
      }
    }
  }

  // ---------------------------------------------------------- clerestory
  {
    const x0 = X_F + 1.5, x1 = OX - APO + 0.4
    const y0 = YN - NAVE_HW, y1 = YN + NAVE_HW
    // Walls (the west end is behind the facade, the east end in the drum).
    quad(marble, [x0, y0, LOW], [x1, y0, LOW], [x1, y0, CLER], [x0, y0, CLER], [0, -1, 0])
    quad(marble, [x1, y1, LOW], [x0, y1, LOW], [x0, y1, CLER], [x1, y1, CLER], [0, 1, 0])
    // The low gabled roof with eaves.
    const e = 0.7
    for (const s of [-1, 1]) {
      const yy = s > 0 ? y1 + e : y0 - e
      quad(tile, [x0, yy, CLER - 0.25], [x1, yy, CLER - 0.25], [x1, YN, RIDGE], [x0, YN, RIDGE], [0, s * 0.3, 1])
      quad(tile, [x0, yy, CLER - 0.25], [x1, yy, CLER - 0.25], [x1, s > 0 ? y1 : y0, CLER - 0.25], [x0, s > 0 ? y1 : y0, CLER - 0.25], [0, 0, -1])
      // The eave's west end, closed against the facade's back.
      const yw = s > 0 ? y1 : y0, zw = CLER - 0.25 + (RIDGE - CLER + 0.25) * (e / (NAVE_HW + e))
      tri(tile, [x0, yy, CLER - 0.25], [x0, yw, CLER - 0.25], [x0, yw, zw], [-1, 0, 0])
    }
    // The bays: a round window in a green square frame, a green strip
    // between bays and the pink frieze under the eaves.
    for (const s of [-1, 1]) {
      const w: Wall = s > 0 ? { o: [x1, y1], t: [-1, 0], n: [0, 1] } : { o: [x0, y0], t: [1, 0], n: [0, -1] }
      const L = x1 - x0, nb = 4, bw = L / nb
      rect(pink, w, 0, L, CLER - 1.6, CLER - 0.4, L1)
      rect(green, w, 0, L, LOW + 0.6, LOW + 1.3, L1)
      for (let k = 0; k < nb; k++) {
        const uc = (k + 0.5) * bw
        rect(green, w, Math.max(0, k * bw - 0.6), k * bw + 0.6, LOW + 1.3, CLER - 1.6, L1)
        frame(green, w, uc - 3.3, uc + 3.3, 31.7, 38.3, 0.45)
        flat(win, w, circle(uc, 35.0, 2.0), L1)
        if (detail) annulus(pink, w, uc, 35.0, 2.0, 2.5, L1)
      }
    }
  }

  // ---------------------------------------------------------- facade
  {
    const F: Wall = { o: [X_F, YN], t: [0, -1], n: [-1, 0] } // u runs south (viewer's right)
    const D = 0.0 // the facade's face
    // The body of the facade, 1.5 m deep, behind the aisle tops.
    const SIDE_TOP = 35.0, CORN = 49.0, APEX = 56.5
    const P_OUT = 22.0, P_IN = 9.4, PW = 2.6 // pier centres and width
    // Side parts and centre as slabs (front faces), the back hidden.
    const slab = (u0: number, u1: number, v1: number) => {
      rect(marble, F, u0, u1, 0, v1, D)
      quad(marble, at(F, u0, v1, D), at(F, u0, v1, -1.5), at(F, u1, v1, -1.5), at(F, u1, v1, D), [0, 0, 1])
    }
    slab(-P_OUT + PW / 2, -P_IN - PW / 2, SIDE_TOP)
    slab(P_IN + PW / 2, P_OUT - PW / 2, SIDE_TOP)
    slab(-P_IN - PW / 2, P_IN + PW / 2, CORN)
    // The central gable: a triangle with raking cornices.
    flat(marble, F, [[-P_IN + PW / 2, CORN], [P_IN - PW / 2, CORN], [0, APEX]], D)
    for (const s of [-1, 1]) {
      const a: V3 = at(F, s * (P_IN - PW / 2), CORN, 0), b: V3 = at(F, 0, APEX, 0)
      const a2: V3 = at(F, s * (P_IN - PW / 2), CORN, -1.5), b2: V3 = at(F, 0, APEX, -1.5)
      const up: V3 = [0, 0, 0.6]
      quad(marble, [a[0] - 0.3, a[1], a[2] + 0.6], [b[0] - 0.3, b[1], b[2] + 0.6], [b2[0], b2[1], b2[2] + 0.6], [a2[0], a2[1], a2[2] + 0.6], [0, -s * 0.6, 1])
      quad(pink, [a[0] - 0.3, a[1], a[2]], [b[0] - 0.3, b[1], b[2]], [b[0] - 0.3, b[1], b[2] + 0.6], [a[0] - 0.3, a[1], a[2] + 0.6], [-1, 0, 0])
      void up
    }
    // Back of the gable (seen from the nave roof side).
    flat(marble, { o: [X_F + 1.5, YN], t: [0, 1], n: [1, 0] }, [[-P_IN, CORN], [P_IN, CORN], [0, APEX]], 0)
    // The back of the facade body 1.5 m behind its face, above the aisle
    // roofs: the side parts, the centre and the piers, closed so the front
    // is not a shell seen from the roofs. The centre's back is drawn both
    // ways across the clerestory's width, closing the slits between the
    // inner piers and the clerestory walls.
    const back = (u0: number, u1: number, v0: number, v1: number) => quad(marble,
      [X_F + 1.5, YN - u0, v0], [X_F + 1.5, YN - u1, v0], [X_F + 1.5, YN - u1, v1], [X_F + 1.5, YN - u0, v1], [1, 0, 0])
    back(-P_OUT + PW / 2, -P_IN - PW / 2, LOW, SIDE_TOP)
    back(P_IN + PW / 2, P_OUT - PW / 2, LOW, SIDE_TOP)
    back(-NAVE_HW, NAVE_HW, LOW, CORN)
    quad(marble, [X_F + 1.5, YN + NAVE_HW, LOW], [X_F + 1.5, YN - NAVE_HW, LOW], [X_F + 1.5, YN - NAVE_HW, CORN], [X_F + 1.5, YN + NAVE_HW, CORN], [-1, 0, 0])
    // The four piers: blocks standing 0.9 m out, rising as turrets.
    const piers: [number, number][] = [[-P_OUT, 38.5], [-P_IN, 58.0], [P_IN, 58.0], [P_OUT, 38.5]]
    for (const [pu, top] of piers) {
      block(marble, F, pu - PW / 2, pu + PW / 2, 0, top, -1.5, 0.9)
      back(pu - PW / 2, pu + PW / 2, 0, top)
      // Green edges and pink inlays on the pier's face.
      rect(green, F, pu - PW / 2, pu - PW / 2 + 0.35, 1.2, top - 2.5, 0.9 + L1)
      rect(green, F, pu + PW / 2 - 0.35, pu + PW / 2, 1.2, top - 2.5, 0.9 + L1)
      for (const v of [11.0, 23.0, 33.0, 44.0]) if (v < top - 3) rect(pink, F, pu - PW / 2 + 0.35, pu + PW / 2 - 0.35, v, v + 1.1, 0.9 + L1)
      // The turret's cap: a small pyramid, closed underneath.
      const c = at(F, pu, top, 0.9 - (PW + 0.4) / 2)
      const h = PW / 2 + 0.2, apex: V3 = [c[0], c[1], top + 2.2]
      const cs: V3[] = [[c[0] - h, c[1] - h, top], [c[0] + h, c[1] - h, top], [c[0] + h, c[1] + h, top], [c[0] - h, c[1] + h, top]]
      for (let k = 0; k < 4; k++) {
        const a = cs[k], b = cs[(k + 1) % 4]
        tri(marble, a, b, apex, [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1], 0.5])
      }
      quad(marble, cs[0], cs[1], cs[2], cs[3], [0, 0, -1])
    }
    // Horizontal bands across the whole front (the green band at 34.2 is
    // broken by the upper windows of the centre).
    for (const [v0, v1, part] of [[0, 1.4, green], [10.6, 11.2, green], [24.6, 25.4, pink], [34.2, SIDE_TOP, green]] as [number, number, Part][]) {
      rect(part, F, -P_OUT + PW / 2, -P_IN - PW / 2, v0, v1, L1)
      rect(part, F, P_IN + PW / 2, P_OUT - PW / 2, v0, v1, L1)
      if (v0 === 34.2) {
        rect(part, F, -P_IN + PW / 2, -6.5, v0, v1, L1)
        rect(part, F, -4.9, 4.9, v0, v1, L1)
        rect(part, F, 6.5, P_IN - PW / 2, v0, v1, L1)
      } else rect(part, F, -P_IN + PW / 2, P_IN - PW / 2, v0, v1, L1)
    }
    rect(pink, F, -P_IN + PW / 2, P_IN - PW / 2, 46.4, 47.4, L1)
    rect(green, F, -P_IN + PW / 2, P_IN - PW / 2, 45.6, 46.4, L1)
    rect(green, F, -P_IN + PW / 2, P_IN - PW / 2, 47.4, CORN, L1)

    // The niche gallery (statues of the apostles) across the front at 26-31.
    {
      const v0 = 26.0, v1 = 31.0
      for (const [a, b] of [[-P_OUT + PW / 2, -P_IN - PW / 2], [-P_IN + PW / 2, P_IN - PW / 2], [P_IN + PW / 2, P_OUT - PW / 2]] as [number, number][]) {
        const n = Math.max(3, Math.round((b - a) / 1.9)), w = (b - a) / n
        for (let k = 0; k < n; k++) {
          const u0 = a + k * w + 0.3, u1 = a + (k + 1) * w - 0.3
          if (detail) {
            flat(green, F, lancet(u0, u1, v0, v1 - (u1 - u0) * 0.87), L1)
            // A statue: a pale block standing in the niche.
            block(marble, F, (u0 + u1) / 2 - 0.35, (u0 + u1) / 2 + 0.35, v0 + 0.2, v1 - (u1 - u0) * 0.87 - 0.2, L1, 0.4)
            // The niche's gablet, solid.
            relief(marble, F, [[u0 - 0.25, v1 - 0.4], [u1 + 0.25, v1 - 0.4], [(u0 + u1) / 2, v1 + 0.9]], 0, 0.25)
          } else {
            flat(green, F, lancet(u0, u1, v0, v1 - (u1 - u0) * 0.87, 2), L1)
          }
        }
      }
    }

    // Portals: the central one 7 m, the side ones 5 m, round-arched doors
    // in gabled frames standing out of the front.
    for (const [uc, half, top] of [[0, 3.5, 20.5], [-15.7, 2.5, 16.0], [15.7, 2.5, 16.0]] as [number, number, number][]) {
      const spring = top - half * 1.9 - half
      block(marble, F, uc - half - 0.6, uc - half, 0, spring + half * 0.6, 0, 0.5)
      block(marble, F, uc + half, uc + half + 0.6, 0, spring + half * 0.6, 0, 0.5)
      // The gable over the arch: a solid slab, its inlays one layer out.
      const G = 0.35
      relief(marble, F, [[uc - half - 0.6, spring], [uc + half + 0.6, spring], [uc + half + 0.6, spring + half * 0.6], [uc, top], [uc - half - 0.6, spring + half * 0.6]], 0, G)
      band(green, F, [[uc - half * 0.7, spring + half * 1.05], [uc + half * 0.7, spring + half * 1.05], [uc, top - half * 0.45]],
        [[uc - half * 0.45, spring + half * 1.2], [uc + half * 0.45, spring + half * 1.2], [uc, top - half * 0.75]], G + L1)
      flat(pink, F, [[uc - half * 0.45, spring + half * 1.2], [uc + half * 0.45, spring + half * 1.2], [uc, top - half * 0.75]], G + L1)
      // The arch: a pink ring round the lunette (mosaic, read as gold-brown).
      band(pink, F, roundArch(uc - half, uc + half, spring, spring), roundArch(uc - half + 0.5, uc + half - 0.5, spring, spring), G + L1)
      flat(gold, F, roundArch(uc - half + 0.5, uc + half - 0.5, spring, spring), G + L1)
      // The door leaves: dark bronze (drawn in the window slate; they
      // read dark by day and the portals are lit at night).
      rect(win, F, uc - half + 0.5, uc + half - 0.5, 0, spring, 0.2)
      // Reveal: the jambs set back.
      rect(marble, F, uc - half, uc - half + 0.5, 0, spring, 0.3)
      rect(marble, F, uc + half - 0.5, uc + half, 0, spring, 0.3)
    }

    // The great rose window over the centre, and the two side oculi.
    for (const [uc, vc, r] of [[0, 40.4, 4.0], [-15.7, 21.2, 2.1], [15.7, 21.2, 2.1]] as [number, number, number][]) {
      flat(win, F, circle(uc, vc, r, detail ? 24 : 12), L1)
      annulus(pink, F, uc, vc, r, r + 0.7, L1, detail ? 24 : 12)
      if (detail) {
        // Spokes of the tracery and its hub, solid, 0.2 m clear of the glass.
        for (let k = 0; k < 12; k++) {
          const a = (k / 12) * TAU, c = Math.cos(a), s = Math.sin(a), q = 0.09
          relief(marble, F, [[uc + c * r * 0.3 - s * q, vc + s * r * 0.3 + c * q], [uc + c * r * 0.3 + s * q, vc + s * r * 0.3 - c * q], [uc + c * r + s * q, vc + s * r - c * q], [uc + c * r - s * q, vc + s * r + c * q]], L1, 0.26)
        }
        annulus(marble, F, uc, vc, r * 0.22, r * 0.32, 0.26, 12)
      }
      // Square green frame round the side oculi (to the pink band).
      if (r < 3) frame(green, F, uc - r - 1.3, uc + r + 1.3, vc - r - 1.3, vc + r + 1.3, 0.45)
    }

    // Pairs of tall windows (bifore) in the side parts and over the centre.
    for (const uc of [-19.2, -12.2, 12.2, 19.2]) {
      flat(win, F, lancet(uc - 0.9, uc + 0.9, 3.5, 7.8), L1)
      flat(win, F, lancet(uc - 0.9, uc + 0.9, 12.6, 16.2), L1)
    }
    for (const uc of [-5.7, 5.7]) flat(win, F, lancet(uc - 0.8, uc + 0.8, 33.5, 38.8), L1)

    // Merlons along the top of the side parts.
    {
      const n = detail ? 7 : 4
      for (const [a, b] of [[-P_OUT + PW / 2, -P_IN - PW / 2], [P_IN + PW / 2, P_OUT - PW / 2]] as [number, number][]) {
        const w = (b - a) / n
        for (let k = 0; k < n; k++) {
          block(marble, F, a + k * w + w * 0.2, a + (k + 1) * w - w * 0.2, SIDE_TOP, SIDE_TOP + 1.3, -1.5, 0)
          back(a + k * w + w * 0.2, a + (k + 1) * w - w * 0.2, SIDE_TOP, SIDE_TOP + 1.3)
        }
      }
    }
  }

  // ---------------------------------------------------------- the drum
  // The octagon from the lower roofs to the dome, every face with a round
  // oculus in a pink ring, green-framed panels either side, and corner
  // strips in white.
  {
    const z0 = LOW, side = 2 * APO * Math.tan(Math.PI / 8)
    const R = oct(APO, 0)
    // Walls.
    for (let i = 0; i < 8; i++) {
      const a = R[i], b = R[(i + 1) % 8]
      const n: V3 = [(a[0] + b[0]) / 2 - OX, (a[1] + b[1]) / 2 - OY, 0]
      quad(marble, [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], DRUM_TOP - 1.0], [a[0], a[1], DRUM_TOP - 1.0], n)
      const w: Wall = { o: [a[0], a[1]], t: [(b[0] - a[0]) / side, (b[1] - a[1]) / side], n: [n[0] / APO, n[1] / APO] }
      const L = side
      // Corner strips (white, standing out) and frames.
      block(marble, w, 0, 1.4, z0, DRUM_TOP - 1.0, 0, 0.35, false)
      block(marble, w, L - 1.4, L, z0, DRUM_TOP - 1.0, 0, 0.35, false)
      rect(green, w, 1.4, L - 1.4, 40.6, 41.4, L1)
      rect(green, w, 1.4, L - 1.4, 52.2, 53.0, L1)
      rect(pink, w, 1.4, L - 1.4, 53.0, DRUM_TOP - 1.0, L1)
      // The oculus.
      const uc = L / 2, vc = 46.6
      flat(win, w, circle(uc, vc, 2.6, detail ? 20 : 12), L1)
      annulus(pink, w, uc, vc, 2.6, 3.6, L1, detail ? 20 : 12)
      // Panels: tall green frames with white fields either side.
      for (const s of [-1, 1]) {
        const c = uc + s * 7.0
        frame(green, w, c - 2.0, c + 2.0, 42.4, 51.4, 0.45)
        // Lower zone panels (between the tribunes' roofs and the band).
        frame(green, w, c - 2.0, c + 2.0, 31.0, 39.6, 0.45)
      }
      if (detail) frame(green, w, uc - 4.6, uc + 4.6, 31.0, 39.6, 0.45)
    }
    // The drum's cornice: a projecting octagonal band.
    const C0 = oct(APO, DRUM_TOP - 1.0), C1 = oct(APO + 0.7, DRUM_TOP - 0.6), C2 = oct(APO + 0.7, DRUM_TOP), C3 = oct(APO - 0.4, DRUM_TOP)
    marble.loft([C0, C1, C2])
    marble.loft([C2, C3])
    // The ballatoio: the gallery built on one face only (south-east).
    if (detail) {
      const i = 6 // face between corners 6 and 7: centred on -45 deg (south-east)
      const a = C0[i], b = C0[(i + 1) % 8]
      const n: XY = [Math.cos(-Math.PI / 4), Math.sin(-Math.PI / 4)]
      const w: Wall = { o: [a[0], a[1]], t: [(b[0] - a[0]) / side, (b[1] - a[1]) / side], n }
      block(marble, w, 0.6, side - 0.6, DRUM_TOP - 3.4, DRUM_TOP - 1.0, 0, 1.0, false)
      const nA = 14, aw = (side - 1.2) / nA
      for (let k = 0; k < nA; k++) flat(green, w, roundArch(0.6 + k * aw + 0.25, 0.6 + (k + 1) * aw - 0.25, DRUM_TOP - 3.1, DRUM_TOP - 2.0, 4), 1.0 + L1)
      // Balustrade on top.
      block(marble, w, 0.6, side - 0.6, DRUM_TOP, DRUM_TOP + 1.0, 0.4, 0.75)
    }
  }

  // ---------------------------------------------------------- the dome
  {
    const A0 = APO - 0.3, AE = 5.2, Z0 = DRUM_TOP, Z1 = EYE
    const D = 2 * A0
    // Pointed-fifth profile (radius 0.8 span), apothem rho -> height.
    const h = (rho: number) => Math.sqrt((0.8 * D) ** 2 - (0.3 * D + rho) ** 2)
    const k = (Z1 - Z0) / h(AE)
    const N = detail ? 20 : 9
    const rows: { a: number; z: number }[] = []
    for (let j = 0; j <= N; j++) {
      // Even steps in height-angle: denser near the top.
      const t = j / N
      const rho = A0 - (A0 - AE) * (1 - Math.cos((t * Math.PI) / 2)) * 0.35 - (A0 - AE) * t * 0.65
      rows.push({ a: rho, z: Z0 + h(rho) * k })
    }
    // The webs: octagon rings lofted, smooth up each web, sharp at corners.
    smooth(tile, m => m.loft(rows.map(r => oct(r.a, r.z))), 30)
    // Eight white ribs over the corners, tapering upward.
    for (let c = 0; c < 8; c++) {
      const ang = ((c + 0.5) / 8) * TAU
      const out: XY = [Math.cos(ang), Math.sin(ang)]
      const strip: V3[][] = rows.map((r, j) => {
        const Rc = r.a / Math.cos(Math.PI / 8)
        const P: V3 = [OX + Rc * out[0], OY + Rc * out[1], r.z]
        const wdt = 1.45 - 0.6 * (j / N), hgt = 0.75 - 0.25 * (j / N)
        // Along the two adjacent faces: directions to the neighbouring corners.
        const side = (dc: number): V3 => {
          const a2 = ((c + 0.5 + dc) / 8) * TAU
          const Q: XY = [OX + Rc * Math.cos(a2), OY + Rc * Math.sin(a2)]
          const L = Math.hypot(Q[0] - P[0], Q[1] - P[1])
          return [P[0] + ((Q[0] - P[0]) / L) * wdt + out[0] * 0.05, P[1] + ((Q[1] - P[1]) / L) * wdt + out[1] * 0.05, r.z + 0.02]
        }
        // The ridge stands out along the dome's normal (radial and up).
        const top: V3 = [P[0] + out[0] * hgt * 0.8, P[1] + out[1] * hgt * 0.8, r.z + hgt * 0.5]
        return [side(-1), top, side(1)]
      })
      smooth(marble, m => {
        for (let j = 0; j < N; j++) {
          const r0 = strip[j], r1 = strip[j + 1]
          // Rows run counter-clockwise (side -1, top, side +1) seen from outside: build quads facing out.
          for (let s = 0; s < 2; s++) {
            const a = r0[s], b = r0[s + 1], c2 = r1[s + 1], d = r1[s]
            const mid: V3 = [(a[0] + c2[0]) / 2, (a[1] + c2[1]) / 2, (a[2] + c2[2]) / 2]
            const dir: V3 = [mid[0] - OX, mid[1] - OY, 0.4]
            const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c2[0] - a[0], c2[1] - a[1], c2[2] - a[2]]
            const nn = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
            if (nn[0] * dir[0] + nn[1] * dir[1] + nn[2] * dir[2] >= 0) m.quad(a, b, c2, d)
            else m.quad(a, d, c2, b)
          }
        }
      }, 60)
    }
    // The eye ring: a white octagonal curb the lantern stands on.
    const E0 = oct(AE, Z1 - 0.2), E1 = oct(AE + 0.9, Z1 - 0.2), E2 = oct(AE + 0.9, Z1 + 0.8), E3 = oct(AE + 0.2, Z1 + 0.8)
    marble.loft([oct(AE, Z1 - 0.6), E0, E1, E2])
    marble.loft([E2, E3])
    marble.cap(E3, true)
  }

  // ---------------------------------------------------------- the lantern
  {
    const zb = EYE + 0.8
    const A = 3.8, body0 = zb + 1.2, body1 = 101.0
    // Plinth.
    marble.loft([oct(5.2, zb), oct(5.2, body0)])
    marble.cap(oct(5.2, body0), true)
    // Body with an arched window in each face.
    marble.loft([oct(A, body0), oct(A, body1)])
    const side = 2 * A * Math.tan(Math.PI / 8)
    const R = oct(A, 0)
    for (let i = 0; i < 8; i++) {
      const a = R[i], b = R[(i + 1) % 8]
      const n: XY = [((a[0] + b[0]) / 2 - OX) / A, ((a[1] + b[1]) / 2 - OY) / A]
      const w: Wall = { o: [a[0], a[1]], t: [(b[0] - a[0]) / side, (b[1] - a[1]) / side], n }
      flat(win, w, roundArch(side / 2 - 0.65, side / 2 + 0.65, body0 + 1.2, body1 - 2.4, detail ? 6 : 3), L1)
      // The buttress at the corner (a): a radial fin, stepped, with a
      // scroll on top.
      const ang = ((i + 0.5) / 8) * TAU
      const out: XY = [Math.cos(ang), Math.sin(ang)], tt: XY = [-out[1], out[0]]
      const Rc = A / Math.cos(Math.PI / 8)
      const bw = 0.35
      const prof: XY[] = [[Rc - 0.3, body0], [Rc + 2.0, body0], [Rc + 2.0, body0 + 1.0], [Rc + 0.8, body0 + 3.6], [Rc + 0.6, body1 - 0.4], [Rc - 0.3, body1 - 0.4]]
      const P = (r: number, z: number, s: number): V3 => [OX + out[0] * r + tt[0] * s * bw, OY + out[1] * r + tt[1] * s * bw, z]
      for (const [i2, j2, k2] of earcut(prof)) for (const s of [-1, 1]) tri(marble, P(...prof[i2], s), P(...prof[j2], s), P(...prof[k2], s), [tt[0] * s, tt[1] * s, 0])
      for (let q = 0; q < prof.length - 1; q++) {
        const [r0, z0] = prof[q], [r1, z1] = prof[q + 1]
        const nrmv: V3 = [out[0] * (z1 - z0), out[1] * (z1 - z0), -(r1 - r0)]
        quad(marble, P(r0, z0, -1), P(r1, z1, -1), P(r1, z1, 1), P(r0, z0, 1), nrmv)
      }
      if (detail) {
        // The volute: a small drum across the buttress's foot.
        const c: V3 = P(Rc + 1.6, body0 + 1.4, 0)
        const n2 = 8, rr = 0.55
        for (let q = 0; q < n2; q++) {
          const a0 = (q / n2) * TAU, a1 = ((q + 1) / n2) * TAU
          const Q = (a: number, s: number): V3 => [c[0] + out[0] * rr * Math.cos(a) + tt[0] * s * (bw + 0.08), c[1] + out[1] * rr * Math.cos(a) + tt[1] * s * (bw + 0.08), c[2] + rr * Math.sin(a)]
          quad(marble, Q(a0, -1), Q(a1, -1), Q(a1, 1), Q(a0, 1), [out[0] * Math.cos((a0 + a1) / 2), out[1] * Math.cos((a0 + a1) / 2), Math.sin((a0 + a1) / 2)])
        }
      }
    }
    // Cornice, the ring of little arches, the cone, ball and cross.
    const c0 = 102.2
    marble.loft([oct(A, body1), oct(A + 0.8, body1 + 0.5), oct(A + 0.8, c0), oct(3.2, c0)])
    marble.loft([oct(3.2, c0), oct(3.2, c0 + 2.1), oct(3.5, c0 + 2.1), oct(3.5, c0 + 2.5), oct(2.9, c0 + 2.5)])
    const coneTop = 110.5
    smooth(marble, m => m.loft([oct(2.9, c0 + 2.5), oct(1.6, 107.0), oct(0.35, coneTop)]), 30)
    if (detail) {
      // Finials round the arch ring.
      const Rr = oct(3.45, 0)
      for (let i = 0; i < 8; i++) {
        const p = Rr[i]
        prism(marble, [[p[0] - 0.22, p[1] - 0.22], [p[0] + 0.22, p[1] - 0.22], [p[0] + 0.22, p[1] + 0.22], [p[0] - 0.22, p[1] + 0.22]], c0 + 2.5, c0 + 3.6, 0.08)
        lathe(marble, p[0], p[1], [[0.01, c0 + 3.6], [0.3, c0 + 3.8], [0.01, c0 + 4.4]], 6)
      }
      // Little arches round the ring.
      const Ra = oct(3.2, 0), sideA = 2 * 3.2 * Math.tan(Math.PI / 8)
      for (let i = 0; i < 8; i++) {
        const a = Ra[i], b = Ra[(i + 1) % 8]
        const n: XY = [((a[0] + b[0]) / 2 - OX) / 3.2, ((a[1] + b[1]) / 2 - OY) / 3.2]
        const w: Wall = { o: [a[0], a[1]], t: [(b[0] - a[0]) / sideA, (b[1] - a[1]) / sideA], n }
        flat(green, w, roundArch(sideA / 2 - 0.5, sideA / 2 + 0.5, c0 + 0.3, c0 + 1.1, 4), L1)
      }
    }
    // Gilt ball and cross.
    smooth(gold, m => {
      const n = detail ? 12 : 8, rows = detail ? 8 : 5, r = 1.2, cz = 111.6
      const rings = Array.from({ length: rows + 1 }, (_, j) => {
        const a = -Math.PI / 2 + (j / rows) * Math.PI
        const rr = j === 0 || j === rows ? 0.001 : r * Math.cos(a)
        return Array.from({ length: n }, (_, i) => [OX + rr * Math.cos((i / n) * TAU), OY + rr * Math.sin((i / n) * TAU), cz + r * Math.sin(a)] as V3)
      })
      m.loft(rings)
    }, 80)
    prism(gold, [[OX - 0.15, OY - 0.15], [OX + 0.15, OY - 0.15], [OX + 0.15, OY + 0.15], [OX - 0.15, OY + 0.15]], 112.7, 114.5, 0.03)
    prism(gold, [[OX - 0.15, OY - 0.7], [OX + 0.15, OY - 0.7], [OX + 0.15, OY + 0.7], [OX - 0.15, OY + 0.7]], 113.4, 113.75, 0.03, true)
  }

  // ---------------------------------------------------------- apse tribunes
  // North, east and south: an upper half-octagon drum on the chapel ring
  // (OSM way/398010693, 694, 695), capped by a ribbed tiled half-dome.
  {
    const TA = 12.0, Z0 = LOW, Z1 = 32.4, ZT = 41.6
    for (const dir of [Math.PI / 2, 0, -Math.PI / 2]) {
      // Centre on the octagon's face.
      const cx = OX + APO * Math.cos(dir), cy = OY + APO * Math.sin(dir)
      // A half octagon with its flats facing out, cut by the drum's face:
      // the end points lie on the face (OSM's polygon pinches them in to
      // 0.8 of the apothem).
      const ring = (a: number, z: number): V3[] => {
        const R = a / Math.cos(Math.PI / 8), pts: V3[] = []
        pts.push([cx + 0.88 * a * Math.cos(dir - Math.PI / 2), cy + 0.88 * a * Math.sin(dir - Math.PI / 2), z])
        for (const d of [-67.5, -22.5, 22.5, 67.5]) pts.push([cx + R * Math.cos(dir + (d * Math.PI) / 180), cy + R * Math.sin(dir + (d * Math.PI) / 180), z])
        pts.push([cx + 0.88 * a * Math.cos(dir + Math.PI / 2), cy + 0.88 * a * Math.sin(dir + Math.PI / 2), z])
        return pts
      }
      const r0 = ring(TA, Z0), r1 = ring(TA, Z1)
      // Walls (four faces between the five ring segments; the end segments run into the drum).
      for (let i = 0; i < r0.length - 1; i++) {
        const a = r0[i], b = r0[i + 1]
        const n: V3 = [(a[0] + b[0]) / 2 - cx, (a[1] + b[1]) / 2 - cy, 0]
        quad(marble, a, b, r1[i + 1], r1[i], n)
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ln = Math.hypot(n[0], n[1])
        const w: Wall = { o: [a[0], a[1]], t: [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: [n[0] / ln, n[1] / ln] }
        if (L < 4) continue
        // A round window in each face and a pink band under the cornice.
        // (the window sits clear below the band; its white ring is the wall)
        flat(win, w, circle(L / 2, 30.6, 0.9, 10), L1)
        rect(pink, w, 0, L, Z1 - 0.7, Z1, L1)
      }
      // Cornice and the ribbed dome: rings shrinking toward the face centre.
      const rows = detail ? 7 : 4
      const domeRings: V3[][] = []
      for (let j = 0; j <= rows; j++) {
        const t = j / rows, ang = (t * Math.PI) / 2
        const a = TA * 1.04 * Math.cos(ang) + 0.01, z = Z1 + 0.4 + (ZT - Z1 - 0.4) * Math.sin(ang)
        domeRings.push(ring(a, z))
      }
      // The cornice lip.
      const lip0 = ring(TA, Z1), lip1 = ring(TA * 1.04, Z1 + 0.4)
      for (let i = 0; i < lip0.length - 1; i++) quad(marble, lip0[i], lip0[i + 1], lip1[i + 1], lip1[i], [lip0[i][0] + lip0[i + 1][0] - 2 * cx, lip0[i][1] + lip0[i + 1][1] - 2 * cy, -0.5])
      smooth(tile, m => {
        for (let j = 0; j < rows; j++) for (let i = 0; i < 5; i++) {
          const a = domeRings[j][i], b = domeRings[j][i + 1], c = domeRings[j + 1][i + 1], d = domeRings[j + 1][i]
          const mx = (a[0] + c[0]) / 2 - cx, my = (a[1] + c[1]) / 2 - cy
          const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
          const nn = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
          if (nn[0] * mx + nn[1] * my + nn[2] * 1 >= 0) m.quad(a, b, c, d)
          else m.quad(a, d, c, b)
        }
      }, 35)
      // White ribs on the dome's three inner corners.
      if (detail) for (const ci of [1, 2, 3, 4]) {
        for (let j = 0; j < rows; j++) {
          const p0 = domeRings[j][ci], p1 = domeRings[j + 1][ci]
          const o0: XY = [p0[0] - cx, p0[1] - cy], l0 = Math.hypot(...o0) || 1
          const tt: XY = [-o0[1] / l0 * 0.35, o0[0] / l0 * 0.35]
          const up = 0.18
          quad(marble, [p0[0] - tt[0], p0[1] - tt[1], p0[2] + up], [p0[0] + tt[0], p0[1] + tt[1], p0[2] + up], [p1[0] + tt[0], p1[1] + tt[1], p1[2] + up], [p1[0] - tt[0], p1[1] - tt[1], p1[2] + up], [o0[0], o0[1], 2])
        }
      }
    }
  }

  // ---------------------------------------------------------- exedrae
  // The four tribune morte on the diagonal faces: half-round, with niches
  // between paired columns, a cornice and a tiled cap.
  {
    const r = 6.6, z0 = LOW, z1 = 36.8, zt = 40.6
    for (const d of [45, 135, 225, 315]) {
      const dir = (d * Math.PI) / 180
      const cx = OX + APO * Math.cos(dir), cy = OY + APO * Math.sin(dir)
      const n = detail ? 12 : 8
      const P = (k: number, rr: number, z: number): V3 => {
        const a = dir - Math.PI / 2 + (Math.PI * k) / n
        return [cx + rr * Math.cos(a), cy + rr * Math.sin(a), z]
      }
      // The wall.
      for (let k = 0; k < n; k++) {
        const a = dir - Math.PI / 2 + (Math.PI * (k + 0.5)) / n
        quad(marble, P(k, r, z0), P(k + 1, r, z0), P(k + 1, r, z1), P(k, r, z1), [Math.cos(a), Math.sin(a), 0])
      }
      // Niches: five dark round-headed recesses, as flat panels on the curve.
      for (let k = 0; k < 5; k++) {
        const a = dir - Math.PI / 2 + (Math.PI * (k + 0.5)) / 5
        const w: Wall = { o: [cx + (r + 0.03) * Math.cos(a), cy + (r + 0.03) * Math.sin(a)], t: [-Math.sin(a), Math.cos(a)], n: [Math.cos(a), Math.sin(a)] }
        flat(detail ? green : win, w, roundArch(-0.95, 0.95, 30.4, 34.2, detail ? 6 : 3), 0.03)
        if (detail) {
          // Paired columns between niches.
          const a2 = dir - Math.PI / 2 + (Math.PI * k) / 5
          if (k > 0) for (const s of [-0.22, 0.22]) {
            const ca = a2 + s / r
            // standing on the roof, capped under the cornice lip
            lathe(marble, cx + (r + 0.25) * Math.cos(ca), cy + (r + 0.25) * Math.sin(ca), [[0.22, z0], [0.2, z1 - 0.6], [0.32, z1 - 0.2], [0.32, z1 + 0.1], [0.01, z1 + 0.1]], 6)
          }
        }
      }
      // Cornice lip and the cap (a half cone-dome).
      const lipR = r + 0.5
      for (let k = 0; k < n; k++) {
        const a = dir - Math.PI / 2 + (Math.PI * (k + 0.5)) / n
        quad(marble, P(k, r, z1), P(k + 1, r, z1), P(k + 1, lipR, z1 + 0.5), P(k, lipR, z1 + 0.5), [Math.cos(a), Math.sin(a), -0.6])
      }
      smooth(tile, m => {
        const rows = detail ? 4 : 2
        for (let j = 0; j < rows; j++) {
          const t0 = j / rows, t1 = (j + 1) / rows
          const r0 = lipR * Math.cos((t0 * Math.PI) / 2) + 0.01, r1 = lipR * Math.cos((t1 * Math.PI) / 2) + 0.01
          const h0 = z1 + 0.5 + (zt - z1 - 0.5) * Math.sin((t0 * Math.PI) / 2), h1 = z1 + 0.5 + (zt - z1 - 0.5) * Math.sin((t1 * Math.PI) / 2)
          for (let k = 0; k < n; k++) {
            const a = P(k, r0, h0), b = P(k + 1, r0, h0), c = P(k + 1, r1, h1), dd = P(k, r1, h1)
            const am = dir - Math.PI / 2 + (Math.PI * (k + 0.5)) / n
            const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
            const nn = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
            if (nn[0] * Math.cos(am) + nn[1] * Math.sin(am) + nn[2] >= 0) m.quad(a, b, c, dd)
            else m.quad(a, dd, c, b)
          }
        }
      }, 40)
    }
  }

  // ---------------------------------------------------------- materials
  const up = (n: V3) => (n[2] > 0.7 ? 0.4 : 1)
  const lit = (k: number) => (_p: V3, n: V3) => k * up(n)
  return [
    // Colours from photos 1, 2, 4, 6 pulled to the palette's lightness:
    // Carrara white, Prato green (dark green-grey, pulled up), Siena pink,
    // the dome's terracotta, bronze-gold for the ball, cross and lunettes.
    { part: marble, material: { ...finish('duomo-marble', 0xede8de), floodlight: (p: V3, n: V3) => (p[2] > 56 ? 0.5 : 1) * up(n) } },
    { part: green, material: { ...finish('duomo-green', 0x6f8476), floodlight: lit(0.8) } },
    { part: pink, material: { ...finish('duomo-pink', 0xd3a597), floodlight: lit(0.8) } },
    { part: tile, material: { ...finish('duomo-tile', 0xb2654b), floodlight: lit(0.25) } },
    { part: win, material: PALETTE.window },
    { part: gold, material: { ...finish('duomo-gold', 0xc9a35a), floodlight: lit(0.6) } },
  ].filter(m => m.part.triangles > 0)
}

const low = build(false)
console.log(Object.fromEntries(low.map(m => [m.material.name, m.part.triangles])))
await save('florence-cathedral', 'Florence Cathedral', low, { bearing: 1.35, osm: 'way/43768260' }, 6500)
{
  const parts = build(true)
  const tris = parts.reduce((n, m) => n + m.part.triangles, 0)
  if (tris > 40000) throw new Error(`detail budget exceeded: ${tris}`)
  const glb = writeGlb('Florence Cathedral (detail)', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 1.35, osm: 'way/43768260' })
  if (glb.length > 1.5 * 1024 * 1024) throw new Error(`detail file budget exceeded: ${glb.length}`)
  const out = new URL('../models/florence-cathedral.detail.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
