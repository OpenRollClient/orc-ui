import type { UiIconName } from '../icon/types.js'

/** Visual craft family for a talent tree bubble frame. */
export const EUiTalentBubbleVariant = {
  Astrolabe: 0,
  Forged: 1,
  Prism: 2,
} as const

export type UiTalentBubbleVariant = (typeof EUiTalentBubbleVariant)[keyof typeof EUiTalentBubbleVariant]

/** Procedural vector silhouette for a talent tree bubble. */
export const EUiTalentBubbleShape = {
  Medallion: 0,
  Octagon: 1,
  Hex: 2,
  Diamond: 3,
} as const

export type UiTalentBubbleShape = (typeof EUiTalentBubbleShape)[keyof typeof EUiTalentBubbleShape]

/** Hierarchy size tier for bubbles and paired nameplates. */
export const EUiTalentBubbleTier = {
  Keystone: 0,
  Major: 1,
  Minor: 2,
} as const

export type UiTalentBubbleTier = (typeof EUiTalentBubbleTier)[keyof typeof EUiTalentBubbleTier]

/** Semantic tree role governing frame ornament and interaction behavior. */
export const EUiTalentBubbleUsage = {
  Standard: 0,
  Required: 1,
  Optional: 2,
  Toggle: 3,
  HexOptions: 4,
} as const

export type UiTalentBubbleUsage = (typeof EUiTalentBubbleUsage)[keyof typeof EUiTalentBubbleUsage]

/** Progression and focus state of a bubble and its nameplate. */
export const EUiTalentBubbleState = {
  Default: 0,
  Selected: 1,
  Active: 2,
  Locked: 3,
} as const

export type UiTalentBubbleState = (typeof EUiTalentBubbleState)[keyof typeof EUiTalentBubbleState]

/** Composable behavior and ornament flags for `UITalentBubble`. */
export const EUiTalentBubbleFlags = {
  None: 0,
  Portrait: 1 << 0,
  ShowNameplate: 1 << 1,
  Breathing: 1 << 2,
  Muted: 1 << 3,
} as const

export type UiTalentBubbleFlags = (typeof EUiTalentBubbleFlags)[keyof typeof EUiTalentBubbleFlags]

/** Semantic paint role for `UITalentNameplate`. */
export const EUiTalentNameplateTone = {
  Neutral: 0,
  Arcane: 1,
  Required: 2,
  Optional: 3,
  Companion: 4,
} as const

export type UiTalentNameplateTone = (typeof EUiTalentNameplateTone)[keyof typeof EUiTalentNameplateTone]

/** Default pixel diameters for each bubble tier. */
export const TALENT_BUBBLE_TIER_SIZES: Readonly<Record<UiTalentBubbleTier, number>> = {
  [EUiTalentBubbleTier.Keystone]: 116,
  [EUiTalentBubbleTier.Major]: 84,
  [EUiTalentBubbleTier.Minor]: 60,
}

export interface IWithUiTalentHexOptionIcon {
  icon: UiIconName
}

export interface IWithUiTalentHexOptionSelected {
  selected: 0 | 1
}

/** One selectable facet choice on a `HexOptions` talent bubble. */
export interface IUiTalentHexOption extends Partial<IWithUiTalentHexOptionIcon>, Partial<IWithUiTalentHexOptionSelected> {
  id: string
  label: string
}
