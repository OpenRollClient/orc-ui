<script lang="ts">
  import {orcPortrait} from '@openrollclient/ui/orc'

  import ItemIcon from './ItemIcon.svelte'
  import { UI_ICON_GLYPHS } from '@openrollclient/ui'
  import { Icon } from '@openrollclient/ui'
  import { EUiDiceMotionFlags, EUiIconHolder, EUiIconHolderVariant, EUiIconName, EUiIconStateFlags } from '@openrollclient/ui'
  import { UIIconHolder } from '@openrollclient/ui'
  import { EUiTone } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  interface IEntry {
    name: number
    label: string
  }

  // DERIVED from the enum, never hand-listed: a name added to EUiIconName
  // appears here by construction, so the lab's "every name renders" claim
  // cannot silently rot.
  const ICONS: IEntry[] = Object.entries(EUiIconName).map(([label, name]) => ({ name, label }))
  const ART_ICONS: IEntry[] = ICONS.filter(entry => UI_ICON_GLYPHS[entry.name] === undefined)
  const GLYPH_ICONS: IEntry[] = ICONS.filter(entry => UI_ICON_GLYPHS[entry.name] !== undefined)

  const ITEM_TYPES = ['Weapon', 'Armor', 'Consumable', 'Scroll', 'Wand', 'Accessory', 'Wondrous', 'Ammunition', 'Currency', 'Container', 'Resource', 'Tool']

  const HOLDERS = [
    { holder: EUiIconHolder.None, label: 'none' },
    { holder: EUiIconHolder.Orc, label: 'orc' },
    { holder: EUiIconHolder.Square, label: 'square' },
    { holder: EUiIconHolder.Circle, label: 'circle' },
    { holder: EUiIconHolder.Hex, label: 'hex' },
    { holder: EUiIconHolder.D4, label: 'd4' },
    { holder: EUiIconHolder.D6, label: 'd6' },
    { holder: EUiIconHolder.D8, label: 'd8' },
    { holder: EUiIconHolder.D10, label: 'd10' },
    { holder: EUiIconHolder.D12, label: 'd12' },
    { holder: EUiIconHolder.D20, label: 'd20' },
  ] as const

  const VARIANTS = [
    { variant: EUiIconHolderVariant.Plain, label: 'plain' },
    { variant: EUiIconHolderVariant.Gilded, label: 'gilded' },
    { variant: EUiIconHolderVariant.Arcane, label: 'arcane' },
    { variant: EUiIconHolderVariant.Iron, label: 'iron' },
    { variant: EUiIconHolderVariant.Worn, label: 'worn' },
  ] as const

  const face = {url:orcPortrait('creatures/ghoul',true)}

  const DICE_PORTRAITS = [
    {url:orcPortrait('creatures/kobold-warrior',true)},
    {url:orcPortrait('creatures/dragon-red',true)},
    {url:orcPortrait('creatures/specter',true)},
    {url:orcPortrait('creatures/slaad-green',true)},
    {url:orcPortrait('creatures/incubus',true)},
    {url:orcPortrait('creatures/ghoul',true)},
  ]

  const DICE = HOLDERS.slice(5).map((die, index) => ({ ...die, media: DICE_PORTRAITS[index % DICE_PORTRAITS.length] }))

  const wizard = {url:orcPortrait('creatures/wizard-young',true)}
  const hound = {url:orcPortrait('creatures/hound-tindalos',true)}
  const rat = {url:orcPortrait('creatures/rat',true)}
  const devourer = {url:orcPortrait('creatures/intellect-devourer',true)}

  let rollSeq = $state(1)
</script>

