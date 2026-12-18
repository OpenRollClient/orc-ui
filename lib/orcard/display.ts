import { getContext, setContext } from 'svelte'

import { Flags } from '@openrollclient/flags'

import { card3d } from '../card3d.js'

export enum EOrcCardDisplayFlags {
  None = 0,
  FullArt = 1 << 0,
  IllustrationOnly = 1 << 1,
  HideName = 1 << 2,
  HideDescription = 1 << 3,
  HideBadges = 1 << 4,
  HideStats = 1 << 5,
  HideCredits = 1 << 6,
  NoHoverVfx = 1 << 7,
  HideAttributes = 1 << 8,
}

const CARD_DISPLAY = Symbol('ORCard display')
const F = EOrcCardDisplayFlags

export function provideCardDisplay(flags: () => number): void {
  setContext(CARD_DISPLAY, flags)
}

export function cardDisplay(): OrcCardDisplay {
  return new OrcCardDisplay(getContext<(() => number) | undefined>(CARD_DISPLAY) ?? ((): number => F.None))
}

export class OrcCardDisplay {
  readonly flags: () => number

  constructor(flags: () => number) {
    this.flags = flags
  }

  get fullArt(): boolean {
    return this.has(F.FullArt)
  }

  get name(): boolean {
    return !this.has(F.HideName)
  }

  get description(): boolean {
    return !this.has(F.HideDescription)
  }

  get badges(): boolean {
    return !this.has(F.HideBadges)
  }

  get stats(): boolean {
    return !this.has(F.HideStats)
  }

  get attributes(): boolean {
    return !this.has(F.HideStats) && !this.has(F.HideAttributes)
  }

  get credits(): boolean {
    return !this.has(F.HideCredits)
  }

  get hover(): ((node: HTMLElement) => (() => void) | undefined) | undefined {
    return this.has(F.NoHoverVfx) ? undefined : attachCardHover
  }

  private has(flag: EOrcCardDisplayFlags): boolean {
    return Flags.has(this.flags(), flag)
  }
}

function attachCardHover(node: HTMLElement): (() => void) | undefined {
  return card3d(node, undefined)?.destroy
}
