import { getContext, setContext } from 'svelte'

const KEY = Symbol('orc-ui-window')

export interface IUiWindowContext {
  flags: number
}

export function setUiWindowContext(value: IUiWindowContext): void {
  setContext(KEY, value)
}

export function getUiWindowContext(): IUiWindowContext | undefined {
  return getContext(KEY)
}
