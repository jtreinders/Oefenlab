// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {kandidaat,getal,keuze} from '../../opgaven4s/a/opgave.js';
import {grafiek,punten} from './grafiek.js';

export const verloop = kandidaat('rk.b.012',['richting','periode'],(tier,variant,trek)=>{
 const basis=trek(tier>=3?-5:1,5);
 const hoogte=trek(1,tier+1);
 const richting=variant==='richting';
 const waarden=(richting?[0,1,1,-1,0,1]:[0,1,0,-1,0,1,0,-1,0]).map(y=>basis+y*hoogte);
 const reeks=punten(waarden,tier,trek);
 const i=trek(0,reeks.length-2);
 const verschil=reeks[i+1].y-reeks[i].y;
 const verloop=verschil>0?'Stijgt':verschil<0?'Daalt':'Blijft gelijk';
 const periode=reeks[4].x-reeks[0].x;
 const feedback=richting?'Volg de lijn van links naar rechts. Kijk of de hoogte groter, kleiner of gelijk wordt.'
  :'Zoek twee pieken die na elkaar komen. Bereken het verschil van hun x-waarden.';
 return {
  prompt:richting?`Hoe verloopt de grafiek van x = ${reeks[i].x} tot x = ${reeks[i+1].x}?`
   :'Deze grafiek herhaalt het getoonde patroon. Na hoeveel x-eenheden begint hetzelfde patroon opnieuw?',
  visual:grafiek(reeks),
  velden:richting?[keuze('verloop','Verloop',feedback,['Stijgt','Daalt','Blijft gelijk'])]
   :[getal('periode','Lengte van één periode',feedback)],
  oplossingen:richting?{verloop}:{periode},signalen:[variant],
  hints:[feedback,richting?'Gebruik alleen het genoemde interval.':'Meet de afstand langs de horizontale as.'],
  uitleg:richting?`In dit interval geldt: ${verloop.toLowerCase()}.`:`Het patroon herhaalt zich elke ${periode} x-eenheden.`,
 };
});
