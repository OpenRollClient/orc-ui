<script lang="ts">


  let { path = '',source }: { path?: string;source:string } = $props()
</script>

<orc-card-domain>
  <img
    src={source}
    alt=""
    class="h-[1.5em] w-[1.5em] drop-shadow-[0_0.1em_0.2em_rgba(0,0,0,0.35)]"
    loading={path ? 'eager' : 'lazy'}
    decoding="async"
  />
  <span class="text-[0.75em] leading-none font-black tracking-[0.18em] text-zinc-800/90 uppercase">openrollclient.com{path ? '/' + path : ''}</span>
</orc-card-domain>
