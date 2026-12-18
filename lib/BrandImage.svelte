<script lang="ts">

  let { className = 'w-8 h-8', size,source }: { className?: string; size?: number;source:string } = $props()

  let imgOk = $state(true)
  const style = $derived(size ? `width:${size}px;height:${size}px;` : undefined)
</script>

<div
  class="relative flex shrink-0 items-center justify-center {className}"
  {style}
>
  {#if imgOk}
    <img
      src={source}
      alt="OpenRollClient"
      class="h-full w-full object-contain"
      onerror={() => (imgOk = false)}
    />
  {/if}
</div>
