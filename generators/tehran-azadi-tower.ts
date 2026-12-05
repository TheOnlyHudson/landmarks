/**
 * Azadi Tower, Tehran: procedural, CC0-1.0.
 * bun generators/tehran-azadi-tower.ts
 *
 * Hossein Amanat's gateway (1971), clad in white marble: four legs whose
 * flanks flare out like a trumpet from the top block to the ground, the
 * great pointed arch through the long faces and the narrower transverse
 * arch through the short ones, crossing under the tower; above each arch
 * the ribbed lattice panel (a diamond net of marble ribs over turquoise
 * glazing) recessed into the face; the turquoise grooves running up the
 * flanks along the surface's rulings into the top block's fins; the top
 * chamber with its band of turquoise windows. The plaza, the museum under
 * it and the fountains are not modelled. Writes
 * models/tehran-azadi-tower.glb (low) and
 * models/tehran-azadi-tower.detail.glb (the lattice's ribs, twice the
 * grooves, a finer loft).
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 358.1 so the
 * long faces (the main arch's) face model east and west, along Azadi
 * Street. Origin: the centre of OSM's slices, lng 51.3380605 lat 35.6997383.
 *
 * OSM (ODbL): relation/7814370 (the tower, building) and way/1570941306
 * (an outline), with 127 building:part slices modelled by a mapper at
 * 0.6 m steps (relation/7780633 ... 7785306, 7779711, 7779714,
 * way/544359524 and others, all listed in the placement). The slices give
 * the plan and the flanks: 68.6 x 36.1 m at the ground, narrowing to the
 * top block's 20 x 16 m; the slices are turned 1.9 degrees. Their heights
 * run to 60 m (+3 m roof dome); the published height is 45 m, so the model
 * keeps OSM's plan and takes its heights from the photos and the published
 * figure.
 *
 * Published: about 45 m tall, of 8,000 blocks of white marble (Wikipedia,
 * "Azadi Tower"). Measured from "Azadi Tower, Tehran.jpg" (the east face,
 * square on), against the published 45 m: the flanks meet the top block at
 * about 27 m; the main arch 18.4 m wide at the ground, its apex 19.5 m; the
 * lattice panel from the arch's sides at about 14 m to its point at 31 m;
 * the window band 39.5 to 42.5 m. From "Azadi Tower, Tehran, 2013.jpg" (the
 * short side): the transverse arch about 7 m wide, its apex 15 m, its
 * lattice to 29 m. Estimated: the flank's curve (a quadratic Bezier from the
 * ground corner aimed at the block's line at 0.62 of 27 m, so it runs
 * nearly straight and turns up into the block, as in the photos; OSM's
 * slices are nearly straight), the lattice's recess (2.5 m at its middle), the grooves' count
 * and the ribs' pitch.
 *
 * Photos (Wikimedia Commons; evidence):
 * - "Azadi Tower, Tehran.jpg", Bernard Gagnon, CC BY-SA 4.0 (east face, square on)
 * - "2018-09-26 Iran, Tehran, Azadi Tower (2).jpg", Laurens R. Krol, CC BY 4.0 (main face from below)
 * - "2018-09-26 Iran, Tehran, Azadi Tower (4).jpg", Laurens R. Krol, CC BY 4.0 (the lattice)
 * - "Azadi Tower, Tehran, 2013.jpg", JulianLas, CC BY-SA 4.0 (short side)
 * - "\"Azadi(Shahyad)\" tower full view.jpg", Mojde fr, CC BY-SA 4.0 (three-quarter)
 * - "Azadi Tower - Tehran, Iran.jpg", Stefano Vigorelli, CC BY-SA 4.0 (main face, far)
 * - "Azadi Tower in the spring.jpg", بهادر های زاده, CC BY-SA 4.0 (from the west, far)
 * - "Azadi Tower Darafsh (72).JPG", درفش کاویانی, CC BY 3.0 (the flank's grooves)
 * - "Azadi Tower by Amir Mehnati 1.jpg", Amir mehnati, CC BY-SA 4.0 (night)
 * No look-only sources were used.
 *
 * Ground: the flanks stand on a 1.5 m upright foot, the low marble base
 * round the tower in the photos, so the map's coarse z12 terrain (1.5 m of
 * relief across the plaza, which is level) doesn't swallow the flanks' feet.
 *
 * Doubts: the faces are drawn as ruled surfaces between plan rectangles (the
 * real surfaces are hyperbolic paraboloids that also twist a little); the
 * lattice is a recessed sheet with a diamond net of ribs, not the real
 * three-dimensional coffered vault; the top block's corner notches and the
 * roof's furniture are left out.
 *
 * Night: the marble is floodlit (night photos show it washed in colour);
 * the window band glows.
 *
 * Fix pass (flicker): the turquoise grooves were set 0.06 m out horizontally,
 * which on the flared foot of the flanks left them 3 cm off the marble along
 * its normal; they now stand 0.06 m off along the face's normal everywhere.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

type Mat = { part: Part; material: MaterialSpec }

const H = 45, ZK = 27 // the top; where the flanks meet the top block
const W0 = 34.3, WT = 10, D0 = 18, DT = 8 // half sizes along y (long) and x (short), ground and top
const A0 = 9.2, ZA = 19.5 // the main arch: half width at the ground, apex
const B0 = 3.6, ZB = 15 // the transverse arch
const LZA0 = 14, LZA1 = 31, LZB0 = 8, LZB1 = 29 // the lattice panels' foot and point (main, transverse)
const LD = 2.5 // the lattice's recess at its middle

/**
 * The flank's curve: a quadratic Bezier in (half width, z) from the ground corner, aimed at a control point on the
 * block's line at KN x ZK, ending vertical at ZK. Nearly straight over the lower flank, it turns up into the block
 * over its top third, as the photos show.
 */
