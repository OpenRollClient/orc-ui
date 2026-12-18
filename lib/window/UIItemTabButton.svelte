<script
  lang="ts"
  generics="T extends IUiTab"
>
  import type { IUiTab, IUiTabButtonProps } from './types'

  import '../base/item.css'
  import '../base/item-group.css'
  import { Flags } from '@openrollclient/flags'

  import UILockBadge from '../badge/UILockBadge.svelte'
  import Icon from '../icon/Icon.svelte'
  import { EUiIconAppearance, EUiIconName } from '../icon/types.js'
  import UITooltip from '../tooltip/UITooltip.svelte'
  import { EUiVisualRoot } from '../visual-root/types.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'

  import './tab-item.css'
  import { EUiTabFlags } from './types'

  let { tab, selected, onSelect }: IUiTabButtonProps<T> = $props()

  const disabled = $derived(Flags.has(tab.flags, EUiTabFlags.Disabled) ? 1 : 0)

  const lockedLabel = $derived(disabled === 1 ? tab.lockedLabel : undefined)
  const lockedHint = $derived(disabled === 1 ? tab.lockedHint : undefined)

  function activate(): void {
    if (disabled === 1) return
    if (tab.href !== '') return
    onSelect?.(tab.id)
  }
</script>

<div
  class="ui-item tab-item"
  data-selected={selected}
  data-disabled={disabled}
  data-locked={lockedLabel || lockedHint ? 1 : undefined}
>
  <UIVisualRoot kind={EUiVisualRoot.Face} />
  <UIVisualRoot kind={EUiVisualRoot.Content}>
    {#if tab.href !== '' && disabled === 0}
      <!-- eslint-disable svelte/no-navigation-without-resolve — IUiTab.href is a caller-supplied path string, not a typed route id -->
      <a
        href={tab.href}
        data-sveltekit-preload-data="hover"
        aria-current={selected === 1 ? 'page' : undefined}
      >
        {@render tabIcon()}{tab.label}
      </a>
      <!-- eslint-enable svelte/no-navigation-without-resolve -->
    {:else if lockedHint}
      <UITooltip
        text={lockedHint}
        wrap={1}
      >
        {#snippet children(description)}
          {@render tabButton(description.describedBy)}
        {/snippet}
      </UITooltip>
    {:else}
      {@render tabButton()}
    {/if}
  </UIVisualRoot>
  <UIVisualRoot kind={EUiVisualRoot.Mask} />
</div>

{#snippet tabIcon()}
  {#if tab.icon !== undefined}<Icon
      name={tab.icon}
      appearance={tab.iconAppearance ?? EUiIconAppearance.Plain}
      size={15}
    />{/if}
{/snippet}

{#snippet tabButton(describedBy?: string)}
  <button
    type="button"
    disabled={disabled === 1 && !lockedHint}
    aria-disabled={lockedHint ? true : undefined}
    aria-describedby={describedBy}
    aria-pressed={selected === 1}
    onclick={activate}
  >
    {@render tabIcon()}
    {#if lockedHint}
      <span>{tab.label}</span>
      <Icon
        name={EUiIconName.Locked}
        appearance={EUiIconAppearance.Plain}
        size={11}
      />
    {:else if lockedLabel}
      <span>{tab.label}</span>
      <UILockBadge label={lockedLabel} />
    {:else}
      {tab.label}
    {/if}
  </button>
{/snippet}
