/**
 * Brookfield Place (East tower and pavilion), Calgary: procedural, CC0-1.0.
 * bun generators/calgary-brookfield-place.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/calgary-brookfield-place.glb: the low model;
 * - models/calgary-brookfield-place.detail.glb, drawn from zoom 16: the
 *   crown's looped fins drawn as real arches, the curtain wall's vertical
 *   mullions at every module and the pavilion's roof ribs.
 *
 * Map frame: x east, y north, z up, metres, built turned to bearing 2.5
 * (the outline's long sides run 2.5 degrees off east-west). Origin: the
 * centroid of the tower's OSM outline way/252560101; y = 0 the lowest map
 * ground under the site (Mapterhorn z15: flat to about 1 m).
 *
 * 2017, Arney Fender Katsalidis with Dialog; 56 storeys; the tallest
 * building in Canada outside Toronto.
 *
 * Measured (OSM): the tower outline, a 65.9 x 41.3 m rectangle with
 * rounded corners (r 3.5 m); the pavilion, way/575090048, a 23.6 x 72 m
 * strip against the tower's west face, running 28 m further south.
 *
 * Published (Wikipedia "Brookfield Place (Calgary)"): 247 m to the roof;
 * 56 storeys; a three-storey glass pavilion on the Plus 15 network. The
 * 41-storey West tower was not built.
 *
 * Estimated from photos (scaled from 247 m):
 * - crown: a screen of looped vertical fins, 14 m tall, standing on the
 *   top of the curtain wall (233 m) in front of a pale glass screen, the
 *   roof behind it 4 m lower; the loops about 1.8 m apart (about 37 across the south face), drawn
 *   2 m apart in the detail model and 3 m apart in the low one;
 * - lobby: a darker double-height glazed base to 12 m with a black band
 *   above it;
 * - curtain wall: blue to blue-grey glass, fine pale mullions; drawn as
 *   panels nine metres wide (one per structural bay) and three storeys
 *   (12.6 m) high with slim pale frames between them, so it reads as a
 *   calm grid rather than per-floor stripes;
 * - pavilion: three storeys, 14 m to the eaves, a glass barrel vault
 *   to 18 m, ribbed (2024 and 2025 views from the Calgary Tower).
 *
 * Night: the office floors and the pavilion are lit (window); the crown
 * screen and the vault stay dark (glass).
 *
 * Photos (Wikimedia Commons, EVIDENCE):
 * - Brookfield Place, Calgary, southeast view from Calgary Tower 20240819 1.jpg, DXR, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Brookfield_Place,_Calgary,_southeast_view_from_Calgary_Tower_20240819_1.jpg
 * - Brookfield Place from Calgary Tower, Calgary, Alberta, 2025-07-14.jpg, Chris Woodrich, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Brookfield_Place_from_Calgary_Tower,_Calgary,_Alberta,_2025-07-14.jpg
 * - Brookfield Place, Calgary, Alberta 2017.jpg, Malcolm, public domain (PDM-owner)
 *   https://commons.wikimedia.org/wiki/File:Brookfield_Place,_Calgary,_Alberta_2017.jpg
 * - Brookfield Place and Telus Sky 2020.jpg, Alex Szczuczko, CC BY-SA 2.0
 *   https://commons.wikimedia.org/wiki/File:Brookfield_Place_and_Telus_Sky_2020.jpg
 * OSM: way/252560101 (height 247, 56 levels), way/575090048 (pavilion,
 * unnamed). No lidar in Canada.
 *
 * Fix pass: the crown's inner face drops straight to the sunken roof's
 * edge (it ran 0.4 m outside it, leaving the roof and the mechanical
 * block afloat), and the four corner fins stand 0.15 m off the wall
 * ring's own corner face, as the face fins do (in the low model they
 * stood 0.27 m clear of anything).
 *
 * Doubts: the crown's height and fin spacing are photo-scaled; the
 * pavilion's roof shape is read from oblique views from the Calgary Tower
 * and its north and west sides are not photographed; the curtain wall's
 * module is simplified.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE } from './palette'
import { cap, inset, type XY } from './chi-aon-center'

const ID = 'calgary-brookfield-place'
const BEARING = 2.5
const HX = 32.95, HY = 20.65, CX = -0.15, CY = 0.25, CR = 3.5
const H_WALL = 233, H_TOP = 247, H_ROOF = 229, LOBBY = 12

type Lod = { cseg: number; detail: boolean }
const LOW: Lod = { cseg: 3, detail: false }
const DETAIL: Lod = { cseg: 8, detail: true }

/** A rounded rectangle, counter-clockwise, `cseg` segments per corner. */
function rrect(hx: number, hy: number, r: number, cseg: number, cx = CX, cy = CY): XY[] {
  const out: XY[] = []
  const corners: [number, number, number][] = [[hx - r, -hy + r, -90], [hx - r, hy - r, 0], [-hx + r, hy - r, 90], [-hx + r, -hy + r, 180]]
  for (const [x, y, a0] of corners) for (let i = 0; i <= cseg; i++) {
    const a = ((a0 + (90 * i) / cseg) * Math.PI) / 180
    out.push([cx + x + r * Math.cos(a), cy + y + r * Math.sin(a)])
  }
  return out
}

