/**
 * Strasbourg Cathedral (Cathédrale Notre-Dame de Strasbourg) — procedural,
 * CC0-1.0, no textures.
 * bun generators/strasbourg-cathedral.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/strasbourg-cathedral.glb, the low model: the west massif to its
 *   66 m platform with stepped buttresses, three gabled portals, the great
 *   rose in its square frame, the apostles' gallery and the tall twin
 *   lancets of the tower bays; the south tower's stump with the warden's
 *   house under its copper roof; the north tower's octagon with the four
 *   stair turrets at its corners; the stepped spire of six tiers ringed
 *   with little turrets, the lantern, crown and cross; the nave with its
 *   green copper roof, lean-to aisle roofs, flying buttresses and
 *   pinnacles; the Romanesque transept with its roses and corner turrets,
 *   the octagonal crossing tower, the choir with its two small towers, the
 *   chapels of St Lawrence and St Catherine and the annexes.
 * - models/strasbourg-cathedral.detail.glb, drawn from zoom 16: the same,
 *   with the "harp strings" (free-standing tracery rods standing proud of
 *   the west front over the tower windows, the zone above the portals and
 *   the upper centre, and the octagon's windows), the rose's spokes and
 *   petals, mullions and Y-tracery with roundels in every big window, the
 *   stair turrets as openwork cages with their spiral stairs and the
 *   bridges to the octagon, hexagonal turrets with spirelets on every spire
 *   tier and arched openings in the tiers, openwork flyers, crocketed
 *   pinnacles, archivolts and crocketed wimpergs on the portals, pierced
 *   balustrades on the platform, octagon, eaves and aisles, and the
 *   transept fronts' climbing arcade.
 *
 * Frame: built turned to the church's axis. The nave roof part (OSM
 * way/263644310) runs at 60.5° true, so the placement bearing is 330.5: +x
 * is the axis towards the choir (ENE), +y liturgical north, z up, metres.
 * Origin = area centroid of the outline relation/3541088 (outer way
 * 263644296; lng 7.751022, lat 48.581873). The nave's axis is at y = 0.5.
 *
 * Evidence
 * - OSM relation/3541088 (building=cathedral, height 142.11) and its 460
 *   building:parts, mapped in detail: the west massif way/263644287
 *   (12–66) on way/39550893 (0–22); the south tower top way/233714603 and
 *   way/263644318 (66–72, hipped); the north tower's four stair turrets
 *   way/263644374/376/377/378 (66–102), the octagon's crown way/263644359
 *   (102–104) and the spire tiers way/263644289 (104–108), way/263644399
 *   (112–116), way/263644394 (116–120), way/263644407 (120–124),
 *   way/263644402 (124–128), way/263644395 (128–138), the crown and cross
 *   way/263644404, way/263644315, way/263644329 (to 142); the nave
 *   way/263644310 (10–40, gabled 10, copper), aisles way/263644282 and
 *   way/263644286 (15, roof 5), flyers (the skillion parts 10–28 at the bay
 *   lines x = -31.5, -23, -14.7, -6.6, 2.4, 11.5), outer pinnacles (12–25),
 *   wall pinnacles (30–33); transept way/263644290/293 (25, ridge 30),
 *   its corner turrets (35), the crossing tower way/264291169 (to 52,
 *   pyramidal 7) with its gablets (45–47); choir way/263644031 and
 *   way/263644392 (to 25), its towers way/263644023/029 (35); the chapels
 *   way/263643958 (Sainte-Catherine) and way/263643959 (Saint-Laurent) and
 *   the annexes round the east end.
 * - Published (en/fr.wikipedia "Strasbourg Cathedral"): spire 142 m, the
 *   platform 66 m, length 112 m, nave vault 32 m, the rose 13.6 m across.
 * - Mapterhorn terrain: flat (the model ground at 142.3 m). Elevation 0.
 * - Commons daylight photos (EVIDENCE):
 *   "Strasbourg Cathedral Exterior - Diliff.jpg" (Diliff, CC BY-SA 3.0: the
 *     west front square-on; portals, rose, gallery, the tower bays and the
 *     harp strings, the octagon and spire),
 *   "Cathédrale Notre-Dame de Strasbourg (2014).jpg" and "…, SSW-Teilansicht
 *     (2014).jpg" (JoachimKohler-HB, CC BY-SA 4.0: the south side, the green
 *     copper roofs, the flyers, the aisle and clerestory windows),
 *   "Cathedrale Notre Dame Strasboug France.jpg" (Wolfgang Moroder,
 *     CC BY-SA 4.0: the south side and the whole tower),
 *   "Cathédrale Notre-Dame de Strasbourg from Barrage Vauban.JPG"
 *     (GoginkLobabi, CC BY-SA 4.0: the tower from far off, the profile of
 *     the octagon and spire),
 *   "Cathédrale Notre-Dame de Strasbourg Steeples.jpg" (Andrea Griffini,
 *     CC BY-SA 3.0: the stair turrets and spire tiers),
 *   "Cathédrale Notre-Dame de Strasbourg - France.jpg" (Tom à la rue,
 *     CC BY-SA 2.0), "North side of Strasbourg Cathedral, by night.jpg"
 *     (Tristan from Luxembourg, CC BY 2.0: the north transept's rose and
 *     climbing arcade, floodlit), "Cathédrale Notre-Dame de Strasbourg by
 *     Night.jpg" (Andrea Griffini, CC BY-SA 3.0).
 *
 * Estimated from the west photo (14 px/m from the 66 m platform): the
 * portals 0–17 (centre, wimperg to 28) and 0–14 (sides, to 21); the rose's
 * centre 33.5, radius 6.8; the gallery 42–45.5; the tower bays' lancets
 * 22–41.5 and 47–63; buttresses stepping at 20 and 44. Octagon apothem 6.3
 * (the stair turrets stand 14 m apart in OSM), its lancets 70–96. The
 * spire tiers follow OSM's apothems (6.0, 5.6, 4.65, 3.7, 2.75, 1.85).
 * Aisle eaves 10 and lean-to roofs to 15.5, clerestory eaves 30 (OSM),
 * flyers from the outer piers at about 21 to the clerestory at 28.6.
 * Colours: the pink Vosges sandstone reads red-brown in shade and salmon
 * in sun; pulled to 0xb47b6a with lighter tracery and rods 0xcf9d89; the
 * roofs green copper 0x7fb39a (photos).
 *
 * Doubts: the east end is seen only from above in OSM and not in the
 * photos; the annexes round the choir are simple hipped blocks. The real
 * harp strings cover most of the lower front in several layers; here they
 * are one layer over the main zones. The south tower's top house is drawn
 * from OSM and one oblique photo. Sculpture is left out.
 *
 * Night: the cathedral is floodlit warm (night photos): the stone carries
 * _FLOODLIGHT; the stained glass stays dark (named `glass`).
 *
 * Closed up (2026-12, both levels), after a ray test from inside every
 * volume and a list of open edges: the nave, aisles, transept, choir, its
 * towers, the transept turrets and the annexes were open-topped boxes under
 * roofs that overhang them, so under every eave (and between the aisle
 * bays' lean-to roofs) you looked into the hollow church; their roofs now
 * have soffits, the boxes and the aisle and nave cornices are closed slabs,
 * the massif is closed under the platform's cornice, the crossing tower is
 * capped under its pyramid. The nave roof's east end was open over the
 * crossing: it has a stone gable now. The crossing tower's gablets, the
 * transept gables, the choir gable and the portals' wimpergs were open at
 * the back or below; the balustrades' rails were open below (a local rail()
 * replaces the kit's railing); the spire tiers' corner turrets and their
 * arches were open below and behind; the harp strings now have a sill and a
 * head tying them to the wall. The rose's frame and the apostles' gallery
 * were floating plates: now closed bars between the buttresses. Buttresses
 * and pinnacles: the aisles' outer piers stood 0.15 m off the wall and the
 * clerestory strips 0.1 m off theirs, so the wall pinnacles and the flyers'
 * heads hung in the air: all are bonded in now, on the bay lines (the
 * windows stop 1.5 m short of each); the tower bays' outer lancets ran under
 * the corner buttresses (narrowed 0.3 m); the octagon's bridges ran into the
 * glass of its diagonal lancets (moved below and above them); the portal
 * pinnacles hung 0.15 m off the wall from the springing (now shafts from the
 * ground). Windows buried in the chapels and annexes are gone, and the glass
 * is 0.05 off the stone. The openwork stair turrets (detail) stay openwork:
 * the real ones are.
 */
