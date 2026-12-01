/**
 * MorumBIS, Estádio Cícero Pompeu de Toledo (São Paulo; Vilanova Artigas,
 * opened 2 October 1960, completed 1970) — procedural, CC0-1.0, no
 * textures.  bun generators/sao-paulo-morumbis.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 354: model +y
 * runs along the bowl's long axis. The OSM outline (building=stadium
 * relation/9943539) fits a superellipse of exponent 2.2 best at 354 (174):
 * outer way/715674754 half-axes 110.9 x 133.6 m, inner way/715674753 (the
 * seat front, the top of the pitch wall) 75 x 99.5 m. Anchor -46.720130,
 * -23.600091, the centre of both fits (within a metre of each other).
 *
 * Plan. The stands are a family of offset superellipses about the centre,
 * P(d, t) = ((75 + d) c(t), (99.5 + d) s(t)), with c, s the superellipse's
 * cos/sin (exponent 2.2). d is the distance out from the seat front; the
 * outline is d = 35.5 (110.5 x 135 here, against 110.9 x 133.6 in OSM).
 *   d 0-14     lower tier, z 1.5-9 (red seats);
 *   d 14-16    the ring of boxes under the upper tier, glazed face z 9-12;
 *   d 16-34.5  upper tier, z 13-31.5 (red seats);
 *   d 34.5-36  the plain concrete parapet and fascia, z 29.8-33;
 *   d 27-36    the upper tier's underside, raked out over the street, with
 *              72 radial ribs under it (fachada, mtv, enio1);
 *   d 25.5     the concourse wall (dark, glazed), z 0-19.5, behind four
 *              deep concrete floor bands at z 4, 8.6, 13.2, 17.6 and the piers.
 * Floodlights: a straight steel truss over the rim on each long side,
 * carried by two concrete pylons standing outside the facade (enio1, the
 * pylon and its truss; horcoff, the far side's truss on two pylons; the
 * mueseler aerial, the west truss).
 *
 * Heights: ESTIMATED from the photos. The street facade (mtv, fachada)
 * shows three floor bands, the soffit and the parapet over about 24 m; the
 * field is about 9 m below the west street (the map's terrain, below, and
 * the aerial, where the lower tier drops below the concourse), so the rim
 * stands about 33 m above the field. The truss tops are about 42 m.
 *
 * Elevation 0: the map's Mapterhorn terrain (z12 only here; z13-15 404)
 * already shows the pit: about 1-2 m under the field, 9-14 m round the
 * west and north, up to 20-25 m on the east hillside. y = 0 is the field,
 * the lowest ground under the footprint, so the outer walls run down to
 * the field's level and sink into the higher ground round them, as the
 * real bowl is dug into the hill.
 *
 * Colours from the daylight photos, pulled to the palette's lightness:
 * raw grey-beige concrete; red seats in both tiers (mueseler); the dark
 * glazed concourse behind the bands; pale grey steel trusses.
 *
 * terrain.ts check (z12): 7,300 of 39,000 m² of tops end up under the
 * drawn terrain, deepest 7.7 m: the lower facade bands on the west, which
 * really are below the street there, and the front of the east lower
 * tier, where the 30 m terrain pixels smooth the pit's steep east side.
 * Kept true to the photos (docs/evidence.md, terrain wrong for the site).
 *
 * Evidence (all EVIDENCE):
 *  - OSM: building relation/9943539 (outer way/715674754, inner
 *    way/715674753), leisure=stadium way/715674760 (Q821761, capacity
 *    67,052, opened 1960-10-02).
 *  - Photos, Wikimedia Commons:
 *    - mueseler: Arne Müseler, "Estádio do Morumbi.jpg", CC BY-SA 3.0 de:
 *      aerial from the south-east: the bowl, seats, trusses, facade bands.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Morumbi.jpg
 *    - mtv, fachada: Mtvdanilo, "Estádio do Morumbi em 2023.jpg" and
 *      "Fachada do Estádio do Morumbi em 2023.jpg", CC BY-SA 4.0: the main
 *      facade (Portão 1): parapet, raked ribs under the upper tier, bands.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Morumbi_em_2023.jpg
 *      https://commons.wikimedia.org/wiki/File:Fachada_do_Est%C3%A1dio_do_Morumbi_em_2023.jpg
 *    - enio1: enioprado, "Estádio Cícero Pompeu de Toledo - Morumbi -
 *      panoramio (1).jpg", CC BY-SA 3.0: a floodlight pylon and its truss.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_C%C3%ADcero_Pompeu_de_Toledo_-_Morumbi_-_panoramio_(1).jpg
 *    - horcoff: Horcoff, "Estádio do Morumbi, 2018.jpg", CC BY 4.0: inside
 *      at night: the two tiers, the box ring, the truss on two pylons.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Morumbi,_2018.jpg
 *    - afm1: Arte Fora do Museu, "Estádio Cícero Pompeu de Toledo (Estádio
 *      do Morumbi) João Batista Vilanova Artigas (5878286281).jpg",
 *      CC BY 2.0: the facade at dusk, long side.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_C%C3%ADcero_Pompeu_de_Toledo_(Est%C3%A1dio_do_Morumbi)Jo%C3%A3o_Batista_Vilanova_Artigas_(5878286281).jpg
 *  - No lidar, NAIP or commercial imagery. Mapterhorn z12 terrain only.
 *
 * Invented or simplified: the tiers are smooth rakes; the box ring is one
 * dark band; the seat mosaic (white and black accents) is all red; the
 * trusses are solid bands, both sides alike (the aerial shows the west one
 * plainly; the east one is partly hidden behind the scoreboard); the
 * scoreboards, the ramps and the low annexes are left out. Doubts: every
 * height (no published section found); the field depth below each street.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { face, strip, beam as openBeam, nrm3, crs, vsub, vadd, vmul } from './seoul-world-cup-stadium'

/**
 * The Seoul kit's box beam, which closes only its far end, with its start
 * closed too, so no member shows a hollow end. Used by this batch's
 * São Paulo stadiums.
 */
