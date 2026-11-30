// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { shuffle } from '../../gegevens4q/gegevens.js';

const nl=n=>String(n).replace('.',',');
const paar=([x,y])=>`(${nl(x)}; ${nl(y)})`;
const schaal=(min,stap,maat)=>Array.from({length:maat},(_,i)=>min+i*stap);

export const coordinaten=kandidaat('rk.b.006',['paar-lezen','paren-vergelijken'],(tier,variant,trek)=>{
  const x=schaal(tier===1?0:tier<=3?-3:-2,tier<=3?1:0.5,tier===1?6:tier<=3?7:9);
  const y=schaal(tier<=2?0:tier===3?-3:-2,tier<=3?1:0.5,tier<=2?6:tier===3?7:9);
  const rij=trek(1,y.length-2);
  const kolom=trek(1,x.length-2);
  const p=[x[kolom],y[rij]];
  const volgend=[(kolom+2)%(x.length-1),(rij+1)%(y.length-1)];
  const q=[x[volgend[0]],y[volgend[1]]];
  const vergelijken=variant==='paren-vergelijken';
  const verkeerde=new Set([paar([p[1],p[0]]),paar(q),paar([-p[0],p[1]]),paar([p[0]+1,p[1]+1])]);
  verkeerde.delete(paar(p));
  return {
    prompt:vergelijken?'Welk geordend paar hoort bij punt P? Lees daarna de coördinaten van punt Q.'
      :'Lees het geordende paar bij punt P. Vul eerst x en daarna y in.',
    visual:{soort:'coordinaten',x,y,punten:[{label:'P',plek:[kolom,rij]},...(vergelijken?[{label:'Q',plek:volgend}]:[])]},
    velden:vergelijken?[
      keuze('paar','Punt P','Lees x op de horizontale as en y op de verticale as.',shuffle([paar(p),...[...verkeerde].slice(0,3)],trek)),
      getal('x','x van Q','Volg Q recht naar de horizontale as.'),
      getal('y','y van Q','Volg Q horizontaal naar de verticale as.'),
    ]:[
      getal('x','x van P','Lees de horizontale waarde. Let op het teken.'),
      getal('y','y van P','Lees de verticale waarde. Let op het teken.'),
    ],
    oplossingen:{...(vergelijken?{paar:paar(p),x:q[0],y:q[1]}:{x:p[0],y:p[1]})},
    signalen:[variant],
    hints:[
      'Het eerste getal is x. Het tweede getal is y.',
      'Lees de stapgrootte en let op mintekens en halve stappen.',
      `P staat bij x = ${nl(p[0])} en y = ${nl(p[1])}.`,
    ],
    uitleg:`P ligt bij ${paar(p)}.${vergelijken?` Q ligt bij ${paar(q)}.`:''}`,
  };
});
