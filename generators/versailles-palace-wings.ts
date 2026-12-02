/**
 * Palace of Versailles, the north and south wings (Mansart's Aile du Nord
 * with the Opéra royal, and the Aile du Midi): procedural, CC0-1.0.
 *   bun generators/versailles-palace-wings.ts
 * writes models/versailles-palace-wings.glb and
 * models/versailles-palace-wings.detail.glb.
 *
 * The palace is split in two models because the whole garden front (about
 * 600 m of facade with one panel per window) and the courts don't fit one
 * low model's 250 KB at full detail: this one carries the two long wings,
 * versailles-palace the central block, the courts, the old château and the
 * Royal Chapel. Both share one frame (bearing 22, origin at the centroid of
 * the OSM outline relation/1149002 at 2.121381, 48.804473), so they meet
 * exactly. Sources, numbers and doubts: see the header of
 * generators/versailles-palace.ts, which holds the geometry for both.
 *
 * Fixes, 2026-12 (made in versailles-palace.ts; see its header): no cracks
 * where the wings' ranges and the Opéra meet (walls, tops and cornices only
 * where open, broken at the same points; the town ranges' 0.5 m ring under
 * their roofs closed; the avant-corps closed on top; balustrade corners
 * closed); the avant-corps run pier to pier with one column per pier on a
 * ledge, clear of the glass; rustication on the piers only (detail) and the
 * zinc roofs on a stone ring with no stone under them, so nothing flickers;
 * the court windows behind the Royal Chapel, and walls inside the Opéra and
 * the town ranges, are left out.
 */
import { build, K } from './versailles-palace'

K.writeModel('versailles-palace-wings.glb', 'Palace of Versailles, wings', build(false, 'wings'), 6500, 250_000)
K.writeModel('versailles-palace-wings.detail.glb', 'Palace of Versailles, wings (detail)', build(true, 'wings'), 40_000, 1_500_000)