import { Part, sub, type V3 } from './mesh'
import { finish } from './palette'
import {
  add, archPts, archRise, at, bar, box, cen, circlePts, ebox, fanPlane, flyer, hipRoof, lathe, obox, prism, qf, sweep4, tf, tubePath,
  writeModel, type P2, type PF, type XY,
} from './prague-st-vitus-cathedral'
import { D2R, dir, face, gableRoofY, gableSlab, knob, openFlyer, pin, spike, xy } from './cologne-cathedral'

// ---------------------------------------------------------------------------
// Plan (this frame: +x along the axis towards the choir, +y liturgical north)

const AY = 0.5 // the nave's axis
const XW = -59.1, XM = -34.1 // west face and east face of the west massif
const MY0 = -25.5, MY1 = 26.4 // the massif's south and north faces
const PLAT = 66 // the platform
const NTC: XY = [-46.8, 14.6] // north tower octagon centre
const STC: XY = [-46.0, -13.5] // south tower
const OA = 6.3 // octagon apothem
const HW = 8.6, EAVE = 30, RIDGE = 40 // nave clerestory
const AW = 19.45, AEAVE = 10, ALEAN = 15.5 // aisles
const BAYS = [XM, -31.5, -23.0, -14.7, -6.6, 2.4, 11.5, 21.0]
const XT0 = 21.0, XT1 = 38.6, YT0 = -28.2, YT1 = 30.7, TEAVE = 25, TRIDGE = 30 // transept
const XC: XY = [29.8, 0.55] // crossing tower centre

/** An openwork stair turret: four corner posts, rings, and a spiral core you can see through (detail); solid in low. */
function stairTurret(p: Part, c: XY, h: number, z0: number, z1: number, D: boolean, glass: Part) {
  if (!D) {
    box(p, c[0] - h, c[0] + h, c[1] - h, c[1] + h, z0, z1, true)
    for (const n of [[1, 0], [-1, 0], [0, 1], [0, -1]] as XY[]) {
      const F = face([c[0] + n[0] * h, c[1] + n[1] * h], n)
      fanPlane(glass, F, [[-h * 0.55, z0 + 3], [h * 0.55, z0 + 3], [h * 0.55, z1 - 3], [-h * 0.55, z1 - 3]], 0.05)
    }
    return
  }
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) obox(p, [c[0] + sx * (h - 0.25), c[1] + sy * (h - 0.25)], [1, 0], 0.25, 0.25, z0, z1, true)
  for (let z = z0; z < z1 - 0.5; z += 3.0) box(p, c[0] - h, c[0] + h, c[1] - h, c[1] + h, z, z + 0.35, true, true)
  box(p, c[0] - h - 0.15, c[0] + h + 0.15, c[1] - h - 0.15, c[1] + h + 0.15, z1, z1 + 0.6, true, true)
  lathe(p, c[0], c[1], [[0.45, z0], [0.45, z1]], 6)
  // the spiral of steps round the core
  const steps = Math.floor((z1 - z0) / 0.9)
  for (let i = 0; i < steps; i += 2) {
    const t = i * 40, d = dir(t), z = z0 + i * 0.9
    obox(p, [c[0] + d[0] * (h * 0.5), c[1] + d[1] * (h * 0.5)], d, h * 0.42, 0.28, z, z + 0.25, true, true)
  }
}

