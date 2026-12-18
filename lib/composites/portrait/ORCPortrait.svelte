<script lang="ts">
  import './portrait.css'
  import type { Snippet } from 'svelte'

  interface IGenericMedia { url?: string | URL }

  import type { UiMediaKind } from '../../media/kind.js'

  import { EUiMediaKind } from '../../media/kind.js'
  import MediaBackground from '../../MediaBackground.svelte'

  interface Props {
    image: IGenericMedia | undefined
    /** Portrait clip; plays on hover only. */
    clip?: IGenericMedia | undefined
    alt: string
    down?: number
    /** Which sigil the frame strikes while there is no image. */
    kind?: UiMediaKind
    children?: Snippet
  }

  const { image, clip = undefined, alt, down = 0, kind = EUiMediaKind.Generic, children }: Props = $props()

  let hovered = $state(false)
</script>

<orc-portrait
  data-down={down}
  role="img"
  aria-label={alt}
  onpointerenter={() => (hovered = true)}
  onpointerleave={() => (hovered = false)}
>
  <MediaBackground
    {image}
    video={clip}
    {alt}
    {kind}
    isHovered={hovered}
  />
  {#if children}
    <span class="portrait-overlay">{@render children()}</span>
  {/if}
</orc-portrait>
