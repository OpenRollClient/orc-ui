<script lang="ts">
  import { onMount } from 'svelte'

  let { videos, overlayOpacity = 0.5, texture = '' }: {videos:string[];overlayOpacity?:number;texture?:string} = $props()
  let activeIndex = $state(0)

  onMount(() => {
    const interval = setInterval(() => {
      activeIndex = (activeIndex + 1) % Math.max(videos.length,1)
    }, 8000)

    return (): void => {
      clearInterval(interval)
    }
  })
</script>

<div class="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black">
  {#each videos as videoUrl, index (videoUrl)}
    <div class="absolute inset-0 transition-opacity duration-[2000ms] ease-in-out {index === activeIndex ? 'z-10 opacity-100' : 'z-0 opacity-0'}">
      <video
        autoPlay
        muted
        loop
        playsInline
        class="h-full w-full scale-105 object-cover"
      >
        <source
          src={videoUrl}
          type="video/mp4"
        />
      </video>
    </div>
  {/each}
  <!-- Unified Overlay -->
  <div
    class="absolute inset-0 z-20 bg-black transition-opacity duration-1000"
    style="opacity: {overlayOpacity}"
  ></div>
  <div class="absolute inset-0 z-20 opacity-20 mix-blend-overlay" style:background-image={texture}></div>
</div>