/** A roof's soffit: its eave ring closed underneath (facing down), so no eave can be looked up into. */
function soffit(p: Part, ring: XY[], z: number) { prism(p, ring, z, z, false, true) }
/** A closed slab on a wall plane: a..a1 along it, z0..z1, d0..d1 off it (a frame bar or a band, never a floating plate). */
function slab(p: Part, F: PF, a0: number, a1: number, z0: number, z1: number, d0: number, d1: number) {
  const sec = (z: number) => [at(F, a0, z, d0), at(F, a1, z, d0), at(F, a1, z, d1), at(F, a0, z, d1)]
  sweep4(p, [sec(z0), sec(z1)])
}
/** The square underside of a spike (spike() leaves it open), for spikes that overhang their seat. */
function spikeBase(p: Part, c: XY, hu: number, z: number, rot = 0) {
  const r = hu * Math.SQRT2, q = [0, 1, 2, 3].map((i) => dir(rot + 45 + 90 * i)).map((d): V3 => [c[0] + d[0] * r, c[1] + d[1] * r, z])
  qf(p, q[0], q[1], q[2], q[3], [0, 0, -1])
}
/** A pierced balustrade (the kit's railing, but its rail closed underneath: it was open to look up into). */
function rail(p: Part, pts: XY[], z: number, h: number, t: number, gap: number) {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 0.05) continue
    const d: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    obox(p, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d, L / 2 + t / 2, t / 2, z + h - 0.28, z + h, true, true)
    const n = Math.max(1, Math.round(L / gap))
    for (let k = 0; k < n; k++) {
      const s = (k + 0.5) / n
      obox(p, [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s], d, 0.1, t * 0.4, z, z + h - 0.28, false)
    }
  }
}
/** A pier box rising into a pinnacle, its top always closed (the kit's pier leaves it open in the low model). */
function pierC(p: Part, c: XY, u: XY, hu: number, hv: number, z0: number, z1: number, tip: number, D: boolean) {
  obox(p, c, u, hu, hv, z0, z1, true)
  pin(p, c, Math.min(hu, hv) * 0.85, z1, z1 + (tip - z1) * 0.38, tip, D, Math.atan2(u[1], u[0]) / D2R)
}