function wallsRing(p: Part, r: XY[], z0: number, z1: number) {
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  }
}
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const nrm = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

/** A slim member A→B on a wall with outward normal `out`, open at the back. */
function member(p: Part, A: V3, B: V3, w: number, h: number, out: V3, caps = false) {
  const d = nrm(sub(B, A)), u = nrm(crs(d, out)), v = nrm(crs(u, d))
  const at = (c: V3, su: number, sv: number): V3 => [c[0] + u[0] * su + v[0] * sv, c[1] + u[1] * su + v[1] * sv, c[2] + u[2] * su + v[2] * sv]
  const s: [number, number][] = [[-w / 2, 0], [-w / 2, h], [w / 2, h], [w / 2, 0]]
  for (let i = 0; i < 3; i++) p.quad(at(A, ...s[i]), at(A, ...s[i + 1]), at(B, ...s[i + 1]), at(B, ...s[i]))
  if (caps) {
    p.quad(at(B, ...s[0]), at(B, ...s[1]), at(B, ...s[2]), at(B, ...s[3]))
    p.quad(at(A, ...s[3]), at(A, ...s[2]), at(A, ...s[1]), at(A, ...s[0]))
  }
}

/** Points every `step` metres along the straight runs of the tower's faces. */
function faceStations(step: number) {
  const faces: { a: XY; b: XY; n: V3 }[] = [
    { a: [CX - HX + CR, CY - HY], b: [CX + HX - CR, CY - HY], n: [0, -1, 0] },
    { a: [CX + HX, CY - HY + CR], b: [CX + HX, CY + HY - CR], n: [1, 0, 0] },
    { a: [CX + HX - CR, CY + HY], b: [CX - HX + CR, CY + HY], n: [0, 1, 0] },
    { a: [CX - HX, CY + HY - CR], b: [CX - HX, CY - HY + CR], n: [-1, 0, 0] },
  ]
  return faces.map(f => {
    const L = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1]), k = Math.max(1, Math.round(L / step))
    const pts: XY[] = []
    for (let i = 0; i <= k; i++) pts.push([f.a[0] + (f.b[0] - f.a[0]) * i / k, f.a[1] + (f.b[1] - f.a[1]) * i / k])
    return { ...f, pts }
  })
}

