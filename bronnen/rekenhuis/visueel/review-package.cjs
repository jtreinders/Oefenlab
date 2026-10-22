// Beoordelingspakket: uitsluitend browserbewijs; geen sitepublicatie.
const fs=require('node:fs/promises'),path=require('node:path'),{spawnSync,spawn}=require('node:child_process');
const {chromium}=require('playwright');
const out='overdracht/rekenhuis-4d-beelden';
function run(args,log){const r=spawnSync(process.execPath,args,{encoding:'utf8',env:process.env,maxBuffer:20*1024*1024});return fs.writeFile(path.join(out,log),(r.stdout||'')+(r.stderr||'')).then(()=>{if(r.status!==0)throw Error(log+' mislukt: '+r.status);});}
async function main(){
 await fs.mkdir(out,{recursive:true});
 // Volledige functies en 108 nieuwe opnamen plus oorspronkelijke benchmark.
 await run(['bronnen/rekenhuis/visueel/capture-garden.cjs'],'hercontrole.txt');
 await fs.copyFile(path.join(out,'prestaties.json'),path.join(out,'prestaties-herhaling-volledig.json'));
 // Zelfde meetcode, uitsluitend 768px/32 objecten; negen gepaarde runs,
 // afwisselend oud/nieuw en nieuw/oud om volgorde en hostruis te onderzoeken.
 const source=await fs.readFile('bronnen/rekenhuis/visueel/capture-garden.cjs','utf8');
 const from="for(const profile of ['standard','garden-4d'])for(const count of [8,16,32])for(let run=0;run<3;run++){";
 if(!source.includes(from))throw Error('Benchmarkstructuur gewijzigd');
 const paired=source.replaceAll('for(const width of [390,768,1280]){','for(const width of [768]){')
 .replace(from,"for(let run=0;run<9;run++)for(const profile of (run%2?['garden-4d','standard']:['standard','garden-4d']))for(const count of [32]){");
 const temp='bronnen/rekenhuis/visueel/capture-review-temp.cjs';
 await fs.writeFile(temp,paired);
 try{await run([temp,'--perf-only'],'herhaling-768.txt');}finally{await fs.unlink(temp);}
 await fs.rename(path.join(out,'prestaties.json'),path.join(out,'prestaties-herhaling-768.json'));
 const metrics=JSON.parse(await fs.readFile(path.join(out,'prestaties-herhaling-768.json'),'utf8'));
 const median=a=>a.slice().sort((x,y)=>x-y)[Math.floor(a.length/2)];
 const stats=profile=>{const a=metrics.results.filter(r=>r.profile===profile);return {p95:median(a.map(r=>r.renderMs.p95)),raf:Math.max(...a.map(r=>r.frameIntervalMs.p95)),runs:a.map(r=>r.renderMs.p95)};};
 const old=stats('standard'),fresh=stats('garden-4d'),ratio=fresh.p95/old.p95,relativeOK=ratio<=1.2,frameOK=fresh.raf<=33.4;
 const conclusion=relativeOK&&frameOK?'In deze herhaling is geen optimalisatie nodig: beide prestatiegrenzen gehaald. Fysieke tabletmeting blijft nodig.':'De prestatieafwijking blijft open: geen definitieve vrijgave; nader profielonderzoek/optimalisatie en fysieke tabletmeting nodig.';
 // Vergelijkingsbeelden: identieke wereld, camera en venster, alleen profiel anders.
 let server,browser;
 try{
 server=spawn('python3',['-u','-m','http.server','0','--bind','127.0.0.1','--directory','site'],{stdio:['ignore','pipe','ignore']});
 const base=await new Promise((resolve,reject)=>{server.once('error',reject);server.stdout.on('data',d=>{const m=String(d).match(/port (\d+)/);if(m)resolve('http://127.0.0.1:'+m[1]);});});
 browser=await chromium.launch();
 for(const width of [390,768,1280]){
 const context=await browser.newContext({viewport:{width,height:1024},deviceScaleFactor:width===1280?1:2});
 const p=await context.newPage();await p.goto(base+'/wiskunde/rekenhuis/?tuinproef=1');await p.waitForLoadState('networkidle');
 for(const profile of ['standard','garden-4d']){
 await p.evaluate(async profile=>{const {renderEstate}=await import('./estate-renderer.mjs'),{gardenReviewState}=await import('./garden-review.mjs');const s=gardenReviewState();renderEstate(document.querySelector('#world'),s,{camera:s.design.estate.camera,profile});await Promise.all([...document.querySelectorAll('#world image')].map(el=>{const i=new Image();i.src=el.getAttribute('href');return i.decode();}));},profile);
 await p.locator('#world').screenshot({path:path.join(out,'vergelijking-'+profile+'-'+width+'.png')});
 }
 await p.locator('#open-shop').click();
 if(await p.locator('[data-product]').count()!==8)throw Error('Winkel bevat geen acht artikelen');
 await p.locator('#shop-panel').screenshot({path:path.join(out,'winkel-alle-acht-'+width+'.png')});
 await context.close();
 }
 }finally{await browser?.close();server?.kill();}
 const sha=process.env.REVIEW_SHA||process.env.GITHUB_SHA||'onbekend';
 const report=`# Rekenhuis 4D — beoordelingspakket\n\nCommit: ${sha}\nBron: actuele main 088b2eac2f29979407ad2e3d50fa343d808f5fbb, inclusief de reeds samengevoegde PR #78. De oorspronkelijke featurebranch was verwijderd. Deze vervolg-PR herstelt daarnaast een bij de hercontrole gevonden extra touchklik na hertekenen van winkelknoppen. Geen wijzigingen aan illustraties of spelregels.\n\n## Prestatieherhaling 768 px\n\nNegen gepaarde runs, afwisselende profielvolgorde; 12 opwarmframes en 120 meetframes per run, 32 legaal geplaatste objecten/32 unieke richtingen, DPR 2. Dezelfde engine en scène. Browser: ${metrics.browser}; CPU: ${metrics.cpu}; platform: ${metrics.platform}.\n\nOud JS/DOM-p95 (mediaan): ${old.p95.toFixed(2)} ms. 4D: ${fresh.p95.toFixed(2)} ms. Verschil: ${((ratio-1)*100).toFixed(1)}%. Grens: +20%. Slechtste 4D-rAF-p95: ${fresh.raf.toFixed(2)} ms (grens 33,4 ms).\n\n${conclusion}\n\nDe eerdere 3,6 → 5,0 ms was één reeks van drie runs op een andere host/browser. Profielselectie verandert beeldmetadata; de renderer bouwt in beide profielen dezelfde DOM opnieuw op. De JS/DOM-timer omvat geen volledige raster-/GPU-tijd. Daarom zijn rAF, ruwe runs en de volledige 8/16/32-matrix apart opgenomen. Verschillende hosts zijn geen directe snelheidsvergelijking. Geen illustraties verkleind of hergecomprimeerd.\n\n## Inhoud en oude vormgeving\n\n- tuin-390/768/1280.png: volledige voorbeeldtuin; spelen-*.png: bediening.\n- winkel-alle-acht-*.png: winkel met alle acht artikelen, aantal gecontroleerd.\n- garden-<artikel>-<rotatie>-<breedte>.png: acht artikelen × vier aanzichten × drie formaten.\n- vergelijking-standard-*.png en vergelijking-garden-4d-*.png: gelijke scène/camera met oude en nieuwe beelden.\n- Oude versie: eenvoudige SVG-objecten. 4D: transparante materiaalrijke WebP-illustraties; dezelfde prijzen, maten, rotaties, plaatsingsregels en opslag. Boom in 4D gebruikt de ongewijzigde 4C-beelden. Huis en gras blijven gelijk.\n- hercontrole.txt: nieuwe functiecontroles per artikel op drie formaten: kopen, plaatsen, vier rotaties, ongeldige plaatsing weigeren, toetsenbordverplaatsen, opbergen, herladen en export/import; opslagisolatie en geblokkeerde opslag.\n- prestaties-herhaling-volledig.json en prestaties-herhaling-768.json: ruwe metingen.\n\n## Beperkingen en vrijgave\n\nDe volledige Rekenhuis-browserreeks is vóór de pakketopbouw geslaagd (zie volledige-browsercontrole.txt). De gerichte 4D-reeks is eveneens opnieuw uitgevoerd.\n\nAlle nieuwe browsercontroles zijn geautomatiseerd in Chromium op een GitHub Actions Linux-runner. Telefoon/tablet zijn viewport-, touch- en DPR-emulatie; geen fysieke apparaten. Nog nodig: fysieke iPhone/iPad met Safari (touch, pinch, WebP/alpha, opslag en prestaties), fysieke Android-tablet/telefoon, Firefox/Chrome op de beoogde desktop en schermlezer. Visuele kwaliteit vraagt het akkoord van JT.\n\nGeen merge, release of sitepublicatie door deze workflow. 4D blijft uitsluitend via ?tuinproef=1 gekozen. Dit pakket is beoordelingsbewijs, geen vrijgave.\n`;
 await fs.writeFile(path.join(out,'BEOORDELING.md'),report);
 await fs.writeFile(path.join(out,'commit.txt'),sha+'\n');
 const names=(await fs.readdir(out)).filter(n=>n.endsWith('.png')).sort();
 await fs.writeFile(path.join(out,'index.html'),'<!doctype html><meta charset="utf-8"><title>Rekenhuis 4D beoordeling</title><h1>Rekenhuis 4D</h1><p>Lees <a href="BEOORDELING.md">BEOORDELING.md</a>. Commit '+sha+'</p>'+names.map(n=>'<figure><a href="'+n+'">'+n+'</a><br><img loading="lazy" style="max-width:100%" src="'+n+'"></figure>').join('\n'));
 console.log(report);
}
main().catch(e=>{console.error(e);process.exitCode=1;});
