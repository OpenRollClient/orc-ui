<script lang="ts">
  import type { IGameIconSprite } from './atlas'

  import { getContext } from 'svelte'

  import { NavigationIconService, knownMediaSrc } from '../host.js'

  import './icon.css'
  import { isIconMiss } from './art'
  import { INITIAL_ICON_PIXELS, gameIconSprite, gameIconSpriteStyle, isGameIconSource, loadGameIconAtlas } from './atlas'
  import { UI_ICON_GLYPHS } from './glyphs'
  import { EUiIconAppearance } from './types'
  import { watchGameIcon } from './viewport'

  interface Props {
    name?: number
    /** Direct art URL — wins over name; unavailable artwork keeps an empty slot. */
    src?: string
    /** A feature-owned sprite, loaded only while this icon is mounted. */
    sprite?: IGameIconSprite
    label?: string
    class?: string
    appearance?: number
    /** Quarter turns for directional icons (chevrons): 0, 90, 180 or 270. */
    rotate?: number
    /** Px override; 0 keeps the density of the surrounding text. */
    size?: number
  }

  let { name = -1, src = '', sprite, label = '', class: className = '', appearance = EUiIconAppearance.Painted, rotate = 0, size = 0 }: Props = $props()

  let failedFor = $state('')
  let atlasReady = $state(0)
  let element: HTMLElement | undefined = $state()
  let pixels = $state(0)
  const initialPixels = getContext<number | undefined>(INITIAL_ICON_PIXELS) ?? 0
  const placeholder = NavigationIconService.getDefaultIconUrl()
  const wanted = $derived(src !== '' ? src : NavigationIconService.getIconUrl(name))
  const unavailable = $derived((src === '' && wanted === placeholder) || (isGameIconSource(wanted) && gameIconSprite(wanted) === undefined) || failedFor === wanted)
  const glyph = $derived(src === '' ? UI_ICON_GLYPHS[name] : undefined)
  const nodes = $derived(sprite === undefined && appearance === EUiIconAppearance.Plain ? glyph : undefined)
  const atlas = $derived(
    sprite !== undefined ? (failedFor === sprite.atlas.url ? undefined : sprite) : nodes === undefined && !unavailable ? gameIconSprite(wanted, pixels || initialPixels || 256) : undefined,
  )
  const imageSrc = $derived(sprite === undefined && nodes === undefined && !unavailable && atlas === undefined && !isGameIconSource(wanted) ? knownMediaSrc(wanted) : '')

  $effect(() => {
    pixels = 0
    if (element === undefined || sprite !== undefined || nodes !== undefined || !isGameIconSource(wanted)) return
    return watchGameIcon(element, value => {
      pixels = value
    })
  })

  $effect(() => {
    const requested = sprite?.atlas.url ?? wanted
    const selected = atlas
    let active = true
    atlasReady = 0
    if (selected !== undefined && (sprite !== undefined || pixels > 0)) {
      loadGameIconAtlas(selected.atlas).then(ready => {
        if (!active) return
        atlasReady = ready
        if (ready === 0) failedFor = requested
      })
    }
    return (): void => {
      active = false
    }
  })

  function onError(): void {
    failedFor = wanted
  }

  function onLoad(event: Event): void {
    const image = event.currentTarget
    if (src === '' && image instanceof HTMLImageElement && isIconMiss(image.naturalWidth, image.naturalHeight)) failedFor = wanted
  }
</script>

<ui-icon
  bind:this={element}
  class={className}
  data-name={name}
  data-rotate={rotate}
  data-source={nodes !== undefined ? 'glyph' : atlas !== undefined || imageSrc !== '' ? 'art' : 'empty'}
  data-atlas={atlas?.atlas.url}
  data-atlas-ready={atlasReady}
  style={size > 0 ? `--ui-icon-size: ${size}px;` : undefined}
  role={label === '' ? undefined : 'img'}
  aria-label={label === '' ? undefined : label}
  aria-hidden={label === '' ? true : undefined}
>
  {#if nodes !== undefined}
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      {#each nodes as node, index (index)}
        <svelte:element
          this={node.tag}
          {...node.attributes}
        />
      {/each}
    </svg>
  {:else if atlas !== undefined}
    <ui-icon-sprite
      style={initialPixels > 0 || atlasReady === 1 ? gameIconSpriteStyle(atlas) : undefined}
      aria-hidden="true"
    ></ui-icon-sprite>
  {:else if imageSrc !== ''}
    <img
      src={imageSrc}
      alt=""
      decoding="async"
      loading="lazy"
      onerror={onError}
      onload={onLoad}
    />
  {/if}
</ui-icon>
