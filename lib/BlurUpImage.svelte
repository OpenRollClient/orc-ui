<script lang="ts">
  import {fetchBlob} from './host.js'
  import type { Snippet } from 'svelte'

  import type { UiMediaKind } from './media/kind'

  import { EUiMediaKind, mediaSigilAttr } from './media/kind'
  import './media/media.css'

  // STREAMING illustration loader. A raw <img> paints baseline PNGs top-to-
  // bottom as bytes arrive — awful. This never shows a partial frame:
  //
  //   shimmer placeholder → blurred THUMB (tiny, fast) → crossfade to the full
  //   image only once it is fully loaded and decodable.
  //
  // Sources resolve through the cache-first asset store (orc.storage.assets):
  // anything the consent-gated idle prefetcher already cached appears
  // INSTANTLY from IndexedDB, misses download once and persist for next time.
  // A resolution failure falls back to the raw URL; a dead URL falls back to
  // the caller's snippet, or to the themed sigil — never an empty frame.

  interface Props {
    src: string
    /** Low-res variant for the blur-up ('' = skip straight to shimmer→full). */
    thumb?: string
    alt?: string
    class?: string
    /** Hidden from this seat: neither source is read, let alone fetched. */
    obscured?: boolean
    /** Which sigil the placeholder strikes when there is nothing to show. */
    kind?: UiMediaKind
    /** Fallback content when the image cannot load (icon chip, initials…). */
    fallback?: Snippet
  }

  let { src, thumb = '', alt = '', class: className = '', obscured = false, kind = EUiMediaKind.Generic, fallback }: Props = $props()

  let thumbUrl = $state('')
  let fullUrl = $state('')
  let thumbReady = $state(false)
  let fullReady = $state(false)
  let failed = $state(false)

  const sigil = $derived(mediaSigilAttr(kind, obscured))
  // Nothing left to wait for. A shimmer that can never resolve is the empty frame
  // this primitive exists to prevent, so the caller's fallback takes over — and
  // when there is none, the themed sigil does.
  const dead = $derived((src === '' && thumb === '') || (failed && !thumbReady))
  const showSigil = $derived(obscured || (dead && fallback === undefined))

  $effect(() => {
    // Re-run per source change; revoke object URLs from the previous run.
    const urls: string[] = []
    let alive = true
    thumbUrl = ''
    fullUrl = ''
    thumbReady = false
    fullReady = false
    failed = false

    const resolve = async (url: string): Promise<string> => {
      try {
        const blob = await fetchBlob(url)
        const objectUrl = URL.createObjectURL(blob)
        urls.push(objectUrl)
        return objectUrl
      } catch {
        // Offline/CORS/404 in the cache path — let the <img> try the raw URL.
        return url
      }
    }

    if (!obscured) {
      void (async (): Promise<void> => {
        if (thumb !== '') {
          const resolved = await resolve(thumb)
          if (alive && !fullReady) thumbUrl = resolved
        }
        if (src !== '') {
          const resolved = await resolve(src)
          if (alive) fullUrl = resolved
        }
      })()
    }

    return (): void => {
      alive = false
      for (const url of urls) URL.revokeObjectURL(url)
    }
  })
</script>

<div class="relative overflow-hidden {className}">
  {#if showSigil}
    <div
      class="orc-media-sigil"
      data-kind={sigil}
    ></div>
  {:else}
    <!-- Optimistic shimmer until ANY pixel data is presentable -->
    {#if !fullReady && !thumbReady && !dead}
      <div
        class="blurup-shimmer absolute inset-0"
        class:blurup-failed={failed}
      ></div>
    {/if}

    <!-- Blurred low-res preview (slightly overscaled to hide blur edges).
         Stays mounted UNDER the full image so the crossfade never gaps. -->
    {#if thumbUrl !== ''}
      <img
        src={thumbUrl}
        alt=""
        aria-hidden="true"
        decoding="async"
        draggable="false"
        class="absolute inset-0 h-full w-full scale-110 object-cover blur-md transition-opacity duration-200 {thumbReady ? 'opacity-100' : 'opacity-0'}"
        onload={() => (thumbReady = true)}
        onerror={() => (thumbUrl = '')}
      />
    {/if}

    <!-- The full illustration: fully loaded before it is ever shown -->
    {#if fullUrl !== ''}
      <img
        {alt}
        src={fullUrl}
        decoding="async"
        draggable="false"
        class="absolute inset-0 h-full w-full object-cover transition-opacity duration-300 {fullReady ? 'opacity-100' : 'opacity-0'}"
        onload={() => (fullReady = true)}
        onerror={() => {
          fullUrl = ''
          failed = true
        }}
      />
    {/if}

    <!-- Both sources dead → the caller's fallback (icon etc.) -->
    {#if dead && fallback}
      <div class="absolute inset-0 flex items-center justify-center">
        {@render fallback()}
      </div>
    {/if}
  {/if}
</div>

<style>
  .blurup-shimmer {
    background:
      linear-gradient(100deg, transparent 30%, rgb(255 255 255 / 14%) 50%, transparent 70%) 0 0 / 220% 100%,
      linear-gradient(160deg, rgb(120 100 70 / 18%), rgb(60 48 30 / 26%));
    animation: blurup-sweep 1.3s ease-in-out infinite;
  }

  .blurup-failed {
    animation: none;
  }

  @keyframes blurup-sweep {
    from {
      background-position:
        120% 0,
        0 0;
    }

    to {
      background-position:
        -120% 0,
        0 0;
    }
  }
</style>
