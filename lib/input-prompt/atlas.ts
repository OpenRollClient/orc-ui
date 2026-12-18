import type { IUiInputAtlas, IUiInputBundle, IUiInputComposition, IUiInputDeviceOption } from './types'

import { EUiInputDevice } from './types'

export const INPUT_DEVICES: readonly IUiInputDeviceOption[] = [
  { id: EUiInputDevice.Steam, label: 'Steam', slug: 'steam' },
  { id: EUiInputDevice.Steam2015, label: 'Steam Controller · 2015', slug: 'steam-2015' },
  { id: EUiInputDevice.Xbox, label: 'Xbox', slug: 'xbox' },
  {
    id: EUiInputDevice.PlayStation,
    label: 'PlayStation',
    slug: 'playstation',
  },

  {
    id: EUiInputDevice.Keyboard,
    label: 'Keyboard',
    slug: 'keyboard',
  },
]

interface IInputAtlasHost {
  load(device:EUiInputDevice):Promise<IUiInputBundle>
  url(bundle:IUiInputBundle,atlas:IUiInputAtlas):string
}
let host:IInputAtlasHost|undefined
export function configureInputAtlas(next:IInputAtlasHost):void {
 host=next
 bundles.clear()
 textures.clear()
 atlasSources.clear()
}
const bundles = new Map<EUiInputDevice, Promise<IUiInputBundle>>()
const textures = new Map<string, Promise<void>>()
const atlasSources = new Map<string, string>()

export function loadInputBundle(device: EUiInputDevice): Promise<IUiInputBundle> {
  let pending = bundles.get(device)
  if (pending === undefined) {
    if(!host)return Promise.reject(new Error("Input atlas unavailable"))
    pending = host.load(device).catch(error => {
      bundles.delete(device)
      throw error
    })
    bundles.set(device, pending)
  }
  return pending
}

export function inputAtlasUrl(bundle: IUiInputBundle, atlas: IUiInputAtlas): string {
  return host?.url(bundle,atlas)??''
}

function decodeAtlas(url: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = (): void => resolve()
    image.onerror = (): void => reject(new Error(`Input atlas failed to load: ${url}`))
    image.src = url
  })
}

async function prepareAtlas(url: string): Promise<void> {
  if (typeof URL.createObjectURL === 'function' && new URL(url,document.baseURI).origin === location.origin) {
    const response = await fetch(url)
    if (!response.ok) throw new Error(`Input atlas failed to load: ${url}`)
    const source = URL.createObjectURL(await response.blob())
    try {
      await decodeAtlas(source)
      // The preloader and CSS now share the same bytes for this page lifetime.
      atlasSources.set(url, source)
      return
    } catch {
      URL.revokeObjectURL(source)
    }
  }
  await decodeAtlas(url)
}

// Texture failures leave a readable legend. Failed requests are evicted so a
// later mount can retry, while all prompts for a device share the same request.
export function loadInputTextures(bundle: IUiInputBundle): Promise<void> {
  const urls = [inputAtlasUrl(bundle, bundle.containers), inputAtlasUrl(bundle, bundle.glyphs)]

  return Promise.all(
    urls.map(url => {
      let pending = textures.get(url)

      if (pending === undefined) {
        pending = prepareAtlas(url).catch(error => {
          textures.delete(url)
          throw error
        })
        textures.set(url, pending)
      }
      return pending
    }),
  ).then(() => undefined)
}

export function inputSpriteStyle(bundle: IUiInputBundle, atlas: IUiInputAtlas, name: string): string {
  const sprite = atlas.frames[name]?.frame
  if (sprite === undefined) return ''
  const url = inputAtlasUrl(bundle, atlas)
  const { w, h } = atlas.meta.size
  const x = w === sprite.w ? 0 : (sprite.x / (w - sprite.w)) * 100
  const y = h === sprite.h ? 0 : (sprite.y / (h - sprite.h)) * 100
  return `--ui-input-atlas: url("${atlasSources.get(url) ?? url}"); --ui-input-atlas-size: ${(w / sprite.w) * 100}% ${(h / sprite.h) * 100}%; --ui-input-atlas-position: ${x}% ${y}%;`
}

export function inputGlyphStyle(composition: IUiInputComposition): string {
  const [x = 0, y = 0, w = 1, h = 1] = composition.glyphRect
  return `left: ${percent(x)}%; top: ${percent(y)}%; width: ${percent(w)}%; height: ${percent(h)}%; --ui-input-tint: ${composition.tint};`
}

function percent(value: number): number {
  return Number((value * 100).toFixed(6))
}

export function inputLegend(id: string): string {
  return id
    .replace(/^(face|key|bumper|trigger)-/, '')
    .replaceAll('-', ' ')
    .toUpperCase()
}
