import type { Snippet } from 'svelte'

// Front mirror of the core ERarityFlags bits — the boundary stays type-only, and the values feed badgeRarityRole.
export const EOrcRarity = {
  Common: 1 << 10,
  Uncommon: 1 << 11,
  Rare: 1 << 12,
  VeryRare: 1 << 13,
  Legendary: 1 << 14,
  Artifact: 1 << 15,
} as const

export interface IProps {
  rarity: number
  children: Snippet
}
