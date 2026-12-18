<script
  lang="ts"
  generics="T extends string"
>
  import type { Snippet } from 'svelte'

  import { tick } from 'svelte'

  import { EUiButtonFlags, EUiButtonIntent } from '../button/types.js'
  import UIButton from '../button/UIButton.svelte'
  import { EUiIconAppearance, EUiIconHolder, EUiIconHolderVariant, EUiIconStateFlags } from '../icon/types.js'
  import UIIconHolder from '../icon/UIIconHolder.svelte'
  import { dropdownLayer } from '../input/dropdown-layer.js'
  import UIKbd from '../kbd/UIKbd.svelte'
  import { blockInputFlags, pushDismissLayer } from '../parts/dismiss.js'
  import { EUiTooltipSide } from '../tooltip/types.js'
  import UITooltip from '../tooltip/UITooltip.svelte'
  import { surfacePresence } from '../visual-root/surface-motion.js'
  import { EUiVisualRoot } from '../visual-root/types.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'

  import { EMicroMotion, microTransition } from './micro-motion.js'
  import { EUiToolButtonVariant } from './types'
  import UIMicroGroup from './UIMicroGroup.svelte'
  import UIToolbarSeparator from './UIToolbarSeparator.svelte'
  import UIToolButton from './UIToolButton.svelte'
  import './micro-submenu.css'

  interface IMicroSubmenuOptionProps {
    id: T
    icon?: number
    holder?: number
    image?: string
    glyph?: string
    label: string
    lockedHint?: string
    controls?: string
    expanded?: boolean
    preview?: Snippet
    shortcut?: string
    tip?: string
  }
  let {
    id,
    title,
    triggerIcon,
    triggerAppearance = EUiIconAppearance.Painted,
    optionAppearance = EUiIconAppearance.Painted,
    triggerTip = '',
    triggerLockedHint = '',
    triggerArmed,
    clickOnly = false,
    current,
    options,
    open,
    onopen,
    onclose,
    onselect,
    children,
    accessory,
    persistentCount = 0,
    caption,
    captionThrough,
    embedded = false,
    vertical = false,
    pinned = false,
    keepOpen = false,
    blockBoard = true,
    hoverCloseMs,
    allowFocusOutside,
  }: {
    children?: Snippet
    accessory?: Snippet | undefined
    persistentCount?: number
    caption?: string
    captionThrough?: T
    id: string
    open: boolean
    embedded?: boolean
    vertical?: boolean
    pinned?: boolean
    keepOpen?: boolean
    blockBoard?: boolean
    hoverCloseMs?: number
    allowFocusOutside?: (target: EventTarget | null) => boolean
    onopen: () => void
    onclose: () => void
    triggerIcon?: number
    triggerAppearance?: number
    optionAppearance?: number
    triggerTip?: string
    triggerLockedHint?: string
    triggerArmed?: number
    clickOnly?: boolean
    title: string
    current?: T
    options: readonly IMicroSubmenuOptionProps[]
    onselect: (id: T) => void
  } = $props()
  const selected = $derived(options.find(option => option.id === current))
  const lastCaptionedOption = $derived(options.findIndex(option => option.id === captionThrough))
  const captionEnd = $derived(lastCaptionedOption < 0 ? options.length : lastCaptionedOption + 1)
  const captionOptions = $derived(options.slice(0, open ? captionEnd : persistentCount))
  const extraOptions = $derived(open ? options.slice(captionEnd) : [])
  let anchor = $state<HTMLElement>()
  let strip = $state<HTMLElement>()
  const shape = $derived(vertical ? EMicroMotion.Vertical : EMicroMotion.Horizontal)

  function placeStrip(node: HTMLElement): ReturnType<typeof dropdownLayer> {
    if (vertical || anchor === undefined) return
    return dropdownLayer(node, {
      up: 0,
      open: 1,
      beside: true,
      besideTrack: !!caption,
      withinStack: true,
      gapEm: 0,
      anchor: anchor.querySelector<HTMLElement>('ui-tool-button') ?? anchor,
      fitContent: true,
      instant: true,
    })
  }

  function close(restoreFocus = false): void {
    onclose()
    if (restoreFocus) anchor?.querySelector('button')?.focus({ preventScroll: true })
  }
  function optionButtons(): HTMLButtonElement[] {
    return Array.from(strip?.querySelectorAll<HTMLButtonElement>('button:not(.micro-submenu-accessory button)') ?? [])
  }
  async function activate(event: MouseEvent): Promise<void> {
    if (triggerLockedHint !== '') return
    if (open && (clickOnly || (event instanceof PointerEvent && event.pointerType === 'touch'))) return close(event.detail === 0)
    onopen()
    if (event.detail !== 0) return
    await tick()
    const buttons = optionButtons()
    const first = buttons.find(button => button.getAttribute('aria-pressed') === 'true') ?? buttons[0]
    first?.focus({ preventScroll: true })
  }
  function navigate(event: KeyboardEvent): void {
    if (!strip) return
    const buttons = optionButtons()
    const index = buttons.indexOf(event.target as HTMLButtonElement)
    if (index < 0) return
    const previous = vertical ? 'ArrowUp' : 'ArrowLeft'
    const following = vertical ? 'ArrowDown' : 'ArrowRight'
    const step = event.key === previous ? -1 : event.key === following ? 1 : 0
    let next = (index + step + buttons.length) % buttons.length
    if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = buttons.length - 1
    else if (!step) return
    event.preventDefault()
    event.stopPropagation()
    buttons[next]?.focus({ preventScroll: true })
  }
  $effect(() => {
    const host = anchor
    const trigger = host?.querySelector('ui-tool-button')
    if (!host || !trigger || hoverCloseMs === undefined) return
    const delay = hoverCloseMs
    let timer: ReturnType<typeof setTimeout> | undefined
    function enter(): void {
      clearTimeout(timer)
    }
    function enterTrigger(event: Event): void {
      if (triggerLockedHint !== '') return
      if (event instanceof PointerEvent && event.pointerType !== 'touch' && !open) onopen()
    }
    function leave(event: PointerEvent): void {
      if (event.pointerType === 'touch' || !open) return
      clearTimeout(timer)
      timer = setTimeout(() => {
        if (open && !host?.querySelector(':focus-visible')) close()
      }, delay)
    }
    host.addEventListener('pointerenter', enter)
    host.addEventListener('pointerleave', leave)
    trigger.addEventListener('pointerenter', enterTrigger)
    return (): void => {
      clearTimeout(timer)
      host.removeEventListener('pointerenter', enter)
      host.removeEventListener('pointerleave', leave)
      trigger.removeEventListener('pointerenter', enterTrigger)
    }
  })

  $effect(() => {
    if (!open || pinned || triggerLockedHint !== '') return
    const dismiss = pushDismissLayer(() => close(true), blockBoard ? blockInputFlags() : undefined)
    function outside(event: Event): void {
      if (anchor && !event.composedPath().includes(anchor) && !allowFocusOutside?.(event.target)) close()
    }
    document.addEventListener('pointerdown', outside, true)
    document.addEventListener('focusin', outside)
    return (): void => {
      document.removeEventListener('pointerdown', outside, true)
      document.removeEventListener('focusin', outside)
      dismiss()
    }
  })
