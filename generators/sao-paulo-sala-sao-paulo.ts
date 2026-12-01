/**
 * Sala São Paulo (Estação Júlio Prestes), São Paulo — procedural, CC0-1.0,
 * no textures.
 * bun generators/sao-paulo-sala-sao-paulo.ts
 *
 * Frame: y along the building (model north = compass 325.4°, towards the
 * platforms), x across it (model west faces Praça Júlio Prestes, model east
 * the tracks), z up, metres. Placed at bearing -34.6°. Anchor -46.639788,
 * -23.534316, the middle of the OSM outline way/51414740 (height 23.7 m,
 * Prefeitura survey), which in this frame runs x -26.5..31.4, y -72..72.
 *
 * Christiano Stockler das Neves's Sorocabana terminal (1926–1938), whose
 * great hall became the Sala São Paulo concert hall in 1999. Masses:
 * - the main block, x -26.5..31.4, y -31..72: 21.5 m cornice and an attic to
 *   23.7 m (OSM);
 * - the praça (west) front: a giant colonnade between two end pavilions,
 *   each with a great round-arched window and a raised attic (s17, s18,
 *   o20, o25);
 * - the clock tower at that front's south-east corner, on the shoulder of
 *   the curved end (the outline's bulge there), a tall square shaft
 *   with the clock stage, a columned belfry and a domed cupola with a
 *   lantern (s1, s18, o3, o23, o25). Height ESTIMATED at about 50 m to the
 *   top of the cupola, 54 m to the finial, scaled from the 21.5 m cornice in
 *   the 1940s photo s17;
 * - the south-east end, rounded with chamfered corners (outline), carrying
 *   the giant order round its curve beside the tower (s1, s18); its height
 *   (19.8 m cornice) is ESTIMATED;
 * - the track (east) front, plain rows of punched windows (o1);
 * - the concert hall's raised roof over the old great hall, about 25 m inside
 *   (pt.wikipedia, "Sala São Paulo"), rising over the attic (o1). Its plan
 *   is ESTIMATED.
 * The platform shed to the north-west (way/173544445) is a separate
 * building and is not modelled.
 *
 * Colours: pale grey-beige stone throughout, lighter trim on the columns and
 * cornices, grey metal roofs. Night: the stone and tower are floodlit and
 * the clock faces glow, as the lit dials do after dark.
 *
 * Photos (Wikimedia Commons and Flickr via Openverse; evidence):
 *  s1 Júlio Prestes Station in São Paulo, Brazil.jpg — Wilfredor, CC BY-SA 4.0
 *  s17 Werner Haberkorn - Vista pontual da Estação Júlio Prestes. São Paulo-Sp.jpg — Werner Haberkorn, public domain
 *  s18 Estação, Santa Ifigênia SP. - panoramio.jpg — Paulo JC Nogueira, CC BY-SA 3.0
 *  o1 flickr.com/photos/32864615@N00/3408761950 — gaf.arq, CC BY-SA 2.0
 *  o3 flickr.com/photos/69102917@N06/9520248132 — Mauro Cateb, CC BY 2.0
 *  o20 flickr.com/photos/8865243@N02/3407307540 — Rodrigo_Soldon, CC BY 2.0
 *  o23 flickr.com/photos/22155587@N02/6022083493 — Mílton Jung, CC BY 2.0
 *  o25 flickr.com/photos/8865243@N02/3407311094 — Rodrigo_Soldon, CC BY 2.0
 * Look-only sources: none. Doubts: the tower height; the south-east end's
 * height and its curved front are from one old photo; the concert hall roof
 * is placed from the descriptions, not measured.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { box, cylinder, dome, faceOf, faces, farch, fblock, finishModel, fpanel, hip, ledge, parapet, rect, spike, windowRow, type Face, type Rect } from './sao-paulo-luz-kit'

const stone = new Part(), trim = new Part(), win = new Part(), roof = new Part(), clock = new Part()

const X0 = -26.5, X1 = 31.4, YS = -31, YN = 72
const CORNICE = 21.5, ATTIC = 23.7

// Main block.
const main = rect(X0, X1, YS, YN)
box(stone, main, 0, CORNICE, { top: false })
ledge(trim, main, 5.6, 0.3, 0.5)
ledge(trim, main, CORNICE, 0.8, 1.0)
parapet(stone, rect(X0 + 0.1, X1 - 0.1, YS + 0.1, YN - 0.1), CORNICE + 1.0, ATTIC, 0.5)
roof.cap([[X0 + 0.5, YS + 0.5, 22.6], [X1 - 0.5, YS + 0.5, 22.6], [X1 - 0.5, YN - 0.5, 22.6], [X0 + 0.5, YN - 0.5, 22.6]], true)

const F = faces(main)
// Praça front (west face runs north to south: s = YN - y).
const sOf = (y: number) => YN - y
// End pavilions: proud, with a great arched window and a raised attic.
for (const [y0, y1] of [[YS, YS + 14], [YN - 14, YN]]) {
  const p = rect(X0 - 1.2, X0, y0, y1)
  box(stone, p, 0, CORNICE + 1.0, { top: false })
  ledge(trim, p, CORNICE + 1.0, 0.5, 0.8, true)
  box(stone, rect(X0 - 1.0, X0 + 3, y0 + 0.3, y1 - 0.3), CORNICE + 1.8, 26.2)
  ledge(trim, rect(X0 - 1.0, X0 + 3, y0 + 0.3, y1 - 0.3), 26.2, 0.4, 0.7, true)
  const PF = faces(p)
  farch(trim, PF.w, 7, 9.2, 4.4, 13.0, 0.05, 10)
  farch(win, PF.w, 7, 8.0, 5.0, 13.0, 0.1, 10)
  for (const s of [3.4, 7, 10.6]) farch(win, PF.w, s, 2.0, 0.6, 3.4, 0.1, 6)
  // Cartouche on the attic.
  fblock(trim, faces(rect(X0 - 1.0, X0 + 3, y0 + 0.3, y1 - 0.3)).w, 4.7, 8.7, 22.8, 26.6, 0, 0.4)
}
// The giant colonnade between them: engaged columns over a ground-floor arcade.
{
  const s0 = sOf(YN - 14), s1 = sOf(YS + 14), n = 14, pitch = (s1 - s0) / n
  for (let i = 0; i <= n; i++) {
    const s = s0 + pitch * i
    const y = YN - s
    cylinder(trim, X0 - 0.75, y, 0.7, 6.1, 20.6, 10)
    box(trim, rect(X0 - 1.6, X0, y - 0.95, y + 0.95), 5.6, 6.1)
    box(trim, rect(X0 - 1.6, X0, y - 0.95, y + 0.95), 20.6, CORNICE)
  }
  for (let i = 0; i < n; i++) {
    const s = s0 + pitch * (i + 0.5)
    farch(win, F.w, s, 2.4, 0.6, 3.8, 0.06, 6)
    fpanel(win, F.w, s - 1.3, s + 1.3, 7.2, 12.4, 0.06)
    fpanel(win, F.w, s - 1.3, s + 1.3, 13.6, 19.2, 0.06)
  }
  // Balustrade along the attic.
  box(trim, rect(X0 - 0.4, X0 + 0.2, YS + 14, YN - 14), CORNICE + 1.0, CORNICE + 1.9)
}
// Track front and the ends: plain rows of punched windows, four storeys.
for (const [f, s0, s1] of [[F.e, 1, YN - YS - 1], [F.n, 10, X1 - X0 - 1]] as [Face, number, number][]) {
  const n = Math.round((s1 - s0) / 4.2)
  for (const [z0, z1] of [[1.2, 4.6], [6.6, 10.2], [11.6, 15.2], [16.6, 20.0]]) windowRow(win, f, s0, s1, n, 1.9, z0, z1)
}

// South-east end: lower, rounded, chamfered corners, from the outline.
{
  const ring: [number, number][] = [[X1, YS], [X0, YS], [X0, -41.7], [-22, -55.3], [-4.9, -69], [2.4, -70.6], [10.2, -72.1], [14.6, -69.2], [31.3, -48]].reverse() as [number, number][]
  const ccw = ring.reverse()
  const H = 19.8
  const at = (z: number): V3[] => ccw.map(([x, y]) => [x, y, z])
  stone.loft([at(0), at(H)])
  trim.loft([at(H), at(H + 1.2)])
  roof.cap(at(H + 1.2), true)
  for (let i = 0; i < ccw.length; i++) {
    const a = ccw[i], b = ccw[(i + 1) % ccw.length]
    const f = faceOf(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 6 || (a[1] === YS && b[1] === YS)) continue
    if (L > 20) {
      farch(trim, f, L / 2, 9.0, 3.2, 11.6, 0.05, 10)
      farch(win, f, L / 2, 7.8, 3.8, 11.6, 0.1, 10)
      windowRow(win, f, 0.8, L / 2 - 5.2, 2, 1.8, 1.2, 4.6)
      windowRow(win, f, L / 2 + 5.2, L - 0.8, 2, 1.8, 1.2, 4.6)
    } else windowRow(win, f, 0.6, L - 0.6, Math.max(1, Math.round(L / 4)), 1.9, 4.0, 12.6, true)
    // Giant columns round the curved end, as on the praça front (s18).
    if (L > 6) for (const t of [0.12, 0.5, 0.88]) {
      if (L > 20 && t === 0.5) continue
      const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t
      const nx = (b[1] - a[1]) / L, ny = -(b[0] - a[0]) / L
      cylinder(trim, x + nx * 0.75, y + ny * 0.75, 0.7, 5.6, H - 0.6, 10)
    }
  }
}

// Concert hall roof over the old great hall.
hip(roof, rect(-8, 16, -18, 54), ATTIC - 0.6, 4.4, 4.0)

// Clock tower at the praça front's south-east corner, on the shoulder of the curved end.
const TY = -36
{
  const T = rect(-30.2, -20.6, TY - 4.8, TY + 4.8)
  box(stone, T, 0, 35.6)
  ledge(trim, T, 5.6, 0.3, 0.5)
  const TF = faces(T)
  for (const f of [TF.w, TF.n, TF.s, TF.e]) {
    // Paired windows storey by storey up the shaft, wall between them.
    for (let z = 8; z < 33; z += 4.2) { fpanel(win, f, 3.3, 4.6, z, z + 2.6, 0.07); fpanel(win, f, 5.0, 6.3, z, z + 2.6, 0.07) }
    for (const s of [1.6, 8.0]) fblock(trim, f, s - 0.7, s + 0.7, 6, 35.6, 0, 0.3, { top: false })
  }
  ledge(trim, T, 35.6, 0.6, 0.9)
  const C = rect(-29.9, -20.9, TY - 4.5, TY + 4.5)
  box(stone, C, 36.5, 41.4)
  for (const f of Object.values(faces(C))) {
    const L = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1]), n = 14, r = 2.5, zc = 39.0
    const Lu = L, ux = (f.b[0] - f.a[0]) / Lu, uy = (f.b[1] - f.a[1]) / Lu
    const P = (a: number, rr: number, d: number): V3 => {
      const s = L / 2 + rr * Math.cos(a)
      return [f.a[0] + ux * s + uy * d, f.a[1] + uy * s - ux * d, zc + rr * Math.sin(a)]
    }
    for (let k = 0; k < n; k++) {
      const a0 = (2 * Math.PI * k) / n, a1 = (2 * Math.PI * (k + 1)) / n
      trim.tri(P(0, 0, 0.06), P(a0, r + 0.4, 0.06), P(a1, r + 0.4, 0.06))
      clock.tri(P(0, 0, 0.1), P(a0, r, 0.1), P(a1, r, 0.1))
    }
  }
  ledge(trim, C, 41.4, 0.5, 0.8)
  // Columned belfry stage: corner piers and an open arch on each side.
  const B = rect(-29.1, -21.7, TY - 3.7, TY + 3.7)
  box(stone, B, 42.2, 45.6)
  for (const f of Object.values(faces(B))) farch(win, f, 3.5, 2.4, 42.6, 45.0, 0.08, 6)
  ledge(trim, B, 45.6, 0.5, 0.7)
  const cx = -25.4, cy = TY
  cylinder(stone, cx, cy, 3.2, 46.3, 47.6, 12)
  dome(trim, cx, cy, 3.3, 47.6, 3.3, 12, 4)
  cylinder(stone, cx, cy, 0.9, 50.6, 52.2, 8)
  dome(trim, cx, cy, 1.0, 52.2, 0.9, 8, 2)
  spike(trim, cx, cy, 0.12, 53.0, 54.6)
}

const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : p[0] < -18 ? 0.9 : 0.4)
await finishModel('sao-paulo-sala-sao-paulo', 'Sala São Paulo (Estação Júlio Prestes)', [
  { part: stone, material: { ...finish('julio-stone', 0xe2dbcb), floodlight: lit } },
  { part: trim, material: { ...PALETTE.trim, floodlight: lit } },
  { part: win, material: PALETTE.window },
  { part: roof, material: PALETTE.roof },
  { part: clock, material: finish('neon-julio-clock', 0xf3ecd9) },
], { bearing: -34.6, osm: 'way/51414740', footprint: [58, 144], height: 54.6 })
