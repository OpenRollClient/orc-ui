import { getContext, setContext } from 'svelte'

export interface IUiInputLabels {
  readonly clear: string
  readonly search: string
}

export const UI_INPUT_LABELS_CONTEXT = Symbol('ui-input-labels')

export function provideUiInputLabels(labels: IUiInputLabels): void {
  setContext(UI_INPUT_LABELS_CONTEXT, labels)
}

export function uiInputLabels(): IUiInputLabels | undefined {
  return getContext(UI_INPUT_LABELS_CONTEXT)
}
