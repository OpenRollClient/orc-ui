
export interface IGameIconRect {
  x: number
  y: number
  w: number
  h: number
}
export interface IGameIconAtlas {
  url: string
  width: number
  height: number
}
export interface IGameIconSprite {
  atlas: IGameIconAtlas
  frame: IGameIconRect
}

export const INITIAL_ICON_PIXELS = Symbol('initial icon pixels')

const ART_PREFIX = 'game-icons/painted/'
const sprites = new Map<string, IGameIconSprite[]>()
const textures = new Map<string, Promise<number>>()
const requests: Array<() => void> = []
let active = 0

let base: () => string = () => '/'
export function registerIconAtlas(manifest:{cell:number;atlases:{frames:Record<string,IGameIconRect | undefined>;variants:{cell:number;image:string;size:{w:number;h:number}}[]}[]},resolveBase:()=>string,resolvePage?:(path:string)=>string){
base=resolveBase
sprites.clear()
for (const page of manifest.atlases) {
  for (const [file, frame] of Object.entries(page.frames)) {
    if (frame === undefined) continue

    sprites.set(
      file,
      page.variants.map(variant => {
        const scale = variant.cell / manifest.cell

        return {
          atlas: {
            get url(): string {
              // Kit resolves paths relative to the current prerendered page.
              if(resolvePage)return resolvePage("game-icons/atlases/"+variant.image)
              return `${base()}game-icons/atlases/${variant.image}`
            },
            width: variant.size.w,
            height: variant.size.h,
          },
          frame: {
            x: frame.x * scale,
            y: frame.y * scale,
            w: frame.w * scale,
            h: frame.h * scale,
          },
        }
      }),
    )
  }
}

}
function packedFilename(url: string): string | undefined {
  const prefix = url.startsWith('/' + ART_PREFIX) ? '/' + ART_PREFIX : base() + ART_PREFIX
  if (!url.startsWith(prefix)) return undefined
  const name = url.slice(prefix.length)
  return /^[a-z0-9][a-z0-9_-]*\.png$/.test(name) ? name : undefined
}

export function isGameIconSource(url: string): boolean {
  return packedFilename(url) !== undefined
}

export function gameIconSprite(url: string, pixels = 256): IGameIconSprite | undefined {
  const file = packedFilename(url)
  const choices = file === undefined ? undefined : sprites.get(file)
  return choices?.find(sprite => sprite.frame.w >= pixels) ?? choices?.at(-1)
}

export function gameIconSpriteStyle(sprite: IGameIconSprite): string {
  const { atlas, frame } = sprite
  const x = atlas.width === frame.w ? 0 : (frame.x / (atlas.width - frame.w)) * 100
  const y = atlas.height === frame.h ? 0 : (frame.y / (atlas.height - frame.h)) * 100
  // Relative atlas URLs in a CSS variable resolve against the consuming bundled
  // stylesheet. Declaring the image inline keeps Kit's page-relative asset base.
  const property = atlas.url.startsWith('/') || /^[a-z][a-z0-9+.-]*:/i.test(atlas.url) ? '--ui-icon-atlas' : 'background-image'
  return `${property}: url("${atlas.url}"); --ui-icon-atlas-size: ${(atlas.width / frame.w) * 100}% ${(atlas.height / frame.h) * 100}%; --ui-icon-atlas-position: ${x}% ${y}%;`
}

function pump(): void {
  while (active < 2 && requests.length > 0) {
    const next = requests.shift()
    if (next === undefined) return
    active += 1
    next()
  }
}

export function loadGameIconAtlas(atlas: IGameIconAtlas): Promise<number> {
  let pending = textures.get(atlas.url)
  if (pending === undefined) {
    pending = new Promise<number>(resolve => {
      if (typeof Image === 'undefined') {
        resolve(0)
        return
      }
      requests.push(() => {
        let settled = false
        const finish = (ready: number): void => {
          if (settled) return
          settled = true
          active -= 1
          resolve(ready)
          pump()
        }
        try {
          const image = new Image()
          image.decoding = 'async'
          image.onload = (): void => {
            if (image.naturalWidth !== atlas.width || image.naturalHeight !== atlas.height) {
              finish(0)
              return
            }
            if (typeof image.decode === 'function')
              image.decode().then(
                () => finish(1),
                () => finish(0),
              )
            else finish(1)
          }
          image.onerror = (): void => finish(0)
          image.src = atlas.url
        } catch {
          finish(0)
        }
      })
      pump()
    })
    textures.set(atlas.url, pending)
  }
  return pending
}
