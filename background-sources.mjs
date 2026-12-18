import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {scenes,stardust} from './gallery/backgrounds.js'

export function verifyBackgroundSources(src){
  const source=readFileSync(join(src,'lib/orc/components/ui/BackgroundSlideshow.svelte'),'utf8')
  const urls=source.match(/https:\/\/static\.openrollclient\.com\/[\w./-]+\.(?:mp4|png)/g)
  assert.deepEqual(urls,[...scenes,stardust],'Review game backgrounds before updating the public media inventory')
}
