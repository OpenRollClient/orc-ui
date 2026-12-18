import {EUiIconName} from '../icon/types'
import {EUiMediaKind,type UiMediaKind} from '../media/kind'
export enum EAbilityCardKind {
  Class = 0,
  Trait = 1,
  Background = 2,
  Race = 3,
}
interface IAbilityCardCategory {
  id: string
  icon: number
  media: UiMediaKind
}
const CATEGORIES: Record<EAbilityCardKind, IAbilityCardCategory> = {
  [EAbilityCardKind.Class]: { id: 'class', icon: EUiIconName.Classes, media: EUiMediaKind.Class },
  [EAbilityCardKind.Trait]: { id: 'trait', icon: EUiIconName.Trait, media: EUiMediaKind.Trait },
  [EAbilityCardKind.Background]: { id: 'background', icon: EUiIconName.Backgrounds, media: EUiMediaKind.Background },
  [EAbilityCardKind.Race]: { id: 'race', icon: EUiIconName.Races, media: EUiMediaKind.Race },
}
export function abilityCardCategory(kind: EAbilityCardKind): IAbilityCardCategory {
  return CATEGORIES[kind]
}