</script>

{#if triggerIcon !== undefined || selected !== undefined}
  <UIMicroGroup
    submenu={id}
    {embedded}
    label={title}
    bind:host={anchor}
    heading={embedded ? undefined : heading}
  >
    <UIToolButton
      showTooltip={vertical || triggerLockedHint !== '' || (triggerTip !== '' && !open)}
      tip={triggerTip}
      lockedHint={triggerLockedHint}
      side={vertical || triggerLockedHint !== '' || triggerTip !== '' ? EUiTooltipSide.Right : EUiTooltipSide.Top}
      iconAppearance={triggerAppearance}
      {...triggerArmed === undefined ? {} : { armed: triggerArmed }}
      {clickOnly}
      variant={EUiToolButtonVariant.Rail}
      name={triggerIcon ?? selected?.icon ?? -1}
      label={selected === undefined ? title : title + ' · ' + selected.label}
      controls={id}
      disclosure={1}
      expanded={triggerLockedHint === '' && open}
      onclick={activate}
    />
    {#if (open || persistentCount || accessory) && anchor && triggerLockedHint === ''}
      <div
        class="micro-submenu"
        class:vertical
        class:captioned={!!caption}
        {id}
        role="toolbar"
        tabindex="-1"
        aria-label={title}
        aria-orientation={vertical ? 'vertical' : 'horizontal'}
        data-orc-input="window"
        data-options-open={open ? '1' : undefined}
        data-has-row={open || persistentCount ? '1' : undefined}
        style:--micro-persistent-count={persistentCount}
        data-micro-motion
        bind:this={strip}
        onkeydown={navigate}
        use:placeStrip
        in:microTransition|global={{ shape, out: false }}
        out:microTransition|global={{ shape, out: true }}
      >
        {#if caption && (open || persistentCount)}
          <div class="micro-submenu-scroll">
            <div class="micro-submenu-groups">
              <UIVisualRoot kind={EUiVisualRoot.Face} />
              <div class="micro-submenu-caption-group">
                <div class="micro-submenu-row">{@render buttons(captionOptions)}</div>
                <div
                  class="micro-submenu-caption"
                  use:surfacePresence={{ isVisible: open, enterMs: 170, exitMs: 130, enterScale: 0.96, exitScale: 0.96 }}
                >
                  <UIVisualRoot kind={EUiVisualRoot.Content}>{caption}</UIVisualRoot>
                </div>
              </div>
              {#if extraOptions.length}
                <div class="micro-submenu-extras">
                  <UIToolbarSeparator />
                  <div class="micro-submenu-row">{@render buttons(extraOptions)}</div>
                </div>
              {/if}
            </div>
          </div>
        {:else if open}
          <UIVisualRoot kind={EUiVisualRoot.Face} />
          {@render buttons(options)}
        {/if}
        {#if accessory}
          <div class="micro-submenu-accessory">{@render accessory()}</div>
        {/if}
      </div>
    {/if}
    {@render children?.()}
  </UIMicroGroup>
{/if}

{#snippet heading()}<strong class="micro-group-title">{title}</strong>{/snippet}

{#snippet buttons(choices: readonly IMicroSubmenuOptionProps[])}
  {#each choices as option (option.id)}
    {#snippet shortcutTip()}
      <span class="micro-shortcut-tip">{option.label} <UIKbd keys={option.shortcut ?? ''} /></span>
    {/snippet}
    <UITooltip
      text={option.lockedHint ? option.label + ' · ' + option.lockedHint : (option.tip ?? option.label)}
      tip={option.shortcut ? shortcutTip : undefined}
      wrap={option.lockedHint ? 1 : 0}
      side={vertical ? EUiTooltipSide.Right : EUiTooltipSide.Top}
    >
      <UIButton
        label={option.label}
        {...current === undefined ? {} : { pressed: Number(current === option.id) }}
        {...option.controls === undefined ? {} : { controls: option.controls, expanded: option.expanded ?? false }}
        flags={EUiButtonFlags.Icon}
        intent={EUiButtonIntent.Ghost}
        disabled={!!option.lockedHint}
        focusableWhenDisabled
        onclick={event => {
          if (!keepOpen) close(event.detail === 0)
          onselect(option.id)
        }}
      >
        {@render socket(option, current === option.id || option.expanded === true)}
        {#if option.shortcut}<span
            class="micro-option-shortcut"
            aria-hidden="true"><UIKbd keys={option.shortcut} /></span
          >{/if}
      </UIButton>
    </UITooltip>
  {/each}
{/snippet}

{#snippet socket(option: IMicroSubmenuOptionProps, active: boolean)}
  <UIIconHolder
    name={option.icon ?? -1}
    {...option.preview ? { children: option.preview } : {}}
    iconAppearance={optionAppearance}
    glyph={option.glyph ?? ''}
    image={option.image ?? ''}
    holder={option.holder ?? EUiIconHolder.D20}
    variant={active ? EUiIconHolderVariant.Arcane : EUiIconHolderVariant.Iron}
    state={active ? EUiIconStateFlags.Active : EUiIconStateFlags.None}
  />
{/snippet}
