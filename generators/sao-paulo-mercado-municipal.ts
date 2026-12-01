/**
 * Mercado Municipal de São Paulo (Mercadão) — procedural, CC0-1.0, no
 * textures.
 * bun generators/sao-paulo-mercado-municipal.ts
 *
 * Frame: y along the building (model north = compass 22°), x across it
 * (model west is the Rua da Cantareira front, model east Avenida do Estado),
 * z up, metres. Placed at bearing 22°. Anchor -46.629421, -23.541739, the
 * centre of the OSM multipolygon relation/4602996 (height 30 m), which in
 * this frame is a 101 x 152 m rectangle, x -50.7..50.7, y -76.2..76.2, with
 * a 20 x 41 m recess in the middle of the east side (x 30.6..50.7,
 * y -20.5..20.5).
 *
 * Ramos de Azevedo's office, Felisberto Ranzini, 1933, "modelled on Berlin's
 * central market: a covered hall with towers at its sides" (pt.wikipedia).
 * Masses and features:
 * - the long walls, about 17 m, in bays of great round-arched windows (the
 *   stained glass, vitrais) over doorways, between rusticated pilasters
 *   (m6, m8, m10, m12);
 * - four tower modules, each "with a great round arch" (pt.wikipedia): the
 *   two on the Rua da Cantareira corners carry copper-clad drum domes
 *   (m8, m10, m12), up to the 30 m of OSM; the two on Avenida do Estado
 *   flank the recess and end in segmental parapets (m7);
 * - the hall roof: long naves with raised glazed clerestories (interior
 *   m15), in grey metal. Nave widths and heights are ESTIMATED.
 * Wall height read off m8/m12 against the doorways; tower heights ESTIMATED
 * from the same photos.
 *
 * Colours: sand-ochre render with lighter mouldings, dark glazing, grey
 * roofs, green copper domes. Night: the render is floodlit along the
 * streets.
 *
 * Photos (Wikimedia Commons; evidence):
 *  m6 Fachada Mercado Municipal de São Paulo.jpg — Marcos Silveira, public domain
 *  m7 Mercado Municipal Paulistano, vista da Av. do Estado.JPG — Dornicke, CC BY 3.0
 *  m8 Mercado Municipal, fachada rua da Cantareira 2.JPG — Dornicke, public domain
 *  m10 Mercado Municipal Paulistano - panoramio.jpg — Claudio Oliveira Lima, CC BY-SA 3.0
 *  m12 Mercadão. - panoramio.jpg — joao batista Shimoto, CC BY-SA 3.0
 *  m15 Mercado Municipal@MartimGarcia - panoramio.jpg — Martim D'Avila Garcia, CC BY-SA 3.0
 * Look-only sources: none. Doubts: the short (north and south) fronts and
 * the roof are seen in no exterior photo found, so they follow the long
 * fronts and the interior.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { box, cylinder, dome, faces, farch, fblock, finishModel, fpanel, hip, ledge, rect, spike, type Face, type Rect } from './sao-paulo-luz-kit'

const render = new Part(), trim = new Part(), win = new Part(), roof = new Part(), copper = new Part(), glass = new Part()

const W = 50.7, L = 76.2, NX = 30.6, NY = 20.5
const WALL = 16.8, TW = 18 // tower module size

/** One market bay: a great arched window over a doorway, pilasters either side. */
function bay(f: Face, s: number, pitch: number, top = WALL) {
  const w = Math.min(6.2, pitch - 3.4)
  farch(trim, f, s, w + 1.0, 4.8, 15.8 - (w + 1.0) / 2, 0.05, 10)
  farch(win, f, s, w, 5.6, 15.8 - (w + 1.0) / 2, 0.1, 10)
  fpanel(trim, f, s - 2.0, s + 2.0, 0, 4.8, 0.05)
  fpanel(win, f, s - 1.5, s + 1.5, 0, 4.2, 0.1)
  for (const e of [-1, 1]) fblock(render, f, s + e * pitch / 2 - 1.0, s + e * pitch / 2 + 1.0, 0, top, 0, 0.55, { top: false })
}
function bays(f: Face, s0: number, s1: number, n: number, top = WALL) {
  const pitch = (s1 - s0) / n
  for (let i = 0; i < n; i++) bay(f, s0 + pitch * (i + 0.5), pitch, top)
}

// Hall walls: an L-shaped ring cut into rectangles, so each can be a box.
const walls: Rect[] = [rect(-W, NX, -L, L), rect(NX, W, -L, -NY), rect(NX, W, NY, L)]
for (const r of walls) {
  box(render, r, 0, WALL, { top: false })
  ledge(trim, r, 0.6, 0.25, 0.5)
  ledge(trim, r, WALL, 0.7, 1.0)
}
for (const r of walls) roof.cap([[r.x0, r.y0, WALL + 0.6], [r.x1, r.y0, WALL + 0.6], [r.x1, r.y1, WALL + 0.6], [r.x0, r.y1, WALL + 0.6]], true)

