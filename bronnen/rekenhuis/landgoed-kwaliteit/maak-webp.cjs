const {chromium}=require('playwright');
const {readdirSync,mkdirSync}=require('node:fs');
const {resolve,join}=require('node:path');
const {pathToFileURL}=require('node:url');
const {execFileSync}=require('node:child_process');
async function maak(){
 const [bron,doel]=process.argv.slice(2);
 if(!bron||!doel)throw Error('Geef de bronmap met SVG en de doelmap voor WebP.');
 mkdirSync(doel,{recursive:true});
 const browser=await chromium.launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{});
 try{
  const page=await browser.newPage({viewport:{width:1024,height:768}});
  for(const name of readdirSync(bron).filter(n=>n.endsWith('.svg')).sort()){
   await page.goto(pathToFileURL(resolve(bron,name)).href);
   const png=await page.screenshot({omitBackground:true});
   const webp=name.replace(/\.svg$/,'.webp');
   execFileSync('magick',['png:-','-strip','-quality','88',join(doel,webp)],{input:png});
  }
 }finally{await browser.close();}
}
maak().catch(e=>{console.error(e);process.exitCode=1;});