function build(detail: boolean) {
  const D = detail
  const sand = new Part(), trim = new Part(), roof = new Part(), win = new Part(), door = new Part()
  const parts = [sand, trim, roof, win, door]
  let last = 0
  const mark = (label: string) => {
    const t = parts.reduce((s, q) => s + q.triangles, 0)
    if (process.env.DEBUG) console.log(label.padEnd(14), t - last)
    last = t
  }

  /** A pointed window: flush glass, and in detail bold tracery bars (mullions, Y-forks, a roundel). */
  function win1(F: PF, a0: number, a1: number, z0: number, z1: number, lights = 2, o: { k?: number; roundel?: boolean } = {}) {
    const k = o.k ?? 0.8, w = a1 - a0, rise = Math.min(archRise(w, k), z1 - z0), zs = z1 - rise
    fanPlane(win, F, [[a0, z0], ...archPts(a0, a1, zs, k, D ? 3 : 2), [a1, z0]], 0.05)
    if (!D) return
    const bw = Math.min(0.11, w * 0.025 + 0.05), dd = 0.22, sw = w / lights
    for (let i = 1; i < lights; i++) tubePath(trim, F, [[a0 + sw * i, z0], [a0 + sw * i, zs]], bw, 0, dd, false, false, false)
    const fork = (am: number, half: number, zb: number) => tubePath(trim, F, [[am - half, zb + rise * 0.42], [am, zb], [am + half, zb + rise * 0.42]], bw, 0, dd, false, false, false)
    if (lights === 2) fork((a0 + a1) / 2, w * 0.3, zs)
    if (lights >= 4) { fork((a0 + a1) / 2, w * 0.36, zs); fork(a0 + sw, sw * 0.5, zs - rise * 0.05); fork(a1 - sw, sw * 0.5, zs - rise * 0.05) }
    if (o.roundel ?? lights >= 4) tubePath(trim, F, circlePts((a0 + a1) / 2, zs + rise * 0.55, Math.min(w * 0.2, rise * 0.26), 10), bw, 0, dd, true)
  }
  /** Free-standing "harp strings": slender rods standing proud of a window or wall zone. */
  function harp(F: PF, a0: number, a1: number, z0: number, z1: number, n: number, d = 0.7) {
    if (!D) return
    for (let i = 0; i <= n; i++) {
      const a = a0 + ((a1 - a0) * i) / n
      const P0 = at(F, a, z0, d), P1 = at(F, a, z1, d)
      bar(trim, P0, P1, 0.22, 0.22)
    }
    // the little arches that tie the rods at the top
    for (let i = 0; i < n; i++) {
      const a = a0 + ((a1 - a0) * i) / n, b = a0 + ((a1 - a0) * (i + 1)) / n
      tubePath(trim, { ...F, o: add(F.o, F.n, d - 0.1) }, archPts(a, b, z1 - archRise(b - a, 0.7), 0.7, 2), 0.09, 0, 0.2, false, true, false)
    }
    // a sill and a head tying the screen back to the wall: closed bars, so the layer neither floats nor shows a slot from above
    slab(trim, F, a0 - 0.11, a1 + 0.11, z0 - 0.3, z0, 0, d + 0.11)
    slab(trim, F, a0 - 0.11, a1 + 0.11, z1, z1 + 0.3, 0, d + 0.11)
  }
  /** A gabled portal with archivolts and doors. */
  function portal(F: PF, ac: number, w: number, zTop: number, gTop: number, depth = 1.2, zDoor = 0) {
    const a0 = ac - w / 2, a1 = ac + w / 2, k = 0.7, zs = zTop - archRise(w, k)
    fanPlane(door, F, [[a0, zDoor], [a1, zDoor], [a1, zs - 2.2], [a0, zs - 2.2]], 0.05) // the doors (from zDoor); the tympanum fills the arch above
    // tympanum
    fanPlane(trim, F, [[a0, zs - 2.2], [a1, zs - 2.2], ...archPts(a0, a1, zs, k, D ? 4 : 2).reverse()], 0.06)
    const rings = D ? 3 : 1
    for (let r = 0; r < rings; r++) {
      const e = 0.35 + r * 0.6
      if (D || r === 0) tubePath(trim, F, [[a0 - e, 0], ...archPts(a0 - e, a1 + e, zs, k, D ? 5 : 2), [a1 + e, 0]], 0.28, 0, depth * (1 - r * 0.25))
    }
    const ew = w / 2 + 0.5 + rings * 0.6
    gableSlab(trim, F, ac - ew, ac + ew, zs + 0.5, gTop, 0, 0.5, false, true) // closed underneath: it stands 0.5 proud
    if (D) {
      knob(trim, xy(at(F, ac, 0, 0.3)), gTop - 0.2, 0.5, 2.2)
      // the flanking pinnacles: slender shafts from the ground against the wall (they hung 0.15 m off it from the springing, open below)
      for (const s of [-1, 1]) pin(trim, xy(at(F, ac + s * (ew + 0.4), 0, 0.3)), 0.35, 0, gTop - 3, gTop + 0.5, true)
    }
  }

  // =========================================================================
  // West massif to the platform.
  {
    box(sand, XW, XM, MY0, MY1, 0, PLAT - 1.0, true) // closed under the platform's cornice
    box(trim, XW - 0.6, XM + 0.3, MY0 - 0.6, MY1 + 0.6, PLAT - 1.0, PLAT, true, true)
    if (D) rail(trim, [[XW - 0.4, MY0 - 0.4], [XW - 0.4, MY1 + 0.4], [XM + 0.1, MY1 + 0.4]], PLAT, 1.1, 0.28, 1.5)
    if (D) rail(trim, [[XM + 0.1, MY0 - 0.4], [XW - 0.4, MY0 - 0.4]], PLAT, 1.1, 0.28, 1.5)
    // buttresses on the west face, stepping back, and round the corners
    const F = face([XW, AY], [-1, 0])
    const A = (y: number) => -(y - AY) // a-coordinate on the west face
    for (const y of [MY0 + 1.6, -8.0, 9.0, MY1 - 1.6]) {
      for (const [z0, z1, pr] of [[0, 20, 3.0], [20, 44, 2.2], [44, PLAT + 3, 1.4]] as [number, number, number][]) {
        const q = at(F, A(y), 0, pr / 2)
        obox(sand, xy(q), [0, 1], 1.4, pr / 2, z0, z1, true)
        if (D) gableSlab(trim, face(xy(at(F, A(y), 0, pr)), [-1, 0]), -1.4, 1.4, z1 - 3.2, z1 - 0.2, -pr, 0.05, false, true)
      }
    }
    for (const [y, n] of [[MY0, -1], [MY1, 1]] as [number, number][]) {
      for (const x of [XW + 1.8, (XW + XM) / 2, XM - 1.6]) {
        obox(sand, [x, y + n * 1.1], [1, 0], 1.3, 1.1, 0, 44, true)
        obox(sand, [x, y + n * 0.7], [1, 0], 1.1, 0.7, 44, PLAT + 3, true)
      }
    }
    // portals
    // the doors start 1.4 m up: the map's ground rises 0.9-1.5 m along the west front (Mapterhorn, terrain check)
    portal(F, A(AY), 7.0, 17, 28, 1.6, 1.4)
    portal(F, A(-16.7), 5.0, 14, 21, 1.2, 1.4)
    portal(F, A(17.7), 5.0, 14, 21, 1.2, 1.4)
    // the rose, in a square frame, over the central portal
    {
      const rc = 33.5, R = 6.8
      fanPlane(win, F, circlePts(0, rc, R, D ? 24 : 12), 0.05)
      tubePath(trim, F, circlePts(0, rc, R + 0.3, D ? 24 : 12), 0.4, 0, 0.7, true)
      if (D) {
        tubePath(trim, F, circlePts(0, rc, R * 0.25, 12), 0.15, 0, 0.5, true)
        for (let i = 0; i < 16; i++) {
          const t = (2 * Math.PI * i) / 16
          tubePath(trim, F, [[R * 0.25 * Math.cos(t), rc + R * 0.25 * Math.sin(t)], [R * Math.cos(t), rc + R * Math.sin(t)]], 0.08, 0, 0.45, false, false, false)
          tubePath(trim, F, circlePts(R * 0.82 * Math.cos(t + Math.PI / 16), rc + R * 0.82 * Math.sin(t + Math.PI / 16), R * 0.13, 6), 0.06, 0, 0.35, true)
        }
      }
      // the square frame and spandrels in lighter stone
      // (the frame's sides are the buttresses themselves, which stand at a = ±7.1..9.9)
      for (const [z0, z1] of [[25.5, 26.3], [41.2, 42.0]]) slab(trim, F, -7.1, 7.1, z0, z1, 0, 0.3)
      // the apostles' gallery above the rose: a solid band between the buttresses, its arcade's openings glazed 0.06 proud
      slab(trim, F, -7.1, 7.1, 42.0, 45.5, 0, 0.35)
      if (D) for (let i = 0; i < 12; i++) { const g = -7.0 + i * (14 / 12); fanPlane(win, F, [[g + 0.2, 42.5], [g + 0.97, 42.5], [g + 0.97, 44.6], [g + 0.2, 44.6]], 0.41) }
      // two tall windows above it
      for (const a of [-3.3, 3.3]) win1(F, a - 2.0, a + 2.0, 48, 60, 2)
      harp(F, -7.5, 7.5, 47, 61, 10, 0.8)
    }
    // the tower bays: tall twin lancets behind harp strings, two stages
    for (const yc of [-16.7, 17.7]) {
      for (const [z0, z1] of [[22, 41.5], [47, 63]] as [number, number][]) {
        // narrowed by 0.3 m so the outer lights clear the corner buttresses (they ran 0.2-0.3 m under them)
        for (const off of [-3.3, 3.3]) win1(F, A(yc) + off - 2.25, A(yc) + off + 2.25, z0, z1, 2)
        harp(F, A(yc) - 6.6, A(yc) + 6.6, z0 - 1, z1 + 0.5, 9, 0.8)
      }
    }
    // the central zone between portals and rose: harp strings over the wall
    harp(F, -7.5, 7.5, 18.5, 25, 10, 0.9)
    // the massif's east face, above the nave and aisle roofs: the tower bays' windows
    {
      const Fe = face([XM, AY], [1, 0])
      for (const yc of [-16.7, 17.7]) for (const off of [-3.0, 3.0]) win1(Fe, (yc - AY) + off - 2.0, (yc - AY) + off + 2.0, 44, 62, 2)
      win1(Fe, -2.5, 2.5, 45, 58, 2)
    }
    // windows on the tower sides (north and south faces)
    for (const [y, n] of [[MY0, -1], [MY1, 1]] as [number, number][]) {
      const Fs = face([(XW + XM) / 2, y], [0, n])
      for (const [z0, z1] of [[22, 41.5], [47, 63]] as [number, number][]) for (const a of [-6, 6]) win1(Fs, a - 2.6, a + 2.6, z0, z1, 2)
    }
  }
  mark('massif')

  // South tower stump: the platform with the warden's house under a low copper roof.
  {
    const [cx, cy] = STC
    box(sand, cx - 7.2, cx + 7.2, cy - 6.0, cy + 6.0, PLAT, PLAT + 3.4, true)
    const hr: XY[] = [[cx - 7.5, cy - 6.3], [cx + 7.5, cy - 6.3], [cx + 7.5, cy + 6.3], [cx - 7.5, cy + 6.3]]
    hipRoof(roof, hr, PLAT + 3.4, [[cx - 2, cy], [cx + 2, cy]], PLAT + 6)
    soffit(roof, hr, PLAT + 3.4)
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) obox(sand, [cx + sx * 8.2, cy + sy * 9.8], [1, 0], 1.3, 1.3, PLAT, PLAT + 4.5, true)
  }
  mark('south tower')

  // =========================================================================
  // North tower: octagon with four openwork stair turrets, then the stepped spire.
  {
    const [cx, cy] = NTC
    const r8 = OA / Math.cos(Math.PI / 8)
    lathe(sand, cx, cy, [[r8, PLAT], [r8, 100], [r8 + 0.6, 100.4], [r8 + 0.6, 102], [0, 102]], 8, Math.PI / 8)
    for (let i = 0; i < 8; i++) {
      const tm = 45 * i
      const F = face([cx + OA * Math.cos(tm * D2R), cy + OA * Math.sin(tm * D2R)], dir(tm))
      win1(F, -1.6, 1.6, 70, 96, 2, { k: 0.7 })
      if (D) harp(F, -2.1, 2.1, 69, 97, 3, 0.4)
    }
    if (D) rail(trim, Array.from({ length: 9 }, (_, i) => [cx + (r8 + 0.5) * Math.cos((22.5 + 45 * i) * D2R), cy + (r8 + 0.5) * Math.sin((22.5 + 45 * i) * D2R)] as XY), 102, 1.0, 0.25, 1.2)
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const tc: XY = [cx + sx * 6.95, cy + sy * 7.0]
      stairTurret(sand, tc, 1.5, PLAT, 102, D, win)
      spike(trim, tc, 0.5, D ? 102.6 : 102, 103.4, 105.5) // on the turret's cap (102.6 in detail, the box top in low)
      // bridges tying the turret to the octagon
      // (below and above the octagon's lancets: at 76 and 88 they ran into the glass of the diagonal faces)
      if (D) for (const z of [68, 99]) bar(sand, [tc[0] - sx * 1.4, tc[1] - sy * 1.4, z], [cx + sx * r8 * 0.62, cy + sy * r8 * 0.62, z], 0.45, 0.6)
    }

    // The spire: a stepped octagonal pyramid of eight stacked tiers of little stair turrets,
    // the lantern and the crown (OSM tiers 104/108/112/116/120/124/128, the crown to 142).
    const tiers: [number, number, number][] = [[102, 108, 6.0], [108, 112, 5.6], [112, 116, 4.65], [116, 120, 3.7], [120, 124, 2.75], [124, 128, 1.85]]
    for (const [z0, z1, ap] of tiers) {
      const r = ap / Math.cos(Math.PI / 8), rt = (ap - 0.45) / Math.cos(Math.PI / 8)
      lathe(sand, cx, cy, [[r, z0], [rt, z1 - 0.4], [rt + 0.3, z1 - 0.4], [rt + 0.3, z1], [0, z1]], 8, Math.PI / 8)
      // a little turret at each corner of the tier
      for (let i = 0; i < 8; i++) {
        const t = 22.5 + 45 * i, d = dir(t)
        const pc: XY = [cx + d[0] * (r - 0.15), cy + d[1] * (r - 0.15)]
        const tr = Math.max(0.28, ap * 0.09)
        // they overhang the tier's corner, so their undersides are closed
        if (D) {
          lathe(trim, pc[0], pc[1], [[0, z0 + 0.3], [tr, z0 + 0.3], [tr, z1 + 0.8], [0, z1 + 2.2]], 6)
        } else { spike(trim, pc, tr, z0 + 0.3, z1 + 0.6, z1 + 2.0); spikeBase(trim, pc, tr, z0 + 0.3) }
      }
      // openings in each tier face
      if (D && ap > 2.5) for (let i = 0; i < 8; i++) {
        const tm = 45 * i, apm = (ap + ap - 0.45) / 2
        const F = face([cx + apm * Math.cos(tm * D2R), cy + apm * Math.sin(tm * D2R)], dir(tm))
        const w = ap * 0.32
        tubePath(trim, F, [[-w, z0 + 0.4], ...archPts(-w, w, z1 - 0.9 - w, 0.7, 2), [w, z0 + 0.4]], 0.12, 0, 0.3, false, true, false) // closed back: the tier face leans away behind it
      }
    }
    // lantern, crown and cross
    lathe(sand, cx, cy, [[1.2, 128], [1.0, 133], [1.5, 133.6], [1.5, 134.2], [0.7, 136], [0.6, 138], [1.0, 138.6], [0.25, 140.4], [0, 140.6]], D ? 8 : 6, Math.PI / 8)
    bar(trim, [cx, cy, 140.2], [cx, cy, 142.1], 0.22, 0.22)
    bar(trim, [cx - 0.7, cy, 141.4], [cx + 0.7, cy, 141.4], 0.18, 0.18)
  }
  mark('north tower')

  // =========================================================================
  // Nave, aisles, flyers.
  {
    box(sand, XM, XT0, AY - HW, AY + HW, 0, EAVE - 0.7, true) // closed, under the cornice slab
    // the cornice is a closed slab capping the clerestory; it runs 0.3 into the massif and past the east gable so no end is coplanar
    box(trim, XM - 0.3, XT0 + 0.3, AY - HW - 0.35, AY + HW + 0.35, EAVE - 0.7, EAVE, true, true)
    // copper roof, closed underneath, with the nave's stone east gable over the crossing (it was open to the sky there)
    qf(roof, [XM, AY - HW - 0.4, EAVE], [XT0, AY - HW - 0.4, EAVE], [XT0, AY, RIDGE], [XM, AY, RIDGE], [0, -(RIDGE - EAVE), HW])
    qf(roof, [XM, AY + HW + 0.4, EAVE], [XT0, AY + HW + 0.4, EAVE], [XT0, AY, RIDGE], [XM, AY, RIDGE], [0, RIDGE - EAVE, HW])
    soffit(roof, [[XM, AY - HW - 0.4], [XT0, AY - HW - 0.4], [XT0, AY + HW + 0.4], [XM, AY + HW + 0.4]], EAVE)
    for (const [x, n] of [[XM, -1], [XT0, 1]] as [number, number][]) tf(roof, [x, AY - HW - 0.4, EAVE], [x, AY + HW + 0.4, EAVE], [x, AY, RIDGE], [n, 0, 0]) // its ends (in the massif and the gable)
    gableSlab(sand, face([XT0, AY], [1, 0]), -HW - 0.4, HW + 0.4, EAVE, RIDGE, 0, 0.3, true, false) // on the cornice, just east of the roof's end
    if (D) for (const s of [-1, 1]) parapet([[XM, AY + s * (HW + 0.2)], [XT0, AY + s * (HW + 0.2)]], EAVE, 0.9, true)
    for (const s of [-1, 1]) {
      const yA = AY + s * HW, yO = AY + s * AW
      box(sand, XM, XT0, s < 0 ? yO : yA, s < 0 ? yA : yO, 0, AEAVE - 0.6, true)
      // the aisle's cornice: a closed slab over the whole aisle (between the bays' roofs it was open into the aisle),
      // running 0.3 into the nave, the massif and the transept so none of its faces lies on another wall
      const yi = yA - s * 0.3
      box(trim, XM - 0.3, XT0 + 0.3, s < 0 ? yO - 0.35 : yi, s < 0 ? yi : yO + 0.35, AEAVE - 0.6, AEAVE, true, true)
      if (D) parapet([[XM, yO + s * 0.2], [XT0, yO + s * 0.2]], AEAVE, 0.9, true)
      for (let i = 0; i < BAYS.length - 1; i++) {
        const x0 = BAYS[i] + 0.6, x1 = BAYS[i + 1] - 0.6, xc = (x0 + x1) / 2, w = x1 - x0
        // lean-to copper roof on each bay with its little hipped ends
        const yo = yO + s * 0.3
        const lr: XY[] = s < 0 ? [[x0, yo], [x1, yo], [x1, yA], [x0, yA]] : [[x0, yA], [x1, yA], [x1, yo], [x0, yo]]
        hipRoof(roof, lr, AEAVE, [[x0 + 1.5, yA], [x1 - 1.5, yA]], ALEAN)
        soffit(roof, lr, AEAVE)
        win1(face([xc, yA], [0, s]), -(w / 2 - 0.9), w / 2 - 0.9, ALEAN + 1.2, EAVE - 1.2, 4)
        // the aisle windows: none where the chapels of St Lawrence and St Catherine cover the aisle wall,
        // and on the north side west of them they start above the low annex's roof (they were buried in it)
        if (x0 < 1.2 - 1) win1(face([xc, yO], [0, s]), -(w / 2 - 1.0), w / 2 - 1.0, s > 0 ? 5.6 : 2.5, AEAVE - 1.0, s > 0 ? 2 : 4)
        if (D) for (const sd of [-1, 1]) knob(roof, [xc + sd * w * 0.25, (yA + yO) / 2], AEAVE + (ALEAN - AEAVE) * 0.45, 0.35, 1.2)
      }
      // flying buttresses: outer pier with its pinnacle, a single flyer to the clerestory
      // Every pier, strip and pinnacle stands on the bay lines, where the walls are stone between the windows
      // (the windows stop 1.5 m short of each line). The outer pier is bonded into the aisle wall (it stood
      // 0.15 m off it), the clerestory strip is bonded into the clerestory (0.1 m off) and now in both models,
      // so the wall pinnacle stands on it, and the flyers run into the clerestory instead of stopping in the air.
      for (const x of BAYS.slice(1, -1)) {
        const po: XY = [x, AY + s * (AW + 1.2)]
        pierC(sand, po, [0, s], 1.45, 0.6, 0, 20, 30, D)
        const W: XY = [x, AY + s * (HW + 0.45)]
        obox(sand, W, [0, s], 0.6, 0.55, AEAVE, EAVE - 0.8, true, false) // from the aisle cornice, between the lean-to roofs
        pin(sand, W, 0.5, EAVE - 0.8, EAVE + 1.6, EAVE + 5.5, D)
        const A: XY = [x, AY + s * (HW - 0.2)], B: XY = [x, AY + s * (AW + 0.3)]
        if (D) openFlyer(sand, A, B, 28.6, 21.5, 26.2, 18.6, 0.7)
        else flyer(sand, A, B, 28.6, 21.5, 25.0, 17.8, 0.75, false, 1)
      }
    }
  }
  mark('nave')

  // Transept, crossing tower, choir and the chapels and annexes round them.
  {
    box(sand, XT0, XT1, YT0, YT1, 0, TEAVE, true) // capped: the roof overhangs, and under its eaves the walls were open
    gableRoofY(roof, XT0 - 0.3, XT1 + 0.3, YT0 + 0.3, YT1 - 0.3, TEAVE, TRIDGE, 3) // ends closed, inside the gable slabs
    soffit(roof, [[XT0 - 0.3, YT0 + 0.6], [XT1 + 0.3, YT0 + 0.6], [XT1 + 0.3, YT1 - 0.6], [XT0 - 0.3, YT1 - 0.6]], TEAVE) // to the gable slabs' backs
    for (const y of [YT0, YT1]) {
      const n: XY = [0, y < 0 ? -1 : 1]
      const F = face([(XT0 + XT1) / 2, y], n)
      gableSlab(sand, F, -(XT1 - XT0) / 2 - 0.3, (XT1 - XT0) / 2 + 0.3, TEAVE, TRIDGE + 0.6, -0.6, 0.3, true, true)
      // the Romanesque front: a rose under the gable, round-headed windows, the climbing arcade
      fanPlane(win, F, circlePts(0, 17.5, 3.8, D ? 20 : 10), 0.05)
      tubePath(trim, F, circlePts(0, 17.5, 4.1, D ? 20 : 10), 0.35, 0, 0.5, true)
      if (D) for (let i = 0; i < 8; i++) {
        const t = (2 * Math.PI * i) / 8
        tubePath(trim, F, [[1.1 * Math.cos(t), 17.5 + 1.1 * Math.sin(t)], [3.8 * Math.cos(t), 17.5 + 3.8 * Math.sin(t)]], 0.1, 0, 0.35, false, false, false)
      }
      for (const a of [-5, 5]) win1(F, a - 1.3, a + 1.3, 4, 12, 1, { k: 0.5 })
      if (y < 0) portal(F, 0, 4.2, 9, 12.5, 0.9)
      fanPlane(win, F, circlePts(0, 27.3, 1.0, 10), 0.35)
      if (D) for (let i = 0; i < 7; i++) {
        const a = -6.3 + i * 2.1, zt = TEAVE + (TRIDGE + 0.4 - TEAVE) * (1 - Math.abs(a) / 8.8) - 1.6
        fanPlane(win, { ...F, o: add(F.o, F.n, 0.3) }, [[a - 0.6, TEAVE - 0.5], [a + 0.6, TEAVE - 0.5], ...archPts(a - 0.6, a + 0.6, zt - 0.6, 0.5, 3).reverse()].reverse() as P2[], 0.04)
      }
    }
    for (const [x, y] of [[23.6, -26.8], [36.6, -26.9], [37.4, 29.3], [23.0, 29.5]] as XY[]) {
      box(sand, x - 1.2, x + 1.2, y - 1.2, y + 1.2, 0, 30, true)
      const tr: XY[] = [[x - 1.4, y - 1.4], [x + 1.4, y - 1.4], [x + 1.4, y + 1.4], [x - 1.4, y + 1.4]]
      hipRoof(roof, tr, 30, [[x, y]], 35)
      soffit(roof, tr, 30)
    }
    for (const s of [-1, 1]) for (const y of s < 0 ? [-20, -11.5] : [12.5, 21]) for (const x of [XT0, XT1]) { // clear of the choir's walls
      const n: XY = [x === XT0 ? -1 : 1, 0]
      if (x === XT0) continue // the chapels and aisles cover the transept's west faces (these windows were buried in them)
      win1(face([x, y], n), -2.2, 2.2, 12.6, 22, 2, { k: 0.5 }) // above the annexes' roofs (12) on the east
    }
    // the octagonal crossing tower with its gablets and pyramid roof
    const ap = 7.2, r8 = ap / Math.cos(Math.PI / 8)
    lathe(sand, XC[0], XC[1], [[r8, TEAVE], [r8, 45], [0, 45]], 8, Math.PI / 8) // on the transept's capped top
    lathe(roof, XC[0], XC[1], [[0, 45], [r8 + 0.3, 45], [0.2, 53.5], [0, 53.5]], 8, Math.PI / 8) // closed underneath
    for (let i = 0; i < 8; i++) {
      const tm = 45 * i, F = face([XC[0] + ap * Math.cos(tm * D2R), XC[1] + ap * Math.sin(tm * D2R)], dir(tm))
      gableSlab(sand, F, -2.6, 2.6, 44.6, 48.2, -0.8, 0.2, true, true) // back and bottom closed: it rose open above the roof
      for (const a of [-1.3, 1.3]) win1(F, a - 0.75, a + 0.75, 33, 40.5, 1, { k: 0.5 })
    }
    knob(trim, XC, 53.2, 0.25, 1.8)
    // choir with its two small flanking towers
    box(sand, XT1, 51.1, -7.9, 9.2, 0, 20, true)
    qf(roof, [XT1, -8.2, 20], [51.1, -8.2, 20], [51.1, 0.65, 25.5], [XT1, 0.65, 25.5], [0, -1, 1.6])
    qf(roof, [XT1, 9.5, 20], [51.1, 9.5, 20], [51.1, 0.65, 25.5], [XT1, 0.65, 25.5], [0, 1, 1.6])
    soffit(roof, [[XT1, -8.2], [50.6, -8.2], [50.6, 9.5], [XT1, 9.5]], 20) // to the east gable's back
    // its west end against the transept: closed (the ridge stood 0.5 m above the transept's eave, open)
    tf(roof, [XT1, -8.2, 20], [XT1, 9.5, 20], [XT1, 0.65, 25.5], [-1, 0, 0])
    gableSlab(sand, face([51.1, 0.65], [1, 0]), -9.0, 9.0, 20, 25.7, -0.5, 0.3, true, true)
    win1(face([51.1, 0.65], [1, 0]), -2, 2, 7, 17, 2, { k: 0.5 })
    for (const y of [-5.9, 7.3]) {
      box(sand, 47.4, 50.8, y - 1.6, y + 1.6, 0, 30, true)
      const cr: XY[] = [[47.2, y - 1.8], [51.0, y - 1.8], [51.0, y + 1.8], [47.2, y + 1.8]]
      hipRoof(roof, cr, 30, [[49.1, y]], 35)
      soffit(roof, cr, 30)
    }
    // annexes
    const annex = (x0: number, x1: number, y0: number, y1: number, ze: number, zr: number) => {
      box(sand, x0, x1, y0, y1, 0, ze, true)
      const ring: XY[] = [[x0 - 0.2, y0 - 0.2], [x1 + 0.2, y0 - 0.2], [x1 + 0.2, y1 + 0.2], [x0 - 0.2, y1 + 0.2]]
      const lx = x1 - x0 > y1 - y0, m = (Math.abs((lx ? x1 - x0 : y1 - y0)) - Math.abs(lx ? y1 - y0 : x1 - x0)) / 2
      const cxa = (x0 + x1) / 2, cya = (y0 + y1) / 2
      hipRoof(roof, ring, ze, lx ? [[cxa - m, cya], [cxa + m, cya]] : [[cxa, cya - m], [cxa, cya + m]], zr)
      soffit(roof, ring, ze)
    }
    annex(1.2, 21.0, AY + AW, 31.7, 10, 20) // Chapelle Saint-Laurent
    annex(1.8, 21.0, -27.9, AY - AW, 10, 15) // Chapelle Sainte-Catherine
    annex(-2.5, 18.6, -37.1, -27.9, 8, 10)
    annex(37.9, 51.1, -19.5, -7.9, 10, 12)
    annex(38.3, 51.1, 9.2, 19.5, 10, 12)
    annex(37.6, 51.3, -40.9, -28.2, 11, 13)
    annex(51.1, 58.1, -18.7, 19.3, 6, 8)
    annex(-39.2, -0.2, AY + AW, 35.3, 5, 6.5)
    for (const [x0, x1, y] of [[1.8, 21, -27.9], [1.2, 21, 31.7]] as [number, number, number][]) {
      const F = face([(x0 + x1) / 2, y], [0, y < 0 ? -1 : 1])
      for (const a of [-6, 0, 6]) win1(F, a - 1.8, a + 1.8, 2.5, 9, 2, { k: 0.5 })
    }
  }
  mark('east end')

  function parapet(pts: XY[], z: number, h: number, pierced = false) {
    if (pierced) { rail(trim, pts, z, h, 0.28, 1.6); return }
    for (let i = 0; i < pts.length - 1; i++) ebox(trim, pts[i], pts[i + 1], 0.3, z, z + h)
  }

  const lit = (base: number) => (_p: V3, n: V3) => (n[2] > 0.7 ? 0.35 : base)
  return [
    { part: sand, material: { ...finish('strasbourg-sandstone', 0xb47b6a), floodlight: lit(1) } },
    { part: trim, material: { ...finish('strasbourg-sandstone-light', 0xcf9d89), floodlight: lit(1) } },
    { part: roof, material: { ...finish('strasbourg-copper', 0x7fb39a), floodlight: lit(0.5) } },
    // stained glass, dark at night: the floodlit stone is what glows
    { part: win, material: { name: 'glass', color: 0x64798a, roughness: 0.35 } },
    { part: door, material: finish('strasbourg-door', 0x6e5548) },
  ]
}

void sub; void cen; void tf; void prism; void dir
if (import.meta.main) {
  const extras = { name: 'Strasbourg Cathedral', source: 'generators/strasbourg-cathedral.ts' }
  const nl = !!process.env.NOLIMIT
  await writeModel('strasbourg-cathedral.glb', 'Strasbourg Cathedral', build(false), nl ? 1e9 : 6500, nl ? 1e9 : 255_000, extras)
  await writeModel('strasbourg-cathedral.detail.glb', 'Strasbourg Cathedral', build(true), nl ? 1e9 : 40_000, nl ? 1e9 : 1536 * 1024, extras)
}
