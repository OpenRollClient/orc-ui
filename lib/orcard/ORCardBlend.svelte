<script lang="ts">
  import type { Snippet } from 'svelte'

  import type { BlendBox, IBlendPaper } from './blend-papers.js'

  import './blend.css'

  interface Props {
    paper: IBlendPaper
    card: Snippet
    children: Snippet
  }

  let { paper, card, children }: Props = $props()

  function position([x, y, width, height]: BlendBox): string {
    return `--blend-x:${x}%;--blend-y:${y}%;--blend-w:${width}%;--blend-h:${height}%`
  }
</script>

<orc-card-blend
  data-card-drag-face
  style:--orc-blend-paper={paper.texture}
  style:--orc-blend-mask={paper.mask}
  style:--orc-illustration-position={paper.focalPoint}
>
  {#if paper.backing !== null}
    <orc-blend-backing
      style={position(paper.backing)}
      aria-hidden="true"
    ></orc-blend-backing>
  {/if}
  <orc-blend-card style={position(paper.art)}>{@render card()}</orc-blend-card>
  <orc-blend-sheet aria-hidden="true"></orc-blend-sheet>
  <orc-blend-paper
    data-paper={paper.controlPaper ? '' : undefined}
    style={position(paper.controls)}>{@render children()}</orc-blend-paper
  >
</orc-card-blend>
