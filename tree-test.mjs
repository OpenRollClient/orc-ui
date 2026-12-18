import assert from 'node:assert/strict'

export async function exerciseTree(page,scope){
 const tree=scope.locator('ui-tree').filter({has:page.locator('[data-slug="trail"]')})
 const view=tree.locator('ui-tree-viewport')
 const node=slug=>tree.locator('ui-tree-node[data-slug="'+slug+'"] button').first()
 assert.equal(await tree.locator('ui-tree-hub').innerText().then(s=>s.trim().toLowerCase()),'origins')
 assert.equal(await node('scout').getAttribute('aria-pressed'),'true')
 assert.ok(await node('ambush').isDisabled())
 await node('trail').press('Enter')
 assert.equal(await node('trail').getAttribute('aria-pressed'),'true')
 assert.equal(await node('scout').getAttribute('aria-pressed'),'false')
 await view.scrollIntoViewIfNeeded()
 const measure=()=>view.evaluate(async el=>{
   await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
   return {zoom:Number(getComputedStyle(el).getPropertyValue('--tree-zoom')),x:el.scrollLeft,y:el.scrollTop}
 })
 assert.ok(await tree.locator('ui-tree-node ui-icon').count()>=3)
 const start=await measure()
 const box=await view.boundingBox()
 const x=Math.round(box.x+box.width/2),y=Math.round(box.y+box.height/2)
 await page.mouse.move(x,y)
 for(let i=0;i<5;i++){
   await view.dispatchEvent('wheel',{deltaY:-150,clientX:x,clientY:y})
   await measure()
 }
 const zoomed=await measure()
 assert.ok(zoomed.zoom>start.zoom,JSON.stringify({start,zoomed}))
 await page.mouse.down()
 await page.mouse.move(x-45,y-54,{steps:6})
 await page.mouse.up()
 const panned=await measure()
 assert.ok(panned.x!==zoomed.x||panned.y!==zoomed.y,JSON.stringify({zoomed,panned}))
 await tree.getByRole('button',{name:'Fit',exact:true}).press('Enter')
 const fitted=await measure()
 assert.equal(fitted.zoom,start.zoom)
 assert.equal(await node('trail').getAttribute('aria-pressed'),'true')
 return {start,zoomed,panned,fitted}
}

export async function exerciseTalentTree(scope){
 const panel=scope.locator('.card-talent-tree')
 const branch=id=>panel.locator('ui-tree-node[data-slug="'+id+'"] button').first()
 const selected=panel.locator('output')
 assert.equal(await selected.textContent(),'Hunt')
 assert.equal(await panel.getByRole('button',{name:'Fit tree',exact:true}).count(),1)
 await panel.locator('ui-tree-hub ui-media[data-image="1"]').waitFor({state:'attached',timeout:15000})
 await branch('lore').press('Enter')
 assert.equal(await selected.textContent(),'Lore')
 assert.equal(await branch('lore').getAttribute('aria-pressed'),'true')
 await branch('strike').click()
 assert.equal(await selected.textContent(),'Strike')
 assert.equal(await branch('lore').getAttribute('aria-pressed'),'false')
}
