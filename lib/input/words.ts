type ILocalizedEntry = Record<'en'|'es'|'fr'|'de'|'zh'|'jp',string>

export const UI_INPUT_WORDS = {
  clear: { en: 'Clear', es: 'Borrar', de: 'Leeren', fr: 'Effacer', zh: '清除', jp: 'クリア' },
  search: { en: 'Search', es: 'Buscar', de: 'Suchen', fr: 'Rechercher', zh: '搜索', jp: '検索' },
} satisfies Record<string, ILocalizedEntry>
