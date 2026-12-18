/** Built-in motion: what a badge may do on its own. A badge is a MARK — it
 *  never handles input, so motion is its only liveliness. */
export const EUiBadgeMotionFlags = {
  None: 0,
  /** An attention ring expands from the edge, looping — "look here". */
  Ping: 1 << 0,
  /** One bright sweep when `flashKey` changes — "the value moved". */
  Flash: 1 << 1,
  /** The tone glow breathes while present — "this state is ongoing". */
  Breathe: 1 << 2,
} as const

export type UiBadgeMotionFlags = (typeof EUiBadgeMotionFlags)[keyof typeof EUiBadgeMotionFlags]

/** Every badge is the forged plaque — a tone frame around a flat fill. The
 *  cut varies the silhouette, nothing else. */
export const EUiBadgeCut = {
  /** Side spikes both ends — just the badge. */
  Default: 0,
  /** Chamfered octagon, no spikes. */
  Plaque: 1,
  /** Flat lead edge, one trailing spike. */
  Pennant: 2,
} as const

export type UiBadgeCut = (typeof EUiBadgeCut)[keyof typeof EUiBadgeCut]

/** The leading sigil — a small tone-lit mark before the label. Each carries
 *  a purpose so the shape reads before the words do. */
export const EUiBadgeOrnament = {
  None: 0,
  /** A lit point — presence, liveness. */
  Dot: 1,
  /** ◆ — rank, tier. */
  Diamond: 2,
  /** ✦ — magic, attunement. */
  Spark: 3,
  /** ★ — renown, favourite. */
  Star: 4,
  /** ⚔ — combat, hostility. */
  Swords: 5,
  /** ☠ — curse, peril. */
  Skull: 6,
  /** † — death, sacrifice. */
  Dagger: 7,
  /** ☾ — night, rest. */
  Moon: 8,
  /** ⚑ — quest, objective. */
  Flag: 9,
  /** ! — alert, attention. */
  Alert: 10,
} as const

export type UiBadgeOrnament = (typeof EUiBadgeOrnament)[keyof typeof EUiBadgeOrnament]
