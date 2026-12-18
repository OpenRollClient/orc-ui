import type { UiButtonIntent } from '../button/types.js'
import type { IGameIconSprite } from '../icon/atlas.js'

export const EUiCardActionsShape = { Auto: 0, Hexagon: 6, Octagon: 8 } as const
export type UiCardActionsShape = (typeof EUiCardActionsShape)[keyof typeof EUiCardActionsShape]

export const EUiCardActionsAppearance = { Default: 0, Variant1: 1, Variant2: 2 } as const
export type UiCardActionsAppearance = (typeof EUiCardActionsAppearance)[keyof typeof EUiCardActionsAppearance]

export interface IUiCardActionIconArt {
  name: number
  sprite: IGameIconSprite
  src: string
  appearance: number
}

export interface IUiCardActionIcon extends Partial<IUiCardActionIconArt> {}

export interface IUiCardActionTooltipBehavior {
  side: number
  delayMs: number
}

export interface IUiCardActionTooltip extends Partial<IUiCardActionTooltipBehavior> {
  text: string
}

export interface IUiCardActionCard {
  entity: import('../orcard/projection').ICardPresentation
}

export interface IWithUiCardActionIcon {
  icon: IUiCardActionIcon
}

export interface IWithUiCardActionCard {
  card: IUiCardActionCard
}

export interface IWithUiCardActionLabelShown {
  /** Defaults to a label revealed alongside art, or a persistent label for text-only actions. */
  showLabel: boolean
}

export interface IWithUiCardActionTooltip {
  tooltip: IUiCardActionTooltip
}

export interface IWithUiButtonIntent {
  intent: UiButtonIntent
}

export interface IUiCardActionState {
  disabled: boolean
  pressed: boolean
}

export interface IWithUiCardActionDragSource {
  /** ID of the original card hit target when this sector is also a drag handle. */
  dragSource: string
}

export interface IUiCardActionHover {
  /** Alternate icon shown while the enabled sector is hovered or focused. */
  hoverIcon: IUiCardActionIcon
  /** Alternate label shown while the enabled sector is hovered or focused. */
  hoverLabel: string
  /** Alternate intent applied to the sector highlight while enabled and hovered or focused. */
  hoverIntent: UiButtonIntent
}

export interface IUiCardAction
  extends
    Partial<IWithUiCardActionIcon>,
    Partial<IWithUiCardActionCard>,
    Partial<IWithUiCardActionLabelShown>,
    Partial<IWithUiCardActionTooltip>,
    Partial<IWithUiButtonIntent>,
    Partial<IUiCardActionState>,
    Partial<IWithUiCardActionDragSource>,
    Partial<IUiCardActionHover> {
  id: string
  /** Also the accessible name when the action face is icon-only. */
  label: string
}

export interface IUiCardActionsMotionStyle {
  durationMs: number
  pulse: boolean
}

export interface IUiCardActionsMotion extends Partial<IUiCardActionsMotionStyle> {}

export interface IUiCardActionsOptions {
  /** The first action occupies the top sector for three or more actions. IDs are unique. */
  actions: readonly IUiCardAction[]
  label: string
  onaction: (id: string) => void
  shape?: UiCardActionsShape
  appearance?: UiCardActionsAppearance
  motion?: IUiCardActionsMotion
  size?: string
}