const KN = 0.62
const ZP = 1.5 // the plinth: the flanks stand on a short upright foot
function flank(z0: number, w0: number, wt: number) {
  if (z0 >= ZK) return wt
  if (z0 <= ZP) return w0
  const z = ((z0 - ZP) / (ZK - ZP)) * ZK
  let lo = 0, hi = 1
  for (let i = 0; i < 40; i++) {
    const t = (lo + hi) / 2, zt = 2 * t * (1 - t) * KN * ZK + t * t * ZK
    if (zt < z) lo = t; else hi = t
  }
  const t = (lo + hi) / 2
  return (1 - t) * (1 - t) * w0 + (1 - (1 - t) * (1 - t)) * wt
}
const W = (z: number) => flank(z, W0, WT)
const D = (z: number) => flank(z, D0, DT)
const archHalf = (a0: number, za: number) => (z: number) => (z >= za ? 0 : a0 * Math.pow(1 - (z / za) ** 2, 0.6))
const A = archHalf(A0, ZA), B = archHalf(B0, ZB)
/** The lattice panel's half width: from the arch's width at its foot, straight to its point. */
const lattice = (arch: (z: number) => number, z0: number, z1: number) => (z: number) => {
  if (z >= z1) return 0
  if (z <= z0) return arch(z)
  return Math.max(arch(z), (arch(z0) * (z1 - z)) / (z1 - z0))
}
const PA = lattice(A, LZA0, LZA1), PB = lattice(B, LZB0, LZB1)

/**
 * A face's point: `main` faces (normal +-x) span y; the others span x. `s` is +-1 for the face's side. `w` is the
 * coordinate across the face, `z` the height, `inset` how far in from the face plane.
 */
function facePt(main: boolean, s: number, w: number, z: number, inset = 0): V3 {
  return main ? [s * (D(z) - inset), w, z] : [w, s * (W(z) - inset), z]
}

