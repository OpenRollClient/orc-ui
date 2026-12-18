import type { ActionReturn } from 'svelte/action'

export type TActionCleanup = Required<Pick<ActionReturn, 'destroy'>>

export interface IErrorResult {
  error?: Error
}
