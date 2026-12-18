<script lang="ts">
  import type { IUiGrowth } from './types'

  import './level-banner.css'

  interface Props {
    title: string
    changes?: readonly string[]
    growth?: readonly IUiGrowth[]
  }

  let { title, changes = [], growth = [] }: Props = $props()
</script>

<ui-level-banner
  role="status"
  aria-live="polite"
  aria-atomic="true"
>
  <strong>{title}</strong>
  {#if growth.length > 0}
    <dl>
      {#each growth as change (change.label)}
        <div>
          <dt>{change.label}</dt>
          <dd><span>{change.from}</span><i aria-hidden="true">→</i><strong>{change.to}</strong></dd>
        </div>
      {/each}
    </dl>
  {/if}
  {#if changes.length > 0}<ul>
      {#each changes as change (change)}<li>{change}</li>{/each}
    </ul>{/if}
</ui-level-banner>