function build(detail: boolean): Mat[] {
  const marble = new Part(), turq = new Part(), lat = new Part(), win = new Part(), rib = new Part()

  // the heights the loft runs through: finer at the foot where the flanks curve most
  const zs: number[] = []
  const NZ = detail ? 34 : 16
  for (let i = 0; i <= NZ; i++) zs.push(ZK * Math.pow(i / NZ, 0.8))
  for (const z of [ZA, ZB, LZA1, LZB1, LZA0, LZB0]) if (z < ZK) zs.push(z)
  zs.push(1.5, 29, 31, 35, 39.5, 42.5, H)
  const Z = [...new Set(zs.map((z) => +z.toFixed(4)))].sort((a, b) => a - b)

  const NF = detail ? 5 : 3 // columns across each flank

  // ---- The four faces.
  for (const main of [true, false]) for (const s of [-1, 1]) {
    const half = main ? W : D, arch = main ? A : B, pan = main ? PA : PB
    const out: V3 = main ? [s, 0, 0] : [0, s, 0]
    // breakpoints across the face at height z: [-half .. -P] plain, [-P, -arch] lattice, [-arch, arch] open, ...
    const row = (z: number) => {
      const h = half(z), a = Math.min(arch(z), h), p = Math.min(Math.max(pan(z), a), h - 0.5)
      const ws: { w: number; kind: 'plain' | 'lat' | 'open' }[] = []
      for (let k = 0; k <= NF; k++) ws.push({ w: -h + ((h - p) * k) / NF, kind: 'plain' })
      ws.push({ w: -a, kind: 'lat' })
      ws.push({ w: a, kind: 'open' })
      ws.push({ w: p, kind: 'lat' })
      for (let k = 1; k <= NF; k++) ws.push({ w: p + ((h - p) * k) / NF, kind: 'plain' })
      // the lattice's recess at each point
      const ins = ws.map(({ w }) => (p > 1e-6 && Math.abs(w) < p - 1e-6 ? LD * (1 - Math.abs(w) / p) : 0))
      return { ws, ins, a, p }
    }
    for (let k = 0; k < Z.length - 1; k++) {
      const z0 = Z[k], z1 = Z[k + 1], r0 = row(z0), r1 = row(z1)
      for (let i = 0; i < r0.ws.length - 1; i++) {
        // cell i spans breakpoint i..i+1; its kind is decided by its position
        const cellKind = i < NF ? 'plain' : i === NF ? 'lat' : i === NF + 1 ? 'open' : i === NF + 2 ? 'lat' : 'plain'
        if (cellKind === 'open') continue
        const P00 = facePt(main, s, r0.ws[i].w, z0, r0.ins[i]), P01 = facePt(main, s, r0.ws[i + 1].w, z0, r0.ins[i + 1])
        const P11 = facePt(main, s, r1.ws[i + 1].w, z1, r1.ins[i + 1]), P10 = facePt(main, s, r1.ws[i].w, z1, r1.ins[i])
        const part = cellKind === 'lat' ? lat : marble
        // wind to face out
        const tri = (a: V3, b: V3, c: V3) => {
          const u: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v: V3 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
          const n: V3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
          if (Math.abs(n[0]) + Math.abs(n[1]) + Math.abs(n[2]) < 1e-9) return
          if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) part.tri(a, c, b)
          else part.tri(a, b, c)
        }
        tri(P00, P01, P11)
        tri(P00, P11, P10)
      }
    }

    // ---- The grooves: turquoise strips across the plain flanks at fixed fractions, continuing up the block as fins.
    const NG = detail ? 7 : 3
    for (const side of [-1, 1]) for (let g = 1; g <= NG; g++) {
      const f = g / (NG + 1)
      const gw = detail ? 0.32 : 0.45
      const at = (z: number, dw: number): V3 => {
        const h = half(z), p = Math.min(Math.max(pan(z), Math.min(arch(z), h)), h - 0.5)
        const w = side * (p + f * (h - p)) + dw
        // 0.06 m off the face along its normal: the face is x = half(z) across w, so a horizontal offset shrinks by
        // sqrt(1 + half'(z)^2) where the flank flares out; take the steeper side at a kink (the plinth's top)
        const e = 0.01, sl = Math.max(Math.abs(half(z + e) - half(z)), Math.abs(half(z) - half(z - e))) / e
        return facePt(main, s, w, z, -0.06 * Math.hypot(1, sl))
      }
      const zTop = H - 7
      const zz = Z.filter((z) => z <= zTop)
      for (let k = 0; k < zz.length - 1; k++) {
        const a0 = at(zz[k], -gw / 2), a1 = at(zz[k], gw / 2), b1 = at(zz[k + 1], gw / 2), b0 = at(zz[k + 1], -gw / 2)
        const u: V3 = [a1[0] - a0[0], a1[1] - a0[1], a1[2] - a0[2]], v: V3 = [b0[0] - a0[0], b0[1] - a0[1], b0[2] - a0[2]]
        const n: V3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
        if (n[0] * out[0] + n[1] * out[1] < 0) { turq.tri(a0, b1, a1); turq.tri(a0, b0, b1) } else { turq.tri(a0, a1, b1); turq.tri(a0, b1, b0) }
      }
    }

    // ---- The lattice's ribs: two families of diagonals across the panel, as pale strips just proud of it.
    if (detail) {
      const pitch = 1.9, slope = 0.75
      const top = main ? LZA1 : LZB1
      for (const dir of [-1, 1]) for (let c = -40; c <= 40; c += pitch) {
        let prev: { p: V3; q: V3 } | null = null
        for (let z = 0.3; z <= top; z += 0.45) {
          const w = c + dir * slope * z
          const h = half(z), a = Math.min(arch(z), h), p = Math.min(Math.max(pan(z), a), h - 0.5)
          const inside = Math.abs(w) > a + 0.05 && Math.abs(w) < p - 0.05 && p > 0.3
          if (!inside) { prev = null; continue }
          const ins = LD * (1 - Math.abs(w) / p) - 0.07
          const P0 = facePt(main, s, w - 0.13, z, ins), P1 = facePt(main, s, w + 0.13, z, ins)
          if (prev) {
            const n: V3 = main ? [s, 0, 0] : [0, s, 0]
            rib.tri(prev.p, prev.q, P1, undefined, undefined, undefined, [n, n, n])
            rib.tri(prev.p, P1, P0, undefined, undefined, undefined, [n, n, n])
          }
          prev = { p: P0, q: P1 }
        }
      }
    }

    // ---- The window band on the block.
    const wb = main ? 6.4 : 4.2
    const wn = detail ? (main ? 9 : 5) : 1
    for (let k = 0; k < wn; k++) {
      const u0 = -wb + (2 * wb * k) / wn + (detail ? 0.18 : 0), u1 = -wb + (2 * wb * (k + 1)) / wn - (detail ? 0.18 : 0)
      const q = [facePt(main, s, u0, 39.5, -0.05), facePt(main, s, u1, 39.5, -0.05), facePt(main, s, u1, 42.5, -0.05), facePt(main, s, u0, 42.5, -0.05)]
      const n: V3 = main ? [s, 0, 0] : [0, s, 0]
      win.tri(q[0], q[1], q[2], undefined, undefined, undefined, [n, n, n])
      win.tri(q[0], q[2], q[3], undefined, undefined, undefined, [n, n, n])
    }
  }

  // ---- The arches' tunnels: the main one along x at |y| = A(z), the transverse along y at |x| = B(z); each wall
  // stops where the other tunnel crosses it, and ends at the face (or the lattice's recess there).
  const ZT = Z.filter((z) => z <= ZA)
  for (let k = 0; k < ZT.length - 1; k++) {
    const z0 = ZT[k], z1 = ZT[k + 1]
    for (const sy of [-1, 1]) {
      // main tunnel wall at y = sy * A(z), facing -sy
      const xo = (z: number) => D(z) - (PA(z) > 1e-6 ? LD * (1 - A(z) / Math.max(PA(z), A(z), 1e-6)) : 0)
      const segs: [number, number][] = z1 <= ZB + 1e-6 ? [[B(z0), xo(z0)], [-xo(z0), -B(z0)]] : [[-xo(z0), xo(z0)]]
      const segs1: [number, number][] = z1 <= ZB + 1e-6 ? [[B(z1), xo(z1)], [-xo(z1), -B(z1)]] : [[-xo(z1), xo(z1)]]
      for (let i = 0; i < segs.length; i++) {
        const [a0, b0] = segs[i], [a1, b1] = segs1[i]
        const p00: V3 = [a0, sy * A(z0), z0], p01: V3 = [b0, sy * A(z0), z0], p11: V3 = [b1, sy * A(z1), z1], p10: V3 = [a1, sy * A(z1), z1]
        const ny = A(z1) - A(z0), nz = -(z1 - z0)
        const l = Math.hypot(ny, nz) || 1
        const nn: V3 = [0, (-sy * (z1 - z0)) / l, -(Math.abs(ny) / l)]
        const part = z1 <= LZA0 + 1e-6 ? marble : lat
        part.tri(p00, p01, p11, undefined, undefined, undefined, [nn, nn, nn])
        part.tri(p00, p11, p10, undefined, undefined, undefined, [nn, nn, nn])
      }
    }
  }
  const ZT2 = Z.filter((z) => z <= ZB)
  for (let k = 0; k < ZT2.length - 1; k++) {
    const z0 = ZT2[k], z1 = ZT2[k + 1]
    for (const sx of [-1, 1]) {
      const yo = (z: number) => W(z) - (PB(z) > 1e-6 ? LD * (1 - B(z) / Math.max(PB(z), B(z), 1e-6)) : 0)
      for (const sy of [-1, 1]) {
        const p00: V3 = [sx * B(z0), sy * A(z0), z0], p01: V3 = [sx * B(z0), sy * yo(z0), z0]
        const p11: V3 = [sx * B(z1), sy * yo(z1), z1], p10: V3 = [sx * B(z1), sy * A(z1), z1]
        const dz = z1 - z0, dx = B(z1) - B(z0), l = Math.hypot(dz, dx) || 1
        const nn: V3 = [(-sx * dz) / l, 0, -Math.abs(dx) / l]
        const part = z1 <= LZB0 + 1e-6 ? marble : lat
        part.tri(p00, p01, p11, undefined, undefined, undefined, [nn, nn, nn])
        part.tri(p00, p11, p10, undefined, undefined, undefined, [nn, nn, nn])
      }
    }
  }

  // ---- The roof: a flat top inside a low parapet.
  const r: V3[] = [[-DT, -WT, H], [DT, -WT, H], [DT, WT, H], [-DT, WT, H]]
  const up: V3 = [0, 0, 1]
  const i = 0.6
  const ri: V3[] = [[-DT + i, -WT + i, H], [DT - i, -WT + i, H], [DT - i, WT - i, H], [-DT + i, WT - i, H]]
  for (let k = 0; k < 4; k++) {
    const a = r[k], b = r[(k + 1) % 4], c = ri[(k + 1) % 4], d = ri[k]
    marble.tri(a, b, c, undefined, undefined, undefined, [up, up, up]); marble.tri(a, c, d, undefined, undefined, undefined, [up, up, up])
    // the parapet's inner face, down to the roof 0.8 m below
    const c2: V3 = [c[0], c[1], H - 0.8], d2: V3 = [d[0], d[1], H - 0.8]
    const nx = -(c[1] - d[1]), ny = c[0] - d[0], l = Math.hypot(nx, ny) || 1
    const nn: V3 = [nx / l, ny / l, 0]
    marble.tri(d, c, c2, undefined, undefined, undefined, [nn, nn, nn]); marble.tri(d, c2, d2, undefined, undefined, undefined, [nn, nn, nn])
  }
  marble.tri([ri[0][0], ri[0][1], H - 0.8], [ri[1][0], ri[1][1], H - 0.8], [ri[2][0], ri[2][1], H - 0.8], undefined, undefined, undefined, [up, up, up])
  marble.tri([ri[0][0], ri[0][1], H - 0.8], [ri[2][0], ri[2][1], H - 0.8], [ri[3][0], ri[3][1], H - 0.8], undefined, undefined, undefined, [up, up, up])

  const lit = (p: V3, n: V3) => (n[2] > 0.85 ? 0.35 : 0.95)
  return [
    { part: marble, material: { ...finish('azadi-marble', 0xeee7da), floodlight: lit } },
    { part: turq, material: { ...finish('azadi-turquoise', 0x6aaeb0), floodlight: () => 0.8 } },
    { part: lat, material: { ...finish('azadi-lattice', 0x98aea7), floodlight: () => 0.7 } },
    { part: rib, material: { ...finish('azadi-lattice-rib', 0xe2d8c4), floodlight: () => 0.8 } },
    { part: win, material: { name: 'window', color: 0x5f9196, roughness: 0.4 } },
  ].filter((p) => p.part.triangles > 0)
}

async function write(file: string, parts: Mat[], limit: number, bytes: number) {
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  if (triangles > limit) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Azadi Tower', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 358.1, elevation: 0, height: H,
  })
  if (glb.length > bytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write('tehran-azadi-tower.glb', build(false), 5000, 250_000)
  await write('tehran-azadi-tower.detail.glb', build(true), 40_000, 1536 * 1024)
}
