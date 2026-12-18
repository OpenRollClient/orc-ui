<script lang="ts">
  import type { Snippet } from 'svelte'

  import type { IUiCardTalentBranch } from './card-talent-tree'
  import type { IUiTreeLayoutOptions, IUiTreeNode } from './types'


  import UIWindowFooter from '../window/UIWindowFooter.svelte'

  import { UI_TREE_ZOOM_WORDS } from './card-talent-tree'
  import { EUiTreeLayoutFlags, EUiTreeState, UI_TREE_NODE_DEFAULTS } from './types'
  import UITree from './UITree.svelte'

  let {
    zoomLabels,
    branches,
    label,
    selected = $bindable(''),
    card,
    controls,
    footer,
  }: {
    zoomLabels?:{zoomIn:string;zoomOut:string;zoomFit:string}
    branches: readonly IUiCardTalentBranch[]
    label: string
    selected?: string
    card: Snippet
    controls: Snippet
    footer?: Snippet | undefined
  } = $props()

  const nodes = $derived(
    branches.map((branch): IUiTreeNode => ({
      ...UI_TREE_NODE_DEFAULTS,
      slug: branch.id,
      parents: [],
      label: branch.label,
      icon: branch.icon,
      state: EUiTreeState.Plain,
      badge: '',
      group: '',
      isNew: 0,
      showCaption: true,
    })),
  )
  const layout: IUiTreeLayoutOptions = $derived.by(() => {
    const ids = branches.map(branch => branch.id)
    const middle = Math.ceil(ids.length / 2)
    return {
      flags: EUiTreeLayoutFlags.FillViewport | EUiTreeLayoutFlags.CardHub,
      branches: {
        above: [],
        below: [],
        left: ids.slice(middle),
        order: ids.map(id => [id]),
        hubWidth: 9,
      },
    }
  })
  const words = $derived({
    held: '',
    granted: '',
    available: '',
    locked: '',
    fresh: '',
    zoomIn: zoomLabels?.zoomIn ?? UI_TREE_ZOOM_WORDS.zoomIn.en,
    zoomOut: zoomLabels?.zoomOut ?? UI_TREE_ZOOM_WORDS.zoomOut.en,
    zoomFit: zoomLabels?.zoomFit ?? UI_TREE_ZOOM_WORDS.zoomFit.en,
  })
</script>

<div
  class="card-talent-tree"
  class:full-pane={footer !== undefined}
>
  <div class="card-talent-tree-body">
    <UITree
      {nodes}
      {layout}
      {label}
      {words}
      viewportGestures
      bind:selected
    >
      {#snippet hub()}
        <div
          class="card-talent-tree-hub"
          data-orc-card-flat
        >
          {@render card()}
        </div>
      {/snippet}
    </UITree>
    <div class="card-talent-tree-controls">{@render controls()}</div>
  </div>
  {#if footer}
    <UIWindowFooter>{@render footer()}</UIWindowFooter>
  {/if}
</div>

<style>
  .card-talent-tree-body {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: start;
  }
  .card-talent-tree-body > :global(ui-tree) {
    --tree-height: clamp(17rem, 90cqw, 30rem);
  }
  .card-talent-tree-hub {
    inline-size: 100%;
    aspect-ratio: 2 / 3;
  }
  .card-talent-tree-hub :global([data-card-drag-face]) {
    block-size: 100%;
  }
  .card-talent-tree-controls {
    min-width: 0;
    align-self: stretch;
    margin-block-start: 1rem;
    padding-block-start: 1rem;
    border-block-start: 1px solid var(--ui-frame-line-soft);
  }
  .full-pane {
    display: grid;
    grid-template: minmax(0, 1fr) auto / minmax(0, 1fr);
    block-size: 100%;
  }
  .full-pane > .card-talent-tree-body {
    min-block-size: 0;
    overflow: auto;
  }
  .full-pane .card-talent-tree-controls {
    padding: 1rem;
  }
  .full-pane > :global(ui-window-footer) {
    display: block;
    border-block-start: 1px solid var(--ui-frame-line-soft);
  }
  @container (min-width: 42rem) {
    .card-talent-tree-body {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    }
    .card-talent-tree-body > :global(ui-tree) {
      --tree-height: clamp(20rem, 78cqw, 34rem);
    }
    .card-talent-tree-controls {
      margin-block-start: 0;
      padding-block-start: 0;
      padding-inline-start: 1rem;
      margin-inline-start: 1rem;
      border-block-start: 0;
      border-inline-start: 1px solid var(--ui-frame-line-soft);
    }
    .full-pane {
      grid-template-columns: minmax(0, 57fr) minmax(0, 43fr);
    }
    .full-pane > .card-talent-tree-body {
      display: contents;
    }
    .full-pane > .card-talent-tree-body > :global(ui-tree) {
      --tree-height: 100%;

      grid-column: 1;
      grid-row: 1 / -1;
      align-self: stretch;
      min-block-size: 0;
    }
    .full-pane .card-talent-tree-controls {
      grid-column: 2;
      grid-row: 1;
      min-block-size: 0;
      overflow: auto;
      margin: 0;
    }
    .full-pane > :global(ui-window-footer) {
      grid-column: 2;
      grid-row: 2;
      border-inline-start: 1px solid var(--ui-frame-line-soft);
    }
  }
</style>
