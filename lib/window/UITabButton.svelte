<script
  lang="ts"
  generics="T extends IUiTab"
>
  import type { IUiTab, IUiTabButtonProps } from './types'

  import UIItemTabButton from './UIItemTabButton.svelte'

  let { tab, selected, onSelect }: IUiTabButtonProps<T> = $props()
</script>

<!-- One tab implementation for windows, Settings and the labs. -->
<UIItemTabButton
  {tab}
  {selected}
  {onSelect}
/>
