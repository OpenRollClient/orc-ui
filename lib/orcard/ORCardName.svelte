<script lang="ts">
  import { UNID } from './reveal'

  // Shared SIDE-TITLE for every ORCard: the name runs up the left edge with a
  // short FIXED-length accent bar at its base — the red bar borrowed from the C5
  // Threat Dossier (fixed, not a full-length underline). When `masked` the name
  // arrives already runicized: it renders in the runes font with the
  // unidentified gold, and the accent bar goes gold too. It positions nothing
  // itself; the caller places it with `class`.

  interface Props {
    name: string
    masked?: boolean
    horizontal?: boolean
    /** Accent-bar colour (Tailwind bg-* class). Defaults to the C5 red. */
    accent?: string
    class?: string
  }

  let { name, masked = false, horizontal = false, accent = '', class: className = '' }: Props = $props()

  const accentClass = $derived(accent !== '' ? accent : masked ? UNID.accent : 'bg-red-600')
</script>

<div class="pointer-events-none flex {horizontal ? 'flex-col items-start' : 'items-end'} gap-[0.35em] {className}">
  <h3
    class="{horizontal ? '' : 'rotate-180 [writing-mode:vertical-rl]'} text-[2.3em] leading-none tracking-[0.06em] uppercase drop-shadow-[0_0.2em_0.2em_rgba(0,0,0,0.9)] {masked
      ? `font-runic ${UNID.text}`
      : 'font-modesto text-white'}"
  >
    {name}
  </h3>
  <span class="{horizontal ? 'h-[0.24em] w-[2.8em]' : 'mb-[0.15em] h-[2.8em] w-[0.24em]'} flex-none rounded-full {accentClass} shadow-[0_0_0.3em_rgba(0,0,0,0.6)]"></span>
</div>