{#snippet cell(label: string)}
  <span class="mt-1 block text-center text-[9px] tracking-widest uppercase opacity-60">{label}</span>
{/snippet}

<ShowcaseSection
  id="sources"
  title="Sources"
  description="One holder, five ways to fill it: domain-name art, a static image, ascii, emoji/unicode, and an entity portrait — which the shape masks."
  code={'<UIIconHolder holder={EUiIconHolder.Circle} glyph="⚔" label="Attack" />'}
>
  <div class="flex flex-wrap items-end gap-4">
    <div>
      <UIIconHolder
        holder={EUiIconHolder.Circle}
        name={EUiIconName.Search}
        label="Search art"
      />{@render cell('name art')}
    </div>
    <div>
      <UIIconHolder
        holder={EUiIconHolder.Circle}
        image="./orc.png"
        label="Static image"
      />{@render cell('static')}
    </div>
    <div>
      <UIIconHolder
        holder={EUiIconHolder.Circle}
        glyph="#"
        label="Ascii"
      />{@render cell('ascii')}
    </div>
    <div>
      <UIIconHolder
        holder={EUiIconHolder.Circle}
        glyph="🔥"
        label="Emoji"
      />{@render cell('emoji')}
    </div>
    <div>
      <UIIconHolder
        holder={EUiIconHolder.Circle}
        glyph="ᛟ"
        label="Rune"
      />{@render cell('unicode')}
    </div>
    <div>
      <UIIconHolder
        holder={EUiIconHolder.Circle}
        media={face}
        label="Portrait"
      />{@render cell('portrait')}
    </div>
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="holders"
  title="Holders"
  description="Every frame with the same glyph — none, the in-game ORC medallion (contract-final, placeholder skin), square, circle, hex, and the dice family."
>
  <div class="flex flex-wrap items-end gap-4">
    {#each HOLDERS as h (h.holder)}
      <div>
        <UIIconHolder
          holder={h.holder}
          glyph="⚔"
          label={h.label}
          size={48}
        />{@render cell(h.label)}
      </div>
    {/each}
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="variants"
  title="Holder variants"
  description="Five treatments — plain, gilded, arcane, iron, worn — that restyle the rim and face while riding any shape. The last row proves they compose with a masked portrait."
  code={'<UIIconHolder holder={EUiIconHolder.Hex} variant={EUiIconHolderVariant.Gilded} glyph="⚔" />'}
>
  {#each VARIANTS as v (v.variant)}
    <div class="mb-3 flex flex-wrap items-end gap-3">
      {#each HOLDERS.slice(1) as h (h.holder)}
        <div>
          <UIIconHolder
            holder={h.holder}
            variant={v.variant}
            glyph="⚔"
            label={h.label}
            size={48}
          />{@render cell(`${h.label} ${v.label}`)}
        </div>
      {/each}
    </div>
  {/each}
  <div class="flex flex-wrap items-end gap-3">
    {#each VARIANTS as v (v.variant)}
      <div>
        <UIIconHolder
          holder={EUiIconHolder.Hex}
          variant={v.variant}
          media={face}
          label={v.label}
          size={56}
        />{@render cell(`masked ${v.label}`)}
      </div>
    {/each}
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="masked"
  title="Masked portraits"
  description="A media source fills the face and takes the shape as its mask."
>
  <div class="flex flex-wrap items-end gap-4">
    {#each HOLDERS.slice(1) as h (h.holder)}
      <div>
        <UIIconHolder
          holder={h.holder}
          media={face}
          label={h.label}
          size={56}
        />{@render cell(h.label)}
      </div>
    {/each}
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="dice3d"
  title="Masked dice — 3D"
  description="The dice variant builds the die from facet roots: every visible face is an exact affine seat of the same card portrait — corners pinned to the face's edges — with its own depth gradient, lit from the top-left. A different portrait per die. Hover one — it leans and lifts."
  code={'<UIIconHolder holder={EUiIconHolder.D20} media={face} dice3d={1} diceMotion={EUiDiceMotionFlags.Tumble} />'}
>
  <div class="flex flex-wrap items-end gap-5">
    {#each DICE as die (die.holder)}
      <div>
        <UIIconHolder
          holder={die.holder}
          media={die.media}
          dice3d={1}
          label={die.label}
          size={72}
        />{@render cell(die.label)}
      </div>
    {/each}
  </div>
  <div class="mt-4 flex flex-wrap items-end gap-5">
    {#each DICE as die (die.holder)}
      <div>
        <UIIconHolder
          holder={die.holder}
          media={face}
          dice3d={1}
          label={die.label}
          size={96}
        />{@render cell(`${die.label} 96`)}
      </div>
    {/each}
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="dice3d-motion"
  title="Dice motion"
  description="Tumble rocks the facets, shimmer sweeps a light across them, roll-in tumbles the die onto the table — replay it; hover any for the lean."
>
  <div class="flex flex-wrap items-end gap-5">
    <div>
      <UIIconHolder
        holder={EUiIconHolder.D20}
        media={wizard}
        dice3d={1}
        size={72}
        diceMotion={EUiDiceMotionFlags.Tumble}
      />{@render cell('tumble')}
    </div>
    <div>
      <UIIconHolder
        holder={EUiIconHolder.D6}
        media={hound}
        dice3d={1}
        size={72}
        diceMotion={EUiDiceMotionFlags.Shimmer}
      />{@render cell('shimmer')}
    </div>
    <div>
      <UIIconHolder
        holder={EUiIconHolder.D12}
        media={devourer}
        dice3d={1}
        size={72}
        diceMotion={EUiDiceMotionFlags.Tumble | EUiDiceMotionFlags.Shimmer}
      />{@render cell('tumble+shimmer')}
    </div>
    <div>
      {#key rollSeq}
        <UIIconHolder
          holder={EUiIconHolder.D8}
          media={rat}
          dice3d={1}
          size={72}
          diceMotion={EUiDiceMotionFlags.RollIn}
        />
      {/key}
      {@render cell('roll-in')}
      <button
        type="button"
        class="mt-1 block w-full rounded border border-white/10 px-2 py-0.5 text-[10px] uppercase"
        onclick={() => (rollSeq += 1)}>replay</button
      >
    </div>
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="states"
  title="States"
  description="Default, highlighted, active (tone-lit), pressed (sunk while held), cooldown (used — the clock wipe recharges), disabled — on two shapes to prove the states ride any holder."
>
  <div class="flex flex-wrap items-end gap-6">
    {#each [EUiIconHolder.Circle, EUiIconHolder.Hex] as shape (shape)}
      <div class="flex items-end gap-3">
        <div>
          <UIIconHolder
            holder={shape}
            glyph="⚔"
            size={48}
          />{@render cell('default')}
        </div>
        <div>
          <UIIconHolder
            holder={shape}
            glyph="⚔"
            size={48}
            state={EUiIconStateFlags.Highlighted}
          />{@render cell('highlighted')}
        </div>
        <div>
          <UIIconHolder
            holder={shape}
            glyph="⚔"
            size={48}
            state={EUiIconStateFlags.Active}
            tone={EUiTone.Warn}
          />{@render cell('active')}
        </div>
        <div>
          <UIIconHolder
            holder={shape}
            glyph="⚔"
            size={48}
            state={EUiIconStateFlags.Pressed}
          />{@render cell('pressed')}
        </div>
        <div>
          <UIIconHolder
            holder={shape}
            glyph="⚔"
            size={48}
            state={EUiIconStateFlags.Cooldown}
          />{@render cell('cooldown')}
        </div>
        <div>
          <UIIconHolder
            holder={shape}
            glyph="⚔"
            size={48}
            state={EUiIconStateFlags.Disabled}
          />{@render cell('disabled')}
        </div>
      </div>
    {/each}
  </div>
  <div class="mt-4 flex flex-wrap items-end gap-3">
    <div>
      <UIIconHolder
        holder={EUiIconHolder.Square}
        media={face}
        size={48}
        state={EUiIconStateFlags.Pressed}
      />{@render cell('pressed media')}
    </div>
    <div>
      <UIIconHolder
        holder={EUiIconHolder.Square}
        media={face}
        size={48}
        state={EUiIconStateFlags.Cooldown}
      />{@render cell('cooldown media')}
    </div>
    <div>
      <UIIconHolder
        holder={EUiIconHolder.Circle}
        name={EUiIconName.Dice}
        size={48}
        state={EUiIconStateFlags.Cooldown}
      />{@render cell('cooldown art')}
    </div>
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="motion"
  title="Motion"
  description="Spin turns the content, pulse breathes the holder, glow breathes the tone halo — composable flags."
>
  <div class="flex flex-wrap items-end gap-4">
    <div>
      <UIIconHolder
        holder={EUiIconHolder.Circle}
        glyph="🎲"
        size={48}
        state={EUiIconStateFlags.Spin}
      />{@render cell('spin')}
    </div>
    <div>
      <UIIconHolder
        holder={EUiIconHolder.Hex}
        glyph="⚔"
        size={48}
        state={EUiIconStateFlags.Pulse}
      />{@render cell('pulse')}
    </div>
    <div>
      <UIIconHolder
        holder={EUiIconHolder.D20}
        glyph="⚡"
        size={48}
        state={EUiIconStateFlags.Glow}
        tone={EUiTone.Warn}
      />{@render cell('glow')}
    </div>
    <div>
      <UIIconHolder
        holder={EUiIconHolder.Orc}
        glyph="✦"
        size={48}
        state={EUiIconStateFlags.Pulse | EUiIconStateFlags.Glow}
        tone={EUiTone.Info}
      />{@render cell('pulse+glow')}
    </div>
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="air"
  title="Air check"
  description="The widest test content in every shape — the crosshair must clear every clipped corner at both sizes. Triangle and diamond carry the most inset; the d4 also seats its content low, on the shape's centroid."
>
  {#each [40, 64] as size (size)}
    <div class="mb-3 flex flex-wrap items-end gap-3">
      {#each HOLDERS as h (h.holder)}
        <div>
          <UIIconHolder
            holder={h.holder}
            glyph="✛"
            {size}
            label={h.label}
          />{@render cell(`${h.label} ${size}`)}
        </div>
      {/each}
    </div>
  {/each}
</ShowcaseSection>

<ShowcaseSection
  id="named"
  title="Domain names — ORC art"
  description="The names carried by real art in static/public/icons — an unresolved one cannot hide in a row this long. Chevron and Check are stroke-drawn in CSS (currentColor), no art file."
  code={'<Icon name={EUiIconName.Search} label="Search" />'}
>
  <div class="flex flex-wrap gap-4">
    {#each ART_ICONS as entry (entry.name)}
      <div class="flex w-24 flex-col items-center gap-2 border border-white/10 p-3">
        <Icon
          name={entry.name}
          label={entry.label}
        />
        <span class="text-[10px] tracking-widest uppercase opacity-70">{entry.label}</span>
      </div>
    {/each}
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="glyph-tier"
  title="Domain names — glyph tier"
  description="Names ORC has not painted yet. They are still domain identity at the call site; Icon draws them from its internal provider until art lands, so the caller never learns a provider name and never sees a placeholder. Both lists are derived from the enum, so a new name lands in one of them by construction."
  code={'<Icon name={EUiIconName.Dragon} label="Dragon" />'}
>
  <div class="flex flex-wrap gap-4">
    {#each GLYPH_ICONS as entry (entry.name)}
      <div class="flex w-24 flex-col items-center gap-2 border border-white/10 p-3">
        <Icon
          name={entry.name}
          label={entry.label}
        />
        <span class="text-[10px] tracking-widest uppercase opacity-70">{entry.label}</span>
      </div>
    {/each}
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="degradation"
  title="Degradation ladder"
  description="Art wins; a name with no art draws its glyph; a name nothing knows, and a src that fails to load, land on the themed placeholder. No rung is an empty box."
>
  <div class="flex flex-wrap gap-4">
    <div class="flex w-28 flex-col items-center gap-2 border border-white/10 p-3">
      <Icon
        name={EUiIconName.Search}
        label="Search"
        size={32}
      />
      {@render cell('art')}
    </div>
    <div class="flex w-28 flex-col items-center gap-2 border border-white/10 p-3">
      <Icon
        name={EUiIconName.Weapon}
        label="Weapon"
        size={32}
      />
      {@render cell('glyph')}
    </div>
    <div class="flex w-28 flex-col items-center gap-2 border border-white/10 p-3">
      <Icon
        name={9999}
        label="Unknown name"
        size={32}
      />
      {@render cell('unknown name')}
    </div>
    <div class="flex w-28 flex-col items-center gap-2 border border-white/10 p-3">
      <Icon
        src="/public/icons/does-not-exist.png"
        label="Broken art"
        size={32}
      />
      {@render cell('broken src')}
    </div>
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="density"
  title="Density"
  description="One name at four sizes. Default takes the density of the surrounding text (1.25em); a px size overrides it for a fixed slot."
  code={'<Icon name={EUiIconName.Quests} size={32} />'}
>
  <div class="flex flex-wrap items-end gap-4">
    {#each [12, 16, 24, 40] as px (px)}
      <div>
        <Icon
          name={EUiIconName.Quests}
          label="Quests"
          size={px}
        />{@render cell(`${px}px`)}
      </div>
    {/each}
    <div class="text-2xl">
      <Icon
        name={EUiIconName.Quests}
        label="Quests"
      />{@render cell('inherited')}
    </div>
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="facades"
  title="Domain facades"
  description="ItemIcon takes an item's own type line and hands Icon a domain name — the labels the compendium actually produces, not a d20 vocabulary. Currency, Container and Resource already reach ORC art through that hop; the rest ride the glyph tier until art lands, and the facade will not change when it does."
  code={'<ItemIcon type={getItemTypeLabel(item.type)} size={16} />'}
>
  <div class="flex flex-wrap gap-4">
    {#each ITEM_TYPES as itemType (itemType)}
      <div class="flex w-24 flex-col items-center gap-2 border border-white/10 p-3">
        <ItemIcon
          type={itemType}
          size={20}
        />
        <span class="text-[10px] tracking-widest uppercase opacity-70">{itemType}</span>
      </div>
    {/each}
  </div>
</ShowcaseSection>
