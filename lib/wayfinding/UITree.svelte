<script lang="ts">
  import type { IUiTreeNode } from './types'

  import UIDisclosure from '../disclosure/UIDisclosure.svelte'

  import Self from './UITree.svelte'
  import './wayfinding.css'

  interface Props {
    nodes: readonly IUiTreeNode[]
    onPick?: (id: string) => void
  }

  let { nodes, onPick }: Props = $props()
</script>

<ui-tree>
  {#each nodes as node (node.id)}
    <ui-tree-node>
      {#if node.children.length === 0}
        <button
          type="button"
          onclick={() => onPick?.(node.id)}>{node.label}</button
        >
      {:else}
        <UIDisclosure label={node.label}>
          <Self
            nodes={node.children}
            {...onPick === undefined ? {} : { onPick }}
          />
        </UIDisclosure>
      {/if}
    </ui-tree-node>
  {/each}
</ui-tree>
