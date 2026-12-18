<script lang="ts">
  import './turn-order.css'
  import type { IProps } from './types'

  let { entries }: IProps = $props()
</script>

<orc-turn-order>
  {#each entries as entry (entry.key)}
    <orc-turn-entry data-current={entry.current}>{entry.label}</orc-turn-entry>
  {/each}
</orc-turn-order>
