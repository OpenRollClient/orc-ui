<script lang="ts">
  import type { Snippet } from 'svelte'

  import { EUiButtonDensity, EUiButtonIntent } from '@openrollclient/ui'
  import { UIButton } from '@openrollclient/ui'

  import '@openrollclient/ui/lab.css'

  interface Props {
    id: string
    title: string
    description?: string
    children: Snippet
    code?: string
  }

  let { id, title, description = '', children, code = '' }: Props = $props()

  let codeOpen = $state(0)
</script>

<ui-showcase {id}>
  <ui-showcase-head>
    <h2>{title}</h2>
    {#if description !== ''}
      <p>{description}</p>
    {/if}
  </ui-showcase-head>

  <ui-showcase-stage>
    {@render children()}
  </ui-showcase-stage>

  {#if code !== ''}
    <ui-showcase-code>
      <UIButton
        intent={EUiButtonIntent.Ghost}
        density={EUiButtonDensity.Compact}
        onclick={() => (codeOpen = codeOpen === 1 ? 0 : 1)}>Usage</UIButton
      >
      {#if codeOpen === 1}
        <pre><code>{code}</code></pre>
      {/if}
    </ui-showcase-code>
  {/if}
</ui-showcase>
