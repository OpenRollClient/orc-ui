/**
 * The veil's blur tiers, read off the seventy hand-rolled backdrops this Part
 * replaces rather than invented: they cluster at roughly 2px, 4px and 12px
 * (`backdrop-blur-[2px]`, `-sm`, `-md`). Three tiers cover every one of them.
 */
export const EUiVeilBlur = {
  Soft: 0,
  Medium: 1,
  Strong: 2,
} as const

export type UiVeilBlur = (typeof EUiVeilBlur)[keyof typeof EUiVeilBlur]

export const EUiVeilFlags = {
  None: 0,
  /** Fills its positioned ancestor instead of the viewport. */
  Contained: 1 << 0,
  /** Swallows pointer events, so what is behind cannot be clicked through. */
  Blocking: 1 << 1,
} as const

export type UiVeilFlags = (typeof EUiVeilFlags)[keyof typeof EUiVeilFlags]

/** Semantic tag. Kept apart from {@link EUiHeadingRank} so a page can carry a
 *  page-sized title on an `h2` when an `h1` already exists above it. */
export const EUiHeadingLevel = {
  H1: 0,
  H2: 1,
  H3: 2,
} as const

export type UiHeadingLevel = (typeof EUiHeadingLevel)[keyof typeof EUiHeadingLevel]

/** Visual size, independent of the tag. */
export const EUiHeadingRank = {
  Page: 0,
  Section: 1,
  Eyebrow: 2,
} as const

export type UiHeadingRank = (typeof EUiHeadingRank)[keyof typeof EUiHeadingRank]

export const EUiHeadingFlags = {
  None: 0,
  /** A hairline rule under the text, fading out. */
  Ornament: 1 << 0,
} as const

export type UiHeadingFlags = (typeof EUiHeadingFlags)[keyof typeof EUiHeadingFlags]
