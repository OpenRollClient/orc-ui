# OpenRollClient UI

Svelte 5 components extracted from OpenRollClient. The package includes controls, composable windows, input prompts, card faces and layout primitives. See the [gallery](https://openrollclient.github.io/orc-ui/) and [migration evidence](COVERAGE.md).

## Install

Use a Svelte-aware bundler such as Vite with the Svelte plugin. The package ships Svelte and TypeScript source.

```sh
npm install --save-exact @openrollclient/ui@0.2.2
```

Set `data-theme="orc-dark"` on the document element. Set `data-ui-palette` to `orc-dark`, `crimson` or `lagoon`. The global theme includes Tailwind base styles. Import it once.

```svelte
<script>
  import { UIButton, UIKbd } from '@openrollclient/ui'
  import '@openrollclient/ui/theme.css'
  let saved = $state(false)
</script>

<UIButton onclick={() => saved = true} disabled={saved}>
  {saved ? 'Saved' : 'Save'}
</UIButton>
<UIKbd keys="Ctrl+S" />
```

## ORC assets and Labs

Use the optional adapter once at startup to share the game's hosted assets.

```js
import { configureOrcAssets } from '@openrollclient/ui/orc'
import '@openrollclient/ui/orc.css'
import '@openrollclient/ui/skins.css'
configureOrcAssets()
```

Custom hosts can pass resolver overrides. Import the theme once as above. The ORC adapter registers generated sprite maps and fetches the corresponding pages on demand. Use `orcPortrait('spells/fireball', true)` for a thumbnail and omit the second argument for a detail view. Input prompt art attribution ships in INPUT-CREDITS.md and INPUT-LICENSE.txt.

Open the [button studies](https://openrollclient.github.io/orc-ui/#lab/buttons) or [3D card world](https://openrollclient.github.io/orc-ui/#lab/world). Three.js and Threlte are gallery dependencies. The Labs use sample presentation data with ORC art. See [asset delivery](https://github.com/OpenRollClient/orc-ui/blob/main/ASSETS.md).

## Host responsibilities

- Use `configureUI` during application startup for media, icon URLs, focus and dismissal. Use `configureInputAtlas` for device artwork. Without an atlas, input prompts display their text legend. Use `configureCardAssets` for marks, actions and dice. These configuration functions are process-wide. Keep user-specific data out of them.
- Import `@openrollclient/ui/window.css` for windows. Use `provideWindowHost` in a parent component for managed windows and `provideTabHost` for navigation, translated hints and key bindings. Unmanaged tabs accept `selected` and `onSelect`.
- Supply only authorized presentation data to cards. The host must remove withheld data before it reaches the UI. The `masked` option in `defineCard` changes presentation and provides no access control. Pass prepared entity, public profile or loading data to the hand slideshow. The host resolves content and owns permissions, rules and persistence.
- The host supplies art, paper textures, atlas files and custom fonts. See the CSS variables in `lib/themes/cards.css` and `lib/orcard/paper-surface.css`. Modesto, game illustrations and controller atlases are excluded. Outfit is installed from Fontsource. Lucide attribution is in lucide.txt.

## Verification

Run `npm ci`, `npm run check`, `npm run styles` and `npm pack`. Pass the resulting archive path to `npm run consumer -- <archive>` to build a clean application. With a published version, run `npm --prefix gallery ci`, `npm run build`, `npm test` and `npm run consumer`. Browser tests require Chromium or Chrome on Windows.

Set `ORC_FRONT_SRC` to the prepared reference source directory for `npm run parity`. The isolated comparisons share a theme and do not certify complete game screens. Set `ORC_ROOT` to the installed game checkout for `npm run verify:release`. That check requires registry integrity, matching installed sources, exact dependency pins, the gallery inventory and a real game import.
