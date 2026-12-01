/**
 * Monumento à Independência do Brasil (Ipiranga), São Paulo — procedural,
 * CC0-1.0, no textures. bun generators/sao-paulo-monumento-a-independencia.ts
 *
 * Ettore Ximenes' granite and bronze altar of the nation (1922-26), with
 * Manfredo Manfredi's crypt in the base. Frame: x across the front, y along
 * the axis; the grand stair and the bronze frieze face -y, which is south
 * (towards the Museu Paulista) at the placement bearing of 354.5. Anchor
 * -46.6103, -23.5794, on the terrace's back half; OSM coordinates below are
 * in this frame.
 *
 * Plan from OSM, in this frame:
 * - way/467691052, the base and crypt (OSM 6.2 m): 37.4 m across
 *   (x ±18.7) and y -18.7..5.5, with a central projection to y -30 on the
 *   stair side;
 * - way/323831238, the pedestal (min 6.2, OSM 20.9 m): x ±6.3,
 *   y -15.3..-0.8. 20.9 m is the top of the bronze group (a lidar-derived
 *   GeoSampa height); see below.
 * Sizes from p2, scaled by the OSM pedestal width (12 m, ~25 px/m there,
 * ~28 px/m at the frieze): stair landing 3.4 m; the frieze block 18.4 m
 * wide between its corner pylons, to 7.5 m; pylons 3.2 m square to 8.4 m,
 * urns to 9.9 m; the ornate attic to 9 m, two steps, the 7.2 m die to
 * 13.2 m, cornice and crown to 14.6 m; the group from there to 20.9 m.
 * Those add up to the OSM top, so 20.9 m is the top of the bronze group. The flanking statue groups and
 * the group on top are drawn as bold bronze masses (ESTIMATED sizes): the
 * horsemen round Pedro I, and the standing figure with the flag.
 *
 * Colours from p2-p5: pale grey granite, dark green bronze. Night: the
 * monument is floodlit.
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Monumento à Independência e Riacho do Ipiranga.jpg — Igor Rando, CC BY-SA 4.0 (aerial)
 *  p2 Monumento à Independência 02.jpg — Zé Carlos Barretta, CC BY 2.0
 *  p3 Monumento à Independência 2.jpg — Arimart, CC BY-SA 4.0
 *  p4 Monumento à Independência 11.jpg — Arimart, CC BY-SA 4.0
 *  p5 Monumento à Independência 6.jpg — Arimart, CC BY-SA 4.0
 *  p6 Monumento à Independência do Brasil (4266937541).jpg — Rodrigo Soldon, CC BY 2.0
 * Look-only sources: none. Doubts: the wide plaza stairs and the stepped
 * terraces round the monument belong to the park and are left to the map;
 * the stair is drawn across the monument's width only.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { bbox, box, cylinder, faces, finishModel, fpanel, ledge, rect, type Rect } from './sao-paulo-ipiranga-west-kit'

const granite = new Part(), trim = new Part(), bronze = new Part()

const LAND = 3.4 // stair landing / terrace
const FRIEZE = 7.5

// Terrace with the crypt inside, and the grand stair on the south.
const terrace = rect(-18.7, 18.7, -18.6, 5.5)
box(granite, terrace, 0, LAND)
ledge(trim, terrace, LAND - 0.5, 0.25, 0.5, true)
{
  const n = 7, y0 = -30.0, y1 = -18.6
  for (let i = 0; i < n; i++) {
    const ya = y0 + ((y1 - y0) * i) / n
    box(granite, rect(-18.7, 18.7, ya, y1), 0, (LAND * (i + 1)) / n)
  }
}
// The side stairs (east and west), short flights up to the landing.
for (const e of [-1, 1]) {
  const n = 5
  for (let i = 0; i < n; i++) {
    const d = 5.5 * (1 - i / n)
    const r = e > 0 ? rect(18.7, 18.7 + d, -14, 1) : rect(-18.7 - d, -18.7, -14, 1)
    box(granite, r, 0, (LAND * (i + 1)) / (n + 1))
  }
}

// The frieze block on the terrace: bronze relief on the front, plain sides.
const inner = rect(-9.2, 9.2, -16.6, 1.6)
box(granite, inner, LAND, FRIEZE - 0.7)
ledge(trim, inner, FRIEZE - 0.8, 0.4, 0.8, true)
{
  const F = faces(inner)
  fpanel(bronze, F.s, 2.4, 16.0, LAND + 0.7, FRIEZE - 1.3, 0.25)
  fpanel(bronze, F.n, 3.0, 15.4, LAND + 0.9, FRIEZE - 1.5, 0.2)
  // Seated figures in front of the pylons, and the eternal-flame altar on the stair.
  for (const x of [-4.6, 4.6]) bbox(bronze, rect(x - 0.7, x + 0.7, -17.9, -16.7), LAND, LAND + 2.2, 0.35)
  box(granite, rect(-3.0, 3.0, -26.5, -23.8), 0, 2.6)
  bbox(bronze, rect(-0.9, 0.9, -25.6, -24.6), 2.6, 3.8, 0.3)
}
// The four corner pylons with their bronze urns.
for (const x of [-7.6, 7.6]) for (const y of [-16.6, 1.6]) {
  const r = rect(x - 1.6, x + 1.6, y - 1.6, y + 1.6)
  bbox(granite, r, LAND, 8.4, 0.3, false)
  ledge(trim, r, 8.1, 0.25, 0.8, true)
  cylinder(bronze, x, y, 0.85, 8.9, 9.9, 10, true, 1.2)
}
// Flanking statue groups on their own plinths beside the frieze.
for (const x of [-11.4, 11.4]) {
  bbox(granite, rect(x - 1.3, x + 1.3, -17.2, -14.6), LAND, LAND + 2.0, 0.3)
  bbox(bronze, rect(x - 1.0, x + 1.0, -16.7, -15.1), LAND + 2.0, LAND + 4.6, 0.45)
  cylinder(bronze, x, -15.9, 0.4, LAND + 4.6, LAND + 5.2, 8, true, 0.28)
}

// The pedestal (OSM part way/323831238): ornate attic over the frieze, two steps, the die, cornice and crown.
const ped = rect(-6.0, 6.0, -15.3, -0.8)
const inset = (r: Rect, dx: number, dy = dx) => rect(r.x0 + dx, r.x1 - dx, r.y0 + dy, r.y1 - dy)
box(granite, ped, FRIEZE - 0.7, 9.0)
ledge(trim, ped, 8.6, 0.25, 0.5, true)
box(granite, inset(ped, 1.0), 9.1, 9.7)
box(granite, inset(ped, 1.8, 2.0), 9.7, 10.3)
const die = inset(ped, 2.4, 2.6)
bbox(granite, die, 10.3, 13.2, 0.3)
ledge(trim, die, 13.2, 0.5, 0.6, true)
{
  const F = faces(die)
  for (const f of [F.s, F.n]) fpanel(trim, f, 1.6, 5.6, 11.0, 12.8, 0.12)
}
const crown = inset(ped, 3.6, 3.9)
bbox(granite, crown, 13.8, 14.6, 0.25)

// The bronze group on top: Pedro I among the horsemen, the standing figure with the flag.
{
  const cy = -8.0, z = 14.6
  for (const [x, y, w, d, h] of [
    [-1.9, -1.7, 1.3, 2.8, 2.9], [1.9, -1.7, 1.3, 2.8, 2.9], // front horses
    [-1.9, 1.9, 1.3, 2.6, 2.7], [1.9, 1.9, 1.3, 2.6, 2.7], // rear horses
    [0, 0, 2.4, 3.6, 1.9], // the central mass
  ] as [number, number, number, number, number][]) {
    bbox(bronze, rect(x - w / 2, x + w / 2, cy + y - d / 2, cy + y + d / 2), z, z + h, 0.35)
  }
  for (const [x, y] of [[-1.9, -2.0], [1.9, -2.0], [-1.9, 1.7], [1.9, 1.7]]) cylinder(bronze, x, cy + y, 0.4, z + 2.7, z + 4.1, 8, true, 0.3)
  // The standing figure on the central mass, the flag pole and furled flag.
  cylinder(bronze, 0, cy + 0.2, 0.6, z + 1.9, z + 4.3, 10, false, 0.4)
  cylinder(bronze, 0, cy + 0.2, 0.4, z + 4.3, z + 4.9, 10, true, 0.28)
  cylinder(bronze, 0.5, cy, 0.13, z + 2.8, 20.9, 6, true, 0.09)
  const fx = 0.5, fy = cy
  const flag: V3[] = [[fx, fy, 20.6], [fx + 0.2, fy - 1.5, 19.9], [fx, fy, 18.6]]
  bronze.tri(flag[0], flag[1], flag[2])
  bronze.tri(flag[0], flag[2], flag[1])
}

const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.8)
await finishModel('sao-paulo-monumento-a-independencia', 'Monumento à Independência', [
  { part: granite, material: { ...finish('ipiranga-granite', 0xe7e3da), floodlight: lit } },
  { part: trim, material: { ...finish('ipiranga-granite-trim', 0xf3efe6), floodlight: lit } },
  { part: bronze, material: { ...finish('ipiranga-bronze', 0x5d6f63, 0.6), floodlight: lit } },
], { bearing: 354.5, osm: 'way/467691052', footprint: [48.4, 35.5], height: 20.9 })
