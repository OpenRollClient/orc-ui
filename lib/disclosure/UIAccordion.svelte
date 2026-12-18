<script lang="ts">
  import type { Snippet } from 'svelte'

  import type { IUiAccordionContext } from './types'

  import { setContext } from 'svelte'

  import { UI_ACCORDION_CONTEXT } from './types'
  import './disclosure.css'

  interface Props {
    children: Snippet
  }

  let { children }: Props = $props()

  let current = $state<string | null>(null)

  const accordion: IUiAccordionContext = {
    get current(): string | null {
      return current
    },
    claim(id: string | null): void {
      current = id
    },
  }

  setContext(UI_ACCORDION_CONTEXT, accordion)
</script>

<ui-accordion>
  {@render children()}
</ui-accordion>
