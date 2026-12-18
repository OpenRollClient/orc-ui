export type ObfuscationTheme = 'runic' | 'elven' | 'draconic' | 'demonic'

const CHAR_SETS: Record<ObfuscationTheme, string> = {
  runic: 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ',
  elven: 'aeiouylthwmnrst',
  draconic: "xkzh'qjurvnt",
  demonic: '☠☡☣☤☥☦☧☨☩☪☫☬☭☮☯',
}

const WHITESPACE = /\s/

/**
 * Glyph pick from POSITION AND SEED ONLY. The source characters never enter the
 * derivation, so the output is not a substitution cipher and cannot be inverted
 * back into the hidden text. Same law as ORCard's `runicize`.
 */
const glyphIndex = (seed: number, position: number, span: number): number => {
  let h = Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b) + Math.imul(position + 1, 0xc2b2ae35)
  h = Math.imul(h ^ (h >>> 15), 0x27d4eb2f)
  h ^= h >>> 13
  return (h >>> 0) % span
}

/** Stable per-entity seed so a secret never flickers between renders. */
export const scrambleSeed = (slug: string): number => {
  let h = 0
  for (let i = 0; i < slug.length; i++) h = (Math.imul(h, 31) + slug.charCodeAt(i)) | 0
  return Math.abs(h)
}

/**
 * Obscure text without shortening it. Character count and whitespace survive so
 * the layout keeps the revealed string's shape; nothing else about the source
 * reaches the output. Never truncates — a clipped secret is a shorter node, and
 * a shorter node is the leak.
 */
export const scrambleText = (text: string | number, theme: ObfuscationTheme = 'runic', seed = 0): string => {
  const source = String(text)
  const charSet = CHAR_SETS[theme]
  let result = ''

  for (let i = 0; i < source.length; i++) {
    const char = source.charAt(i)
    result += WHITESPACE.test(char) ? char : charSet.charAt(glyphIndex(seed, i, charSet.length))
  }
  return result
}