// Bays: the Cantareira front between the corner towers; the short fronts; the Avenida do Estado front.
{
  const F = faces(rect(-W, NX, -L, L))
  bays(F.w, TW, 2 * L - TW, 10) // west face runs north to south
  bays(F.s, TW, W + NX, 5) // south face runs west to east
  bays(F.n, 0, W + NX - TW, 5) // north face runs east to west
  const Fe = faces(rect(-W, NX, -NY, NY)).e
  bays(Fe, 0, 2 * NY, 4)
  const Fs1 = faces(rect(NX, W, -L, -NY)), Fn1 = faces(rect(NX, W, NY, L))
  bays(Fs1.e, 0, L - NY - TW, 3)
  bays(Fn1.e, TW, L - NY, 3)
  bays(Fs1.s, 0, W - NX, 2)
  bays(Fn1.n, 0, W - NX, 2)
}

/** A tower module: taller block, great arch on its outer faces, segmental parapet. */
function towerModule(r: Rect, outer: Face[], domed: boolean) {
  const H = 20.5
  box(render, r, 0, H, { top: !domed })
  ledge(trim, r, 0.6, 0.25, 0.5)
  ledge(trim, r, H, 0.8, 1.1, true)
  for (const f of outer) {
    const Lf = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1])
    for (const e of [0.9, Lf - 0.9]) fblock(render, f, e - 0.9, e + 0.9, 0, H, 0, 0.5, { top: false })
    farch(trim, f, Lf / 2, 13.4, 3.4, 18.8 - 6.7, 0.06, 12)
    farch(win, f, Lf / 2, 11.8, 4.2, 18.8 - 6.7, 0.12, 12)
    fpanel(win, f, Lf / 2 - 2.2, Lf / 2 + 2.2, 0, 3.8, 0.12)
    // Segmental parapet rising over the arch, stepped in five blocks.
    if (!domed) for (let k = 0; k < 5; k++) {
      const s0 = 2 + ((Lf - 4) * k) / 5, s1 = 2 + ((Lf - 4) * (k + 1)) / 5, t = ((s0 + s1) / 2 - Lf / 2) / ((Lf - 4) / 2)
      fblock(render, f, s0, s1, H + 1.1, H + 1.1 + 2.6 * (1 - t * t) + 0.6, -0.6, 0.1)
    }
  }
  if (domed) {
    const cx = (r.x0 + r.x1) / 2, cy = (r.y0 + r.y1) / 2
    box(render, rect(r.x0 + 0.4, r.x1 - 0.4, r.y0 + 0.4, r.y1 - 0.4), H + 1.1, H + 1.5)
    cylinder(render, cx, cy, 7.0, H + 1.5, H + 3.4, 16)
    dome(copper, cx, cy, 7.2, H + 3.4, 5.6, 16, 5)
    cylinder(render, cx, cy, 1.3, H + 8.6, H + 9.8, 8)
    dome(copper, cx, cy, 1.5, H + 9.8, 1.0, 8, 2)
    spike(trim, cx, cy, 0.1, H + 10.7, H + 12.4)
  }
}
{
  const nw = rect(-W - 0.6, -W + TW, L - TW, L + 0.6), sw = rect(-W - 0.6, -W + TW, -L - 0.6, -L + TW)
  towerModule(nw, [faces(nw).w, faces(nw).n], true)
  towerModule(sw, [faces(sw).w, faces(sw).s], true)
  const ne = rect(W - TW, W + 0.6, NY, NY + TW), se = rect(W - TW, W + 0.6, -NY - TW, -NY)
  towerModule(ne, [faces(ne).e, faces(ne).s], false)
  towerModule(se, [faces(se).e, faces(se).n], false)
}

// Hall roof: three long naves with glazed clerestories over the flat roof.
for (const [x0, x1, h] of [[-38, -16, 3.4], [-12, 12, 4.6], [16, 28, 3.0]] as [number, number, number][]) {
  const y0 = -L + 10, y1 = L - 10, z = WALL + 0.6
  const r = rect(x0, x1, y0, y1)
  const F = faces(r)
  box(render, r, z, z + 0.4, { top: false })
  for (const f of [F.w, F.e]) fpanel(glass, f, 0, y1 - y0, z + 0.4, z + h - 1.0, 0)
  for (const f of [F.n, F.s]) fpanel(roof, f, 0, x1 - x0, z + 0.4, z + h - 1.0, 0)
  hip(roof, rect(x0 - 0.4, x1 + 0.4, y0 - 0.4, y1 + 0.4), z + h - 1.0, 2.2)
}

const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : n[0] < -0.5 ? 0.85 : 0.45)
await finishModel('sao-paulo-mercado-municipal', 'Mercado Municipal de São Paulo', [
  { part: render, material: { ...finish('merc-render', 0xd3b98a), floodlight: lit } },
  { part: trim, material: { ...finish('merc-trim', 0xe5d0a6), floodlight: lit } },
  { part: win, material: PALETTE.window },
  { part: roof, material: PALETTE.roof },
  { part: copper, material: PALETTE.copper },
  { part: glass, material: PALETTE.glass },
], { bearing: 22, osm: 'relation/4602996', footprint: [101.4, 152.4], height: 30 })
