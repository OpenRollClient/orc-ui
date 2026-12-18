/** Real icon art is 256 px and the placeholder 512 px; the media CDN answers a missing file with a 1024 px picture, never a 404. */
export const ICON_ART_MAX_SIDE = 512

export function isIconMiss(width: number, height: number): boolean {
  return width > ICON_ART_MAX_SIDE || height > ICON_ART_MAX_SIDE
}
