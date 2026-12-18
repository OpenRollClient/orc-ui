export const EUiNoticeFlags = {
  None: 0,
  /** No frame: a faint line of copy — a help note, an empty state. */
  Quiet: 1 << 0,
  /** Body-sized copy: a message in a form or a page, not a HUD line. */
  Roomy: 1 << 1,
} as const

export type UiNoticeFlags = (typeof EUiNoticeFlags)[keyof typeof EUiNoticeFlags]