export function beam(p: Part, path: V3[], w: number, d: number, upHint: V3 = [0, 0, 1]) {
  openBeam(p, path, w, d, upHint)
  const t = nrm3(vsub(path[Math.min(1, path.length - 1)], path[0]))
  const s = nrm3(crs(t, upHint)), u = crs(s, t), c = path[0]
  const corner = (a: number, b: number) => vadd(c, vadd(vmul(s, (a * w) / 2), vmul(u, (b * d) / 2)))
  face(p, [corner(1, 1), corner(-1, 1), corner(-1, -1), corner(1, -1)], vmul(t, -1))
}

/**
 * An oval bowl as a family of offset superellipses: P(d, t) for offset d
 * out from (a0, b0) at parameter t, exponent e.
 */
function bowl(a0: number, b0: number, e: number) {
  const c = (t: number) => Math.sign(Math.cos(t)) * Math.pow(Math.abs(Math.cos(t)), 2 / e)
  const s = (t: number) => Math.sign(Math.sin(t)) * Math.pow(Math.abs(Math.sin(t)), 2 / e)
  const P = (d: number, t: number, z: number): V3 => [(a0 + d) * c(t), (b0 + d) * s(t), z]
  /** Outward horizontal normal at t (the superellipse's gradient), at offset d. */
  const outN = (t: number, d = 0): V3 => {
    const x = (a0 + d) * c(t), y = (b0 + d) * s(t)
    const gx = Math.sign(x) * Math.pow(Math.abs(x / (a0 + d)), e - 1) / (a0 + d)
    const gy = Math.sign(y) * Math.pow(Math.abs(y / (b0 + d)), e - 1) / (b0 + d)
    return nrm3([gx, gy, 0])
  }
  const ts = (n: number, range?: [number, number]) => range
    ? Array.from({ length: n + 1 }, (_, k) => range[0] + ((range[1] - range[0]) * k) / n)
    : Array.from({ length: n }, (_, k) => (k / n) * 2 * Math.PI)
  /**
   * Lofts a (d, z) profile round the ring at n samples (or over a range of
   * t). side +1 shows the profile's left: up and inward for a line rising
   * outward, so seats and roofs take +1 and outer walls -1.
   */
  const loft = (p: Part, n: number, prof: [number, number][], side: 1 | -1, range?: [number, number], flat = false) => {
    const tt = ts(n, range)
    for (let i = 0; i < prof.length - 1; i++) {
      const [d0, z0] = prof[i], [d1, z1] = prof[i + 1]
      const nd = -(z1 - z0) * side, nz = (d1 - d0) * side
      const r0 = tt.map((t) => P(d0, t, z0)), r1 = tt.map((t) => P(d1, t, z1))
      strip(p, r0, r1, (q) => {
        const t = Math.atan2(q[1] / (b0 + d0), q[0] / (a0 + d0))
        const o = outN(t, (d0 + d1) / 2)
        return [o[0] * nd, o[1] * nd, nz]
      }, !range, flat)
    }
  }
  return { P, outN, loft, ts }
}

const BAYS = 72

