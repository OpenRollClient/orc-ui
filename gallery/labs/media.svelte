<script lang="ts">
  import type { UiMediaKind } from '@openrollclient/ui'

  import { BlurUpImage } from '@openrollclient/ui'
  import { EUiMediaKind } from '@openrollclient/ui'
  import { MediaBackground } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  // Inline so the lab proves the load → fade path with no third-party host
  // (placehold.co is banned in product and pointless offline).
  const STILL_ART = `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 200'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#2b1e46'/><stop offset='1' stop-color='#0d0d14'/></linearGradient></defs><rect width='320' height='200' fill='url(#g)'/><circle cx='160' cy='100' r='54' fill='none' stroke='#8b5cf6' stroke-width='6'/><path d='M160 46 214 100 160 154 106 100Z' fill='none' stroke='#c9a227' stroke-width='4'/></svg>`,
  )}`

  // Deliberately real-looking: the obscured frame must ignore it entirely.
  const SECRET_ART = { url: new URL('https://static.openrollclient.com/art/secret-never-requested.webp') }

  const KINDS: { kind: UiMediaKind; label: string }[] = [
    { kind: EUiMediaKind.Generic, label: 'Generic' },
    { kind: EUiMediaKind.Creature, label: 'Creature' },
    { kind: EUiMediaKind.Spell, label: 'Spell' },
    { kind: EUiMediaKind.Item, label: 'Item' },
    { kind: EUiMediaKind.Class, label: 'Class' },
    { kind: EUiMediaKind.Race, label: 'Race' },
    { kind: EUiMediaKind.Background, label: 'Background' },
    { kind: EUiMediaKind.Trait, label: 'Trait' },
  ]
</script>

<ShowcaseSection
  id="media"
  title="Media"
  description="The single door for entity art. Missing art is a themed sigil, never a grey box or a Missing poster. Obscured art is the secret sigil and the real URL is never read. Cache-first still image; video mounts only while hovered."
>
  <ui-media-lab>
    <ui-media-frame>
      <MediaBackground
        image={{ url: new URL(STILL_ART) }}
        alt="Still"
        isHovered={false}
      />
      <ui-media-caption>Still</ui-media-caption>
    </ui-media-frame>
    <ui-media-frame>
      <MediaBackground
        alt="No media"
        isHovered={false}
      />
      <ui-media-caption>Empty — generic sigil</ui-media-caption>
    </ui-media-frame>
    <ui-media-frame>
      <MediaBackground
        image={SECRET_ART}
        kind={EUiMediaKind.Creature}
        obscured
        alt=""
        isHovered={false}
      />
      <ui-media-caption>Obscured — real URL ignored, kind not leaked</ui-media-caption>
    </ui-media-frame>
  </ui-media-lab>

  <ui-media-lab>
    {#each KINDS as entry (entry.kind)}
      <ui-media-frame>
        <MediaBackground
          kind={entry.kind}
          alt=""
          isHovered={false}
        />
        <ui-media-caption>{entry.label}</ui-media-caption>
      </ui-media-frame>
    {/each}
  </ui-media-lab>

  <ui-media-lab>
    <ui-media-frame>
      <BlurUpImage
        class="h-full w-full"
        src={STILL_ART}
        alt="Blur-up still"
      />
      <ui-media-caption>BlurUpImage — loaded</ui-media-caption>
    </ui-media-frame>
    <ui-media-frame>
      <BlurUpImage
        class="h-full w-full"
        src=""
        kind={EUiMediaKind.Spell}
        alt=""
      />
      <ui-media-caption>BlurUpImage — no source</ui-media-caption>
    </ui-media-frame>
    <ui-media-frame>
      <BlurUpImage
        class="h-full w-full"
        src={SECRET_ART.url.toString()}
        kind={EUiMediaKind.Spell}
        obscured
        alt=""
      />
      <ui-media-caption>BlurUpImage — obscured</ui-media-caption>
    </ui-media-frame>
  </ui-media-lab>
</ShowcaseSection>

<style>
  /* The lab shell lives here, with the only route that renders these tags.
   `field.css` still carries a copy, but nothing imports it here and no other
   route uses `ui-media-*` — that copy is dead and its owner should drop it. */
  ui-media-lab {
    display: flex;
    flex-wrap: wrap;
    gap: 1em;
  }

  ui-media-frame {
    display: block;
    position: relative;
    flex: none;
    overflow: hidden;
    width: 16em;
    height: 10em;
    border-radius: 0.4em;
  }

  ui-media-caption {
    display: block;
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 1;
    background: linear-gradient(to top, color-mix(in srgb, var(--color-void) 90%, transparent), transparent);
    color: var(--color-ink);
    padding: 0.8em;
    font-size: 0.75em;
    font-weight: 600;
  }
</style>
