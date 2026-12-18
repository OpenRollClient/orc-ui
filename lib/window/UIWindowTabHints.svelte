<script lang="ts">
  import type { Snippet } from 'svelte'

  import { inputLegend } from '../input-prompt/atlas.js'
  import { controllerButtonIcon } from '../input-prompt/controller.js'
  import { EUiInputDevice } from '../input-prompt/types.js'
  import UIInputIcon from '../input-prompt/UIInputIcon.svelte'


  import {tabHost,type ITabBindings} from './tab-host'
  type IInputTabBinding=ITabBindings['next']
  type ILocalizedEntry=Record<string,string>&{en:string}
  const host=tabHost()
  interface Props {
    bindings?:ITabBindings
    onstep?:(direction:number)=>void
    secondary?: boolean
    enabled?: boolean
    vertical?: boolean
    children: Snippet
  }

  let { secondary = false, enabled = true, vertical = false, children, bindings: supplied, onstep }: Props = $props()
  const bindings=$derived(enabled ? supplied??host?.bindings(secondary?1:0) : undefined)
  const previous: ILocalizedEntry = { en: 'Previous tab', es: 'Pestaña anterior', de: 'Vorheriger Tab', fr: 'Onglet précédent', zh: '上一个标签页', jp: '前のタブ' }
  const next: ILocalizedEntry = { en: 'Next tab', es: 'Pestaña siguiente', de: 'Nächster Tab', fr: 'Onglet suivant', zh: '下一个标签页', jp: '次のタブ' }

  const controller = $derived(host?.controller())

  interface ITabChord {
    device: EUiInputDevice
    icons: string[]
  }

  function glyphs(binding: IInputTabBinding): ITabChord {
    if (controller !== undefined && binding.button >= 0) return { device: controller, icons: [controllerButtonIcon(controller, binding.button)] }
    return { device: EUiInputDevice.Keyboard, icons: binding.keys.map(key => key.replace(/^arrow(?=[a-z])/, 'arrow-')) }
  }
</script>

{#if enabled && bindings !== undefined}{@render hint(previous, bindings.previous, -1)}{/if}
{@render children()}
{#if enabled && bindings !== undefined}{@render hint(next, bindings.next, 1)}{/if}

{#snippet hint(action: ILocalizedEntry, binding: IInputTabBinding, direction: number)}
  {@const chord = glyphs(binding)}
  {@const name = host?.translate(action)??action.en}
  {@const label = chord.icons.length === 0 ? name : name + ' · ' + chord.icons.map(inputLegend).join(' + ')}
  <button
    type="button"
    class="tab-chord"
    aria-label={label}
    title={label}
    onclick={() => onstep?onstep(direction):host?.stepWindowTab(direction, secondary ? 1 : 0)}
  >
    <span aria-hidden="true">
      {#each chord.icons as icon, index (index + ':' + icon)}
        <UIInputIcon
          device={chord.device}
          input={icon}
          size={24}
        />
      {:else}
        {vertical ? (direction < 0 ? '⌃' : '⌄') : direction < 0 ? '‹' : '›'}
      {/each}
    </span>
  </button>
{/snippet}

<style>
  .tab-chord {
    display: inline-flex;
    flex: none;
    place-content: center;
    place-items: center;
    min-inline-size: 2rem;
    min-block-size: 2rem;
    padding: 0.15rem 0.3rem;
    border-radius: var(--ui-radius, 0.25rem);
    color: var(--color-ink);
    cursor: pointer;
  }
  .tab-chord > span {
    display: inline-flex;
    gap: 0.15rem;
    pointer-events: none;
  }
  .tab-chord:is(:hover, :focus-visible) {
    background: color-mix(in srgb, var(--color-action) 18%, transparent);
  }
</style>
