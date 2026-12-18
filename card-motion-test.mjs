import {join} from 'node:path'
import assert from 'node:assert/strict'

const read = (page, label) => page.evaluate((label) => {
  const node = document.querySelector('#card')
  const sheen = node.querySelector(':scope > div[aria-hidden="true"]')
  const s = getComputedStyle(node), t = node.style.transform
  const m = (re) => { const x = re.exec(t); return x ? Number(x[1]) : null }
  return {
    label, transform: t,
    rx: m(/rotateX\(([^)]+)deg\)/), ry: m(/rotateY\(([^)]+)deg\)/), scale: m(/scale3d\(([^,]+)/),
    glare: sheen ? Number(getComputedStyle(sheen).opacity) : null,
    px: Number(s.getPropertyValue('--c3d-px')) || 0, py: Number(s.getPropertyValue('--c3d-py')) || 0,
    gx: parseFloat(s.getPropertyValue('--c3d-gx')), gy: parseFloat(s.getPropertyValue('--c3d-gy')),
  }
}, label)

const frames = (page, on) => page.evaluate((on) => {
  if (!on) {
    window.__fOn = false
    const d = window.__fD
    return { count: d.length, avgMs: d.reduce((a, b) => a + b, 0) / d.length, maxMs: Math.max(...d) }
  }
  window.__fD = []; let last = performance.now(); window.__fOn = true
  const tick = (t) => { window.__fD.push(t - last); last = t; if (window.__fOn) requestAnimationFrame(tick) }
  requestAnimationFrame(tick)
}, on)

export async function measureCard(page, directory) {
  const capture = async label => {
    if (directory) await page.waitForTimeout(400)
    const state = await read(page, label)
    if (directory) await page.screenshot({ path: join(directory, label + '.png') })
    return state
  }
  const box = await page.locator('#card').boundingBox()
  assert(box && box.width > 0 && box.height > 0, 'card must be visible')
  const vp = page.viewportSize() ?? { width: 1280, height: 720 }
  const at = (fx, fy) => [box.x + box.width * fx, box.y + box.height * fy]
  const out = [box.x + box.width / 2 < vp.width / 2 ? vp.width - 2 : 2, box.y + box.height / 2 < vp.height / 2 ? vp.height - 2 : 2]
  await frames(page, true)
  await page.mouse.move(...out); await page.mouse.move(...at(0.2, 0.3)); await page.waitForTimeout(260)
  const hover = await capture('hover')
  await page.mouse.move(...at(0.82, 0.72), { steps: directory ? 1 : 4 }); await page.waitForTimeout(260)
  const retarget = await capture('retarget')
  await page.mouse.move(...out); await page.waitForTimeout(850)
  const released = await capture('released')
  await page.locator('#card').focus(); await page.waitForTimeout(320)
  const focus = await capture('focus')
  await page.locator('#card').blur(); await page.waitForTimeout(850)
  const blurred = await capture('blurred')
  const timing = await frames(page, false)
  assert(hover.transform && hover.rx > 1 && hover.ry < -1 && hover.scale > 1.01 && hover.glare > 0.3, 'hover motion')
  assert(retarget.ry > 1 && retarget.rx < -1 && retarget.ry > hover.ry + 2 && retarget.px > 0.3 && retarget.py > 0.2, 'retarget')
  assert(retarget.glare > 0.3 && retarget.px !== hover.px && retarget.py !== hover.py, 'retarget glare/parallax')
  const settled = (s) => s.transform === '' && Math.abs(s.px) < 0.02 && Math.abs(s.py) < 0.02 && s.glare < 0.02
  assert(settled(released) && settled(blurred), 'release settles')
  assert(focus.transform && focus.scale > 1.02 && focus.scale < 1.035 && focus.glare > 0.15 && focus.glare < 0.35 && Math.abs(focus.rx) < 0.5, 'focus lift')
  assert(timing.count > 5 && timing.avgMs > 0 && Number.isFinite(timing.maxMs), 'frame timing')
  await page.evaluate(() => window.destroyCard())
  const destroyed = await page.evaluate(() => {
    const n = document.querySelector('#card')
    return { transform: n.style.transform, px: n.style.getPropertyValue('--c3d-px'), py: n.style.getPropertyValue('--c3d-py'), transition: n.style.transitionProperty, sheen: !!n.querySelector(':scope > div[aria-hidden="true"]') }
  })
  assert.deepEqual(destroyed, { transform: '', px: '', py: '', transition: '', sheen: false })
  await page.mouse.move(...at(0.5, 0.5)); await page.waitForTimeout(80)
  const afterDestroy = await capture('afterDestroy')
  assert.equal(afterDestroy.transform, ''); assert.equal(afterDestroy.glare, null)
  return { hover, retarget, released, focus, blurred, timing, destroyed, afterDestroy }
}