export function build() {
  const B = bowl(75, 99.5, 2.2)
  const { P, outN, loft } = B
  const concrete = new Part(), red = new Part(), dark = new Part(), steel = new Part(), soffit = new Part()
  const N = BAYS

  // --- The bowl: pitch wall, lower tier, box ring, upper tier, parapet.
  loft(concrete, N, [[0, 0], [0, 1.5]], 1)
  loft(red, N, [[0, 1.5], [14, 9]], 1)
  loft(dark, N, [[14, 9], [14.6, 9], [14.6, 12.2]], 1)
  loft(concrete, N, [[14.6, 12.2], [16, 13]], 1)
  loft(red, N, [[16, 13], [34.5, 31.5]], 1)
  // parapet: inner face, top, outer fascia
  loft(concrete, N, [[34.5, 31.5], [34.5, 33], [36, 33], [36, 29.8]], 1)
  // the fascia's underside lip, then the raked soffit down and in to the concourse
  loft(soffit, N, [[36, 29.8], [35.4, 29.8], [27.4, 19.6], [25.5, 19.6]], 1)

  // --- The street facade: the dark concourse wall behind three floor bands.
  loft(dark, N, [[25.5, 0], [25.5, 19.6]], -1)
  for (const z of [4, 8.6, 13.2, 17.6]) loft(concrete, N, [[25.5, z + 1.3], [28.2, z + 1.3], [28.2, z - 1.3], [25.5, z - 1.3]], 1)

  // --- Grey radial stairways dividing the seat blocks (mueseler: about 48 in the upper tier, half that below).
  const aisle = (n: number, d0: number, z0: number, d1: number, z1: number) => {
    for (let k = 0; k < n; k++) {
      const t = ((k + 0.5) / n) * 2 * Math.PI
      const w = 0.8 / (75 + (d0 + d1) / 2) // half-width as an angle, ~0.8 m
      const q = (d: number, z: number, dt: number) => P(d, t + dt, z + 0.12)
      face(concrete, [q(d0, z0, -w), q(d0, z0, w), q(d1, z1, w), q(d1, z1, -w)], [0, 0, 1])
    }
  }
  aisle(48, 16.4, 13.4, 34.3, 31.3)
  aisle(24, 0.4, 1.7, 13.8, 8.9)

  // --- Radial ribs under the upper tier (one per bay), and a pier every third bay.
  for (let k = 0; k < BAYS; k++) {
    const t = ((k + 0.5) / BAYS) * 2 * Math.PI
    const o = outN(t, 30)
    const lo = P(26.6, t, 18.4), hi = P(35.0, t, 29.2)
    beam(soffit, [lo, hi], 0.9, 2.2, [o[0], o[1], 0.3])
    if (k % 3 === 1) {
      const f0 = P(28.6, t, 0), f1 = P(28.6, t, 19.6)
      beam(concrete, [f0, f1], 1.6, 1.2, o)
    }
  }

  // --- Floodlight trusses over the rim on both long sides, each on two concrete pylons.
  for (const side of [0, Math.PI]) {
    const span = 0.5, m = 10
    const path: V3[] = Array.from({ length: m + 1 }, (_, i) => P(31.5, side - span + (2 * span * i) / m, 40))
    beam(steel, path, 3.0, 3.6, [0, 0, 1])
    for (const dt of [-0.3, 0.3]) {
      const t = side + dt
      const o = outN(t, 38)
      const foot = P(38.5, t, 0), head = P(38.5, t, 36)
      beam(concrete, [foot, head], 3.4, 3.4, o)
      // the arm from the pylon's head in over the parapet to the truss
      beam(steel, [P(38.5, t, 36), P(36, t, 39.5), P(32.5, t, 40)], 1.6, 1.6, [0, 0, 1])
    }
  }

  const lit = (_p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : 0.6)
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: concrete, material: { ...finish('morumbi-concrete', 0xd2cdc2), floodlight: lit } },
    { part: red, material: finish('morumbi-seat-red', 0xc45f4e) },
    { part: dark, material: { ...PALETTE.window, color: 0x667078 } },
    { part: steel, material: finish('morumbi-steel', 0xb9bcbe) },
    // the raked underside of the upper tier and its ribs, which read as a deep shadow band from the street
    { part: soffit, material: finish('morumbi-soffit', 0x8e8b85) },
  ]
  return parts
}

if (import.meta.main) {
  const parts = build()
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  if (triangles > 6500) throw new Error(`triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('MorumBIS', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
    bearing: 354, elevation: 0, height: 41.8,
  })
  if (glb.length > 250_000) throw new Error(`size budget exceeded: ${glb.length}`)
  const out = new URL('../models/sao-paulo-morumbis.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
