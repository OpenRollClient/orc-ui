import { getContext, setContext } from 'svelte'

export interface IUiTooltipDescription {
  readonly describedBy: string
}

const key = Symbol('ui-tooltip-description')

export function provideTooltipDescription(description: IUiTooltipDescription): void {
  setContext(key, description)
}

export function tooltipDescription(): IUiTooltipDescription | undefined {
  return getContext(key)
}

export function joinDescriptions(...values: (string | undefined)[]): string | undefined {
  const ids = values.flatMap(value => value?.split(/\s+/) ?? []).filter(value => value !== '')
  return [...new Set(ids)].join(' ') || undefined
}
