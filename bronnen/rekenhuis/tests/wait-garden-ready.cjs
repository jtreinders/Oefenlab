// Synchroniseer met het echte tuinbeeld en de opslagmelding, zonder klokpauze.
module.exports=async function waitGardenReady(page,storageMessage){
 await page.locator('#garden-trial').waitFor();
 await page.locator('#storage-status').filter({hasText:storageMessage}).waitFor();
 await page.waitForFunction(()=>document.querySelector('main').getAttribute('aria-busy')!=='true'&&document.querySelectorAll('#world image[href$=".webp"]').length===8);
 await page.evaluate(async()=>{for(const node of document.querySelectorAll('#world image[href$=".webp"]')){const image=new Image();image.src=new URL(node.getAttribute('href'),location.href);await image.decode();}});
};
