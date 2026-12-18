<script lang="ts">
  import type { Snippet } from 'svelte'

  import './holder.css'
  type EUiLayoutProfile=number
  interface IUIHolderOptions {
    locked:number
    moveLabel:string
    view:{dock:number|string;collapsed:number;box?:{x:number;y:number;width:number;height:number}}
    profileFor?:(width:number,height:number)=>number
    attach?:(handle:HTMLElement,holder:HTMLElement,id:string,profile:number)=>()=>void
    finishMove?:()=>void
    id: string
    children: Snippet<[EUiLayoutProfile, number]>
  }
  let { id, children,locked,moveLabel,view,profileFor,attach,finishMove }: IUIHolderOptions = $props()
  let width = $state(0)
  let height = $state(0)
  let holder = $state<HTMLElement | null>(null)
  let handle = $state<HTMLElement | null>(null)
  const profile=$derived(profileFor?.(width,height)??0)
  $effect(() => {
    void width
    void height
    finishMove?.()
    if (handle === null || holder === null || locked === 1) return
    return attach?.(handle, holder, id, profile)
  })
</script>

<svelte:window
  bind:innerWidth={width}
  bind:innerHeight={height}
/>
<ui-layout-holder
  bind:this={holder}
  data-holder={id}
  data-dock={view.dock}
  data-collapsed={view.collapsed}
  data-locked={locked}
  data-orc-input="chrome"
  style:--holder-x={view.box?.x ?? 0}
  style:--holder-y={view.box?.y ?? 0}
  style:--holder-width={view.box?.width ?? 1}
  style:--holder-height={view.box?.height ?? 1}
>
  {#if locked === 0 && view.collapsed === 0}
    <button
      type="button"
      class="holder-handle"
      bind:this={handle}
      aria-label={moveLabel}
      tabindex="-1">⠿</button
    >
  {/if}
  {@render children(profile, view.collapsed)}
</ui-layout-holder>
