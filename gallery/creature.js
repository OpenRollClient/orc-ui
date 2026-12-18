// Sample display values for the standalone gallery. No game state is needed.
const stat=(key,label,text,icon,unit='')=>({key,label,text,icon,unit,flags:0,accessible:[label,text,unit].filter(Boolean).join(' ')})
const frame='var(--orc-creature-frame-undead)'
export const ghoul={
  frame,outline:'var(--orc-creature-outline-undead)',
  kind:{...stat('kind','Kind','Undead',31),frame},
  size:stat('size','Size','Medium',0),
  threat:stat('difficulty','Threat','1',0),
  showsThreat:true,classes:[],
  defenses:[
    stat('defense','Defense','12',137),
    stat('health','Health','22',104),
    stat('movement-walking','Movement','30',105,'ft')
  ],
  attributes:[
    stat('strength','Strength','13',113),
    stat('agility','Agility','15',156),
    stat('constitution','Constitution','10',157),
    stat('intelligence','Intelligence','7',114),
    stat('wisdom','Wisdom','10',89),
    stat('charisma','Charisma','6',158)
  ]
}
