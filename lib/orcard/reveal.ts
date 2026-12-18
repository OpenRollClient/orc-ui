export enum EOrcRevealFlags {
  None = 0,
  // Identity
  Name = 1 << 0,
  Size = 1 << 1,
  // Combat
  Threat = 1 << 2,
  Attributes = 1 << 3,
  /** AC / HP / Speed column. */
  Defenses = 1 << 4,
  // Casting
  School = 1 << 5,
  SourceType = 1 << 6,
  ActionCost = 1 << 7,
  Range = 1 << 8,
  Components = 1 << 9,
  // Text
  Mechanics = 1 << 10,
  // Item
  ItemType = 1 << 11,
  Slots = 1 << 12,
  Price = 1 << 13,
  // Progression
  Prestige = 1 << 14,
  Requirements = 1 << 15,
  HitDice = 1 << 16,
  CreatureKind = 1 << 17,
}
export const UNID = {
  text: 'text-amber-400',
  textSoft: 'text-amber-300/80',
  border: 'border-amber-500/60',
  chip: 'border-amber-500/50 text-amber-300',
  gem: 'from-amber-400 via-orange-500 to-orange-800',
  accent: 'bg-amber-500',
} as const
