import assert from 'node:assert/strict'

export async function verifyActions(page,scope,pick){
 await pick('UICardActions')
 const wheel=scope.locator('ui-card-actions')
 const result=scope.locator('output')
 const button=name=>scope.getByRole('button',{name,exact:true})
 for(const shape of ['Hexagon','Octagon']){
   await page.getByLabel('Frame',{exact:true}).selectOption({label:shape})
   assert.equal(await wheel.getAttribute('data-sides'),shape==='Hexagon'?'6':'8')
   for(const [index,label] of ['Default','Variant 1','Variant 2'].entries()){
     await page.getByLabel('Finish',{exact:true}).selectOption({label})
     assert.equal(await wheel.getAttribute('data-appearance'),String(index))
     assert.ok(await button('Move').isDisabled())
     assert.equal(await button('Pin').getAttribute('aria-pressed'),'true')
   }
 }
 await button('Inspect').press('Enter')
 assert.equal(await result.textContent(),'Inspect')
 await pick('UICardActionPopover')
 const trigger=button('Actions')
 const open=scope.locator(':popover-open')
 await trigger.press('Enter')
 await open.waitFor()
 assert.ok(await button('Move').isDisabled())
 await page.keyboard.press('Escape')
 await open.waitFor({state:'detached'})
 assert.equal(await result.textContent(),'')
 await trigger.click()
 await button('Pin').press('Space')
 await open.waitFor({state:'detached'})
 assert.equal(await result.textContent(),'Pin')
 await page.getByLabel('Single action').check()
 await trigger.press('Enter')
 await button('Cancel').press('Enter')
 await open.waitFor({state:'detached'})
 assert.equal(await result.textContent(),'Pin')
 assert.ok(await trigger.evaluate(el=>el===document.activeElement))
 await trigger.press('Enter')
 await button('Inspect').press('Enter')
 assert.equal(await result.textContent(),'Inspect')
}
