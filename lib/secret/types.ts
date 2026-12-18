export const EUiSecretScript = {
  Runic: 0,
  Elven: 1,
  Draconic: 2,
  Demonic: 3,
} as const

export type UiSecretScript = (typeof EUiSecretScript)[keyof typeof EUiSecretScript]
