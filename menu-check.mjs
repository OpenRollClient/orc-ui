import assert from 'node:assert/strict'

export async function verifyQuickMenu(page,index){
  const menu=page.locator('ui-quick-menu')
  const button=name=>menu.getByRole('button',{name,exact:true})
  const timeout=3000
  const focused=async()=>{
    await page.waitForFunction(()=>document.activeElement===document.querySelector('ui-quick-menu'),null,{timeout})
    assert.equal(await page.getByRole('region',{name:'General menu',exact:true}).count(),1)
    assert.equal(await menu.evaluate(el=>el.inert),false)
  }
  const closed=async()=>{
    await page.waitForFunction(()=>{
      const panel=document.querySelector('ui-quick-menu')
      return panel?.inert && panel.getAttribute('aria-hidden')==='true'
    },null,{timeout})
    await page.keyboard.press('Tab')
    assert.ok(await menu.evaluate(el=>!el.contains(document.activeElement)))
  }
  const reopen=async()=>{
    await page.locator('#reopen').click({timeout})
    await focused()
  }
  await focused()
  await button('My characters').press('Enter',{timeout})
  await menu.locator('ui-window-header').filter({hasText:'My characters'}).waitFor({timeout})
  await page.keyboard.press('Escape')
  await closed()
  await reopen()
  await button('Close').press('Enter',{timeout})
  await closed()
  await reopen()
  const scrim=page.locator('button.quick-menu-scrim')
  if(index===1){
    await scrim.click({position:{x:2,y:2},timeout})
    await closed()
  }else assert.equal(await scrim.count(),0)
}
