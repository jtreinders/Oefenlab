// Ontwikkelonderzoek van de bestaande bomen; geen nieuwe spelasset of runtime-afhankelijkheid.
// NODE_PATH moet de lokaal beschikbare ontwikkelpakketten sharp en playwright aanwijzen.
const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
const sharp=require('sharp'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../../..'),out=path.join(root,'overdracht/rekenhuis-4c-vooronderzoek');
async function main(){
 await fs.mkdir(out,{recursive:true});
 const versions=[];
 for(const [label,folder]of [['Fase 4','outdoor'],['Fase 4B','visual-quality']]){
  const views=[];
  for(let rotation=0;rotation<4;rotation++){
   const file=`site/wiskunde/rekenhuis/assets/${folder}/garden-tree-${rotation}.svg`,svg=await fs.readFile(path.join(root,file)),text=svg.toString();
   assert.match(text,/viewBox="-512 -240 1024 768"/);
   const variants=[];
   for(const scale of [1,2]){
    const pixels={width:1024*scale,height:768*scale};
    for(const format of ['png','webp']){
     const pipeline=sharp(svg,{density:72*scale}).resize(pixels.width,pixels.height);
     const bytes=await (format==='png'?pipeline.png():pipeline.webp({lossless:true})).toBuffer();
     variants.push({format,scale,...pixels,bytes:bytes.length,decodedRgbaBytes:pixels.width*pixels.height*4});
    }
   }
   views.push({rotation,file,svgBytes:svg.length,elements:(text.match(/<(?:ellipse|path|polyline|polygon|rect)\b/g)||[]).length,variants,
    source:'data:image/svg+xml;base64,'+svg.toString('base64')});
  }
  versions.push({label,views});
 }
 const browser=await chromium.launch(process.env.REKENHUIS_BROWSER?{executablePath:process.env.REKENHUIS_BROWSER}:{});
 try{
  const page=await browser.newPage({viewport:{width:768,height:1024},deviceScaleFactor:2});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const html=`<!doctype html><html lang="nl"><meta charset="utf-8"><title>Boomonderzoek: fase 4 en 4B</title><style>body{margin:20px;background:#f6f8fb;color:#163345;font:17px/1.5 sans-serif}h1{font-size:23px}h2{font-size:19px}main{display:grid;grid-template-columns:1fr 1fr;gap:16px}section{background:white;border:1px solid #cad5df;border-radius:12px;text-align:center}svg{display:block;margin:auto;width:220px;height:260px}p{max-width:68ch}.note{font-weight:bold}</style><h1>Bestaande bomen — nulmeting voor fase 4C</h1><p>Gelijke schaal: 1 SVG-eenheid = 1 CSS-pixel. Gelijk vloeranker. Tabletvenster: 768 px, DPR 2. Geen fase-4C-boom: de afzonderlijke referentie ontbreekt.</p><main>${versions.map(v=>`<section><h2>${v.label}</h2>${v.views.map(view=>`<div>Aanzicht ${view.rotation+1}<svg xmlns="http://www.w3.org/2000/svg" viewBox="-110 -160 220 260" role="img" aria-label="${v.label}, aanzicht ${view.rotation+1}"><image href="${view.source}" x="-512" y="-240" width="1024" height="768"/></svg></div>`).join('')}</section>`).join('')}</main><p class="note">4B geeft de bestaande vormen andere materialen en belichting; de negentien ovale bladgroepen blijven gelijk. Dit is geen demonstratie van het gevraagde nieuwe detailniveau.</p></html>`;
  await page.setContent(html);await page.locator('svg image').evaluateAll(async images=>Promise.all(images.map(el=>{const img=new Image();img.src=el.getAttribute('href');return img.decode();})));
  await page.screenshot({path:path.join(out,'bestaande-bomen-gelijke-schaal.png'),fullPage:true});
  assert.deepEqual(errors,[]);
  const report={status:'Nulmeting; 4C-illustratie en benchmark ontbreken tot de afzonderlijke boomreferentie is aangeleverd.',browser:browser.version(),viewport:{width:768,height:1024,dpr:2},note:'Rastervarianten zijn verliesloze exports van bestaande eenvoudige SVG’s, niet nieuwe illustraties. Bytegroottes voorspellen geen renderprestaties van een nog te tekenen complexe boom. Rasterbuffers blijven alleen in het geheugen; geen spelbestanden gewijzigd.',versions:versions.map(v=>({...v,views:v.views.map(({source,...view})=>view)}))};
  await fs.writeFile(path.join(out,'formaat-nulmeting.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(report,null,2));
 }finally{await browser.close();}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
