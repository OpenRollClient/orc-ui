export interface IBadgeRoles {
  rarity(flags:number):string
  school(flags:number):string
}

let roles:IBadgeRoles | undefined

/** Register the host's mapping from domain flags to semantic skin roles. */
export function configureBadgeRoles(next:IBadgeRoles):void {
  roles=next
}

export function badgeRarityRole(flags:number):string {
  return flags===0 ? '' : roles?.rarity(flags)??''
}

export function badgeSchoolRole(flags:number):string {
  return flags===0 ? '' : roles?.school(flags)??'generic'
}
