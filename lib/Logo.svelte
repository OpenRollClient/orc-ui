<script lang="ts">
  import Logo from './BrandImage.svelte'

  let { class: className = 'w-8 h-8', size, source }: { class?: string; size?: number; source:string } = $props()
</script>

<!-- `size` is OMITTED when absent, never forwarded as undefined: the child reads
     `size ? style : undefined`, so "no size" is a state it implements. A default
     here would pin every logo to one pixel size. -->
<Logo
  {className} {source}
  {...size === undefined ? {} : { size }}
/>