function build(L: Lod) {
  const win = new Part(), lobby = new Part(), frame = new Part(), screen = new Part(), roof = new Part(), pav = new Part()
  const ring = rrect(HX, HY, CR, L.cseg)

  // --- Tower body.
  wallsRing(lobby, ring, 0, LOBBY)
  wallsRing(frame, ring, LOBBY, LOBBY + 2.2) // dark-framed band over the lobby, in the frame colour
  wallsRing(win, ring, LOBBY + 2.2, H_WALL)
  // Crown: a pale glass screen to the top, set 0.5 m in, behind the fins.
  const sRing = inset(ring, 0.5)
  wallsRing(frame, ring, H_WALL, H_WALL + 0.8)
  for (let i = 0; i < ring.length; i++) { // ledge from the wall in to the screen
    const a = ring[i], b = ring[(i + 1) % ring.length], c = sRing[(i + 1) % ring.length], d = sRing[i]
    frame.quad([a[0], a[1], H_WALL + 0.8], [b[0], b[1], H_WALL + 0.8], [c[0], c[1], H_WALL + 0.8], [d[0], d[1], H_WALL + 0.8])
  }
  wallsRing(screen, sRing, H_WALL + 0.8, H_TOP - 0.6)
  // Inside face of the screen (seen over the parapet) and the sunken roof.
  const inRing = inset(sRing, 0.4)
  for (let i = 0; i < sRing.length; i++) {
    const a = sRing[i], b = sRing[(i + 1) % sRing.length], c = inRing[(i + 1) % sRing.length], d = inRing[i]
    frame.quad([a[0], a[1], H_TOP - 0.6], [b[0], b[1], H_TOP - 0.6], [c[0], c[1], H_TOP - 0.6], [d[0], d[1], H_TOP - 0.6])
    screen.quad([c[0], c[1], H_ROOF], [d[0], d[1], H_ROOF], [d[0], d[1], H_TOP - 0.6], [c[0], c[1], H_TOP - 0.6])
  }
  cap(roof, inRing, H_ROOF)
  // Mechanical block and the window-washing crane's mast on the roof.
  const mech = rrect(14, 8, 1.0, 2, CX + 3, CY)
  wallsRing(roof, mech, H_ROOF, H_ROOF + 7)
  cap(roof, mech, H_ROOF + 7)

  // --- Curtain wall frame: slim pale mullions every bay, transoms every
  // three storeys (12.6 m), drawn 0.45 m wide so they read without shimmer.
  const BAY = L.detail ? 4.5 : 9
  const stations = faceStations(BAY)
  const ROW = 12.6
  const zRows: number[] = []
  for (let z = LOBBY + 2.2 + ROW; z < H_WALL - 4; z += ROW) zRows.push(z)
  for (const f of stations) {
    for (let i = 1; i < f.pts.length - 1; i++) {
      const p = f.pts[i]
      const wide = !L.detail || i % 2 === 0
      member(frame, [p[0], p[1], LOBBY + 2.2], [p[0], p[1], H_WALL], wide ? 0.45 : 0.22, wide ? 0.22 : 0.12, f.n)
    }
    for (const z of zRows) member(frame, [f.pts[0][0], f.pts[0][1], z], [f.pts[f.pts.length - 1][0], f.pts[f.pts.length - 1][1], z], 0.4, 0.18, f.n)
  }
  // Lobby mullions (bolder, dark frame) and the entrance canopy on the south.
  for (const f of faceStations(L.detail ? 4.5 : 9)) for (let i = 1; i < f.pts.length - 1; i++) {
    const p = f.pts[i]
    member(frame, [p[0], p[1], 0], [p[0], p[1], LOBBY], 0.5, 0.3, f.n)
  }

  // --- Crown fins: looped verticals standing on the ledge in front of the screen.
  const FIN = L.detail ? 2.0 : 3.0, z0 = H_WALL + 0.8, z1 = H_TOP
  const finStations = faceStations(FIN)
  for (const f of finStations) {
    const pts = f.pts
    const ux = (pts[1][0] - pts[0][0]), uy = (pts[1][1] - pts[0][1])
    const lu = Math.hypot(ux, uy), u: XY = [ux / lu, uy / lu]
    for (let i = 0; i < pts.length - 1; i++) {
      // One loop between station i and i+1: two legs and an arch over them.
      const a = pts[i], b = pts[i + 1]
      const off = 0.15
      const A = (q: XY, z: number): V3 => [q[0] + f.n[0] * off, q[1] + f.n[1] * off, z]
      const half = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2
      const r = half * 0.82
      const c: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      const legA: XY = [c[0] - u[0] * r, c[1] - u[1] * r], legB: XY = [c[0] + u[0] * r, c[1] + u[1] * r]
      const spring = z1 - r - 0.25
      const w = L.detail ? 0.3 : 0.45
      member(frame, A(legA, z0), A(legA, spring), w, 0.35, f.n)
      member(frame, A(legB, z0), A(legB, spring), w, 0.35, f.n)
      const seg = L.detail ? 8 : 2
      let prev = A(legA, spring)
      for (let k = 1; k <= seg; k++) {
        const t = Math.PI - (Math.PI * k) / seg
        const q: XY = [c[0] + u[0] * r * Math.cos(t), c[1] + u[1] * r * Math.cos(t)]
        const cur = A(q, spring + r * Math.sin(t))
        member(frame, prev, cur, w, 0.35, f.n)
        prev = cur
      }
    }
  }
  // Fins round the rounded corners: one straight fin at each corner.
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    // Stand it 0.15 m out from the wall ring's own 45-degree face (a chord
    // of the corner's arc in the low model), as the face fins stand.
    const seg = Math.PI / 2 / L.cseg, off45 = Math.PI / 4 - (Math.floor(Math.PI / 4 / seg + 1e-9) + 0.5) * seg
    const n: V3 = nrm([sx, sy, 0]), r = (CR * Math.cos(seg / 2)) / Math.cos(off45) + 0.15
    const p: XY = [CX + sx * (HX - CR) + n[0] * r, CY + sy * (HY - CR) + n[1] * r]
    member(frame, [p[0], p[1], z0], [p[0], p[1], z1 - 0.3], 0.45, 0.35, n, true)
  }

  // --- The pavilion: glazed walls on the OSM outline, a ribbed glass vault.
  const PX0 = -56.7, PX1 = -33.1, PY0 = -49.2, PY1 = 23.1, EAVE = 14, CROWN = 18
  const pRing: XY[] = [[PX0, PY0], [PX1 - 2.5, PY0], [PX1, PY0 + 2.5], [PX1, CY - HY], [PX1, PY1 - 2.5], [PX1 - 2.5, PY1], [PX0, PY1]]
  wallsRing(pav, pRing, 0, EAVE)
  member(frame, [PX0, PY0, EAVE], [PX1 - 2.5, PY0, EAVE], 0.6, 0.3, [0, -1, 0])
  member(frame, [PX0, PY1, EAVE], [PX1 - 2.5, PY1, EAVE], 0.6, 0.3, [0, 1, 0])
  // Vault across x, running north-south; its ends are glass gables.
  const vseg = L.detail ? 12 : 6
  const cxv = (PX0 + PX1) / 2, hw = (PX1 - PX0) / 2
  const prof: XY[] = []
  for (let i = 0; i <= vseg; i++) { const t = Math.PI - (Math.PI * i) / vseg; prof.push([cxv + hw * Math.cos(t), EAVE + (CROWN - EAVE) * Math.sin(t)]) }
  for (let i = 0; i < vseg; i++) {
    const [x0, z0v] = prof[i], [x1, z1v] = prof[i + 1]
    screen.quad([x0, PY0, z0v], [x1, PY0, z1v], [x1, PY1, z1v], [x0, PY1, z0v])
    screen.tri([x0, PY1, z0v], [x1, PY1, z1v], [cxv, PY1, EAVE])
    screen.tri([x1, PY0, z1v], [x0, PY0, z0v], [cxv, PY0, EAVE])
  }
  // Roof ribs across the vault.
  const ribStep = L.detail ? 4.5 : 9
  for (let y = PY0 + ribStep; y < PY1 - 1; y += ribStep) {
    for (let i = 0; i < vseg; i++) {
      const [x0, z0v] = prof[i], [x1, z1v] = prof[i + 1]
      const n = nrm([-(z1v - z0v), 0, x1 - x0])
      member(frame, [x0, y, z0v + 0.02], [x1, y, z1v + 0.02], 0.35, 0.25, n)
    }
  }
  if (L.detail) {
    // Pavilion mullions.
    for (let y = PY0 + 3; y < PY1 - 2.5; y += 3) member(frame, [PX0, y, 0], [PX0, y, EAVE], 0.2, 0.15, [-1, 0, 0])
    for (let x = PX0 + 3; x < PX1 - 2.5; x += 3) {
      member(frame, [x, PY0, 0], [x, PY0, EAVE], 0.2, 0.15, [0, -1, 0])
      member(frame, [x, PY1, 0], [x, PY1, EAVE], 0.2, 0.15, [0, 1, 0])
    }
  }

  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: win, material: { ...PALETTE.window, color: 0x5f7f9d } },
    { part: lobby, material: { name: 'window-2', color: 0x55626d, roughness: 0.35 } },
    { part: pav, material: { name: 'window-3', color: 0x8fa9bd, roughness: 0.35 } },
    { part: frame, material: { name: 'frame', color: 0xb4c0c9, roughness: 0.6 } },
    { part: screen, material: { ...PALETTE.glass, color: 0x9fb4c3 } },
    { part: roof, material: PALETTE.roof },
  ]
  return parts
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const used = parts.filter(x => x.part.triangles > 0)
  const triangles = used.reduce((t, { part }) => t + part.triangles, 0)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Brookfield Place', used, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: BEARING, elevation: 0, height: H_TOP,
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(LOW), 5000, 250_000)
  await write(`${ID}.detail.glb`, build(DETAIL), 40_000, 1536 * 1024)
}
