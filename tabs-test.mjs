import assert from 'node:assert/strict'

export async function exerciseTabs(scope){
 const tab=name=>scope.getByRole('button',{name,exact:true})
 assert.ok(await tab('Archive').isDisabled())
 await tab('Details').press('Enter')
 await scope.locator('button[aria-pressed=true]').filter({hasText:'Details'}).waitFor()
 assert.equal(await tab('Overview').getAttribute('aria-pressed'),'false')
 await tab('Overview').click()
 await scope.locator('button[aria-pressed=true]').filter({hasText:'Overview'}).waitFor()
}

export async function exerciseHints(scope){
 const current=async()=> (await scope.locator('output').textContent()).trim()
 const step=async(name,expected)=>{
   await scope.getByRole('button',{name}).press('Enter')
   assert.equal(await current(),expected)
 }
 assert.equal(await current(),'Journal')
 await step(/^Next tab/,'Party')
 await step(/^Next tab/,'Map')
 await step(/^Previous tab/,'Party')
}
