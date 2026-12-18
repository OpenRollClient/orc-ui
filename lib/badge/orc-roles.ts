const RARITY_TIERS_DESC: { bit: number; role: string }[] = [
  { bit: 1 << 15, role: 'artifact' },
  { bit: 1 << 14, role: 'legendary' },
  { bit: 1 << 13, role: 'veryrare' },
  { bit: 1 << 12, role: 'rare' },
  { bit: 1 << 11, role: 'uncommon' },
  { bit: 1 << 10, role: 'common' },
]

const SCHOOLS: { bit: number; role: string }[] = [
  { bit: 1 << 0, role: 'abjuration' },
  { bit: 1 << 1, role: 'conjuration' },
  { bit: 1 << 2, role: 'divination' },
  { bit: 1 << 3, role: 'enchantment' },
  { bit: 1 << 4, role: 'evocation' },
  { bit: 1 << 5, role: 'illusion' },
  { bit: 1 << 6, role: 'necromancy' },
  { bit: 1 << 7, role: 'transmutation' },
]

/** Dominant tier, highest bit wins. '' when the value names no tier. */
export function badgeRarityRole(rarity: number): string {
  for (const tier of RARITY_TIERS_DESC) if ((rarity & tier.bit) !== 0) return tier.role
  return ''
}

/** '' when the value names no school, so the badge falls back to its tone. */
export function badgeSchoolRole(school: number): string {
  for (const entry of SCHOOLS) if ((school & entry.bit) !== 0) return entry.role
  return school === 0 ? '' : 'generic'
}
