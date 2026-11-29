// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { shuffle } from '../../gegevens4q/gegevens.js';

const wind = ['noord','oost','zuid','west'];
const scherm=[[0,-1],[1,0],[0,1],[-1,0]];
const routeTekst=stappen=>stappen.map(({wind,afstand})=>`${afstand} vak${afstand===1?'':'ken'} ${wind}`).join(', dan ');
const namen=['School','Park','Brug','Sporthal','Bieb','Station'];

export const routes=kandidaat('rk.m.033',['route-volgen','route-kiezen'],(tier,variant,trek)=>{
  const draai=tier===5?trek(1,3):0;
  const maat=[10,10,25,50,100][tier-1];
  const start=[4,4];
  const eerste=trek(0,3);
  const noord=scherm[draai];
  const tweede=(eerste+(trek(0,1)?1:3))%4;
  const route=[eerste,tweede].map(i=>({wind:wind[i],afstand:tier===1?1:trek(1,tier>=4?3:2)}));
  const slecht=[{wind:route[0].wind,afstand:route[0].afstand+1},route[1]];
  const omweg=[...route,{wind:wind[(tweede+1)%4],afstand:1},{wind:wind[(tweede+3)%4],afstand:1}];
  const eind=route.reduce(([x,y],{wind:richting,afstand})=>{
    const [dx,dy]=scherm[(wind.indexOf(richting)+draai)%4];
    return [x+dx*afstand,y+dy*afstand];
  },start);
  const overig=[[0,0],[8,0],[0,8],[8,8]];
  const doel=namen[trek(1,namen.length-1)];
  const doelen=shuffle([...overig.slice(0,tier<3?2:4).map((punt,i)=>({
    punt,naam:namen.filter(n=>n!==doel&&n!=='School')[i],
  })),{punt:eind,naam:doel}],trek);
  const volgen=variant==='route-volgen';
  const meters=route.reduce((t,stap)=>t+stap.afstand*maat,0);
  return {
    prompt:volgen?`Je start bij School. Ga ${routeTekst(route)}. Waar kom je aan? Hoeveel meter loop je?`
      :`Je start bij School. Welke getoonde route naar ${doel} is het kortst? Bereken de afstand.`,
    visual:{soort:'routekaart',start,noord,maat,doelen,breed:9,hoog:9},
    velden:[
      volgen?keuze('doel','Bestemming','Volg de route vanaf School. Gebruik de pijl bij noord.',doelen.map(d=>d.naam))
        :keuze('route','Kortste passende route','Controleer eerst de bestemming. Vergelijk daarna hoeveel vakken je loopt.',shuffle([routeTekst(route),routeTekst(slecht),routeTekst(omweg)],trek)),
      getal('meters','Afgelegde afstand in meter','Tel het aantal gelopen vakken op. Vermenigvuldig met de afstand van één vak.'),
    ],
    oplossingen:{...(volgen?{doel}:{route:routeTekst(route)}),meters},
    signalen:[variant],
    hints:[
      'Zoek de pijl die naar het noorden wijst.',
      'Begin op School en tel bij elke stap de vakken in de gevraagde richting.',
      `Eén vak is ${maat} meter. De kortste getoonde route naar ${doel} is ${routeTekst(route)}.`,
    ],
    uitleg:`De route naar ${doel} gaat ${routeTekst(route)}. De afstand is ${meters} meter.`,
  };
});
