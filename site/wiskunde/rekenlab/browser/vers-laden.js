// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Herstel na een laadfout door een mix van oude en nieuwe bestanden.
// Een browser kan na een publicatie nog oude modules uit zijn cache gebruiken naast nieuwe.
// Dan ontbreekt een export en start het hele Rekenlab niet. Deze module heeft zelf geen
// imports, zodat ze ook dan laadt. Ze haalt alle modules één keer opnieuw van de server
// (cache 'reload' ververst ook de browsercache) en herlaadt daarna de pagina.

const SLEUTEL = 'rekenlab_vers_geladen';
const IMPORT = /(?:\bfrom\s*|\bimport\s*\(?\s*|new URL\(\s*)['"](\.{1,2}\/[^'"]+\.js)['"]/g;

function eerderGeprobeerd(){
 try {
  const tijd = Number(sessionStorage.getItem(SLEUTEL));
  return Number.isFinite(tijd) && Date.now() - tijd < 120000;
 } catch { return true; }
}

function onthoud(){
 try { sessionStorage.setItem(SLEUTEL, String(Date.now())); return true; } catch { return false; }
}

async function ververs(starts, max = 600){
 const gezien = new Set(), rij = [...starts].map(url => new URL(url, import.meta.url).href);
 async function haal(url){
  const antwoord = await fetch(url, {cache:'reload'});
  if(!antwoord.ok) return;
  if(!url.endsWith('.js')) return;
  const tekst = await antwoord.text();
  for(const [, pad] of tekst.matchAll(IMPORT)) rij.push(new URL(pad, url).href);
 }
 while(rij.length && gezien.size < max){
  const groep = [];
  while(rij.length && groep.length < 8){
   const url = rij.shift();
   if(gezien.has(url) || new URL(url).origin !== location.origin) continue;
   gezien.add(url);
   groep.push(haal(url).catch(() => {}));
  }
  await Promise.all(groep);
 }
 return gezien.size;
}

// Geeft true als de pagina opnieuw geladen wordt; false als dat al geprobeerd is.
export async function laadVersOpnieuw(fout, extra = []){
 console.error('[Rekenlab] laden mislukt:', fout);
 if(eerderGeprobeerd()) return false;
 if(!onthoud()) return false;
 const aantal = await ververs(['./worker.js', './app.js', './onderdeel.js', './skills.js', ...extra]);
 console.info(`[Rekenlab] ${aantal} bestanden opnieuw opgehaald; pagina wordt herladen.`);
 location.reload();
 return true;
}
