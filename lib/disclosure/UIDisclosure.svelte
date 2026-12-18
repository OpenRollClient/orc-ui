<script lang="ts">
  import type { Snippet } from 'svelte'

  import type { IUiAccordionContext } from './types'

  import { getContext } from 'svelte'

  import { UI_ACCORDION_CONTEXT } from './types'
  import './disclosure.css'

  interface Props {
    label: string
    /** 0|1, bindable. A UIAccordion host overrides it. */
    open?: number
    children: Snippet
  }

  let { label, open = $bindable(0), children }: Props = $props()

  const uid = $props.id()
  const accordion = getContext<IUiAccordionContext | undefined>(UI_ACCORDION_CONTEXT)

  const expanded = $derived(accordion === undefined ? open === 1 : accordion.current === uid)

  function toggle(): void {
    if (accordion === undefined) {
      open = open === 1 ? 0 : 1
      return
    }
    accordion.claim(expanded ? null : uid)
  }
</script>

<ui-disclosure data-open={expanded ? '1' : '0'}>
  <ui-disclosure-head>
    <button
      type="button"
      id={uid}
      aria-expanded={expanded}
      aria-controls={`${uid}-body`}
      onclick={toggle}
    >
      {label}
    </button>
  </ui-disclosure-head>
  <ui-disclosure-body
    id={`${uid}-body`}
    aria-labelledby={uid}
  >
    <div>
      {@render children()}
    </div>
  </ui-disclosure-body>
</ui-disclosure>
