<script lang="ts">
  import type { Snippet } from 'svelte'

  interface IGenericMedia { url?: string | URL | undefined }

  import type { UiMediaKind } from './media/kind'

  import { deliveredPortrait, assetBase } from './host.js'
  import { cachedMediaSrc, knownMediaSrc } from './host.js'


  import { EUiMediaKind, mediaSigilAttr } from './media/kind'
  import './media/media.css'

  interface Props {
    image?: IGenericMedia | null | undefined
    video?: IGenericMedia | null | undefined
    alt?: string
    eager?: boolean
    isHovered?: boolean
    forceVideo?: boolean
    /** Hidden from this seat: the real URL is never read, let alone fetched. */
    obscured?: boolean
    /** Which sigil the placeholder strikes when there is nothing to show. */
    kind?: UiMediaKind
    className?: string
    /** Drawn instead of the sigil when there is no image or it did not load, except for hidden art, which always keeps the secret sigil. */
    fallback?: Snippet | undefined
    onUnavailable?: (() => void) | undefined
  }

  let {
    image = null,
    video = null,
    alt = '',
    eager = false,
    isHovered = false,
    forceVideo = false,
    obscured = false,
    kind = EUiMediaKind.Generic,
    className = '',
    fallback = undefined,
    onUnavailable,
  }: Props = $props()

  let videoRef = $state<HTMLVideoElement>()
  let imgRef = $state<HTMLImageElement>()
  let videoLoaded = $state(false)
  let imageLoaded = $state(false)

  const sigil = $derived(mediaSigilAttr(kind, obscured))

  // Cached/instant images can be `complete` before Svelte attaches onload —
  // without this check the fade-in never fires and the art stays invisible.
  $effect(() => {
    void imageSrc
    const el = imgRef
    if (el && el.complete && el.naturalWidth > 0) imageLoaded = true
  })

  // Offline-cache swap: uncached images keep their direct URL (native lazy
  // loading intact; the IDLE loader fills the cache, not the view) — anything
  // already cached serves from a local object URL: instant and offline-safe.
  const imageUrl = $derived(obscured ? '' : (image?.url?.toString() ?? ''))
  let imageSrc = $derived(eager && imageUrl !== '' ? knownMediaSrc(imageUrl) : '')
  let failedSrc = $state('')
  const imageBroken = $derived(imageSrc !== '' && failedSrc === imageSrc)
  let optimizedFailed = $state('')
  const optimized = $derived(deliveredPortrait(imageUrl, assetBase()))
  const optimizedActive = $derived(optimized !== undefined && optimizedFailed !== imageUrl)
  const renderSrc = $derived(optimizedActive ? (optimized?.src ?? imageSrc) : imageSrc)
  $effect(() => {
    const url = imageUrl
    imageSrc = url === '' ? '' : knownMediaSrc(url)
    if (url === '' || imageSrc !== url || optimizedActive) return
    let live = true
    void cachedMediaSrc(url).then(src => {
      if (live && src !== url) imageSrc = src
    })
    return (): void => {
      live = false
    }
  })

  // Only fetch/mount the video while the card is actually being shown. Rendering a
  // <video preload="auto"> for every idle card (e.g. ~400 in the bestiary grid)
  // makes the browser download and decode every clip up front — the single biggest
  // list-scroll cost. Mounting on demand drops that to just the hovered card.
  const showVideo = $derived(!obscured && (isHovered || forceVideo) && !!video?.url)

  $effect(() => {
    if (!showVideo) {
      // Reset so the still image is shown again once the video unmounts.
      videoLoaded = false
      return
    }
    if (videoRef) {
      // Browsers may reject autoplay per their autoplay policy; that's expected, not an error to surface.
      videoRef.play().catch(() => {})
    }
  })
</script>

<ui-media
  class={className}
  data-image={(eager ? imageSrc !== '' && !imageBroken : imageLoaded) && !(showVideo && videoLoaded) ? '1' : '0'}
  data-hover={isHovered && !videoLoaded && !forceVideo ? '1' : '0'}
  data-video={showVideo && videoLoaded ? '1' : '0'}
>
  {#if imageSrc !== '' && !imageBroken}
    <img
      bind:this={imgRef}
      src={renderSrc}
      srcset={optimizedActive ? optimized?.srcset || undefined : undefined}
      sizes={optimizedActive && optimized?.srcset ? (eager ? '(max-width: 42rem) 94vw, 42vw' : 'auto') : undefined}
      {alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchpriority={eager ? 'high' : undefined}
      decoding="async"
      onload={() => (imageLoaded = true)}
      onerror={() => {
        if (optimizedActive) optimizedFailed = imageUrl
        else {
          failedSrc = imageSrc
          onUnavailable?.()
        }
      }}
    />
  {:else if fallback && !obscured}
    {@render fallback()}
  {:else}
    <ui-media-empty data-kind={sigil}></ui-media-empty>
  {/if}

  {#if showVideo}
    <video
      bind:this={videoRef}
      src={knownMediaSrc(video?.url?.toString() ?? '')}
      onloadeddata={() => (videoLoaded = true)}
      muted
      loop
      playsinline
      preload="auto"
    ></video>
  {/if}
</ui-media>
