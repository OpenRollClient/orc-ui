/** The accordion host's exclusive-open registry. Sections read it through
 *  context; `current` is the identity of the one section allowed open. */
export interface IUiAccordionContext {
  readonly current: string | null
  claim: (id: string | null) => void
}

export const UI_ACCORDION_CONTEXT = 'UiAccordionContext'
