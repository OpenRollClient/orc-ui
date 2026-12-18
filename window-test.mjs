import assert from 'node:assert/strict'

export async function verifyTabWindow(scope){
 const tab=name=>scope.getByRole('button',{name,exact:true})
 const content=scope.locator('ui-window-content')
 const selected=async name=>{
   await content.filter({hasText:name}).waitFor()
   assert.equal(await tab(name).getAttribute('aria-pressed'),'true')
 }
 for(const name of ['Overview','Details']){
   const visible=await tab(name).evaluate(button=>{
     const box=button.getBoundingClientRect()
     const header=button.closest('ui-window-header').getBoundingClientRect()
     return box.width>0&&box.height>0&&box.top>=header.top-1&&box.bottom<=header.bottom+1
       &&box.left>=header.left-1&&box.right<=header.right+1
   })
   assert.ok(visible,name+' outside the window header')
 }
 await selected('Overview')
 await tab('Details').press('Enter')
 await selected('Details')
 await tab('Overview').click()
 await selected('Overview')
}

export async function verifyWindow(page,scope){
 const close=scope.getByRole('button',{name:'Close',exact:true})
 const reopen=scope.getByRole('button',{name:'Reopen window'})
 for(const action of ['Close','Continue','Escape']){
   await close.waitFor()
   if(action==='Escape'){
     await close.focus()
     await page.keyboard.press('Escape')
   }else await scope.getByRole('button',{name:action,exact:true}).click()
   await scope.locator('ui-window').waitFor({state:'detached'})
   await reopen.press('Enter')
   await close.waitFor()
 }
}
