// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {kandidaat,getal} from '../../opgaven4s/a/opgave.js';
import {table} from '../../gegevens4q/gegevens.js';

export const lineaireRegel = kandidaat('rk.b.009',['tabel','situatie'],(tier,variant,trek)=>{
 const m=trek(1,tier+3)*(variant==='tabel'&&tier>=3&&trek(0,1)?-1:1);
 const b=trek(2,tier*4+5);
 const stap=trek(2,tier+3);
 const start=tier>=3?1:0;
 const xs=[start,start+stap,start+stap+(tier>=4?stap+1:stap)];
 const rijen=xs.map(x=>[x,b+m*x]);
 const tabel=variant==='tabel';
 return {
  prompt:tabel?'De tabel hoort bij een lineaire regel y = a × x + b. Geef a en b.'
   :`Een verhuurder rekent vaste kosten en een prijs per uur. Voor ${xs[1]} uur betaal je ${rijen[1][1]} euro. Voor ${xs[2]} uur betaal je ${rijen[2][1]} euro. Schrijf de regel als y = a × x + b, met x het aantal uren. Geef a en b.`,
  ...(tabel?{visual:{soort:'tabellen',tafels:[table('Waarden van het lineaire verband',['x','y'],rijen)]}}:{}),
  velden:[
   getal('a','a, verandering per eenheid','Deel de verandering van y door de verandering van x.'),
   getal('b','b, beginwaarde','Vul een gegeven punt in en trek a × x van de bijbehorende y af.'),
  ],
  oplossingen:{a:m,b},signalen:[variant],
  hints:['Bij een lineair verband is de verandering per eenheid steeds hetzelfde.',
   'Bereken eerst a. Vul daarna een bekend punt in om b te vinden.'],
  uitleg:`De regel is y = ${m} × x + ${b}.`,
 };
});
