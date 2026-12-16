// Oefenronde bij Titreren: zeven vragen die het lab nakijkt en één open vraag. Geen DOM.
import {titrate,pKa} from './titratie.mjs';
const komma=(x,d)=>x.toFixed(d).replace('.',',');
const kies=(l,rng)=>l[Math.floor(rng()*l.length)];
const MENGSELS=[[.1,.1],[.1,.05],[.08,.12],[.12,.08]];
// Een getal zoals een leerling het typt: 4,94 of 1,2e-5
export function leesGetal(t){const s=String(t).trim().replace(/−/g,'-').replace(',','.').replace(/\s*(mL|mmol)$/i,'');return s!==''&&Number.isFinite(Number(s))?Number(s):null;}
export function maakRonde(rng=Math.random){
 const buffer=(m=[.1,.1])=>({kind:'buffer',volume:25,acid:m[0],base:m[1],titrant:.1});
 const bal=(c,v)=>{const oh=c.titrant*v,hz=c.acid*c.volume-oh,z=c.base*c.volume+oh;return {oh,hz,z};};
 const lees=Math.round((4+rng()*36)*10)/10;
 const cN=buffer(),vN=kies([4,6,8,12,15,18],rng);
 const cV=buffer(kies(MENGSELS,rng)),vV=kies([3,4,6,8,10,12],rng),bV=bal(cV,vV);
 const cP=buffer(kies(MENGSELS,rng)),vP=kies([3,4,6,8,10,12],rng),bP=bal(cP,vP),pP=titrate(cP,vP).pH;
 const vE=kies([[.1,25],[.05,12.5],[.12,30]],rng),cE={kind:'weak',volume:25,acid:vE[0],base:0,titrant:.1};
 return [
  {soort:'keuze',titel:'Voorspel de pH',vraag:'Je voegt 5 mL natronloog toe aan deze buffer. Wat doet de pH?',opties:['De pH stijgt een beetje.','De pH stijgt sterk.','De pH daalt een beetje.','De pH blijft precies gelijk.'],goed:0,
   fout:{1:'Er is nog genoeg azijnzuur om de OH⁻ op te vangen.',2:'Je voegt een base toe. Denk na over de richting.',3:'Een buffer remt de verandering. Hij houdt de pH niet precies gelijk.'},
   hint:'Welk deeltje in de buffer reageert met OH⁻? Is daar genoeg van?',uitleg:'Azijnzuur vangt de OH⁻ op. De verhouding tussen zuur en base verandert maar weinig, dus de pH stijgt een beetje.',proef:{c:buffer(),van:0,naar:5,view:'apparatus'}},
  {soort:'keuze',titel:'De reactie',vraag:'Welke reactie treedt op als je natronloog toevoegt?',opties:['CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O','CH₃COO⁻ + OH⁻ → CH₃COOH + O²⁻','CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O'],goed:0,
   fout:{1:'Acetaat is zelf een base. Het reageert niet met OH⁻.',2:'Deze reactie hoort bij het toevoegen van zuur.'},
   hint:'OH⁻ is een base. Zoek het zuur in de buffer.',uitleg:'Azijnzuur staat een H⁺ af aan OH⁻. Er ontstaan acetaat en water.',proef:{c:buffer(),van:5,naar:12,view:'particles',verberg:['telling']}},
  {soort:'getal',titel:'Lees de buret af',vraag:'Hoeveel mL natronloog is toegevoegd? De buret stond aan het begin op 0.',eenheid:'mL',antwoord:lees,tol:.1001,label:'Toegevoegd volume (mL)',toon:komma(lees,1),
   fouten:[[50-lees,'Je leest af hoeveel er nog in de buret zit. Het nulpunt zit bovenaan.']],
   hint:'Kijk naar de vergroting. Lees af bij de onderkant van de meniscus. De schaal loopt van boven naar beneden.',uitleg:`De onderkant van de meniscus staat bij ${komma(lees,1)} mL.`,proef:{c:buffer(),van:lees,view:'apparatus',verberg:['ph']}},
  {soort:'getal',titel:'Reken het aantal mmol uit',vraag:`Er is ${vN} mL natronloog van 0,100 mol/L toegevoegd. Hoeveel mmol OH⁻ is dat?`,eenheid:'mmol',antwoord:cN.titrant*vN,tol:.005,label:'n(OH⁻) in mmol',toon:komma(cN.titrant*vN,2),
   fouten:[[cN.titrant*vN/1000,'Dat is het aantal mol. Gevraagd is het aantal mmol.'],[vN/cN.titrant,'Je hebt gedeeld. Gebruik n = c × V.']],
   hint:'Gebruik n = c × V. Reken je met mL, dan krijg je mmol.',uitleg:`n = 0,100 × ${vN} = ${komma(cN.titrant*vN,2)} mmol.`,proef:{c:cN,van:vN,view:'apparatus'}},
  {soort:'getal',titel:'De verhouding',vraag:`Deze buffer begon met ${komma(cV.acid*25,2)} mmol CH₃COOH en ${komma(cV.base*25,2)} mmol CH₃COO⁻. Er is ${vV} mL natronloog van 0,100 mol/L toegevoegd. Bereken [CH₃COO⁻] / [CH₃COOH].`,eenheid:'',antwoord:bV.z/bV.hz,tol:.03*bV.z/bV.hz,label:'Verhouding base / zuur',toon:komma(bV.z/bV.hz,2),
   fouten:[[bV.hz/bV.z,'Je hebt de breuk omgedraaid. De base staat boven.'],[cV.base/cV.acid,'Dit is de verhouding aan het begin. Verwerk eerst de OH⁻.'],[(cV.base*25)/bV.hz,'Je trok de OH⁻ wel af van het zuur. Tel hem ook op bij de base.']],
   hint:'Bereken n(OH⁻). Trek dat af van het zuur en tel het op bij de base. Deel daarna.',uitleg:`Zuur: ${komma(cV.acid*25,2)} − ${komma(bV.oh,2)} = ${komma(bV.hz,2)} mmol. Base: ${komma(cV.base*25,2)} + ${komma(bV.oh,2)} = ${komma(bV.z,2)} mmol. Verhouding: ${komma(bV.z/bV.hz,2)}.`,proef:{c:cV,van:vV,view:'apparatus',verberg:['ph']}},
  {soort:'getal',titel:'Bereken de pH',vraag:`Na het toevoegen van natronloog is er ${komma(bP.hz,2)} mmol CH₃COOH en ${komma(bP.z,2)} mmol CH₃COO⁻. Bereken de pH. Gebruik pKz = 4,76.`,eenheid:'',antwoord:pP,tol:.021,label:'pH',toon:komma(pP,2),
   fouten:[[2*pKa-pP,'Je hebt de breuk omgedraaid. Er is meer van de ene soort: moet de pH dan boven of onder pKz liggen?'],[pKa,'Dat is pKz. Die geldt alleen als er evenveel zuur als base is.']],
   hint:'[H₃O⁺] = Kz × n(HZ) / n(Z⁻), met Kz = 10⁻⁴·⁷⁶. Daarna pH = −log[H₃O⁺].',uitleg:`[H₃O⁺] = 10⁻⁴·⁷⁶ × ${komma(bP.hz,2)} / ${komma(bP.z,2)}. Dat geeft pH ${komma(pP,2)}.`,proef:{c:cP,van:vP,view:'apparatus',verberg:['ph']}},
  {soort:'getal',titel:'Gebruik de grafiek',vraag:'Dit is de titratie van azijnzuur zonder toegevoegd acetaat. Na hoeveel mL natronloog is er evenveel CH₃COOH als CH₃COO⁻?',eenheid:'mL',antwoord:vE[1]/2,tol:.8,label:'Volume (mL)',toon:komma(vE[1]/2,2).replace(/,?0+$/,''),
   fouten:[[vE[1],'Dat is het equivalentiepunt. Daar is al het zuur op.']],
   hint:'Bij gelijke hoeveelheden is de pH gelijk aan pKz. Zoek waar de lijn pH 4,76 kruist.',uitleg:`Het equivalentiepunt ligt bij ${komma(vE[1],1)} mL. Halverwege is de helft van het zuur omgezet. Daar is de pH gelijk aan pKz.`,proef:{c:cE,van:0,view:'charts',verberg:['ph','grafiektekst']}},
  {soort:'open',titel:'Leg uit',vraag:'Na 25 mL natronloog stijgt de pH van deze buffer opeens sterk. Leg uit hoe dat komt.',
   hint:'Welk deeltje ving de OH⁻ op? Hoeveel is daar nog van?',uitleg:'Bij 25 mL heeft al het azijnzuur gereageerd. Er is geen zuur meer dat OH⁻ kan opvangen. Voeg je meer toe, dan blijft er los OH⁻ over. Daardoor stijgt de pH sterk.',proef:{c:buffer(),van:20,naar:30,view:'charts'}}
 ];
}
export function beoordeel(v,antwoord){
 if(v.soort==='keuze')return {ok:antwoord===v.goed,tekst:antwoord===v.goed?v.uitleg:v.fout[antwoord]};
 const x=leesGetal(antwoord);
 if(x===null)return {ongeldig:true,ok:false,tekst:'Typ een getal.'};
 if(Math.abs(x-v.antwoord)<=v.tol)return {ok:true,tekst:v.uitleg};
 const f=v.fouten.find(([w])=>Math.abs(x-w)<=Math.max(1e-9,Math.abs(w)*.02));
 return {ok:false,tekst:f?f[1]:'Reken het nog een keer na.'};
}
