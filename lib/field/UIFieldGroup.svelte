<script lang="ts">
  import type { Snippet } from 'svelte'

  import './field.css'

  interface Props {
    label?: string
    uniform?: number
    children: Snippet
  }
  let { label = '', uniform = 0, children }: Props = $props()
</script>

<ui-field-group
  data-uniform={uniform}
  role="group"
  aria-label={label === '' ? undefined : label}
>
  {@render children()}
</ui-field-group>
