interface IGenericImage{url?:string|URL}
export enum EOrcCardValueFlags {
  None = 0,
  Concealed = 1 << 0,
}

interface ICreatureCardStat {
  key: string
  icon: number
  label: string
  text: string
  unit: string
  accessible: string
  flags: EOrcCardValueFlags
}

interface ICreatureCardKind extends ICreatureCardStat {
  frame: string
}

interface ICreatureCardClass {
  slug: string
  label: string
  image: IGenericImage
}

export interface ICreatureCardData {
  frame: string
  outline: string
  kind: ICreatureCardKind
  size: ICreatureCardStat
  threat: ICreatureCardStat
  showsThreat: boolean
  classes: ICreatureCardClass[]
  defenses: ICreatureCardStat[]
  attributes: ICreatureCardStat[]
}

export function isCreatureCardMasked(stat:ICreatureCardStat):boolean{return !!(stat.flags & EOrcCardValueFlags.Concealed)}
