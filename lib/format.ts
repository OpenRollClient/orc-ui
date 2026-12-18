/** Readout policy for a numeric control — the caller decides the words, the component keeps the look. */
export type UiValueFormat = (value: number) => string

/** Fixed decimals, trailing zeros kept so a scrubbing readout never changes width. */
export function formatFixed(digits: number): UiValueFormat {
  return value => value.toFixed(digits)
}

/** A suffix against the raw value — metres, tiles, degrees, milliseconds. */
export function formatUnit(unit: string, digits = 0): UiValueFormat {
  return value => `${value.toFixed(digits)}${unit}`
}

/** A 0–1 ratio read as a percentage. The value never leaves its own scale. */
export function formatPercent(digits = 0): UiValueFormat {
  return value => `${(value * 100).toFixed(digits)}%`
}
