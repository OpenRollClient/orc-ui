interface IWithPortrait { portrait: { url?: string | URL } }

export interface IOrcRosterRow extends Partial<IWithPortrait> {
  key: string
  label: string
  sub: string
  selected: number
  down: number
}
