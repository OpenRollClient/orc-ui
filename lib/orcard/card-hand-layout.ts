export type CardHandSlotOffset = -2 | -1 | 0 | 1 | 2

/**
 * Compute the cyclic signed fan offset for a card at `index` relative to `active`.
 *
 * Always guarantees a strictly symmetrical odd visible fan:
 * - `count >= 5` -> 5 visible slots `[-2, -1, 0, +1, +2]`
 * - `count === 3 || count === 4` -> 3 visible slots `[-1, 0, +1]`
 * - `count <= 2` -> 1 visible focal slot `[0]`
 * Any remaining cards return `null` and stay tucked cleanly behind center.
 */
export function cardHandSlotOffset(index: number, active: number, count: number): CardHandSlotOffset | null {
  if (count <= 0 || index < 0 || index >= count) return null
  const normalizedActive = ((active % count) + count) % count
  if (index === normalizedActive) return 0
  if (count < 3) return null

  const maxVisibleSide = count >= 5 ? 2 : 1
  const half = Math.floor(count / 2)
  let delta = (index - normalizedActive) % count
  if (delta > half) delta -= count
  if (delta < -half) delta += count

  if (count % 2 === 0 && Math.abs(delta) === half) return null
  if (delta < -maxVisibleSide || delta > maxVisibleSide) return null
  if (delta === -2 || delta === -1 || delta === 1 || delta === 2) return delta
  return null
}

export function cardHandSlotName(offset: CardHandSlotOffset | null): string {
  return offset === null ? 'hidden' : String(offset)
}

export function cardHandTravelDirection(targetIndex: number, activeIndex: number, count: number): -1 | 1 {
  if (count <= 1) return 1
  const half = Math.floor(count / 2)
  let delta = (targetIndex - activeIndex) % count
  if (delta > half) delta -= count
  if (delta < -half) delta += count
  return delta < 0 ? -1 : 1
}
