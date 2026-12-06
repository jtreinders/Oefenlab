const assert=require('node:assert/strict');
module.exports=async function({page,state}){
 const {context,pg}=await page(768,{touch:true});const before=await state(pg);
 await pg.goto(new URL('boomvergelijking.html',pg.url()).href);await pg.locator('.tree-card').first().waitFor();
 assert.equal(await pg.locator('.tree-card').count(),3);assert.equal(await pg.locator('.tree-garden').count(),3);assert.equal(await pg.locator('.tree-garden [tabindex]').count(),0);
 await pg.locator('#tree-rotation').focus();await pg.keyboard.press('ArrowDown');await pg.keyboard.press('Tab');assert.equal(await pg.locator('#tree-rotation').inputValue(),'1');assert.match(await pg.locator('.tree-card[data-version="4c"] image').getAttribute('href'),/garden-tree-1\.webp/);assert.deepEqual(await state(pg),before);
 for(const [version,folder] of [['4','outdoor'],['4b','visual-quality'],['4c','tree-quality']]){
  assert.match(await pg.locator(`.tree-garden[data-version="${version}"] [data-catalog="garden-tree"] image`).first().getAttribute('href'),new RegExp(`^assets/${folder}/garden-tree-1\.`));
 }
 const scoped=await pg.evaluate(async()=>{
  const {treeReviewState}=await import('./tree-review.mjs'),{buyParcel,placeOutdoor}=await import('./estate.mjs'),{renderEstate}=await import('./estate-renderer.mjs'),{applyTreeQuality}=await import('./tree-quality.mjs');
  const s=treeReviewState(1);buyParcel(s,{id:'extra-review',anchorId:'garden-1',direction:'east',kind:'garden'});const item=s.inventory[0];placeOutdoor(s,item.id,20,-4,0);
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');renderEstate(svg,s,{camera:{x:0,y:0,zoom:1},profile:'illustratieproef'});const before=JSON.stringify(s),hit=svg.querySelector('.object-hit').getAttribute('points');applyTreeQuality(svg,s);const other=svg.querySelector('[data-catalog="garden-tree"] image').getAttribute('href');const otherHit=svg.querySelector('.object-hit').getAttribute('points');applyTreeQuality(svg,s,{allGardens:true});const candidateOther=svg.querySelector('[data-catalog="garden-tree"] image').getAttribute('href'),candidateHit=svg.querySelector('.object-hit').getAttribute('points');
  placeOutdoor(s,item.id,-4,-4,0);renderEstate(svg,s,{camera:{x:0,y:0,zoom:1},profile:'illustratieproef'});const same=JSON.stringify(s),hit2=svg.querySelector('.object-hit').getAttribute('points');applyTreeQuality(svg,s);const own=svg.querySelector('[data-catalog="garden-tree"] image').getAttribute('href'),html=svg.innerHTML;applyTreeQuality(svg,s);
  return {other,own,candidateOther,candidateHitPreserved:otherHit===candidateHit,hitPreserved:hit2===svg.querySelector('.object-hit').getAttribute('points'),idempotent:html===svg.innerHTML,statePreserved:same===JSON.stringify(s)};
 });
 assert.match(scoped.other,/assets\/outdoor\//);assert.match(scoped.candidateOther,/assets\/tree-quality\//);assert.equal(scoped.candidateHitPreserved,true);assert.match(scoped.own,/assets\/tree-quality\//);assert.equal(scoped.hitPreserved,true);assert.equal(scoped.idempotent,true);assert.equal(scoped.statePreserved,true);await context.close();console.log('4C vergelijkingspagina: toetsenbord, drie versies, vier aanzichten, geen savewijziging; beeldadapter blijft binnen oorspronkelijke kavel en behoudt hitgebied.');
};
