// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { maakTabellen } from '../../opgaven4s/a/beeld.js';

export function maakBeeld(visual, invoer) {
  if (visual.soort==='tabellen') return maakTabellen(visual.tafels);
  const r=Number(invoer.groepen), k=Number(invoer.per);
  const geldig=Number.isInteger(r)&&Number.isInteger(k)&&r>0&&k>0&&r<=visual.maxRijen&&k<=visual.maxKolommen;
  const uitleg=document.createElement('p');
  uitleg.setAttribute('role','status');
  uitleg.textContent=geldig
    ? visual.soort==='groepen'?`Er staan ${r} gelijke zakjes met ${k} fiches per zakje.`:`Je rechthoek heeft ${r} rijen met ${k} plaatsen per rij.`
    : 'Stel het aantal groepen en het aantal per groep in.';
  if (!geldig) return [uitleg];
  const raster=document.createElement('div');
  raster.className=visual.soort==='groepen'?'groepjes':'rechthoek';
  raster.setAttribute('aria-hidden','true');
  raster.style.setProperty('--kolommen',k);
  for(let i=0;i<r;i++){
    const rij=document.createElement('div');
    rij.className='groepje';
    for(let j=0;j<k;j++) rij.append(document.createElement('span'));
    raster.append(rij);
  }
  return [raster,uitleg];
}
