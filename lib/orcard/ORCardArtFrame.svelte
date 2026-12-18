<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { Attachment } from 'svelte/attachments'

  import './outline.css'

  interface Props {
    variant: string
    hover?: Attachment<HTMLDivElement> | undefined
    class?: string
    artwork: Snippet
    children: Snippet
  }

  let { variant, hover, class: className = '', artwork, children }: Props = $props()
</script>

<div
  {@attach hover}
  data-orc-card-outline
  data-variant={variant}
  class="group relative flex h-full w-full flex-col overflow-hidden {className}"
>
  <div
    class="absolute inset-0"
    data-orc-card-art
  >
    {@render artwork()}
  </div>
  <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25"></div>
  {@render children()}
</div>
