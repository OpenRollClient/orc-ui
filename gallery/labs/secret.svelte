<script lang="ts">
  import { EUiSecretScript } from '@openrollclient/ui'
  import { UISecret } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'
  import { scrambleSeed } from '@openrollclient/ui'

  const SAMPLE = 'Ring of the Silent Star'
  const DECOY = 'Zzzz zz zzz Zzzzzz Zzzz'
  const ENTITIES = ['ring-of-the-silent-star', 'cloak-of-elvenkind', 'staff-of-the-magi']
</script>

<ShowcaseSection
  id="secret"
  title="Secret text"
  description="The obscure treatment. Nothing is removed and nothing shrinks: the glyphs change, the character count and the word breaks do not. Revealed is a 0/1 the flags already decided — the component never toggles itself, and it takes no class, so a rarity or a school can never paint a secret."
  code={'<UISecret text={item.name} script={EUiSecretScript.Draconic} revealed={showName} seed={scrambleSeed(item.slug)} />'}
>
  <ui-lab-group-label>Revealed · obscured — the same string, the same box</ui-lab-group-label>
  <p class="mb-3 max-w-prose text-xs opacity-70">
    The obscured line takes the unidentified gold and the arcane face, and it carries a width floor of one character cell per character — a narrow-glyph script cannot render a shorter box than the
    string it hides.
  </p>
  <div class="flex max-w-2xl flex-col items-start gap-3">
    <UISecret
      text={SAMPLE}
      revealed={1}
      label="Revealed"
    />
    <UISecret
      text={SAMPLE}
      script={EUiSecretScript.Draconic}
      revealed={0}
      label="Obscured"
    />
  </div>

  <ui-lab-group-label>Obscured, one string, every script</ui-lab-group-label>
  <p class="mb-3 max-w-prose text-xs opacity-70">
    Script is flavor — the creature type or the school of the thing being hidden, never its rarity. All four hide the same 23 characters in 5 words. A shorter or a missing line would be the leak:
    absence is metagame.
  </p>
  <div class="flex max-w-2xl flex-col items-start gap-3">
    <UISecret
      text={SAMPLE}
      script={EUiSecretScript.Runic}
      revealed={0}
      label="Runic"
    />
    <UISecret
      text={SAMPLE}
      script={EUiSecretScript.Elven}
      revealed={0}
      label="Elven"
    />
    <UISecret
      text={SAMPLE}
      script={EUiSecretScript.Draconic}
      revealed={0}
      label="Draconic"
    />
    <UISecret
      text={SAMPLE}
      script={EUiSecretScript.Demonic}
      revealed={0}
      label="Demonic"
    />
  </div>

  <ui-lab-group-label>Shape only — the glyphs are not a cipher</ui-lab-group-label>
  <p class="mb-3 max-w-prose text-xs opacity-70">
    Two different strings of the same shape. Every glyph comes from position and seed, never from the character it replaces, so these two render <em>identically</em> — there is nothing in the runes to decode
    back into the name.
  </p>
  <div class="flex max-w-2xl flex-col items-start gap-3">
    <UISecret
      text={SAMPLE}
      script={EUiSecretScript.Runic}
      revealed={0}
      label="Ring of the Silent Star"
    />
    <UISecret
      text={DECOY}
      script={EUiSecretScript.Runic}
      revealed={0}
      label="Zzzz zz zzz Zzzzzz Zzzz"
    />
  </div>

  <ui-lab-group-label>Seeded per entity</ui-lab-group-label>
  <p class="mb-3 max-w-prose text-xs opacity-70">
    Without a seed every secret of the same length looks the same. A slug seed separates them and stays stable across renders, so a secret never flickers — the same entity always wears the same runes.
  </p>
  <div class="flex max-w-2xl flex-col items-start gap-3">
    {#each ENTITIES as slug (slug)}
      <UISecret
        text={SAMPLE}
        script={EUiSecretScript.Runic}
        revealed={0}
        seed={scrambleSeed(slug)}
        label={slug}
      />
    {/each}
  </div>
</ShowcaseSection>
