// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { table } from '../../gegevens4q/gegevens.js';

const garantie = keuze('zeker','Moet deze uitkomst in werkelijkheid precies optreden?',
  'Een verwachting is het gemiddelde over vaak herhalen. De uitkomst per reeks kan verschillen.',['Ja','Nee']);

function aantal(tier, trek) {
  const noemer = [4,5,8,10,12][tier-1];
  const teller = trek(1,noemer-1);
  const worpen = noemer*trek(4,tier*5+5)+(tier>=4?trek(1,noemer-1):0);
  const verwachting = `${teller*worpen}/${noemer}`;
  return {
    prompt:`Bij één draai heeft blauw kans ${teller}/${noemer}. Je draait het rad ${worpen} keer onder dezelfde omstandigheden. Hoeveel blauwe uitkomsten verwacht je gemiddeld?`,
    visual:{soort:'tabellen',tafels:[table('Draaien',['Kans op blauw','Aantal keer draaien'],[[`${teller}/${noemer}`,worpen]])]},
    velden:[
      getal('aantal','Verwacht aantal','Vermenigvuldig het aantal draaien met de kans. Geef een exact antwoord.'),
      garantie,
    ],
    oplossingen:{aantal:verwachting,zeker:'Nee'},
    signalen:['verwacht-aantal','verwachting-duiden'],
    hints:[
      'Lees de kans op blauw en het totale aantal draaien.',
      'Vermenigvuldig een aantal met de kans om het gemiddeld verwachte aantal te krijgen.',
      `Bereken ${worpen} × ${teller}/${noemer}. Dit is een gemiddelde, dus een breuk kan kloppen.`,
    ],
    uitleg:`${worpen} × ${teller}/${noemer} = ${verwachting}. Het werkelijke aantal blauw kan verschillen.`,
  };
}

function opbrengst(tier, trek) {
  const kansen = tier<=2?[1,1]:tier===3?[1,2,1]:[1,2,3];
  const uitbetalingen = kansen.map((_,i)=>i===0?0:trek(20,50+tier*10)*i);
  const los = kansen.length === 3;
  const som = kansen.reduce((a,b)=>a+b,0);
  const startKosten = tier === 5 ? trek(10,35) : 0;
  const totaal = uitbetalingen.reduce((a,g,i)=>a+g*kansen[i],0);
  return {
    prompt:`Het rad heeft ${som} gelijke vakken. Bereken eerst de gewogen bijdragen. Bereken daarna de gemiddelde opbrengst per draai.${startKosten? ` Trek ${startKosten} cent kosten per draai af.`:''}`,
    visual:{soort:'tabellen',tafels:[table('Uitbetaling per draai',['Gelijke vakken','Uitbetaling (cent)'],
      kansen.map((a,i)=>[a,uitbetalingen[i]]))],kosten:startKosten},
    velden:[
      ...kansen.map((_,i)=>getal(`bijdrage${i+1}`,`Gewogen bijdrage rij ${i+1} (cent)`,
        'Vermenigvuldig de uitbetaling in deze rij met het deel van het rad voor die rij.')),
      getal('opbrengst','Gemiddelde opbrengst (cent)','Tel alle gewogen bijdragen op en trek eventuele kosten per draai af.'),
      ...(los?[garantie]:[]),
    ],
    oplossingen:{
      ...Object.fromEntries(uitbetalingen.map((a,i)=>[`bijdrage${i+1}`,`${a*kansen[i]}/${som}`])),
      opbrengst:`${totaal-startKosten*som}/${som}`,...(los?{zeker:'Nee'}:{}),
    },
    signalen:['kansgewogen-opbrengst',...(los?['verwachting-duiden']:[])],
    hints:[
      'Iedere rij heeft zoveel kans als haar aandeel van alle gelijke vakken.',
      'Vermenigvuldig per rij uitbetaling met kans. Tel de bijdragen op.',
      `De bijdragen tellen op tot ${totaal}/${som} cent.${startKosten?` Trek daarna ${startKosten} cent af.`:''}`,
    ],
    uitleg:`De gemiddelde opbrengst is ${totaal-startKosten*som}/${som} cent per draai. Een enkele draai kan iets anders opleveren.`,
  };
}

export const verwachtingen = kandidaat('rk.b.032',['verwacht-aantal','gewogen-opbrengst'],
  (tier,variant,trek)=>variant==='verwacht-aantal'?aantal(tier,trek):opbrengst(tier,trek));
